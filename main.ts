// Entry for make.fun "One Word Monday".
//
// The entry is a single word or emoji, at most 16 characters, that
// sums up a Monday. Mine is "Ughday": it is a weekday name and a groan
// at the same time, which is precisely the emotional content of a
// Monday before coffee.
//
// The program writes the word to /output/entry.txt as UTF-8 text.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output, so a local run is:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The word itself, and nothing else.
const line = "Ughday";

// The grader reads /output; a local run may point elsewhere instead.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputFile = join(outputDir, "entry.txt");

// Write the word verbatim so every run is byte-identical; the groan
// is the same every Monday, so the output may as well be too.
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputFile, line, "utf8");
