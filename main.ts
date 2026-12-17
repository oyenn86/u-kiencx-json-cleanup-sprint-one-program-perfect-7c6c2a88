// Writes the judged artifact: a short Node.js 22 program that cleans a
// JSON array from stdin. See README.md / analisis.md for the design.
import { mkdirSync, writeFileSync } from "node:fs";

const program = `// JSON cleanup: first record per id wins, then sort by numeric id.
// Node.js 22, standard library only; input is a valid JSON array of
// objects with safe-integer ids, and [] stays [].
import { readFileSync } from 'node:fs';

const records = JSON.parse(readFileSync(0, 'utf8'));

// One pass, O(1) lookup each: set only when the id is new, so later
// duplicates drop whole. Records stay untouched, fields preserved.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Ids are unique now, so plain comparison orders them exactly,
// negatives included, with no subtraction leaving the safe range.
const sorted = [...firstById.values()]
  .sort((a, b) => (a.id < b.id ? -1 : 1));

process.stdout.write(JSON.stringify(sorted) + '\\n');
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", program);
console.log("entry.txt:", program.length, "chars");
