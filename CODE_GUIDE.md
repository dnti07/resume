# Portfolio · How one project record reaches the résumé

Start at [Inside the code](https://dnti07.github.io/resume/#code-guides). Open Halim, then change the language. The question and answer change, the example stays in Python and the project status still points to the same source. Three pieces of the site make that possible.

## Where to start reading

| File | Job |
| --- | --- |
| [index.html](index.html) | Semantic sections, project cards, evidence links and the eleven native HTML disclosure controls. Search for `id="code-guides"`. |
| [data/portfolio-state.json](data/portfolio-state.json) | Current project and academic states, supporting URLs, history and transition rules. This file is independent of the public curriculum catalogue. |
| [script.js · getState](script.js#L116) | Read a dotted field path. [renderPortfolioState](script.js#L196) uses these values to populate the page. |
| [script.js · applyLang](script.js#L64) | Switch language, update page direction and reapply translated text. English comes from the HTML. [Arabic](translations/ar.json) and [Japanese](translations/ja.json) supply matching keys. |
| [folio.js](folio.js) and [folio.css](folio.css) | Pair each project image with its case study. Handle zoom, touch gestures, focus, motion preferences, the portrait and the responsive masthead. |
| [edition.js](edition.js) | Handle badges, filter the code guides and reveal a specific item when the address ends with a guide ID. |
| [styles.css](styles.css) and [edition.css](edition.css) | Shared theme colours, layout, print rules, responsive typography, code samples and reduced motion. |
| [iitm-learning.js](iitm-learning.js) | Render the separate [curriculum snapshot](data/iitm-curriculum.json) when it is needed. A curriculum item is separate from the owner’s progress. |
| [scripts/build_studios.py](scripts/build_studios.py#L22) | Assemble four browser demonstrations from neighbouring repositories. Native Halim and StudySync are separate Python downloads. |
| [sw.js](sw.js) | Keep the website shell available in the browser cache. Refresh the cache version when changing shared shell assets. |

## Follow the status from JSON to the screen

```js
path.split(".").reduce((value,key)=>value?.[key],root)
```

For `projects.halim.status`, the three keys are `projects`, `halim` and `status`. The traversal starts at the whole JSON object and descends one key per step. Optional chaining stops a missing property from crashing the traversal. A missing field still needs correction. [The state checker](scripts/check_portfolio_state.mjs) validates the shape and expected status values.

```mermaid
flowchart TD
  A[HTML project labels] --> D[Render interface]
  B[Portfolio state] --> D
  C[Chosen translation] --> D
  D --> E[Project cards and timeline]
  D --> F[Filterable guide index]
  F --> G[Source line on GitHub]
  F --> H[Full project walkthrough]
  I[Separate two-page PDF] --> F
  I --> H
```

## How a code example opens

The [guide index](index.html#L562) uses a `summary` for each question and a `details` element for its answer. These open with a keyboard even before filtering is available. Each source link targets the file with a line number. The second link opens the repository’s `CODE_GUIDE.md`. Filtering hides unrelated entries and keeps a matching item open. A link such as [guide 5](https://dnti07.github.io/resume/#guide-5) clears the filter and opens Decision Forge.

The [two-page PDF](Mohammad-Hammad-Faridi-Resume.pdf) is a separate publication. Its links and QR code point back to the online guides. Editing a JSON field does not regenerate the PDF. Keep the [prior PDF](Mohammad-Hammad-Faridi-Resume-Previous.pdf) when publishing a replacement. The [profile README](https://github.com/dnti07/dnti07) also links to the index.

## How the project viewer works

Each `.exhibit` contains two links. The first points to a local screenshot. The second points to the project article. With JavaScript disabled, both links still work. When the browser supports modal dialogs, [folio.js](folio.js) intercepts an ordinary click on the image. It loads the full screenshot into the viewer and reads the case study destination from the second link. Changing slides also updates the destination and resets zoom. In Arabic the arrow keys and swipe direction follow the reading order.

The portrait uses one photograph. The engraved dial and foreground arc are separate decorative SVGs. Pointer movement changes only the position of those two layers and the background lines. The browser batches changes into a single frame. Motion stops with the pointer, and the reduced motion preference disables the decorative effects.

## Check an edit locally

Run these commands in the repository root with Python 3 and Node.js installed.

```sh
python scripts/check_internal_links.py
python scripts/check_public_privacy.py
node scripts/check_portfolio_state.mjs
node scripts/check_iitm_curriculum.mjs
python -m http.server 8080 --bind 127.0.0.1
```

Open [the local index](http://127.0.0.1:8080/#code-guides). Filter to Python, open search with Ctrl+K, search for Decision Forge and select its code entry. The website should reveal the selected guide even though its category was hidden. Repeat on a narrow screen and in right-to-left mode.

For the full browser checks follow [the visual QA workflow](.github/workflows/visual-qa.yml). [visual_qa.mjs](scripts/visual_qa.mjs) checks guide counts, filters and links. [check_localization.mjs](scripts/check_localization.mjs) checks translations. When adding another guide, preserve existing fragment IDs, update both translation files and adjust the expected category counts. Verify the source expression against the implementation before publishing.
