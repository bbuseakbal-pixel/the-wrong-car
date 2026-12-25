#!/usr/bin/env python3
"""vo_raw/<batch>.mp3 + kelime zamanları -> vo/<satır>.wav"""
import json, re, glob, subprocess, numpy as np
D = '/home/user/the-wrong-car/ep4'; SR = 44100
batches = {b['id']: b for b in json.load(open(f'{D}/batches.json'))}
def norm(x): return re.sub(r'\W+', '', x)
words = {}
for f in glob.glob(f'{D}/vo_raw/status_*.json'):
    for m in json.load(open(f))['media']:
        for bid, b in batches.items():
            if norm(m['prompt']) == norm(b['prompt']): words[bid] = m['words']
json.dump(words, open(f'{D}/vo_words.json', 'w'), ensure_ascii=False)
print('missing', [b for b in batches if b not in words])
cuts = {}
for bid, ws in words.items():
    a = np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-i',f'{D}/vo_raw/{bid}.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout, np.float32)
    segs, cur, tag = [], [], None
    for w in ws:
        if w.get('type','word') != 'word': continue
        t = w['text']
        if tag is None and t.startswith('['): tag = t
        elif tag is not None: tag += ' ' + t
        else: cur.append(w); continue
        if tag.endswith(']'):
            if tag.startswith('[long pause'): segs.append(cur); cur = []
            tag = None
    segs.append(cur); segs = [s for s in segs if s]
    files = batches[bid]['files']
    if len(segs) != len(files): print('!! MISMATCH', bid, len(segs), len(files)); continue
    env = np.convolve(np.abs(a), np.ones(441)/441, 'same'); thr = 0.04*env.max()
    bounds = []
    for s in segs:
        st, en = s[0]['start'], s[-1]['end']
        i0, i1 = int(st*SR), min(len(a)-1, int(en*SR))
        while i0 > 0 and env[i0] > thr and (st*SR-i0) < 0.3*SR: i0 -= 64
        while i1 < len(a)-1 and env[i1] > thr and (i1-en*SR) < 0.5*SR: i1 += 64
        i0 = max(0, i0-int(0.05*SR)); i1 = min(len(a), i1+int(0.12*SR)); bounds.append([i0, i1])
    for k in range(len(bounds)-1):
        if bounds[k][1] > bounds[k+1][0]:
            lo, hi = sorted([bounds[k+1][0], bounds[k][1]]); c = lo+int(np.argmin(env[lo:hi+1]))
            bounds[k][1] = c; bounds[k+1][0] = c
    for lid, (i0, i1) in zip(files, bounds):
        x = a[i0:i1].copy(); f = min(int(0.02*SR), len(x)//4)
        x[:f] *= np.linspace(0,1,f); x[-f:] *= np.linspace(1,0,f)
        subprocess.run(['ffmpeg','-nostdin','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-',f'{D}/vo/{lid}.wav'],input=x.tobytes(),check=True)
        cuts[lid] = [bid, i0/SR, i1/SR]
json.dump(cuts, open(f'{D}/vo_cuts.json','w'), indent=0)
print(len(cuts), 'lines; total', round(sum(c[2]-c[1] for c in cuts.values()),1), 's')
