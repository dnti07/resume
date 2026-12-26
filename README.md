# Mohammad Hammad Faridi — Portfolio

**[How the code works](CODE_GUIDE.md)** · Trace a project record through the multilingual HTML, project guides and PDF.

An academic and engineering portfolio in English, Arabic and Japanese. The homepage pairs four software demonstrations with the project records, source code and evidence behind them.

## Public site
https://dnti07.github.io/resume/

## Explore the portfolio

Select **Explore work** to open the [project collection](https://dnti07.github.io/resume/#selected-work). Choose an image to inspect the interface and use **View details** for its case study. The viewer supports swipes, arrow keys, zoom and Escape. Use **Ctrl K** or **⌘ K** to search any section.

The portrait, four screenshots and typefaces are served locally. The motion follows the device’s reduced motion preference. The light and dark theme switch remembers the reader’s choice when browser storage is available.

## Architecture
- `index.html` — semantic content, reviewer summary and evidence-linked portfolio
- `styles.css` and `edition.css` — record layouts, evidence, code guides, badges, RTL support and print styles
- `folio.css` and `folio.js` — typography, portrait movement, navigation and project viewer
- `assets/work/` — snapshots of ATLAS, Errata Health, Halim Campus V4 and StudySync V3
- `studio/fonts/` — original local fonts and licences
- `assets/fonts/` — compact WOFF2 subsets for the portfolio. Rebuild with `python scripts/subset_fonts.py` using FontTools with WOFF support after changing the Latin character set or the italic surname.
- `script.js` — centralized-state rendering, EN/AR/JA interface, theme, local search and accessibility interactions
- `data/portfolio-state.json` — single source of truth for current academic, project, research and capability states
- `data/iitm-curriculum.json` — official-source IIT Madras curriculum snapshot, kept separate from personal course progress
- `iitm-learning.js` — lazy curriculum/learning-architecture renderer
- `scripts/visual_qa.mjs` + integrity scripts — responsive, accessibility, state, link and privacy quality gates
- `404.html` — custom project-pages-safe error page
- `manifest.webmanifest` + `sw.js` — lightweight installability / offline shell
- `assets/icons/icon.svg` — site icon

## Integrity rules
The site distinguishes public issuer records, project repositories, supplied documents and self-reported claims. It does not describe the JMIR manuscript as a journal publication. Recommendation letters, report cards, marksheets and private correspondence are source-only and are not published.

## GitHub Pages
Repository settings should publish the `main` branch from the repository root. Relative paths are used so the site works at `/resume/` and on a future custom domain.

## QR
Printed QR codes point to [the résumé entry page](https://dnti07.github.io/resume/?ref=resume).

The resume file itself can change without changing the printed QR destination.

## Running locally

From the repository root, run `python -m http.server 8080` and open [localhost](http://localhost:8080/). Static hosting requires no build. For repeatable checks and the source walkthrough see [CODE_GUIDE.md](CODE_GUIDE.md).

## Earlier versions

- [Portfolio 1.0](https://dnti07.github.io/resume/v1/)
- [The last version before the gallery redesign](https://github.com/dnti07/resume/tree/v2-code-guides)
