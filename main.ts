// The Friday Ship Lie-Off — entry program.
// Writes the single entry line to /output/entry.txt (UTF-8, 1-140 chars).
import { mkdirSync, writeFileSync } from "node:fs";

// Entry line: 103 characters, one line, first person, Friday ship lie.
const line =
  "The tests pass, the diff is tiny, and it's Friday \u2014 worst case, I fix it Monday from my phone. Ship it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
