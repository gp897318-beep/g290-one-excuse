import { mkdirSync, writeFileSync } from "node:fs";

// One Line, One Excuse (make.fun, 6 Des 2026): one funny sentence, at most
// 200 characters, excusing a game studio delaying its biggest game again.
// Chosen line (pola (r): aksi sepele di game + konsekuensi sistemik yang
// mengikuti logika internal game): the save system did its job too well —
// it saved the unfinished game, and now the unfinished parts cannot load.
// Second pass: kept one clause of consequence only — the "shipped to players
// by accident" variant added a second leap the save-system logic does not earn.
const TEXT =
  "We are delaying the game because our save system saved it before we finished making it, and now it refuses to load the unfinished parts.";

const chars = [...TEXT].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry must be 1-200 characters, got ${chars}`);
}
if (/\r|\n/.test(TEXT) || !TEXT.trim()) {
  throw new Error("entry must be one non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, TEXT, "utf8");
console.log(`wrote ${outDir}/entry.txt (${chars} chars)`);
