"""Measure the first seconds of a video ad: the part of the hook a script can measure.

Usage: python3 -I hook_meter.py VIDEO OUT_DIR [--secs 3]
Writes OUT_DIR/hook_frames.png (first --secs seconds at 6 fps, numbered) and
prints JSON with measured signals. Claude then judges the rest with
references/hook-meter.md and gives the final score.

Signals (all heuristics, none validated against hook rate):
  first_frame_detail   0-1, how much is in frame 0 (blank/plain intro ~0)
  motion_0_1s          0-1, mean change between frames in the first second
  cuts_in_window       hard cuts inside the window
  first_cut_s          time of the first hard cut (None = none)
  speech_start_s       when sound first rises above silence (None = silent / no audio)
  looks_static         True if nothing much moves in the first second
"""
import json, os, subprocess, sys, tempfile
from PIL import Image, ImageChops, ImageFilter, ImageStat, ImageDraw

def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True)

def main():
    a = sys.argv[1:]
    if len(a) < 2:
        sys.exit(__doc__)
    video, out = a[0], a[1]
    secs = float(a[a.index('--secs') + 1]) if '--secs' in a else 3.0
    os.makedirs(out, exist_ok=True)
    tmp = tempfile.mkdtemp()
    run(['ffmpeg', '-v', 'error', '-i', video, '-t', str(secs), '-vf', 'fps=6,scale=180:320', f'{tmp}/f_%03d.png'])
    files = sorted(os.listdir(tmp))
    if not files:
        sys.exit('could not read frames')
    ims = [Image.open(f'{tmp}/{f}').convert('L') for f in files]

    edges = ims[0].filter(ImageFilter.FIND_EDGES)
    first_detail = min(1.0, ImageStat.Stat(edges).mean[0] / 25)
    diffs = [ImageStat.Stat(ImageChops.difference(ims[i], ims[i + 1])).mean[0] / 255
             for i in range(len(ims) - 1)]
    m1 = diffs[:6]
    motion = min(1.0, (sum(m1) / max(1, len(m1))) / 0.06)

    p = run(['ffmpeg', '-t', str(secs), '-i', video, '-vf', "select='gt(scene,0.3)',showinfo", '-f', 'null', '-'])
    cuts = [float(l.split('pts_time:')[1].split()[0]) for l in p.stderr.splitlines() if 'pts_time:' in l]

    speech = None
    p = run(['ffmpeg', '-t', str(secs + 2), '-i', video, '-af', 'silencedetect=noise=-35dB:d=0.15', '-f', 'null', '-'])
    if 'Audio:' in p.stderr:
        ends = [float(l.split('silence_end:')[1].split()[0]) for l in p.stderr.splitlines() if 'silence_end:' in l]
        starts = [float(l.split('silence_start:')[1].split()[0]) for l in p.stderr.splitlines() if 'silence_start:' in l]
        if starts and starts[0] <= 0.05:
            speech = ends[0] if ends else None
        else:
            speech = 0.0

    cols = 6
    rows = (len(files) + cols - 1) // cols
    sheet = Image.new('RGB', (cols * 180, rows * 320), 'black')
    for i, f in enumerate(files):
        im = Image.open(f'{tmp}/{f}').convert('RGB')
        ImageDraw.Draw(im).text((4, 4), f'{i / 6:.2f}s', fill='yellow')
        sheet.paste(im, ((i % cols) * 180, (i // cols) * 320))
    sheet.save(f'{out}/hook_frames.png')

    res = {
        'window_s': secs,
        'first_frame_detail': round(first_detail, 2),
        'motion_0_1s': round(motion, 2),
        'cuts_in_window': len(cuts),
        'first_cut_s': round(cuts[0], 2) if cuts else None,
        'speech_start_s': None if speech is None else round(speech, 2),
        'looks_static': motion < 0.15 and not cuts,
        'frames': f'{out}/hook_frames.png',
    }
    print(json.dumps(res, indent=1))

if __name__ == '__main__':
    main()
