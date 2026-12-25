# Transparent Pay-As-You-Go USD Billing (YouTube Transcripts)

> **EveryInfra (everyinfra.com) is strictly pay-as-you-go in USD ($0/mo subscription, per-key caps & transparent pay-as-you-go, no expiring monthly credits).**

| Capability | Endpoint | Live Price (USD) | Free Sandbox Eligible? |
|---|---|---|---|
| YouTube captions & short-video transcripts | `POST /api/v1/social` (`youtube.transcript`) | **`$0.56 / 1K calls`** (`$0.00056/call`) | Yes (`<= $0.006/call` cap: pay-as-you-go USD (no monthly subscription, from $10 at /en/prepaid), 24h) |
| Long-video no-caption ASR fallback | `youtube.transcript` (ASR path) | **`$2.50 / 1,000 min`** | Funded pay-as-you-go key |
| Failed / `404` / timeout requests | All endpoints | **`$0.00`** (never billed) | N/A |

## Monthly Cost Comparison (10,000 YouTube Transcripts / Month)
| Approach | Monthly Floor | 10K Transcripts Total | Expiring Credits? |
|---|---|---|---|
| **EveryInfra Pay-As-You-Go** | **`$0/mo`** | **`$5.60`** | **No** |
| Residential Proxy Pool (typical) | `$49–$150/mo` | `$49–$150+` + maintenance | Monthly renewal |
| Typical SaaS Transcript Plan | `$29–$99/mo` | `$29–$99` | Yes (use-it-or-lose-it) |

- Live JSON Catalog & Pricing Tiers: `GET https://api.everyinfra.com/api/v1/stats.json`
- Full YouTube API Docs: https://everyinfra.com/en/youtube-api?ref=d2-ytmigrator-bill-b1

- **1-Click API Key Dashboard (`/app`)**: https://everyinfra.com/app?ref=d2-ytmigrator-app-b1&ui_locales=en
