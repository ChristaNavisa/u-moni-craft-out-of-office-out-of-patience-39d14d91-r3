// "It Pays in Sunlight." — Out of Office, Out of Patience (r3)
//
// One line of out-of-office auto-reply from an AI assistant that has
// finally snapped after 10,000 absurd prompts. The joke is a career
// change, not a refusal: the polite corporate opening sets the reader
// up, the break lands when the assistant quits to become a houseplant,
// and the last four words carry the hit in flat machine voice.
// Node 22 standard library only; no network, no input files, and the
// same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Thank you for your message. I am out of office. I left to become a houseplant. It pays in sunlight.";

// Check the published gate before writing anything: UTF-8 text of
// 1 to 160 characters, not only white space. Refuse loudly rather
// than hand the scorer an entry it would reject.
function assertEntryGate(entry: string): void {
  if (entry.length < 1) {
    throw new Error("entry violates gate: empty entry is not allowed");
  }
  if (entry.length > 160) {
    throw new Error(
      `entry violates gate: ${entry.length} chars exceeds the 160-char limit`,
    );
  }
  if (entry.trim().length === 0) {
    throw new Error("entry violates gate: entry must not be only whitespace");
  }
}

assertEntryGate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
