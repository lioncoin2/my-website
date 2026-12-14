#!/usr/bin/env python3
"""Cut retimed frame sequences from screen recordings for the ad template.
Usage: python3 -I extract_clips.py <project_dir>
Reads <project_dir>/ad.config.js (window.AD = {...}); for every segment
{name, file, a, b, dur} writes <project_dir>/seg/<name>/0001.jpg... at AD.fps,
playing source range [a,b] in `dur` seconds, then writes seg/counts.js.
Why the filter chain is `fps=60,trim,setpts,fps`: iOS screen recordings are
variable-frame-rate (no frames while the screen is static), so trimming before
resampling can return ZERO frames; and input -ss seeks inaccurately on HEVC."""
import json, os, re, subprocess, sys
proj = sys.argv[1]
src = open(os.path.join(proj, 'ad.config.js'), encoding='utf-8').read()
cfg = json.loads(re.search(r'window\.AD\s*=\s*(\{.*\})\s*;?\s*$', src, re.S).group(1))
fps = cfg.get('fps', 30); counts = {}
for s in cfg['segments']:
    d = os.path.join(proj, 'seg', s['name']); os.makedirs(d, exist_ok=True)
    for f in os.listdir(d): os.remove(os.path.join(d, f))
    sp = (s['b'] - s['a']) / s['dur']; n = round(s['dur'] * fps)
    vf = f"fps=60,trim=start={s['a']}:end={s['b']+0.2},setpts=(PTS-STARTPTS)/{sp},fps={fps}"
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', s['file'], '-vf', vf, '-frames:v', str(n),
                    '-q:v', '2', os.path.join(d, '%04d.jpg')], check=True)
    counts[s['name']] = len(os.listdir(d))
    flag = '' if counts[s['name']] == n else '  <-- fewer frames than requested (render clamps to last frame)'
    print(f"{s['name']}: {counts[s['name']]}/{n}{flag}")
open(os.path.join(proj, 'seg', 'counts.js'), 'w').write('window.CNT=' + json.dumps(counts) + ';\n')
