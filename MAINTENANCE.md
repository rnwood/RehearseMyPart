# Maintaining the RehearseMyPart website and user guide

This public repository is the single source of truth for the RehearseMyPart marketing site, privacy policy and customer-facing user guide. The Android/iOS app lives in the private app repository (see its `MAINTENANCE.md` and `RELEASING.md`); keep this site in step with every app change.

## Files

| Path | Purpose |
|---|---|
| `index.html`, `styles.css`, `script.js` | Marketing landing page; App Store/Google Play buttons show the “Coming soon” dialog |
| `phone.js` | The Android / iPhone switch in every page’s header. It starts with the visitor’s own phone, and remembers what they pick |
| `compare.html` | Comparison with other line-learning apps, with sources. A shorter table is in `index.html`: change both together, recheck every app’s own pages before each release, and update the “checked” date. Say “Not mentioned” unless the app’s own pages say no |
| `privacy.html` | Public privacy policy (used in App Store Connect and Play Console) |
| `assets/` | Brand logos, favicon, social image and marketing screenshots |
| `docs/index.html` | User guide home / overview |
| `docs/getting-started.html` | First-run tour, demo play, practice library, adding/importing a play, backups, cast packs and moving phones |
| `docs/scripts.html` | Script & pages: add/check pages, import formats, sections, page tools, editing lines, search/find-replace/jump and line-classification notes |
| `docs/cast.html` | Cast, parts, choosing and downloading voices, accents, expression, styles, pronunciation dictionary and coach notes |
| `docs/music.html` | Music, what to do with songs (sing, speak or skip) and timing |
| `docs/reading.html` | Reading the script and teleprompter |
| `docs/rehearsing.html` | Rehearsal setup, six ways to practise, style quiz, typing, reviews, getting voices ready, live marking, cue beep, loop/range, background playback, controls, prompts, singing and self-tape |
| `docs/progress.html` | Progress, trends, daily goal and streak, summaries, settings, display/accessibility, privacy and deleting data |
| `docs/help.html` | Single detailed Android/iPhone availability summary, voice differences + troubleshooting FAQ |
| `docs/guide.css` | Guide layout, sidebar, shared figure cards and responsive rules |
| `docs/images/android/`, `ios/`, `android-fold/`, `ios-fold/`, `android-tablet/`, `ios-tablet/` | The guide’s numbered screenshots, the same 30 names and numbers in each |
| `404.html`, `robots.txt`, `sitemap.xml`, `.nojekyll` | Static hosting support |

There is **no PDF guide** and no PDF download link. Do not add one.

## Brand and format rules

- Product name is **RehearseMyPart** everywhere. Never use the old app name in pages, copy, alt text or screenshots.
- Backup file extension is **`.rehearsemypart`** (zip main entry `rehearsemypart.json`). Update all copy, legends, privacy text and screenshot labels when the format changes.
- App IDs are `uk.co.rnwood.rehearsemypart` on both stores; store links stay on the “Coming soon” dialog until listings are public.
- Keep the RehearseMyPart header, rnwood.co.uk footer and teal/mint site branding on every guide page.
- Customer-only language: no internal/developer terms, build/test notes, code paths, screenshot-generation notes, figure indexes or platform-porting language.

## User guide rules

1. **Explain each feature once.** Each feature has one home chapter; avoid repeating the same instructions in multiple pages.
2. **Show both phones, one at a time.** Every screenshot has an Android and an iPhone version side by side in the HTML, marked `on-android` and `on-iphone`; the header switch shows one. In the guide each also has `size-phone`, `size-fold` and `size-tablet` versions, chosen by the switch on the figure. Use the same classes for the few words that differ, such as the ⋮ and ⋯ menus, and keep one legend for both. Give each image its width and height so the page doesn’t jump. Every numbered screenshot should be used once.
3. **One availability summary.** Keep the detailed Android/iPhone availability picture on `docs/help.html`. Feature pages may say “Available on Android”/“On both platforms” briefly, but avoid repeated “Not on iOS yet” badges or tables. iOS is kept equivalent to Android, with the same built-in voices; document only genuine platform differences (where extra voices download from, iPhones with 2 GB of memory having only installed voices, and the platform services used for scanning and speech). Say “dozens of voices” rather than a number, as some may be dropped.
4. **Demo content only.** All screenshots and examples use the fictional musical “The Lighthouse” (TOM, KATHERINE, “Lamp song”). Never publish licensed show scripts, lyrics or media.
5. **Callouts must match.** Every numbered blue badge on an annotated screenshot needs a matching numbered legend item; rewrite legends in customer language when the app UI changes. Drop any obsolete figure and its image so no orphan files remain.

## When the app changes

1. Update the app on both Android and iOS (see the private app repo's `MAINTENANCE.md`).
2. Retake the screenshots with `docs/guide/tools/capture.py` in the app repo, then copy the numbered ones into this repo's matching `docs/images/` folders (all six), and the plain cast, library, progress, rehearsal, script and summary ones to `assets/screenshots/android-*.png` and `ios-*.png`. Do not publish the manifest.
3. Update the guide copy in `docs/*.html` (and `guide.css` if layout changes). Keep figure cards, legends, sidebar and previous/next links consistent.
4. Update `index.html` feature cards, platform cards, FAQ and docs section; update `privacy.html` if permissions/data handling change.
5. Update `sitemap.xml` if pages are added/removed and keep `privacy.html` in step with permissions/data handling.
6. Run `tools/check_site.py` and the local Playwright check (below), then push to `main`; GitHub Pages rebuilds automatically.

## Local checks

Run the quick static check first:

```powershell
& "C:\Users\rob\AppData\Local\Programs\Python\Python312\python.exe" -I -X utf8 tools/check_site.py
```

It verifies no old brand/extension or PDF links, no broken local references, every guide image used once beside its five other versions, both switches, and no PDF files.

Then serve the site locally (for example `python -m http.server 8899 --directory .`) and run the Playwright site check. The check should verify:

- Homepage loads with no broken images and both store buttons open the “Coming soon” dialog.
- Every guide page returns 200, has branded header/footer, no broken images or internal links, no banned internal terms and no PDF links.
- Figure cards display cleanly on desktop and mobile; sidebar navigation is visible on mobile.
- The Android / iPhone switch changes every picture, is remembered on the next page, and fits the header at every width.
- The old PDF URL returns 404.
- Live site after push: homepage, guide pages, `privacy.html`, `robots.txt`, `sitemap.xml` all load.

## Releasing with the app

The private app repo's `.github/workflows/` builds signed Android/iOS artifacts and uploads to the stores when secrets are configured. Before tagging a release:

- [ ] Update app version numbers on Android and iOS.
- [ ] Update the public guide/FAQ/availability if behaviour changed.
- [ ] Verify privacy policy URL is live and matches permissions/third-party services.
- [ ] Update `store/` listing copy/screenshots in the private app repo if features or UI changed.
- [ ] After store listings go live, replace the “Coming soon” buttons in `index.html` with the real store URLs and remove the dialog handler from `script.js`.
