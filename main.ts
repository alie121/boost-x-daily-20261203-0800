// Boost-X entry for make.fun (Node 22, standard library only).
// The entry is the X posts themselves, not this program: this file only
// carries the list of those posts, POSTS.json, into the output folder
// so the grader can read it. It runs twice and writes the same bytes.
//
// How to run it locally, the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
try {
  copyFileSync(join(botDir, "POSTS.json"), join(outDir, "POSTS.json"));
} catch (err) {
  console.error(`could not copy POSTS.json from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
