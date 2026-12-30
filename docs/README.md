# ScriptMeister User Guide

A complete, illustrated user guide to ScriptMeister on **Android** and **iOS**, honest about the features that are not on iOS yet.

| Deliverable | Link |
|---|---|
| Guide (self-contained HTML, inline CSS, local images) | [`index.html`](index.html) |
| Guide as PDF (A4, 46 pages, rendered with Playwright Chromium) | [`ScriptMeister-User-Guide.pdf`](ScriptMeister-User-Guide.pdf) |

All screenshots use the fictional demo play **“The Lighthouse”** (TOM, KATHERINE and a made-up “Lamp song”). No real or licensed script text appears anywhere in the guide or images.

## What the guide covers

1. **What ScriptMeister does** — at-a-glance Android vs iOS, how a rehearsal works.
2. **Getting started** — library, adding a play, exporting, importing, iOS Settings.
3. **Building a script** — play screen, adding pages, section and page menus, warnings, drag reordering, checking pages, editing lines, line menus, music rows.
4. **Music, lyrics and timing (Android)** — adding MP3/YouTube music, how songs start and stop, Time words, karaoke behaviour, what happens to imported songs on iOS.
5. **Cast, parts and voices** — the 24 bundled Kokoro voices, merging spellings, practising one or more parts, iOS system voices.
6. **Reading the script** — Read screen, jump bar, notices, music rail.
7. **Rehearsing** — the three modes, every setup option, voice-readiness dialog, controls by phase, prompts, karaoke and following the song, iOS Listen/Mark/Run and the automatic fallback to self-marking.
8. **How it went** — Android’s per-line corrections vs iOS totals.
9. **Progress** — how “known” is calculated, section levels, tricky lines.
10. **Settings, backups and moving between phones** — including Android ↔ iOS round trips and what does not carry over.
11. **Android vs iOS feature comparison** — a full matrix.
12. **Not on iOS yet — and what to do instead** — workaround table for every missing iOS feature.
13. **Privacy and your data** — what stays on the device, when the internet is used, permissions.
14. **Troubleshooting and FAQ** — 14 common questions.
15. **About the screenshots** — generation method, credits and figure index.

## Figures (42 annotated screenshots)

Each figure has a platform badge, the app state, numbered blue callouts drawn on the screenshot, and a matching numbered legend.

| Figure | Platform | Screen |
|---|---|---|
| A1 | Android | Library |
| A2 | Android | Export dialog |
| A3 | Android | Play screen (sections, pages, warnings) |
| A4 | Android | Add pages dialog |
| A5 | Android | Section menu |
| A6 | Android | Page menu |
| A7 | Android | Check page |
| A8 | Android | Edit line dialog |
| A9 | Android | Line menu |
| A10 | Android | Check page with a song |
| A11 | Android | Add music dialog |
| A12 | Android | Time words |
| A13 | Android | Cast |
| A14 | Android | Who are you practising? |
| A15 | Android | Read |
| A16 | Android | Read with a song |
| A17 | Android | Rehearse setup |
| A18 | Android | Rehearse setup — listening options |
| A19 | Android | Rehearse setup — Run through and pace |
| A20 | Android | “The voices aren’t ready yet” dialog |
| A21 | Android | Rehearsing (Listen and correct) |
| A22 | Android | Singing — karaoke highlight |
| A23 | Android | Following the song under a tall video panel |
| A24 | Android | “How it went” summary |
| A25 | Android | Progress |
| A26 | Android | Settings |
| I1 | iOS | Library |
| I2 | iOS | Add a play sheet |
| I3 | iOS | Import a show sheet |
| I4 | iOS | Settings |
| I5 | iOS | Script view |
| I6 | iOS | Section menu |
| I7 | iOS | More options |
| I8 | iOS | Page options |
| I9 | iOS | Line options |
| I10 | iOS | Edit line sheet |
| I11 | iOS | Cast |
| I12 | iOS | Rehearse setup |
| I13 | iOS | Practising — listening |
| I14 | iOS | Practising — mark yourself |
| I15 | iOS | Progress |
| I16 | iOS | Summary |

## Directory layout

```
docs/guide/
├── index.html                      the guide (open in any browser)
├── ScriptMeister-User-Guide.pdf    print/PDF edition
├── README.md                       this file
├── images/
│   ├── manifest.json               output image → source → callout count
│   ├── android/                    annotated Android screenshots (A1–A26)
│   └── ios/
│       ├── raw/                    raw iOS demo captures (source for annotation)
│       └── *.png                   annotated iOS screenshots (I1–I16)
└── tools/
    ├── annotate.py                 draws numbered badges and highlight boxes (Pillow)
    └── render_pdf.py               renders index.html → PDF (Playwright Chromium)
```

## Image credits and generation

- **Android screenshots** are drawn from the real Jetpack Compose screens by
  `app/src/test/java/uk/co/rnwood/scriptmeister/ScreenTest.kt` using Robolectric
  (411 × 891 dp at xhdpi = 822 × 1782 px). Regenerate them with:

  ```powershell
  $env:JAVA_HOME="C:\Users\rob\AppData\Local\Programs\ScriptMeisterTools\jdk\jdk-21.0.13.1+2"
  .\gradlew.bat testDebugUnitTest --tests "uk.co.rnwood.scriptmeister.ScreenTest" --console=plain
  ```

  Output lands in `app/build/screenshots/`. `ScreenTest.kt` was extended for this guide with
  tests for the library, add-page dialog, section and page menus, line editor, Add music dialog,
  export dialog and scrolled setup options; `setup-run` now captures Run-through mode with the
  pace buttons. The two text-field dialogs (`lineEditor`, `addMusicDialog`) pause Compose’s test
  clock and advance it by hand, because a dialog containing a text field never lets Robolectric’s
  idling check finish.

- **iOS screenshots** were captured from the iOS demo build running the WKWebView UI with the
  same demo play (430 × 932 CSS points @2× = 860 × 1864 px). The raw captures used by the guide
  are kept in `images/ios/raw/` (16 PNGs, 1.4 MB).

- **Annotations** are drawn by `tools/annotate.py` using Pillow 13: rounded white-haloed highlight
  boxes in blue `#125CE6` and circular numbered badges matching the legends. All callout
  coordinates live at the top of that script, grouped by platform. Run:

  ```powershell
  & "C:\Users\rob\AppData\Local\ScriptMeisterSetup\train\venv\Scripts\python.exe" docs/guide/tools/annotate.py
  ```

- **PDF** is rendered by `tools/render_pdf.py` with Playwright Chromium (installed in the show
  virtual environment) from `index.html`, A4, with the print stylesheet, cover, two-column
  contents, chapter page breaks and a page-number footer:

  ```powershell
  & "C:\Users\rob\AppData\Local\ScriptMeisterSetup\show\venv\Scripts\python.exe" docs/guide/tools/render_pdf.py
  ```

- **Guide text and layout** were written for this repository. The app UI, icons and demo content
  belong to the ScriptMeister project; “The Lighthouse” and “Lamp song” are fictional test content.

## Platform truth notes recorded in the guide

- **iOS has these features:** library (add, export, delete play, settings), import via file picker /
  app Documents folder / pasted base64, script view, practising-part dropdown, Cast with installed
  system English voices (pitch, speed, Test voice, Rename, Add a person, Practise this part),
  Rehearse setup (mode, strictness, words shown, patience 1–30 s, cue only, directions, skip songs,
  play music switch, pace), rehearsal in Listen / Run / Mark modes with automatic fallback to
  self-marking, music markers from imported files pausing for Next, summary totals, Progress with
  section statuses and tricky lines, Settings with practice options, Export all plays and the
  parser/matcher self-test, and `.scriptmeister` import/export compatible with Android.

- **Not on iOS yet:** bundled Kokoro/ONNX voices, recordings, backing-track/YouTube playback,
  Time words/timing editor, drag reorder, page/section move, add page before/after, add section
  before/after, split/join, Who’s in this scene, photos and PDF import, photo comparison, rescan,
  replace with photo, page number, per-line summary corrections, Progress part selector, last
  practised date and “Practise these”, scene selection and “Tricky lines only”, voice-readiness
  waiting, the in-rehearsal Script button/line menu/jump bar, karaoke/following, and the backup
  option to leave out the practising part/progress (iOS exports always include both).

- **iOS “Play backing music”** is present in Settings/Rehearse but has no effect yet; imported
  music markers only pause for **Next**. The guide says so explicitly.

## Verification

- `ScreenTest` (all tests) passes and regenerates the Android screenshots.
- `index.html` was checked for broken local image links and broken in-page anchors (none).
- The PDF was rendered from the final HTML and checked page by page for image loading, figure
  layout, table breaks and page numbering.
