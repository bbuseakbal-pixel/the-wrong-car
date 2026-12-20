#!/bin/bash
# Dikey Shorts üretir: make-short.sh <kaynak.mp4> <başlangıç sn> <bitiş sn> <cerceve.png> <çıktı.mp4>
set -e
SRC=$1; A=$2; Z=$3; OV=$4; OUT=$5
D=$(python3 -c "print(round($Z-$A,2))"); FO=$(python3 -c "print(round($Z-$A-0.6,2))")
ffmpeg -nostdin -y -v error -ss "$A" -to "$Z" -i "$SRC" -loop 1 -i "$OV" -filter_complex "\
[0:v]fps=30,split[a][b];\
[a]scale=-2:1920,crop=1080:1920,boxblur=28:2,eq=brightness=-0.08:saturation=1.1[bg];\
[b]crop=1440:1080:240:0,scale=1080:810[fg];\
[bg][fg]overlay=0:560[m];[m][1:v]overlay=0:0:shortest=1,fade=t=in:st=0:d=0.3,fade=t=out:st=$FO:d=0.6,format=yuv420p[v];\
[0:a]afade=t=in:st=0:d=0.3,afade=t=out:st=$FO:d=0.6[au]" \
 -map "[v]" -map "[au]" -t "$D" -c:v libx264 -preset medium -crf 21 -c:a aac -b:a 160k -movflags +faststart "$OUT"
