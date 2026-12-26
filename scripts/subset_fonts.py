"""Regenerate the portfolio's small WOFF2 faces. Run with fonttools[woff] installed."""

from pathlib import Path

from fontTools import subset

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "studio" / "fonts"
OUTPUT = ROOT / "assets" / "fonts"

# English typography and punctuation. Arabic and Japanese use native script fonts.
LATIN = "U+0020-007E,U+00A0,U+00B7,U+00C9,U+00D7,U+00E9,U+2013-2014,U+2018-201D,U+2026"
FACES = {
    "instrument-serif-400-normal": "--unicodes=" + LATIN,
    "instrument-serif-400-italic": "--text=Faridi",
    "inter-400-normal": "--unicodes=" + LATIN,
    "inter-600-normal": "--unicodes=" + LATIN,
    "ibm-plex-mono-400-normal": "--unicodes=" + LATIN,
}


def build():
    OUTPUT.mkdir(parents=True, exist_ok=True)
    for stem, selection in FACES.items():
        name = stem + ".woff2"
        subset.main([
            str(SOURCE / name), selection, "--flavor=woff2",
            "--no-hinting", "--name-IDs=0,1,2,3,4,5,6,13,14",
            "--output-file=" + str(OUTPUT / name),
        ])


if __name__ == "__main__":
    build()
