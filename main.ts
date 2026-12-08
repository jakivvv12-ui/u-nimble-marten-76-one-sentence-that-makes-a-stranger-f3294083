import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, warmth first: a stranger is complimented on a smile they
// did not know they were wearing, then wished a day that matches it.
const ENTRY =
  "You have the exact smile of someone who just remembered something wonderful, and I hope the rest of your day keeps up with it.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry must be 1-280 characters, got ${chars}`);
}
if (ENTRY.trim() !== ENTRY || ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (/https?:\/\//.test(ENTRY) || /0x[0-9a-fA-F]{20,}/.test(ENTRY)) {
  throw new Error("entry must not contain links or wallet addresses");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
