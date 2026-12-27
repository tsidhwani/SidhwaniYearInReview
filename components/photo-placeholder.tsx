// Stands in for a real photo until originals are extracted/resized and
// served from signed Supabase URLs. Swap the inner div for an <Image> once
// that pipeline exists - the figure/figcaption wrapper can stay as is.
export function PhotoPlaceholder({ file }: { file: string }) {
  return (
    <figure className="flex flex-col gap-2">
      <div
        role="img"
        aria-label="Photo not yet added"
        className="flex aspect-[4/3] w-full items-center justify-center rounded-lg border border-dashed border-foreground/20 bg-foreground/5 text-foreground/35"
      >
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 7h3l1.5-2h7L17 7h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="13" r="3.25" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </div>
      <figcaption className="text-center text-xs text-foreground/40">
        {file}
      </figcaption>
    </figure>
  );
}
