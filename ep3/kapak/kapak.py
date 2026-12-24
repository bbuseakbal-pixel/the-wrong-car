#!/usr/bin/env python3
"""Bölüm 3 YouTube kapağı (1920x1080) -> video/kapak-bolum-03.jpg"""
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
D = '/home/user/the-wrong-car'
F = '/mnt/skills/examples/canvas-design/canvas-fonts/'
W, H = 1920, 1080
bg = Image.open(f'{D}/ep3/shots/s4e.png').convert('RGB').resize((W, H), Image.LANCZOS)
# hafif koyu vinyet
vig = Image.new('L', (W, H), 0); dv = ImageDraw.Draw(vig)
for i in range(60):
    dv.rectangle([i * 8, i * 5, W - i * 8, H - i * 5], fill=int(150 - i * 2.5))
bg = Image.composite(Image.new('RGB', (W, H), (20, 10, 30)), bg, vig.filter(ImageFilter.GaussianBlur(80)).point(lambda v: int(v * 0.55)))
im = bg.convert('RGBA'); d = ImageDraw.Draw(im)

def text_shadow(xy, s, font, fill, sh=10):
    x, y = xy
    layer = Image.new('RGBA', im.size, (0, 0, 0, 0)); dl = ImageDraw.Draw(layer)
    dl.text((x + sh, y + sh), s, font=font, fill=(30, 15, 40, 200))
    im.alpha_composite(layer.filter(ImageFilter.GaussianBlur(4)))
    d.text((x, y), s, font=font, fill=fill, stroke_width=6, stroke_fill=(40, 20, 50))

ft = ImageFont.truetype(F + 'Outfit-Bold.ttf', 190)
text_shadow((50, 20), 'UNUTULMUŞ', ft, (255, 248, 235))
text_shadow((50, 200), 'YERLER', ft, (255, 200, 80))

# polaroid: gizli fotoğrafçı
pw, ph = 460, 520
pol = Image.new('RGBA', (pw, ph), (255, 250, 240, 255))
photo = Image.open(f'{D}/ep3/shots/s8d.png').convert('RGB')
pwid = photo.width; crop = photo.crop((int(pwid * 0.42), 0, int(pwid * 0.42) + int(photo.height * 1.0), photo.height)).resize((400, 360), Image.LANCZOS)
pol.paste(crop, (30, 30))
dp = ImageDraw.Draw(pol)
fh = ImageFont.truetype(F + 'NothingYouCouldDo-Regular.ttf', 44)
cap = 'Manzara güzel mi?'
dp.text(((pw - dp.textlength(cap, font=fh)) / 2, 415), cap, font=fh, fill=(225, 50, 80))
shadow = Image.new('RGBA', (pw + 60, ph + 60), (0, 0, 0, 0))
ImageDraw.Draw(shadow).rectangle([30, 36, pw + 30, ph + 36], fill=(0, 0, 0, 140))
shadow = shadow.filter(ImageFilter.GaussianBlur(12))
shadow.alpha_composite(pol, (30, 30))
rot = shadow.rotate(-7, expand=True, resample=Image.BICUBIC)
im.alpha_composite(rot, (W - rot.width - 30, 10))

# Bölüm 3 etiketi
fb = ImageFont.truetype(F + 'Outfit-Bold.ttf', 70)
lbl = 'Bölüm 3'; tw = d.textlength(lbl, font=fb)
d.rounded_rectangle([40, H - 140, 40 + tw + 70, H - 40], 50, fill=(255, 200, 80), outline=(40, 20, 50), width=5)
d.text((75, H - 133), lbl, font=fb, fill=(40, 20, 50))

im.convert('RGB').save(f'{D}/video/kapak-bolum-03.jpg', quality=92)
print('ok')
