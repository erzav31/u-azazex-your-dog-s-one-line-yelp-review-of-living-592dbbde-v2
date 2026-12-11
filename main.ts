import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One line, 167 characters: a dog's Yelp-style review of living with its owner.
// Rating + complaint + the thing that keeps it coming back, in the dog's own voice.
const ENTRY =
  "One star for the vacuum monster, five stars for the human who drops half his sandwich 'by accident' every single night — I'd wait 9 years by this door again, no notes.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
