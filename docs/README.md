# RehearseMyPart User Guide

A branded, multi-page illustrated user guide for RehearseMyPart on Android and iPhone.

- **Guide home:** [`index.html`](index.html)
- **Chapters:** `getting-started.html`, `scripts.html`, `cast.html`, `music.html`, `reading.html`, `rehearsing.html`, `progress.html`, `help.html`
- **Styles:** `guide.css` (layered on the main site’s `../styles.css`)
- **Images:** `images/android/` (25) and `images/ios/` (24) — 49 annotated screenshots, matching Android and iPhone screens side by side

There is no PDF edition. Every page is a standalone HTML page using the main site’s RehearseMyPart header and rnwood.co.uk footer, with a shared sidebar, previous/next navigation and a two-column figure layout that stacks on small screens.

All screenshots use the fictional demo play **“The Lighthouse”** (TOM, KATHERINE and a made-up “Lamp song”). No real or licensed script text appears anywhere in the guide or images. Backup files use the `.rehearsemypart` extension.

## Chapters

1. **Guide home** — overview, how a rehearsal works, chapter cards and a concise Android/iPhone availability summary.
2. **Getting started** — first-run tour, demo play, practice library, adding a play, importing script files, exporting, importing, backups, cast packs and moving between phones.
3. **Script & pages** — play screen and script view, adding pages (camera, photos, PDF, typed text), importing Fountain/Markdown/Final Draft/Word scripts, sections and page menus, warnings, checking pages, editing lines, line menus, search/find-replace/jump and line-classification notes.
4. **Cast & voices** — cast cards, Android bundled and installed voices, iPhone installed voices, styles, pitch and speed, pronunciation dictionary, character notes, merging spellings and choosing who you are practising.
5. **Music & musicals** — adding audio or YouTube music, how songs behave, timing words and karaoke behaviour.
6. **Reading the script** — Read screen, music in the script, teleprompter and notices.
7. **Rehearsing** — the five modes, setup options, cue beep, loop and range, background playback, controls, prompts and corrections, marking yourself, singing, and self-tape.
8. **Progress & settings** — how “known” is calculated, progress screen, trends, daily goal and streak, summaries, settings, display/accessibility, 10 languages, privacy and deleting data.
9. **Help & availability** — the single detailed Android/iPhone availability picture, voice differences, privacy and troubleshooting/FAQ.

## Customer-facing copy rules

- Explain each feature once, in customer language.
- Show matching Android and iPhone screenshots side by side in a two-column figure layout; stack on mobile.
- Keep platform availability honest with one detailed summary on the Help & availability page and short “On both platforms”/“Available on Android” notes where needed. Avoid repeated “Not on iOS yet” badges or tables. iOS is kept equivalent to Android; document only genuine platform differences such as Android’s 24 bundled character voices plus installed phone voices vs the voices installed on iPhone, and the platform services used for scanning and speech.
- Do not include internal or developer terminology, build or test references, code paths, screenshot-generation notes, figure indexes, or a PDF link in the public guide.

## Screenshots

Each figure has a platform badge, a screen-state label, an image that opens full size when clicked, a short caption and a numbered legend matching the blue callouts on the image. All app-bar branding in the screenshots reads “RehearseMyPart”. The iPhone Settings screenshot ends after Backups so no test tools appear in the customer guide. The annotated image set is being refreshed for the shared Android/iPhone interface; captions and legends describe the current app behaviour, and one obsolete Android voice-readiness figure has been dropped.

The annotated image sets are mirrored in the private app repository under `docs/guide/images`. Annotation and image-generation notes belong in the private repository, not on the public site.

## Maintenance

See [`../MAINTENANCE.md`](../MAINTENANCE.md) for the full website/guide maintenance checklist and the private app repository’s `MAINTENANCE.md` / `RELEASING.md` for app changes, screenshots and store releases.

## Verification

- Check every guide page for broken local image or link references and no PDF links.
- Check desktop and mobile layouts: branded header/footer, sidebar, side-by-side figures on desktop, stacked figures on mobile.
- Check that every annotated screenshot is used once and that each legend number matches its callout. (The published screenshots are older than the current shared interface; refresh them from the app repository when new annotated captures are available.)
- Check that the public HTML contains no internal/developer terminology, build or test references, or screenshot-generation notes.
