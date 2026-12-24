#!/usr/bin/env python3
"""THE WRONG CAR Bölüm 3: dikey (9:16) Shorts fragmanı -> ep3/the-wrong-car-bolum-3-shorts.mp4"""
import os, subprocess, numpy as np
import build as B0
from build import D, SR, FPS, ANTON, SANSB, LINES, run, dur, pcm, clean, msg_png, ass_time, NAMES, COL

W, H = 1080, 1920
OUT = f'{D}/build_shorts'
os.makedirs(OUT, exist_ok=True)
GAP = 0.2

# shot, lines, hold, x-center (from,to), music, msg, sfx, text(top caption)
T, R = 'm_tense', 'm_romance'
SEQ = [
    dict(shot='s1c', hold=2.8, x=(0.44, 0.52), music=T, msg=[('Bilinmeyen Numara', 'Seni bir kez uyardım.', 0.3)],
         sfx=[('sfx_phone', 0.0, 0.9)], top='Biri onu izliyor...'),
    dict(shot='s2b', lines=['E3_S2_01'], x=(0.52, 0.56), music=T),
    dict(shot='s2c', lines=['E3_S2_02'], x=(0.50, 0.50), music=T, z=(1.0, 1.08)),
    dict(shot='s2f', lines=['E3_S2_04'], x=(0.72, 0.74), music=T),
    dict(title=True, hold=1.6, music=T, sfx=[('sfx_thud', 0.0, 0.5)]),
    dict(shot='s3a', clip=True, hold=2.6, x=(0.60, 0.60), music=R),
    dict(shot='s4e', lines=['E3_S4_07'], x=(0.30, 0.70), music=R),
    dict(shot='s4f', clip=True, hold=3.4, x=(0.50, 0.50), music=R, sfx=[('sfx_phone', 2.9, 0.9)]),
    dict(shot='s4g', hold=2.6, x=(0.38, 0.40), music=T, msg=[('Bilinmeyen Numara', 'Çatı manzarası güzel mi?', 0.2)]),
    dict(shot='s4i', lines=['E3_S4_10'], x=(0.55, 0.55), music=T, z=(1.0, 1.1)),
    dict(shot='s6e', clip=True, hold=2.4, x=(0.45, 0.45), music=T, sfx=[('sfx_thud', 1.0, 0.9)]),
    dict(shot='s7f', lines=['E3_S7_05'], x=(0.60, 0.60), music=T, z=(1.0, 1.08)),
    dict(shot='s8c', hold=3.4, x=(0.45, 0.45), music=T, msg=[('Bilinmeyen Numara', 'O fotoğrafları ona ben verdim.', 0.3)],
         sfx=[('sfx_phone', 0.0, 0.8)]),
    dict(shot='s8d', lines=['E3_S8_04'], x=(0.50, 0.70), music=T, post=0.6, sfx=[('sfx_sting', 'end-1.2', 0.9)]),
    dict(end=True, hold=3.6, music=None),
]


def plan():
    t = 0.0
    for i, b in enumerate(SEQ):
        b['i'] = i
        pre = b.get('pre', 0.25 if b.get('lines') else 0)
        cur, items = pre, []
        for lid in b.get('lines', []):
            d_ = dur(f'{D}/vo/{lid}.wav'); items.append((lid, cur, d_)); cur += d_ + GAP
        d_ = (cur - GAP + b.get('post', 0.3)) if items else 0
        b['dur'] = round(max(d_, b.get('hold', 0), 1.2) * FPS) / FPS
        b['items'] = items; b['t0'] = t
        t += b['dur']
    return t


def enc(inp, filt, last, d_, path):
    run(['ffmpeg', '-nostdin', '-y', '-v', 'error', *inp, '-filter_complex', ';'.join(filt), '-map', f'[{last}]',
         '-t', f'{d_:.3f}', '-r', str(FPS), '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '19', '-pix_fmt', 'yuv420p', path])


def seg(b, path):
    d_ = b['dur']
    if b.get('title'):
        vf = (f"color=c=black:s={W}x{H}:r={FPS}:d={d_},"
              f"drawtext=fontfile={ANTON}:text='THE WRONG CAR':fontsize=150:fontcolor=white:x=(w-text_w)/2:y=(h-text_h)/2-40,"
              f"drawtext=fontfile={SANSB}:text='BÖLÜM 3':fontsize=60:fontcolor=0xFFD7A0:x=(w-text_w)/2:y=h/2+90,"
              f"fade=t=in:st=0:d=0.15,fade=t=out:st={d_ - 0.2:.2f}:d=0.2[v]")
        return enc(['-f', 'lavfi', '-i', 'anullsrc'], [vf.replace(',', ',', 1)], 'v', d_, path) if False else \
            run(['ffmpeg', '-nostdin', '-y', '-v', 'error', '-f', 'lavfi', '-i', vf[:-3], '-t', f'{d_:.3f}', '-c:v', 'libx264',
                 '-preset', 'veryfast', '-crf', '19', '-pix_fmt', 'yuv420p', path])
    if b.get('end'):
        vf = (f"[0:v]scale=-2:{H},crop={W}:{H}:x='(iw-{W})*0.5',boxblur=18:2,eq=brightness=-0.25,setsar=1,fps={FPS},"
              f"drawtext=fontfile={ANTON}:text='THE WRONG CAR':fontsize=150:fontcolor=white:borderw=5:bordercolor=black@0.5:"
              f"x=(w-text_w)/2:y=h*0.36:alpha='min(1,t/0.5)',"
              f"drawtext=fontfile={SANSB}:text='Bölüm 3 · Unutulmuş Yerler':fontsize=54:fontcolor=0xFFD7A0:"
              f"x=(w-text_w)/2:y=h*0.36+200:alpha='min(1,max(0,(t-0.4)/0.5))',"
              f"drawtext=fontfile={SANSB}:text='Tam bölüm kanalda!':fontsize=64:fontcolor=white:box=1:boxcolor=0xE0303A@0.9:boxborderw=24:"
              f"x=(w-text_w)/2:y=h*0.36+340:alpha='min(1,max(0,(t-0.9)/0.5))',"
              f"fade=t=in:st=0:d=0.3[v]")
        return enc(['-loop', '1', '-framerate', str(FPS), '-t', f'{d_:.3f}', '-i', f'{D}/shots/s4a.png'], [vf], 'v', d_, path)
    x0, x1 = b['x']; z0, z1 = b.get('z', (1.0, 1.06))
    n = d_
    Z = f'({z0}+({z1}-{z0})*t/{n:.3f})'
    X = f'({x0}+({x1}-{x0})*t/{n:.3f})'
    if b.get('clip'):
        cd = dur(f'{D}/clips/{b["shot"]}.mp4')
        inp = ['-i', f'{D}/clips/{b["shot"]}.mp4']
        pre = f"[0:v]fps={FPS},tpad=stop_mode=clone:stop_duration={max(0, d_ - cd + 0.2):.3f},trim=0:{d_:.3f},setpts=PTS-STARTPTS,"
    else:
        inp = ['-loop', '1', '-framerate', str(FPS), '-t', f'{d_:.3f}', '-i', f'{D}/shots/{b["shot"]}.png']
        pre = f"[0:v]fps={FPS},"
    base = (pre + f"scale=w='trunc(iw*{H}/ih*{Z}/2)*2':h='trunc({H}*{Z}/2)*2':eval=frame:flags=bicubic,"
            f"crop={W}:{H}:x='max(0,min(iw-{W},iw*{X}-{W}/2))':y='(ih-{H})/2',setsar=1")
    if b.get('top'):
        base += (f",drawtext=fontfile={SANSB}:text='{b['top']}':fontsize=66:fontcolor=white:borderw=5:bordercolor=black@0.7:"
                 f"x=(w-text_w)/2:y=h*0.11")
    filt = [base + '[v0]']; last = 'v0'
    for k, (s, tx, st) in enumerate(b.get('msg', [])):
        p = f'{OUT}/msg_{b["i"]}_{k}.png'
        msg_png(p, [(s, tx)])
        inp += ['-loop', '1', '-framerate', str(FPS), '-t', f'{d_:.3f}', '-i', p]
        filt.append(f"[{k + 1}:v]format=rgba,scale=900:-1,fade=t=in:st={st:.2f}:d=0.2:alpha=1[m{k}]")
        filt.append(f"[{last}][m{k}]overlay=x=(W-w)/2:y=H*0.2:enable='gte(t,{st:.2f})'[o{k}]")
        last = f'o{k}'
    enc(inp, filt, last, d_, path)


def write_ass(path):
    hdr = f"""[Script Info]
ScriptType: v4.00+
PlayResX: {W}
PlayResY: {H}
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Sub,DejaVu Sans,62,&H00FFFFFF,&H00FFFFFF,&H00000000,&H80000000,1,0,0,0,100,100,0,0,1,4.5,2,2,80,80,560,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    ev = []
    for b in SEQ:
        for lid, st, d_ in b['items']:
            ln = LINES[lid]; s = b['t0'] + st
            txt = clean(ln['text'])
            if ln.get('inner'): txt = f"{{\\i1}}{txt}{{\\i0}}"
            name = f"{{\\c{COL[ln['sp']]}}}{NAMES[ln['sp']]}{{\\c&H00FFFFFF&}}\\N"
            ev.append(f"Dialogue: 0,{ass_time(s)},{ass_time(s + d_ + 0.1)},Sub,,0,0,0,,{name}{txt}")
    open(path, 'w').write(hdr + '\n'.join(ev) + '\n')


def audio(total):
    n = int((total + 1) * SR)
    voice, music, sfx = (np.zeros(n, np.float32) for _ in range(3))
    A = {}
    def a(k):
        if k not in A: A[k] = pcm(f'{D}/audio/{k}.mp3')
        return A[k]
    def add(buf, x, t, g=1.0):
        i = int(t * SR); x = x[:max(0, n - i)]; buf[i:i + len(x)] += x * g
    for b in SEQ:
        for lid, st, _ in b['items']:
            add(voice, pcm(f'{D}/vo/{lid}.wav'), b['t0'] + st)
        for k, t, g in b.get('sfx', []):
            if isinstance(t, str): t = b['dur'] + float(t[3:])
            add(sfx, a(k), b['t0'] + t, g)
    runs = []
    for b in SEQ:
        if runs and runs[-1][0] == b['music']: runs[-1][2] = b['t0'] + b['dur']
        else: runs.append([b['music'], b['t0'], b['t0'] + b['dur']])
    start = {'m_tense': 20.0, 'm_romance': 30.0}
    for k, s, e in runs:
        if not k: continue
        src = a(k); ln = int((e - s + 0.8) * SR); p0 = int(start[k] * SR)
        x = src[(np.arange(ln) + p0) % len(src)].copy(); start[k] += e - s
        f = int(0.4 * SR); x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f)
        add(music, x, max(0, s - 0.4))
    rms = lambda x: np.sqrt((x[np.abs(x) > 1e-4] ** 2).mean())
    voice *= 0.18 / rms(voice); music *= 0.07 / rms(music)
    fr = SR // 100; m = len(voice) // fr
    act = (np.abs(voice[:m * fr]).reshape(m, fr).max(1) > 0.02).astype(np.float32)
    act = np.clip(np.convolve(act, np.ones(30) / 30, 'same') * 2, 0, 1)
    env = np.pad(np.repeat(1 - 0.6 * act, fr), (0, n - m * fr), constant_values=1)
    mix = voice + music * env + sfx * 0.25
    mix *= min(1, 0.98 / np.abs(mix).max())
    mix.astype(np.float32).tofile(f'{OUT}/mix.f32')


def main():
    total = plan()
    print(f'süre: {total:.1f}s')
    segs = []
    for b in SEQ:
        p = f"{OUT}/{b['i']:02d}.mp4"; seg(b, p); segs.append(p)
    open(f'{OUT}/list.txt', 'w').write(''.join(f"file '{s}'\n" for s in segs))
    run(['ffmpeg', '-nostdin', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', f'{OUT}/list.txt', '-c', 'copy', f'{OUT}/video.mp4'])
    write_ass(f'{OUT}/subs.ass')
    audio(total)
    run(['ffmpeg', '-nostdin', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', f'{OUT}/mix.f32',
         '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', str(SR), f'{OUT}/mix.wav'])
    out = f'{D}/the-wrong-car-bolum-3-shorts.mp4'
    run(['ffmpeg', '-nostdin', '-y', '-v', 'error', '-i', f'{OUT}/video.mp4', '-i', f'{OUT}/mix.wav', '-vf', f'ass={OUT}/subs.ass',
         '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p',
         '-c:a', 'aac', '-b:a', '160k', '-ac', '2', '-movflags', '+faststart', '-t', f'{total:.3f}', out])
    print('OK', out, dur(out))


if __name__ == '__main__':
    main()
