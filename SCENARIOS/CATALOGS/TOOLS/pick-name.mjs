// Weighted, seeded nickname picker for CATALOGS/stalker-npc-names.ru.json (schema 2).
// Pattern: weighted random table with tag modifiers (loot/name tables), deterministic per seed.
// pickName(catalog, role, { seed, prefer: {tag: factor}, avoid: [tag], used: Set })
export function hashSeed(text) {
  let h = 2166136261;
  for (const ch of String(text)) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function mulberry32(a) {
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export function scoreOf(entry, prefer = {}, avoid = []) {
  const tags = entry.tags || [];
  if (tags.some(t => avoid.includes(t))) return 0;
  let w = Number(entry.weight) || 1;
  for (const t of tags) if (prefer[t] > 0) w *= prefer[t];
  return w;
}
export function pickName(catalog, role, { seed = '', prefer = {}, avoid = [], used = new Set() } = {}) {
  const list = (catalog.byRole?.[role] || []).map(e => typeof e === 'string' ? { name: e, weight: 1, tags: [] } : e);
  const pool = list.filter(e => !used.has(e.name)).map(e => [e, scoreOf(e, prefer, avoid)]).filter(([, w]) => w > 0);
  if (!pool.length) return null;
  const total = pool.reduce((s, [, w]) => s + w, 0);
  let r = mulberry32(hashSeed(`${seed}|${role}`))() * total;
  for (const [e, w] of pool) { r -= w; if (r < 0) { used.add(e.name); return e.name; } }
  const last = pool[pool.length - 1][0]; used.add(last.name); return last.name;
}
