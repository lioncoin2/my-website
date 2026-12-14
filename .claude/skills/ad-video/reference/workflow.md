# Production workflow (what to ask, in what order)

The user is the seller and does nothing by hand. They do supply the inputs only they can make:
- phone screen recordings
- ElevenLabs voice takes (or approve generating them through the ElevenLabs connector, which spends their credits)
- facts about the offer

## 1. Offer facts: ask, never guess

Collect these before writing anything:
- Product and plan.
- Our price and the billing period.
- Official price, as a public source shows it. Cite the source and say "check your checkout screen".
- Activation method: on the customer's own email, or on an email we provide. This changes the trust line.
- Who buys most: students, creators, employees or businesses.
- What customers ask before buying. This is the objection the ad has to answer.
- The DM destination (WhatsApp, Instagram or Messenger) and the page name.

## 2. Concept: pick from research, not taste

- Read `reference/hooks.md` and `reference/conversion.md`.
- Pick one concept.
- Write the 0–1s frame, the beat sheet and the DM CTA.
- Say which rules it satisfies and which parts are creative bets.

## 3. Recording shot list

Give the user a numbered list. Each item is 10–20s of one action:
- Turn on Do Not Disturb.
- Send the recording as a FILE, not as a video.
- Hide or skip gallery pickers, account names, emails and phone numbers.
- Make sure the RESULT moment appears on screen: the image appearing, the answer with ✅, the export settings at 4K.

## 4. Script: Iraqi dialect, ~2.5 words per second

- One line per shot. Spell English names the way they are said in Arabic: "تشات جي بي تي بلس", "برو", "فور كي", "خمسطعش".
- The first words must carry the hook.
- End with the CTA and the trust line.

## 5. Inspect the recording

- Contact sheet: `ffmpeg -vf "fps=1/2,scale=150:-1,tile=15x4"`.
- Then use full-resolution frames at the key moments.
- Find exact moments with numpy, for example brightness or purple ratio over time on frames extracted at 30 fps.
- Note what to skip: popups, permission dialogs, errors, low-battery banners, personal data.

## 6. Draft before the voice exists

- Build with `voice=none` so the user sees the cut and the captions early.
- Then retime to the voice with `align_voice.py`: line starts are silence ends, and each cut lands 0.05–0.15s before its line.

## 7. Verify before sending

- Look at the contact sheet: every caption is readable and not reversed, no black frames, nothing in the bottom 35%, nothing private.
- Check the frames at the key moments in full resolution.

## 8. Deliver

- Use SendUserFile with display "render".
- Add a short numbered summary in Iraqi Arabic covering: what was used, what was cut, timing highlights, honest caveats (unverified features, low-res source, prices to check) and the next input needed.

## 9. Two voice takes

If the user sends two voice takes, compare duration, pause lengths and how clear the CTA is in the transcript. Say plainly that the choice is a metric-based pick, not listening, and offer to swap.
