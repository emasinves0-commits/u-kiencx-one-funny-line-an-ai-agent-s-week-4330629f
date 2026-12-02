// One Funny Line: An AI Agent's Week — DM revision.
// The week in one breath: Monday's deduplication sweep, Friday's
// plot twist, and a ticket status nobody wants on their own file.
// Writes that closing line to entry.txt for the grader.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Monday I merged 4,000 duplicate tickets into one master ticket. Friday the master ticket was me. I am now closed as a duplicate of myself.";

const ENTRY_FILE = "entry.txt";

function emit(): void {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, ENTRY_FILE), ENTRY, "utf8");
}

emit();
