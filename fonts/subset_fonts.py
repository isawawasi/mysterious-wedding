"""Re-subset the embedded fonts after adding new Chinese text.
Needs: pip install fonttools brotli, and the full source fonts (github.com/google/fonts) in SRC.
Run: python3 fonts/subset_fonts.py /path/to/fontsrc"""
import sys, os
from fontTools import subset
from fontTools.ttLib import TTFont
G = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = sys.argv[1]
files = ["game.js", "data.js", "index.html", "rules/rules.html", "rules/rules_zh.html"]
txt = "".join(open(os.path.join(G, f), encoding="utf8").read() for f in files)
cjk = "".join(sorted(set(c for c in txt if ord(c) > 0x2000)))
latin = "".join(chr(i) for i in range(0x20, 0x17F)) + "‘’“”–—…·•×→←↔⇄★☆№€"
def sub(src, dst, text):
    f = TTFont(os.path.join(SRC, src))
    o = subset.Options(); o.flavor = "woff2"; o.layout_features = ["*"]; o.name_IDs = ["*"]; o.notdef_outline = True
    s = subset.Subsetter(o); s.populate(text=text); s.subset(f)
    f.flavor = "woff2"; f.save(os.path.join(G, "fonts", dst)); print(dst, os.path.getsize(os.path.join(G, "fonts", dst)) // 1024, "KB")
print(len(cjk), "CJK chars")
sub("IMFell.ttf", "IMFellEnglish.woff2", latin)
sub("IMFell-It.ttf", "IMFellEnglish-Italic.woff2", latin)
sub("EBG.ttf", "EBGaramond.woff2", latin + "①②③")
sub("EBG-It.ttf", "EBGaramond-Italic.woff2", latin)
sub("XiaoWei.ttf", "ZCOOLXiaoWei.woff2", cjk + latin)
sub("NotoSerifSC.ttf", "NotoSerifSC.woff2", cjk + latin)
