// SPDX-License-Identifier: Apache-2.0
// Génère assets/data/accompagnement.json à partir de registry/accompagnement.json
// (mutua-jurisdictions). Jamais de copie à la main : la synchro mutua-ops
// (Global Runtime Sync) lance ce script et ouvre une PR si le fichier change.
// Source : $MUTUA_JURISDICTIONS_ROOT ou ../mutua-jurisdictions.
// Usage : node scripts/sync-accompagnement.mjs [--check]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const jur = path.resolve(process.env.MUTUA_JURISDICTIONS_ROOT || path.join(root, '../mutua-jurisdictions'));
const src = path.join(jur, 'registry/accompagnement.json');
const outPath = path.join(root, 'assets/data/accompagnement.json');

if (!fs.existsSync(src)) {
  console.log('mutua-jurisdictions absent : synchro accompagnement sautée');
  process.exit(0);
}
const data = JSON.parse(fs.readFileSync(src, 'utf8'));
const out = { generated_from: 'mutua-jurisdictions/registry/accompagnement.json', ...data };
const text = JSON.stringify(out, null, 2) + '\n';
const n = Object.keys(data.entries || {}).length;

if (process.argv.includes('--check')) {
  const current = fs.existsSync(outPath) ? fs.readFileSync(outPath, 'utf8') : '';
  if (current !== text) {
    console.error('assets/data/accompagnement.json est en retard : lancez npm run sync:accompagnement');
    process.exit(1);
  }
  console.log('accompagnement.json à jour (' + n + ' territoires)');
} else {
  fs.writeFileSync(outPath, text);
  console.log('accompagnement.json écrit (' + n + ' territoires)');
}
