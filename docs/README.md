# RehearseMyPart User Guide

A branded, multi-page illustrated user guide for RehearseMyPart on Android and iPhone.

- **Guide home:** [`index.html`](index.html)
- **Chapters:** `getting-started.html`, `scripts.html`, `cast.html`, `music.html`, `reading.html`, `rehearsing.html`, `progress.html`, `help.html`
- **Styles:** `guide.css` (layered on the main site’s `../styles.css`)
- **Images:** `images/android/` (26) and `images/ios/` (24) — 50 annotated screenshots, matching Android and iPhone screens side by side

There is no PDF edition. Every page is a standalone HTML page using the main site’s RehearseMyPart header and rnwood.co.uk footer, with a shared sidebar, previous/next navigation and a two-column figure layout that stacks on small screens.

All screenshots use the fictional demo play **“The Lighthouse”** (TOM, KATHERINE and a made-up “Lamp song”). No real or licensed script text appears anywhere in the guide or images. Backup files use the `.rehearsemypart` extension.

## Chapters

1. **Guide home** — overview, how a rehearsal works, chapter cards and a concise Android/iPhone availability summary.
2. **Getting started** — library, adding a play, exporting, importing, backups and moving between phones.
3. **Script & pages** — play screen and script view, adding pages (camera, photos, PDF, typed text), sections and page menus, warnings, checking pages, editing lines and line menus.
4. **Cast & voices** — cast cards, voices, merging spellings and choosing who you are practising.
5. **Music & musicals** — adding audio or YouTube music, how songs behave, timing words and karaoke behaviour.
6. **Reading the script** — Read screen, music in the script, and notices.
7. **Rehearsing** — the three modes, setup options, listening options, voice preparation, controls, prompts and corrections, marking yourself, singing, and summaries.
8. **Progress & settings** — how “known” is calculated, progress screen, summaries, settings, privacy and deleting data.
9. **Help & availability** — the single detailed Android/iPhone availability picture and troubleshooting/FAQ.

## Customer-facing copy rules

- Explain each feature once, in customer language.
- Show matching Android and iPhone screenshots side by side in a two-column figure layout; stack on mobile.
- Keep platform availability honest with one detailed summary on the Help & availability page and short “On both platforms”/“Available on Android” notes where needed. Avoid repeated “Not on iOS yet” badges or tables. iOS is kept equivalent to Android; document only genuine platform differences such as Android bundled voices vs installed iPhone English voices.
- Do not include internal or developer terminology, build or test references, code paths, screenshot-generation notes, figure indexes, or a PDF link in the public guide.

## Screenshots

Each figure has a platform badge, a screen-state label, an image that opens full size when clicked, a short caption and a numbered legend matching the blue callouts on the image. All app-bar branding in the screenshots reads “RehearseMyPart”. The iPhone Settings screenshot ends after Backups so no test tools appear in the customer guide.

The annotated image sets are mirrored in the private app repository under `docs/guide/images`. Annotation and image-generation notes belong in the private repository, not on the public site.

## Maintenance

See [`../MAINTENANCE.md`](../MAINTENANCE.md) for the full website/guide maintenance checklist and the private app repository’s `MAINTENANCE.md` / `RELEASING.md` for app changes, screenshots and store releases.

## Verification

- Check every guide page for broken local image or link references and no PDF links.
- Check desktop and mobile layouts: branded header/footer, sidebar, side-by-side figures on desktop, stacked figures on mobile.
- Check that every annotated screenshot is used once and that each legend number matches its callout.
- Check that the public HTML contains no internal/developer terminology, build or test references, or screenshot-generation notes.
