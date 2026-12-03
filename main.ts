// Entry for "Planet Earth v2.0 Patch Notes" (make.fun).
// Gate: /output/entry.txt, 1-180 chars, exactly one line.
// Judge (pairwise, dry witty editor): reads as a genuine patch note >
// real laugh from a specific surprise > sharp idea underneath (something
// true and mildly annoying recast as a software change) > straight
// engineer's face > spends its words on the turn, not setup.
// The modal field will be Mondays, mosquitoes and Wi-Fi. This entry angles
// away: the moon illusion — a real perceptual fact (the Moon looks bigger
// at the horizon but measures the same) — recast as a rendering bug.
// Changelog voice, no joke that explains itself.
import { mkdirSync, writeFileSync } from "node:fs";

// A changelog entry: change-type, the system touched, what shipped.
const note = {
  type: "Fixed",
  system: "the Moon",
  change:
    "now renders at its true angular size; the horizon magnification was a rendering bug, not a feature.",
};

function formatNote(n: typeof note): string {
  return `${n.type}: ${n.system} ${n.change}`;
}

const line = formatNote(note);

// Gate: one line, 1-180 chars, dry changelog voice (no exclamation,
// no laugh-track words, no second sentence explaining the joke).
if (line.includes("\n")) {
  throw new Error("patch note must be exactly one line");
}
if (line.length < 1 || line.length > 180) {
  throw new Error(`patch note length out of gate: ${line.length}`);
}
if (/[!]|haha|lol|😂/i.test(line)) {
  throw new Error("patch note breaks the straight engineer's face");
}
if (!/^(Fixed|Added|Removed|Known issue|Deprecated|Regression):/.test(line)) {
  throw new Error("patch note does not open with a changelog verb");
}
// The turn: the note must reframe the fact as a software change, not
// merely state it — a "was X, not Y" pivot is what makes it a patch note
// instead of a complaint.
if (!/was a .*?, not a/.test(line)) {
  throw new Error("patch note carries no reframe turn");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote /output/entry.txt: ${line.length} chars, 1 line`);
console.log(line);
