# Production rules (Remotion)

Each rule here fixed a real defect in a shipped draft. The reason is given so you can judge edge cases.

## Setup
- `npm i remotion @remotion/cli @remotion/bundler @remotion/renderer @remotion/transitions@<same version as remotion> react@18 react-dom@18 @fontsource/cairo @fontsource/lalezar`
- Fonts come from `@fontsource/*` (npm), not Google Fonts at render time — the render box may not reach Google.
- Browser: Remotion's own advice is to let it download its bundled browser. Only where that download is blocked (as in some sandboxes), pass `--browser-executable=<chrome path> --chrome-mode=chrome-for-testing` to a preinstalled one.
- License: Remotion is free for individuals and organizations of up to 3 people; bigger companies need a license (remotion.dev/docs/license). Mention it once if the business is larger.
- Canvas 1080x1920 @30 fps. For quick previews use `--scale=0.5`; other scales can give non-integer heights and the encoder refuses them.

## Render
- **Render with `--concurrency=1`.** Parallel renders dropped parts of frames (cards blinking, a circle torn in half, half a folder missing) while single stills were fine. It costs ~2.5 min for 40 s at 1080p.
- **Set `filter: 'none'` once an entrance finishes**, not `blur(0px)`, and avoid CSS 3D (`perspective`, `rotateY`) on many layers; both were linked to the dropped frames.
- **Gate:** `python3 -I scripts/blink_check.py out.mp4` must print no `blink` lines.

## Timeline
- Scenes are `TransitionSeries.Sequence`s. Give the outgoing scene the extra transition frames (`len = d + (next has transition ? T : 0)`) so scene *starts* stay where the voice needs them, and allow `t: 'cut'` with no transition element.
- **Don't fade between scenes that both have text** — it double-exposes two layouts. Use slides (from bottom/left/right, ~6 frames, ease-out) or a hard cut.
- **When the same phone/product stays across two scenes, hard-cut** and keep it at the identical position with no zoom, so only background and text change. A slide shows two phones.
- Keep a slow push-in (scale 1→1.03-1.08 over the scene) on scenes without a persistent object, so nothing sits dead.

## Text
- Arabic lines: `direction: rtl`. Lines with no Arabic letters (handles, phone numbers) must switch to `ltr`, and inline handles need `<bdi dir="ltr">` or `\u2066…\u2069`, otherwise "@handle" renders as "handle@".
- Reveal whole lines (slide 80-120 px + blur 14→0 over ~6 frames) or snap; highlight boxes open from a centre line with `clip-path: inset(0 X% 0 X%)`, X 50→0.
- **Time each line to its spoken word** (word timestamps from transcribe.py → frames). Showing a word ~0.3-0.7 s before it is said felt wrong to the user.
- **Safe zones (paid ads are stricter than organic):** for Meta Reels ads keep text, faces, logos, prices and phone numbers inside y 270-1250 and x 65-1015 (of 1080x1920: top 14%, bottom 35%, sides 6%, widely attributed to Meta's Ads Guide, not confirmed on a Meta page). For organic-only posts y≈150-1670 was enough. Measure including the push-in scale, and run `scripts/safe_zone_check.py`.
- Watermark: faint (opacity ~0.04), small, sparse. A dense bold tile looked cheap.

## Captions
- Transcribe the final voice with `transcribe.py ... --json public/captions.json`, then render `<Captions captions={...} />` from `src/Captions.tsx` (word-by-word, active word highlighted, RTL). Read the JSON with `staticFile` + fetch, or import it.
- Fix misheard words in the JSON by hand before rendering (dialect words are often transcribed as MSA).
- Captions and big kinetic headlines compete; use captions on talking-head / screen-recording concepts, or keep them small and low (still above y 1250 for ads).
- Remotion's official alternative is the Captions elements (`npx remotion elements use ...`, see the `remotion-captions` skill); check its RTL rendering before using it for Arabic.

## Content
- Visuals must match the words line by line. Showing failure screens while saying "we fix it" breaks the story; use the user's real success screenshots there, or ask for them.
- Blur faces, usernames and real names in screenshots (Gaussian on an ellipse/rounded-rect mask; check the crop afterwards — a box placed 20 px off left a username readable).
- Cut out generated props locally first: flood-fill from the borders on a uniform background, plus seed points inside enclosed holes (e.g. a coiled cord); for glass (a magnifier) keep only highlights so it is see-through, then composite a magnified copy of what's under it.

## QA checklist (before sending)
1. blink_check: zero `blink`.
2. Contact sheet of every scene + full-res crops of text: spelling, joins, punctuation side, clipped glyphs, overlaps.
3. Safe zones: `python3 -I scripts/safe_zone_check.py out.mp4 sz.png` and look at the sheet.
4. Each scene start vs voice (exact frames via `select=eq(n,N)`).
5. Story check: does every visual match its line?
