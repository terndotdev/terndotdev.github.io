"""Rebuild assets/fonts/wanted-sans.woff2 with only the characters the pages use.

Usage: python3 scripts/subset-fonts.py <WantedSansVariable.ttf>
Needs: pip install fonttools brotli
"""

import pathlib
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGES = [ROOT / "index.html", ROOT / "en" / "index.html", ROOT / "assets" / "site.js"]

if len(sys.argv) != 2:
    sys.exit(__doc__)

chars = {chr(c) for c in range(0x20, 0x7F)}
for page in PAGES:
    chars |= set(page.read_text(encoding="utf-8"))
chars -= {"\n", "\t", "\r"}

subprocess.run(
    [
        sys.executable, "-m", "fontTools.subset", sys.argv[1],
        "--text=" + "".join(sorted(chars)),
        "--flavor=woff2",
        "--layout-features=kern,liga,calt,ccmp,locl,mark,mkmk,tnum",
        "--output-file=" + str(ROOT / "assets" / "fonts" / "wanted-sans.woff2"),
    ],
    check=True,
)
print(f"{len(chars)} characters")
