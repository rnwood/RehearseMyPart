# RehearseMyPart website

Public marketing and documentation site for **RehearseMyPart** by [rnwood.co.uk](https://rnwood.co.uk).

The pages are templates in `src/`, built into `_site/` by [Eleventy](https://www.11ty.dev/):

```
npm ci
npm start        # see changes as you make them
npm run build    # build _site/
```

- `src/index.njk`, `styles.css`, `script.js` — landing page. The **App Store**, **Google Play**, **Microsoft Store** and **Mac App Store** buttons open a “Coming soon” dialog until they’re live.
- `src/_includes/`, `src/_data/` — the shared header, footer and guide layout, and the list of chapters.
- `src/join.njk` — where a director’s invite link opens.
- `src/privacy.njk` — public privacy policy for both store listings.
- `src/assets/` — brand logos, favicon/social image and demo screenshots (the demo script is the fictional “The Lighthouse”).
- `src/docs/` - the illustrated user guide (a home page plus nine chapters), its `guide.css`, and the numbered screenshots for Android, iPhone, Windows and Mac.
- `src/404.njk`, `robots.txt`, `sitemap.njk`, `.nojekyll`.
- `tools/check_site.py` — static consistency check (brand/extension/PDF/local links/images), also run by `.github/workflows/check.yml`.
- `MAINTENANCE.md` — how to keep the site, guide, screenshots, privacy page and store copy in sync with the apps.

## Publishing

`.github/workflows/check.yml` builds, checks and publishes `main` to GitHub Pages. The repository’s Pages setting has to be **GitHub Actions**:

https://rnwood.github.io/RehearseMyPart/

To update the site, edit `src/` and push to `main`.

## Store links

The store and download buttons use `data-store` attributes and are handled in `script.js`; they show the “Coming soon” dialog. When the listings go live, replace the buttons with the real URLs and remove the dialog handler.

## User guide

The user guide is a branded, multi-page guide under `docs/`:

- `docs/index.html` — guide home and overview
- `docs/getting-started.html` — first-run tour, demo play, practice library, adding/importing a play, backups, cast packs and moving phones
- `docs/scripts.html` — scripts, pages, import formats, sections and editing lines, search/find-replace/jump and line-classification notes
- `docs/cast.html` — cast, parts, voices, styles, pronunciation dictionary and coach notes
- `docs/music.html` — music, lyrics and timing
- `docs/reading.html` — reading the script and teleprompter
- `docs/rehearsing.html` — the six ways to practise, reviews, cue beep, loop/range, background playback, controls and self-tape
- `docs/progress.html` — progress, trends, daily goal and streak, settings, display/accessibility and privacy
- `docs/sharing.html` — sharing a script with a cast, invites, publishing changes and joining
- `docs/help.html` — platform availability, voice differences, troubleshooting and FAQ

There is no PDF guide. Every page uses the site header/footer branding, and screenshots for every device are shown in single-column figure cards. Screenshots use the made-up demo musical "The Lighthouse"; no licensed show scripts or third-party show media are included in this repository.

The app lives in the private app repository; its `MAINTENANCE.md` and `RELEASING.md` cover app changes, screenshot generation and store releases. Backup files use the `.rehearsemypart` extension.
