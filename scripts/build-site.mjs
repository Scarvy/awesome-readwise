import { readFile, writeFile } from 'node:fs/promises';
import { renderCatalog, fillTemplate } from './catalog.mjs';

const root = new URL('../', import.meta.url);
const args = process.argv.slice(2);
if (args.some(arg => arg !== '--check')) throw new Error('Usage: node scripts/build-site.mjs [--check]');
const catalog = JSON.parse(await readFile(new URL('catalog.json', root), 'utf8'));
const rendered = renderCatalog(catalog);
// Prepare and validate both outputs before writing either generated file.
const outputs = [];
for (const [name, keys] of [
  ['README.md', ['title', 'introduction', 'toc', 'sections']],
  ['index.html', ['projects', 'categorySummaries']],
]) {
  const template = await readFile(new URL(`templates/${name}`, root), 'utf8');
  outputs.push({ name, content: fillTemplate(template, rendered, keys) });
}
if (args.includes('--check')) {
  let stale = false;
  for (const { name, content } of outputs) {
    const current = await readFile(new URL(name, root), 'utf8').catch(error => {
      if (error.code === 'ENOENT') return null;
      throw error;
    });
    if (current !== content) { console.error(`${name} is out of date. Run node scripts/build-site.mjs.`); stale = true; }
  }
  if (stale) process.exitCode = 1;
  else console.log(`Both generated files match catalog.json (${rendered.count} entries).`);
} else {
  for (const { name, content } of outputs) await writeFile(new URL(name, root), content);
  console.log(`Generated README.md and index.html from catalog.json (${rendered.count} entries).`);
}
