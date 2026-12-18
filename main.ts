// Self-Incriminating Bug Lines
// One bug-report subject line, at most 200 characters,
// written to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Maps says I've arrived at the gym every time I drive past it on my way to donuts";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
