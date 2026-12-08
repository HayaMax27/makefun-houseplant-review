// Your Houseplant's One-Line Review of You — make.fun entry.
//
// The program writes one line to /output/entry.txt: the review this
// houseplant would give its human as a caretaker, in the plant's own
// voice — honest about the watering, the light and the neglect.
// No input is read, no network is used; the line is written verbatim.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

// The review, 181 characters, one line, no trailing newline.
// Second revision: dropped "only" — "when I faint" lands the same joke
// in fewer words, and the line stays tight.
const LINE =
  "I'm Bartholomew, your monstera. You water me when I faint, call my brown leaves 'character,' and traded my sunbeam for better Wi-Fi. Two stars; would not photosynthesize here again.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);

console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
