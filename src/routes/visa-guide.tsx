import type { ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";

import { JsonLd } from "@/components/JsonLd";
import { setCdnCache } from "@/lib/cdn-cache";
import { PAGE_DATES, formatPageDate } from "@/data/page-dates";
import { trackEvent } from "@/lib/analytics-events";
import { ogImageUrl, socialImageMeta } from "@/lib/og";

// The Airalo eSIM CTA reuses the same Travelpayouts smart link the trip builder
// injects (env: AIRALO_AFFILIATE_LINK). One source of truth; if it is unset we
// fall back to a plain airalo.com link, which the Travelpayouts Drive loader
// still monetises client-side after marketing consent.
const getAiraloLink = createServerFn({ method: "GET" }).handler(() => {
  return process.env.AIRALO_AFFILIATE_LINK || "https://www.airalo.com/";
});

// Airport pickup link for the "Before you land" block, same env var and
// Travelpayouts short link as the trip builder.
const getPickupLink = createServerFn({ method: "GET" }).handler(() => {
  return process.env.WELCOMEPICKUPS_AFFILIATE_LINK || "https://tpx.lu/qmQIGGxE";
});

// Retargeted 2026-08-14 from the generic "visa" intent to "visa on arrival",
// then retuned 2026-09-21 from "fees" to the price itself. The 2026-08-14 move
// worked on rank and failed on clicks: over 2026-08-22 to 2026-09-18 the page
// took 4,665 impressions for 17 clicks (0.36% CTR), with the whole cost cluster
// sitting in striking distance and earning nothing. "how much is indonesia visa
// on arrival" pos 8.3 / 21 impr / 0 clicks, "visa on arrival indonesia cost"
// pos 9.5 / 14 impr / 0 clicks, "indonesia evisa cost" pos 9.7 / 11 impr,
// "indonesia arrival card cost" pos 9.8 / 25 impr, "visa on arrival indonesia
// price" pos 13.1 / 14 impr, "indonesia visa on arrival cost" pos 14.9 / 32
// impr. Every one of them asks "how much", and the title answered "Fees".
// The number now sits in the title, which is the one thing the government and
// aggregator results above us do not put there.
// Old values, for a fast revert:
//   TITLE:       Indonesia Visa on Arrival 2026: Fees, eVOA & Entry Rules
//   DESCRIPTION: Indonesia's visa on arrival costs IDR 500,000 (about $32) for
//                30 days, extendable once. How to get the eVOA online, who
//                needs one, and the 2026 entry rules.
// Older values, 2026-08-14 revert point:
//   TITLE:       Indonesia Visa Guide 2026: eVOA, Requirements & Entry Rules
//   DESCRIPTION: Everything EU, US and Australian travelers need to know about
//                entering Indonesia in 2026, eVOA, costs, extension rules and
//                the All Indonesia arrival card.
// NB: immigration has proposed raising the eVOA to IDR 750,000 with no
// effective date announced. If that lands, this title changes with it.
const TITLE = "Indonesia Visa on Arrival Cost 2026: IDR 500,000 ($27)";
const DESCRIPTION =
  "Indonesia's visa on arrival costs IDR 500,000, about $27, for 30 days and extends once. The All Indonesia arrival card is free. What Bali's levy adds.";
const URL = "https://exploreindonesia.ai/visa-guide";

// FAQ content, used for both the visible Q&A and the FAQPage JSON-LD so the two
// never drift apart.
const FAQS: Array<{ question: string; answer: string }> = [
  {
    question: "Do EU citizens need a visa for Indonesia?",
    answer:
      "Yes. EU citizens (including Dutch and German nationals) are not visa-free and must obtain an eVOA (B1) for IDR 500,000, valid for 30 days and extendable once.",
  },
  {
    question: "How much is the Indonesia visa on arrival in 2026?",
    answer:
      "IDR 500,000 per person, approximately $27 USD, $42 AUD, or 25 euros. The fee is the same whether you apply online or pay at the airport.",
  },
  {
    question: "Can I apply for an Indonesia visa before arriving?",
    answer:
      "Yes. The eVOA can be applied for online at molina.imigrasi.go.id or evisa.imigrasi.go.id before your flight. Online application lets you use the faster e-gates at the airport.",
  },
  {
    question: "How long can I stay in Indonesia on a tourist visa?",
    answer:
      "The eVOA gives you 30 days, extendable once for another 30 days at a local immigration office, a maximum of 60 days total.",
  },
  // Added 2026-09-21 alongside the #extensions question H2, so the visible Q&A
  // and the FAQPage JSON-LD carry the same answer.
  {
    question: "How do you extend an Indonesia visa on arrival?",
    answer:
      "You can extend once, for another 30 days and a second IDR 500,000 (about $27), making 60 days the maximum on a visa on arrival. Since June 2025 the extension must be filed in person at a local immigration office, before the first 30 days expire.",
  },
  {
    question: "Is the Bali tourism tax included in the visa fee?",
    answer:
      "No. The Bali tourism levy (IDR 150,000, about $8) is separate from the eVOA fee and applies only when entering Bali.",
  },
  // Added 2026-09-07. Seven query variants (25 impressions, positions 8.5 to
  // 25.6, zero clicks) ask what the arrival card costs and the page never said.
  {
    question: "How much does the Indonesia arrival card cost?",
    answer:
      "Nothing. The All Indonesia electronic arrival card is free on the official portal at allindonesia.imigrasi.go.id and in the All Indonesia app. Any site charging a fee for it is a third-party reseller, not Indonesian immigration. File it within the 72 hours before you arrive.",
  },
  {
    question: "What does it cost in total to enter Indonesia?",
    answer:
      "IDR 650,000, about $35, for 30 days in Bali: IDR 500,000 for the visa on arrival plus the IDR 150,000 Bali tourism levy, with the arrival card free. Staying the full 60 days costs IDR 1,150,000, about $62, because the one permitted extension costs another IDR 500,000. Outside Bali the levy does not apply.",
  },
  {
    question: "How much does the Bali visa cost?",
    answer:
      "There is no separate Bali visa. You pay the Indonesia visa on arrival, IDR 500,000 for 30 days, plus the Bali tourism levy of IDR 150,000 on arrival: IDR 650,000 in total, about $35. The arrival card is free. Sixty days costs IDR 1,150,000, about $62.",
  },
  {
    question: "Do US citizens need a visa for Indonesia?",
    answer:
      "Yes. US passport holders are not eligible for visa-free entry and must obtain an eVOA, same as EU and Australian travelers.",
  },
  {
    question: "Do UK citizens need a visa for Indonesia?",
    answer:
      "Yes. British passport holders need an eVOA, which costs IDR 500,000 (about £21) and covers 30 days, extendable once for the same amount. Your passport needs six months of validity on the day you enter.",
  },
];

type LoaderData = { airaloLink: string; pickupLink: string };

export const Route = createFileRoute("/visa-guide")({
  loader: async (): Promise<LoaderData> => {
    const [airaloLink, pickupLink] = await Promise.all([getAiraloLink(), getPickupLink()]);
    await setCdnCache();
    return { airaloLink, pickupLink };
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { property: "og:url", content: URL },
      ...socialImageMeta({ title: TITLE, subtitle: DESCRIPTION }),
    ],
    links: [{ rel: "canonical", href: URL }],
  }),
  component: VisaGuidePage,
});

/* -------------------------------------------------------------------------- */
/*  Small presentational helpers                                              */
/* -------------------------------------------------------------------------- */

function Callout({
  tone = "default",
  title,
  children,
}: {
  tone?: "default" | "highlight";
  title: string;
  children: ReactNode;
}) {
  const accent = tone === "highlight" ? "var(--gold-warm)" : "var(--blue-bright)";
  return (
    <section
      className="rounded-2xl border p-6 sm:p-8"
      style={{
        backgroundColor: "#fff",
        borderColor: "var(--border-cream)",
        borderLeft: `4px solid ${accent}`,
      }}
    >
      <h2
        className="font-serif text-lg sm:text-xl font-semibold mb-3"
        style={{ color: "var(--navy-deep)" }}
      >
        {title}
      </h2>
      <div className="text-sm sm:text-base leading-relaxed" style={{ color: "var(--slate-muted)" }}>
        {children}
      </div>
    </section>
  );
}

function SectionHeading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2
      id={id}
      className="font-serif text-2xl sm:text-3xl font-semibold mt-14 mb-5 scroll-mt-24"
      style={{ color: "var(--navy-deep)" }}
    >
      {children}
    </h2>
  );
}

function Th({ children }: { children: ReactNode }) {
  return (
    <th
      className="text-left font-semibold px-4 py-3 text-xs uppercase tracking-[0.12em]"
      style={{ color: "var(--navy-deep)", borderBottom: "2px solid var(--border-cream)" }}
    >
      {children}
    </th>
  );
}

function Td({ children }: { children: ReactNode }) {
  return (
    <td
      className="px-4 py-3 align-top text-sm"
      style={{ color: "var(--slate-muted)", borderBottom: "1px solid var(--border-cream)" }}
    >
      {children}
    </td>
  );
}

// Official government portal link: opens in a new tab and fires an outbound_click
// GA4 event (a useful "did this page drive action" signal). No nofollow: these
// are authoritative .go.id citations, good for trust/E-E-A-T, not affiliate links.
function OfficialLink({ domain }: { domain: string }) {
  return (
    <a
      href={`https://${domain}`}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() =>
        trackEvent("outbound_click", { destination: domain, link_type: "official_portal" })
      }
      className="underline underline-offset-2"
      style={{ color: "var(--teal-link)" }}
    >
      {domain}
    </a>
  );
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

function VisaGuidePage() {
  const { airaloLink, pickupLink } = Route.useLoaderData() as LoaderData;

  const faqLD = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
  const breadcrumbLD = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://exploreindonesia.ai" },
      { "@type": "ListItem", position: 2, name: "Visa Guide", item: URL },
    ],
  };
  const articleLD = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: TITLE,
    image: ogImageUrl({ title: TITLE, subtitle: DESCRIPTION }),
    datePublished: "2026-05-20",
    dateModified: PAGE_DATES.visaGuide,
    author: { "@type": "Organization", name: "ExploreIndonesia.ai" },
    publisher: { "@type": "Organization", name: "ExploreIndonesia.ai" },
    mainEntityOfPage: URL,
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: "var(--cream)" }}>
      <JsonLd data={faqLD} />
      <JsonLd data={breadcrumbLD} />
      <JsonLd data={articleLD} />

      {/* Header */}
      <header
        className="w-full px-6 py-12 sm:py-16"
        style={{ background: "linear-gradient(135deg, var(--navy-deep) 0%, var(--navy-mid) 100%)" }}
      >
        <div className="mx-auto max-w-3xl">
          <Link to="/" className="text-sm text-white/70 hover:text-white">
            &larr; exploreindonesia.ai
          </Link>
          <p
            className="mt-4 text-xs font-semibold uppercase tracking-[0.25em]"
            style={{ color: "var(--blue-soft)" }}
          >
            Before you go
          </p>
          <h1 className="mt-2 font-serif text-white text-4xl sm:text-5xl font-semibold leading-tight">
            {/* Was "Indonesia Visa Guide 2026" until 2026-08-14, aligned with the
                title on the visa-on-arrival intent. Revert both together. */}
            Indonesia Visa on Arrival 2026
          </h1>
          <p className="mt-5 text-white/85 text-base sm:text-lg leading-relaxed">
            What EU, US and Australian travelers need to enter Indonesia in 2026: the eVOA, what it
            costs, how to extend it, and the new All Indonesia arrival card.
          </p>
          <p className="mt-3 text-xs text-white/60">
            Last updated {formatPageDate(PAGE_DATES.visaGuide)} &middot; fees verified against 2026
            immigration rates
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
        {/* 1. TL;DR */}
        <Callout tone="highlight" title="The short version">
          <ul className="space-y-2 list-disc pl-5">
            <li>
              Most EU, US and Australian nationals need a Visa on Arrival (eVOA / B1). You are not
              visa-free.
            </li>
            <li>Cost: IDR 500,000 (about $27 USD, $42 AUD, or 25 euros) per person.</li>
            <li>Stay: 30 days, extendable once for another 30 days (60 days maximum).</li>
            <li>
              Apply online before you fly at <OfficialLink domain="molina.imigrasi.go.id" /> or{" "}
              <OfficialLink domain="evisa.imigrasi.go.id" />.
            </li>
            <li>Passport must be valid for 6 or more months from your arrival date.</li>
            <li>A return or onward ticket is required.</li>
            <li>
              Since September 2025, the All Indonesia app (
              <OfficialLink domain="allindonesia.imigrasi.go.id" />) is mandatory for the electronic
              arrival card at major ports. It is free, and you file it in the 72 hours before you
              land.
            </li>
            <li>
              All in, 30 days in Bali costs IDR 650,000 in entry fees, about $35. See{" "}
              <a
                href="#entry-cost"
                className="font-medium underline underline-offset-2"
                style={{ color: "var(--teal-link)" }}
              >
                the full breakdown
              </a>
              .
            </li>
          </ul>
          <p className="mt-4">
            Working out the rest of your budget too? See our{" "}
            <Link
              to="/indonesia-travel-costs"
              className="font-medium underline underline-offset-2"
              style={{ color: "var(--teal-link)" }}
            >
              Indonesia travel costs guide
            </Link>
            .
          </p>
        </Callout>

        {/* 2. The fee question, phrased as people search it. This is the one
            sub-intent where we already rank inside the top 10 ("indonesia visa
            on arrival fee 2026", position 10.0), and it had no heading of its
            own: the figure only existed in a bullet and in the FAQ. A
            self-contained 40-to-60-word answer under a question H2 is the shape
            AI answers extract. */}
        <SectionHeading id="fee">
          How much does the Indonesia visa on arrival cost in 2026?
        </SectionHeading>
        <div
          className="space-y-3 text-sm sm:text-base leading-relaxed"
          style={{ color: "var(--slate-muted)" }}
        >
          <p>
            The Indonesia visa on arrival costs <strong>IDR 500,000 per person</strong>, roughly $27
            USD, $42 AUD or 25 euros. The fee is identical whether you buy the eVOA online
            beforehand or pay at the airport counter. It covers a 30-day stay, and extending once
            for a further 30 days costs another IDR 500,000, so the maximum you pay for 60 days is
            IDR 1,000,000.
          </p>
          <p>
            One charge is often confused with it and is separate: the Bali tourism levy of IDR
            150,000, about $8, which applies only when you enter Bali. The All Indonesia arrival
            card is a separate requirement too, it is free, and it is not part of the visa fee.
          </p>
        </div>

        {/* 2b. Total entry cost. Added 2026-09-07. The fee sub-intent is the only
            part of the visa cluster we can win: the generic head terms ("indonesia
            visa" 38 impr at position 43.0, "visa indonesia" 21 at 35.7) sit behind
            imigrasi.go.id, while the price variants ("indonesia visa on arrival
            cost" 12 impr at 20.9, "how much is visa on arrival in indonesia" 6 at
            14.5, "indonesia evoa cost" 4 at 8.0) are already inside striking
            distance and carry ~120 impressions at zero clicks. Every figure below
            already existed on the page, scattered across a bullet, a callout and
            the FAQ; what was missing was the sum and the table. Comparative tables
            are the format AI answers cite most. Read the effect on 5 Oct. */}
        <SectionHeading id="entry-cost">
          What does it cost to enter Indonesia in 2026?
        </SectionHeading>
        <div
          className="space-y-3 text-sm sm:text-base leading-relaxed"
          style={{ color: "var(--slate-muted)" }}
        >
          <p>
            Entering Indonesia costs <strong>IDR 500,000</strong>, about $27, for the visa on
            arrival, plus <strong>IDR 150,000</strong>, about $8, if you land in Bali. The arrival
            card is free. A 30-day trip to Bali therefore costs IDR 650,000, roughly $35, in
            mandatory entry fees; staying the full 60 days costs IDR 1,150,000, roughly $62.
          </p>
        </div>
        <div
          className="mt-6 overflow-x-auto rounded-2xl border"
          style={{ borderColor: "var(--border-cream)", backgroundColor: "#fff" }}
        >
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr>
                <Th>Charge</Th>
                <Th>IDR</Th>
                <Th>Approx. USD</Th>
                <Th>Who pays it</Th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <Td>Visa on arrival (eVOA / B1)</Td>
                <Td>500,000</Td>
                <Td>$27</Td>
                <Td>Most EU, UK, US and Australian nationals</Td>
              </tr>
              <tr>
                <Td>Extension, once only (+30 days)</Td>
                <Td>500,000</Td>
                <Td>$27</Td>
                <Td>Anyone staying 31 to 60 days</Td>
              </tr>
              <tr>
                <Td>All Indonesia arrival card</Td>
                <Td>Free</Td>
                <Td>$0</Td>
                <Td>Every arrival, foreign visitors and Indonesians alike</Td>
              </tr>
              <tr>
                <Td>Bali tourism levy</Td>
                <Td>150,000</Td>
                <Td>$8</Td>
                <Td>Everyone entering Bali</Td>
              </tr>
              <tr>
                <Td>
                  <strong style={{ color: "var(--navy-deep)" }}>Total, 30 days in Bali</strong>
                </Td>
                <Td>
                  <strong style={{ color: "var(--navy-deep)" }}>650,000</strong>
                </Td>
                <Td>
                  <strong style={{ color: "var(--navy-deep)" }}>$35</strong>
                </Td>
                <Td>Visa on arrival plus the Bali levy</Td>
              </tr>
              <tr>
                <Td>
                  <strong style={{ color: "var(--navy-deep)" }}>Total, 60 days in Bali</strong>
                </Td>
                <Td>
                  <strong style={{ color: "var(--navy-deep)" }}>1,150,000</strong>
                </Td>
                <Td>
                  <strong style={{ color: "var(--navy-deep)" }}>$62</strong>
                </Td>
                <Td>Adds the one permitted extension</Td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm leading-relaxed" style={{ color: "var(--slate-muted)" }}>
          Rupiah amounts are the official rates; the dollar column is rounded at about IDR 18,400 to
          $1, the rate in December 2026, and moves with the exchange rate. Nothing else is payable
          at the border. Outside Bali, the levy does not apply, so 30 days costs IDR 500,000.
        </p>

        {/* 2c. Arrival card price. Added 2026-09-07. Seven query variants, 25
            impressions, every one of them asking the price ("indonesia arrival
            card cost" 13 impr at position 9.8, "all indonesia arrival card price"
            2 at 8.5, "is there a fee for indonesia arrival card" 2 at 10.0), all
            landing here, all at zero clicks, and the page named the card three
            times without ever saying what it costs. It is free, which is exactly
            what the resellers ranking around us do not say. */}
        <SectionHeading id="arrival-card-cost">
          How much does the Indonesia arrival card cost?
        </SectionHeading>
        <div
          className="space-y-3 text-sm sm:text-base leading-relaxed"
          style={{ color: "var(--slate-muted)" }}
        >
          <p>
            The Indonesia arrival card is <strong>free</strong>. There is no government fee for the
            electronic arrival card on the official All Indonesia portal (
            <OfficialLink domain="allindonesia.imigrasi.go.id" />) or in the All Indonesia app, so
            any site charging $10 to $30 to file it for you is a reseller, not immigration. It is
            separate from the visa on arrival (IDR 500,000) and from the Bali tourism levy (IDR
            150,000).
          </p>
          <p>
            Submit it within <strong>72 hours before you arrive</strong>, not earlier. One adult can
            file for a family travelling together, but every traveller gets their own QR code,
            infants included, and you show that code at the border. It applies to Indonesian
            citizens returning home as well as to foreign visitors.
          </p>
        </div>

        {/* 2d. The Bali-phrased entry cost. Added 2026-09-14. Two queries
            appeared this period asking the same thing in Bali's words: "cost of
            bali visa" (25 impressions, position 64.3) and "how much is bali visa"
            (12 at 70.0). The page already carries the exact answer — IDR 650,000
            is in the table above, in the quick-facts bullet and in the FAQ — and
            says "Bali" nineteen times, but never in a heading, which is the same
            gap that kept the visa-on-arrival fee at position 10 until 2026-09-07.
            The framing matters as much as the number: there is no such thing as a
            Bali visa, and the pages ranking above us sell one.

            This stays inside the 2026-09-07 decision to keep /visa-guide narrow
            on entry cost. It is not a re-broadening: no Bali travel content, no
            general visa content, just the same fee answered in the words people
            type. Read on 2026-10-12: the "bali visa cost" pair under position 25.
            If it is still above 30 in mid-October, the intent is held by stronger
            pages and the sub-cluster should be closed rather than pushed again. */}
        <SectionHeading id="bali-visa-cost">
          How much does the Bali visa cost in 2026?
        </SectionHeading>
        <div
          className="space-y-3 text-sm sm:text-base leading-relaxed"
          style={{ color: "var(--slate-muted)" }}
        >
          <p>
            There is no separate Bali visa. You buy the Indonesia visa on arrival,{" "}
            <strong>IDR 500,000</strong> for 30 days, then pay the Bali tourism levy of{" "}
            <strong>IDR 150,000</strong> once you land. Total <strong>IDR 650,000</strong>, about
            $35. The All Indonesia arrival card is free. Sixty days costs IDR 1,150,000, about $62.
          </p>
          <p>
            The levy is the only part that is specific to Bali, and it is charged per person, once
            per entry, not per night. You pay it through the official Love Bali portal (
            <OfficialLink domain="lovebali.baliprov.go.id" />) before you land or at the airport
            counter, and you keep the QR code. Everything else on this page applies to Bali exactly
            as it applies to the rest of Indonesia, so a flight into Jakarta or Surabaya costs IDR
            500,000 for the same 30 days.
          </p>
        </div>

        {/* 3. Visa options table */}
        {/* Heading reworded from the label "Visa options at a glance" on
            2026-09-21, same GEO pass as #extensions and #how-to-apply. */}
        <SectionHeading id="visa-options">Which Indonesia visa do you need in 2026?</SectionHeading>
        <div
          className="overflow-x-auto rounded-2xl border"
          style={{ borderColor: "var(--border-cream)", backgroundColor: "#fff" }}
        >
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr>
                <Th>Visa type</Th>
                <Th>Stay</Th>
                <Th>Extendable</Th>
                <Th>Cost</Th>
                <Th>Who it is for</Th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <Td>Visa-Free</Td>
                <Td>30 days</Td>
                <Td>No</Td>
                <Td>Free</Td>
                <Td>About 19 nationalities (EU, US and AU are not included)</Td>
              </tr>
              <tr>
                <Td>eVOA / B1</Td>
                <Td>30 days</Td>
                <Td>Yes, once for +30 days</Td>
                <Td>IDR 500,000</Td>
                <Td>EU, US, AU and 90 or more nationalities</Td>
              </tr>
              <tr>
                <Td>C1 eVisa</Td>
                <Td>60 days</Td>
                <Td>Yes, up to twice for +30 days each</Td>
                <Td>IDR 500,000</Td>
                <Td>Longer stays</Td>
              </tr>
              <tr>
                <Td>Business / Long-stay</Td>
                <Td>Varies</Td>
                <Td>Varies</Td>
                <Td>Varies</Td>
                <Td>Work, study or retirement (KITAS required)</Td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* 4. Nationality sections */}
        {/* H2s reworded as questions on 2026-08-31. The page collapses on the
            generic head terms ("indonesia visa" sits at position 47) but reaches
            positions 1 to 5 whenever the query names a nationality, so the
            nationality blocks are the asset. Bare country labels are not what an
            AI answer extracts; the question form is. Ids left unchanged so any
            existing deep link still resolves. */}
        <SectionHeading id="netherlands-germany">
          Do EU citizens need a visa for Indonesia?
        </SectionHeading>
        <div
          className="space-y-3 text-sm sm:text-base leading-relaxed"
          style={{ color: "var(--slate-muted)" }}
        >
          <p>
            An eVOA is required. EU nationals are not visa-free; the EU lost visa-free status after
            COVID and it has not been restored as of 2026. You can apply online or pay at the
            airport counter.
          </p>
          <p>
            Applying online (eVOA) is faster, enables the e-gates at the airport, and costs the same
            as paying on arrival.
          </p>
          <p>
            Note: Indonesia is working toward restoring visa-free access for high-spending tourist
            nations, including the Netherlands and Germany, but it is not yet in effect.
          </p>
        </div>

        <SectionHeading id="australia">Do Australians need a visa for Indonesia?</SectionHeading>
        <div
          className="space-y-3 text-sm sm:text-base leading-relaxed"
          style={{ color: "var(--slate-muted)" }}
        >
          <p>An eVOA is required, with the same process as the EU.</p>
          <p>Cost is about $42 AUD.</p>
          <p>
            Note: Australia is on the list of countries Indonesia is considering for restored
            visa-free access, but it is not yet confirmed.
          </p>
        </div>

        <SectionHeading id="united-states">
          Do US citizens need a visa for Indonesia?
        </SectionHeading>
        <div
          className="space-y-3 text-sm sm:text-base leading-relaxed"
          style={{ color: "var(--slate-muted)" }}
        >
          <p>An eVOA is required. The US is not visa-free.</p>
          <p>The process and cost are the same as for EU and Australian travelers.</p>
          <p>
            Apply at <OfficialLink domain="evisa.imigrasi.go.id" />.
          </p>
        </div>

        {/* UK block added 2026-08-31. The guide already had EU, Australia and the
            US but never Britain, while the UK is the site's third market by
            impressions (1,450 in the 28 days to 28 Aug) and the page already
            ranks 3rd for "bali visa uk". */}
        <SectionHeading id="united-kingdom">
          Do UK citizens need a visa for Indonesia?
        </SectionHeading>
        <div
          className="space-y-3 text-sm sm:text-base leading-relaxed"
          style={{ color: "var(--slate-muted)" }}
        >
          <p>
            An eVOA is required. British passport holders are not visa-free, and the fee is{" "}
            <strong>IDR 500,000</strong>, about £21, for a 30-day stay that can be extended once for
            the same amount.
          </p>
          <p>
            Your passport must have at least six months of validity left on the day you enter. Apply
            online at <OfficialLink domain="evisa.imigrasi.go.id" /> before you fly to use the
            e-gates, or pay at the airport counter for the identical price.
          </p>
          <p>
            If you are flying straight to Bali, the IDR 150,000 tourism levy is charged separately
            and is not part of the visa.
          </p>
        </div>

        {/* 5. How to apply */}
        {/* Heading reworded from the label "How to apply, step by step" on
            2026-09-21, same GEO pass as #extensions and #visa-options. */}
        <SectionHeading id="how-to-apply">
          How do you apply for the Indonesia eVOA online?
        </SectionHeading>
        <ol
          className="space-y-3 text-sm sm:text-base leading-relaxed list-decimal pl-5"
          style={{ color: "var(--slate-muted)" }}
        >
          <li>
            Go to <OfficialLink domain="molina.imigrasi.go.id" /> or{" "}
            <OfficialLink domain="evisa.imigrasi.go.id" />. Use the official government portals only
            and be wary of third-party scam sites charging inflated fees.
          </li>
          <li>
            Create an account, one per traveler. Children need their own separate applications.
          </li>
          <li>
            Upload your passport bio page (JPG or PNG, valid 6 or more months), a passport photo,
            your return ticket, and accommodation details.
          </li>
          <li>Pay IDR 500,000 by Mastercard, Visa or JCB credit card.</li>
          <li>
            Receive your eVOA by email within 24 to 48 hours (allow a 7-day buffer to be safe).
          </li>
          <li>
            Show your eVOA at immigration. Use the e-gates if you applied online and hold a
            biometric passport.
          </li>
        </ol>

        {/* 6 + 7. Callouts */}
        <div className="mt-12 space-y-6">
          <Callout title="Bali tourism levy">
            Since February 2024, all international visitors to Bali pay an additional IDR 150,000
            (about $8 USD) tourism levy. Pay online at{" "}
            <OfficialLink domain="lovebali.baliprov.go.id" /> or on arrival. This is separate from
            the visa fee.
          </Callout>
          <Callout title="All Indonesia arrival card">
            Since September 2025, all arrivals at major Indonesian ports must complete an electronic
            arrival card via the All Indonesia platform (
            <OfficialLink domain="allindonesia.imigrasi.go.id" />) before landing. It replaces the
            old paper card.
          </Callout>
        </div>

        <div className="mt-6">
          <Callout title="Before you land">
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <a
                  href={airaloLink}
                  target="_blank"
                  rel="sponsored nofollow noopener noreferrer"
                  data-affiliate-partner="airalo"
                  data-affiliate-context="visa_before_you_land"
                  className="underline underline-offset-2"
                  style={{ color: "var(--teal-link)" }}
                >
                  Set up an Airalo eSIM for Indonesia
                </a>{" "}
                before you fly, if your phone supports eSIM.
              </li>
              <li>
                <a
                  href={pickupLink}
                  target="_blank"
                  rel="sponsored nofollow noopener noreferrer"
                  data-affiliate-partner="welcomepickups"
                  data-affiliate-context="visa_before_you_land"
                  className="underline underline-offset-2"
                  style={{ color: "var(--teal-link)" }}
                >
                  Book a Bali airport pickup with Welcome Pickups
                </a>{" "}
                if you want a driver waiting at arrivals with the fare paid in advance.
              </li>
              <li>
                <Link
                  to="/indonesia-travel-costs"
                  className="underline underline-offset-2"
                  style={{ color: "var(--teal-link)" }}
                >
                  Check what a trip to Indonesia costs
                </Link>{" "}
                so you know how much to budget once you are there.
              </li>
            </ul>
          </Callout>
        </div>

        {/* 8. Extension. Heading turned from a label into the question on
            2026-09-21, and given a self-contained lead answer: the section was
            five bullets with no sentence an AI answer could lift whole. Every
            figure below already existed in the bullets, nothing new is claimed.
            No named extension query in the 28 days to 2026-09-18, so this is
            played for citability, not for a countable click. */}
        <SectionHeading id="extensions">
          How do you extend an Indonesia visa on arrival?
        </SectionHeading>
        <div
          className="space-y-3 text-sm sm:text-base leading-relaxed"
          style={{ color: "var(--slate-muted)" }}
        >
          <p>
            Yes, once. The eVOA&apos;s 30 days can be extended by another 30 for a second IDR
            500,000, roughly $27, which makes 60 days the ceiling on a visa on arrival. Since June
            2025 the extension has to be filed in person at a local immigration office, before the
            first 30 days run out.
          </p>
        </div>
        <ul
          className="space-y-2 text-sm sm:text-base leading-relaxed list-disc pl-5"
          style={{ color: "var(--slate-muted)" }}
        >
          <li>Apply before your first 30 days expire.</li>
          <li>
            Visit a local immigration office in person. This has been required since June 2025 under
            Circular IMI-417.
          </li>
          <li>The extension fee is IDR 500,000.</li>
          <li>You can extend only once. After 60 days you must leave.</li>
          <li>You cannot apply for a new visa while inside Indonesia.</li>
        </ul>

        {/* 9. Quick facts */}
        <SectionHeading id="quick-facts">Quick facts</SectionHeading>
        <div
          className="overflow-x-auto rounded-2xl border"
          style={{ borderColor: "var(--border-cream)", backgroundColor: "#fff" }}
        >
          <table className="w-full border-collapse text-sm">
            <tbody>
              {[
                ["Passport validity required", "6 months from arrival"],
                ["Return ticket required", "Yes"],
                ["Emergency passports accepted", "No"],
                ["Overstay fine", "IDR 1,000,000 (about $54) per day"],
                ["Max stay with eVOA", "60 days (30 plus one extension)"],
              ].map(([k, v]) => (
                <tr key={k}>
                  <td
                    className="px-4 py-3 font-semibold align-top w-1/2 text-sm"
                    style={{
                      color: "var(--navy-deep)",
                      borderBottom: "1px solid var(--border-cream)",
                    }}
                  >
                    {k}
                  </td>
                  <Td>{v}</Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Onward route to the bookable pages. Like /indonesia-travel-costs, this
            guide ranks and is read (918 GSC impressions / 28d at position 19) but
            dead-ends: someone sorting out entry rules is by definition about to
            travel, and had nowhere to go next. The 30-day framing is deliberate —
            it matches the visa validity the whole page is about. */}
        <Callout title="Visa sorted, now the trip">
          <p className="mb-3">
            The 30 days a visa on arrival gives you is the length most of these routes are built
            around.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <Link
                to="/trips/$slug"
                params={{ slug: "14-days-indonesia-bali-java-komodo" }}
                className="underline underline-offset-2"
                style={{ color: "var(--teal-link)" }}
              >
                14 days: Bali, Java and Komodo
              </Link>
              , comfortably inside a single visa on arrival.
            </li>
            <li>
              <Link
                to="/trips/$slug"
                params={{ slug: "30-days-indonesia-ultimate" }}
                className="underline underline-offset-2"
                style={{ color: "var(--teal-link)" }}
              >
                30 days across seven regions
              </Link>
              , the full length of the visa, no extension needed.
            </li>
            <li>
              <Link
                to="/indonesia-travel-costs"
                className="underline underline-offset-2"
                style={{ color: "var(--teal-link)" }}
              >
                What Indonesia costs per day
              </Link>
              , budget the trip before you book the flight.
            </li>
          </ul>
        </Callout>

        {/* 10. Q&A */}
        <SectionHeading id="faq">Common questions</SectionHeading>
        <dl className="flex flex-col gap-5">
          {FAQS.map((f, i) => (
            <div key={i}>
              <dt className="font-semibold text-base mb-1" style={{ color: "var(--navy-deep)" }}>
                {f.question}
              </dt>
              <dd className="text-sm leading-relaxed" style={{ color: "var(--slate-muted)" }}>
                {f.answer}
              </dd>
            </div>
          ))}
        </dl>

        {/* 11. CTA */}
        <section
          className="mt-16 rounded-2xl border p-6 sm:p-8"
          style={{ borderColor: "var(--border-cream)", backgroundColor: "#fff" }}
        >
          <h2
            className="font-serif text-xl sm:text-2xl font-semibold mb-3"
            style={{ color: "var(--navy-deep)" }}
          >
            Ready to plan your Indonesia trip?
          </h2>
          <p
            className="text-sm sm:text-base leading-relaxed mb-5"
            style={{ color: "var(--slate-muted)" }}
          >
            Use our AI planner to build a day-by-day itinerary, with every tour, transfer and stay
            already bookable.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/#try-it"
              className="inline-flex items-center px-5 py-2.5 rounded-full text-sm font-semibold text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: "var(--blue-bright)" }}
            >
              Plan my Indonesia trip &rarr;
            </a>
          </div>
          <p className="mt-6 text-sm leading-relaxed" style={{ color: "var(--slate-muted)" }}>
            Get your{" "}
            <a
              href={airaloLink}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              className="font-medium underline underline-offset-2"
              style={{ color: "var(--teal-link)" }}
            >
              Indonesia eSIM
            </a>{" "}
            before you fly, no airport SIM queues.
          </p>
        </section>

        <p className="mt-10 text-xs leading-relaxed" style={{ color: "var(--slate-muted)" }}>
          Visa rules and fees change. Confirm the current requirements at the official portals (
          <OfficialLink domain="evisa.imigrasi.go.id" />,{" "}
          <OfficialLink domain="molina.imigrasi.go.id" />) before you travel. Some links are
          affiliate links; booking through them helps fund the site at no extra cost to you.
        </p>
      </main>
    </div>
  );
}
