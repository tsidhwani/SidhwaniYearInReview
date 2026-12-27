import { redirect } from "next/navigation";
import { listYears } from "@/lib/content";

export const instant = false;

export default async function Home() {
  const years = await listYears();
  if (years.length === 0) {
    return (
      <main className="mx-auto max-w-xl px-6 py-16 text-foreground/60">
        No years are loaded yet.
      </main>
    );
  }
  redirect(`/${years[0]}`);
}
