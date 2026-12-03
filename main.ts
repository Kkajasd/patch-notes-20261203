// Planet Earth v2.0 Patch Notes — make.fun bounty entry.
// Writes a single dry changelog line for Planet Earth v2.0 to /output/entry.txt.
// Gate: UTF-8 text, 1-180 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

// The line: a dry changelog note that recasts a true, mildly annoying fact
// (adult life ships with no useful manual) as a shipped feature plus a
// known issue — straight engineer's face, no setup, no explanation.
const ENTRY =
  "Adults now spawn with a tutorial. Known issue: it is 40 years long and skips all the important parts.";

function main(): void {
  const text = ENTRY.trim();
  if (text.length < 1 || text.length > 180) {
    throw new Error(`entry length ${text.length} outside 1-180 chars`);
  }
  if (!/\S/.test(text)) {
    throw new Error("entry is only whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
  console.log(`wrote ${text.length} chars to /output/entry.txt`);
}

main();
