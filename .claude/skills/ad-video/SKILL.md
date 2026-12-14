---
name: ad-video
description: Make 9:16 short video ads (Reels/TikTok, 15–20s) that sell digital subscriptions (ChatGPT Plus, CapCut Pro, etc.) to Iraqi buyers and drive WhatsApp/Instagram DMs. It plans the hook and concept from research, writes the Iraqi-dialect voice script and shot list, then cuts the user's phone screen recordings and ElevenLabs voice into a captioned ad with music and SFX, rendered deterministically with Playwright + ffmpeg. Use whenever the user asks for an ad, a promo video, a هوك, a script for ElevenLabs, or a new version of an earlier ad.
---

# Ad video skill

## 0. Ground rules (from the user, always)

- **Language:** reply in Iraqi Arabic, short, numbered, fully honest, no flattery.
- **Prompts:** image-generation prompts in English. Exception: text the viewer will see typed on screen stays Arabic. Say so when you choose it.
- **No guessing.** Check offer facts with the user (price, plan, activation method, DM channel). Ground every creative recommendation in research and cite the source. Search again when a claim matters and the reference files are older than about 3 months.
- **No edits to a delivered ad unless the user asks.** The user does nothing by hand. Their part is recording the phone screen, generating the voice, and sending files.
- **Never say "الدفع بعد التفعيل"** unless the user explicitly asks for it.
- **Privacy:** never show gallery pickers, account names, emails or phone numbers in an ad. Never put the user's personal details in requests to outside services.

## 1. Pick the concept (research-backed)

Read these before proposing anything:
- `reference/hooks.md`: ranked hook data (Motion 578k ads, Meta×Toluna, TikTok).
- `reference/conversion.md`: Click-to-Message setup, Iraq trust cues, objections.
- `reference/policy.md`: what gets ads rejected. **Check this first.**
- `reference/competitors-iraq.md`: what Iraqi resellers run, and the gaps nobody covers.
- `reference/viral-patterns.md`: frame-level analysis of 19 high-view TikToks, production rules, ready hook bank.

**Rules every concept must pass.** Check them in the contact sheet before sending.

1. **Frame 0** shows the offer or the result, with ≤6 words of burned-in text. No logo intro, no fade from black, no blur.
2. **By 3.0s** the viewer knows what the product is and its price, or that it goes on their own account.
3. **Dual-coding:** every spoken claim is also on-screen text, and the reverse. Use 3–6 Arabic words per caption.
4. **Audio** is voice plus music. The music is procedural from `mix_audio.py`, so it is copyright-safe.
5. The product or result appears **at least twice**, with at least one USP card.
6. The **CTA** is on screen AND spoken in the last 3–4s, with the same verb as the DM button ("راسلنا هسه" / "ابعثلنا رسالة").
7. **Never ship a bare screen recording.** Wrap it in captions plus an offer banner, timer, highlight or price card.
8. **One honest trust cue** fits the known Iraqi fears:
   - "على حسابك الشخصي"
   - the wallets accepted
   - the activation time
   - a guarantee

   Use it only if it is true.
9. **Price anchor** only with the accurate official price and a truthful reason for the gap.
10. **No third-party logo as the dominant element.** No "official/agent/partner". No CapCut or TikTok branding in TikTok ads.
11. **No text in the bottom 35%** (y > 1248). Output 1080x1920, at least 720p, no black bars.
12. **Ship 3–5 hook variants per concept** on the same body. Each variant changes the angle, not just the wording.

**Proven concept menu.** Full beat sheets are in `reference/hooks.md`. Our own past ads are in section 5.

| Concept | Evidence | Inputs |
|---|---|---|
| Price Cards (anchor + offer-first) | top Motion tactics | code-rendered + voice |
| Result-first demo ("هذا الإعلان سوّاه ChatGPT") | demo 8.11%, product ×2 | screen recording |
| Live stopwatch activation | demo + proof | real activation recording |
| Objection-buster FAQ cards | text-only 11.6% | voice only |
| Free vs Pro side-by-side | product + context 5.3x | two recordings |
| Notes-app confession | confession 8.74% | code-rendered |
| Newness drop | 11.37% | only when a feature is really new |

## 2. Get the inputs

Follow `reference/workflow.md`:
1. Offer facts.
2. Shot list for the user's recordings. Ask them to send recordings as a FILE so the resolution stays full.
3. Voice script in Iraqi dialect, spelled the way it is spoken (e.g. "تشات جي بي تي بلس", "خمسطعش").
4. Optional: ElevenLabs generation through the connector, after the user OKs spending credits.
5. Optional: AI images, e.g. a poster made by ChatGPT inside the recording, which doubles as the hook.

## 3. Build

Full technical reference: `reference/pipeline.md`. Read its pitfall list.

```bash
SK=.claude/skills/ad-video/scripts
mkdir -p $PROJ && cp .claude/skills/ad-video/examples/chatgpt-plus.config.js $PROJ/ad.config.js   # then edit
python3 -I $SK/align_voice.py voice.mp3              # silence ends = line starts
bash $SK/build.sh $PROJ none $PROJ/sheet.png preview 0,0.5,2,4,7,10,13,16   # look at it
bash $SK/build.sh $PROJ voice.mp3 $PROJ/ad.mp4       # final + ad_sheet.png
```

- Work in the scratchpad: inspect recordings with contact sheets, and find exact moments numerically.
- Draft with `voice=none` first if the voice isn't there yet. Then retime to the voice: each cut lands 0.05–0.15s before its line.
- `examples/chatgpt-plus.config.js` is a complete worked config. Copy it and edit.

## 4. Deliver

- Send the file with SendUserFile, display "render".
- Then write a short numbered Iraqi-Arabic note:
  - what was used and what was cut
  - the timing highlights
  - honest caveats: unverified features, low-resolution sources, policy risk, prices to check
  - the next input needed
- Offer 3–5 hook variants for testing. Remind the user that winners are judged by 3-second view rate, then cost per conversation.

## 5. Our past ads (for consistency)

| Ad | Hook | Pipeline |
|---|---|---|
| CapCut v3 | price + 5000/1000 notes | motion graphics |
| CapCut 2 | yellow before/after, watermark stamp | images + cutouts |
| CapCut 4 | real screen recording: background removal, filters, 4K/120fps export settings | this pipeline |
| ChatGPT Plus v1 | the generated poster as frame 0 | this pipeline, `examples/chatgpt-plus.config.js` |

- The user found fully code-drawn "Unlock" motion graphics too generic, because millions of templates use that style. Prefer real footage, with motion graphics only as wrappers.
- Competitors price CapCut Pro around 9–10k IQD. Our 6k is lower, but verify before claiming "أرخص".
