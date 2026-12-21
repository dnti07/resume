# Four working studios

[Open the browser collection](https://dnti07.github.io/resume/studio/). Each demo runs locally in the browser. There is no login, remote database, AI API or file-moving service in this directory.

| Edition | Source snapshot | Browser scope |
| --- | --- | --- |
| Halim Nexus AI | [79b70aa](https://github.com/dnti07/halim-nexus-ai/tree/79b70aa55a36d3b7dbb135380ec50b70d1a942c4) | Fictional sample class, practice, attendance, print report. Reload clears the sample. |
| StudySync Engine | [d6bd6cb](https://github.com/dnti07/study-sync-engine/tree/d6bd6cb070f08040dba7aabd7712e5e91ae5b944) | Timer, browser-local journal, filing suggestions by filename and CSV. No file contents are uploaded. |
| Decision Forge | [3b8fb0e](https://github.com/dnti07/Decision-Forger/tree/3b8fb0ecc919fb8b6ea119461dab291ba9d2df2c) | Weighted comparison, sensitivity review and text export. |
| Visual Campaign Generator | [84992c9](https://github.com/dnti07/visual-campaign-generator/tree/84992c939cacce50cb32367ec05c7b21287df4da) | Original canvas compositions, photo import and PNG or JPEG export. |

## Rebuild

Place these four Git checkouts alongside the portfolio using their original repository names. From each React project run `npm ci` with Node 24. From the portfolio root on Linux run `python scripts/build_studios.py`. The script copies only browser assets and bundles the two local React workspaces. The collection homepage and its stylesheet are maintained separately.

Check the app pages at mobile and desktop widths. Complete a sample quiz, export a filing plan, change a weight and export a campaign in both formats. From the portfolio root run `python scripts/check_internal_links.py` and `python scripts/check_public_privacy.py`.

Software is distributed under the [MIT license](LICENSE.txt). See [React's license](REACT-LICENSE.txt) and the [font licenses](fonts).
