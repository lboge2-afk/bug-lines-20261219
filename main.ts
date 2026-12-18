// Self-Incriminating Bug Lines
// One bug-report subject line (80 characters, limit 200),
// written to /output/entry.txt for the pairwise judge.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Maps says I've arrived at the gym every time I drive past it on my way to donuts";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
