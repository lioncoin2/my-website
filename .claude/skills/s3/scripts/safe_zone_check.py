"""Overlay platform UI danger zones on frames of a finished vertical ad.

Usage: python3 -I safe_zone_check.py VIDEO OUT.png [--every 1.0] [--zones meta,tiktok]
Writes a contact sheet (one frame per --every seconds) with the danger zones
shaded red (Meta Reels ads) and outlined cyan (TikTok). Look at the sheet: any
text, face, logo, price or phone number inside a shaded band is a defect.

Zone sizes (as fractions of a 1080x1920 frame) are third-party measurements,
not official pixel specs, and they disagree; checked 2026-12-20:
  meta:   top 14%, bottom 35%, sides 6%  - widely attributed to Meta's Ads Guide
          for Reels ads (e.g. lilachbullock.com, adnabu.com); not confirmed on a
          Meta page. Organic Reels have smaller overlays; ads are stricter.
  tiktok: top 240 px, bottom 660 px, sides 120 px - attributed to TikTok's
          in-feed ad safe-zone file (manypixels.co); other guides give less.
Re-check the current Meta Ads Guide / TikTok ad specs before relying on them.
Also reports, per zone, the share of sampled frames whose band differs strongly
from that frame's median colour - a rough hint, not proof, that something sits there.
"""
import subprocess, sys, os, tempfile
from PIL import Image, ImageDraw, ImageStat

ZONES = {  # (top, bottom, side) as fractions of height/height/width
    'meta': (0.14, 0.35, 0.06),
    'tiktok': (240 / 1920, 660 / 1920, 120 / 1080),
}

def main():
    a = sys.argv[1:]
    if len(a) < 2:
        sys.exit(__doc__)
    video, out = a[0], a[1]
    every = float(a[a.index('--every') + 1]) if '--every' in a else 1.0
    names = a[a.index('--zones') + 1].split(',') if '--zones' in a else ['meta', 'tiktok']
    tmp = tempfile.mkdtemp()
    subprocess.run(['ffmpeg', '-v', 'error', '-i', video, '-vf', f'fps=1/{every},scale=270:480',
                    f'{tmp}/f_%04d.png'], check=True)
    files = sorted(os.listdir(tmp))
    if not files:
        sys.exit('no frames')
    W, H = 270, 480
    cols = 8
    rows = (len(files) + cols - 1) // cols
    sheet = Image.new('RGB', (cols * W, rows * H), 'black')
    busy = {n: 0 for n in names}
    for i, fn in enumerate(files):
        im = Image.open(f'{tmp}/{fn}').convert('RGB')
        med = ImageStat.Stat(im).median
        for n in names:
            t, b, s = ZONES[n]
            for box in [(0, 0, W, int(t * H)), (0, int((1 - b) * H), W, H)]:
                st = ImageStat.Stat(im.crop(box))
                if max(abs(st.mean[c] - med[c]) for c in range(3)) > 40 or max(st.stddev) > 45:
                    busy[n] += 1
                    break
        ov = Image.new('RGBA', (W, H), (0, 0, 0, 0))
        d = ImageDraw.Draw(ov)
        if 'meta' in names:
            t, b, s = ZONES['meta']
            for r in [(0, 0, W, t * H), (0, (1 - b) * H, W, H), (0, 0, s * W, H), ((1 - s) * W, 0, W, H)]:
                d.rectangle(r, fill=(255, 0, 0, 70))
        if 'tiktok' in names:
            t, b, s = ZONES['tiktok']
            d.rectangle((s * W, t * H, (1 - s) * W, (1 - b) * H), outline=(0, 255, 255, 255), width=2)
        im = Image.alpha_composite(im.convert('RGBA'), ov).convert('RGB')
        ImageDraw.Draw(im).text((4, 4), f'{i * every:.0f}s', fill='yellow')
        sheet.paste(im, ((i % cols) * W, (i // cols) * H))
    sheet.save(out)
    print(f'frames={len(files)} sheet={out}')
    for n in names:
        print(f'{n}: frames with something in top/bottom band: {busy[n]}/{len(files)}')

if __name__ == '__main__':
    main()
