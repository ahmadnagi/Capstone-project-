import sys, json
from PIL import Image, ImageDraw, ImageFilter, ImageChops
d = sys.argv[1]; LOW = json.load(open(sys.argv[2])); K = 1908/1125
for n, low in LOW.items():
    im = Image.open(f"{d}/{n}_up.jpg").convert("RGB"); m = Image.open(f"{d}/{n}_up_mask_u2net_human_seg.png").convert("L")
    W, H = im.size
    poly = [(60,0),(1065,0),(1065,low[-1][1]-40)] + list(reversed(low)) + [(60,low[0][1]-40)]
    pm = Image.new("L", (W, H), 0); ImageDraw.Draw(pm).polygon([(x*K, y*K) for x, y in poly], fill=255)
    a = ImageChops.multiply(m, pm.filter(ImageFilter.GaussianBlur(7)))
    cut = im.copy(); cut.putalpha(a)
    bb = a.point(lambda v: 255 if v > 40 else 0).getbbox(); cut = cut.crop(bb)
    s = 520 / cut.height; cut = cut.resize((round(cut.width*s), 520), Image.LANCZOS)
    pad = 24; big = Image.new("RGBA", (cut.width+2*pad, cut.height+2*pad), (0,0,0,0)); big.paste(cut, (pad, pad), cut)
    al = big.getchannel("A").point(lambda v: 255 if v > 90 else 0)
    ring = al.filter(ImageFilter.MaxFilter(17)).filter(ImageFilter.GaussianBlur(1.5))
    sticker = Image.new("RGBA", big.size, (255,255,255,0)); sticker.putalpha(ring)
    shadow = Image.new("RGBA", big.size, (0,0,0,0)); shadow.putalpha(ring.filter(ImageFilter.GaussianBlur(6)).point(lambda v: int(v*.45)))
    out = Image.new("RGBA", big.size, (0,0,0,0)); out.alpha_composite(shadow, (3, 5)); out.alpha_composite(sticker); out.alpha_composite(big)
    out.save(f"{d}/face_{n}.png"); print(n, out.size)
