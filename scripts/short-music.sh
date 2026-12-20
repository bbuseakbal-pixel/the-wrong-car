#!/bin/bash
# Shorts sesini yeniden kurar: müziksiz ses (konuşma+efekt) + yeni müzik, konuşmada otomatik kısılma.
# short-music.sh <dry.wav> <muzik.mp3> <video.mp4 (görüntü kaynağı)> <çıktı.mp4>
set -e
DRY=$1; MUS=$2; VID=$3; OUT=$4
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$DRY"); FO=$(python3 -c "print(round($D-1.0,2))")
ffmpeg -nostdin -y -v error -i "$VID" -i "$DRY" -stream_loop -1 -i "$MUS" -filter_complex "\
[1:a]aresample=48000,asplit[d1][key];\
[2:a]aresample=48000,volume=0.32,atrim=0:$D,afade=t=in:st=0:d=0.5,afade=t=out:st=$FO:d=1.0[m];\
[m][key]sidechaincompress=threshold=0.02:ratio=6:attack=40:release=500[mduck];\
[d1][mduck]amix=inputs=2:normalize=0,alimiter=limit=0.95[a]" \
 -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 160k -t "$D" -movflags +faststart "$OUT"
