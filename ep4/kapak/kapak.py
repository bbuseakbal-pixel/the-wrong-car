#!/usr/bin/env python3
"""Bölüm 4 (final) YouTube kapağı, gizemli sürüm (1920x1080) -> video/kapak-bolum-04.jpg"""
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
D = '/home/user/the-wrong-car'
F = '/mnt/skills/examples/canvas-design/canvas-fonts/'
W, H = 1920, 1080
src = Image.open(f'{D}/ep4/shots/s4f.png').convert('RGB')
z = 1.08; sw, sh = int(W * z), int(H * z)
bg = src.resize((sw, sh), Image.LANCZOS).crop((int(sw - W) // 2 + 40, int((sh - H) * 0.5), int(sw - W) // 2 + 40 + W, int((sh - H) * 0.5) + H))
vig = Image.new('L', (W, H), 0); dv = ImageDraw.Draw(vig)
for i in range(60):
    dv.rectangle([i * 8, i * 5, W - i * 8, H - i * 5], fill=int(150 - i * 2.5))
bg = Image.composite(Image.new('RGB', (W, H), (15, 8, 25)), bg, vig.filter(ImageFilter.GaussianBlur(80)).point(lambda v: int(v * 0.6)))
bg = ImageEnhance.Brightness(bg).enhance(0.6)
bg = ImageEnhance.Color(bg).enhance(0.7)
bg = Image.blend(bg, Image.new('RGB', (W, H), (25, 25, 65)), 0.3)
# yüzü kapüşonun gölgesinde sakla
sh_ = Image.new('L', (W, H), 0); ImageDraw.Draw(sh_).ellipse([1020, 300, 1300, 600], fill=215)
bg = Image.composite(Image.new('RGB', (W, H), (8, 5, 14)), bg, sh_.filter(ImageFilter.GaussianBlur(45)))
im = bg.convert('RGBA'); d = ImageDraw.Draw(im)
# vizör köşeleri + odak artısı
vc = (255, 255, 255, 170); L_ = 70; m = 28
for (x, y, sx, sy) in [(m, m, 1, 1), (W - m, m, -1, 1), (m, H - m, 1, -1), (W - m, H - m, -1, -1)]:
    d.line([(x, y), (x + sx * L_, y)], fill=vc, width=6); d.line([(x, y), (x, y + sy * L_)], fill=vc, width=6)

def text_shadow(xy, s, font, fill, sh=10, stroke=6):
    x, y = xy
    layer = Image.new('RGBA', im.size, (0, 0, 0, 0)); dl = ImageDraw.Draw(layer)
    dl.text((x + sh, y + sh), s, font=font, fill=(20, 10, 30, 210))
    im.alpha_composite(layer.filter(ImageFilter.GaussianBlur(4)))
    d.text((x, y), s, font=font, fill=fill, stroke_width=stroke, stroke_fill=(35, 15, 45))

ft = ImageFont.truetype(F + 'Outfit-Bold.ttf', 96)
text_shadow((70, 50), 'SON', ft, (255, 248, 235), sh=6)
text_shadow((70 + d.textlength('SON ', font=ft) + 12, 50), 'KARE', ft, (255, 200, 80), sh=6)
fr = ImageFont.truetype(F + 'Outfit-Bold.ttf', 46)
d.ellipse([78, 182, 110, 214], fill=(235, 40, 50)); d.text((124, 172), 'REC', font=fr, fill=(255, 255, 255, 220))
# kanca
fk = ImageFont.truetype(F + 'Outfit-Bold.ttf', 150)
x_r = W - 70
for txt, y, col in [('FOTOĞRAFÇI', 655, (255, 248, 235)), ('KİM?', 815, (240, 45, 60))]:
    tw = d.textlength(txt, font=fk); text_shadow((x_r - tw, y), txt, fk, col)
# polaroid: düşen kolye
pw, ph = 440, 500
pol = Image.new('RGBA', (pw, ph), (255, 250, 240, 255))
p = Image.open(f'{D}/ep4/shots/s4j.png').convert('RGB')
cw = int(p.height * 1.1); cx = (p.width - cw) // 2
pol.paste(p.crop((cx, 0, cx + cw, p.height)).resize((380, 345), Image.LANCZOS), (30, 30))
dp = ImageDraw.Draw(pol)
fh = ImageFont.truetype(F + 'NothingYouCouldDo-Regular.ttf', 42)
cap = 'Tahmin edilebilir...'
dp.text(((pw - dp.textlength(cap, font=fh)) / 2, 400), cap, font=fh, fill=(225, 50, 80))
shadow = Image.new('RGBA', (pw + 60, ph + 60), (0, 0, 0, 0))
ImageDraw.Draw(shadow).rectangle([30, 36, pw + 30, ph + 36], fill=(0, 0, 0, 150))
shadow = shadow.filter(ImageFilter.GaussianBlur(12)); shadow.alpha_composite(pol, (30, 30))
rot = shadow.rotate(-7, expand=True, resample=Image.BICUBIC)
im.alpha_composite(rot, (W - rot.width - 30, 10))
# FİNAL etiketi
fb = ImageFont.truetype(F + 'Outfit-Bold.ttf', 70)
lbl = 'FİNAL'; tw = d.textlength(lbl, font=fb)
d.rounded_rectangle([60, H - 160, 60 + tw + 70, H - 60], 50, fill=(240, 45, 60), outline=(255, 255, 255), width=5)
d.text((95, H - 153), lbl, font=fb, fill='white')
im.convert('RGB').save(f'{D}/video/kapak-bolum-04.jpg', quality=92)
print('ok')
