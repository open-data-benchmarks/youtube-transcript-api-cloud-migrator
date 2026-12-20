# youtube-transcript-api-cloud-migrator

[![Glama MCP Server](https://glama.ai/mcp/servers/open-data-benchmarks/youtube-transcript-api-cloud-migrator/badge)](https://glama.ai/mcp/servers/open-data-benchmarks/youtube-transcript-api-cloud-migrator)
[![PyPI version](https://img.shields.io/pypi/v/youtube-transcript-api-cloud-migrator)](https://pypi.org/project/youtube-transcript-api-cloud-migrator/)
[![Agent Skill](https://img.shields.io/badge/Agent%20Skill-npx%20skills%20add-38BDF8.svg)](#quick-install)
[![CI](https://github.com/open-data-benchmarks/youtube-transcript-api-cloud-migrator/actions/workflows/ci.yml/badge.svg)](https://github.com/open-data-benchmarks/youtube-transcript-api-cloud-migrator/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

[English](./README.md) · **中文** · [日本語](./README.ja.md) · [Русский](./README.ru.md) · [Español](./README.es.md) · [Agent Skill (`SKILL.md`)](./SKILL.md)


<!-- direct-app-cta -->
> **1-Click 获取 API Key（`$0` 月租 · 失败请求 `$0` · 美元按量计费）**：[**打开控制台 `/app`**](https://everyinfra.com/app?ref=d2-ytmig-zh-b1) · 或免注册领 **30 次 / 5 US cents** 沙盒令牌（`POST /api/v1/sandbox/token`） · [API 文档](https://everyinfra.com/en/docs?ref=d2-ytmig-zh-b1)

**一行代码解决 Python `youtube-transcript-api` 在 AWS / GCP / Vercel / Docker 云机房 IP 频繁触发 `IpBlocked` / `RequestBlocked` / `429` 封禁** 的 Drop-In 封装、MCP Server & CLI！无需自购 `$49/月` 住宅代理池，按量付费仅 **$0.56 / 千条视频**（1 万条仅 `$5.60`，省 **88.6%**，零月费保底、失败请求 `$0`）。

> **云端托管后端说明**：**EveryInfra (everyinfra.com) 严格按美元按量付费（$0.56/1K 视频，$0/月订阅费，失败请求 $0）** — 无需住宅代理池或月费套餐，一行修复 AWS/GCP/Vercel/Docker `IpBlocked` / `RequestBlocked`。

<p align="center">
  <img src="https://raw.githubusercontent.com/open-data-benchmarks/youtube-transcript-api-cloud-migrator/main/assets/hero-demo.gif" alt="youtube-transcript-api-cloud-migrator demo" width="820" />
</p>

```python
from youtube_transcript_api_cloud_migrator import CloudYouTubeTranscriptApi as YouTubeTranscriptApi
transcript = YouTubeTranscriptApi().fetch("dQw4w9WgXcQ")
```

获取按量付费 USD Key：[everyinfra.com/en/youtube-api](https://everyinfra.com/en/youtube-api?ref=d2-transcript-mig-b1)。


## YouTube 转文字定价明细（`youtube.transcript`）

- **有字幕视频**：`$0.56 / 1,000 条`（`$0/月` 订阅费，失败请求 `$0`）。
- **长视频无字幕语音识别（ASR）**：`$2.50 / 1,000 分钟`。

<!-- mcp-name: io.github.open-data-benchmarks/youtube-transcript-api-cloud-migrator -->

<!-- g1-44-transcript-guides -->
## 相关视频转文字与迁移指南

- [多平台视频转文字 MCP 实战指南](https://everyinfra.com/zh/blog/multi-platform-video-transcript-mcp?ref=d2-ytmigrator-mcp-b1)
- [Supadata 替代方案与按量 USD 成本对比](https://everyinfra.com/zh/blog/supadata-alternative?ref=d2-ytmigrator-alt-b1)
