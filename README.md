![app_icon_256](app_icon_256.png)

# ASDQ Chart v1.3.0

An Autism Spectrum Dimensions Questionnaire (ASDQ) chart generator for Linux, macOS and Windows.

*by Richard Lesh*

---

## Features

- Facilitates the generation of ASDQ charts.
- Customizable chart appearance.
- Bar chart and radar chart options.
- Export to PDF or PNG.
- Supports all 39 ASDQ questions.
- AQ-50, RAADS-14 and user-defined questionnaires (e.g. RAADS-R) with the same charts.
- Privacy options: no-save mode, export warnings, local-only data.
- Settings window (save/load to `~/.config/glowingcat/asdq-chart-settings.json`, owner-only; an older `~/.asdq-chart-settings.json` is moved there automatically)
- License key validation (HMAC-SHA256 based)
- Splash screen with donation link
- About window
- macOS, Windows, and Linux builds via electron-builder
- GitHub Actions workflows for all platforms
- Code signing support for macOS

---

## Medical disclaimer

ASDQ Chart is a charting and screening aid. It does not diagnose, treat or rule out autism or any other condition. Questionnaire scores and cut-offs are research screening conventions. Please discuss any results or concerns with a qualified clinician.

---

## Clinical questionnaires

Besides the ASDQ form, the **Questionnaire** selector in the main window offers:

| Questionnaire | Scoring built in | Cut-off shown |
|---|---|---|
| AQ-50 (Baron-Cohen et al. 2001) | 1 point per item answered in the autistic direction, 5 subscales x 10, total 0-50 | 32 (research); 26 often used for screening |
| RAADS-14 Screen (Eriksson et al. 2013) | Options scored 3/2/1/0, item 6 reversed, total 0-42 (one "Total" domain) | 14 |
| RAADS-R (Ritvo et al. 2011, 80 items) | Not built in: import a definition file (below) | 65 (set in your file) |

The same bar graph and radar chart are used; scores are shown as points out of the maximum.

**Item text and licensing.** The app contains scoring keys only, no item text. The AQ is published by the Autism Research Centre (Cambridge) for non-commercial research and clinical use with acknowledgement, and must not be modified without permission. The RAADS-R and RAADS-14 item text has no verified open licence. So by default items appear as "Item 1, 2, ...": answer from your own copy of the form. You can also click **Import file…** and choose a JSON file you are entitled to use:

```json
{ "questionnaire": "aq50", "items": ["...50 strings..."] }
```
adds your item text to a built-in key. A full definition creates a new questionnaire (this is how to add RAADS-R):

```json
{ "id": "raads-r", "name": "RAADS-R", "itemCount": 80,
  "options": [{"label": "True now and when I was young", "points": 3}, {"label": "True only now", "points": 2},
              {"label": "True only when I was young", "points": 1}, {"label": "Never true", "points": 0}],
  "reverse": [1, 5], "domains": [{"name": "Social Relatedness", "items": [1, 2]}],
  "cutoff": {"value": 65, "note": "Ritvo et al. 2011"}, "items": ["...80 strings..."] }
```
(shortened: every item must belong to exactly one domain). Imported files are checked, limited to 256 KB and copied to `~/.config/glowingcat/asdq-chart-packs/` (owner-only). **Remove import** deletes the copy.

The AQ item key is entered from the published scoring description and should be checked against the official Autism Research Centre scoring sheet.

---

## Privacy

- All data stays on your computer. The app makes no network requests; the pages enforce a content security policy that blocks remote content. The only outbound action is the Glowing Cat website/donation link, which opens in your browser only when you click it.
- **No-save mode** (Settings): nothing is written to disk and Save/Save As are disabled; the unsaved-changes prompt is skipped.
- Saved `.asdq` files and exported PNG/SVG images are **not encrypted** and may contain a name and answers (health information). A warning appears before saving; you can turn it off in Settings.

---

## Installation

### Prerequisites
- [Node.js](https://nodejs.org) (v18 or later)
- npm

### Setup
```bash
git clone https://github.com/richlesh/ASDQChart.git
cd ASDQChart
npm install
```

### Running
```bash
npm start
```

---

## Building Distribution Packages

```bash
# All platforms and architectures
npm run dist:all

# Individual builds
npm run dist:mac:x64       # macOS Intel
npm run dist:mac:arm64     # macOS Apple Silicon
npm run dist:win:x64       # Windows x64
npm run dist:win:arm64     # Windows ARM64
npm run dist:linux:x64     # Linux x64
npm run dist:linux:arm64   # Linux ARM64
```

Output files are placed in the `dist/` folder.

---

## Project Structure

```
ASDQ Chart/
├── main.js              # Electron main process
├── index.html           # Main window (ASDQ questionnaire form)
├── styles.css           # Main window styles
├── chart.html           # Bar graph window
├── radar.html           # Radar chart window
├── settings.html        # Settings window
├── questionnaires.js    # Questionnaire keys, scoring, import validation
├── pack-store.js        # Local store for imported questionnaire files
├── test/                # node --test unit tests (npm test)
├── settings.js          # Settings module (load/save)
├── config-paths.js      # ~/.config/glowingcat paths, legacy-file move, owner-only writes
├── about.html           # About dialog
├── license_dialog.html  # License key entry
├── splash.html          # Splash screen
├── config.json          # App configuration
├── package.json         # npm/electron-builder config
├── app_icon.png/.icns/.ico  # App icons
├── doc_icon.png/.icns/.ico  # Document icons (.asdq files)
├── generate_license_key.py  # License key generator
├── sign-mac.sh          # macOS code signing script
└── .github/workflows/   # CI/CD workflows
```

---

## License Key

Generate a license key for a user:
```bash
python3 generate_license_key.py user@example.com
```

---

## Tech Stack

- [Electron](https://www.electronjs.org)

---

## License

GNU General Public License v3.0 — see [LICENSE](LICENSE) for details.

© 2026 Richard Lesh
