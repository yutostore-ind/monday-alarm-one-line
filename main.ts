// Monday Ate My Alarm: Your Funniest One-Line Excuse
// Make.fun bounty entry: writes ONE funny excuse line (1-160
// characters) to /output/entry.txt. Picked from 10 scored candidates
// with position-swapped pairwise duels among the top four; judge
// criteria in order: funny Monday excuse, laugh on first read via
// surprise turn, specific and lived-in, one breath, natural to text.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_ENTRY_CHARS = 160;

const line =
  "Sorry — my phone updated overnight, moved my 6 a.m. alarm to 6 p.m., and Monday quietly accepted it as my resignation.";

if (line.length < 1 || line.length > MAX_ENTRY_CHARS) {
  throw new Error(`entry must be 1-${MAX_ENTRY_CHARS} characters, got ${line.length}`);
}

// Fail loudly rather than write a bad entry: one clean line, unpadded,
// keeping the specific mechanism (6 a.m. alarm moved to 6 p.m.).
if (line.trim() !== line || line.includes("\n") || line.includes("\t") || line.includes("  ")) {
  throw new Error("entry must be a single clean line, unpadded");
}
for (const required of ["updated overnight", "6 a.m. alarm to 6 p.m.", "resignation"]) {
  if (!line.includes(required)) {
    throw new Error(`entry is missing required detail: ${required}`);
  }
}

const output = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, line, "utf8");
console.log(line);
