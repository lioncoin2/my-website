# Hook meter (checked 2026-12-20)

Scores how strong the first seconds of an ad are, **before** it runs, then checks the score against the real hook rate **after** it runs. Use it on every reference video (step 1), every hook variant (step 3) and every result (step 5).

Be honest about what it is: no published study validates a pre-launch hook rubric against hook rate (searched 2026-12-20; vendor graders publish no method). So the score is a structured judgement, and the real verdict is the hook rate. The calibration section is what turns it into a meter that fits *this* user's audience over time.

## 1. Measure (script)
`python3 -I scripts/hook_meter.py VIDEO OUT_DIR` → JSON signals + `hook_frames.png` (first 3 s at 6 fps). Look at the frames.

## 2. Score (Claude, from the frames + transcript + safe-zone sheet)
Score each item 0 / half / full. Total 100.

| # | Item | Points | What full marks look like | Basis |
|---|---|---|---|---|
| 1 | **Clear in 3 s without sound** | 20 | By 3.0 s a muted viewer knows the topic/problem/product from on-screen text or image | TikTok's own guidance: introduce the proposition in the first 3 s (2-6 s windows also cited); several Meta guides say most viewers watch muted |
| 2 | **First frame is not empty** | 15 | Frame 0 already shows the subject or a bold line; no logo intro, fade-in from black, or plain background | Vendor guidance: motion/contrast/face in frame 1; logo intros look like ads. Signal: `first_frame_detail`, frames 0-0.33 s |
| 3 | **Movement / change in second 1** | 10 | Something moves or changes in the first second | Autoplay feeds stop on scroll; signals `motion_0_1s`, `looks_static` |
| 4 | **Speaks to one person's pain or want** | 15 | The viewer recognises themselves (a question or statement about their exact situation) | Common hook types in practitioner guides: problem-first, question, POV |
| 5 | **Open loop the body pays off** | 15 | Creates a question/curiosity the next seconds answer — and the ad really answers it | Curiosity hooks (searchengineland.com/high-performing-social-ads-curiosity-482756); an unpaid promise is clickbait and hurts trust |
| 6 | **Voice starts at once** | 10 | Speech starts ≤ 0.5 s (if the ad has voice) | Signal `speech_start_s`; dead air at the start wastes the window |
| 7 | **Reads like a person, not copy** | 10 | Short, spoken, the audience's dialect; ≤ ~7 words on screen at once | Practitioner guides: human-sounding hooks beat ad copy (vendor claim, unverified) |
| 8 | **Inside the safe zone** | 5 | Hook text and subject inside the paid-ad zone | `safe_zone_check.py` |

Grade: **80-100 strong · 60-79 okay · below 60 rework before spending.** Always give the 1-2 changes that would add the most points, written as a concrete new hook line + first-frame description.

Report format:
```
Hook score: 72/100 (okay) — heuristic, not a prediction
1 Clear muted 20/20 · 2 First frame 7/15 · 3 Motion 10/10 · 4 Pain 15/15 · 5 Loop 8/15 · 6 Voice 10/10 · 7 Human 10/10 · 8 Safe zone 0/5
Biggest fixes: ...
```

## 3. Calibrate against real results
- Write the pre-launch score in the `Hook score` column of `library/results.md` *before* results arrive, so it can't be bent to fit them.
- When the ad has run, compare with its hook rate (3-s plays ÷ impressions, `references/meta-results.md`). Vendor context: Meta average ~25% (Billo, 2026, 88k sales video ads); the user's own average matters more.
- After about 10 scored ads with results, check whether higher scores went with higher hook rates (rank order is enough). If an item never moves hook rate for this audience, lower its weight; if a pattern keeps winning that the rubric misses, add an item. Write the change and the evidence at the bottom of this file, dated.
- Hook rate only says people stopped. A hook that stops the wrong people (high hook rate, few sales) is a weak hook for this business — note it.

## Sources
- TikTok Creative Codes (first 6 s for the hook): ads.tiktok.com/business/library/Creative_Codes_ENG.pdf
- TikTok Creative Center tips (first 2-3 s for recall): ads.tiktok.com/business/creativecenter/quicktok/online/5_creative_tips/pc/en
- 3-second / muted guidance (vendor): wordstream.com/blog/ws/2023/12/08/facebook-video-ads, coinis.com/how-to/first-3-seconds-facebook-video-ad
- Hook rate definition and benchmark: billo.app/blog/hook-rate/, motionapp.com/library/glossary/thumbstop-rate-hook-rate

## Calibration log
(none yet)
