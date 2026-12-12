# Scapper — Master project guidelines v1.1

## Mission
Find relevant photographs and videos for any natural-language query across the widest practical range of accessible, authorized internet sources. Never promise complete internet coverage or invent results. Preserve provenance on every item.

## Product behavior
- Search both media types by default; provide type, source, date and license filters as they become supported.
- Fan out to independent source adapters concurrently. Return partial successes and explicit provider status; distinguish unavailable, disabled, error and empty sources.
- Expand queries with synonyms and multilingual terms when useful. Keep expansions bounded and retain the original query.
- Prefer relevant original posts and publishers. Keep reposts and discovery URLs distinct from verified original authorship; never infer a creator from a repost.
- Every card must expose a permitted preview or clear placeholder, media type, source name, source URL and available creator/date/license information. Missing fields are unknown, not fabricated.
- Hover over a card to reveal source information; provide keyboard focus and touch controls as equivalent access. The original-source link must be clickable, open safely in a new tab, and not disappear when moving the pointer onto the popup. Display a visible source label even without hover.
- Video cards link to the original video; playback or embedding only when authorized. No automatic downloading.

## Source strategy
- Initial adapters: Openverse image search and Wikimedia Commons video search.
- Next: licensed general image/video search index, YouTube Data API, relevant archives and news sources; evaluate terms before adding stock providers (including Pexels and Unsplash) because competing discovery products may be restricted.
- Social sources: Instagram, X/Twitter, Pinterest, Facebook, Reddit, TikTok, and others are desired coverage, not guaranteed integrations. Use approved APIs within scopes, provider-approved embeds, or authorized web-index metadata. A link found by a search engine is not permission to extract or cache media. If no approved preview is available, show a link-only result or omit it with a coverage explanation.
- No bypassing logins, paywalls, CAPTCHAs, or technical restrictions. Respect robots.txt, terms, quotas, copyright and applicable privacy law. Do not index private media or build face-identification profiles.
- Documentation: https://api.openverse.org/v1/ ; https://www.mediawiki.org/wiki/API:Main_page ; https://developers.facebook.com/documentation/meta-content-library ; https://docs.x.com/ ; https://developers.pinterest.com/ ; https://developers.google.com/youtube/v3 . Review current access and permitted uses before implementation.

## Architecture
FastAPI + HTTPX async requests; simple HTML/CSS/JavaScript served by FastAPI. Initially no database. Separate provider adapters, search orchestration, schema normalization, policy checks and presentation as the project grows. Later PostgreSQL, Redis, workers, pgvector, and optional permitted crawling. Keep media binary storage disabled by default.

## Data contract
Required: id, kind, title, source, source_url. Nullable: thumbnail, creator, license. Future: provider ID, canonical URL, discovered URL, published_at, discovered_at, dimensions, duration, license URL, attribution, access policy, preview expiry, confidence and duplicate group. Source URL represents the known publishing page, not a guarantee of first publication. No guessed attribution.

## Engineering rules
- Use typed models and bounded timeouts; isolate provider failures. Add retry/backoff only for transient failures and obey quota headers. Add per-domain concurrency limits before scale.
- Never log tokens; keep secrets in environment variables. Do not fetch arbitrary user-provided URLs server-side without SSRF protections. Render untrusted metadata as text, validate external URL schemes, and add CSP before production.
- Add tests with fixtures for normalization, malformed data, missing metadata, failure isolation, deduplication, and source popup keyboard/touch behavior. Validate live providers separately.
- Maintain provider capability and policy registry, removal workflow, usage telemetry and clear source coverage. Retain only permitted metadata; implement deletion and expiry.

## Acceptance criteria
A search returns normalized media with source links, supports photo/video filtering, and shows source details through hover or accessible controls. One provider failure must not crash the search. Missing previews show placeholders. No fabricated results or rights claims. Public release requires live provider validation, accessibility testing, policy review, security controls, and load testing.
