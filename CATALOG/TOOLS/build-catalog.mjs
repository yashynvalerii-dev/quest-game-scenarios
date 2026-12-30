#!/usr/bin/env node
// Builds CATALOG/catalog.json from CATALOG/items/<slug>/{meta.json, quest.json} (owner 2026-12-30: one catalog of
// scenarios the studio imports from). Node, no packages: `node CATALOG/TOOLS/build-catalog.mjs` — and commit the result.
import {readdirSync, readFileSync, writeFileSync, statSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SECTIONS = ['training', 'demo', 'quest'];
const STATUSES = ['draft', 'lab', 'field'];
const items = [], problems = [];
for (const slug of readdirSync(join(root, 'items')).sort()) {
  const dir = join(root, 'items', slug);
  if (!statSync(dir).isDirectory()) continue;
  let meta, quest;
  try { meta = JSON.parse(readFileSync(join(dir, 'meta.json'), 'utf8')); } catch (e) { problems.push(`${slug}: meta.json — ${e.message}`); continue; }
  try { quest = JSON.parse(readFileSync(join(dir, 'quest.json'), 'utf8')); } catch (e) { problems.push(`${slug}: quest.json — ${e.message}`); continue; }
  const need = ['title', 'icon', 'description', 'section', 'version', 'updated'];
  for (const k of need) if (!meta[k]) problems.push(`${slug}: meta.${k} missing`);
  if (meta.slug !== slug) problems.push(`${slug}: meta.slug must be «${slug}»`);
  if (!SECTIONS.includes(meta.section)) problems.push(`${slug}: section ${meta.section} — one of ${SECTIONS}`);
  if (meta.status && !STATUSES.includes(meta.status)) problems.push(`${slug}: status ${meta.status} — one of ${STATUSES}`);
  if (quest.format !== 'quest-game/scenario' || !quest.id) problems.push(`${slug}: quest.json is not a Quest Game scenario`);
  if (String(meta.description).length > 220) problems.push(`${slug}: description longer than 220`);
  items.push({...meta, questId: quest.id, questTitle: quest.title || '', file: `items/${slug}/quest.json`, bytes: statSync(join(dir, 'quest.json')).size});
}
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
items.sort((a, b) => String(b.updated).localeCompare(String(a.updated)) || a.title.localeCompare(b.title));
writeFileSync(join(root, 'catalog.json'), JSON.stringify({format: 'quest-game/catalog', version: 1, items}, null, 1) + '\n');
console.log(`catalog.json: ${items.length} scenarios`);
