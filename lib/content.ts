import { readdir, readFile } from "fs/promises";
import path from "path";

export type ContentBlock =
  | { type: "paragraph"; id: string; text: string }
  | { type: "photo"; file: string };

export type YearContent = {
  year: string;
  title: string;
  blocks: ContentBlock[];
};

const PARAGRAPH_MARKER = /^<!--\s*(p\d+)\s*-->$/;
const PHOTO_MARKER = /^<!--\s*photo:\s*(\S+)\s*-->$/;
const LEADING_COMMENT = /^<!--[\s\S]*?-->\s*/;
const YEAR_FILE = /^(\d{4})\.md$/;

// Years come from whatever files exist in content/, newest first - adding a
// year means adding a file, never new page code.
export async function listYears(): Promise<string[]> {
  const dir = path.join(process.cwd(), "content");
  const entries = await readdir(dir);
  return entries
    .map((name) => name.match(YEAR_FILE)?.[1])
    .filter((year): year is string => Boolean(year))
    .sort((a, b) => Number(b) - Number(a));
}

// Parses the paragraph-ID and photo markers added on top of Sanjay's verbatim
// text (see content/<year>.md). Never alters the prose itself.
export async function getYearContent(year: string): Promise<YearContent> {
  const filePath = path.join(process.cwd(), "content", `${year}.md`);
  const raw = await readFile(filePath, "utf-8");
  const body = raw.replace(LEADING_COMMENT, "");

  const lines = body.split("\n");
  const titleLine = lines.find((line) => line.startsWith("# "));
  const title = titleLine ? titleLine.slice(2).trim() : year;

  const blocks: ContentBlock[] = [];
  let pendingId: string | null = null;
  let buffer: string[] = [];

  const flush = () => {
    if (pendingId && buffer.length > 0) {
      const text = buffer.join("\n").trim();
      if (text) blocks.push({ type: "paragraph", id: pendingId, text });
    }
    buffer = [];
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith("# ")) continue;

    const paragraphMatch = trimmed.match(PARAGRAPH_MARKER);
    if (paragraphMatch) {
      flush();
      pendingId = paragraphMatch[1];
      continue;
    }

    const photoMatch = trimmed.match(PHOTO_MARKER);
    if (photoMatch) {
      flush();
      blocks.push({ type: "photo", file: photoMatch[1] });
      pendingId = null;
      continue;
    }

    if (trimmed.length > 0) buffer.push(line);
  }
  flush();

  return { year, title, blocks };
}
