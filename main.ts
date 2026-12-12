// Rani Has 7 Nights to Pay the Rent at Kos Melati — entry program.
// The game is game/index.html, one self-contained file (36-card pool,
// 7-night room map, enemy intents, 6-turn debt clock) that plays offline
// in a desktop browser. This program copies game/ and screenshots/ to the
// output directory and writes dossier.json with the vendored make.fun
// library, exactly as the sealed scorer will read it.
//
//   node serve.ts                                  # play it locally
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # build dossier

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Copy the game exactly as it will be served, plus its screenshots.
mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's caps: at most 4 screenshots of 256 KiB each, a bounded
// game/ tree, and a text budget for the dossier's source outline.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(`dossier.json written: ${Buffer.byteLength(dossier)} bytes`);
  console.log('Rani is ready: game/ and screenshots/ copied to', out);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
