import { getYearContent } from "@/lib/content";

// Rendered per-request, never statically generated — PROJECT_CONTEXT.md
// requires this, since a static year page would leak the text outside the
// login gate once that gate exists.
export const instant = false;

// Scaffolding smoke test: confirms the stack reads content/2026.md end to
// end. Not the real reading page yet — no styling pass, no photos, no
// login gate (that comes before this is ever deployed; see
// PROJECT_CONTEXT.md build order).
export default async function Home() {
  const { title, blocks } = await getYearContent("2026");

  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-6 px-6 py-16">
      <h1 className="text-2xl font-semibold">{title}</h1>
      {blocks.map((block, i) =>
        block.type === "paragraph" ? (
          <p key={i} data-paragraph-id={block.id} className="leading-7">
            {block.text}
          </p>
        ) : (
          <div
            key={i}
            className="rounded border border-dashed border-zinc-400 px-3 py-2 text-sm text-zinc-500"
          >
            [photo: {block.file}]
          </div>
        ),
      )}
    </main>
  );
}
