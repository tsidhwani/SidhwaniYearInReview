import Link from "next/link";

export function YearSwitcher({
  years,
  current,
}: {
  years: string[];
  current: string;
}) {
  if (years.length < 2) return null;

  return (
    <nav aria-label="Choose a year" className="flex flex-wrap gap-2">
      {years.map((year) => {
        const isCurrent = year === current;
        return (
          <Link
            key={year}
            href={`/${year}`}
            aria-current={isCurrent ? "page" : undefined}
            className={
              "inline-flex min-h-11 items-center rounded-full px-4 text-sm font-medium transition-colors " +
              (isCurrent
                ? "bg-foreground text-background"
                : "bg-foreground/5 text-foreground/70 hover:bg-foreground/10")
            }
          >
            {year}
          </Link>
        );
      })}
    </nav>
  );
}
