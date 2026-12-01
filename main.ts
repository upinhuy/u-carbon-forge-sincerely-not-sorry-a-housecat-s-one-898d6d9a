// Sincerely Not Sorry: A Housecat's One-Line Apology
// Writes the cat's one-line apology to /output/entry.txt.
// Node 22+, no dependencies, no network, no secrets.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I apologise for the coffee on your keyboard, but you put a warm, clicky sunbed right where my afternoon nap goes, so really, you spilled it.";

// Gate: the entry must be 1-200 UTF-8 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-200 gate`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
