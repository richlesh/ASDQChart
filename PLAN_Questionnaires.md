# PLAN: Clinical questionnaires family for ASDQ Chart (v1.3.0)

## Goal / requirements (verbatim from the user)
Add other questionnaire and chart generators (AQ = Autism-Spectrum Quotient, RAADS = Ritvo Autism Asperger Diagnostic Scale, e.g. RAADS-R/RAADS-14) as a 'clinical questionnaires' family alongside the existing ASDQ one, reusing the existing chart/scoring infrastructure with a questionnaire selector. Research the scoring rules and licensing/copyright of each instrument; only include item text we are permitted to reproduce, otherwise implement a user-supplied-items import or paraphrased public-domain forms and flag it clearly in the plan. Add privacy considerations (data stays local, no network, optional no-save mode, export warnings) and a visible medical disclaimer (screening not diagnosis; consult a clinician) in the UI, README and UserGuide. Bump version to 1.3.0 (check where it is now; package.json says 1.1.0).

## Current state (found 2026-12-31)
- Electron app (^41), CommonJS, no bundler, no test runner, no tests. Run: `npm start`. Build: electron-builder (`npm run dist:*`).
- Branch main @ 8142556; remote origin/main. package.json version 1.1.0. Version strings: package.json, package-lock.json (top two entries), README.md title, UserGuide.textbundle/text.md ("Version 1.1.0"). about/splash read version from package.json at runtime.
- `index.html`: static ASDQ form (39 questions, 10 domains, per-domain `data-reverse`), inline script: getFormData/setFormData/computeScores, bar graph and radar buttons via IPC (`show-chart`, `show-radar`).
- `chart.html` / `radar.html`: hardcoded ASDQ domain names/colours, fixed 0-5 scale, "ASDQ" titles, y labels "More Neurotypical/Neurodivergent".
- `main.js`: menu, .asdq file open/save (JSON `{name,date,answers}`), close-confirm, settings (`settings.js`, `~/.config/glowingcat/`, owner-only).
- `license.js` is gitignored but required by main.js (must be copied into a worktree to run).
- Versions: the user's main checkout is on `main`; this work is on branch `1.3.0`. (1.2.0 is skipped by request.)

## Research: scoring and licensing
| Instrument | Items / scale | Scoring | Licence / copyright | Decision |
|---|---|---|---|---|
| AQ-50 (Baron-Cohen et al. 2001, JADD 31:5-17) | 50 items, 5 subscales x10 (social skill, attention switching, attention to detail, communication, imagination); 4-point agree/disagree | 1 point per item answered in the autistic direction (agree-keyed or disagree-keyed, strength ignored); total 0-50; 32+ original research cut-off (26+ often used for screening) | Autism Research Centre page: free to download for non-commercial research/clinical use with ARC acknowledged; **must not be adapted or modified without permission**; commercial use via Cambridge Enterprise. Item text is NOT public domain. | Ship scoring key only. No item text, no paraphrase (paraphrase = modification). Users enter answers from their own ARC copy, or import their own items file. |
| RAADS-R (Ritvo et al. 2011, JADD 41:1076-89) | 80 items; 4 options (true now and when young / only now / only when young / never true) = 3/2/1/0, some reverse-scored; subscales: social relatedness 39, circumscribed interests 14, language 7, sensory motor 20 | total 0-240; cut-off 65 | Copyrighted journal article/instrument; no explicit open licence found. I could not retrieve a verified item-by-item reverse key and subscale map. | **No built-in key and no text.** Supported via a user-supplied definition pack (items + reverse flags + subscales). Template file documents the format. |
| RAADS-14 Screen (Eriksson, Andersen, Bejerot 2013, Mol Autism 4:49) | 14 items, same 0-3 options; item 6 reverse-scored | total 0-42; cut-off 14 (sens 97%); first 5 items usable as rapid screen (cut-off 4 of 15) | Published open access in BMC Molecular Autism; BMC articles are normally CC-BY, but I could not read the licence line (fetch blocked). Items 1-3 were not retrievable either. | Ship key (reverse item 6, cut-off 14) only; **no item text** until the user confirms the licence line. Factor map (mentalizing/social anxiety/sensory) not verified, so the built-in chart has one "Total" domain; a pack can add domains. |

Sources: autismresearchcentre.com/arc_tests/ ; PMC3907126 (RAADS-14); Baron-Cohen 2001; Ritvo 2011 (doi 10.1007/s10803-010-1133-5). The AQ key (which items are agree-keyed, subscale membership) is from my knowledge of the published scoring sheet and is **not verified against the ARC sheet**; flagged in tests and README. Verify before release.

## Design decisions
1. New pure module `questionnaires.js` (no electron/fs): registry of definitions + `scoreQuestionnaire(def, answers)` + `validatePack(obj)`. Unit-testable with `node --test`.
2. Definition shape: `{id,name,family:"clinical",citation,licenseNote,itemCount,options:[{label,value}],scoring:{mode:"binary-direction"|"sum",...},domains:[{name,items:[n..],color}],reverse:[n..],agreeKeyed:[n..],cutoff:{value,note}}`. ASDQ stays as its static form (family "asdq"); its metadata is added to the selector but scoring is untouched (low regression risk).
3. Selector in header: ASDQ | AQ-50 | RAADS-14 | imported packs. Clinical form is rendered dynamically into a second container. Items without text show "Item N" so users can key answers from their own paper form (licence-clean default). Alternative considered: bundle paraphrased items. Rejected: AQ forbids modification, RAADS has no clear licence.
4. User-supplied items import: JSON pack `{questionnaire:"aq50", items:["..."]}` overlays text onto a built-in key; a full pack (`id`, `options`, `items`, `reverse`, `domains`, `cutoff`) defines a new instrument (this is how RAADS-R works). Stored owner-only in `~/.config/glowingcat/asdq-chart-packs/`, never fetched from the network. Validation at the trust boundary (size limit, types, ranges, HTML-escaped on render via textContent).
5. Charts: `show-chart`/`show-radar` get an optional `meta` (title, ordered domains + colours, scale labels, cut-off, per-domain display text). Scores sent already normalised to the existing 0-5 axis so the legacy rendering paths stay; absence of `meta` = unchanged ASDQ behaviour. Clinical charts replace the "Neurotypical/Neurodivergent" axis labels with `0` / `max`, and show total score and cut-off note in the title.
6. Files: `.asdq` JSON gains `questionnaire` (default `asdq` when absent, so old files open unchanged). Clinical answers saved as raw option values (0 = unanswered).
7. Privacy: data local; no network calls (CSP meta `default-src 'self'` on app pages; the only outbound action is the user-clicked donation/website link, which opens the system browser); new setting **No-save mode** (disables File>Save/Save As and the unsaved-changes prompt; nothing is written except settings); **export warning** dialog before saving a chart image or `.asdq` file (names/scores are unencrypted; includes "don't show again" stored in settings).
8. Disclaimer: persistent banner at top of the main window ("screening aid, not a diagnosis; consult a qualified clinician"), repeated in chart windows footer, about window, README, UserGuide.
9. Version 1.3.0 in its own commit.

## Task checklist
- [x] Research scoring and licences
- [x] Write PLAN, commit as first commit on branch `1.3.0` (worktree asdq-130)
- [x] `questionnaires.js` (registry, scoring, pack validation) + `test/questionnaires.test.js` (node --test)
- [x] `pack-store.js` (list/import/remove packs, owner-only)
- [x] index.html: selector, banner, dynamic clinical form, save/load `questionnaire`
- [x] chart.html / radar.html: optional `meta`, titles, axis labels, disclaimer footer
- [x] main.js: file dialogs per questionnaire, pack import menu, no-save mode, export warnings
- [x] settings: No-save mode checkbox; hide-export-warning flag
- [x] CSP meta on pages
- [x] README + UserGuide sections (questionnaires, licensing, privacy, disclaimer)
- [x] Version bump 1.3.0 (package.json, package-lock.json, README, UserGuide)
- [x] Run tests (8 pass); scripted Electron smoke run (needed --no-sandbox in this sandbox): switch AQ/RAADS-14/ASDQ, save/load roundtrip, bar+radar windows open with no console errors. NOT exercised: native dialogs (export warning, import picker, no-save notice), Settings window, menus, packaging.
- [x] Copy final PLAN back to main checkout; remove worktree (branch 1.3.0 stays)

## Status at end
All tasks done except untested items listed above. Note: version in README/UserGuide was bumped in the docs commit, package files in the version commit. Close-confirm "Save" path does not show the export warning.

## Verification
`node --test test/` for scoring (AQ key sanity: 50 items, each in exactly one subscale, 10 per subscale, all-autistic-direction = 50, opposite = 0; RAADS-14 reverse item; pack validation rejects bad input). Manual: scripted Electron smoke run that opens each questionnaire and renders chart/radar, with exit; GUI interaction itself not exercised.

## Risks / open items for the user
- AQ key and subscale map need checking against the official ARC scoring sheet.
- RAADS-14 licence line (probably CC-BY) and item text: confirm before bundling text. RAADS-R key unavailable.
- Interpretation thresholds are research cut-offs only; UI says so.
- No signing/notarisation or electron-builder run (needs the user's certificates).

## Restart notes
- Repo: `/Users/rich/Development/Glowing Cat Projects/ASDQ Chart`, branch `1.3.0`, worktree `$KIROCREW_SCRATCH/asdq-130` (= /Users/rich/.kiro/crew/scratch/8c91e018/asdq-130).
- To restart: `git worktree add $KIROCREW_SCRATCH/asdq-130 1.3.0`, copy gitignored `license.js` from the main checkout, `npm install` (or symlink node_modules), `npm start`; tests: `node --test test/`.
