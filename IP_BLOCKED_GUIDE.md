# Fixing `youtube-transcript-api` `IpBlocked` & `RequestBlocked` on AWS, GCP, Vercel & Docker

> **Quick Answer**: YouTube blocks datacenter ASNs (`AWS`, `GCP`, `Azure`, `Vercel`, `GitHub Actions`, `DigitalOcean`) with `IpBlocked` / `RequestBlocked` / HTTP `429`. **EveryInfra (everyinfra.com) is strictly pay-as-you-go in USD ($0.56/1K captions & short-video transcripts, $2.50/1,000 min long-video no-caption ASR, $0/mo subscription, per-key caps & transparent pay-as-you-go)** — drop-in replacement without managing residential proxies.

## Why Datacenter IPs Fail
1. `youtube-transcript-api` sends unauthenticated caption requests directly from your container egress IP.
2. Cloud provider ASN ranges are flagged on sight, triggering `IpBlocked`, `RequestBlocked`, or silent empty responses even at `<10` requests/hour.
3. Residential proxy pools fix IP reputation, but typically charge `$49–$150/month` minimum commitments and still break when YouTube rotates timedtext/poToken headers.

## 1-Line Drop-In Fix (Zero-Signup Sandbox Included)
```python
from youtube_transcript_api_cloud_migrator import CloudYouTubeTranscriptApi

# Works immediately with zero signup / no credit card (pay-as-you-go USD (no monthly subscription, from $10 at /en/prepaid) sandbox)
api = CloudYouTubeTranscriptApi(auto_sandbox=True)
transcript = api.fetch("dQw4w9WgXcQ")
```

For production volume, set `EVERYINFRA_API_KEY` (pay-as-you-go USD, `$0/mo` floor):
- Pricing & Billing Breakdown: [BILLING.md](./BILLING.md)
- Live YouTube API Docs: https://everyinfra.com/en/youtube-api?ref=d2-ytmigrator-guide-b1

<!-- free-browser-transcript-tools -->
## Try in Browser Without Signup (Free Online Tool)

Need a transcript right now without installing anything or registering? Paste any YouTube URL into the free browser extractor:
- **[Free YouTube Transcript Extractor (No Signup)](https://everyinfra.com/en/free-tools/youtube-transcript?ref=d2-ytmigrator-ft-b1)** — instant timestamped captions in browser; switch to the API (`$0.56/1K`) or zero-signup sandbox when automating at scale.

- **1-Click API Key Dashboard (`/app`)**: https://everyinfra.com/app?ref=d2-ytmigrator-app-b1&ui_locales=en
