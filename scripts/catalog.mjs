const escape = (text) => text.replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

const inline = (text) => escape(text)
  .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2">$1</a>')
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/\*([^*]+)\*/g, '<em>$1</em>');

function object(value, path, fields) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error(`${path} must be an object`);
  for (const key of Object.keys(value)) {
    if (!fields.includes(key)) throw new Error(`${path}.${key} is not a supported field`);
  }
}
function text(value, path, { optional = false, multiline = false, empty = false } = {}) {
  if (optional && value === undefined) return;
  if (typeof value !== 'string' || (!empty && !value.trim()) || (!multiline && /[\r\n]/.test(value))) {
    throw new Error(`${path} must be ${multiline ? 'text' : 'a single line of text'}`);
  }
}
function list(value, path) {
  if (!Array.isArray(value)) throw new Error(`${path} must be an array`);
}
function link(value, path) {
  object(value, path, ['name', 'url']);
  text(value.name, `${path}.name`);
  text(value.url, `${path}.url`);
  let url;
  try { url = new URL(value.url); } catch { throw new Error(`${path}.url must be an absolute HTTP(S) URL`); }
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error(`${path}.url must use HTTP or HTTPS`);
}
export function validateCatalog(catalog) {
  object(catalog, 'catalog', ['title', 'introduction', 'sections']);
  text(catalog.title, 'catalog.title');
  text(catalog.introduction, 'catalog.introduction', { multiline: true });
  list(catalog.sections, 'catalog.sections');
  if (!catalog.sections.length) throw new Error('catalog.sections must not be empty');
  let count = 0;
  function entries(items, path) {
    list(items, path);
    items.forEach((entry, index) => {
      const at = `${path}[${index}]`;
      object(entry, at, ['name', 'url', 'description', 'products', 'links', 'entries']);
      link({ name: entry.name, url: entry.url }, at);
      if (entry.products !== undefined) {
        list(entry.products, `${at}.products`);
        if (!entry.products.length || new Set(entry.products).size !== entry.products.length || entry.products.some(product => !['Readwise', 'Reader'].includes(product))) {
          throw new Error(`${at}.products must contain Readwise, Reader, or both without duplicates`);
        }
      }
      text(entry.description, `${at}.description`, { optional: true, empty: true });
      if (entry.links !== undefined) {
        list(entry.links, `${at}.links`);
        entry.links.forEach((item, i) => link(item, `${at}.links[${i}]`));
      }
      count++;
      if (entry.entries !== undefined) entries(entry.entries, `${at}.entries`);
    });
  }
  function sections(items, path, depth = 2) {
    list(items, path);
    items.forEach((section, index) => {
      const at = `${path}[${index}]`;
      object(section, at, ['title', 'description', 'note', 'style', 'topic', 'entries', 'sections']);
      text(section.title, `${at}.title`);
      for (const key of ['description', 'note']) text(section[key], `${at}.${key}`, { optional: true, multiline: true });
      text(section.topic, `${at}.topic`, { optional: true });
      if (section.style !== undefined && !['heading', 'label', 'list-label'].includes(section.style)) throw new Error(`${at}.style must be heading, label, or list-label`);
      if (depth > 6) throw new Error(`${at} is nested too deeply for Markdown headings`);
      if (section.entries !== undefined) entries(section.entries, `${at}.entries`);
      if (section.sections !== undefined) sections(section.sections, `${at}.sections`, depth + 1);
    });
  }
  sections(catalog.sections, 'catalog.sections');
  if (!count) throw new Error('The catalog must contain at least one project');
}

const markdownName = name => name.replace(/[\\[\]]/g, '\\$&');
const markdownLink = ({ name, url }) => `[${markdownName(name)}](${url.replace(/[()]/g, character => character === '(' ? '%28' : '%29')})`;

export function renderCatalog(catalog) {
  validateCatalog(catalog);
  const projects = [], headings = [], slugs = new Map();
  function slug(title) {
    const base = title.toLowerCase().replace(/[^\p{L}\p{N}\p{M}_ -]/gu, '').replace(/ /g, '-');
    const count = slugs.get(base) || 0;
    slugs.set(base, count + 1);
    return count ? `${base}-${count}` : base;
  }
  const titleSlug = slug(catalog.title);
  function renderEntries(entries = [], indent = '', category, topic, notes) {
    return entries.map(entry => {
      projects.push({ ...entry, category, topic, notes });
      const extraLinks = entry.links?.map(item => ` (${markdownLink(item)})`).join('') || '';
      const productLabels = entry.products?.length ? ` *(${entry.products.join(' + ')})*` : '';
      const line = `${indent}- ${markdownLink(entry)}${extraLinks}${productLabels}${entry.description ? ` - ${entry.description}` : ''}`;
      const children = entry.entries?.length ? '\n' + renderEntries(entry.entries, indent + '  ', category, topic, notes) : '';
      return line + children;
    }).join('\n');
  }
  function renderSections(sections, level = 2, category = '', notes = [], indent = '') {
    return sections.map(section => {
      const currentCategory = category || section.title;
      const currentTopic = section.topic || (category ? section.title : '');
      const currentNotes = section.note ? [...notes, section.note] : notes;
      const style = section.style || 'heading';
      let heading;
      if (style === 'heading') {
        heading = `${'#'.repeat(level)} ${section.title}`;
        headings.push({ title: section.title, slug: slug(section.title), level });
      } else {
        heading = `${indent}${style === 'list-label' ? '- ' : ''}**${section.title}:**`;
      }
      const entryIndent = style === 'list-label' ? indent + '  ' : indent;
      const parts = [heading, section.description,
        renderEntries(section.entries, entryIndent, currentCategory, currentTopic, currentNotes),
        section.sections?.length ? renderSections(section.sections, level + 1, currentCategory, currentNotes, entryIndent) : '',
        section.note ? section.note.split('\n').map(line => `${entryIndent}> ${line}`).join('\n') : '',
      ].filter(Boolean);
      return parts.join('\n\n');
    }).join('\n\n');
  }
  const sections = renderSections(catalog.sections);
  const contributingSlug = slug('Contributing');
  const navigationLink = heading => `${'  '.repeat(heading.level - 1)}- [${heading.title}](#${heading.slug})`;
  const quickLinks = [`- [${catalog.title}](#${titleSlug})`, ...headings.filter(heading => heading.level === 2).map(navigationLink), `  - [Contributing](#${contributingSlug})`].join('\n');
  const allTopics = headings.map(navigationLink).join('\n');
  const toc = `${quickLinks}\n\n<details>\n<summary>Browse all apps and topics</summary>\n\n${allTopics}\n\n</details>`;
  const cards = projects.map(({ name, url, description, products = [], links = [], category, topic, notes }) => {
    const label = [category, topic].filter(Boolean).join(' / ');
    const fallback = category.toLowerCase() === 'official apps' ? 'The official app from Readwise.' : `Explore ${name}.`;
    const extraLinks = links.map(item => ` <a href="${escape(item.url)}">${escape(item.name)}</a>`).join('');
    const note = notes.map(value => `<p class="note">${inline(value.replace(/\n/g, ' '))}</p>`).join('');
    const favicon = `https://www.google.com/s2/favicons?domain=${encodeURIComponent(new URL(url).hostname)}&sz=32`;
    const pills = products.map(product => {
      const symbol = product === 'Reader'
        ? '<path d="M8 3v10M8 3C6 1.5 3 1.5 1 2v10c2-.5 5-.5 7 1 2-1.5 5-1.5 7-1V2c-2-.5-5-.5-7 1Z"/>'
        : '<path d="m4 11 6-8 3 2-6 8H3v-3l1 1ZM2 15h12"/>';
      return `<span class="product-pill product-${product.toLowerCase()}"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" aria-hidden="true">${symbol}</svg>${product}</span>`;
    }).join('');
    const badges = pills ? `<div class="product-pills" aria-label="Works with">${pills}</div>` : '';
    return `        <article class="project" data-category="${escape(category)}" data-topic="${escape(topic)}"><p class="topic">${escape(label)}</p><h3><a href="${escape(url)}"><img class="favicon" src="${escape(favicon)}" alt="" width="20" height="20" loading="lazy" decoding="async" referrerpolicy="no-referrer"><span class="project-name">${escape(name)}</span><span class="external-arrow" aria-hidden="true">↗</span></a></h3><p class="description">${inline(description || fallback)}${extraLinks}</p>${note}${badges}</article>`;
  }).join('\n');
  const categorySummaries = catalog.sections.map(section => `<p data-category-summary="${escape(section.title)}" hidden>${inline(section.description || `Browse ${section.title}.`)}</p>`).join('\n');
  return { title: catalog.title, introduction: catalog.introduction, toc, sections, projects: cards, categorySummaries, count: projects.length };
}

export function fillTemplate(template, values, keys) {
  for (const key of keys) {
    const marker = `{{${key}}}`;
    if (!template.includes(marker)) throw new Error(`Template is missing ${marker}`);
  }
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => {
    if (!keys.includes(key)) throw new Error(`Unsupported template placeholder {{${key}}}`);
    return values[key];
  });
}
