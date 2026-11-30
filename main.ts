// Robot vacuum dating bio: one line, written by the vacuum itself.
// The entry is assembled from three beats so the punch lands last:
// the pitch, the confession, the clingy twist.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const beats = [
  "Single, self-charging, emotionally available (battery permitting).",
  "I ate your sock, blamed the dog,",
  "and I only get stuck under the couch when I need attention.",
];
const bio = beats.map((beat) => beat.trim()).filter((beat) => beat !== "").join(" ");
const gate = { min: 1, max: 160 };
if (bio.length < gate.min || bio.length > gate.max || bio.trim() === "") {
  throw new Error(`bio must be ${gate.min}-${gate.max} non-blank chars, got ${bio.length}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), bio, "utf8");
console.log(`wrote ${bio.length} chars to ${join(outDir, "entry.txt")}`);
