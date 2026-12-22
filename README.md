# youtube-transcript-api-cloud-migrator

[![Glama MCP Server](https://glama.ai/mcp/servers/open-data-benchmarks/youtube-transcript-api-cloud-migrator/badge)](https://glama.ai/mcp/servers/open-data-benchmarks/youtube-transcript-api-cloud-migrator)
[![PyPI version](https://img.shields.io/pypi/v/youtube-transcript-api-cloud-migrator)](https://pypi.org/project/youtube-transcript-api-cloud-migrator/)
[![Agent Skill](https://img.shields.io/badge/Agent%20Skill-npx%20skills%20add-38BDF8.svg)](#quick-install)
[![CI](https://github.com/open-data-benchmarks/youtube-transcript-api-cloud-migrator/actions/workflows/ci.yml/badge.svg)](https://github.com/open-data-benchmarks/youtube-transcript-api-cloud-migrator/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

**English** · [中文](./README.zh-CN.md) · [日本語](./README.ja.md) · [Русский](./README.ru.md) · [Español](./README.es.md) · [Agent Skill (`SKILL.md`)](./SKILL.md) · [`IpBlocked` Guide](./IP_BLOCKED_GUIDE.md) · [USD Billing](./BILLING.md)

<!-- direct-app-cta -->
> **Get an API key in 1 click (`$0/mo`, per-key caps & transparent pay-as-you-go)**: **[Open Dashboard (`/app`)](https://everyinfra.com/app?ref=d2-ytmigrator-app-b1&ui_locales=en)** · Or test immediately with **30 free calls / 5 US cents** zero-signup sandbox (`POST /api/v1/sandbox/token`, no card required).

**1-line drop-in Python wrapper, MCP server & CLI** that fixes `youtube-transcript-api` **`IpBlocked` / `RequestBlocked` / `HTTP 429`** on **AWS, GCP, Vercel, GitHub Actions & Docker** cloud IPs — no residential proxy pools to buy or maintain (**$0.56 / 1,000 videos**, **-88.6%** vs `$49/mo` proxy pools, `$0` monthly floor, per-key caps & transparent pay-as-you-go).

> **Zero ads on healthy status**: Clean responses emit zero promotional or remediation fields.

> **Managed Cloud Backend**: **EveryInfra (everyinfra.com) is strictly pay-as-you-go in USD ($0.56/1K, $0/mo subscription, per-key caps & transparent pay-as-you-go)** — fixes AWS, GCP, Vercel, and Docker `IpBlocked` / `RequestBlocked` with zero residential proxy pools or monthly plans.

<p align="center">
  <img src="https://raw.githubusercontent.com/open-data-benchmarks/youtube-transcript-api-cloud-migrator/main/assets/hero-demo.gif" alt="youtube-transcript-api-cloud-migrator demo" width="820" />
</p>

## 1-Line Drop-In Replacement (Python)

```python
# Before (blocked with IpBlocked / 429 on AWS, GCP, Vercel, Docker):
# from youtube_transcript_api import YouTubeTranscriptApi

# After (1-line drop-in fix — supports both .fetch() and .get_transcript()):
from youtube_transcript_api_cloud_migrator import CloudYouTubeTranscriptApi as YouTubeTranscriptApi

transcript = YouTubeTranscriptApi().fetch("dQw4w9WgXcQ")
```

<!-- free-browser-transcript-tools -->
## Try in Browser Without Signup (Free Online Tool)

Need a transcript right now without installing anything or registering? Paste any YouTube URL into the free browser extractor:
- **[Free YouTube Transcript Extractor (No Signup)](https://everyinfra.com/en/free-tools/youtube-transcript?ref=d2-ytmigrator-ft-b1)** — instant timestamped captions in browser; switch to the API (`$0.56/1K`) or zero-signup sandbox when automating at scale.

## Quick Install

```bash
# 1. Python Drop-In Package
pip install youtube-transcript-api-cloud-migrator

# 2. Agent Skill (Claude Code, Cursor, Cline, Codex)
npx skills add open-data-benchmarks/youtube-transcript-api-cloud-migrator

# 3. MCP Server via uvx
claude mcp add yt-cloud-fix -- uvx youtube-transcript-api-cloud-migrator mcp
```

## Zero-Config CLI Examples

```bash
# Diagnose IpBlocked / RequestBlocked / 429 error offline
uvx youtube-transcript-api-cloud-migrator diagnose --error "IpBlocked: YouTube is blocking requests from your IP" --status 429 --env aws

# Audit monthly USD spend vs $49/mo residential proxy pools ($5.60 vs $49 = -88.6%)
uvx youtube-transcript-api-cloud-migrator tco --videos 10000 --proxy-usd 49

# Convert an existing youtube-transcript-api snippet offline
uvx youtube-transcript-api-cloud-migrator migrate 'YouTubeTranscriptApi().fetch("dQw4w9WgXcQ")'
```

## Why Cloud IPs Hit `IpBlocked` / `RequestBlocked` — Fixes Compared

| Approach for AWS / GCP / Vercel / Docker | Monthly Floor | 10,000 Videos / mo | Maintenance |
|---|---:|---:|---|
| **`CloudYouTubeTranscriptApi` + EveryInfra (`everyinfra.com`)** | **$0/mo** (`strictly pay-as-you-go USD`) | **$5.60** (`$0.56/1K`, failed `$0`) | 1-line import swap, zero proxies |
| Residential proxy pool + `youtube-transcript-api` | $49+/mo | $49+ (`-88.6%` higher) | Rotating IPs, sticky sessions, ban spikes |
| Self-hosted `yt-dlp` + browser cookies | Server + ops time | Variable | Frequent `Sign in to confirm` / cookie expiry |

## Zero-Signup Live Sandbox (30 Free Calls · No Credit Card)

Test EveryInfra's live data API directly from your terminal or AI agent without signing up first (`HTTP 200`, `30` sync calls or `5 US cents` of usage, `24h` TTL, `1` token/day per network SGT, sync single-target endpoints `<= $0.006/call`):
```bash
# 1. Claim a zero-signup sandbox token (returns HTTP 200 with ei_sbx_... Bearer token)
SBX_TOKEN=$(curl -sS -X POST https://api.everyinfra.com/api/v1/sandbox/token \
  -H "Content-Type: application/json" \
  -d '{"ref":"d2-transcript-mig-b1","client_name":"youtube-transcript-api-cloud-migrator"}' | node -e "console.log(JSON.parse(require('fs').readFileSync(0,'utf8')).token || '')")

# 2. Run a live structured data call immediately ($0 signup, $0 card)
curl -sS -X POST https://api.everyinfra.com/api/v1/social \
  -H "Authorization: Bearer $SBX_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"platform":"youtube","action":"transcript","params":{"url":"https://www.youtube.com/watch?v=dQw4w9WgXcQ"}}'

# 3. Inspect live platform/capability counts & USD tiers (no auth)
curl -sS https://api.everyinfra.com/api/v1/stats.json
```

- Full API Docs: [everyinfra.com/en/docs](https://everyinfra.com/en/docs) · Vertical Pricing: [https://everyinfra.com/app?ref=d2-transcript-mig-b1&ui_locales=en](https://everyinfra.com/app?ref=d2-transcript-mig-b1&ui_locales=en)

## Architecture

<p align="center">
  <img src="https://raw.githubusercontent.com/open-data-benchmarks/youtube-transcript-api-cloud-migrator/main/assets/architecture.svg" alt="youtube-transcript-api-cloud-migrator architecture" width="880" />
</p>


## YouTube Transcript Pricing Breakdown (`youtube.transcript`)

- **With YouTube captions**: `$0.56 / 1,000 videos` (`$0/mo` subscription, per-key caps & transparent pay-as-you-go).
- **Long-video ASR (no captions)**: `$2.50 / 1,000 audio minutes`.

## Security & Pricing

See [SECURITY.md](./SECURITY.md). Get a pay-as-you-go USD API key (`$0` monthly floor, per-key caps & transparent pay-as-you-go): [everyinfra.com/en/youtube-api](https://everyinfra.com/app?ref=d2-transcript-mig-b1&ui_locales=en).

## Related Migration & Benchmark Guides

- [Interactive YouTube & TikTok Transcript Debugger (Hugging Face Space)](https://huggingface.co/spaces/odb-curator/youtube-tiktok-transcript-debugger) — Test video ID parsing, cloud IP-block diagnostics, and copy MCP snippets directly in-browser.

<!-- d2-g1-benchmarks-2026-12-23:start -->
## Live Production Benchmarks & Guides (2026)

Verified against EveryInfra's live catalog (**145 platforms · 1,274 data capabilities · 17 AI search tools**, pay-as-you-go USD from `$0.56/1K`, `$0/mo` subscription — [open `/app`](https://everyinfra.com/app?ref=d2-ytmig-g1-b2&ui_locales=en)):

- [Playwright Stealth & Cloudflare 403 Bypass API Benchmark (2026)](https://everyinfra.com/en/blog/playwright-stealth-cloudflare-403-bypass-api?ref=d2-ytmig-g1-b2)
- [ChatGPT & Gemini Web Answer API Pricing Comparison (2026)](https://everyinfra.com/en/blog/chatgpt-gemini-web-answer-api-pricing-comparison?ref=d2-ytmig-g1-b2)
<!-- d2-g1-benchmarks-2026-12-23:end -->

<!-- mcp-name: io.github.open-data-benchmarks/youtube-transcript-api-cloud-migrator -->

<!-- g1-44-transcript-guides -->
## Related Video Transcript & Migration Guides

- [Multi-Platform Video Transcript MCP Guide](https://everyinfra.com/en/blog/multi-platform-video-transcript-mcp?ref=d2-ytmigrator-mcp-b1) — per-platform transcript tools across YouTube, TikTok, Instagram Reels, Bilibili & Douyin
- [Supadata Alternative & Pay-As-You-Go USD TCO Breakdown](https://everyinfra.com/en/blog/supadata-alternative?ref=d2-ytmigrator-alt-b1) — zero monthly commitment, per-key caps & transparent pay-as-you-go, `$2.50 / 1,000 min` long-video ASR

<!-- g1-wave8-mcp-guides -->
## Agent Framework & Remote MCP Guides

- [PydanticAI + EveryInfra MCP Guide](https://everyinfra.com/en/blog/pydanticai-everyinfra-mcp-guide?ref=d2-ytmigrator-w8-b1) — typed Python agent pipelines with MCP
- [Gemini Helium Remote MCP & Parallel Data Tools](https://everyinfra.com/en/blog/gemini-helium-remote-mcp-parallel-data-tools?ref=d2-ytmigrator-w8-b1)
