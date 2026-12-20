# Variants and fair tests (checked 2026-12-20)

## Make variants that differ in one thing
- **Hook variants (default):** same body, 3 different first 2-3 seconds (different pain, question, bold claim, visual). Hooks move hook rate most; the body stays the same so the test isolates the hook.
- Then test offer or CTA the same way, one variable at a time.
- Build them from one Remotion project: a `HOOKS` array and a composition per variant (e.g. `Ad-H1`, `Ad-H2`, `Ad-H3`), so the body is byte-identical.

## Creative diversity (Meta's Andromeda retrieval, 2025+)
- Practitioners report Meta now rewards *genuinely different concepts* (different angle, format, persona) more than many near-duplicates; Meta dropped its old "max 6 ads per ad set" guidance in early 2025. No official number of creatives exists; vendor advice for small budgets ranges 3-5 distinct concepts.
- So: hook variants for testing, plus separate *concepts* (e.g. motion graphics vs. screen-recording vs. talking head) for scale.

## Running a fair test
- Several ads inside one ad set is not a fair test — delivery shifts budget to one ad early.
- Use Meta's A/B test (Experiments). With the Meta connector: `ads_experiment_abtest_create_test`, one published ad (or ad set) per cell, primary KPI cost per result or a purchase KPI. **This spends money: propose the exact setup and wait for the user's yes.**
- Judge on purchases / real sales where possible, with enough results per variant; report the result in `library/results.md`.

## Sources
- jonloomer.com/meta-andromeda-creative-diversification/
- searchengineland.com/meta-ads-creative-diversity-485751
- excitemedia.com.au/meta-creative-diversification/ (3-5 concepts for small businesses)
