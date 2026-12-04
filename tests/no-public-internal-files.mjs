/**
 * Fichiers de travail hors du site public.
 *
 * Pages publie la racine du dépôt (Jekyll). Jusqu’au 3 déc. 2026, AGENTS.md,
 * CHANTIERS.md, RELICENSING-AUDIT.md, docs/, scripts/ et tests/ étaient en
 * ligne. Ce test reproduit le filtre d’exclusion de Jekyll 3 (File.fnmatch
 * sans FNM_PATHNAME, ou préfixe) et échoue si l’un d’eux redevient publiable.
 */
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const config = readFileSync(join(root, '_config.yml'), 'utf8');
const block = config.split(/^exclude:\s*$/m)[1] || '';
const patterns = [];
for (const line of block.split('\n')) {
  if (/^\S/.test(line)) break;
  const m = line.match(/^\s*-\s*["']?([^"'#]+?)["']?\s*(?:#.*)?$/);
  if (m) patterns.push(m[1]);
}
const toRegex = (p) => new RegExp('^' + p.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$');
const excluded = (path) => patterns.some((p) => toRegex(p).test(path) || path.startsWith(p));

const tracked = execFileSync('git', ['ls-files'], { cwd: root, encoding: 'utf8' }).split('\n').filter(Boolean);
const INTERNAL = /^(AGENTS\.md|CHANTIERS\.md|RELICENSING-AUDIT\.md|package(-lock)?\.json|(docs|scripts|tests)\/)/;
const leaks = tracked.filter((f) => INTERNAL.test(f) && !excluded(f));
assert.deepEqual(leaks, [], `fichiers internes publiables : ${leaks.join(', ')}`);

// Ce que le site sert doit rester publiable.
for (const f of ['index.html', 'licensing.html', 'LICENSING.md', 'assets/css/site.css']) {
  if (tracked.includes(f)) assert.ok(!excluded(f), `exclu par erreur : ${f}`);
}
console.log(`OK no-public-internal-files (${tracked.filter((f) => excluded(f)).length} fichiers hors du site)`);
