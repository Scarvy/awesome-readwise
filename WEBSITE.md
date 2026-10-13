# Awesome Readwise website

A static, responsive directory styled after the Readwise docs. Search project names,
descriptions, categories, and apps; filter by category or topic; sort by name; and
share the current filters using the page URL. All projects remain available when
JavaScript is disabled.

Desktop navigation uses a fixed 254px sidebar. Below 768px, categories move into
a dropdown above the search area. App and sort filters stack below 400px to keep
their selected values readable.

Categories use solid SVG icons in 24px rounded blue tiles in the desktop sidebar,
beside the selected mobile category, and in the results heading. The icon mapping
lives in `script.js`. Icons are decorative; text labels remain
available to screen readers. The mobile dropdown keeps its native keyboard controls.

Project icons use Google's favicon service with each link's hostname. Icons load
lazily and are hidden if unavailable.

## Update the directory

Edit `catalog.json`, then generate both the Markdown list and website with Node.js:

```sh
node scripts/build-site.mjs
```

Commit `catalog.json` and the regenerated `README.md` and `index.html` together.
Both outputs use the catalog's links, descriptions, ordering, and notes, including
archived/deprecated labels and the community shortcuts' date warning. The generator
validates the catalog before writing either output. It does not check project availability.

To check that both generated files are current without changing them:

```sh
node scripts/build-site.mjs --check
```

## Catalog format

The catalog is plain JSON so Node.js can read it without extra packages. Its
`sections` array controls category order. Each section has a `title` and may contain
`entries`, nested `sections`, a `description`, and a `note`.

```json
{
  "title": "My category",
  "sections": [
    {
      "title": "My app",
      "entries": [
        {
          "name": "project-name",
          "url": "https://example.com/",
          "description": "A short description ending with a period.",
          "products": ["Readwise"]
        }
      ]
    }
  ]
}
```

Place this section inside the catalog's top-level `sections` array. The top-level
section becomes the website category; the nested section becomes its app/topic
filter. Array order is used in both outputs. Project names need not be unique.

Categories describe the main reason to use a project: official apps, imports,
exports, backups, reading and highlights, automation and sharing, AI and assistants,
developer tools, or guides and community. Choose the project's
main purpose and list it once. Subsections identify an app or a specific task;
keep them alphabetical where possible. Related blog posts and tutorials can remain
nested beneath their parent project.

Import and export directions are relative to Readwise or Reader. Imports bring
content into either product; exports send it to another app or file. Backups are
tools whose primary purpose is keeping an archival copy. A Markdown export for use
in a notes app belongs under Exports. Keep tools with broader or bidirectional
workflows in their main task category.

Every catalog entry has an explicit `products` array: `["Readwise"]`, `["Reader"]`,
or `["Readwise", "Reader"]`. These generate labeled card pills with a highlight
symbol for Readwise and a book symbol for Reader, plus product labels in Markdown.
Classify the actual supported product rather than inferring it from the repository
name (for example, a Moon+ Reader integration can target Readwise). Both product
names are included in website search.

Each top-level `description` explains the category in the README and beneath the
website's results heading. The README starts with category links and keeps the full
app/topic index in an expandable list.

- `links` on an entry adds related links such as RSS feeds.
- `entries` on an entry adds nested resources, such as a related blog post. They
  appear beneath their parent in Markdown and as individual cards on the website.
- `note` on a section appears as a Markdown blockquote and on every website card
  in that section, including its descendants.
- `style` on a section defaults to `heading`. Use `label` for bold group labels
  or `list-label` for a bold label in a bullet list. These labels are omitted from
  the Markdown table of contents.
- `topic` on a section optionally overrides its website topic label.

Descriptions and notes support Markdown links, emphasis, and inline code. Project
and related-link URLs must use HTTP or HTTPS. Missing descriptions use a short
fallback on the website.

## Templates and checks

Change website markup in `templates/index.html` and README prose in
`templates/README.md`. `styles.css` and `script.js` remain directly editable.
`README.md` and `index.html` are generated outputs; direct edits to them are
overwritten by the next build. The templates' `{{...}}` placeholders insert the
catalog content.

Run the generator tests with:

```sh
node --test scripts/catalog.test.mjs
```

## Preview

Open `index.html` in a browser. No package installation or build step is needed
to view the checked-in website.

## Publish with GitHub Pages

In the repository's **Settings → Pages**, choose **Deploy from a branch**, select
your branch, and choose **/ (root)**. The page will be available at
`https://scarvy.github.io/awesome-readwise/` once published.

The public site needs only `index.html`, `styles.css`, and `script.js`. Relative
asset paths also support other static hosts and repository subdirectories.
