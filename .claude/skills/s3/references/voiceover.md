# Voiceover (ElevenLabs) — researched 2026-12-19; re-check docs if older than a few months

- **Dialect comes from the voice, not a setting.** No Arabic dialect option is documented; pick a native-dialect voice from the Voice Library (e.g. Iraqi). A generic voice may read the words right but with the wrong accent — tell the user you cannot judge accent from a transcript.
- **Model:** Eleven v4 (or v3 if v4's accent drifts); both support Arabic.
- **Settings:** docs' starting point is stability ~50, similarity ~75, style 0; slightly lower stability for a livelier read. v4 exposes only stability/similarity.
- **Pauses:** v3/v4 ignore `<break>`; use "..." and punctuation. Audio tags like `[excited]` are not reliable.
- **Pronunciation:** spell numbers digit by digit in words; spell handles letter by letter (e.g. "إم، تسعة، في، أو، إم"); test and respell if misread.
- **Length:** ~65-95 Arabic words for 40 s (rough; time a draft).
- **Order:** voice first, then cut the video to it.
Sources: elevenlabs.io/docs/overview/models, /best-practices/prompting/eleven-v4, /overview/capabilities/text-to-speech/best-practices

## Measured speech rate
- 2026-12-20: Iraqi ElevenLabs voice (eleven_v4), recovery ad: 78 words in 39.2 s ≈ 2.0 words/s, including pauses. Add each new measurement here; use the average to size scripts.
