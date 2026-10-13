# Awesome Readwise website

A static, responsive directory styled after the Readwise docs. Search project names,
descriptions, categories, and apps; filter by category or topic; sort by name; and
share the current filters using the page URL. All projects remain available when
JavaScript is disabled.

Desktop navigation uses a fixed 254px sidebar. Below 768px, categories move into
a dropdown above the search area. App and sort filters stack below 400px to keep
their selected values readable.

Project icons use Google's favicon service with each link's hostname. Icons load
lazily and are hidden if unavailable.

## Update the directory

Edit `README.md` as usual, then regenerate the project entries with Node.js:

```sh
node scripts/build-site.mjs
```

Commit the regenerated `index.html` alongside your README changes. The site uses
the README's links and descriptions, including archived/deprecated labels and the
community shortcuts' date warning. It does not check project availability.

## Preview

Open `index.html` in a browser. No package installation or build step is needed
to view the checked-in website.

## Publish with GitHub Pages

In the repository's **Settings → Pages**, choose **Deploy from a branch**, select
your branch, and choose **/ (root)**. The page will be available at
`https://scarvy.github.io/awesome-readwise/` once published.

The public site needs only `index.html`, `styles.css`, and `script.js`. Relative
asset paths also support other static hosts and repository subdirectories.
