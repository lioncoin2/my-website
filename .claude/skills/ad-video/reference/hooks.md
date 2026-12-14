# Hooks: what the evidence says (research run 2026-12-14)

Tags: [official] = platform docs or platform-commissioned research; [dataset] = large third-party ad dataset; [vendor] = opinion with no disclosed method.

## Ranking by hit rate

Source: Motion 2026 Creative Benchmarks [dataset, M]. Sample: 578,750 Meta creatives, $1.29B spend, Sep 2025–Jan 2026. A "hit" is an ad that spent at least 10x its account's median.
- Caveat: the window includes the Black Friday/Cyber Monday period, which inflates promo hooks.
- Links: https://runneth.com/thumbstop-pulse/creative-benchmarks-2026 and https://runneth.com/library/research/creative-benchmarks-2026/top-hook-tactics

| Rank | Hook | Hit rate | Frame 0 for our offers |
|---|---|---|---|
| 1 | Newness / announcement | 11.37% | "نزلت ميزة جديدة" + the new feature's output on screen. Use only if something is really new. |
| 2 | Price anchor | 10.89% | Official price struck through, our IQD price, "على حسابك" |
| 3 | Urgency | 9.73% | Real deadline only |
| 4 | Offer only (text on plain bg) | 9.29% | Big price + trust line, no face. Text-only assets overall: 11.60% |
| 5 | Offer-first banner | 8.68% | Banner over a demo |
| 6 | Confession | 8.74% | "كنت أدفع ... كل شهر" (Notes-app or face) |
| 7 | Curiosity | 7.77% | Blurred/partial result + "شلون صار هذا بـ...؟" |
| 8 | Bold claim | 7.19% | Risky under misleading-claims rules |
| low | Relatability | 6.85% | Use only as a secondary sticker on a price hook |
| low | Authority | 6.40% | Same |
| low | Direct address / callout | rank 23/25 | Same |

Other format hit rates from the same dataset:
- Demo: 8.11%
- Testimonial: 6.57%
- Bare screen recording: 5.49%, below average. **Never ship a bare screen recording.** Wrap it in an offer banner, a timer, or a voice.

## Platform guidance

**Meta × Toluna Reels study** (Dec 2025) [official, M]. Each figure is the likelihood of an ad ranking in the top 20% for purchase intent:

| Element | Likelihood |
|---|---|
| Product + context (USPs, features) | 5.3x |
| Brand on screen ≤25% of the time | 4.8x |
| Product shown more than once | 2.7x |
| Emojis | 2.5x |
| Speech + music | 2.1x |
| CTA shown and/or spoken | 1.9x |
| Visual and audio hook in the first 1–2s | 1.5x |

Link: https://business.meta.com/news/reels-creative-strategies/

**Meta, other**
- Hook types Meta recommends: value promise, statement of intent, question or invitation.
- Music or voiceover lifts incremental conversions by up to 13%.

**TikTok** [official]
- State the content proposition in the first 3s; the hook must land within 6s.
- 90% of ad-recall impact happens in the first 6s.
- Multiple scenes beat a single shot by 38%.
- On-screen offer/CTA text: +80% conversion. A clear text CTA: +152%.
- Link: https://ads.tiktok.com/help/article/creative-best-practices

**Google ABCD**: fast pacing, tight framing, people, brand early, CTA reinforced by the voice.

## Sound-off design

- The "85% watch muted" figure is a 2016 Facebook-feed stat. Do not quote it for Reels.
- Rule: dual-code everything. Every spoken claim is also on-screen text.
- Arabic cards: 3–6 words each.

## Testing

- Meta clusters ads that look alike, so near-duplicates add nothing. Variants must change the angle, not the wording.
- Per concept: 3–5 hooks on an identical body. Swap only seconds 0–3.
- Kill or keep, in this order:
  1. 3-second view rate.
  2. Cost per conversation started.
  3. Paid conversions per chat.
- Refresh hooks every 2–3 weeks, or sooner when the hook rate drops.
- Only about 5% of ads become winners, so test volume matters.

## No data found

- I found no 2025–26 data on POV, "stop scrolling", ASMR or green-screen hooks. Treat any claim that these are burned or still working as opinion.

## Concept beat sheets (15–20s)

Every concept ends the same way. In the last 3–4s, show a big CTA card ("راسلنا هسه" / "ابعثلنا رسالة") and have the voice say it. The ad uses a Click-to-Message destination.

1. **Price Cards** [evidence: price anchor + offer-first + text-only]
   - 0–1s: the official price slams in and gets struck through, then our IQD price, then "على حسابك".
   - 1–5s: three proof cards (on your own account / activation time / guarantee; only the true ones).
   - 5–12s: a 4s wrapped clip of the real activation or a feature.
   - 12–16s: the accepted wallets, as text.
   - 16–20s: CTA.
2. **Result-first demo** [demo, product ×2]
   - 0–1s: the finished output full-screen, captioned "هذا سوّاه X".
   - 1–4s: rewind to how it was made: the prompt, a sped-up wait, the reveal.
   - 4–10s: two more features.
   - 10–14s: price.
   - 14–18s: CTA.
   - This is ChatGPT Plus v1.
3. **Live stopwatch activation** [demo + proof]
   - 0–1s: a stopwatch at 00:00 over a blurred phone, captioned "شوف شكد ياخذ".
   - The real, sped-up activation runs with the timer visible and ends on the plan/renewal screen, with private data blurred.
   - Then "تمّ ✅ بـ X دقيقة".
   - CTA.
4. **Objection-buster FAQ** [text-only]
   - 0–1s: "٣ أسئلة قبل لا تشتري 👇".
   - Then cards of about 3s each: on my account? / need my password? (only if true) / what if it stops? / how do I pay?
   - CTA.
5. **Free vs Pro** [product + context]
   - 0–1s: a split screen of the same task. Left "مجاني" hits a limit or watermark; right "Pro" shows the clean result.
   - Then two more comparisons.
   - Price.
   - CTA.
6. **Notes-app confession** [confession]
   - 0–1s: a Notes-style screen types out "كنت أدفع [official] كل شهر 😩".
   - Then "لحد ما عرفت...", then proof.
   - Price.
   - CTA.
7. **Newness drop** [newness]
   - 0–1s: "نزلت هسه 🔥" + the new feature's output.
   - Then 2 shots of what it does.
   - Then "تريدها على حسابك؟".
   - CTA.
   - Only when the feature is really new.
