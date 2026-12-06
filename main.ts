// Fail Open Friday — run280 "The Friday Ship Lie-Off"
// Writes the entry line to /output/entry.txt (UTF-8, 1-140 chars).
// Entry verified locally: 117 UTF-8 characters, 117 bytes, one line.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Friday's rollout is safely gated to 1% of users, and if the flag service times out, it gracefully fails open to 100%.";

function main(): void {
  const len = [...ENTRY].length;
  if (len < 1 || len > 140 || ENTRY.trim().length === 0) {
    throw new Error(`entry length ${len} outside gate 1-140`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
}

main();
