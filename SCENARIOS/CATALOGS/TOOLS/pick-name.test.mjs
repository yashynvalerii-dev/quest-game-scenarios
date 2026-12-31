import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { pickName } from './pick-name.mjs';
const cat = JSON.parse(readFileSync(new URL('../stalker-npc-names.ru.json', import.meta.url)));

test('every role has 12 weighted names, unique across the catalog', () => {
  const all = Object.values(cat.byRole).flat();
  assert.equal(new Set(all.map(e => e.name)).size, all.length);
  for (const [role, list] of Object.entries(cat.byRole)) {
    assert.ok(list.length >= 12, role);
    for (const e of list) { assert.ok(e.weight >= 1 && e.weight <= 3); for (const t of e.tags) assert.ok(cat.tags[t], t); }
  }
});
test('same seed gives the same name, other seeds vary', () => {
  assert.equal(pickName(cat, 'mentor', { seed: 'p1' }), pickName(cat, 'mentor', { seed: 'p1' }));
  const names = new Set(Array.from({ length: 40 }, (_, i) => pickName(cat, 'mentor', { seed: 'p' + i })));
  assert.ok(names.size >= 5);
});
test('avoid removes tags, prefer shifts the choice', () => {
  for (let i = 0; i < 50; i++) {
    const n = pickName(cat, 'bandit', { seed: 's' + i, avoid: ['city'] });
    assert.notEqual(n, 'Фикса');
  }
  let lab = 0;
  for (let i = 0; i < 200; i++) {
    const n = pickName(cat, 'researcher', { seed: 'r' + i, prefer: { tutorial: 4 } });
    if (cat.byRole.researcher.find(e => e.name === n).tags.includes('tutorial')) lab++;
  }
  assert.ok(lab > 130, String(lab));
});
test('no repeats within one game', () => {
  const used = new Set();
  const got = Array.from({ length: 12 }, (_, i) => pickName(cat, 'local', { seed: 'g', used }));
  assert.equal(new Set(got).size, 12);
  assert.equal(pickName(cat, 'local', { seed: 'g', used }), null);
});
