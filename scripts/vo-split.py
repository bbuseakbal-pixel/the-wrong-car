"""ElevenLabs toplu seslendirmeyi ([long pause] ile ayrılmış) repliklere böler.
Kullanım: python3 scripts/vo-split.py batches.json raw_dir out_dir
Her batch için raw_dir/<id>.mp3 okunur, en uzun N-1 sessizlikten kesilir,
out_dir/<dosya>.wav olarak (baş/son sessizlik kırpılmış, -16 LUFS) yazılır."""
import json, re, subprocess, sys, os
batches = json.load(open(sys.argv[1])); raw, out = sys.argv[2], sys.argv[3]
os.makedirs(out, exist_ok=True)
def dur(f):
    return float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f]).decode())
for b in batches:
    src = f"{raw}/{b['id']}.mp3"
    if not os.path.exists(src): continue
    n = len(b["files"]); total = dur(src)
    log = subprocess.run(["ffmpeg","-i",src,"-af","silencedetect=noise=-38dB:d=0.18","-f","null","-"],capture_output=True,text=True).stderr
    st = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", log)]
    en = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", log)]
    if b.get("cuts"):  # ElevenLabs kelime zamanlarından verilen kesim noktaları
        cuts = [0.0] + b["cuts"] + [total]; gaps = "kelime-zamanı"
    else:
        sil = [(s, e) for s, e in zip(st, en) if s > 0.15 and e < total - 0.1]
        sil = sorted(sorted(sil, key=lambda x: x[1]-x[0], reverse=True)[:n-1])
        if len(sil) < n-1:
            print("UYARI", b["id"], "sessizlik yetersiz", len(sil), n-1); continue
        cuts = [0.0] + [(s+e)/2 for s, e in sil] + [total]
        gaps = [round(e-s,2) for s, e in sil]
    for i, f in enumerate(b["files"]):
        a, z = cuts[i], cuts[i+1]
        af = ("silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.04,areverse,"
              "silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.1,areverse,"
              "loudnorm=I=-16:TP=-1.5:LRA=11,apad=pad_dur=0.05")
        subprocess.run(["ffmpeg","-y","-v","error","-ss",f"{a:.3f}","-to",f"{z:.3f}","-i",src,"-af",af,"-ar","48000","-ac","1",f"{out}/{f}.wav"],check=True)
    print(b["id"], n, "kesim boşlukları:", gaps, [round(dur(f"{out}/{f}.wav"),2) for f in b["files"]])
