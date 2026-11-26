// Laugh Track: The Crypto Trading Joke Contest
// Writes one joke about crypto and trading life (1..200 characters) to
// /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// The joke: buying the dip, then the dip keeps dipping. True to trading
// life, one breath, and the turn lands on "diversified" meaning twelve
// different ways to lose money at once.
const line =
  "I bought the dip. The dip kept dipping, so now my portfolio is diversified: I lose money in twelve different coins at once.";

// Gate guard: the scorer only accepts a single line of 1..200 characters
// (counted with the trailing newline this program writes).
function gateCheck(text: string): void {
  if (text.includes("\n")) {
    throw new Error("entry line must be a single line");
  }
  if (text.trim().length === 0 || text.length + 1 > 200) {
    throw new Error(`entry line breaks the gate: ${text.length} characters`);
  }
}

gateCheck(line);

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
console.log(line);
