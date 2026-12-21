"""Assemble the four public, key-free browser editions from sibling Git checkouts.
Run npm ci first in each React project. No databases or server files are copied.
"""

from pathlib import Path
from shutil import copyfile, copytree
from subprocess import run
import re

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "studio"
SOURCE = ROOT.parent
APPS = [
    ("halim", "Halim Nexus AI", "halim-nexus-ai", "web"),
    ("study", "StudySync Engine", "study-sync-engine", "src/web"),
    ("forge", "Decision Forge", "Decision-Forger", None),
    ("campaign", "Visual Campaign Generator", "visual-campaign-generator", None),
]
FOOTER = '<a href="index.html">All four studios →</a>'


def build(slug, title, repo, web):
    folder = SOURCE / repo
    copyfile(folder / "docs/preview.jpg", OUT / (slug + ".jpg"))
    if web:
        source = folder / web
        if slug == "halim":
            # This module runs in its own Worker. Keep it out of the page bundle.
            copyfile(source / "brain.js", OUT / "brain.js")
        html = (source / "index.html").read_text(encoding="utf8")
        scripts = re.findall(r'<script src="([a-z]+.js)"></script>', html)
        html = re.sub(r'<script src="[a-z]+.js"></script>', "", html)
        html = re.sub(r"(?m)^[ \t]+$", "", html)
        html = html.replace("style.css", slug + ".css").replace(
            "</footer>", FOOTER + "</footer>"
        )
        html = html.replace("</body>", f'<script src="{slug}.js"></script></body>')
        css = (source / "style.css").read_text(encoding="utf8")
        js = ";\n".join((source / name).read_text(encoding="utf8") for name in scripts)
        (OUT / (slug + ".js")).write_text(js, encoding="utf8")
    else:
        css = (
            (folder / "src/studio.css")
            .read_text(encoding="utf8")
            .replace("url(/fonts/", "url(fonts/")
        )
        html = f'''<!doctype html>
<html lang="en" data-portable>
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title} · Volume II</title><link rel="icon" href="data:,"><link rel="stylesheet" href="{slug}.css"></head>
<body><div id="root"></div><div class="back">{FOOTER}</div><script src="{slug}.js"></script></body></html>'''
        css += "\n.back{text-align:center;padding:0 0 24px;font-size:14px}\n"
        source = """import {createRoot} from 'react-dom/client';
        import Studio from './src/Studio';
        createRoot(document.getElementById('root')).render(<Studio/>);"""
        run(
            [
                "node_modules/.bin/esbuild",
                "--bundle",
                "--minify",
                "--jsx=automatic",
                "--loader=tsx",
                "--legal-comments=eof",
                '--define:process.env.NODE_ENV="production"',
                "--outfile=" + str(OUT / (slug + ".js")),
            ],
            input=source,
            text=True,
            cwd=folder,
            check=True,
        )
    (OUT / (slug + ".css")).write_text(css, encoding="utf8")
    (OUT / (slug + ".html")).write_text(html, encoding="utf8")


if __name__ == "__main__":
    OUT.mkdir(exist_ok=True)
    copytree(SOURCE / "halim-nexus-ai/web/fonts", OUT / "fonts", dirs_exist_ok=True)
    for spec in APPS:
        build(*spec)
    copyfile(SOURCE / "halim-nexus-ai/LICENSE", OUT / "LICENSE.txt")
    copyfile(
        SOURCE / "Decision-Forger/node_modules/react/LICENSE", OUT / "REACT-LICENSE.txt"
    )
