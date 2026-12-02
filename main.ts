import * as fs from "node:fs";
import * as path from "node:path";

// One line, one goodbye: a dying phone battery itemises its last percent
// like a will — taxi, map, farewell — then spends its final breath on a
// blessing. Funny, dramatic, and painfully true for anyone whose phone
// has ever died mid-journey.
const LINE =
  "I gave you 4% for the taxi, 2% for the map, and 1% for this goodbye. Spend it well.";

const MAX_LEN = 200;

const OUT_DIR = "/output";
const OUT_FILE = path.join(OUT_DIR, "entry.txt");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(OUT_FILE, LINE, { encoding: "utf8" });

if (LINE.length < 1 || LINE.length > MAX_LEN) {
  throw new Error(`LINE must be 1-${MAX_LEN} characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("LINE must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("LINE must not be only whitespace");
}

const back = fs.readFileSync(OUT_FILE, "utf8");
if (back !== LINE) {
  throw new Error("Read-back mismatch: entry.txt does not equal LINE");
}

console.log(`Characters: ${LINE.length}`);
console.log(`Line: ${LINE}`);
