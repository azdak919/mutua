// Génère assets/data/hub-index.json à partir de assets/data/registry.json.
// Même forme que les cartes de mutua-ops (build_global_registry_and_packs.py).
// Usage : node scripts/build-hub-index.mjs [--check]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const regPath = path.join(root, 'assets/data/registry.json');
const outPath = path.join(root, 'assets/data/hub-index.json');
const registry = JSON.parse(fs.readFileSync(regPath, 'utf8'));

const card = (j) => {
  const readiness = (j.pack && j.pack.readiness) || {};
  return {
    id: j.id,
    key: j.id,
    name: (j.names && (j.names.fr || j.names.en)) || j.id,
    name_en: (j.names && j.names.en) || null,
    country: j.country ?? null,
    law: j.law_name ?? null,
    grade: j.grade,
    status: j.status,
    last_verified: j.last_verified ?? null,
    generatorUrl: `web/generate.html?jur=${j.id}`,
    path: j.leaf_path,
    usable_in_studio: readiness.status === 'ready',
    runtime_readiness: readiness,
  };
};

const cards = (registry.jurisdictions || []).filter((j) => j.grade !== 'SX').map(card);
const out = {
  schema_version: '1',
  generated_at: registry.generated_at,
  jurisdictions: cards,
  live: cards.filter((c) => c.usable_in_studio),
  in_test: cards.filter((c) => !c.usable_in_studio),
  counts: registry.counts,
};
const text = JSON.stringify(out, null, 2) + '\n';

if (process.argv.includes('--check')) {
  const current = fs.existsSync(outPath) ? fs.readFileSync(outPath, 'utf8') : '';
  if (current !== text) {
    console.error('assets/data/hub-index.json est en retard sur registry.json : lancez npm run build:hub-index');
    process.exit(1);
  }
  console.log(`hub-index.json à jour (${cards.length} territoires)`);
} else {
  fs.writeFileSync(outPath, text);
  console.log(`hub-index.json écrit (${cards.length} territoires)`);
}
