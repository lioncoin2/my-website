# Build pipeline (technical reference)

Everything renders in this container: Chromium + Playwright (preinstalled), ffmpeg, Python 3 with numpy and PIL.
faster-whisper is optional and only used for word timings.

## Project layout

```
<project>/
  ad.config.js     # window.AD = { ...strict JSON... };  (scripts parse it as JSON: double quotes, no comments)
  index.html       # copied from template/ by build.sh
  fonts/           # copied from template/fonts (Cairo 700/900 + Lalezar, OFL)
  seg/<name>/0001.jpg...   # written by extract_clips.py
  seg/counts.js    # frames actually extracted per segment (the renderer clamps to these)
```

## Commands

```bash
SK=.claude/skills/ad-video/scripts
python3 -I $SK/align_voice.py voice.mp3                     # silences + word times -> cut points
bash $SK/build.sh <project> none sheet.png preview 0,1,3,6  # fast contact sheet, no encode
bash $SK/build.sh <project> voice.mp3 out.mp4               # full render + mix + encode + sheet
```

Output: H.264 CRF 18, yuv420p, bt709 tags, 30 fps, 1080x1920, AAC 192k 48 kHz, loudnorm I=-14 TP=-1.5, +faststart.

## ad.config.js schema

```jsonc
{
 "fps": 30, "duration": 17.8,
 "cams": {"ui": [1.5, 294, 640]},        // [scale, srcCenterX, srcCenterY]: that source point lands at screen center
 "segments": [{
   "name": "hook", "file": "/abs/rec.mp4",
   "a": 22.0, "b": 22.2,                 // source range in seconds
   "start": 0, "dur": 0.75,              // where it sits in the ad; speed = (b-a)/dur
   "cam": "ui",
   "punch": 0.05,                        // optional slow push-in over the segment
   "zoomTo": {"cam": "poster", "at": 0.7, "dur": 0.5},   // optional zoom mid-segment
   "hardCut": true                       // optional: no 0.35s camera ease from the previous segment
 }],
 "end": {"start": 9.75, "seg": "hook", "cam": "poster", "scale": 1.1},  // blurred frozen frame behind cards
 "flashes": [3.15],
 "captions": [{"start": 0, "end": 0.75, "pos": "low", "lines": [{"text": "...", "style": "y"}]}],  // style: w (default) | y | r
 "highlights": [{"start": 9.9, "end": 11.95, "boxes": [{"top": 520, "height": 200}]}],  // screen px
 "cards": [{"start": 9.75, "end": 14.3, "items": [
     {"text": "...", "cls": "per|old|new|btn|sub", "at": 0.05, "strikeAt": 2.5, "pulse": true},
     {"img": "logo.svg", "at": 0}]}],
 "audio": {"bpm": 128, "fadeAt": 17.1, "whoosh": [], "boom": [], "pop": [], "ding": [[3.2, 1318]], "tick": []}
}
```

## Camera math for phone screen recordings

- Typical sources: 588x1280 (compressed in transit) or 1320x2868 (sent as a file).
- Fill the full height of a 588x1280 source: scale 1.5, center (294, 640).
- Fill the full width of a 1320x2868 source: scale 0.818. Any center y between 1173 and 1695 keeps the frame filled.
- To fill the frame with a 9:16 region of width w: scale = 1080 / w.
- Find bounds with numpy on one frame. For example, an app canvas is the brighter rectangle, and a purple poster is the pixels where B>120, R>60 and G<90.

## Pitfalls already hit (do not repeat)

1. **Variable frame rate.** iOS recordings have no frames while the screen is static. Always use `fps=60` before `trim`, or a segment comes out with 0 frames. Input `-ss` on HEVC also lands on the wrong frame.
2. **Fewer frames than requested.** When a segment has fewer frames than requested, a missing JPG renders as a black frame. The renderer clamps to `seg/counts.js`, so always run `extract_clips.py` before shooting.
3. **RTL bidi.** A line that starts with و followed by digits renders reversed ("120و"). Rephrase, for example "120 فريم بالثانية". Latin + "!" at the end of an RTL line shows as "!ChatGPT", so drop the "!". Check every caption in the contact sheet.
4. **RTL overflow.** Overflow scrolls the page sideways. `#stage` has `overflow:hidden` and shoot.js calls `scrollTo(0,0)` before every frame.
5. **Blur on the first frame.** Frame 0 must be sharp and fully drawn. The frame-0 caption has no pop-in. Never fade in from black.
6. **Compressed uploads.** Recordings sent as chat video come out at about 588 px wide. Ask the user to send them as a file, which keeps the full resolution.
7. **Privacy.** Never show gallery pickers, account names, emails or phone numbers. Cut around them, or blur if unavoidable.
8. **Captions over the subject.** Use `pos: "low"` (top 1040px) when the top of the frame holds the key visual, such as a poster title.
9. **Bottom 35% (y > 1248).** Meta/TikTok UI covers it. Keep text and CTAs above it.
10. **Speech-to-text.** Whisper mis-hears Iraqi dialect. Use it for timing only. Silence ends from silencedetect are the most reliable line starts.
11. **Image generation with Arabic text.** ChatGPT Images rendered "15 ألف بالشهر" correctly in December 2026. Still verify every generated image, and keep the Arabic text short.
12. **Keying.** Keying a yellow background damages gold or yellow subjects. Keep their background, or key by the green channel only for green screens.
