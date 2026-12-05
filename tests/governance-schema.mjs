/**
 * Modèle de gouvernance : un exemple québécois (coop de solidarité CIC, PL 111)
 * doit valider contre spec/schemas/governance/organization-model.json.
 * Validateur minimal sans dépendance (type, required, enum, additionalProperties, $ref, items, minimum).
 * Réf. azdak919/mutua-jurisdictions#949.
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dir = join(root, 'spec/schemas/governance');
const load = (f) => JSON.parse(readFileSync(join(dir, f), 'utf8'));
const docs = { 'organization-model.json': load('organization-model.json'), 'common.json': load('common.json') };

function resolve(ref, base) {
  const [file, frag] = ref.split('#');
  const doc = file ? docs[file.replace(/^\.\//, '')] : docs[base];
  assert.ok(doc, 'schéma introuvable : ' + ref);
  let node = doc;
  for (const part of (frag || '').split('/').filter(Boolean)) node = node[part];
  assert.ok(node, 'référence introuvable : ' + ref);
  return { node, base: file ? file.replace(/^\.\//, '') : base };
}

function typeOk(t, v) {
  if (Array.isArray(t)) return t.some((x) => typeOk(x, v));
  switch (t) {
    case 'object': return v !== null && typeof v === 'object' && !Array.isArray(v);
    case 'array': return Array.isArray(v);
    case 'string': return typeof v === 'string';
    case 'integer': return Number.isInteger(v);
    case 'number': return typeof v === 'number';
    case 'boolean': return typeof v === 'boolean';
    case 'null': return v === null;
    default: return true;
  }
}

function validate(schema, v, path, base, errors) {
  if (schema.$ref) { const r = resolve(schema.$ref, base); return validate(r.node, v, path, r.base, errors); }
  if (schema.oneOf || schema.anyOf) {
    const alts = schema.oneOf || schema.anyOf;
    if (!alts.some((s) => { const e = []; validate(s, v, path, base, e); return e.length === 0; })) errors.push(path + ' : aucune variante valide');
    return;
  }
  if (schema.type && !typeOk(schema.type, v)) { errors.push(path + ' : type ' + schema.type + ' attendu'); return; }
  if (schema.enum && !schema.enum.includes(v)) errors.push(path + ' : valeur hors liste (' + JSON.stringify(v) + ')');
  if (typeof schema.minimum === 'number' && typeof v === 'number' && v < schema.minimum) errors.push(path + ' : sous le minimum');
  if (typeOk('object', v) && (schema.properties || schema.required || schema.additionalProperties === false)) {
    for (const k of schema.required || []) if (!(k in v)) errors.push(path + ' : « ' + k + ' » requis');
    for (const [k, val] of Object.entries(v)) {
      if (schema.properties && schema.properties[k]) validate(schema.properties[k], val, path + '.' + k, base, errors);
      else if (schema.additionalProperties === false) errors.push(path + ' : propriété inconnue « ' + k + ' »');
      else if (typeof schema.additionalProperties === 'object') validate(schema.additionalProperties, val, path + '.' + k, base, errors);
    }
  }
  if (Array.isArray(v) && schema.items) v.forEach((x, i) => validate(schema.items, x, path + '[' + i + ']', base, errors));
}

function check(model) {
  const errors = [];
  validate(docs['organization-model.json'], model, '$', 'organization-model.json', errors);
  return errors;
}

const example = JSON.parse(readFileSync(join(root, 'tests/fixtures/governance-qc-solidarite-cic.json'), 'utf8'));
assert.deepEqual(check(example), [], 'exemple CIC québécois invalide');

// Les nouveaux champs restent contrôlés.
const bad = structuredClone(example);
bad.memberClasses[0].subgroup = 'investor';
bad.bodies.find((b) => b.canonical_id === 'board').seatAllocation.push({ memberClassId: 'support', seats: -1 });
bad.identity.communityInterest = { collectivity: 'x' };
const errs = check(bad);
assert.ok(errs.some((e) => e.includes('subgroup')), 'sous-groupe hors liste non détecté');
assert.ok(errs.some((e) => e.includes('seats')), 'sièges négatifs non détectés');
assert.ok(errs.some((e) => e.includes('enabled')), 'communityInterest.enabled requis non détecté');
console.log('governance-schema : ok');
