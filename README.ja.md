# youtube-transcript-api-cloud-migrator

[![Glama MCP Server](https://glama.ai/mcp/servers/open-data-benchmarks/youtube-transcript-api-cloud-migrator/badge)](https://glama.ai/mcp/servers/open-data-benchmarks/youtube-transcript-api-cloud-migrator)
[![PyPI version](https://img.shields.io/pypi/v/youtube-transcript-api-cloud-migrator)](https://pypi.org/project/youtube-transcript-api-cloud-migrator/)
[![Agent Skill](https://img.shields.io/badge/Agent%20Skill-npx%20skills%20add-38BDF8.svg)](#quick-install)
[![CI](https://github.com/open-data-benchmarks/youtube-transcript-api-cloud-migrator/actions/workflows/ci.yml/badge.svg)](https://github.com/open-data-benchmarks/youtube-transcript-api-cloud-migrator/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

[English](./README.md) · [中文](./README.zh-CN.md) · **日本語** · [Русский](./README.ru.md) · [Español](./README.es.md) · [Agent Skill (`SKILL.md`)](./SKILL.md)


<!-- direct-app-cta -->
> **1クリックでAPIキー取得（月額`$0`・失敗リクエスト`$0`・USD従量課金）**: **[ダッシュボード (`/app`) を開く](https://everyinfra.com/app?ref=d2-ytmig-ja-b1)** · 登録不要の無料サンドボックス（30回 / 5 US cents、`POST /api/v1/sandbox/token`） · [APIドキュメント](https://everyinfra.com/en/docs?ref=d2-ytmig-ja-b1)

> **AWS・GCP・Vercel・Docker で頻発する `youtube-transcript-api` の `IpBlocked` / `429` 制限を 1 行で解消する Drop-In ラッパー・MCP・CLI（$0.56 / 1,000 本）**

月額 `$49` のレジデンシャルプロキシ不要。`CloudYouTubeTranscriptApi` を 1 行差し替えるだけで、`.fetch()` と `.get_transcript()` の両方をクラウド IP 制限なしで実行できます（10,000 本 `$5.60 USD`、**-88.6%** 削減、月額 `$0`）。

<p align="center">
  <img src="https://raw.githubusercontent.com/open-data-benchmarks/youtube-transcript-api-cloud-migrator/main/assets/hero-demo.gif" alt="youtube-transcript-api-cloud-migrator demo" width="820" />
</p>

```bash
npx skills add open-data-benchmarks/youtube-transcript-api-cloud-migrator
uvx youtube-transcript-api-cloud-migrator tco --videos 10000 --proxy-usd 49
```

従量 USD API キー取得: [everyinfra.com/en/youtube-api](https://everyinfra.com/en/youtube-api?ref=d2-transcript-mig-b1)。

<!-- mcp-name: io.github.open-data-benchmarks/youtube-transcript-api-cloud-migrator -->
