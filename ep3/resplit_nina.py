#!/usr/bin/env python3
"""Nina VO'sunu yeni sesle (Ece) böl: vo_raw_ece/<batch>.mp3 + word timings -> vo/<line>.wav"""
import json, re, glob, subprocess, numpy as np, sys
D = '/home/user/the-wrong-car/ep3'
SR = 44100
sess = dict(l.split() for l in open(f'{D}/vo_sessions_nina_ece.txt'))
batches = {b['id']: b for b in json.load(open(f'{D}/batches.json'))}
# word timings from tool outputs
txt = ''
for f in ['/root/.claude/projects/-home-user/f0fccb21-d456-50b2-ba0c-1cd96e4df1f2.jsonl'] + glob.glob('/root/.claude/projects/-home-user/f0fccb21-d456-50b2-ba0c-1cd96e4df1f2/tool-results/*'):
    txt += open(f).read()
dec = json.JSONDecoder()
words = {}
def norm(x): return re.sub(r'\W+', '', x)[:40]
for bid, s in sess.items():
    want = norm(batches[bid]['prompt'])
    for m in re.finditer(re.escape(s), txt):
        i = m.start()
        for key, esc in (('"words":', False), ('\\"words\\":', True)):
            pos = txt.find(key, i, i + 4000)
            if pos == -1: continue
            seg = txt[pos:pos + 30000]
            if esc:
                try: seg = json.loads('"' + seg.split('"', 1)[0] + '"')  # unused
                except Exception: pass
                seg = txt[pos:pos + 30000].replace('\\"', '"').replace('\\\\', '\\')
            k = seg.find('[')
            try: arr, _ = dec.raw_decode(seg[k:])
            except Exception: continue
            if norm(' '.join(w['text'] for w in arr)) == want:
                words[bid] = arr; break
        if bid in words: break
missing = [b for b in sess if b not in words]
print('words missing:', missing)
if missing: sys.exit(1)
json.dump(words, open(f'{D}/vo_words_nina_ece.json', 'w'), ensure_ascii=False)
cuts = json.load(open(f'{D}/vo_cuts.json'))
for bid, ws in words.items():
    a = np.frombuffer(subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', f'{D}/vo_raw_ece/{bid}.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32)
    # segments between [long pause]
    segs, cur, tag = [], [], None
    for w in ws:
        t = w['text']
        if tag is None and t.startswith('['):
            tag = t
        elif tag is not None:
            tag += ' ' + t
        else:
            cur.append(w); continue
        if tag.endswith(']'):
            if tag.startswith('[long pause'):
                segs.append(cur); cur = []
            tag = None
    segs.append(cur)
    segs = [s for s in segs if s]
    files = batches[bid]['files']
    assert len(segs) == len(files), (bid, len(segs), len(files))
    env = np.convolve(np.abs(a), np.ones(441) / 441, 'same')
    thr = 0.04 * env.max()
    bounds = []
    for s in segs:
        st, en = s[0]['start'], s[-1]['end']
        i0, i1 = int(st * SR), min(len(a), int(en * SR))
        # extend start back / end forward to silence
        while i0 > 0 and env[i0] > thr and (st * SR - i0) < 0.3 * SR: i0 -= 64
        while i1 < len(a) - 1 and env[i1] > thr and (i1 - en * SR) < 0.5 * SR: i1 += 64
        i0 = max(0, i0 - int(0.05 * SR)); i1 = min(len(a), i1 + int(0.12 * SR))
        bounds.append([i0, i1])
    for k in range(len(bounds) - 1):
        if bounds[k][1] > bounds[k + 1][0]:
            lo, hi = sorted([bounds[k + 1][0], bounds[k][1]])
            c = lo + int(np.argmin(env[lo:hi + 1]))
            bounds[k][1] = c; bounds[k + 1][0] = c
    for lid, (i0, i1) in zip(files, bounds):
        x = a[i0:i1].copy()
        f = min(int(0.02 * SR), len(x) // 4); x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f)
        subprocess.run(['ffmpeg', '-nostdin', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', f'{D}/vo/{lid}.wav'], input=x.tobytes(), check=True)
        cuts[lid] = [bid + '_ece', i0 / SR, i1 / SR]
        print(lid, round(i1 / SR - i0 / SR, 2))
json.dump(cuts, open(f'{D}/vo_cuts.json', 'w'), indent=0)
