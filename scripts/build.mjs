import { mkdir, copyFile, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const destination = path.join(root, 'dist');
await rm(destination, { recursive: true, force: true });
await mkdir(destination);
for (const file of ['index.html', 'styles.css', 'script.js', 'site.config.js', 'favicon.svg']) {
  await copyFile(path.join(root, file), path.join(destination, file));
}
console.log('Build terminé : dist/ (5 fichiers statiques, aucune dépendance).');
