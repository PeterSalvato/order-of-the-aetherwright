"""Builds assets/art/ from the sigil and Peter's True Grit "Nasty Copy" scans.
The scans are licensed: only this finished art is committed, never the source files.
    uv run --with pillow --with numpy python tools/tract-art.py
"""
import os, numpy as np
from PIL import Image, ImageFilter
Image.MAX_IMAGE_PIXELS = None
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = ROOT + "/assets/art/"
SCAN = "/media/peter/8tb-primary/storage/design/tools/TGTS/TGTS-Nasty-Copy-V2.1/TGTS-Nasty-Copy-V2.1/04 Bitmap Textures/TrueGrit - Photocopy013.tif"

def save(on, name, rgb):
    """One bit: a color where `on`, clear elsewhere."""
    im = Image.fromarray(on.astype(np.uint8), "P"); im.putpalette([255, 255, 255, *rgb] + [0]*762)
    im.save(OUT + name, transparency=0, bits=1, optimize=True)

def noise(seed, small, size):
    a = (np.random.default_rng(seed).random(small)*255).astype(np.uint8)
    return np.asarray(Image.fromarray(a).resize(size, Image.BICUBIC), float) / 255

# the sigil: near two values, with only the wear it was drawn with
src = Image.open(ROOT + "/assets/sigils/sigil.full.cropped.png").convert("RGBA")
flat = Image.new("RGBA", src.size, "white"); flat.alpha_composite(src)
g = flat.convert("L").resize((src.width*2, src.height*2), Image.LANCZOS).filter(ImageFilter.GaussianBlur(1.2))
g = g.point(lambda v: max(0, min(255, int((v - 128)*6 + 128)))).resize((1320, round(1320*src.height/src.width)), Image.LANCZOS)
g.quantize(8).save(OUT + "lockup.png", optimize=True)
g.crop((0, 0, g.width, round(g.height*.705))).quantize(8).save(OUT + "sigil.png", optimize=True)

# toner that didn't take: white specks, heavier in patches
m = Image.open(SCAN); W, H = m.size
m = m.crop((int(.1*W), int(.12*H), int(.75*W), int(.6*H))).convert("L").resize((1400, 1400), Image.BOX)
t = 1 - np.asarray(m, float)/255
worn = (t < np.percentile(t, 9)) | ((t < np.percentile(t, 34)) & (noise(9, (9, 9), (1400, 1400)) > .66))
save(worn, "worn.png", (255, 255, 255))

# a rule in the same toner
n = noise(3, (2, 125), (2000, 2)); y = np.arange(6)[:, None]
save((y >= (n[0] > .72)) & (y < 6 - (n[1] > .72)) & ~worn[700:706, :1000].repeat(2, 1), "rule.png", (11, 11, 11))
for f in sorted(os.listdir(OUT)): print(f, Image.open(OUT + f).size, os.path.getsize(OUT + f)//1024, "KB")
