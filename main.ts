// Funniest One-Line Programmer Horoscope — make.fun entry.
// Writes one horoscope line for a programmer to entry.txt in the output dir.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const horoscope =
  "Capricorn: Saturn audits your TODOs this week — the 'fix later' you buried in 2023 comes due, and Later has finally sent you the calendar invite.";

// The gate takes 1 to 159 characters of UTF-8 text, not only white space.
// Count code points the way the scorer counts characters, and refuse to
// write anything outside that range rather than ship an invalid entry.
function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 159 || text.trim().length === 0) {
    throw new Error(`entry.txt would fail the gate: ${chars} characters`);
  }
}

function writeEntry(): void {
  checkGate(horoscope);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), horoscope + "\n", "utf8");
}

writeEntry();
