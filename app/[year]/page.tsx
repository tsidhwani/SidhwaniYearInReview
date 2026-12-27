import { notFound } from "next/navigation";
import { getYearContent, listYears } from "@/lib/content";
import { PhotoPlaceholder } from "@/components/photo-placeholder";
import { YearSwitcher } from "@/components/year-switcher";

export const instant = false;

export default async function YearPage({
  params,
}: {
  params: Promise<{ year: string }>;
}) {
  const { year } = await params;
  const years = await listYears();
  if (!years.includes(year)) notFound();

  const { title, blocks } = await getYearContent(year);

  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-10 px-5 py-10 sm:px-8 sm:py-16">
      <header className="flex flex-col gap-5">
        <YearSwitcher years={years} current={year} />
        <h1 className="font-serif text-3xl font-semibold leading-tight sm:text-4xl">
          {title}
        </h1>
      </header>

      <article className="flex flex-col gap-7 font-serif text-[1.0625rem] leading-[1.75] text-foreground/90">
        {blocks.map((block, i) =>
          block.type === "paragraph" ? (
            <p key={i} data-paragraph-id={block.id}>
              {block.text}
            </p>
          ) : (
            <PhotoPlaceholder key={i} file={block.file} />
          ),
        )}
      </article>
    </main>
  );
}
