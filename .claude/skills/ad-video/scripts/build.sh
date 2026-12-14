#!/usr/bin/env bash
# One-shot build of a 9:16 ad from a project dir that holds ad.config.js.
# Usage: build.sh <project_dir> <voice.mp3|none> <out.mp4> [preview t1,t2,...]
#  - with "preview <times>": renders only those frames + a contact sheet (fast check, no encode)
set -euo pipefail
P=$(cd "$1" && pwd); V="$2"; OUT="$3"; SKD=$(cd "$(dirname "$0")/.." && pwd)
cp -n "$SKD/template/index.html" "$P/index.html" 2>/dev/null || true
mkdir -p "$P/fonts" && cp -n "$SKD/template/fonts/"* "$P/fonts/" 2>/dev/null || true
python3 -I "$SKD/scripts/extract_clips.py" "$P"
if [ "${4:-}" = "preview" ]; then
  rm -rf "$P/_preview"; node "$SKD/scripts/shoot.js" "$P/index.html" "$P/_preview" preview "$5"
  NP=$(ls "$P/_preview" | wc -l); ROWS=$(( (NP+7)/8 ))
  ffmpeg -v error -y -pattern_type glob -i "$P/_preview/*.png" -vf "scale=270:-1,tile=8x$ROWS" -frames:v 1 "$OUT"
  echo "contact sheet: $OUT"; exit 0
fi
DUR=$(node -e "global.window={};require('$P/ad.config.js');console.log(window.AD.duration)")
python3 -I "$SKD/scripts/mix_audio.py" "$P" "$V" "$P/_mix.wav"
rm -rf "$P/_frames"; node "$SKD/scripts/shoot.js" "$P/index.html" "$P/_frames" full
FPS=$(node -e "global.window={};require('$P/ad.config.js');console.log(window.AD.fps||30)")
ffmpeg -v error -y -framerate "$FPS" -i "$P/_frames/%04d.png" -i "$P/_mix.wav" \
  -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
  -af "loudnorm=I=-14:TP=-1.5:LRA=11" -ar 48000 -c:a aac -b:a 192k -t "$DUR" -movflags +faststart "$OUT"
ROWS=$(python3 -c "import math;print(math.ceil($DUR*2/18))")
ffmpeg -v error -y -i "$OUT" -vf "fps=2,scale=120:-1,tile=18x$ROWS" -frames:v 1 "${OUT%.mp4}_sheet.png"
echo "done: $OUT  (sheet: ${OUT%.mp4}_sheet.png)"
