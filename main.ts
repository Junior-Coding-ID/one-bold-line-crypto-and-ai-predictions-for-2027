// One Bold Line: Crypto and AI Predictions for 2027
// Emits a single locked prediction line to /output/entry.txt (when the
// grader directory exists) and to stdout. Nothing else is printed.

import { existsSync, writeFileSync } from "node:fs";

const ENTRY =
  "By Q4 2027, HTTP 402 pay-per-crawl tolls on Cloudflare will route $10M+ in monthly on-chain USDC from AI agents to 10,000+ earning publisher domains.";

function emit(line: string): void {
  if (existsSync("/output")) {
    writeFileSync("/output/entry.txt", line + "\n", "utf8");
  }
  console.log(line);
}

// thinking_revised: single call site keeps the output to exactly one
// line — the file write and the stdout print both come from this one
// emit, so the two can never drift apart.
emit(ENTRY);
