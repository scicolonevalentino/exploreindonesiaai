import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { streamTripParts, type TripPart } from "./generate.server";

const sse = (lines: object[], stopReason: string | null = "end_turn") => {
  const events: object[] = [
    {
      type: "content_block_delta",
      delta: { type: "text_delta", text: lines.map((l) => JSON.stringify(l)).join("\n") },
    },
  ];
  if (stopReason) events.push({ type: "message_delta", delta: { stop_reason: stopReason } });
  return new Response(events.map((e) => `data: ${JSON.stringify(e)}\n\n`).join(""));
};

const item = (day: number, category = "activity") => ({
  kind: "item",
  day,
  time: "Morning",
  type: "informational",
  category,
  title: "t",
  description: "d",
  location: "l",
  searchQuery: "",
});
const meta = (days: number) => ({ kind: "meta", title: "t", summary: "s", days });
const range = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, i) => from + i);

// Answers each model call according to which step its system prompt asks for.
const fakeModel = (days: number, opts: { skipDay?: number; stop?: string | null } = {}) =>
  vi.fn(async (_url: string, init: RequestInit) => {
    const { system } = JSON.parse(init.body as string) as { system: string };
    const block = system.match(/item lines for days (\d+) to (\d+)/);
    if (block) {
      const wanted = range(Number(block[1]), Number(block[2])).filter((d) => d !== opts.skipDay);
      return sse([item(wanted[0], "esim"), ...wanted.map((d) => item(d))]);
    }
    if (system.includes("STEP 1 OF 2")) {
      return sse(range(1, days).map((day) => ({ kind: "day", day, base: "b", focus: "f" })));
    }
    return sse([meta(days), ...range(1, Math.min(days, 12)).map((d) => item(d))], opts.stop);
  });

const run = async () => {
  const parts: TripPart[] = [];
  for await (const p of streamTripParts({ prompt: "x" })) parts.push(p);
  return parts;
};
const dayList = (parts: TripPart[]) =>
  parts.flatMap((p) => (p.kind === "item" ? [p.item.day] : []));

describe("streamTripParts", () => {
  beforeEach(() => vi.stubEnv("ANTHROPIC_API_KEY", "test"));
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("uses one call for short trips", async () => {
    const f = fakeModel(5);
    vi.stubGlobal("fetch", f);
    expect(new Set(dayList(await run())).size).toBe(5);
    expect(f).toHaveBeenCalledTimes(1);
  });

  it.each([
    [12, 1],
    [13, 4],
  ])("a %i-day trip makes %i model calls", async (days, calls) => {
    const f = fakeModel(days);
    vi.stubGlobal("fetch", f);
    expect(new Set(dayList(await run())).size).toBe(days);
    expect(f).toHaveBeenCalledTimes(calls);
  });

  it("covers every day of a long trip, in order, with one eSIM", async () => {
    vi.stubGlobal("fetch", fakeModel(30));
    const parts = await run();
    const days = dayList(parts);
    expect([...new Set(days)]).toEqual(range(1, 30));
    expect(days).toEqual([...days].sort((a, b) => a - b));
    expect(parts.filter((p) => p.kind === "item" && p.item.category === "esim")).toHaveLength(1);
  });

  it("fails when a block leaves a day out", async () => {
    vi.stubGlobal("fetch", fakeModel(30, { skipDay: 27 }));
    await expect(run()).rejects.toThrow("Days missing");
  });

  it.each(["max_tokens", null])("fails when the answer is cut off (%s)", async (stop) => {
    vi.stubGlobal("fetch", fakeModel(5, { stop }));
    await expect(run()).rejects.toThrow("cut off");
  });

  it("refuses trips longer than the limit", async () => {
    vi.stubGlobal("fetch", fakeModel(90));
    await expect(run()).rejects.toThrow("too long");
  });
});
