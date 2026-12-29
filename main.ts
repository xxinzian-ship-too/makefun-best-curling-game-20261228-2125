// Hammer & House — 冰壶游戏：瞄准、力度、旋转、扫冰，对手 AI，4 局定胜负。
// Copies game/ and screenshots/ into the output directory and writes dossier.json
// via vendor/makefun-game.ts buildDossier(dir, caps) -> Uint8Array (canonical JSON).
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const TITLE = 'Hammer & House';
const DESCRIPTION = '冰壶游戏：瞄准力度旋转扫冰、对手AI、4局';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';

if (!existsSync(join(here, 'game', 'index.html'))) throw new Error('game/index.html missing');
mkdirSync(out, { recursive: true });
for (const name of ['game', 'screenshots', 'dossier.json']) rmSync(join(out, name), { recursive: true, force: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(out, 'dossier.json'), dossier);
console.log(`${TITLE}: ${DESCRIPTION}`);
console.log(`wrote ${join(out, 'dossier.json')} (${dossier.length} bytes)`);
