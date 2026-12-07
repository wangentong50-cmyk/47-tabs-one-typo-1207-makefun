// 47 Tabs, One Typo — make.fun entry.
// The reason escalates one typo into an identity investigation: surname,
// startup, or a spelling production secretly depends on.
// Writes one original line (1-200 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `I opened 47 tabs to fix "teh" because first I had to rule out a surname, a startup, and the load-bearing spelling production secretly depends on.`;

// Tabs gate: one line, at most 200 characters, trimmed.
const tabChars = LINE.length;
if (tabChars > 200 || LINE.trim() !== LINE) throw new Error("gate");
console.log(`tabs gate ok: ${tabChars}/200`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one reason line, inside the 200-char gate.
