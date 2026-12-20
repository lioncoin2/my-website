# Competitor research (checked 2026-12-20)

## Meta Ad Library
- With the Meta connector: `ads_library_search` (search_terms / page_ids / countries, max 50 results; needs an active ad account; not for bulk scraping). Return each ad's text, page, start date and `ad_snapshot_url`.
- **Limit to know:** the official Ad Library API (`ads_archive`) returns commercial ads only for ads that reached the EU/UK; outside the EU it returns political/issue ads (per third-party guides citing the Graph API docs). So for Iraqi competitors the connector may return little or nothing — say so if it does, don't treat empty as "no competitors".
- Fallback that always works: the user opens facebook.com/ads/library (country Iraq, search the competitor or keyword) and screen-records or downloads the ads, then sends them here for `analyze.py`.
- Third-party Ad Library scrapers exist (e.g. on Apify). They work outside Meta's terms and cost money: only with the user's explicit OK, never by default.

## What to extract per competitor
- How long each ad has been running (start date). Ads running for weeks are the closest public signal of an ad that pays for itself — a hint, not proof.
- Hook (first 2 s), offer, proof type, CTA, format (motion graphics / talking head / UGC / screenshots).
- Repeated angles across many ads = what the market responds to; gaps = an angle nobody uses yet.

## Rules
- Copy structures and ideas, never their name, logo, footage, screenshots or exact script.
- File the patterns in `library/patterns.md` with source "competitor: <page>", evidence "running since <date>".
