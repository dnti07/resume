# Four working studios

[Open the browser collection](https://dnti07.github.io/resume/studio/). Each demo runs locally in the browser. Halim’s optional Qwen model runs in a worker after a separate download. These builds include no private register, cloud API credentials or file-moving service.

| Edition | Source snapshot | Browser scope |
| --- | --- | --- |
| Halim Nexus AI · V3 | [1f759de](https://github.com/dnti07/halim-nexus-ai/tree/1f759de530b1574428b8144bb7dd1ec7912a134a) | [Ask Halim](halim.html#tutor), try ungraded drills, assign practice and review reports. The sample resets on reload. Personal desks use browser storage. [V2](https://github.com/dnti07/halim-nexus-ai/tree/v2-original) |
| StudySync Engine | [d6bd6cb](https://github.com/dnti07/study-sync-engine/tree/d6bd6cb070f08040dba7aabd7712e5e91ae5b944) | Timer, browser-local journal, filing suggestions by filename and CSV. No file contents are uploaded. |
| Decision Forge | [3b8fb0e](https://github.com/dnti07/Decision-Forger/tree/3b8fb0ecc919fb8b6ea119461dab291ba9d2df2c) | Weighted comparison, sensitivity review and text export. |
| Visual Campaign Generator | [84992c9](https://github.com/dnti07/visual-campaign-generator/tree/84992c939cacce50cb32367ec05c7b21287df4da) | Original canvas compositions, photo import and PNG or JPEG export. |

## Rebuild

Place these four Git checkouts alongside the portfolio using their original repository names. From each React project run `npm ci` with Node 24. From the portfolio root on Linux run `python scripts/build_studios.py`. The script copies only browser assets and bundles the two local React workspaces. The collection homepage and its stylesheet are maintained separately.

For Halim alone, run `python -c "from scripts.build_studios import build; build('halim', 'Halim Nexus AI', 'halim-nexus-ai', 'web')"` in the portfolio root. Keep the generated `brain.js` next to the app page. Only the device model needs the worker and external model weights.

Check the app pages at mobile and desktop widths. Complete a sample quiz, export a filing plan, change a weight and export a campaign in both formats. From the portfolio root run `python scripts/check_internal_links.py` and `python scripts/check_public_privacy.py`.

Software is distributed under the [MIT license](LICENSE.txt). See [React's license](REACT-LICENSE.txt) and the [font licenses](fonts).
