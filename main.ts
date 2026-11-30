// The Solana One-Liner Open — entry program.
//
// Writes one line of copy pitching Solana to someone who has never used
// the network, to /output/entry.txt.
//
// The line (vA — picked from three variants, see NOTES.md):
//   On Solana, your payment lands before the card reader finishes
//   beeping — for less than a penny, anywhere on Earth.
//
// Why this line: it names two things Solana really does well —
// sub-second settlement and sub-cent fees — inside one everyday scene
// anyone recognises (the card reader beep), with no coin, no price,
// no promised return, and no jargon. Short enough to repeat to a friend.
//
// Deterministic: no input, no randomness, no network, no clock.
// Every run writes exactly the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "On Solana, your payment lands before the card reader finishes beeping \u2014 for less than a penny, anywhere on Earth.";

const OUT_PATH = "/output/entry.txt";

function main(): void {
  // Gate: UTF-8 text of 1 to 200 characters, not only white space.
  const chars = [...LINE].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`line is ${chars} characters, outside the 1-200 gate`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("line is only white space");
  }
  if (LINE.includes("\n")) {
    throw new Error("line must be a single line");
  }

  mkdirSync(dirname(OUT_PATH), { recursive: true });
  // No trailing newline: the file holds exactly the line, nothing else.
  writeFileSync(OUT_PATH, LINE, "utf8");
  console.log(`wrote ${chars} characters to ${OUT_PATH}`);
}

main();
