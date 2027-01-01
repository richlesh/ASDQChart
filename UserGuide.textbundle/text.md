<div style="float: left;margin-right:10pt;">

![](assets/app_icon_256.png){width=256}

</div>

# ASDQ Chart User Guide

**Version 1.3.0**

ASDQ Chart is a cross-platform app for Linux, macOS, and Windows that lets you fill out the Autism Symptom Dimensions Questionnaire (ASDQ), a 39-question form, and turn the answers into a color-coded bar graph or radar chart. Save each questionnaire to a file, reopen it later, and export the charts as PNG or SVG images.

ASDQ Chart is a charting aid. It is not a diagnostic tool and does not replace an evaluation by a qualified professional. **Medical disclaimer:** every questionnaire here is a screening aid. A score cannot diagnose or rule out autism or any other condition. Please consult a qualified clinician about your results. The same notice appears at the top of the main window and in the chart windows.

---

<div style="clear: left;">

## Table of Contents

- [Getting Started](#getting-started)
- [The Main Window](#the-main-window)
- [Menus](#menus)
- [Features](#features)
  - [Answering the Questionnaire](#answering-the-questionnaire)
  - [The Ten Domains and the 39 Questions](#the-ten-domains-and-the-39-questions)
  - [How Scores Are Calculated](#how-scores-are-calculated)
  - [The Bar Graph](#the-bar-graph)
  - [The Radar Chart](#the-radar-chart)
  - [Saving Charts as Images](#saving-charts-as-images)
  - [Saving and Opening Questionnaires](#saving-and-opening-questionnaires)
  - [Working with Several Questionnaires](#working-with-several-questionnaires)
  - [Settings](#settings)
  - [Other Questionnaires (AQ, RAADS)](#other-questionnaires-aq-raads)
  - [Privacy](#privacy)
- [AI Assistant](#ai-assistant)
- [File Locations](#file-locations)
- [Platform Support](#platform-support)
- [Troubleshooting](#troubleshooting)
- [License Key](#license-key)
- [License](#license)

---

## Getting Started

1. Install ASDQ Chart for your platform (a `.dmg` for macOS, an installer for Windows, or a `.deb` / `.rpm` package for Linux).
2. Start the app. If you have not entered a license key, a small **splash screen** appears first. It asks you to consider donating and closes when you click anywhere on it (other than the link) or after 20 seconds. The main window opens when the splash closes. With a valid license key the splash is skipped and the main window opens immediately.
3. Type a **Name** and choose a **Date** at the top of the window.
4. Work down the form and choose an answer for each question from its pop-up menu.
5. Click **Bar Graph** or **Radar Chart** to see the results.
6. Choose **File > Save** to keep the questionnaire as an `.asdq` file.

![The splash screen](assets/splash_screen.png)

You can also open an existing `.asdq` file by double-clicking it once the app is installed (the installer registers the `.asdq` extension), or with **File > Open**.

---

## The Main Window

The main window is the questionnaire form. It opens at 1000 x 700 pixels and can be resized. The window has a header bar on top and a scrolling form below.

![The main window with an empty questionnaire](assets/main_window.png)

### The Header Bar

| Control | What it does |
|---------|--------------|
| **Questionnaire** | Pop-up to switch between ASDQ, AQ-50 and RAADS-14 (see [Other Questionnaires](#other-questionnaires-aq-raads)). |
| **Import file…** / **Remove import** | Supply your own item text or a custom questionnaire (see [Other Questionnaires](#other-questionnaires-aq-raads)). **Remove import** appears only for an imported questionnaire. |
| **Name** | Text field for the name of the person the questionnaire describes. The name is shown in the chart titles and saved in the file. |
| **Date** | Date picker. Use it for the date the questionnaire was completed. It is saved in the file. |
| **Bar Graph** | Opens the bar graph in a new window (see [The Bar Graph](#the-bar-graph)). |
| **Radar Chart** | Opens the radar chart in a new window (see [The Radar Chart](#the-radar-chart)). |

The two chart buttons are at the right end of the header bar. Neither button changes the questionnaire. You can click them as often as you like, and every click opens a new chart window showing the answers at that moment.

### The Form

The form has two sections, each introduced by a heading and a scoring note:

1. **Social Communication and Interaction** (questions 1 to 17), with the note "Very Often (1), Often (2), Sometimes (3), Rarely (4), Never (5)".
2. **Restricted and Repetitive Behaviors** (questions 18 to 39), with the note "Very Often (5), Often (4), Sometimes (3), Rarely (2), Never (1)".

Inside each section the questions are grouped under a colored heading for their domain. Every question has a number, the question text, and a pop-up menu with these choices:

| Menu entry | Meaning |
|------------|---------|
| **—** (dash) | Not answered ("Unknown"). This is the starting value. Unanswered questions are left out of all scores. |
| **Very Often** | The behavior happens very often. |
| **Often** | The behavior happens often. |
| **Sometimes** | The behavior happens sometimes. |
| **Rarely** | The behavior happens rarely. |
| **Never** | The behavior never happens. |

The numeric value behind each choice depends on the section (see [How Scores Are Calculated](#how-scores-are-calculated)). The pop-up menus themselves always show the same words. The questions are worded as the ASDQ asks them (for example, "Start interactions with others without prompting?"), so read each one as "How often does the person ...?".

The form scrolls vertically. The font size of the form can be changed in [Settings](#settings).

![The questionnaire form partly filled in, with one pop-up menu open](assets/form_filled.png)

---

## Menus

ASDQ Chart uses a native application menu. On macOS the application menu is named **ASDQ Chart** and sits next to the Apple menu. On Windows and Linux the same items appear under the leftmost **ASDQ Chart** menu in the window's menu bar.

### ASDQ Chart Menu

| Item | What it does |
|------|--------------|
| **About ASDQ Chart** | Opens the About window: app icon, version, the Electron version it was built with, a link to Glowing Cat Software, and a link to report issues on GitHub. If a valid license key is saved, it also shows "Thank you for donating to Glowing Cat Software!". Click **OK** to close it. |
| **Settings…** | Opens the Settings window (see [Settings](#settings)). |
| **License Key…** | Opens the License Key dialog (see [License Key](#license-key)). |
| **Hide**, **Hide Others**, **Show All** | macOS only. Standard window-hiding commands. |
| **Quit** | Quits the app. Each window with unsaved changes asks whether to save first. |

![The About window](assets/about_window.png)

### File Menu

| Item | Shortcut (macOS / Windows and Linux) | What it does |
|------|--------------------------------------|--------------|
| **New** | Cmd+N / Ctrl+N | Opens a new, empty questionnaire in a new window. |
| **Open…** | Cmd+O / Ctrl+O | Shows a file chooser limited to **ASDQ Files** (`.asdq`) and opens the chosen file in a new window. |
| **Save** | Cmd+S / Ctrl+S | Saves the questionnaire in the front window. If the window already has a file, that file is overwritten. Otherwise the Save As dialog appears. |
| **Save As…** | Cmd+Shift+S / Ctrl+Shift+S | Asks for a new file name and saves the questionnaire there. |
| **Close** | Cmd+W / Ctrl+W | Closes the front window. If it has unsaved changes you are asked what to do. |

### Edit Menu

The standard Edit menu: Undo, Redo, Cut, Copy, Paste, Delete, Select All, and on macOS the Speech and text-substitution items. These work in the **Name** field and (for copy and select) in other text.

### Window Menu

| Item | What it does |
|------|--------------|
| **Minimize** | Minimizes the front window. |
| **Zoom** | macOS only. Zooms the front window. |
| **Toggle Developer Tools** | Opens or closes the Chromium developer tools for the front window (Cmd+Option+I on macOS, Ctrl+Shift+I on Windows and Linux). Meant for troubleshooting. |
| **Bring All to Front** | macOS only. Brings all ASDQ Chart windows to the front. |

---

## Features

### Answering the Questionnaire

1. Enter the **Name** and **Date**. Both are optional. If you leave the name empty, the chart titles simply omit it.
2. For each question, click its pop-up menu and choose the answer that fits best. You do not have to answer every question. Leave a question at **—** if the answer is unknown.
3. Charts can be created at any time, even with an empty or partly filled form. Domains with no answers are drawn with a value of 0 (an empty bar).

Use the Tab key to move between the Name field, the Date field, and the pop-up menus, and the keyboard arrow keys to change the selected option.

### The Ten Domains and the 39 Questions

The ASDQ groups its 39 questions into ten domains. Each domain has its own color, which is used for its heading on the form and for its bars and wedges in the charts.

**Social Communication and Interaction**

| Domain | Color | Questions |
|--------|-------|-----------|
| Basic Social Communication | Red | 1 to 7 |
| Affiliation | Yellow | 8 to 10 |
| Perspective Taking | Cyan | 11 to 14 |
| Peer Relationships | Violet | 15 to 17 |

**Restricted and Repetitive Behaviors**

| Domain | Color | Questions |
|--------|-------|-----------|
| Repetitive Motor Behaviors | Lime green | 18 to 21 |
| Sensory Interests | Blue | 22 to 24 |
| Insistence on Sameness | Orange | 25 to 28 |
| Sensory Sensitivities | Green | 29 to 31 |
| Restricted Interests | Purple | 32 to 35 |
| Other | Gray | 36 to 39 |

The question texts are:

1. Start interactions with others without prompting?
2. Make expected eye contact? (not too brief, too intense, or looking past people)
3. Use gestures to communicate? (ex. wave, point, nod, shake head)
4. Communicate clearly so that other people know how they feel?
5. Share enjoyment about interests or activities with other people?
6. Respond appropriately when others approach them? (ex. nodding, saying something back)
7. Have a back and forth conversation about another person's interests and activities, not just their own?
8. Prefer to be with family or friends rather than alone?
9. Try to be physically and emotionally-connected to family and friends?
10. Show that relationships are important to them?
11. Offer comfort to others when they are upset or sick?
12. Read social cues? (ex. facial expressions, gestures, body language)
13. Understand that expected behavior varies by social situation? (ex. being quieter in the library than at a party)
14. Seem to understand what others are thinking or feeling?
15. Engage in back and forth play with same-age peers? (with examples for children and for adolescents/adults)
16. Seek out playful interactions, playmates, or friendships?
17. Engage with two or more close friends?
18. Flap or move their hands in an unusual way?
19. Repetitively jump, rock their body, spin in circles, or do other whole-body motions?
20. Repeat sounds, words, or lines from videos?
21. Repetitively play with objects or repeat actions without a purpose?
22. Prefer to engage with specific parts of objects rather than the whole object?
23. Appear fascinated by sensory experiences?
24. Become preoccupied with visual patterns or sounds?
25. Insist on keeping a consistent daily schedule?
26. Have difficulty transitioning from one activity to another?
27. Want to follow strict rules, rituals, or sequences?
28. Have trouble changing their mind and being flexible?
29. Appear overly sensitive to loud noises?
30. Get upset in crowded or busy places?
31. Dislike certain lights, sounds, textures, foods, or smells?
32. Think or talk about the same topic over and over?
33. Seem overly fixated on one interest or activity?
34. Spend too much time on a game or subject that is not interesting to others?
35. Seem too focused on an interest that is highly specific or narrow in scope?
36. Prefer to make lists, memorize facts, or learn about technical subjects?
37. Stand too close or show unexpected body language when interacting with others?
38. Take things too literally?
39. Speak with an unusual volume, tone, rhythm, or rate of speech?

Most questions carry explanatory examples in parentheses on the form; the list above shortens some of them. The form shows the full wording.

### How Scores Are Calculated

Every answer is converted to a number from 1 to 5. The direction of the scale differs between the two sections so that, in both, **a higher number means a more neurodivergent response pattern** and **a lower number means a more neurotypical one**.

| Answer | Questions 1 to 17 (Social Communication and Interaction) | Questions 18 to 39 (Restricted and Repetitive Behaviors) |
|--------|----------------|----------------|
| Very Often | 1 | 5 |
| Often | 2 | 4 |
| Sometimes | 3 | 3 |
| Rarely | 4 | 2 |
| Never | 5 | 1 |
| — (unanswered) | not counted | not counted |

- **Domain score**: the average of the numeric values of the answered questions in the domain. A domain in which no question is answered scores 0.
- **Overall score**: the average of all answered questions across all 39. It is shown in parentheses at the end of each chart title, with one decimal place, for example "ASDQ Results — Sample Person (3.2)". With no answers it is 0.0.
- Scores are shown with one decimal place.

### The Bar Graph

Click **Bar Graph** in the header bar to open a new window (700 x 500 pixels) with one bar per domain, left to right in the order of the table above.

- The title reads "ASDQ Results", followed by a dash and the person's name if one was entered, followed by the overall score in parentheses.
- Each bar uses the domain's color. Its height is the domain score on a scale of 0 to 5, and the score is printed above it with one decimal place. The domain name is written below the bar.
- The vertical axis is labeled at the ends: **Unknown** at the bottom (0), **More Neurotypical** near the bottom (1), and **More Neurodivergent** at the top (5). Faint horizontal grid lines mark each whole number from 0 to 5.
- A **Save…** button at the top right exports the chart (see [Saving Charts as Images](#saving-charts-as-images)).

The chart is a snapshot. If you change answers afterwards, close the chart window and click **Bar Graph** again.

![The bar graph for a sample questionnaire](assets/bar_graph.png)

### The Radar Chart

Click **Radar Chart** to open a new window (650 x 700 pixels) with a circular chart. The chart is a "pie" of wedges around the center. The distance from the center to the edge of a wedge is its score, with five dashed rings marking 1 through 5 (the outer ring is 5).

The window has two toolbar buttons at the top right:

| Button | What it does |
|--------|--------------|
| **More Detail** / **Less Detail** | Switches between the summary view and the detailed view. The label always names the view you will get by clicking. |
| **Save…** | Exports the chart (see [Saving Charts as Images](#saving-charts-as-images)). |

**Summary view (the default).** The circle is divided into ten equal wedges, one per domain, in the order of the domain table. Each wedge is filled in the domain color to a radius that equals the domain score. The full-radius area of each wedge is also shown as a faint tint of the same color, so you can compare each score with the maximum. The domain name is written around the outside of the circle. The title shows the name and the overall score, as in "ASDQ Chart — Sample Person (3.2)".

**Detailed view.** The circle is divided into 39 narrow wedges, one per question, in question order. Each wedge's radius is that single question's value (1 to 5; an unanswered question has no filled wedge), colored by its domain. The question number is printed outside each wedge, and the domain names are printed on arcs beyond the numbers. Use this view to see which specific answers produce a domain's score.

![The radar chart, summary view](assets/radar_summary.png)

![The radar chart, detailed view](assets/radar_detail.png)

### Saving Charts as Images

Both chart windows have a **Save…** button.

1. Click **Save…**. A file chooser opens with two choices of file type: **SVG Image** (`.svg`) and **PNG Image** (`.png`).
2. Enter a file name. If the name ends in `.svg` the chart is written as SVG. Any other name is written as PNG (so type `.png` yourself when you want a PNG, since the app does not add the extension automatically).
3. Click **Save**. The toolbar disappears for a moment while the PNG is captured, then returns. Cancelling the file chooser does nothing.

Differences between the formats:

| Format | Content |
|--------|---------|
| **PNG** | A screenshot of the chart window's content area, so its pixel size follows the window size at the time of saving. The window's dark background is included. |
| **SVG** (bar graph) | A 700 x 500 vector drawing with the title, axis labels, bars, values, and domain labels, on a dark (#1E1E1E) background. |
| **SVG** (radar chart) | A 600 x 630 vector drawing of the wedges and labels, with the title on a dark (#1E1E1E) background. The same drawing is produced for whichever view (summary or detail) is showing. |

SVG files can be opened in a web browser, a vector editor such as Inkscape, or inserted into a word-processing document.

![Chart save dialog - suggested file: assets/chart_save_dialog.png](assets/chart_save_dialog.png)

*Screenshot to take: the Save dialog of a chart window showing the SVG/PNG choices.*

### Saving and Opening Questionnaires

A questionnaire is saved as a plain-text JSON file with the extension `.asdq`. The file contains:

| Field | Content |
|-------|---------|
| `name` | The text of the Name field. |
| `date` | The Date field as `YYYY-MM-DD` (an empty string if no date). |
| `answers` | A list of 39 numbers, in question order: 0 for unanswered, otherwise the numeric value of the choice (see the table in [How Scores Are Calculated](#how-scores-are-calculated)). |

To save, choose **File > Save**. The first time you save a new questionnaire you pick a name and location. The window title then changes to "ASDQ Chart — *file name*". Later **Save** commands overwrite the same file, as long as the questionnaire type and the name are unchanged. If you switch questionnaire or change the name, **Save** works as **Save As…** so that an earlier survey is not overwritten. **Save As…** writes a copy under a new name, and the window then belongs to the new file.

To open, choose **File > Open…**, select an `.asdq` file, and it opens in a new window with the name, date, and answers filled in. Opening a file never changes the window that was in front.

**Unsaved changes.** The app compares the form with how it looked when it was last saved or opened. When you close a window or quit while the form differs, a dialog asks "Do you want to save changes before closing?" with three buttons:

- **Save**: saves (asking for a file name if the window has none) and then closes.
- **Don't Save**: closes without saving.
- **Cancel**: leaves the window open.

An important detail: only the name, date, and answers count as changes. Changing nothing and closing never prompts.

### Working with Several Questionnaires

Each questionnaire lives in its own window. **File > New** and **File > Open…** always open an additional window, so you can compare two people, or two dates for the same person, side by side. Chart windows are separate windows too. You can keep several charts open while you edit the form.

The **Save** and **Save As…** commands apply to the window that is in front when you choose them.

### Settings

Choose **ASDQ Chart > Settings…** to open the Settings window (a small fixed-size window).

| Setting | Choices | What it does |
|---------|---------|--------------|
| **Font Size** | Small (default), Medium, Large | Scales the text of the questionnaire form to 100%, 150%, or 200% of the base size. It affects the form only, not the header bar or chart windows. |
| **No-save mode** | Off (default), On | Questionnaires are never written to disk. Save and Save As are disabled and closing a window never asks to save. |
| **Warn before saving files and images** | On (default), Off | Shows a reminder before saving a `.asdq` file or chart image that the file is unencrypted and may contain a name and answers. |

Click **Save** to apply the choice (the form is updated right away in all open questionnaire windows) or **Cancel** to discard it. Settings are kept between sessions. See [File Locations](#file-locations).

![The Settings window with the Font Size pop-up open](assets/settings_window.png)

---

## AI Assistant

ASDQ Chart has no AI assistant and makes no network requests while you work with a questionnaire. Everything you enter stays on your computer. The only network use is when you click a Glowing Cat Software or GitHub link (in the splash, About, or License Key window), which opens your web browser.

### Other Questionnaires (AQ, RAADS)

Use the **Questionnaire** pop-up in the header bar to switch between ASDQ, **AQ-50** (Autism-Spectrum Quotient, scored 0-50, cut-off 32) and **RAADS-14** (scored 0-42, cut-off 14). The bar graph and radar chart work as for the ASDQ, with scores shown as points out of the maximum. The chart subtitle shows the total and the cut-off. A cut-off is a research convention, not a verdict.

The questions of the AQ-50 and RAADS-14 are included. Each questionnaire shows its copyright and citation in a small note above the form:

- **ASDQ:** Frazier TW, Dimitropoulos A, Abbeduto L, Armstrong-Brine M, Kralovic S, Shih A, Hardan AY, Youngstrom EA, Uljarević M. *The Autism Symptom Dimensions Questionnaire: development and psychometric evaluation of a new, open-source measure of autism symptomatology.* Dev Med Child Neurol 2023.
- **AQ-50:** Copyright © Autism Research Centre, University of Cambridge. Baron-Cohen S, Wheelwright S, Skinner R, Martin J, Clubley E. J Autism Dev Disord 2001;31:5-17. Use of the AQ text is subject to the Autism Research Centre's terms.
- **RAADS-14 Screen:** Eriksson JM, Andersen LM, Bejerot S. Mol Autism 2013;4:49 (open access). Abridged from the RAADS-R: Ritvo RA, et al. J Autism Dev Disord 2011;41:1076-1089.

The 80-item RAADS-R is not included. To add it, or to use your own wording, click **Import file…**. Choose a `.txt` file with one item per line (it applies to the AQ-50 or RAADS-14 currently selected, and must have exactly 50 or 14 lines), or a JSON file with item text or a full questionnaire definition. The JSON format is described in the README. **Remove import** deletes the stored copy.

Saved `.asdq` files for these questionnaires also record which questionnaire they belong to (`questionnaire`), and `answers` holds the number of the chosen option (1 = first option, 0 = unanswered). Older files open as ASDQ.

### Privacy

Everything stays on your computer. The app makes no network requests (the pages block remote content), and the website link opens in your browser only if you click it. Turn on **No-save mode** in Settings if you do not want anything written to disk. Saved files and exported images are not encrypted and can contain a name and answers, so keep them somewhere you trust. A warning appears before saving. Imported questionnaire files are kept in `~/.config/glowingcat/asdq-chart-packs/`.

---

## File Locations

| File | Location | Purpose |
|------|----------|---------|
| Questionnaire files | Anywhere you choose, extension `.asdq` | JSON files holding name, date, and the 39 answers. |
| Settings | `~/.config/glowingcat/asdq-chart-settings.json` (macOS and Linux). On Windows, `.config\glowingcat\asdq-chart-settings.json` in your user folder (`C:\Users\<you>`). | Font size, and your license email and key. The file is readable by its owner only. |
| Older settings file | `~/.asdq-chart-settings.json` | Used by earlier versions. The first time the new version runs it moves this file into `~/.config/glowingcat/` automatically. |
| Imported questionnaire files | `~/.config/glowingcat/asdq-chart-packs/` | Copies of the item/definition files you import. Owner-readable only. |
| Exported charts | Anywhere you choose, extension `.png` or `.svg` | Chart images. |

---

## Platform Support

| Platform | Status |
|----------|--------|
| macOS (Intel x64 and Apple Silicon ARM64) | Full support |
| Windows (x64 and ARM64) | Full support |
| Linux (x64 and ARM64) | Full support |

ASDQ Chart is built with Electron.

### Platform-Specific Notes

**macOS:**
- The application menu bar is in the system menu bar.
- About, Settings, License Key, and Quit are in the **ASDQ Chart** menu.
- Packaged as a signed and notarized `.dmg`.

**Windows and Linux:**
- The same menu items appear under the leftmost **ASDQ Chart** menu in the window's menu bar. The About, Settings, and License Key windows do not show their own menu bar.
- Windows is distributed as an installer (NSIS) that lets you choose the install folder. Linux is distributed as `.deb` and `.rpm` packages for x64 and ARM64.
- Web links are opened with `xdg-open` on Linux.

---

## Troubleshooting

| Problem | What to do |
|---------|-----------|
| A domain bar is empty or the score is 0.0 | No question in that domain has an answer. Answer at least one question in it. Unanswered questions are left out, not counted as zero, so one answer is enough to produce a score. |
| The chart does not match the form after I edited answers | Chart windows are snapshots. Close the chart and click **Bar Graph** or **Radar Chart** again. |
| The saved PNG has no extension or opens as the wrong type | Type the full file name with `.png` or `.svg`. A name that does not end in `.svg` is written as PNG. |
| The saved PNG is a different size each time | PNG export captures the window as shown. Resize the chart window before saving to get a larger or smaller image, or use SVG for a size-independent drawing. |
| A file will not open | `.asdq` files must be JSON with `name`, `date`, and `answers`. A damaged or hand-edited file with invalid JSON cannot be opened. Restore it from a backup. |
| The form text is too small to read | Choose **ASDQ Chart > Settings…** and set **Font Size** to Medium or Large. |
| The splash screen appears every time | No valid license key is saved. See [License Key](#license-key). The splash closes when you click it. |
| My settings disappeared | Settings are stored in `~/.config/glowingcat/asdq-chart-settings.json`. Check that the file exists and that your user account can read it. |
| A window opens behind another | On macOS use **Window > Bring All to Front**. |

### Feature Requests and Bug Reporting

You may report issues and request new features using our [GitHub issue tracker](https://github.com/richlesh/ASDQChart/issues).

---

## License Key

ASDQ Chart is free and open source software (GNU General Public License v3.0). A license key is optional. It supports the continued development of the software, and entering one removes the registration reminder: the splash screen shown when the app starts.

### How to Obtain a License Key

1. Open the purchase page in your web browser. You can reach it from the **License Key** dialog (click the link **Donate at Glowing Cat Software to get a license key.**).
2. Complete the purchase using **the email address you want the key tied to**. The key is generated from that address, so use one you can still find later.
3. Keep the license key you receive and the email address you used. Together they are your license.

The key is **16 characters** (letters and digits), usually written in four groups of four: `XXXX-XXXX-XXXX-XXXX`.

### Entering Your License Key

1. Choose **ASDQ Chart > License Key…** (on macOS the application menu next to the Apple menu; on Windows and Linux the leftmost menu).
2. Type or paste the **email address** you used for the purchase into the first field.
3. Type or paste the **16-character license key** into the second field. You can paste it with or without dashes, in upper or lower case. The dialog adds the dashes and capital letters for you.
4. When the email and key match, the **Save** button becomes active. Click **Save**. The dialog closes. The splash screen no longer appears at startup, and **About** shows "Thank you for donating to Glowing Cat Software!".

![The License Key dialog](assets/LicenseKeyDialog.png)

Use **Cancel** (or the **Esc** key) to close the dialog without saving. **Enter** in either field also saves once the key is valid.

The email address is not case-sensitive and extra spaces before or after it are ignored. Your license key is checked on your own computer, so no internet connection is needed to enter it.

### Where Your License Is Stored

Your email address and license key are saved in the app's settings file, in a folder named `glowingcat` inside the `.config` folder of your home folder:

| System | Location |
|--------|----------|
| macOS and Linux | `~/.config/glowingcat/asdq-chart-settings.json` |
| Windows | `.config\glowingcat\asdq-chart-settings.json` in your user folder (`C:\Users\<you>`) |

The key is remembered between sessions. To move a license to another computer, enter the same email and key there. To remove a license from this computer, delete the license entries from the settings file while the app is closed (or delete the settings file, which also resets your font size).

### License Key Troubleshooting

| Problem | What to do |
|---------|-----------|
| **Save** stays gray | The email and key do not match. Check that the email is exactly the address used for the purchase (watch for typos and for a different address than the one you expected), and that the key has 16 characters. |
| The key field is outlined in red | The key does not yet have 16 letters and digits. The dialog accepts at most 16, so extra characters are dropped; copy the key again without surrounding text. |
| Pasted key looks different | That is normal: the dialog removes characters that are not letters or digits, makes letters uppercase, and adds a dash after every fourth character. |
| The splash still appears after saving | Close and reopen the app, then open **About** to confirm it says "Thank you for donating". Re-enter the email and key if it does not. |
| The license is gone after reinstalling or on a new computer | Settings live in your home folder, not in the app. Enter the same email and key again. |
| You cannot find your key | Search your mailbox for the purchase receipt. If it is not there, contact Glowing Cat Software at [glowingcatsoftware.com](https://glowingcatsoftware.com) or through the GitHub issue tracker. |

### Why Support Open Source?

ASDQ Chart is released under the GNU General Public License v3.0, which means it is free to use, study, modify, and share. Open source software like this is often maintained by small teams or individuals who rely on community support to keep improving it.

Purchasing a license key, even though the software is free, directly funds:

- **Ongoing development**: new features, platform support, and other enhancements
- **Bug fixes and maintenance**: keeping the app stable across macOS, Windows, and Linux
- **Long-term sustainability**: ensuring the project remains actively maintained

If ASDQ Chart is useful to you, considering a license purchase is a meaningful way to help sustain the open source ecosystem.

---

## License

ASDQ Chart is © 2026 Richard Lesh / Glowing Cat Software, released under the GNU General Public License v3.0.

---

## Sample Data Used for Screenshots

To make the screenshots consistent, create a sample questionnaire named **Sample Person** dated today and fill it in as follows. Save it as `Sample Person.asdq`. These are invented answers, not real data.

| Questions | Answer |
|-----------|--------|
| 1 to 7 (Basic Social Communication) | Often, Sometimes, Often, Sometimes, Often, Often, Sometimes |
| 8 to 10 (Affiliation) | Very Often, Very Often, Often |
| 11 to 14 (Perspective Taking) | Sometimes, Rarely, Sometimes, Rarely |
| 15 to 17 (Peer Relationships) | Sometimes, Often, Rarely |
| 18 to 21 (Repetitive Motor Behaviors) | Sometimes, Rarely, Never, Sometimes |
| 22 to 24 (Sensory Interests) | Rarely, Sometimes, Often |
| 25 to 28 (Insistence on Sameness) | Often, Often, Sometimes, Sometimes |
| 29 to 31 (Sensory Sensitivities) | Very Often, Often, Often |
| 32 to 35 (Restricted Interests) | Sometimes, Sometimes, Rarely, Rarely |
| 36 to 39 (Other) | Often, Sometimes, Sometimes, Rarely |
