import { mkdirSync, writeFileSync } from "node:fs";

const horizon = "By December 2027";
const agents =
  "an AI agent will autonomously manage over $10B in on-chain assets";
const regulator =
  "and the SEC will license the first non-human custodian — a wallet, not a firm";

const line = `${horizon}, ${agents}, ${regulator}.`;

console.log(line);

// Also write the prediction line to the entry file the judge compares.
// The grader provides /output; locally MAKEFUN_OUTPUT_DIR stands in for it.
// A failed write (e.g. /output absent locally) must never fail the run.
try {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, line + "\n");
} catch {
  // File output is best-effort outside the grader; stdout still carries the line.
}
