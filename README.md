# Awesome Readwise [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

![Awesome Readwise: apps, plugins, and integrations for Readwise Highlights, Reader, and Books](assets/banner.png)

> [!NOTE]
> In October 2026, [Readwise became a product suite](https://blog.readwise.io/readwise-books/#3-how-the-readwise-ecosystem-is-evolving-and-how-all-three-products-will-grow-together). Readwise remains the company name and masterbrand, and Readwise Highlights is the new name of the original Readwise product. Entries tagged *(Highlights)* work with the app formerly called Readwise.

A curated list of libraries, plugins, software, and resources for Readwise's apps: Highlights (the original highlights app), Reader (the read-it-later app), and Books (the ebook store and app). For official software, visit [Readwise's GitHub page](https://github.com/readwiseio). *(Highlights)*, *(Reader)*, *(Books)*, and *(Highlights + Reader)* say which app an entry works with, **Archived** marks projects their authors no longer maintain, and *demo* links go to a GIF, video, or screenshot.

## Contents

- [Imports](#imports)
- [Exports](#exports)
- [Backups](#backups)
- [Reading & highlights](#reading--highlights)
- [Automation & sharing](#automation--sharing)
- [AI & assistants](#ai--assistants)
- [Apps that support Readwise](#apps-that-support-readwise)
- [Developer tools](#developer-tools)
- [Guides & community](#guides--community)
- [Official resources](#official-resources)

## Imports

Bring highlights, notes, and documents into Readwise or Reader.

### Audiobooks

- [audiobookshelf-readwise-sync](https://github.com/cliophate/audiobookshelf-readwise-sync) ![Stars](https://img.shields.io/github/stars/cliophate/audiobookshelf-readwise-sync?style=social) *(Books)* - Syncs Audiobookshelf listening sessions and progress to Readwise Books with Docker.
- [clip](https://github.com/mhdempsey/clip) ![Stars](https://img.shields.io/github/stars/mhdempsey/clip?style=social) *(Highlights)* - Mac and iPhone apps that turn moments in DRM-free audiobooks into text highlights in Readwise.
- [earlights](https://github.com/jeffrto/earlights) ![Stars](https://img.shields.io/github/stars/jeffrto/earlights?style=social) *(Highlights)* - A Linux command-line tool that turns Audible bookmarks into text highlights and sends them to Readwise.
- [Gleeman](https://gleemanapp.com) *(Highlights + Books)* - An iPhone audiobook player for DRM-free files that sends highlights to Readwise and listening sessions to Readwise Books, with a one-time purchase.

### Bluesky

- [bsky-readwise](https://github.com/htried/bsky-readwise) ![Stars](https://img.shields.io/github/stars/htried/bsky-readwise?style=social) *(Highlights + Reader)* - Syncs Bluesky bookmarks into Readwise and Reader.

### Book summaries

- [Blinkist-to-Readwise](https://github.com/tibobrc/Blinkist-to-Readwise) ![Stars](https://img.shields.io/github/stars/tibobrc/Blinkist-to-Readwise?style=social) *(Highlights)* - Export highlights to Readwise.
- [shortform-to-readwise](https://github.com/nicolevanderhoeven/shortform-to-readwise) ![Stars](https://img.shields.io/github/stars/nicolevanderhoeven/shortform-to-readwise?style=social) *(Highlights)* - Import highlights from Shortform.com.

### Browser capture & actions

- [comments-to-readwise](https://github.com/marcus-crane/comments-to-readwise) ![Stars](https://img.shields.io/github/stars/marcus-crane/comments-to-readwise?style=social) *(Highlights)* - A basic extension for sending comments to Readwise as "tweets". ([demo](https://github.com/marcus-crane/comments-to-readwise/blob/main/docs/example.png))
- [plus-readwise](https://github.com/jchen1/plus-readwise) ![Stars](https://img.shields.io/github/stars/jchen1/plus-readwise?style=social) *(Highlights)* - Save snippets from the browser to Readwise.
- [PopClip](https://www.popclip.app/extensions/#q=readwise) *(Highlights)* - Instant text actions to save highlights to Readwise.
- [readwise-reader-importer](https://github.com/Glyphack/readwise-reader-importer) ![Stars](https://img.shields.io/github/stars/Glyphack/readwise-reader-importer?style=social) *(Reader)* - A Chrome extension that imports YouTube playlists into Reader.
- [featherwise](https://github.com/jaygoldman/featherwise) ![Stars](https://img.shields.io/github/stars/jaygoldman/featherwise?style=social) *(Highlights + Reader)* - A Chrome extension and userscript that saves pages to Reader and selections to Readwise with minimal permissions.
- [readwise-save-translated](https://github.com/FelixHuoEZ/readwise-save-translated) ![Stars](https://img.shields.io/github/stars/FelixHuoEZ/readwise-save-translated?style=social) *(Reader)* - A Chrome extension that saves the translated version of a page to Reader.
- [SimpleReadwiseReadLater](https://github.com/brzzdev/SimpleReadwiseReadLater) ![Stars](https://img.shields.io/github/stars/brzzdev/SimpleReadwiseReadLater?style=social) *(Reader)* - A Chrome and Firefox extension that saves the current tab to Later in Reader with one click.

### Calibre

- [calibre-plugin-readwise](https://github.com/iamwillbar/calibre-plugin-readwise) ![Stars](https://img.shields.io/github/stars/iamwillbar/calibre-plugin-readwise?style=social) *(Highlights)* - An export plugin for Calibre. ([demo](https://user-images.githubusercontent.com/3266447/107865551-7d952c80-6e1c-11eb-9ff3-3b8586defd68.GIF))
- [calibre-readwise-books](https://github.com/Scarvy/calibre-readwise-books) ![Stars](https://img.shields.io/github/stars/Scarvy/calibre-readwise-books?style=social) *(Books)* - Calibre plugin for macOS that records reading sessions in the e-book viewer and syncs them, along with highlights and notes, to Readwise Books.
- [calibre-readwise](https://github.com/andrewfoster/calibre-readwise) ![Stars](https://img.shields.io/github/stars/andrewfoster/calibre-readwise?style=social) *(Reader)* - A Calibre plugin that converts books to EPUB and uploads them to Reader and Books.
- [send-to-readwise](https://github.com/parisjprado/send-to-readwise) ![Stars](https://img.shields.io/github/stars/parisjprado/send-to-readwise?style=social) *(Books)* - A Calibre plugin that uploads DRM-free EPUBs to Readwise Books.

### Dalibre

- [dalibre-readwise-reader](https://github.com/taichijma/dalibre-readwise-reader) ![Stars](https://img.shields.io/github/stars/taichijma/dalibre-readwise-reader?style=social) *(Reader)* - A Dalibre plugin that sends EPUB books to Reader.

### Diigo

- [diiggo-to-readwise](https://github.com/dexter-stpierre/diiggo-to-readwise) ![Stars](https://img.shields.io/github/stars/dexter-stpierre/diiggo-to-readwise?style=social) *(Highlights)* - Sync Diigo highlights to Readwise.

### Discord

- [Readwise Discord bot](https://docs.readwise.io/readwise/docs/faqs/discord-bot) *(Highlights)* - The official Discord bot lets members save messages, links, and images to their Readwise Library.

### Drafts

- [Drafts - Readwise](https://actions.getdrafts.com/a/1fl) *(Highlights)* - Add highlights from Drafts to Readwise.
- [Drafts - Readwise Reader](https://actions.getdrafts.com/a/2E9) *(Reader)* - Add highlights from Drafts to Reader.

### ElevenReader

- [9wise](https://github.com/jeffrto/9wise) ![Stars](https://img.shields.io/github/stars/jeffrto/9wise?style=social) *(Highlights)* - A web app that sends ElevenReader highlights to Readwise without duplicates.

### Files & documents

- [pdf2reader](https://github.com/lancejohnson/pdf2reader) ![Stars](https://img.shields.io/github/stars/lancejohnson/pdf2reader?style=social) *(Reader)* - Converts PDFs into clean EPUBs with a vision model and sends them to Reader.
- [readwise-reader-import](https://github.com/pdugan20/readwise-reader-import) ![Stars](https://img.shields.io/github/stars/pdugan20/readwise-reader-import?style=social) *(Reader)* - Converts Markdown into clean, highlightable Reader articles.

### flomo

- [flomo2Readwise](https://github.com/Bachery/flomo2Readwise) ![Stars](https://img.shields.io/github/stars/Bachery/flomo2Readwise?style=social) *(Highlights)* - Imports flomo memos into Readwise every day with a GitHub Action.

### Google Docs

- [reader-google-docs](https://github.com/marcus-crane/reader-google-docs) ![Stars](https://img.shields.io/github/stars/marcus-crane/reader-google-docs?style=social) *(Reader)* **Archived** - Import Google Docs into Reader.

### Kindle

- [kindle2readwise](https://github.com/biokraft/kindle2readwise) ![Stars](https://img.shields.io/github/stars/biokraft/kindle2readwise?style=social) *(Highlights)* - A Python app for exporting Kindle highlights to Readwise.
- [kindle-readwise](https://github.com/dpashutskii/kindle-readwise) ![Stars](https://img.shields.io/github/stars/dpashutskii/kindle-readwise?style=social) *(Books)* - Sends reading sessions from a jailbroken Kindle's own reader to Readwise Books.
- [kindle-highlights-recovery](https://github.com/K3yg/kindle-highlights-recovery) ![Stars](https://img.shields.io/github/stars/K3yg/kindle-highlights-recovery?style=social) *(Highlights)* - Rebuilds My Clippings.txt on newer Kindle firmware so highlights can be imported into Readwise.
- [kindle2readwise](https://github.com/wygplay/kindle2readwise) ![Stars](https://img.shields.io/github/stars/wygplay/kindle2readwise?style=social) *(Highlights)* - Converts a Chinese-language Kindle My Clippings.txt file into a CSV for Readwise.

### Kobo

- [kobo-to-readwise](https://github.com/zakkolar/kobo-to-readwise) ![Stars](https://img.shields.io/github/stars/zakkolar/kobo-to-readwise?style=social) *(Highlights)* - Extract highlights from Kobo devices and convert them into a CSV file for Readwise.
- [kobo_readwise](https://github.com/taiansu/kobo_readwise) ![Stars](https://img.shields.io/github/stars/taiansu/kobo_readwise?style=social) *(Highlights)* - Send Kobo eReader bookmarks to Readwise.
- [kobwise](https://github.com/osteel/kobwise) ![Stars](https://img.shields.io/github/stars/osteel/kobwise?style=social) *(Highlights)* - Convert Kobo annotations into Readwise highlights. ([demo](https://github.com/osteel/kobwise/blob/main/art/preview.png))
- [october](https://github.com/marcus-crane/october) ![Stars](https://img.shields.io/github/stars/marcus-crane/october?style=social) *(Highlights)* - A simple GUI for retrieving Kobo highlights and syncing them with Readwise.
- [readwise-kobo-sync-plugin](https://github.com/pidal/readwise-kobo-sync-plugin) ![Stars](https://img.shields.io/github/stars/pidal/readwise-kobo-sync-plugin?style=social) *(Highlights)* - Sends highlights and notes from Kobo's built-in reader to Readwise over Wi-Fi.

### LiquidText

- [LT→R](https://gregwolanski.com/lt2r?ref=awesome-readwise) *(Highlights)* - Add grouped highlights to your imports from LiquidText into Readwise.

### Local highlights

- [Readwise.md](https://github.com/bobbyhiddn/Readwise.md) ![Stars](https://img.shields.io/github/stars/bobbyhiddn/Readwise.md?style=social) *(Highlights)* - A script that pushes all quotes from a folder to Readwise.
- [readwise-note-extractor](https://github.com/elchead/readwise-note-extractor) ![Stars](https://img.shields.io/github/stars/elchead/readwise-note-extractor?style=social) *(Highlights)* - Export markdown highlights to Readwise.
- [folio](https://github.com/GustavoCaso/folio) ![Stars](https://img.shields.io/github/stars/GustavoCaso/folio?style=social) *(Highlights)* - A self-hosted EPUB reader that sends its highlights to Readwise.
- [clipboard-to-readwise](https://github.com/ben25w/clipboard-to-readwise) ![Stars](https://img.shields.io/github/stars/ben25w/clipboard-to-readwise?style=social) *(Highlights)* - A macOS menu bar app that saves clipboard text as Readwise highlights.

### Logseq

- [logseq-readwise-reader-export](https://github.com/pstuifzand/logseq-readwise-reader-export) ![Stars](https://img.shields.io/github/stars/pstuifzand/logseq-readwise-reader-export?style=social) *(Reader)* - Export blocks to Readwise Reader. ([demo](https://github.com/pstuifzand/logseq-readwise-reader-export/blob/main/export-to-readwise-with-note.png))

### Mastodon

- [mastobot](https://github.com/nicolevanderhoeven/mastobot) ![Stars](https://img.shields.io/github/stars/nicolevanderhoeven/mastobot?style=social) *(Highlights)* - A Mastodon bot for sending toots to Readwise. ([demo](https://github.com/nicolevanderhoeven/mastobot/blob/main/assets/mastodon-on-readwise.png))

### Moon+ Reader

- [mrexpt2html](https://github.com/lockcp/mrexpt2html) ![Stars](https://img.shields.io/github/stars/lockcp/mrexpt2html?style=social) *(Highlights)* - Import Moon+ Reader highlights to Readwise.

### News & RSS feeds

- [miniflux-to-reader](https://github.com/th1nkful/miniflux-to-reader) ![Stars](https://img.shields.io/github/stars/th1nkful/miniflux-to-reader?style=social) *(Reader)* **Archived** - Export Miniflux articles to Readwise Reader.
- [Readform](https://github.com/fr0der1c/Readform) ![Stars](https://img.shields.io/github/stars/fr0der1c/Readform?style=social) *(Reader)* - Send full articles from paywalled news websites to Reader feed. ([demo](https://github.com/fr0der1c/Readform/blob/master/screenshot.png))
- [Author Watch](https://x.ai/bot/yMhfkV7jN2VbgL5HUJqYi) *(Reader)* - Grok Bot template that watches the authors you choose for new articles and can save them to Reader.
- [feedsieve](https://github.com/marsvet/feedsieve) ![Stars](https://img.shields.io/github/stars/marsvet/feedsieve?style=social) *(Reader)* - Filters RSS items from Folo with AI and saves the useful ones to Reader.

### Obsidian

- [obsidian-readwise-reader](https://github.com/joerncodes/obsidian-readwise-reader) ![Stars](https://img.shields.io/github/stars/joerncodes/obsidian-readwise-reader?style=social) *(Reader)* - An Obsidian plugin to publish notes to Readwise Reader.
- [readwise-push](https://github.com/OmarHedeya95/readwise-push) ![Stars](https://img.shields.io/github/stars/OmarHedeya95/readwise-push?style=social) *(Highlights)* - An Obsidian plugin that sends selected note text to Readwise as highlights.
- [obsidian-tag-to-readwise](https://github.com/drmercer/obsidian-tag-to-readwise) ![Stars](https://img.shields.io/github/stars/drmercer/obsidian-tag-to-readwise?style=social) *(Highlights)* - An Obsidian plugin that sends blocks with a chosen tag to Readwise as highlights.

### Physical books

- [alerio-readwise-miniapp](https://github.com/heyalerio/alerio-readwise-miniapp) ![Stars](https://img.shields.io/github/stars/heyalerio/alerio-readwise-miniapp?style=social) *(Highlights)* - Records reading on Mentra smart glasses and sends approved highlights to Readwise.
- [nota-bene](https://github.com/miguel-vila/nota-bene) ![Stars](https://img.shields.io/github/stars/miguel-vila/nota-bene?style=social) *(Highlights)* - An iPhone app that turns photos of highlighted book passages into Readwise highlights.

### Podcasts

- [PodNote](https://www.icloud.com/shortcuts/1c13a7d9b33b4b6d85231b1c7d572b35) *(Highlights)* - A shortcut to highlight sections of podcasts.
- [podcast-agent-skill](https://github.com/JinghaoZhao/podcast-agent-skill) ![Stars](https://img.shields.io/github/stars/JinghaoZhao/podcast-agent-skill?style=social) *(Highlights)* - An agent skill that turns podcasts into transcripts and notes with Readwise export.

### Raindrop

- [raindrop-highlights-readwise](https://github.com/luhmann/raindrop-highlights-readwise) ![Stars](https://img.shields.io/github/stars/luhmann/raindrop-highlights-readwise?style=social) *(Highlights)* - Import highlights from Raindrop to Readwise.
- [RainDigest](https://github.com/hackerpeanutjohn/RainDigest) ![Stars](https://img.shields.io/github/stars/hackerpeanutjohn/RainDigest?style=social) *(Reader)* - Summarizes video bookmarks from Raindrop.io and saves the summaries to Reader.

### Read-it-later services

- [Polyglot](https://github.com/tdhooten/Polyglot) ![Stars](https://img.shields.io/github/stars/tdhooten/Polyglot?style=social) *(Reader)* - Converts saved links between GoodLinks, Instapaper, Omnivore, Raindrop.io, and Reader formats.
- [reading-list-export](https://github.com/stanczykwyatt/reading-list-export) ![Stars](https://img.shields.io/github/stars/stanczykwyatt/reading-list-export?style=social) *(Reader)* - A Mac app that exports Safari's Reading List to a file Reader can import.

### reMarkable

- [rextract](https://github.com/zachwick/rextract) ![Stars](https://img.shields.io/github/stars/zachwick/rextract?style=social) *(Highlights)* - A toolchain for moving Remarkable highlights to Readwise.

### Scribd

- [scribd-readwise-integration](https://github.com/micahlt/scribd-readwise-integration) ![Stars](https://img.shields.io/github/stars/micahlt/scribd-readwise-integration?style=social) *(Highlights)* - Send highlights from Scribd to Readwise.

### Shortcuts for iPhone & iPad

- [Batch Save to Readwise Reader](https://www.icloud.com/shortcuts/ba4101ca05ce4a5ebccb857999287a78) *(Reader)* - Batch saves links to Readwise Reader.
- [Save to Readwise Reader](https://www.icloud.com/shortcuts/1b0d4bc72603483cbac0a559844713d1) *(Reader)* - Saves an item to Readwise Reader.

> Note: All of the shortcuts listed above were created by Chris.sk and were last updated on **2023-09-16**.
> They may go out of date, so check the [Discord conversation](https://discord.com/channels/886992134505398314/1092171483792556182) for the latest versions.

### Telegram

- [readwise_telegram_bot](https://github.com/ixnet/readwise_telegram_bot) ![Stars](https://img.shields.io/github/stars/ixnet/readwise_telegram_bot?style=social) *(Highlights + Reader)* - A bot for Telegram integration.

### Twitter

- [SaveToReadwiseReaderOnTwitter](https://github.com/floriankilian/SaveToReadwiseReaderOnTwitter) ![Stars](https://img.shields.io/github/stars/floriankilian/SaveToReadwiseReaderOnTwitter?style=social) *(Reader)* - Save tweets to Readwise Reader. ([demo](https://github.com/floriankilian/SaveToReadwiseReaderOnTwitter/blob/main/docs/images/tweet-saved.png))

### Wallabag

- [wallabag2readwise](https://github.com/rwxd/wallabag2readwise) ![Stars](https://img.shields.io/github/stars/rwxd/wallabag2readwise?style=social) *(Highlights)* **Archived** - Export / synchronize Wallabag annotations to Readwise highlights.

### WeChat

- [wecom-robot](https://github.com/kevin1sMe/wecom-robot) ![Stars](https://img.shields.io/github/stars/kevin1sMe/wecom-robot?style=social) *(Reader)* - A self-hosted WeCom bot that saves WeChat articles and links sent to it into Reader.

### Weread

- [weread-to-readwise](https://github.com/wogong/weread-to-readwise) ![Stars](https://img.shields.io/github/stars/wogong/weread-to-readwise?style=social) *(Highlights)* - Convert Weread notes into a CSV file compatible with Readwise.
- [wereadwise](https://github.com/fuergaosi233/wereadwise) ![Stars](https://img.shields.io/github/stars/fuergaosi233/wereadwise?style=social) *(Highlights)* - Export Weread highlights to Readwise.

### YouTube

- [sync-to-readwise](https://github.com/allenhutchison/sync-to-readwise) ![Stars](https://img.shields.io/github/stars/allenhutchison/sync-to-readwise?style=social) *(Reader)* - Syncs liked YouTube videos, starred GitHub repositories, and Karakeep bookmarks to Reader.

### Zotero

- [Zotero2Readwise](https://github.com/e-alizadeh/Zotero2Readwise) ![Stars](https://img.shields.io/github/stars/e-alizadeh/Zotero2Readwise?style=social) *(Highlights)* - A Python library to retrieve annotations and notes from Zotero and upload them to Readwise.
- [Zotero2Readwise-Sync](https://github.com/e-alizadeh/Zotero2Readwise-Sync) ![Stars](https://img.shields.io/github/stars/e-alizadeh/Zotero2Readwise-Sync?style=social) *(Highlights)* - Automated and scheduled trigger for the Zotero2Readwise Python library.

## Exports

Send Readwise highlights or Reader documents to other apps and files.

### Amplenote

- [readwise](https://github.com/alloy-org/readwise) ![Stars](https://img.shields.io/github/stars/alloy-org/readwise?style=social) *(Highlights)* - Amplenote Readwise integration.

### Anki

- [readwise-anki](https://github.com/mattbarlow-sg/readwise-anki) ![Stars](https://img.shields.io/github/stars/mattbarlow-sg/readwise-anki?style=social) *(Highlights)* - An unofficial Readwise add-on for Anki.
- [readwise2anki](https://github.com/ethan-butler-alight/readwise2anki) ![Stars](https://img.shields.io/github/stars/ethan-butler-alight/readwise2anki?style=social) *(Highlights)* - An Anki plugin to export Readwise highlights to Anki decks.
- [readwise2anki](https://github.com/volker-fr/readwise2anki) ![Stars](https://img.shields.io/github/stars/volker-fr/readwise2anki?style=social) *(Highlights)* - A CLI tool to sync Readwise highlights to Anki using AnkiConnect.
- [smoothbrain-anki](https://github.com/smoothbrain-ai/smoothbrain-anki) ![Stars](https://img.shields.io/github/stars/smoothbrain-ai/smoothbrain-anki?style=social) *(Highlights)* - An Anki plugin to create flashcards from Readwise highlights using the OpenAI GPT.
- [readwise](https://github.com/diegozhoudegao/readwise) ![Stars](https://img.shields.io/github/stars/diegozhoudegao/readwise?style=social) *(Highlights)* - Turns Readwise highlights into Anki flashcards with an LLM.

### Bear

- [Bear Note App Integration](https://benbailey.me/2023/06/03/how-i-sync.html) *(Highlights)* - A user-built integration that syncs highlights to the Bear note app.

### Craft

- [readwise-craft-extension](https://github.com/mattflux/readwise-craft-extension) ![Stars](https://img.shields.io/github/stars/mattflux/readwise-craft-extension?style=social) *(Highlights)* - A Craft extension for importing Readwise highlights.
- [kindle-summary-agent](https://github.com/armesilla/kindle-summary-agent) ![Stars](https://img.shields.io/github/stars/armesilla/kindle-summary-agent?style=social) *(Highlights)* - Turns Readwise highlights into AI book summaries and publishes them to Craft.

### Datasette

- [readwise-to-datasette](https://github.com/iloveitaly/readwise-to-datasette) ![Stars](https://img.shields.io/github/stars/iloveitaly/readwise-to-datasette?style=social) *(Highlights)* - Extract Readwise highlights into a Datasette SQLite database.

### Day One

- [readwise-dayone](https://github.com/ysakols/readwise-dayone) ![Stars](https://img.shields.io/github/stars/ysakols/readwise-dayone?style=social) *(Reader)* - Syncs archived Reader items to Day One journal entries.

### Discord

- [readwise_to_discord](https://github.com/clement0910/readwise_to_discord) ![Stars](https://img.shields.io/github/stars/clement0910/readwise_to_discord?style=social) *(Highlights)* - Share notes and articles by sending Readwise data to Discord.

### EPUB & Word

- [readwise-epub](https://github.com/GeorgeHahn/readwise-epub) ![Stars](https://img.shields.io/github/stars/GeorgeHahn/readwise-epub?style=social) *(Reader)* - Create EPUBs from your Readwise Reader inbox.
- [Kindle-highlight-to-Word-document-script](https://github.com/AEchRod/Kindle-highlight-to-Word-document-script) ![Stars](https://img.shields.io/github/stars/AEchRod/Kindle-highlight-to-Word-document-script?style=social) *(Highlights)* - Create a Word document from your highlights.

### Gety

- [gety-readwise-connector](https://github.com/buildaworld/gety-readwise-connector) ![Stars](https://img.shields.io/github/stars/buildaworld/gety-readwise-connector?style=social) *(Highlights + Reader)* - A Gety connector that makes Reader documents, highlights, and notes searchable.

### Instapaper

- [reader-to-instapaper](https://github.com/AntonNiklasson/reader-to-instapaper) ![Stars](https://img.shields.io/github/stars/AntonNiklasson/reader-to-instapaper?style=social) *(Reader)* - Sends Reader articles to Instapaper for reading on a Kobo.

### Local Markdown files

- [ReadwiseSync](https://github.com/heshanpadmasiri/ReadwiseSync) ![Stars](https://img.shields.io/github/stars/heshanpadmasiri/ReadwiseSync?style=social) *(Highlights)* - Sync Readwise highlights to local files.
- [readwise2directory](https://github.com/nicrivard/readwise2directory) ![Stars](https://img.shields.io/github/stars/nicrivard/readwise2directory?style=social) *(Highlights)* - Update and store highlights locally (in markdown). ([demo](https://github.com/nicrivard/readwise2directory/blob/master/Assets/readwise-PUT-demo.mp4))
- [readersync](https://github.com/jawache/readersync) ![Stars](https://img.shields.io/github/stars/jawache/readersync?style=social) *(Highlights + Reader)* - A CLI tool that syncs Reader documents and highlights to local Markdown files.

### Logseq

- [logseq-readwise-plugin](https://github.com/hkgnp/logseq-readwise-plugin) ![Stars](https://img.shields.io/github/stars/hkgnp/logseq-readwise-plugin?style=social) *(Highlights)* - Pull Readwise highlights into Logseq.

### Mem

- [mem-readwise-sync](https://github.com/riclib/mem-readwise-sync) ![Stars](https://img.shields.io/github/stars/riclib/mem-readwise-sync?style=social) *(Highlights)* - Sync books, articles, and highlights to Mem.ai.

### Notion

- [readwise-notion-sync](https://github.com/Leonard-Rule/readwise-notion-sync) ![Stars](https://img.shields.io/github/stars/Leonard-Rule/readwise-notion-sync?style=social) *(Highlights)* - Syncs Readwise highlights to a Notion database with GitHub Actions.

### Obsidian

- [obsidian-readwise-inbox](https://github.com/TfTHacker/obsidian-readwise-inbox) ![Stars](https://img.shields.io/github/stars/TfTHacker/obsidian-readwise-inbox?style=social) *(Highlights)* - An inbox for processing Readwise highlights in Obsidian.
- [obsidian-readwise](https://github.com/renehernandez/obsidian-readwise) ![Stars](https://img.shields.io/github/stars/renehernandez/obsidian-readwise?style=social) *(Highlights)* - Sync Readwise highlights into your Obsidian vault.
- [obsidian-readwise](https://github.com/readwiseio/obsidian-readwise) ![Stars](https://img.shields.io/github/stars/readwiseio/obsidian-readwise?style=social) *(Highlights)* - The official plugin for exporting Readwise highlights to Obsidian.
- [obsidian-surface](https://github.com/colemanm/obsidian-surface) ![Stars](https://img.shields.io/github/stars/colemanm/obsidian-surface?style=social) *(Highlights + Reader)* - An Obsidian plugin that shows highlights and documents related to the current note.
- [obsidian-saves](https://github.com/nateritter/obsidian-saves) ![Stars](https://img.shields.io/github/stars/nateritter/obsidian-saves?style=social) *(Highlights + Reader)* - Collects saves from Readwise, Reader, and other services into Obsidian Markdown files.
- [readwise-integration-obsidian-vault-graphRAG](https://github.com/terpjwu1/readwise-integration-obsidian-vault-graphRAG) ![Stars](https://img.shields.io/github/stars/terpjwu1/readwise-integration-obsidian-vault-graphRAG?style=social) *(Highlights + Reader)* - Syncs a Readwise library into a linked Obsidian vault with AI search.

### Pinboard

- [reader2pinboard](https://github.com/moefuerst/reader2pinboard) ![Stars](https://img.shields.io/github/stars/moefuerst/reader2pinboard?style=social) *(Reader)* - Import articles saved in Readwise Reader to Pinboard.
- [reader_to_pinboard](https://github.com/basepi/reader_to_pinboard) ![Stars](https://img.shields.io/github/stars/basepi/reader_to_pinboard?style=social) *(Reader)* - A script for sending archived Readwise Reader items to Pinboard.

### Podcasts

- [readwise-to-podcast](https://github.com/leafeye/readwise-to-podcast) ![Stars](https://img.shields.io/github/stars/leafeye/readwise-to-podcast?style=social) *(Reader)* - Turns Reader articles into a private podcast feed with NotebookLM.

### reMarkable

- [readwise-to-remarkable](https://github.com/donmerendolo/readwise-to-remarkable) ![Stars](https://img.shields.io/github/stars/donmerendolo/readwise-to-remarkable?style=social) *(Reader)* - Syncs documents from Reader to a reMarkable tablet.
- [readwise-to-remarkable](https://github.com/evgenevg/readwise-to-remarkable) ![Stars](https://img.shields.io/github/stars/evgenevg/readwise-to-remarkable?style=social) *(Reader)* - Sends tagged Reader articles to a reMarkable tablet as EPUBs with GitHub Actions.

### RemNote

- [remnote-readwise](https://github.com/bjsi/remnote-readwise) ![Stars](https://img.shields.io/github/stars/bjsi/remnote-readwise?style=social) *(Highlights)* - Sync Readwise highlights into RemNote.
- [remwise](https://github.com/msf999/remwise) ![Stars](https://img.shields.io/github/stars/msf999/remwise?style=social) *(Highlights)* - Syncs tagged Readwise highlights into RemNote.

### Roam

- [Readwise2Roam](https://github.com/jammastergirish/Readwise2Roam) ![Stars](https://img.shields.io/github/stars/jammastergirish/Readwise2Roam?style=social) *(Highlights)* - Migrate Readwise highlights to Roam Research.
- [readwise-template](https://github.com/natterstefan/readwise-template) ![Stars](https://img.shields.io/github/stars/natterstefan/readwise-template?style=social) *(Highlights)* - A Readwise export template for Roam (or other tools for thought).

### Supernote

- [Readwise Supernote Digest](https://github.com/philips/readwise-supernote-digest) ![Stars](https://img.shields.io/github/stars/philips/readwise-supernote-digest?style=social) *(Highlights)* - A Supernote plugin to integrate Readwise into the epaper tablet's note taking application.

### Tana

- [tana-readwise-exporter](https://github.com/ashrithr/tana-readwise-exporter) ![Stars](https://img.shields.io/github/stars/ashrithr/tana-readwise-exporter?style=social) *(Highlights)* - A CLI to export highlights to Tana.io.

### Thymer

- [ThymerReadwiseSyncwithDailyFooter](https://github.com/dantesxj/ThymerReadwiseSyncwithDailyFooter) ![Stars](https://img.shields.io/github/stars/dantesxj/ThymerReadwiseSyncwithDailyFooter?style=social) *(Highlights + Reader)* - A Thymer plugin that syncs Readwise and shows each day's highlights in the journal.

### Ulysses

- [readwise-ulysses](https://github.com/terror/readwise-ulysses) ![Stars](https://img.shields.io/github/stars/terror/readwise-ulysses?style=social) *(Highlights)* - Sync highlights from Readwise to Ulysses.

### Workflowy

- [readwise-workflowy-integration](https://github.com/zackdn/readwise-workflowy-integration) ![Stars](https://img.shields.io/github/stars/zackdn/readwise-workflowy-integration?style=social) *(Highlights)* - Import Readwise notes directly into Workflowy. ([demo](https://github.com/user-attachments/assets/b325323e-0e2c-4efe-b46f-a831f1d7d6c3))

### Zotero

- [readwise2zotero](https://github.com/seanlawsonphd/readwise2zotero) ![Stars](https://img.shields.io/github/stars/seanlawsonphd/readwise2zotero?style=social) *(Highlights + Reader)* - A Zotero plugin that imports Reader documents and Readwise highlights as items with formatted notes.

## Backups

Keep a separate archival copy of your Readwise data.

### AWS S3

- [readwise-s3](https://github.com/fedragon/readwise-s3) ![Stars](https://img.shields.io/github/stars/fedragon/readwise-s3?style=social) *(Highlights)* - Backup Readwise.io content to AWS S3.

## Reading & highlights

Read, manage your library, and revisit highlights.

### KOReader

- [koreader-readwise-books](https://github.com/maneetpaul/koreader-readwise-books) ![Stars](https://img.shields.io/github/stars/maneetpaul/koreader-readwise-books?style=social) *(Books)* - A KOReader plugin that uploads your reading sessions, and optionally your highlights, to Readwise. ([website](https://maneetpaul.github.io/koreader-readwise-books/))
- [readwisebooks.koplugin](https://github.com/Kageetai/readwisebooks.koplugin) ![Stars](https://img.shields.io/github/stars/Kageetai/readwisebooks.koplugin?style=social) *(Books)* - A KOReader plugin that syncs reading time and finished-book dates to Readwise Books, including historical reading stats.
- [readwisereader](https://github.com/tomtom800/readwisereader) ![Stars](https://img.shields.io/github/stars/tomtom800/readwisereader?style=social) *(Highlights + Reader)* **Archived** - A plugin to sync documents to KOReader.
- [crosspoint-sync](https://github.com/crosspoint-reader/crosspoint-sync) ![Stars](https://img.shields.io/github/stars/crosspoint-reader/crosspoint-sync?style=social) *(Highlights + Reader)* - Syncs highlights and reading progress from KOSync-compatible e-readers to Readwise and Reader.
- [readwisereader.koplugin](https://github.com/Endle/readwisereader.koplugin) ![Stars](https://img.shields.io/github/stars/Endle/readwisereader.koplugin?style=social) *(Reader)* - A KOReader plugin that downloads Reader articles, archives finished ones, and sends highlights back.
- [readwise-books.koplugin](https://github.com/wbh1/readwise-books.koplugin) ![Stars](https://img.shields.io/github/stars/wbh1/readwise-books.koplugin?style=social) *(Books)* - A KOReader plugin that syncs reading sessions with Readwise Books.
- [kobo-readwise](https://github.com/glyphack-morph/kobo-readwise) ![Stars](https://img.shields.io/github/stars/glyphack-morph/kobo-readwise?style=social) *(Reader)* - A KOReader plugin for Kobo that syncs the Reader inbox, reading position, highlights, notes, and tags both ways.
- [readwise_kindle_plugin](https://github.com/englishcompiler/readwise_kindle_plugin) ![Stars](https://img.shields.io/github/stars/englishcompiler/readwise_kindle_plugin?style=social) *(Reader)* - A KOReader plugin for browsing, reading, and highlighting a Reader library on a jailbroken Kindle.
- [crosspoint-readwise-sync](https://github.com/ivanvmoreno/crosspoint-readwise-sync) ![Stars](https://img.shields.io/github/stars/ivanvmoreno/crosspoint-readwise-sync?style=social) *(Reader)* - Syncs reading progress between CrossPoint e-readers, Reader, and Readwise Books.

### Reader apps & customization

- [enhanced-readwise-reader](https://github.com/sodastereo/enhanced-readwise-reader) ![Stars](https://img.shields.io/github/stars/sodastereo/enhanced-readwise-reader?style=social) *(Reader)* - An enhanced version of the Readwise Reader UI for the Arc browser Boost. ([demo](https://user-images.githubusercontent.com/65195487/209231931-0c985583-0a87-42e0-925a-b9fde5e4c2e0.png))
- [readwise-lite](https://github.com/rockiedo/readwise-lite) ![Stars](https://img.shields.io/github/stars/rockiedo/readwise-lite?style=social) *(Highlights)* - A cross-platform Readwise Highlights client built with Flutter.
- [readwise-reader-desktop](https://github.com/ondrejfuhrer/readwise-reader-desktop) ![Stars](https://img.shields.io/github/stars/ondrejfuhrer/readwise-reader-desktop?style=social) *(Reader)* - A simple Electron app for the Readwise Reader web application.
- [readloop](https://github.com/readloopsync/readloop) ![Stars](https://img.shields.io/github/stars/readloopsync/readloop?style=social) *(Reader)* - Puts a Reader library on CrossPoint and Xteink e-readers through OPDS and EPUB, and syncs read state back.
- [readwise-full-content](https://github.com/BYK/readwise-full-content) ![Stars](https://img.shields.io/github/stars/BYK/readwise-full-content?style=social) *(Reader)* - A Firefox extension that replaces paywalled stubs in Reader with the full article from your own browser session.
- [NanoReader](https://github.com/0ATAT0/NanoReader) ![Stars](https://img.shields.io/github/stars/0ATAT0/NanoReader?style=social) *(Reader)* - A small Windows app for reading Reader articles and EPUBs.
- [paper-ipad](https://github.com/AayushKucheria/paper-ipad) ![Stars](https://img.shields.io/github/stars/AayushKucheria/paper-ipad?style=social) *(Reader)* - An iPad PDF reader with Apple Pencil markup that downloads PDFs from Reader.
- [readwise-g2](https://github.com/antonmogul/readwise-g2) ![Stars](https://img.shields.io/github/stars/antonmogul/readwise-g2?style=social) *(Reader)* - Browse and read a Reader library on Even Realities G2 smart glasses.
- [readwise-opds-xteink](https://github.com/chuyeow/readwise-opds-xteink) ![Stars](https://img.shields.io/github/stars/chuyeow/readwise-opds-xteink?style=social) *(Reader)* - Serves a Reader library as an OPDS catalog for Xteink e-readers running CrossPoint.
- [omawise](https://github.com/jjanuszczak/omawise) ![Stars](https://img.shields.io/github/stars/jjanuszczak/omawise?style=social) *(Reader)* - A keyboard-first Reader desktop client for Omarchy.
- [readwise-reader-personal-site](https://github.com/ntwkrgr/readwise-reader-personal-site) ![Stars](https://img.shields.io/github/stars/ntwkrgr/readwise-reader-personal-site?style=social) *(Highlights + Reader)* - A self-hosted dashboard for reading Reader articles in a Kindle browser.
- [rls-desktop](https://github.com/readloopsync/rls-desktop) ![Stars](https://img.shields.io/github/stars/readloopsync/rls-desktop?style=social) *(Reader)* - A menu bar app in early development that runs Readloop to put Reader articles on e-readers.
- [reader-by-ear](https://github.com/s-titanium-74/reader-by-ear) ![Stars](https://img.shields.io/github/stars/s-titanium-74/reader-by-ear?style=social) *(Reader)* - A web player for listening to and triaging a Reader inbox.
- [readwise-ai-watchapp](https://github.com/samikki/readwise-ai-watchapp) ![Stars](https://img.shields.io/github/stars/samikki/readwise-ai-watchapp?style=social) *(Reader)* - An Apple Watch app that shows news briefings created by readwise-ai.
- [readwise-reader.crosspoint-plugin](https://github.com/samkim/readwise-reader.crosspoint-plugin) ![Stars](https://img.shields.io/github/stars/samkim/readwise-reader.crosspoint-plugin?style=social) *(Reader)* - A CrossPoint plugin for browsing and downloading EPUBs from Reader.
- [readwise-retro](https://github.com/SeanBE/readwise-retro) ![Stars](https://img.shields.io/github/stars/SeanBE/readwise-retro?style=social) *(Reader)* - A simple web app that lists Reader inbox links and archives them when opened.
- [inkbook-digest](https://github.com/vronizor/inkbook-digest) ![Stars](https://img.shields.io/github/stars/vronizor/inkbook-digest?style=social) *(Reader)* - Builds a daily EPUB from tagged Reader articles and serves it to e-readers over OPDS.
- [two-up-reader](https://github.com/willtmc/two-up-reader) ![Stars](https://img.shields.io/github/stars/willtmc/two-up-reader?style=social) *(Reader)* - A Mac app that shows web articles and a Reader queue as two-page spreads.

### Reader library management

- [readwise-reader-management](https://github.com/LZong-tw/readwise-reader-management) ![Stars](https://img.shields.io/github/stars/LZong-tw/readwise-reader-management?style=social) *(Reader)* - A CLI-based tool to manage documents in Readwise, currently focused on bulk duplicate deletions.
- [readwise-reader-filter](https://github.com/volker-fr/readwise-reader-filter) ![Stars](https://img.shields.io/github/stars/volker-fr/readwise-reader-filter?style=social) *(Reader)* - A CLI tool to filter and manage Readwise Reader feed entries by configurable rules.
- [Readwise-kindle-to-reader](https://github.com/derekvan/Readwise-kindle-to-reader) ![Stars](https://img.shields.io/github/stars/derekvan/Readwise-kindle-to-reader?style=social) *(Highlights + Reader)* - Moves a book's older Readwise highlights onto its EPUB in Reader as real highlights.
- [readwise-news-digest](https://github.com/kerim/readwise-news-digest) ![Stars](https://img.shields.io/github/stars/kerim/readwise-news-digest?style=social) *(Reader)* - A macOS background script that tags the best articles from Reader feeds each day.
- [readwise-triage](https://github.com/kerim/readwise-triage) ![Stars](https://img.shields.io/github/stars/kerim/readwise-triage?style=social) *(Reader)* - A local web app for triaging the Later list with AI-generated pitches.
- [rws](https://github.com/aldesantis/rws) ![Stars](https://img.shields.io/github/stars/aldesantis/rws?style=social) *(Reader)* - Learns from document ratings and predicts scores and topics for unread Reader documents.
- [reading-scout](https://github.com/conside-ray/reading-scout) ![Stars](https://img.shields.io/github/stars/conside-ray/reading-scout?style=social) *(Reader)* - An agent-run weekly reading scout that can build a reading profile from Reader.
- [reader-triage](https://github.com/EvanOman/reader-triage) ![Stars](https://img.shields.io/github/stars/EvanOman/reader-triage?style=social) *(Reader)* - Scores Reader inbox articles with Claude to surface the ones worth reading.
- [reading-routine](https://github.com/Fisher521/reading-routine) ![Stars](https://img.shields.io/github/stars/Fisher521/reading-routine?style=social) *(Reader)* - Turns a reading backlog from Readwise and other services into a daily triage digest.
- [readwise-reader-recommendation-engine](https://github.com/Gladiator07/readwise-reader-recommendation-engine) ![Stars](https://img.shields.io/github/stars/Gladiator07/readwise-reader-recommendation-engine?style=social) *(Reader)* - Emails daily reading recommendations from a Reader backlog using Claude Code.
- [l-space-librarian](https://github.com/Hopsakee/l-space-librarian) ![Stars](https://img.shields.io/github/stars/Hopsakee/l-space-librarian?style=social) *(Reader)* - Collects Reader articles and YouTube Watch Later videos in a local index for prioritizing.
- [readwise-youtube-liker](https://github.com/kiokonaki/readwise-youtube-liker) ![Stars](https://img.shields.io/github/stars/kiokonaki/readwise-youtube-liker?style=social) *(Reader)* - A browser extension that likes archived YouTube videos and cleans up duplicates in Reader.
- [ansible-ai-reader](https://github.com/mannepanne/ansible-ai-reader) ![Stars](https://img.shields.io/github/stars/mannepanne/ansible-ai-reader?style=social) *(Reader)* - Summarizes unread Reader items to help decide which deserve a full read.
- [readwise-triage](https://github.com/mcao2/readwise-triage) ![Stars](https://img.shields.io/github/stars/mcao2/readwise-triage?style=social) *(Reader)* - A terminal app for triaging the Reader inbox with an LLM or by hand.
- [aperture](https://github.com/richfairhurst/aperture) ![Stars](https://img.shields.io/github/stars/richfairhurst/aperture?style=social) *(Reader)* - Ranks Reader documents and public sources into an explainable reading queue.

### Reading habits

- [readwise-books-profile](https://github.com/lancefrench/readwise-books-profile) ![Stars](https://img.shields.io/github/stars/lancefrench/readwise-books-profile?style=social) *(Books)* - A GitHub Action that shows current and finished books on a GitHub profile.
- [bedside-clock](https://github.com/abigail-fakhoury/bedside-clock) ![Stars](https://img.shields.io/github/stars/abigail-fakhoury/bedside-clock?style=social) *(Books)* - A bedside clock that logs paper reading sessions to Readwise Books by voice.
- [reader-gate](https://github.com/davejonesstl/reader-gate) ![Stars](https://img.shields.io/github/stars/davejonesstl/reader-gate?style=social) *(Reader)* - A Chromium extension that shows Reader items when a distracting site is opened.
- [readwise-reading-page](https://github.com/happyokay/readwise-reading-page) ![Stars](https://img.shields.io/github/stars/happyokay/readwise-reading-page?style=social) *(Books)* - A reading page for Bear Blog and other sites, updated hourly from Readwise Books.
- [readwise-reader-stats](https://github.com/nestoralonsovina/readwise-reader-stats) ![Stars](https://img.shields.io/github/stars/nestoralonsovina/readwise-reader-stats?style=social) *(Highlights + Reader)* - An analytics dashboard for a Reader library.

### Revisit highlights

- [readwise-feed](https://github.com/jckw/readwise-feed) ![Stars](https://img.shields.io/github/stars/jckw/readwise-feed?style=social) *(Highlights)* - A passive social media feed of user's reading activity.
- [readwise-random-quote](https://github.com/TedisAgolli/readwise-random-quote) ![Stars](https://img.shields.io/github/stars/TedisAgolli/readwise-random-quote?style=social) *(Highlights)* - A Next.js app that generates quotes from Readwise highlights.
- [readwise-android-widget](https://github.com/benstockhecke/readwise-android-widget) ![Stars](https://img.shields.io/github/stars/benstockhecke/readwise-android-widget?style=social) *(Highlights)* - A customizable Android home screen widget for Readwise highlights.
- [trmnl-plugins](https://github.com/jay-allan/trmnl-plugins) ![Stars](https://img.shields.io/github/stars/jay-allan/trmnl-plugins?style=social) *(Highlights)* - TRMNL plugins, including one that shows your Readwise Daily Review on a TRMNL e-ink display.
- [litero](https://github.com/BrendanStupik/litero) ![Stars](https://img.shields.io/github/stars/BrendanStupik/litero?style=social) *(Highlights)* - A themable Readwise frontend for browsing, filtering, and reviewing tagged highlights.
- [reading-cosmos](https://github.com/timkosters/reading-cosmos) ![Stars](https://img.shields.io/github/stars/timkosters/reading-cosmos?style=social) *(Highlights)* - An interactive 3D graph of the connections in a Readwise library.
- [readwise-highlights-feed](https://github.com/sahandsorouri/readwise-highlights-feed) ![Stars](https://img.shields.io/github/stars/sahandsorouri/readwise-highlights-feed?style=social) *(Highlights)* - A full-screen scrolling feed of book highlights with search and favorites.
- [readwise-mastery-assistant](https://github.com/Scarvy/readwise-mastery-assistant) ![Stars](https://img.shields.io/github/stars/Scarvy/readwise-mastery-assistant?style=social) *(Highlights)* - A Chrome extension that suggests and improves Mastery flashcards with AI.
- [readwise-review](https://github.com/ericsallinger/readwise-review) ![Stars](https://img.shields.io/github/stars/ericsallinger/readwise-review?style=social) *(Highlights)* - Emails book highlights from Readwise each weekday morning.

## Automation & sharing

Use launchers, shortcuts, and browser tools to work with your library.

### Alfred

- [alfred-readwise](https://github.com/giovannicoppola/alfred-readwise) ![Stars](https://img.shields.io/github/stars/giovannicoppola/alfred-readwise?style=social) *(Highlights)* - An Alfred Workflow for your Readwise account. ([demo](https://github.com/giovannicoppola/alfred-readwise/blob/main/images/alfred-readwise.gif))

### Browser capture & actions

- [FeedWise](https://chromewebstore.google.com/detail/feedwise/mddkmjedifnddecckcjlfcoahjfgdcmb) *(Highlights)* - Transform your social media feeds into daily wisdom with Readwise highlights and Obsidian notes.
- [ZenLeap](https://github.com/yashas-salankimatt/ZenLeap) ![Stars](https://img.shields.io/github/stars/yashas-salankimatt/ZenLeap?style=social) *(Reader)* - A keyboard navigation mod for Zen Browser with an example Reader plugin.

### LaunchBar

- [Reade](https://github.com/quinncomendant/Reade.lbaction) ![Stars](https://img.shields.io/github/stars/quinncomendant/Reade.lbaction?style=social) *(Highlights + Reader)* - LaunchBar action to interact with the Readwise and Reader APIs. ([demo](https://github.com/quinncomendant/Reade.lbaction/blob/main/docs/demo.gif))

### Raycast

- [readwise-reader](https://github.com/raycast/extensions/tree/main/extensions/readwise-reader) *(Reader)* - Extension to interact with Reader.
- [readwise](https://github.com/raycast/extensions/tree/main/extensions/readwise) *(Highlights)* - Extension to interact with Readwise.

### Shortcuts for iPhone & iPad

- [Readwise Reader Search](https://www.icloud.com/shortcuts/3f7d49fb62704499ba3b97128c06c383) *(Reader)* - Takes text input to search within Readwise Reader.
- [Readwise Search](https://www.icloud.com/shortcuts/9536fd1b96c44150ac0255e8a7bdecbc) *(Highlights)* - Takes text input to search within Readwise Highlights.
- [Show Latest Readwise Highlights](https://www.icloud.com/shortcuts/976c4d2059ea4e869a9e25a648cba2f4) *(Highlights)* - Displays your latest Readwise highlights.
- [Show Readwise Highlights for Tag](https://www.icloud.com/shortcuts/d6e98b5046eb450eb0aceb5234a8b721) *(Highlights)* - Display Readwise highlights for a specific tag.

> Note: All of the shortcuts listed above were created by Chris.sk and were last updated on **2023-09-16**.
> They may go out of date, so check the Discord conversation linked in the Shortcuts section under Imports for the latest versions.

## AI & assistants

Chat with highlights, use AI assistants, and connect agents through skills and MCP servers.

### Agent skills

- [readwise-skills](https://github.com/readwiseio/readwise-skills) ![Stars](https://img.shields.io/github/stars/readwiseio/readwise-skills?style=social) *(Highlights + Reader)* - The official agent skills from Readwise.
- [readwise-skill](https://github.com/ryanlyn/readwise-skill) ![Stars](https://img.shields.io/github/stars/ryanlyn/readwise-skill?style=social) *(Highlights + Reader)* - A collection of agent skills and a CLI for Readwise Highlights and Reader.
- [OpenClaw-Readwise](https://github.com/GrantGochnauer/OpenClaw-Readwise) ![Stars](https://img.shields.io/github/stars/GrantGochnauer/OpenClaw-Readwise?style=social) *(Reader)* - A skill for answering questions from saved Reader documents with a local mirror.
- [skill-on-this-day-reader](https://github.com/ognistik/skill-on-this-day-reader) ![Stars](https://img.shields.io/github/stars/ognistik/skill-on-this-day-reader?style=social) *(Reader)* - A skill that analyzes Day One "On This Day" entries and saves the result to Reader.

### Chat & search

- [quoordinates](https://github.com/bramses/quoordinates) ![Stars](https://img.shields.io/github/stars/bramses/quoordinates?style=social) *(Highlights)* - A tool to visualize Kindle Highlights from Readwise using OpenAI Embeddings.
- [readwise-chat](https://github.com/acmeyer/readwise-chat) ![Stars](https://img.shields.io/github/stars/acmeyer/readwise-chat?style=social) *(Highlights)* - A chatbot that pulls highlights from your Readwise account, using the ChatGPT API.
- [readwise-highlights-chat](https://github.com/intellectronica/readwise-highlights-chat) ![Stars](https://img.shields.io/github/stars/intellectronica/readwise-highlights-chat?style=social) *(Highlights)* - Chat over highlights with OpenAI, LangChain, and Chroma.
- [readspace](https://github.com/maxprogram/readspace) ![Stars](https://img.shields.io/github/stars/maxprogram/readspace?style=social) *(Highlights)* - A semantic search tool for your Readwise highlights. ([demo](https://github.com/maxprogram/readspace/blob/master/public/images/sample.gif))

### Command-line assistants

- [readwise](https://github.com/thoreinstein/readwise) ![Stars](https://img.shields.io/github/stars/thoreinstein/readwise?style=social) *(Reader)* - A Gemini CLI extension for working with your Reader highlights.

### Digests & briefings

- [wyRss](https://github.com/8000tank/wyRss) ![Stars](https://img.shields.io/github/stars/8000tank/wyRss?style=social) *(Reader)* - Generates a daily Markdown digest from Reader with AI summaries and scores.
- [readwise-reports](https://github.com/mxggle/readwise-reports) ![Stars](https://img.shields.io/github/stars/mxggle/readwise-reports?style=social) *(Reader)* - Publishes AI-generated daily reports from Readwise and other sources to GitHub Pages.
- [readwise-ai](https://github.com/samikki/readwise-ai) ![Stars](https://img.shields.io/github/stars/samikki/readwise-ai?style=social) *(Reader)* - Creates a personalized AI briefing from Reader articles and saves it back to Reader.
- [Readwise-reader-AI-synthesis](https://github.com/suhel-nz/Readwise-reader-AI-synthesis) ![Stars](https://img.shields.io/github/stars/suhel-nz/Readwise-reader-AI-synthesis?style=social) *(Reader)* - A Streamlit app that creates daily AI syntheses of Reader content.

### Ghostreader prompts

- [(Unofficial) - Ghostreader Prompts](https://github.com/Scarvy/ghostreader-prompts) ![Stars](https://img.shields.io/github/stars/Scarvy/ghostreader-prompts?style=social) *(Reader)* - A collection of user-created prompts for Readwise Reader's "Copilot of Reading" feature Ghostreader.

### Highlight tagging

- [readwise-gpt-tagger](https://github.com/duartemartins/readwise-gpt-tagger) ![Stars](https://img.shields.io/github/stars/duartemartins/readwise-gpt-tagger?style=social) *(Highlights)* - Export all highlights to CSV, tag them using GPT, and update them on Readwise.

### MCP servers

- [readwise-mcp](https://github.com/readwiseio/readwise-mcp) ![Stars](https://img.shields.io/github/stars/readwiseio/readwise-mcp?style=social) *(Highlights + Reader)* **Archived** - The original official MCP server, replaced by the hosted Readwise MCP.
- [readwise-mcp-enhanced](https://github.com/arnaldo-delisio/readwise-mcp-enhanced) ![Stars](https://img.shields.io/github/stars/arnaldo-delisio/readwise-mcp-enhanced?style=social) *(Highlights + Reader)* - An MCP server for Highlights and Reader with text processing and context optimization.
- [Readwise MCP](https://readwise.io/mcp) *(Highlights + Reader)* - The official hosted MCP server.
- [mcp-readwise](https://github.com/CaseyRo/mcp-readwise) ![Stars](https://img.shields.io/github/stars/CaseyRo/mcp-readwise?style=social) *(Highlights + Reader)* - An MCP server that complements the official connector and can send Markdown to Reader as an EPUB.
- [readwise-mcp](https://github.com/IAmAlexander/readwise-mcp) ![Stars](https://img.shields.io/github/stars/IAmAlexander/readwise-mcp?style=social) *(Highlights)* - An MCP server for Readwise highlights.
- [reader-mcp-server](https://github.com/xinthink/reader-mcp-server) ![Stars](https://img.shields.io/github/stars/xinthink/reader-mcp-server?style=social) *(Reader)* - An MCP server that connects a Reader library to LLMs.
- [mcp-readwise-server](https://github.com/dneff/mcp-readwise-server) ![Stars](https://img.shields.io/github/stars/dneff/mcp-readwise-server?style=social) *(Highlights)* - An MCP server for highlights, books, tags, and the Daily Review.
- [readwise-mcp](https://github.com/nhantran359/readwise-mcp) ![Stars](https://img.shields.io/github/stars/nhantran359/readwise-mcp?style=social) *(Highlights)* - An MCP server for Readwise highlights and notes.
- [readwise-mcp](https://github.com/odysseyalive/readwise-mcp) ![Stars](https://img.shields.io/github/stars/odysseyalive/readwise-mcp?style=social) *(Highlights + Reader)* - A fork of readwise-mcp-enhanced that can also read files uploaded to Reader.

## Apps that support Readwise

Standalone apps that can connect to your Readwise account.

- [anyquery](https://github.com/julien040/anyquery) ![Stars](https://img.shields.io/github/stars/julien040/anyquery?style=social) *(Highlights + Reader)* - A SQL query engine with a plugin for Readwise highlights and Reader documents.
- [Beeminder](https://www.beeminder.com/readwisereader) *(Reader)* - A goal tracker with commitment contracts that can track Reader activity.
  - [Beeminder Blog](https://blog.beeminder.com/readwise/) *(Reader)* - A blog post discussing the integration.
- [book-highlights-manager](https://github.com/MrLokans/book-highlights-manager) ![Stars](https://img.shields.io/github/stars/MrLokans/book-highlights-manager?style=social) *(Highlights)* - A self-hosted highlight library that imports from Readwise and other sources and exports to Obsidian.
- [foliole](https://github.com/campfirium/foliole) ![Stars](https://img.shields.io/github/stars/campfirium/foliole?style=social) *(Highlights + Reader)* - An incremental reading app that brings in material from Reader and Readwise.
- [JustRead](https://justread.app/) *(Highlights)* - EPUB, PDF and comic reader for iPhone and iPad that syncs highlights and notes to Readwise automatically.
- [OB1](https://github.com/NateBJones-Projects/OB1) ![Stars](https://img.shields.io/github/stars/NateBJones-Projects/OB1?style=social) *(Highlights)* - A personal AI memory database with a recipe for importing Readwise highlights.
- [PodHighlighter](https://www.podhighlighter.io/) *(Highlights)* - Captures podcast highlights from Overcast and syncs them to Readwise.
- [podlocal](https://github.com/JinghaoZhao/podlocal) ![Stars](https://img.shields.io/github/stars/JinghaoZhao/podlocal?style=social) *(Highlights)* - A local-first podcast client with transcription, AI notes, and Readwise export.
- [post-kinds-for-indieweb](https://github.com/courtneyr-dev/post-kinds-for-indieweb) ![Stars](https://img.shields.io/github/stars/courtneyr-dev/post-kinds-for-indieweb?style=social) *(Highlights)* - A WordPress plugin for logging media that can import Readwise highlights.
- [readest-lite](https://github.com/cshdotcom/readest-lite) ![Stars](https://img.shields.io/github/stars/cshdotcom/readest-lite?style=social) *(Highlights)* - A self-hosted fork of the Readest ebook reader that syncs highlights to Readwise.
- [reedflow](https://github.com/geekhuashan/reedflow) ![Stars](https://img.shields.io/github/stars/geekhuashan/reedflow?style=social) *(Reader)* - An Android RSS reader that can read a Reader library and save starred articles to it.
- [snipd](https://www.snipd.com/) *(Highlights)* - An AI podcast app for saving and summarizing highlights, with Readwise export.
- [Taco Digest](https://tacodigest.com/readwise-to-email) *(Highlights)* - A personal email digest that shows your Readwise Daily Review alongside your newsletters, RSS feeds and other sources.
- [thock](https://github.com/DiegoTavares/thock) ![Stars](https://img.shields.io/github/stars/DiegoTavares/thock?style=social) *(Highlights)* - A Markdown second-brain editor that syncs Readwise highlights into notes.
- [VoxCarrel](https://github.com/gemglobalventures/voxcarrel) ![Stars](https://img.shields.io/github/stars/gemglobalventures/voxcarrel?style=social) *(Highlights)* - A Mac library manager for audiobooks, ebooks, and comics that imports Readwise highlights and attaches them to the matching books.

## Developer tools

Build your own integrations with API documentation, client libraries, and command-line tools.

### API documentation

- [Readwise Highlights](https://readwise.io/api_deets) *(Highlights)* - API for reading and creating highlights.
- [Readwise Reader](https://readwise.io/reader_api) *(Reader)* - API for saving, listing, and updating documents in Reader.
- [Readwise Books](https://readwise.io/books_api) *(Books)* - Experimental API for your library, reading sessions, lists, uploads, and stats.
- [readwise-openapi](https://github.com/Scarvy/readwise-openapi) ![Stars](https://img.shields.io/github/stars/Scarvy/readwise-openapi?style=social) - An unofficial OpenAPI spec for generating API clients, types, and docs in any language.

### API collections

- [readwise-postman](https://github.com/herczogzoltan/readwise-postman) ![Stars](https://img.shields.io/github/stars/herczogzoltan/readwise-postman?style=social) *(Highlights)* - A Postman collection for Readwise API endpoints.
- [readwise-bruno](https://github.com/Scarvy/readwise-bruno) ![Stars](https://img.shields.io/github/stars/Scarvy/readwise-bruno?style=social) *(Highlights + Reader)* - A Bruno collection for Readwise and Reader API endpoints. ([demo](https://github.com/Scarvy/readwise-bruno/blob/main/images/Readwise%20API%20Bruno%20IDE.gif))

### Command-line tools

- [readwise-cli](https://github.com/readwiseio/readwise-cli) ![Stars](https://img.shields.io/github/stars/readwiseio/readwise-cli?style=social) *(Highlights + Reader)* - The official Readwise CLI.
- [readwise-reader-cli](https://github.com/Scarvy/readwise-reader-cli) ![Stars](https://img.shields.io/github/stars/Scarvy/readwise-reader-cli?style=social) *(Reader)* **Archived** - A Python-based CLI for Readwise Reader. ([demo](https://github.com/Scarvy/readwise-reader-cli/blob/main/images/reader-terminal.png))
- [readwise-reader-cli](https://github.com/lis186/readwise-reader-cli) ![Stars](https://img.shields.io/github/stars/lis186/readwise-reader-cli?style=social) *(Reader)* - A TypeScript CLI for the Reader API.
- [readwise-rs](https://github.com/prasincs/readwise-rs) ![Stars](https://img.shields.io/github/stars/prasincs/readwise-rs?style=social) *(Highlights)* - A Rust CLI for Readwise Highlights.
- [asimov-readwise-module](https://github.com/asimov-modules/asimov-readwise-module) ![Stars](https://img.shields.io/github/stars/asimov-modules/asimov-readwise-module?style=social) *(Highlights)* - Imports Readwise highlights, books, and tags as JSON-LD.
- [readwise-tools](https://github.com/Hopsakee/readwise-tools) ![Stars](https://img.shields.io/github/stars/Hopsakee/readwise-tools?style=social) *(Highlights + Reader)* - Small command-line tools for listing, reading, and moving Reader documents.
- [research-orchestrator](https://github.com/johnyoonh/research-orchestrator) ![Stars](https://img.shields.io/github/stars/johnyoonh/research-orchestrator?style=social) *(Reader)* - A CLI for organizing research files and syncing Readwise highlights.
- [readwise-tools](https://github.com/mdorn/readwise-tools) ![Stars](https://img.shields.io/github/stars/mdorn/readwise-tools?style=social) *(Reader)* - Lists, renders, and cleans up Reader documents and creates printable PDF digests.
- [readwise-cli](https://github.com/Nardjo/readwise-cli) ![Stars](https://img.shields.io/github/stars/Nardjo/readwise-cli?style=social) *(Highlights + Reader)* - A CLI and agent skill for Readwise highlights and Reader documents.

### Multi-language SDKs

- [readwise-sdk](https://github.com/Scarvy/readwise-sdk) ![Stars](https://img.shields.io/github/stars/Scarvy/readwise-sdk?style=social) - An unofficial SDK for Highlights, Reader, and Books in multiple languages, including TypeScript, JavaScript, and Swift.

### Python libraries

- [pyreadwise](https://github.com/rwxd/pyreadwise) ![Stars](https://img.shields.io/github/stars/rwxd/pyreadwise?style=social) *(Highlights)* **Archived** - A Python module for using the Readwise API.
- [readwise-api](https://github.com/floscha/readwise-api) ![Stars](https://img.shields.io/github/stars/floscha/readwise-api?style=social) *(Reader)* - An unofficial Python client for the Readwise Reader API.
- [readwise-plus](https://github.com/EvanOman/readwise-plus) ![Stars](https://img.shields.io/github/stars/EvanOman/readwise-plus?style=social) *(Highlights + Reader)* - A Python SDK for the Readwise and Reader APIs with an optional CLI and MCP server.

### Go libraries

- [readwise-go](https://github.com/ethanholz/readwise-go) ![Stars](https://img.shields.io/github/stars/ethanholz/readwise-go?style=social) *(Highlights)* - A wrapper around Readwise API.
- [go-readwise-reader](https://github.com/tcnksm/go-readwise-reader) ![Stars](https://img.shields.io/github/stars/tcnksm/go-readwise-reader?style=social) *(Reader)* - A Go client library for the Reader API.

### Ruby libraries

- [readwise-ruby](https://github.com/joshbeckman/readwise-ruby) ![Stars](https://img.shields.io/github/stars/joshbeckman/readwise-ruby?style=social) *(Highlights)* - A minimal Readwise API client and highlight parsing library.

### JavaScript & TypeScript libraries

- [readwise-reader-api](https://github.com/Scarvy/readwise-reader-api) ![Stars](https://img.shields.io/github/stars/Scarvy/readwise-reader-api?style=social) *(Reader)* **Archived** - An unofficial JS/TS client for the Readwise Reader API.

### Rust libraries

- [readwise](https://github.com/terror/readwise) ![Stars](https://img.shields.io/github/stars/terror/readwise?style=social) *(Highlights)* - A Rust wrapper for the Readwise API.

## Guides & community

Find official updates, tutorials, newsletters, help, and places to meet other Readwise users.

### Official channels

- [Blog](https://blog.readwise.io/) - The official Readwise blog.
- [YouTube](https://www.youtube.com/@readwise-official/playlists) - The official Readwise YouTube channel.
  - [Onboarding Materials](https://www.youtube.com/playlist?list=PLF-dRXiEENypisIeJV4aik6NSNfoM3VI1) - A tutorial on how to set up and use Reader.

### Help, feedback & community

- [Customer Feedback & Feature Request Board](https://readwise.canny.io/) - The official customer feedback page.
- [FAQ](https://help.readwise.io/) - The official Readwise FAQ page.
- [r/readwise](https://www.reddit.com/r/readwise/) - The official subreddit moderated by the Readwise team.
- [Readwise Community Server (RCS)](https://discord.gg/readwise) - The official Discord server.

### Newsletters & guides

- [Wisereads](https://wise.readwise.io/) ([RSS](https://wise.readwise.io/feed/)) - A weekly newsletter featuring the most highlighted documents in Readwise during the past week.
- [WiseUp!](https://wiseup.readwise.io/) ([RSS](https://wiseup.readwise.io/rss/)) - A weekly newsletter designed to help you make the most of Readwise and Reader.
- [Reader Filter Guide 📖](https://readwise.notion.site/readwise/Reader-Filtering-Guide-d4b249df2eaa492283099ec2a3551640) - A how-to guide for document filtering and syntax in Reader.

## Official resources

- [Readwise](https://readwise.io/) - Product page for Readwise Highlights, Reader, and Books.
- [Documentation](https://docs.readwise.io/) - Official help docs for all three apps.

## Contributing

Additions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).
