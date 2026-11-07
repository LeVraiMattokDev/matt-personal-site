import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { site } from '../site.config.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const html = await readFile(path.join(root, 'index.html'), 'utf8');
assert.match(html, /<html lang="fr">/, 'Langue française');
assert.equal([...html.matchAll(/<h1[\s>]/g)].length, 1, 'Un titre principal');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
assert.equal(new Set(ids).size, ids.length, 'Identifiants uniques');
for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
  assert.ok(url.trim() && url !== '#', 'Pas de lien vide');
  if (url.startsWith('#')) assert.ok(ids.includes(url.slice(1)), `Ancre existante : ${url}`);
  else if (url.startsWith('./')) await access(path.resolve(root, url));
  else assert.fail(`Vérifier le lien externe ajouté : ${url}`);
}
assert.equal(typeof site.email, 'string');
if (site.email) assert.match(site.email, /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/);
assert.ok(Array.isArray(site.links));
for (const link of site.links) {
  const url = new URL(link.url);
  assert.equal(url.protocol, 'https:');
  assert.ok(!url.username && !url.password && link.label?.trim());
}
console.log('Contrôles réussis : langue, titre, identifiants, ancres, ressources locales et configuration.');
