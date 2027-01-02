# RehearseMyPart User Guide

A branded, multi-page illustrated user guide for RehearseMyPart on Android, iPhone, Windows and Mac. Its pages are in [`../src/docs/`](../src/docs/).

- **Guide home:** `index.njk`
- **Chapters:** `getting-started`, `scripts`, `cast`, `music`, `reading`, `rehearsing`, `progress`, `sharing`, `help`
- **Styles:** `guide.css` (layered on the main site’s `../styles.css`)
- **Videos:** `videos/android/`, `ios/`, `windows/` and `mac/` - 19 short films without sound (17 on computers), one for each main task. Their words are in `../src/_data/videos.json`
- **Images:** `images/android/` and `images/ios/` - 33 numbered screenshots each, on a phone. The same 33 are in `android-fold/`, `ios-fold/`, `android-tablet/` and `ios-tablet/`, and all but `rehearsal` in `windows/` and `mac/`. The Android / iPhone / Windows / Mac switch in the header and the Phone / Folding phone / Tablet switch on each figure (both `../phone.js`) show one set at a time

There is no PDF edition. Every page is a standalone HTML page using the main site's RehearseMyPart header and rnwood.co.uk footer, with a shared sidebar, previous/next navigation and single-column figure cards that adapt on small screens.

All screenshots use the fictional demo play **“The Lighthouse”** (TOM, KATHERINE and a made-up “Lamp song”). No real or licensed script text appears anywhere in the guide or images. Backup files use the `.rehearsemypart` extension.

## Chapters

Each main task leads with its video and steps. The numbered pictures are tucked under “Every button on this screen”. The sidebar’s order is in `../src/_data/site.json`.

1. **Guide home** — all the tutorial videos, in the order you’d need them, then chapter cards.
2. **Getting started** — first-run tour, demo play, practice library, adding a play, importing script files, exporting, importing, backups, cast packs and moving between phones.
3. **Script & pages** — play screen and script view, adding pages (camera, photos, PDF, typed text), importing Fountain/Markdown/Final Draft/Word scripts, sections and page menus, warnings, checking pages, editing lines, line menus, search/find-replace/jump and line-classification notes.
4. **Cast & voices** — cast cards, built-in, extra and installed voices, styles, pitch and speed, pronunciation dictionary, character notes, merging spellings and choosing who you are practising.
5. **Music & musicals** — adding audio or YouTube music, how songs behave, timing words and karaoke behaviour.
6. **Reading the script** — Read screen, music in the script, teleprompter and notices.
7. **Rehearsing** — the six ways to practise, style quiz, typing, reviews, setup options, cue beep, loop and range, background playback, controls, prompts and corrections, marking yourself, singing, and self-tape.
8. **Progress & settings** — how “known” is calculated, progress screen, trends, daily goal and streak, summaries, settings, display/accessibility, privacy and deleting data.
9. **Sharing with a cast** — sharing a script by Google Drive, OneDrive or file, invites, publishing changes, joining a cast and what’s changed.
10. **Help & availability** — the single detailed availability table, voice differences, privacy and troubleshooting/FAQ.

## Customer-facing copy rules

- Explain each feature once, in customer language.
- Show every version: each figure card holds eight screenshots (Android and iPhone, each on a phone, a half-open folding phone and a tablet, then Windows and Mac) with the same numbers and one legend.
- Keep platform availability honest with one detailed summary on the Help & availability page and short "On both platforms"/"Available on Android" notes where needed. Avoid repeated "Not on iOS yet" badges or tables. iOS is kept equivalent to Android; document only genuine platform differences such as older iPhones that only have installed voices, and the platform services used for scanning and speech.
- Do not include internal or developer terminology, build or test references, code paths, screenshot-generation notes, figure indexes, or a PDF link in the public guide.

## Screenshots

Each figure has a screen-state label, an image that opens full size when clicked, a short caption and a numbered legend matching the blue callouts on every version. They are taken by a script in the private app repository; see its `docs/guide/README.md`.

## Maintenance

See [`../MAINTENANCE.md`](../MAINTENANCE.md) for the full website/guide maintenance checklist and the private app repository’s `MAINTENANCE.md` / `RELEASING.md` for app changes, screenshots and store releases.

## Verification

- Check every guide page for broken local image or link references and no PDF links.
- Check desktop and mobile layouts: branded header/footer, sidebar, single-column shared figure cards that adapt on small screens.
- Check that every numbered screenshot is used once and that each legend number matches its callout in every version.
- Check that the public HTML contains no internal/developer terminology, build or test references, or screenshot-generation notes.
