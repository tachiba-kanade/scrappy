# Scapper

Universal visual discovery: one query, many sources, traceable photos and videos.

## Quick start

Requirements: Python 3.10+, internet access. No API key required for the initial anonymous Openverse and Wikimedia Commons adapters (provider limits apply).

```bash
python -m venv .venv
source .venv/bin/activate
# Windows PowerShell: .venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -m uvicorn app.main:app --reload
```

Open http://127.0.0.1:8000 for the gallery, /docs for API documentation, and /health for a health check.

```bash
curl 'http://127.0.0.1:8000/api/search?q=mountains&kind=all'
python -m pytest -q
```

`kind` accepts `all`, `image`, or `video`. Results include provider status so partial failures are visible. The MVP returns a bounded first batch, not exhaustive results. Images use Openverse; videos use Wikimedia Commons metadata and original source links. Video playback and downloads are not implemented. Preview URLs are remote and may fail or expire.

## Layout

```text
app/main.py             API, normalized model, provider adapters
app/static/index.html   Search interface
app/static/style.css    Responsive gallery and source popup
app/static/app.js       Search, filtering and safe DOM rendering
tests/test_app.py       Local mocked endpoint tests
GUIDELINES.md           Product and engineering requirements
requirements.txt        Python dependencies
```

## Roadmap

1. Validate live adapters, licensing and preview behavior; add pagination and coverage reporting.
2. Split provider adapters into modules; add permitted web image/video search providers and YouTube metadata search.
3. Add X, Instagram, Pinterest and other social adapters only with appropriate access and display rights; use licensed search-index results or outbound links when direct access is unavailable.
4. Add caching, rate limits, PostgreSQL, duplicate grouping and semantic ranking.

## Limitations

This is a local development prototype, not a production crawler. No social integration, persistent index, authentication, background jobs, or broad web crawler is implemented. Tests mock provider calls; live provider responses and browser behavior need validation. Anonymous service limits and usage terms must be reviewed before deployment. Dependency ranges are not a reproducible lockfile. Do not expose this prototype publicly before adding quotas, abuse controls, and privacy protections.
