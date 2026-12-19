"use strict";
const { readFileSync } = require("node:fs");

// Read the whole of stdin and parse the array of records.
const records = JSON.parse(readFileSync(0, "utf8"));

// One pass: the first record seen for each id wins, later duplicates are dropped.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Ids are safe integers, so compare them as numbers (negatives included),
// never as strings. Comparing instead of subtracting cannot overflow.
const cleaned = [...firstById.values()].sort(
  (a, b) => (a.id > b.id) - (a.id < b.id)
);

// Output exactly the JSON array; every field of each record is preserved.
process.stdout.write(JSON.stringify(cleaned));
