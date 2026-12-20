# Pulling real ad results from Meta (checked 2026-12-20)

Goal: fill `library/results.md` from the user's own ads so the library learns what *sells*, not what looks good. Read-only; never change campaigns from here without the user's explicit yes.

## Tools (Meta connector, if this session has it)
1. `ads_get_ad_accounts` → pick the account (ask if more than one).
2. `ads_get_ad_entities` with `level: "ad"`, a date range, `reporting_purpose: ["creative"]`. Useful fields (verify with `ads_get_field_context` before filtering/sorting — fields are level-scoped):
   - spend & delivery: `amount_spent`, `impressions`, `reach`, `frequency`, `cpm`
   - video: `video_play_actions`, `video_continuous_2_sec_watched_actions`, `video_thruplay_watched_actions`, `video_p25/p50/p75/p100_watched_actions`, `video_avg_time_watched_actions`
   - outcome: `results`, `cost_per_result`, messaging actions (`actions:onsite_conversion.messaging_conversation_started_7d`, `...messaging_first_reply`), purchases (`omni_purchase`, `onsite_conversion_purchase`, `cost_per_omni_purchase`) when tracked
   - `3_second_video_plays` exists at campaign/ad set/account level only (not ad level) in this tool's catalog.
   - Account level has `creative_fatigued_ads`; ad set level has `creative_diversity_label`.
3. Follow any `next_actions` the tool returns (its own contract), then `ads_get_creatives` to link each ad to the video file / concept.

## Metrics to compute (conventions, not Meta metrics — state the formula next to the number)
- **Hook rate** = 3-second plays ÷ impressions. At ad level use the closest available field and say which (e.g. 2-second continuous plays). Don't compare to TikTok (2-s threshold).
- **Hold rate** = ThruPlays ÷ 3-second plays (some teams use other denominators — say which).
- **Cost per purchase** (or per real sale the user confirms) is the number that decides winners. Cost per message is a leading signal only: message-optimized delivery can win on messages and lose on sales.
- Benchmarks are vendor figures (e.g. Billo: Meta average hook rate ~25% across 88k sales video ads, 2026). Use them as rough context; compare against the user's own baseline first.

## Fatigue signs (vendor/practitioner guidance; Meta publishes no frequency threshold)
- Frequency rising while CTR falls and cost per result rises, together, over days.
- Ads Manager's own "creative fatigue" flag (reported as cost per result ≥ 2× the account's past ads — vendor description, verify in Ads Manager).
- Action: propose a new concept/hook from the library, not just a colour change.

## Writing it down
One row per ad in `library/results.md`: date range, ad name, video file/concept, pattern tags used, spend, impressions, hook rate, hold rate, frequency, results by type, cost per purchase (or "not tracked"), notes. Then update the "Evidence it sells" line of each pattern used.

## Sources
- Hook/hold formulas and benchmarks: billo.app/blog/hook-rate/, madgicx.com/blog/hook-rate-and-hold-rate
- Fatigue signals: madgicx.com/blog/facebook-creative-refresh, northbeam.io/blog/ad-fatigue-in-digital-marketing-how-to-recognize-remedy-it
