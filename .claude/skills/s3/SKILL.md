---
name: s3
description: Analyze reference ad videos (reels, TikToks, motion-graphics ads), work out exactly how they were built and why they sell, keep a growing library of winning patterns, and produce new sales-focused ad videos from those patterns (Remotion motion graphics, generated props, real screenshots, synced voiceover). Use this whenever the user sends or links a video and asks to analyze it, break it down, "how was this made", "make one like it", copy a style, judge whether its claims are true, or wants a new ad / reel / motion-graphics video for a product or service — even if they don't say "skill" or "analysis". Also use it when they want to study competitors' ads, make hook variants, score or compare hooks ("is this hook strong?"), or an A/B test of a video ad, or share / ask to pull Meta ad results to learn which patterns sell.
---

# Ad Video Lab

Five jobs: **analyze** a reference → **file** what it teaches in the library → **produce** a new ad that sells → **test** it fairly → **learn** from its real results. Each can also be asked for alone.

The point is sales, not pretty videos. A pattern earns its place in the library when it helps someone stop scrolling, believe the offer and act. Keep that lens in every step.

## Ground rules

- **Don't guess.** If a fact can't be read from the frames, the transcript or a source, say it is unknown. Never invent numbers, screenshots, testimonials or "proof" — fake proof in an ad misleads buyers and gets ads rejected.
- **Facts about platforms (Meta, TikTok, ElevenLabs, ...) come from current sources**, searched now, cited with links. Platforms change faster than training data.
- **The user's offer claims are theirs to confirm.** Before a video states a guarantee, a speed ("instant"), a price or a result, confirm it is true. Keep unconfirmed claims behind a switch (see `guarantee` in the template's `brand.ts`) and say so.
- **Other people's identity stays out.** Blur faces, usernames and names in any customer screenshot. Never reuse another brand's name, handle or logo; recreate the *structure and style* with the user's own brand and wording.
- **Ask before anything that spends money or uploads media to a third party** (generation credits, paid analysis tools, TTS). Local tools come first.

## 1. Analyze a reference video

Run the scripts on the file (keep the download in its own folder; scripts live elsewhere):

```bash
python3 -I scripts/analyze.py VIDEO OUT_DIR          # meta, contact sheets, cuts, pauses, audio
VENV/bin/python -I scripts/transcribe.py OUT_DIR/audio.f32   # words with timestamps
```

Then look at every contact sheet with the Read tool. For motion (how things enter, move, leave, and how scenes change) stills at 1 fps are not enough: pull dense frames around each cut with `select='between(t,A,B)*not(mod(n,2))'` and tile them. Prefer `select=eq(n,N)` for exact frames — `-ss` before `-i` was observed to land on the wrong frame.

For a long or important reference, spawn a reviewer subagent to do a frame-by-frame pass in parallel and hand it the paths; it costs more but catches motion details a single pass misses.

Write the report with `references/analysis-template.md`. The parts that matter most:
1. **Script and structure** — hook, problem, proof, offer, CTA, with times.
2. **Scene table** — start/end, background, text on screen, visual, motion, transition.
3. **Style tokens** — palette, fonts (say "looks like X, unconfirmed" unless known), text treatment, depth, texture.
4. **How it was made** — code motion graphics, AI-generated props, real screenshots, stock, filmed — and which tool could rebuild each part.
5. **Why it sells** (or doesn't) — what each scene does for the viewer.
6. **Claims check** — if the video teaches or promises something, verify it against sources (`references/claims-check.md`) and grade each claim: correct / simplified / wrong / unverifiable.
7. **What to steal** — 3-5 concrete, reusable moves.
8. **Hook score** — run the hook meter (`references/hook-meter.md`) and give the score with its breakdown.

For competitors, start from the Ad Library instead of a file the user sent: see `references/competitor-research.md` (the Meta connector may return few commercial ads outside the EU; the user can screen-record from the Ad Library instead).

## 2. File it in the library

Append one entry to `library/patterns.md` per analyzed video, in the format at the top of that file. Tag each pattern so it can be found later (hook type, proof type, visual device, CTA). When the user shares real ad results, add a row to `library/results.md` linking the video to the patterns it used — this is how the library learns which patterns sell for *this* user rather than which look nice. Before producing a new ad, read both files and pick patterns with the best evidence.

## 3. Produce a new ad

1. **Brief.** Product/service, audience, the one action wanted, the true claims, brand name/handle/contact. If `brands/<brand>.ts` exists, start from it; if not, create it from `brands/_example.ts` with the user's confirmed details, so the next video starts there. Confirm anything unclear.
2. **Script.** Write in the audience's dialect. Pick a hook and structure from the library. Size it to the length: the one voiceover measured so far (Iraqi ElevenLabs voice) ran ~2 words/s (78 words in 39 s), so aim for ~55-65 words for 30 s and ~75-85 for 40 s; time the recorded voice and adjust. Every line should earn a distinct visual.
3. **Assets.** Prompts for props (generate on a plain light background so they cut out cleanly), the user's real screenshots (blurred), and anything else. Check outputs and pick the closest to the reference.
4. **Voiceover.** If the user makes it in ElevenLabs, give the script plus settings and read `references/voiceover.md` (voice choice drives dialect; pauses with "..."; spell handles and numbers out).
5. **Build** with Remotion from `assets/remotion-template/` (a complete worked example: scene components, transitions, text and box animations, watermark, timeline). Follow `references/production-rules.md` — every rule there comes from a defect actually shipped and fixed.
6. **Sync to the voice.** Transcribe the final voiceover (`--json public/captions.json` for word captions), cut scenes at silence ends, and set each on-screen line's entrance to the frame its word is spoken. Add `src/Captions.tsx` when the concept suits captions.
7. **Variants.** Unless the user wants one file, render 3 hook variants with an identical body (`references/variants-testing.md`), and suggest one genuinely different concept for later. Score every hook with the hook meter (`references/hook-meter.md`) — on the script and storyboard before building, and on the render after — and rework any hook under 60 before it goes out.
8. **QA before sending.** Run `scripts/blink_check.py` (must report zero `blink` lines) and `scripts/safe_zone_check.py` (look at its sheet; paid ads use the stricter Meta zones), view a contact sheet of every scene at full resolution, and verify that visuals never contradict the words (e.g. "we recovered it" over an "account disabled" screen).
9. **Deliver** the MP4s with a short list of what changed, what is still missing, and anything unverified.

## 4. Test fairly

Several ads in one ad set is not a test. Propose a Meta A/B test (one variant per cell, judged on purchases or cost per result) with the exact setup — it spends money, so create it only after the user says yes. Details in `references/variants-testing.md`.

## 5. Learn from results

When ads have run, compare each ad's real hook rate with the hook score it got before launch (calibration, `references/hook-meter.md`). Pull their numbers (Meta connector, read-only) with `references/meta-results.md`: hook rate, hold rate, frequency, cost per purchase. Add rows to `library/results.md`, update each pattern's "Evidence it sells", and flag fatigued ads with a proposed new concept. Judge on sales, not messages or views.

## Reference files

- `references/analysis-template.md` — report format for step 1.
- `references/claims-check.md` — how to verify what a video teaches or promises.
- `references/production-rules.md` — Remotion build rules, render settings, QA.
- `references/voiceover.md` — ElevenLabs script and settings guidance (sourced, dated).
- `references/meta-results.md` — pulling results from Meta, hook/hold rate formulas, fatigue signs.
- `references/competitor-research.md` — Ad Library research and its limits.
- `references/variants-testing.md` — hook variants, creative diversity, fair A/B tests.
- `brands/` — one brand kit per brand (`_example.ts` is the format).
- `scripts/safe_zone_check.py` — overlays Meta/TikTok UI zones on frames of a render.
- `references/hook-meter.md` + `scripts/hook_meter.py` — hook strength score (0-100) before launch, calibrated against real hook rate after.
- Remotion's official skills (`remotion-best-practices` and friends), if installed in this repo, are the reference for Remotion APIs; this skill's rules win where they conflict for this workflow (e.g. `--concurrency=1`).
- `library/patterns.md`, `library/results.md` — the growing library.
- `assets/remotion-template/` — the worked example project (copy, then edit `brand.ts` and the scenes).
