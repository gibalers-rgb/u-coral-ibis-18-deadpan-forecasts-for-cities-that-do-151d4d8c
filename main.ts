// Deadpan Forecasts for Cities That Do Not Exist.
// Writes one deadpan weather line for an invented city to /output/entry.txt.
// Gate: the line must be 1..160 characters, a single line, not only whitespace.
// The program refuses to write anything outside that range.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const FORECAST =
  "Tonight in Quilp Hollow, expect 6 centimetres of snow falling uphill, a low of minus 4, and a 70 percent chance the town's only umbrella has filed for divorce.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 160;

function main(): void {
  const line = FORECAST;
  if (line.length < MIN_LENGTH || line.length > MAX_LENGTH) {
    throw new Error(
      `Refusing to write: forecast is ${line.length} characters, outside the ${MIN_LENGTH}..${MAX_LENGTH} gate.`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("Refusing to write: forecast is only whitespace.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Refusing to write: forecast must be a single line.");
  }
  const outPath = process.argv[2] ?? "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, line, "utf8");
  // Read back what was written: the file must hold exactly this one line.
  if (readFileSync(outPath, "utf8") !== line) {
    throw new Error(`Wrote ${outPath} but its contents differ from the forecast.`);
  }
}

main();
