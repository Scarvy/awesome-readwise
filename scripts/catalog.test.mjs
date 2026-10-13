import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mkdtemp, mkdir, readFile, writeFile, copyFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { renderCatalog, validateCatalog, fillTemplate } from './catalog.mjs';

const example = () => ({
  title: 'Example directory', introduction: 'A directory.',
  sections: [{ title: 'Tools', sections: [{
    title: 'An app', note: 'Updated **today**. [Details](https://example.com/help).',
    entries: [{ name: 'Project', url: 'https://example.com/project', description: 'Use `code` & <text>.',
      links: [{ name: 'RSS', url: 'https://example.com/feed' }],
      entries: [{ name: 'Guide', url: 'https://example.com/guide' }],
    }],
  }] }],
});

test('renders hierarchy, related links, inherited notes, and favicons in both outputs', () => {
  const output = renderCatalog(example());
  assert.equal(output.count, 2);
  assert.match(output.sections, /## Tools\n\n### An app/);
  assert.match(output.sections, /\n  - \[Guide\]\(https:\/\/example.com\/guide\)/);
  assert.match(output.sections, /\(\[RSS\]\(https:\/\/example.com\/feed\)\)/);
  assert.match(output.toc, /    - \[An app\]\(#an-app\)/);
  assert.match(output.toc, /<summary>Browse all apps and topics<\/summary>/);
  assert.match(output.categorySummaries, /data-category-summary="Tools"/);
  assert.equal((output.projects.match(/class="note"/g) || []).length, 2);
  assert.equal((output.projects.match(/data-category="Tools" data-topic="An app"/g) || []).length, 2);
  assert.match(output.projects, /domain=example.com&amp;sz=32/);
  assert.match(output.projects, /<code>code<\/code> &amp; &lt;text&gt;/);
  assert.match(output.projects, /href="https:\/\/example.com\/feed">RSS<\/a>/);
});

test('supports bold labels and an explicit website topic without adding TOC headings', () => {
  const catalog = example();
  Object.assign(catalog.sections[0].sections[0], { style: 'list-label', topic: 'Shortcuts' });
  const output = renderCatalog(catalog);
  assert.match(output.sections, /- \*\*An app:\*\*\n\n  -/);
  assert.doesNotMatch(output.toc, /An app/);
  assert.match(output.projects, /data-topic="Shortcuts"/);
});

test('escapes HTML and keeps same-name projects with different URLs', () => {
  const catalog = example();
  const entries = catalog.sections[0].sections[0].entries;
  entries.push({ name: 'Project', url: 'https://other.example.com/' });
  entries[0].name = '<img onerror="run()">';
  const output = renderCatalog(catalog);
  assert.equal(output.count, 3);
  assert.match(output.projects, /&lt;img onerror=&quot;run\(\)&quot;&gt;/);
  assert.doesNotMatch(output.projects, /<img onerror/);
});

test('renders explicit product labels and rejects ambiguous product metadata', () => {
  const catalog = example();
  const entry = catalog.sections[0].sections[0].entries[0];
  entry.products = ['Readwise', 'Reader'];
  const output = renderCatalog(catalog);
  assert.match(output.sections, /\*\(Readwise \+ Reader\)\*/);
  assert.match(output.projects, /class="product-pill product-readwise"/);
  assert.match(output.projects, /class="product-pill product-reader"/);
  assert.equal((output.projects.match(/aria-hidden="true"><path/g) || []).length, 2);
  for (const products of [[], ['Other'], ['Reader', 'Reader'], 'Readwise']) {
    entry.products = products;
    assert.throws(() => validateCatalog(catalog), /products/);
  }
});

test('rejects invalid URLs, unknown fields, and malformed catalog structure', () => {
  for (const url of ['javascript:alert(1)', '/relative/path', 'not a URL']) {
    const catalog = example();
    catalog.sections[0].sections[0].entries[0].url = url;
    assert.throws(() => validateCatalog(catalog), /url/);
  }
  const unknown = example();
  unknown.sections[0].section = [];
  assert.throws(() => validateCatalog(unknown), /catalog.sections\[0\].section/);
  assert.throws(() => validateCatalog({ ...example(), sections: [] }), /must not be empty/);
});

test('generates distinct anchors for repeated heading names', () => {
  const catalog = example();
  catalog.sections.push({ title: 'Tools', entries: [{ name: 'Extra', url: 'https://example.com/extra' }] });
  assert.match(renderCatalog(catalog).toc, /\[Tools\]\(#tools-1\)/);
});

test('validates template markers and inserts content without interpreting its placeholders', () => {
  assert.equal(fillTemplate('{{title}} {{introduction}}', { title: '{{introduction}}', introduction: '$&' }, ['title', 'introduction']), '{{introduction}} $&');
  assert.throws(() => fillTemplate('No marker', { projects: '' }, ['projects']), /missing/);
  assert.throws(() => fillTemplate('{{projects}} {{unknown}}', { projects: '' }, ['projects']), /Unsupported/);
});

test('CLI builds deterministically, checks staleness without writing, and preserves outputs on validation failure', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'readwise-catalog-'));
  try {
    await mkdir(join(directory, 'scripts'));
    await mkdir(join(directory, 'templates'));
    for (const file of ['build-site.mjs', 'catalog.mjs']) await copyFile(new URL(file, import.meta.url), join(directory, 'scripts', file));
    await writeFile(join(directory, 'templates', 'README.md'), '# {{title}}\n{{introduction}}\n{{toc}}\n{{sections}}\n');
    await writeFile(join(directory, 'templates', 'index.html'), '<main>{{categorySummaries}}{{projects}}</main>\n');
    await writeFile(join(directory, 'catalog.json'), JSON.stringify(example()));
    const run = (...args) => spawnSync(process.execPath, [join(directory, 'scripts', 'build-site.mjs'), ...args], { encoding: 'utf8' });
    assert.equal(run().status, 0);
    const before = await readFile(join(directory, 'README.md'), 'utf8');
    assert.equal(run().status, 0);
    assert.equal(await readFile(join(directory, 'README.md'), 'utf8'), before);
    assert.equal(run('--check').status, 0);
    await writeFile(join(directory, 'index.html'), 'stale');
    assert.equal(run('--check').status, 1);
    assert.equal(await readFile(join(directory, 'index.html'), 'utf8'), 'stale');
    const invalid = example();
    invalid.sections[0].sections[0].entries[0].url = 'file:///private/file';
    await writeFile(join(directory, 'catalog.json'), JSON.stringify(invalid));
    assert.notEqual(run().status, 0);
    assert.equal(await readFile(join(directory, 'README.md'), 'utf8'), before);
    assert.equal(await readFile(join(directory, 'index.html'), 'utf8'), 'stale');
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});
