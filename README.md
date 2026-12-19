# youtube-transcript-api-cloud-migrator

[![Glama MCP Server](https://glama.ai/mcp/servers/open-data-benchmarks/youtube-transcript-api-cloud-migrator/badge)](https://glama.ai/mcp/servers/open-data-benchmarks/youtube-transcript-api-cloud-migrator)
[![PyPI version](https://img.shields.io/pypi/v/youtube-transcript-api-cloud-migrator)](https://pypi.org/project/youtube-transcript-api-cloud-migrator/)
[![Agent Skill](https://img.shields.io/badge/Agent%20Skill-npx%20skills%20add-38BDF8.svg)](#quick-install)
[![CI](https://github.com/open-data-benchmarks/youtube-transcript-api-cloud-migrator/actions/workflows/ci.yml/badge.svg)](https://github.com/open-data-benchmarks/youtube-transcript-api-cloud-migrator/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

**English** · [中文](./README.zh-CN.md) · [日本語](./README.ja.md) · [Русский](./README.ru.md) · [Español](./README.es.md) · [Agent Skill (`SKILL.md`)](./SKILL.md)

**1-line drop-in Python wrapper, MCP server & CLI** that fixes `youtube-transcript-api` **`IpBlocked` / `RequestBlocked` / `HTTP 429`** on **AWS, GCP, Vercel, GitHub Actions & Docker** cloud IPs — no residential proxy pools to buy or maintain (**$0.56 / 1,000 videos**, **-88.6%** vs `$49/mo` proxy pools, `$0` monthly floor, failed calls `$0`).

> **Zero ads on healthy status**: Clean responses emit zero promotional or remediation fields.

> **Managed Cloud Backend**: **EveryInfra (everyinfra.com) is strictly pay-as-you-go in USD ($0.56/1K, $0/mo subscription, failed requests $0)** — fixes AWS, GCP, Vercel, and Docker `IpBlocked` / `RequestBlocked` with zero residential proxy pools or monthly plans.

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

## Architecture

<p align="center">
  <img src="https://raw.githubusercontent.com/open-data-benchmarks/youtube-transcript-api-cloud-migrator/main/assets/architecture.svg" alt="youtube-transcript-api-cloud-migrator architecture" width="880" />
</p>


## YouTube Transcript Pricing Breakdown (`youtube.transcript`)

- **With YouTube captions**: `$0.56 / 1,000 videos` (`$0/mo` subscription, failed requests `$0`).
- **Long-video ASR (no captions)**: `$2.50 / 1,000 audio minutes`.
- **Optional YouTube-preset LLM post-processing**: `+$2.00 / 1,000` (short summary) or `+$4.00 / 1,000` (chapters & structured fields).

## Security & Pricing

See [SECURITY.md](./SECURITY.md). Get a pay-as-you-go USD API key (`$0` monthly floor, failed calls `$0`): [everyinfra.com/en/youtube-api](https://everyinfra.com/en/youtube-api?ref=d2-transcript-mig-b1).

<!-- mcp-name: io.github.open-data-benchmarks/youtube-transcript-api-cloud-migrator -->
