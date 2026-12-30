# RehearseMyPart website

Public marketing and documentation site for **RehearseMyPart** by [rnwood.co.uk](https://rnwood.co.uk).

- `index.html`, `styles.css`, `script.js` — static landing page. The **App Store** and **Google Play** buttons open a “Coming soon” dialog until the store listings are live.
- `assets/` — brand logos, favicon/social image and demo screenshots (the demo script is the fictional “The Lighthouse”).
- `docs/` — the illustrated RehearseMyPart user guide (`index.html`), downloadable PDF (`RehearseMyPart-User-Guide.pdf`) and annotated screenshots.
- `404.html`, `robots.txt`, `sitemap.xml`, `.nojekyll`.

## Publishing

This repository is served by GitHub Pages from the `main` branch root:

https://rnwood.github.io/RehearseMyPart/

To update the site, edit the static files on `main` and push. GitHub Pages rebuilds automatically.

## Store links

Both store buttons use `data-store` attributes and are handled in `script.js`; they show the “Coming soon” dialog. When the listings go live, replace the buttons with the real App Store / Google Play URLs and remove the dialog handler.

## Guide

The user guide is self-contained under `docs/`. Screenshots are from the Android and iPhone builds using the made-up demo musical “The Lighthouse”. No licensed show scripts or third-party show media are included in this repository.
