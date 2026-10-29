// SPDX-License-Identifier: Apache-2.0
// Copie registry/registry.json et registry/orientation.json de mutua-jurisdictions
// dans assets/data/, puis régénère hub-index.json. Jamais de copie à la main :
// la synchro mutua-ops (Global Runtime Sync) lance ce script et ouvre une PR.
// Source : $MUTUA_JURISDICTIONS_ROOT ou ../mutua-jurisdictions.
// Usage : node scripts/sync-registry.mjs [--check]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const jur = path.resolve(process.env.MUTUA_JURISDICTIONS_ROOT || path.join(root, '../mutua-jurisdictions'));
const files = ['registry.json', 'orientation.json'];
if (!fs.existsSync(path.join(jur, 'registry/registry.json'))) {
  console.log('mutua-jurisdictions absent : synchro du registre sautée');
  process.exit(0);
}
const check = process.argv.includes('--check');
let stale = [];
for (const f of files) {
  const src = fs.readFileSync(path.join(jur, 'registry', f), 'utf8');
  const out = path.join(root, 'assets/data', f);
  const cur = fs.existsSync(out) ? fs.readFileSync(out, 'utf8') : '';
  if (cur === src) continue;
  if (check) stale.push(f); else fs.writeFileSync(out, src);
}
if (check && stale.length) {
  console.error('assets/data en retard sur mutua-jurisdictions : ' + stale.join(', ') + ' (lancez npm run sync:registry)');
  process.exit(1);
}
execFileSync(process.execPath, [path.join(root, 'scripts/build-hub-index.mjs'), ...(check ? ['--check'] : [])], { stdio: 'inherit' });
const n = JSON.parse(fs.readFileSync(path.join(root, 'assets/data/registry.json'), 'utf8')).jurisdictions.length;
console.log(`registre ${check ? 'à jour' : 'synchronisé'} (${n} territoires)`);
