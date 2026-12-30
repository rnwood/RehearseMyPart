# RehearseMyPart website

Public marketing and documentation site for **RehearseMyPart** by [rnwood.co.uk](https://rnwood.co.uk).

- `index.html`, `styles.css`, `script.js` — static landing page. The **App Store** and **Google Play** buttons open a “Coming soon” dialog until the store listings are live.
- `privacy.html` — public privacy policy for both store listings.
- `assets/` — brand logos, favicon/social image and demo screenshots (the demo script is the fictional “The Lighthouse”).
- `docs/` - the illustrated, multi-page RehearseMyPart user guide (`index.html` plus eight chapter pages), its shared `guide.css`, and the shared annotated screenshots for Android and iPhone.
- `404.html`, `robots.txt`, `sitemap.xml`, `.nojekyll`.
- `tools/check_site.py` — static consistency check (brand/extension/PDF/local links/images), also run by `.github/workflows/check.yml`.
- `MAINTENANCE.md` — how to keep the site, guide, screenshots, privacy page and store copy in sync with the apps.

## Publishing

This repository is served by GitHub Pages from the `main` branch root:

https://rnwood.github.io/RehearseMyPart/

To update the site, edit the static files on `main` and push. GitHub Pages rebuilds automatically.

## Store links

Both store buttons use `data-store` attributes and are handled in `script.js`; they show the “Coming soon” dialog. When the listings go live, replace the buttons with the real App Store / Google Play URLs and remove the dialog handler.

## User guide

The user guide is a branded, multi-page guide under `docs/`:

- `docs/index.html` — guide home and overview
- `docs/getting-started.html` — first-run tour, demo play, practice library, adding/importing a play, backups, cast packs and moving phones
- `docs/scripts.html` — scripts, pages, import formats, sections and editing lines, search/find-replace/jump and line-classification notes
- `docs/cast.html` — cast, parts, voices, styles, pronunciation dictionary and coach notes
- `docs/music.html` — music, lyrics and timing
- `docs/reading.html` — reading the script and teleprompter
- `docs/rehearsing.html` — the five rehearsal modes, cue beep, loop/range, background playback, controls and self-tape
- `docs/progress.html` — progress, trends, daily goal and streak, settings, display/accessibility, languages and privacy
- `docs/help.html` — platform availability, voice differences, troubleshooting and FAQ

There is no PDF guide. Every page uses the site header/footer branding, and one shared set of Android/iPhone screenshots is shown in single-column figure cards. Android and iPhone share the same web UI layout. Screenshots use the made-up demo musical "The Lighthouse"; no licensed show scripts or third-party show media are included in this repository.

The app and shared Android/iOS web UI live in the private app repository; its `MAINTENANCE.md` and `RELEASING.md` cover app changes, screenshot generation and store releases. Backup files use the `.rehearsemypart` extension.
