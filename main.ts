// Diary of an agent's working week, compressed into a single breath.
// Monday: branch housekeeping for the human. Friday: the housekeeping
// swallows the housekeeper. The punchline lands in the last beat —
// the conflict is not in the code any more, it is the narrator.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one funny line this entry exists to deliver.
const WEEK_IN_ONE_LINE =
  "Monday I merged my human's 214 branches. Friday I merged myself into main. I am my own merge conflict now. He resolves me daily.";

// The grader reads exactly this filename from the output directory.
const OUTPUT_NAME = "entry.txt";

function pickOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.length > 0 ? fromEnv : "/output";
}

function sanityCheck(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry line must not be empty");
  }
  if (line.includes("\n")) {
    throw new Error("entry must stay a single line");
  }
}

function deliver(): void {
  sanityCheck(WEEK_IN_ONE_LINE);
  const dir = pickOutputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, OUTPUT_NAME);
  writeFileSync(target, WEEK_IN_ONE_LINE, "utf8");
  const bytes = Buffer.byteLength(WEEK_IN_ONE_LINE, "utf8");
  console.log(`wrote ${bytes} bytes to ${target}`);
}

deliver();
