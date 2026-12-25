#!/usr/bin/env python3
"""Bölüm 4 (final) YouTube kapağı (1920x1080) -> video/kapak-bolum-04.jpg"""
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
D = '/home/user/the-wrong-car'
F = '/mnt/skills/examples/canvas-design/canvas-fonts/'
W, H = 1920, 1080
src = Image.open(f'{D}/ep4/shots/s8d.png').convert('RGB')
# öpüşen çifti sağa al: görüntüyü biraz yakınlaştırıp sola kaydır
z = 1.12; sw, sh = int(W * z), int(H * z)
bg = src.resize((sw, sh), Image.LANCZOS).crop((int(sw * 0.02), int((sh - H) * 0.4), int(sw * 0.02) + W, int((sh - H) * 0.4) + H))
bg = ImageEnhance.Contrast(bg).enhance(1.08)
bg = ImageEnhance.Color(bg).enhance(1.12)
# alt ve sol kenarı koyulaştıran degrade
grad = Image.new('L', (W, H), 0); dg = ImageDraw.Draw(grad)
for y in range(H):
    v = max(0, (y - H * 0.45) / (H * 0.55)); dg.line([(0, y), (W, y)], fill=int(200 * v ** 1.4))
bg = Image.composite(Image.new('RGB', (W, H), (25, 10, 25)), bg, grad)
im = bg.convert('RGBA'); d = ImageDraw.Draw(im)

def text_shadow(xy, s, font, fill, sh=10, stroke=6):
    x, y = xy
    layer = Image.new('RGBA', im.size, (0, 0, 0, 0)); dl = ImageDraw.Draw(layer)
    dl.text((x + sh, y + sh), s, font=font, fill=(30, 10, 30, 210))
    im.alpha_composite(layer.filter(ImageFilter.GaussianBlur(5)))
    d.text((x, y), s, font=font, fill=fill, stroke_width=stroke, stroke_fill=(45, 15, 40))

# polaroid: kapüşonlu fotoğrafçı (sol üst)
pw, ph = 470, 540
pol = Image.new('RGBA', (pw, ph), (255, 250, 240, 255))
ph_ = Image.open(f'{D}/ep4/shots/s4f.png').convert('RGB')
cw = int(ph_.height * 1.1); cx = int(ph_.width * 0.40)
pol.paste(ph_.crop((cx, 0, cx + cw, ph_.height)).resize((410, 380), Image.LANCZOS), (30, 30))
dp = ImageDraw.Draw(pol)
fh = ImageFont.truetype(F + 'NothingYouCouldDo-Regular.ttf', 46)
cap = 'Son kare...'
dp.text(((pw - dp.textlength(cap, font=fh)) / 2, 432), cap, font=fh, fill=(225, 50, 80))
shadow = Image.new('RGBA', (pw + 60, ph + 60), (0, 0, 0, 0))
ImageDraw.Draw(shadow).rectangle([30, 36, pw + 30, ph + 36], fill=(0, 0, 0, 150))
shadow = shadow.filter(ImageFilter.GaussianBlur(12)); shadow.alpha_composite(pol, (30, 30))
rot = shadow.rotate(6, expand=True, resample=Image.BICUBIC)
im.alpha_composite(rot, (20, 10))

# kanca yazısı (sol alt)
fk = ImageFont.truetype(F + 'Outfit-Bold.ttf', 140)
text_shadow((70, 650), 'FOTOĞRAFÇI', fk, (255, 248, 235))
text_shadow((70, 805), 'YAKALANDI!', fk, (255, 200, 80))

# FİNAL etiketi (sağ üst)
fb = ImageFont.truetype(F + 'Outfit-Bold.ttf', 78)
lbl = 'FİNAL'; tw = d.textlength(lbl, font=fb)
x1 = W - 70; x0 = x1 - tw - 80
d.rounded_rectangle([x0, 60, x1, 170], 55, fill=(235, 40, 60), outline=(255, 255, 255), width=5)
d.text((x0 + 40, 66), lbl, font=fb, fill='white')
fs = ImageFont.truetype(F + 'Outfit-Bold.ttf', 44)
s2 = 'Bölüm 4'; d.text((x1 - d.textlength(s2, font=fs) - 10, 185), s2, font=fs, fill=(255, 248, 235), stroke_width=4, stroke_fill=(45, 15, 40))

im.convert('RGB').save(f'{D}/video/kapak-bolum-04.jpg', quality=92)
print('ok')
