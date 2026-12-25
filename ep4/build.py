#!/usr/bin/env python3
"""THE WRONG CAR Bölüm 4 FİNAL (3D) montajı: ep4/shots + ep4/clips + ep4/vo + ep3/audio -> ep4/the-wrong-car-bolum-4.mp4"""
import json, os, re, subprocess, numpy as np
from PIL import Image, ImageDraw, ImageFont

D = os.path.dirname(os.path.abspath(__file__))
B = f'{D}/build'
os.makedirs(f'{B}/segs', exist_ok=True)
SR = 48000
W, H, FPS = 1920, 1080, 30
ANTON = '/home/user/otelin-sahibi/fonts/Anton-Regular.ttf'
SANS = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
SANSB = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
GAP = 0.35

LINES = {l['id']: l for l in json.load(open(f'{D}/lines.json'))}
CLIPS = {os.path.splitext(f)[0] for f in os.listdir(f'{D}/clips') if f.endswith('.mp4')}

def L(s, *n):
    return [f'E4_S{s}_{i:02d}' for i in n]

# beat: shot, lines, music, amb, opts
# opts: hold (min dur), pre, post, sfx [(name, t, gain)], msg [(sender, text, t)], move, scene start flag
SEQ = []
def beat(shot, lines=(), music=None, amb=None, **o):
    SEQ.append(dict(shot=shot, lines=list(lines), music=music, amb=amb, **o))

M1, M2, M3 = 'm_romcom', 'm_tense', 'm_romance'
# --- Sahne 1
beat('s1a', [], M2, 'amb_night', hold=4.5, scene=1, card='SAHNE 1 · Fotoğrafçının İmzası')
beat('s1b', L(1, 1), M2, 'amb_night')
beat('s1c', L(1, 2), M2, 'amb_night')
beat('s1b', L(1, 3), M2, 'amb_night', move='in2')
beat('s1c', L(1, 4), M2, 'amb_night', move='out')
beat('s1d', [], M2, 'amb_night', hold=5.0, sfx=[('sfx_sting', 3.2, 0.5)])
beat('s1e', L(1, 5), M2, 'amb_night', pre=0.3)
beat('s1f', L(1, 6), M2, 'amb_night', post=1.2)
# --- Sahne 2
beat('s2a', [], M2, 'amb_campus', hold=3.5, scene=1, card='SAHNE 2 · Babanın İtirafı', move='in')
beat('s2b', L(2, 1), M2, 'amb_campus', sfx=[('sfx_phone', 0.0, 0.6)], pre=0.9)
beat('s2c', L(2, 2), M2, 'amb_campus')
beat('s2d', L(2, 3), M2, 'amb_campus')
beat('s2c', L(2, 4), M2, 'amb_campus', move='in2')
beat('s2d', L(2, 5), M2, 'amb_campus', move='out', pre=1.2)
beat('s2b', L(2, 6), M2, 'amb_campus', move='in2')
beat('s2e', L(2, 7), M3, 'amb_campus', pre=1.2)
beat('s2f', L(2, 8), M3, 'amb_campus')
beat('s2g', L(2, 9), M3, 'amb_campus')
beat('s2f', L(2, 10), M1, 'amb_campus', move='in2', post=1.0)
# --- Sahne 3
beat('s3a', [], M1, 'amb_cafe', hold=4.5, scene=1, card='SAHNE 3 · Tuzak Planı')
beat('s3b', L(3, 1), M1, 'amb_cafe')
beat('s3c', L(3, 2), M1, 'amb_cafe')
beat('s3d', L(3, 3), M1, 'amb_cafe', move='left')
beat('s3b', L(3, 4), M1, 'amb_cafe', move='out')
beat('s3e', L(3, 5), M2, 'amb_cafe')
beat('s3f', L(3, 6), M2, 'amb_cafe', move='left')
beat('s3e', L(3, 7), M2, 'amb_cafe', move='in2')
beat('s3g', [], M2, 'amb_cafe', hold=2.6, sfx=[('sfx_thud', 0.2, 0.6)])
beat('s3d', L(3, 8), M2, 'amb_cafe', move='left')
beat('s3h', L(3, 9), M1, 'amb_cafe')
beat('s3i', L(3, 10, 11), M1, 'amb_cafe', post=1.0)
# --- Sahne 4
beat('s4a', [], M3, 'amb_station', hold=4.5, scene=1, card='SAHNE 4 · Son Kare')
beat('s4b', [], M3, 'amb_station', hold=3.0)
beat('s4c', [], M3, 'amb_station', hold=2.8)
beat('s4d', L(4, 1, 2), M3, 'amb_station')
beat('s4a', L(4, 3), M3, 'amb_station', move='in2', still=True)
beat('s4e', [], M2, 'amb_station', hold=4.2, sfx=[('sfx_phone', 0.3, 0.8)],
     msg=[('Bilinmeyen Numara', 'Yine aynı yer. Ne kadar tahmin edilebilir.', 0.8)])
beat('s4e', L(4, 4), M2, 'amb_station', move='in2', pre=0.3)
beat('s4c', [], M2, 'amb_station', hold=3.6, move='in2', msg=[('Olivia', 'Karşı bina, ikinci kat, pencere!', 0.4)])
beat('s4f', [], M2, 'amb_station', hold=5.0, still=True, move='in2', sfx=[('sfx_shutter', 2.6, 0.9), ('sfx_sting', 0.2, 0.5)])
beat('s4b', L(4, 5), M1, 'amb_station', move='in2', pre=0.2)
beat('s4g', [], M1, 'amb_station', hold=5.0, sfx=[('sfx_thud', 3.0, 0.7)])
beat('s4h', [], M1, 'amb_station', hold=2.6)
beat('s4j', [], M2, 'amb_station', hold=3.4, sfx=[('sfx_thud', 0.3, 0.4)])
beat('s4k', [], M2, 'amb_station', hold=3.2)
beat('s4l', [], M2, 'amb_station', hold=5.0, sfx=[('sfx_sting', 3.4, 0.9)])
beat('s4l', L(4, 6), M2, 'amb_station', move='in2', still=True, post=1.5)
# --- Sahne 5
beat('s5a', L(5, 1), M2, 'amb_station', pre=1.5, scene=1, card='SAHNE 5 · Görülmek İstemek')
beat('s5c', L(5, 2), M3, 'amb_station')
beat('s5b', [], M3, 'amb_station', hold=2.4)
beat('s5c', L(5, 3), M3, 'amb_station', move='in2')
beat('s5d', L(5, 4), M3, 'amb_station', move='left')
beat('s5e', L(5, 5), M3, 'amb_station')
beat('s5f', L(5, 6), M3, 'amb_station')
beat('s5e', L(5, 7), M3, 'amb_station', move='in2')
beat('s5f', L(5, 8), M3, 'amb_station', move='in2')
beat('s5i', L(5, 9), M3, 'amb_station')
beat('s5g', [], M3, 'amb_station', hold=5.0)
beat('s5h', L(5, 10), M3, 'amb_station')
beat('s5d', L(5, 11), M1, 'amb_station', move='left')
beat('s5c', L(5, 12), M1, 'amb_station', move='out')
beat('s5j', L(5, 13, 14), M1, 'amb_station', post=1.2)
# --- Sahne 6
beat('s6a', [], M3, 'amb_cafe', hold=5.0, scene=1, card='SAHNE 6 · Unutulmuş Yerler Sergisi')
beat('s6b', [], M3, 'amb_cafe', hold=3.0)
beat('s6c', [], M2, 'amb_cafe', hold=3.5, move='in2')
beat('s6d', L(6, 1), M2, 'amb_cafe')
beat('s6b', L(6, 2), M2, 'amb_cafe', move='in2')
beat('s6e', L(6, 3), M3, 'amb_cafe', pre=1.8)
beat('s6f', L(6, 4), M3, 'amb_cafe')
beat('s6e', L(6, 5), M3, 'amb_cafe', move='out')
beat('s6g', [], M3, 'amb_cafe', hold=5.5)
beat('s6h', L(6, 6, 7), M1, 'amb_cafe', post=1.2)
# --- Sahne 7
beat('s7a', L(7, 1), M1, 'amb_campus', pre=1.2, scene=1, card='SAHNE 7 · Annemin Onayı')
beat('s7a', L(7, 2), M1, 'amb_campus', move='in2')
beat('s7b', L(7, 3), M1, 'amb_campus')
beat('s7a', L(7, 4), M1, 'amb_campus', move='out')
beat('s7b', L(7, 5), M1, 'amb_campus', move='in2')
beat('s7c', L(7, 6), M1, 'amb_campus')
beat('s7b', L(7, 7), M1, 'amb_campus', move='out')
beat('s7c', L(7, 8), M1, 'amb_campus', move='in2')
beat('s7d', [], M1, 'amb_campus', hold=3.5, post=1.0)
# --- Sahne 8
beat('s8a', [], M3, 'amb_station', hold=5.0, scene=1, card='SAHNE 8 · Doğru Araba')
beat('s8b', L(8, 1), M3, 'amb_station', move='left')
beat('s8c', L(8, 2), M3, 'amb_station')
beat('s8b', L(8, 3), M3, 'amb_station', move='left')
beat('s8c', L(8, 4), M3, 'amb_station', move='in2')
beat('s8b', L(8, 5), M3, 'amb_station', move='left')
beat('s8c', L(8, 6), M3, 'amb_station', move='out')
beat('s8a', L(8, 7), M3, 'amb_station', move='in2', still=True)
beat('s8d', [], M3, 'amb_station', hold=5.0)
beat('s8e', [], M3, 'amb_station', hold=5.0, post=1.0)
# --- Sahne 9
beat('s9a', L(9, 1), M1, 'amb_campus', pre=1.5, scene=1, card='SAHNE 9 · Final')
beat('s9a', L(9, 2), M1, 'amb_campus', move='in2')
beat('s9b', [], M1, 'amb_campus', hold=4.0)
beat('s9c', [], M1, 'amb_campus', hold=2.4, sfx=[('sfx_thud', 0.2, 0.5)])
beat('s9d', [], M1, 'amb_campus', hold=5.0)
beat('s9e', L(9, 3), M3, 'amb_campus', pre=0.8)
beat('s9f', L(9, 4), M3, 'amb_campus', pre=0.8, post=3.0, sfx=[('sfx_car', 0.3, 0.5)])

MOVES = ['in', 'panr', 'out', 'panl', 'in2', 'right']


def run(cmd):
    subprocess.run(cmd, check=True)


def dur(p):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p],
                                capture_output=True, text=True).stdout)


def pcm(p):
    raw = subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).copy()


def clean(t):
    return re.sub(r'\[[^\]]*\]\s*', '', t).strip()


# ---------- phone message overlay ----------
def msg_png(path, msgs):
    """msgs: list of (sender, text). Draws a phone-style chat card, 600 wide."""
    fs, fb = ImageFont.truetype(SANS, 30), ImageFont.truetype(SANSB, 26)
    w = 620
    rows = []
    for s, t in msgs:
        words, lines, cur = t.split(), [], ''
        for wd in words:
            tst = (cur + ' ' + wd).strip()
            if fs.getlength(tst) > w - 120:
                lines.append(cur); cur = wd
            else:
                cur = tst
        lines.append(cur)
        rows.append((s, lines))
    hgt = 30 + sum(46 + 40 * len(l) + 30 for _, l in rows)
    im = Image.new('RGBA', (w, hgt), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle([0, 0, w - 1, hgt - 1], 34, fill=(18, 18, 24, 225), outline=(255, 255, 255, 60), width=2)
    y = 22
    for s, lines in rows:
        mine = s == 'Nina'
        col = (120, 200, 255) if s in ('Harry', 'Olivia') else (255, 110, 110) if 'Bilinmeyen' in s else (160, 240, 170)
        d.text((40 if not mine else w - 40 - fb.getlength(s), y), s, font=fb, fill=col)
        y += 40
        bw = max(fs.getlength(x) for x in lines) + 44
        bh = 40 * len(lines) + 22
        x0 = 30 if not mine else w - 30 - bw
        d.rounded_rectangle([x0, y, x0 + bw, y + bh], 22, fill=(52, 120, 246) if mine else (58, 58, 66))
        for i, x in enumerate(lines):
            d.text((x0 + 22, y + 10 + 40 * i), x, font=fs, fill='white')
        y += bh + 30
    im.save(path)


# ---------- timeline ----------
def plan():
    t = 0.0
    out = []
    for i, b in enumerate(SEQ):
        pre = b.get('pre', 0.5 if b['lines'] else 0.0)
        post = b.get('post', 0.35)
        items, cur = [], pre
        for lid in b['lines']:
            dd = dur(f'{D}/vo/{lid}.wav')
            items.append((lid, cur, dd))
            cur += dd + GAP
        d_ = (cur - GAP + post) if items else 0
        d_ = max(d_, b.get('hold', 0), 2.0)
        out.append(dict(b, i=i, t0=t, dur=round(d_ * FPS) / FPS, items=items))
        t += out[-1]['dur']
    return out


TITLE_DUR = 0.0  # giriş kartı kaldırıldı
END_DUR = 6.0


def seg_video(b, path):
    shot = b['shot']
    d_ = b['dur']
    vf_end = []
    fade = []
    if b.get('scene'):
        fade.append('fade=t=in:st=0:d=0.5')
    nxt = b['i'] + 1
    if nxt >= len(SEQ) or SEQ[nxt].get('scene'):
        fade.append(f'fade=t=out:st={d_ - 0.5:.3f}:d=0.5')
    ov = []
    if b.get('msg'):
        # build cumulative overlays: each message adds to the card
        for k in range(len(b['msg'])):
            p = f'{B}/msg_{b["i"]}_{k}.png'
            msg_png(p, [(s, tx) for s, tx, _ in b['msg'][:k + 1]])
            st = b['msg'][k][2]
            en = b['msg'][k + 1][2] if k + 1 < len(b['msg']) else d_
            ov.append((p, st, en))
    if shot in CLIPS and not b.get('still'):
        cd = dur(f'{D}/clips/{shot}.mp4')
        base = (f"[0:v]scale={W}:{H}:flags=lanczos,fps={FPS},setsar=1,"
                f"tpad=stop_mode=clone:stop_duration={max(0, d_ - cd + 0.2):.3f},trim=0:{d_:.3f},setpts=PTS-STARTPTS")
        inp = ['-i', f'{D}/clips/{shot}.mp4']
    else:
        mv = b.get('move') or MOVES[b['i'] % len(MOVES)]
        # zoom z0->z1, pan px0->px1 (0..1), py
        z0, z1, px0, px1, py = {
            'in': (1.0, 1.10, .5, .5, .5), 'in2': (1.06, 1.18, .5, .5, .4), 'out': (1.14, 1.02, .5, .5, .5),
            'panr': (1.12, 1.12, .2, .8, .5), 'panl': (1.12, 1.12, .8, .2, .5),
            'right': (1.18, 1.24, .9, .95, .5), 'left': (1.8, 1.85, .05, .05, .45),
            'logo': (1.45, 1.52, .3, .28, .3),
        }[mv]
        n = max(d_, 0.1)
        Z = f'({z0}+({z1}-{z0})*t/{n:.3f})'
        PX = f'({px0}+({px1}-{px0})*t/{n:.3f})'
        base = (f"[0:v]scale=w='trunc({W}*{Z}/2)*2':h='trunc({H}*{Z}/2)*2':eval=frame:flags=bicubic,"
                f"crop={W}:{H}:x='(iw-{W})*{PX}':y='(ih-{H})*{py}',setsar=1,fps={FPS}")
        inp = ['-loop', '1', '-framerate', str(FPS), '-t', f'{d_:.3f}', '-i', f'{D}/shots/{shot}.png']
    chain = base + (',' + ','.join(fade) if fade and not ov else '') + '[v0]'
    filt = [chain]
    last = 'v0'
    for k, (p, st, en) in enumerate(ov):
        inp += ['-loop', '1', '-framerate', str(FPS), '-t', f'{d_:.3f}', '-i', p]
        filt.append(f"[{k + 1}:v]format=rgba,fade=t=in:st={st:.2f}:d=0.25:alpha=1[m{k}]")
        filt.append(f"[{last}][m{k}]overlay=x=W-w-90:y=(H-h)/2-60:enable='between(t,{st:.2f},{en:.2f})'[o{k}]")
        last = f'o{k}'
    if ov and fade:
        filt.append(f"[{last}]{','.join(fade)}[of]")
        last = 'of'
    run(['ffmpeg', '-nostdin', '-y', '-v', 'error', *inp, '-filter_complex', ';'.join(filt), '-map', f'[{last}]',
         '-t', f'{d_:.3f}', '-r', str(FPS), '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', path])


def title_video(path):
    vf = (f"[0:v]scale=w='trunc({W}*(1.02+0.06*t/{TITLE_DUR})/2)*2':h=-2:eval=frame,crop={W}:{H},setsar=1,fps={FPS},"
          f"eq=brightness=-0.08,"
          f"drawtext=fontfile={ANTON}:text='THE WRONG CAR':fontsize=170:fontcolor=white:borderw=6:bordercolor=black@0.6:"
          f"x=(w-text_w)/2:y=h*0.30:alpha='min(1,max(0,(t-0.4)/0.6))',"
          f"drawtext=fontfile={SANSB}:text='BÖLÜM 4 · SON KARE (FİNAL)':fontsize=56:fontcolor=0xFFD7A0:borderw=3:bordercolor=black@0.6:"
          f"x=(w-text_w)/2:y=h*0.52:alpha='min(1,max(0,(t-1.3)/0.6))',"
          f"fade=t=in:st=0:d=0.6,fade=t=out:st={TITLE_DUR - 0.6}:d=0.6[v]")
    run(['ffmpeg', '-nostdin', '-y', '-v', 'error', '-loop', '1', '-framerate', str(FPS), '-t', str(TITLE_DUR),
         '-i', f'{D}/shots/s8a.png', '-filter_complex', vf, '-map', '[v]', '-t', str(TITLE_DUR),
         '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', path])


def end_video(path):
    vf = (f"color=c=black:s={W}x{H}:r={FPS}:d={END_DUR},"
          f"drawtext=fontfile={SANSB}:text='THE WRONG CAR — SON':fontsize=96:fontcolor=white:"
          f"x=(w-text_w)/2:y=(h-text_h)/2:alpha='min(1,max(0,(t-0.5)/0.8))',"
          f"drawtext=fontfile={ANTON}:text='İzlediğiniz için teşekkürler':fontsize=52:fontcolor=0xFFD7A0:"
          f"x=(w-text_w)/2:y=h*0.62:alpha='min(1,max(0,(t-1.4)/0.8))',fade=t=out:st={END_DUR - 0.6}:d=0.6")
    run(['ffmpeg', '-nostdin', '-y', '-v', 'error', '-f', 'lavfi', '-i', vf, '-t', str(END_DUR),
         '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', path])


# ---------- subtitles ----------
def ass_time(s):
    h = int(s // 3600); m = int(s % 3600 // 60); sec = s % 60
    return f'{h}:{m:02d}:{sec:05.2f}'


NAMES = {'nina': 'Nina', 'harry': 'Harry', 'emma': 'Emma', 'olivia': 'Olivia', 'jake': 'Jake', 'mom': 'Annem', 'dad': 'Bay Blackwood', 'chloe': 'Chloe'}
COL = {'nina': '&H00B4D7FF', 'harry': '&H00FFC878', 'emma': '&H00C8A0FF', 'olivia': '&H0096E6A0',
       'jake': '&H0050C8FF', 'mom': '&H00D2F0B4', 'dad': '&H00C8C8C8', 'chloe': '&H0080B0E8'}


def write_ass(beats, off, path):
    hdr = f"""[Script Info]
ScriptType: v4.00+
PlayResX: {W}
PlayResY: {H}
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Sub,DejaVu Sans,52,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,1,0,0,0,100,100,0,0,1,3.2,1.5,2,160,160,70,1
Style: Card,DejaVu Sans,40,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,1,0,0,0,100,100,2,0,1,2.5,1,7,70,70,60,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    ev = []
    for b in beats:
        if b.get('card'):
            s = off + b['t0'] + 0.4
            ev.append(f"Dialogue: 0,{ass_time(s)},{ass_time(s + 2.8)},Card,,0,0,0,,{{\\fad(400,400)}}{b['card']}")
        for lid, st, dd in b['items']:
            ln = LINES[lid]
            s = off + b['t0'] + st
            name = f"{{\\c{COL[ln['sp']]}}}{NAMES[ln['sp']]}:{{\\c&H00FFFFFF&}} "
            txt = clean(ln['text'])
            if ln.get('inner'):
                txt = f"{{\\i1}}({txt}){{\\i0}}"
                name = f"{{\\c{COL[ln['sp']]}}}Nina (iç ses):{{\\c&H00FFFFFF&}} "
            ev.append(f"Dialogue: 0,{ass_time(s)},{ass_time(s + dd + 0.15)},Sub,,0,0,0,,{name}{txt}")
    open(path, 'w').write(hdr + '\n'.join(ev) + '\n')


# ---------- audio ----------
def build_audio(beats, total, off):
    n = int(total * SR) + SR
    voice = np.zeros(n, np.float32); music = np.zeros(n, np.float32)
    amb = np.zeros(n, np.float32); sfx = np.zeros(n, np.float32)
    A = {}
    def a(name):
        if name not in A:
            A[name] = pcm(f'{D}/../ep3/audio/{name}.mp3')
        return A[name]
    def add(buf, x, t, g=1.0):
        i = int(t * SR)
        if i < 0: x = x[-i:]; i = 0
        if i >= n: return
        x = x[:n - i]
        buf[i:i + len(x)] += x * g
    # title music
    if off > 0:
        tm = a('m_title')[:int((off + 0.3) * SR)].copy()
        fl = int(0.8 * SR); tm[-fl:] *= np.linspace(1, 0, fl)
        add(music, tm, 0, 0.4)
    # voice + sfx
    for b in beats:
        for lid, st, dd in b['items']:
            add(voice, pcm(f'{D}/vo/{lid}.wav'), off + b['t0'] + st)
        for name, t, g in b.get('sfx', []):
            x = a(name)
            if isinstance(t, str):
                t = b['dur'] + float(t[3:]) if t.startswith('end') else 0
            add(sfx, x, off + b['t0'] + t, g)
    # music & ambience runs
    def runs(key):
        out = []
        for b in beats:
            k = b[key]
            if out and out[-1][0] == k and not (key == 'amb' and b.get('scene')):
                out[-1][2] = b['t0'] + b['dur']
            else:
                out.append([k, b['t0'], b['t0'] + b['dur']])
        return out
    pos = {}
    for k, s, e in runs('music'):
        if not k: continue
        src = a(k); ln = int((e - s + 1.2) * SR)
        p0 = pos.get(k, 0)
        idx = (np.arange(ln) + p0) % len(src)
        x = src[idx].copy(); pos[k] = (p0 + ln) % len(src)
        f = int(1.2 * SR); x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f)
        add(music, x, off + s - 0.6, 1.0)
    for k, s, e in runs('amb'):
        if not k: continue
        src = a(k); ln = int((e - s) * SR)
        x = src[np.arange(ln) % len(src)].copy()
        f = int(0.6 * SR); x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f)
        add(amb, x, off + s, 1.0)
    # end card: sting tail continues; music silent
    # normalise stems roughly
    def rms(x):
        nz = x[np.abs(x) > 1e-4]
        return np.sqrt((nz ** 2).mean()) if len(nz) else 1
    voice *= 0.16 / rms(voice)
    music *= 0.075 / rms(music[int(off * SR):] if off > 0 else music)
    amb *= 0.03 / rms(amb)
    # ducking envelope from voice
    fr = SR // 100
    m = len(voice) // fr
    act = (np.abs(voice[:m * fr]).reshape(m, fr).max(1) > 0.02).astype(np.float32)
    k = np.ones(40) / 40
    act = np.convolve(act, k, 'same'); act = np.clip(act * 2, 0, 1)
    env = np.repeat(1 - 0.7 * act, fr)
    env = np.pad(env, (0, n - len(env)), constant_values=1)
    mix = voice + music * env * 0.9 + amb * env + sfx * 0.22
    peak = np.abs(mix).max()
    if peak > 0.98: mix *= 0.98 / peak
    mix.astype(np.float32).tofile(f'{B}/mix.f32')


def main():
    beats = plan()
    total_body = beats[-1]['t0'] + beats[-1]['dur']
    off = TITLE_DUR
    total = off + total_body + END_DUR
    print(f'süre: {total:.1f}s, {len(beats)} çekim')
    json.dump([{k: v for k, v in b.items()} for b in beats], open(f'{B}/beats.json', 'w'), ensure_ascii=False, indent=0, default=str)
    segs = []
    if TITLE_DUR > 0:
        p = f'{B}/segs/000_title.mp4'
        if not os.path.exists(p): title_video(p)
        segs.append(p)
    from concurrent.futures import ThreadPoolExecutor
    jobs = []
    for b in beats:
        p = f"{B}/segs/{b['i'] + 1:03d}_{b['shot']}.mp4"
        segs.append(p)
        key = json.dumps({k: b[k] for k in ('shot', 'dur', 'move', 'msg', 'scene', 'still') if k in b}, default=str)
        kp = p + '.key'
        if not (os.path.exists(p) and os.path.exists(kp) and open(kp).read() == key):
            jobs.append((b, p, kp, key))
    def do(j):
        b, p, kp, key = j
        seg_video(b, p); open(kp, 'w').write(key)
    with ThreadPoolExecutor(2) as ex:
        list(ex.map(do, jobs))
    p = f'{B}/segs/999_end.mp4'
    if not os.path.exists(p): end_video(p)
    segs.append(p)
    open(f'{B}/list.txt', 'w').write(''.join(f"file '{s}'\n" for s in segs))
    run(['ffmpeg', '-nostdin', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', f'{B}/list.txt', '-c', 'copy', f'{B}/video.mp4'])
    write_ass(beats, off, f'{B}/subs.ass')
    build_audio(beats, total, off)
    run(['ffmpeg', '-nostdin', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', f'{B}/mix.f32',
         '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', str(SR), f'{B}/mix.wav'])
    out = f'{D}/the-wrong-car-bolum-4.mp4'
    run(['ffmpeg', '-nostdin', '-y', '-v', 'error', '-i', f'{B}/video.mp4', '-i', f'{B}/mix.wav',
         '-vf', f"ass={B}/subs.ass", '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '23',
         '-maxrate', '3500k', '-bufsize', '7000k', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-ac', '2',
         '-movflags', '+faststart', '-shortest', out])
    print('OK', out, dur(out))


if __name__ == '__main__':
    main()
