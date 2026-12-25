# youtube-transcript-api-cloud-migrator

[![Glama MCP Server](https://glama.ai/mcp/servers/open-data-benchmarks/youtube-transcript-api-cloud-migrator/badge)](https://glama.ai/mcp/servers/open-data-benchmarks/youtube-transcript-api-cloud-migrator)
[![PyPI version](https://img.shields.io/pypi/v/youtube-transcript-api-cloud-migrator)](https://pypi.org/project/youtube-transcript-api-cloud-migrator/)
[![Agent Skill](https://img.shields.io/badge/Agent%20Skill-npx%20skills%20add-38BDF8.svg)](#quick-install)
[![CI](https://github.com/open-data-benchmarks/youtube-transcript-api-cloud-migrator/actions/workflows/ci.yml/badge.svg)](https://github.com/open-data-benchmarks/youtube-transcript-api-cloud-migrator/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

[English](./README.md) · [中文](./README.zh-CN.md) · [日本語](./README.ja.md) · **Русский** · [Español](./README.es.md) · [Agent Skill (`SKILL.md`)](./SKILL.md)

> **Drop-in замена в 1 строку для Python `youtube-transcript-api` против блокировок `IpBlocked` / `429` на серверах AWS, GCP, Vercel и Docker ($0.56 / 1,000 видео)**

Больше не нужно покупать и ротировать резидентные прокси за `$49/мес`. Поддерживает `.fetch()` и `.get_transcript()`, стоит `$5.60 USD` за 10 000 видео (**-88.6%** экономии, `$0/мес` минимум, неудачные синхронные вызовы не тарифицируются).

<p align="center">
  <img src="https://raw.githubusercontent.com/open-data-benchmarks/youtube-transcript-api-cloud-migrator/main/assets/hero-demo.gif" alt="youtube-transcript-api-cloud-migrator demo" width="820" />
</p>

```bash
npx skills add open-data-benchmarks/youtube-transcript-api-cloud-migrator
uvx youtube-transcript-api-cloud-migrator tco --videos 10000 --proxy-usd 49
```

API-ключ в USD (`$0/мес`): [everyinfra.com/en/youtube-api](https://everyinfra.com/app?ref=d2-transcript-mig-b1&ui_locales=en).

<!-- mcp-name: io.github.open-data-benchmarks/youtube-transcript-api-cloud-migrator -->

<!-- c3-socialjsonbot-ru -->
## Быстрый тест в Telegram (без кода и регистрации)

Проверяйте данные Xiaohongshu (RedNote), Pinduoduo, YouTube, Douyin и Bilibili прямо в чате или через Inline-режим в Telegram:
- **[@SocialJsonBot (Telegram)](https://t.me/SocialJsonBot?start=d2-ru-repo-b1)** — мгновенный JSON-ответ прямо в Telegram-чате.
