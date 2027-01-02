# Maintaining the RehearseMyPart website and user guide

This public repository is the single source of truth for the RehearseMyPart marketing site, privacy policy and customer-facing user guide. The pages are templates in `src/`, built into `_site/` by [Eleventy](https://www.11ty.dev/) (`npm ci` once, then `npm run build`, or `npm start` to see changes as you make them). The Android, iPhone, Windows and Mac app lives in the private app repository (see its `MAINTENANCE.md` and `RELEASING.md`); keep this site in step with every app change.

## Files

Everything below is in `src/`. Addresses end in `.html`, so `docs/music.njk` is `docs/music.html`.

| Path | Purpose |
|---|---|
| `_includes/base.njk`, `_includes/guide.njk` | The header, footer, sidebar and previous/next links, once for every page |
| `_data/site.json` | The guide’s chapters, in order. Adding one here puts it in the sidebar and the previous/next links; add its card to `docs/index.njk` too |
| `join.njk`, `join.js` | Where a director’s invite link opens. It hands the code after the # to the app and sends it nowhere. **Invites already sent use this address, so never move it** |
| `index.njk`, `styles.css`, `script.js` | Marketing landing page; App Store, Google Play, Microsoft Store and Mac App Store buttons show the “Coming soon” dialog |
| `_data/videos.json`, `_data/videoTimes.json` | The tutorial videos: their titles, steps, order on the guide’s home page and which chapter each is in. The times come from filming, so don’t edit those |
| `films.js` | Plays the videos: one at a time, without sound, while in view. Lights up the steps, and goes to one when it’s tapped. Nothing moves by itself for people who’ve asked their device for less motion |
| `phone.js` | The Android / iPhone / Windows / Mac switch in every page’s header. It starts with a phone, and remembers what they pick |
| `compare.njk` | Comparison with other line-learning apps, with sources. A shorter table is in `index.njk`: change both together, recheck every app’s own pages before each release, and update the “checked” date. Say “Not mentioned” unless the app’s own pages say no |
| `privacy.njk` | Public privacy policy (used in App Store Connect and Play Console) |
| `assets/` | Brand logos, favicon, social image and marketing screenshots |
| `docs/index.njk` | User guide home: a wall of videos, then the chapters |
| `docs/getting-started.njk` | First-run tour, demo play, practice library, adding/importing a play, backups, cast packs and moving phones |
| `docs/scripts.njk` | Script & pages: add/check pages, import formats, sections, page tools, editing lines, search/find-replace/jump and line-classification notes |
| `docs/cast.njk` | Cast, parts, choosing and downloading voices, accents, expression, styles, pronunciation dictionary and coach notes |
| `docs/music.njk` | Music, what to do with songs (sing, speak or skip) and timing |
| `docs/reading.njk` | Reading the script, teleprompter and printing |
| `docs/rehearsing.njk` | Rehearsal setup, six ways to practise, style quiz, typing, reviews, getting voices ready, live marking, cue beep, loop/range, background playback, controls, prompts, singing, in the car and self-tape |
| `docs/progress.njk` | Progress, trends, daily goal and streak, summaries, settings, display/accessibility, privacy and deleting data |
| `docs/sharing.njk` | For directors and casts: sharing by Google Drive, OneDrive or file, invites, publishing changes, joining and what’s changed |
| `docs/help.njk` | Single detailed Android/iPhone/Windows/Mac availability summary, voice differences + troubleshooting FAQ |
| `docs/guide.css` | Guide layout, sidebar, shared figure cards and responsive rules |
| `docs/images/android/`, `ios/`, `android-fold/`, `ios-fold/`, `android-tablet/`, `ios-tablet/`, `windows/`, `mac/` | The guide’s numbered screenshots, the same 34 names and numbers in each. `windows` and `mac` have no `rehearsal`, as speech is only checked on a phone |
| `docs/videos/android/`, `ios/`, `windows/`, `mac/` | The videos, each with a still. `rehearse` and `self-tape` are only on phones |
| `404.njk`, `robots.txt`, `sitemap.njk`, `.nojekyll` | Static hosting support |

There is **no PDF guide** and no PDF download link. Do not add one.

## Brand and format rules

- Product name is **RehearseMyPart** everywhere. Never use the old app name in pages, copy, alt text or screenshots.
- Backup file extension is **`.rehearsemypart`** (zip main entry `rehearsemypart.json`). Update all copy, legends, privacy text and screenshot labels when the format changes.
- App IDs are `uk.co.rnwood.rehearsemypart` on both stores; store links stay on the “Coming soon” dialog until the listings are public. The Windows and Mac apps are paid too, so never link to a download outside the stores.
- Keep the RehearseMyPart header, rnwood.co.uk footer and teal/mint site branding on every guide page.
- Customer-only language: no internal/developer terms, build/test notes, code paths, screenshot-generation notes, figure indexes or platform-porting language.

## User guide rules

1. **Explain each feature once.** Each feature has one home chapter; avoid repeating the same instructions in multiple pages.
2. **Show every device, one at a time.** Write a figure with `{% figure id, picture, heading, alt %}` and a plain screenshot with `{% screen picture, alt %}` (see `eleventy.config.js`). Each puts in all the versions; the header switch shows one, and a switch on the figure picks phone, folding phone or tablet. For the few words that differ, `on-android` also covers Windows and `on-iphone` also covers Mac (as with the ⋮ and ⋯ menus), and `on-phone`, `on-computer`, `on-windows` and `on-mac` do what they say. Keep one legend for all. A number that isn’t on the computer’s picture gets `<li class="on-phone">`. Every numbered screenshot should be used once.
3. **One availability summary.** Keep the detailed availability table on `docs/help.html`, under “What works where”. Feature pages may say “Available on Android”/“On both platforms” briefly, but avoid repeated “Not on iOS yet” badges or tables. iOS is kept equivalent to Android, with the same built-in voices; document only genuine platform differences (where extra voices download from, iPhones with 2 GB of memory having only installed voices, and the platform services used for scanning and speech). Say “dozens of voices” rather than a number, as some may be dropped.
4. **Demo content only.** All screenshots and examples use the fictional musical “The Lighthouse” (TOM, KATHERINE, “Lamp song”). Never publish licensed show scripts, lyrics or media.
5. **Callouts must match.** Every numbered blue badge on an annotated screenshot needs a matching numbered legend item; rewrite legends in customer language when the app UI changes. Drop any obsolete figure and its image so no orphan files remain.

6. **Lead with the video.** Each main task starts with `{% video "id" %}` straight after its heading, and its steps are the instructions, so don’t write them out again below. What follows is only what the video doesn’t cover. Numbered pictures go inside `{% more %}`, which tucks them away under “Every button on this screen”.
7. **Videos have no sound and no words of their own.** The words are the steps beside them, which are real text for screen readers and searching. Keep to one action a step.

## When the app changes

1. Update the app on both Android and iOS (see the private app repo's `MAINTENANCE.md`).
2. Retake the screenshots with `docs/guide/tools/capture.py` in the app repo, then copy the numbered ones into this repo's matching `src/docs/images/` folders (all eight), and the plain cast, library, progress, rehearsal, script and summary ones to `src/assets/screenshots/android-*.png` and `ios-*.png`. For `windows-*.png` and `mac-*.png`, it’s cast, library, progress, script, share, summary and typing. Do not publish the manifest.
   If anything in a video looks different now, film it again with `docs/guide/tools/film.py` there. Copy its `.mp4` and `.jpg` files into `src/docs/videos/` and `times.json` to `src/_data/videoTimes.json`. On the website, `{% clip "id" %}` shows a video and `{% videoCard "id" %}` a still that goes to it in the guide.
3. Update the guide copy in `src/docs/*.njk` (and `guide.css` if layout changes). Keep figure cards and legends consistent.
4. Update `index.html` feature cards, platform cards, FAQ and docs section; update `privacy.html` if permissions/data handling change.
5. The sitemap makes itself. Keep `privacy.html` in step with permissions/data handling.
6. Run `tools/check_site.py` and the local Playwright check (below), then push to `main`; `.github/workflows/check.yml` builds, checks and publishes it.

## Local checks

Build, then run the quick static check:

```powershell
npm run build
& "C:\Users\rob\AppData\Local\Programs\Python\Python312\python.exe" -I -X utf8 tools/check_site.py
```

It verifies no old brand/extension or PDF links, no broken local references, links to places on a page, every guide image used once beside its other versions, legends, both switches, and no PDF files.

Then serve the site locally (for example `python -m http.server 8899 --directory _site`) and run the Playwright site check. The check should verify:

- Homepage loads with no broken images and all the store and download buttons open the “Coming soon” dialog.
- Every guide page returns 200, has branded header/footer, no broken images or internal links, no banned internal terms and no PDF links.
- Each video plays when scrolled to, on all four devices, and its steps light up. Use Edge or Chrome, as Playwright’s own browser can’t play them.
- Figure cards display cleanly on desktop and mobile; sidebar navigation is visible on mobile.
- The Android / iPhone / Windows / Mac switch changes every picture, is remembered on the next page, and fits the header at every width.
- `join.html` with a code after the # offers to open the app, and without one says the link is incomplete.
- The old PDF URL returns 404.
- Live site after push: homepage, guide pages, `privacy.html`, `robots.txt`, `sitemap.xml` all load.

## Releasing with the app

The private app repo's `.github/workflows/` builds signed Android/iOS artifacts and uploads to the stores when secrets are configured. Before tagging a release:

- [ ] Update app version numbers on Android and iOS.
- [ ] Update the public guide/FAQ/availability if behaviour changed.
- [ ] Verify privacy policy URL is live and matches permissions/third-party services.
- [ ] Update `store/` listing copy/screenshots in the private app repo if features or UI changed.
- [ ] After store listings go live, replace the “Coming soon” buttons in `index.html` with the real store URLs and remove the dialog handler from `script.js`.
