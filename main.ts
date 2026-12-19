import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The text below is the JavaScript (Node.js 22, stdlib only) solution to the
// JSON cleanup task. This program writes it to /output/entry.txt.
const solution = `"use strict";
const { readFileSync } = require("node:fs");

// Keep the first record per id, ordered by ascending numeric id.
function cleanup(records) {
  // One pass: the first record seen for each id wins, later duplicates drop.
  const firstById = new Map();
  for (const record of records) {
    if (!firstById.has(record.id)) firstById.set(record.id, record);
  }
  // Ids are safe integers: compare as numbers (negatives included), never as
  // strings. Comparing instead of subtracting cannot overflow.
  return [...firstById.values()].sort((a, b) => (a.id > b.id) - (a.id < b.id));
}

const records = JSON.parse(readFileSync(0, "utf8"));

// Output exactly the JSON array; every field of each record is preserved.
process.stdout.write(JSON.stringify(cleanup(records)));
`;

if (solution.trim().length === 0 || solution.length > 1000) {
  throw new Error(`Entry text must be 1-1000 characters, got ${solution.length}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), solution, "utf8");
