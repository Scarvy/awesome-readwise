# Contributing

Thanks for helping keep Awesome Readwise useful. Additions, fixes, and removals of dead projects are all welcome.

## Adding a project

Open a pull request that adds one line to the right section of `README.md`:

```markdown
- [name](link) *(Highlights)* - What it does, in one short sentence.
```

- **Pick the closest section.** Sections are grouped by what the project does (Imports, Exports, Reading & highlights, and so on), then by the app it works with. If nothing fits, add a new `###` heading in the right place and a matching line under Contents.
- **Say which app it works with** by putting `*(Highlights)*`, `*(Reader)*`, `*(Books)*`, or `*(Highlights + Reader)*` right after the link. Leave it off for resources that cover all of Readwise, such as the official docs.
- **Write a plain description.** Start with a capital letter, end with a period, and don't repeat the project's name. "Syncs Kobo annotations to Readwise." works; "kobo-sync is an awesome tool that…" doesn't.
- **Add a demo if you have one.** If the project's README has a GIF, video, or screenshot of it working, add ` ([demo](link))` after the description.
- **Leave off the star badge.** A workflow adds one to every GitHub repository after your change is merged.
- **List new entries at the end of their section.**

## What belongs here

Projects should:

- be public and work with Readwise Highlights, Reader, or Books today;
- link to their own repository or website;
- explain what they do and how to install or use them.

## Updating or removing a project

- If a project's author has archived it or says it is no longer maintained, add `**Archived**` before the dash: `- [name](link) *(Reader)* **Archived** - Description.`
- If a link is dead and the project can't be found elsewhere, remove the line.
- If a project moved, update its link.

## Checks

Every pull request runs [awesome-lint](https://github.com/sindresorhus/awesome-lint), which checks formatting such as link style, capitalization, and duplicate links. To run it yourself:

```sh
npx awesome-lint
```

It also runs [typos](https://github.com/crate-ci/typos) to catch common misspellings. To run it yourself, and to fix what it finds:

```sh
uvx typos
uvx typos --write-changes
```

If typos flags a project name that is spelled correctly, add it under `[default.extend-words]` in `typos.toml`.

After a change to `README.md` is merged into `main`, the Stars workflow runs `scripts/update_stars.py` to add any missing star badges and commits the result. To run it yourself:

```sh
python3 scripts/update_stars.py
python3 -m unittest discover -s scripts -p 'test_*.py'
```

## License

This list is dedicated to the public domain under [CC0 1.0](LICENSE). By contributing, you agree to release your contribution under the same terms.
