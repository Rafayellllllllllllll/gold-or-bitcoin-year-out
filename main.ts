// Writes a one-line gold-versus-Bitcoin call for a year out to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, "Gold: a year from today it still sits in central-bank vaults with no protocol to fork, while Bitcoin has to survive another leverage flush.");
