// Renders a JSON-LD <script> in the React tree (not via route head()).
//
// Why not head(): TanStack Start emits head() meta/scripts on the server AND
// again on client hydration, and React 19 does not reconcile
// <script type="application/ld+json"> the way it does <title>/<meta>, so head()
// JSON-LD ends up duplicated in the live DOM. Rendered here in the component
// tree, React hydrates the existing server-rendered node in place — exactly one
// copy. Search engines and AI crawlers read JSON-LD anywhere in the document.
// Escape characters that could close the <script> element or break JS parsing.
function serialize(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serialize(data) }} />
  );
}
