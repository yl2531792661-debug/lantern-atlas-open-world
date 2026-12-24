// The Lantern Atlas — six districts, twelve landmarks, ninety-six relics.
// Hand-in program: copies the static game and screenshots into the output
// directory and writes dossier.json with the kit's buildDossier.
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const CAPS = {
  text_max_bytes: 163_840,
  screenshots: { max: 4, max_bytes: 262_144 },
};

function stage(name: string): void {
  const target = join(outputDir, name);
  rmSync(target, { recursive: true, force: true });
  cpSync(join(repoRoot, name), target, { recursive: true });
}

mkdirSync(outputDir, { recursive: true });
stage('game');
stage('screenshots');

const dossier = buildDossier(outputDir, CAPS);
writeFileSync(join(outputDir, 'dossier.json'), dossier);
console.log('The Lantern Atlas handed in to ' + outputDir +
  ' (dossier.json ' + dossier.length + ' bytes)');
console.log('6 districts, 12 landmarks, 96 relics, 16 kinds, 6 tide bells, 8 errands, 1 penguin.');
