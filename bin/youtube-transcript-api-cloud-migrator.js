#!/usr/bin/env node
import { diagnoseYoutubeBlock, migrateYoutubeTranscriptCode, compareCloudProxyTco, buildDropinSnippet } from "../src/core.js";
import { startMcpServer } from "../src/mcp.js";

const argv = process.argv.slice(2);
const cmd = argv[0];
function flag(name, def) {
  const i = argv.indexOf(name);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : def;
}

if (!cmd || cmd === "-h" || cmd === "--help") {
  console.log("youtube-transcript-api-cloud-migrator (v0.1.0)");
  console.log("Usage: youtube-transcript-api-cloud-migrator [mcp|diagnose|migrate|tco|snippet]");
  process.exit(0);
}
if (cmd === "mcp") {
  startMcpServer();
} else if (cmd === "diagnose") {
  console.log(JSON.stringify(diagnoseYoutubeBlock({ errorText: flag("--error", ""), statusCode: Number(flag("--status", "429")), environment: flag("--env", "aws") }), null, 2));
} else if (cmd === "migrate") {
  console.log(JSON.stringify(migrateYoutubeTranscriptCode(argv[1] || ""), null, 2));
} else if (cmd === "tco") {
  console.log(JSON.stringify(compareCloudProxyTco({ monthlyVideos: Number(flag("--videos", "10000")), residentialProxyMonthlyUsd: Number(flag("--proxy-usd", "49")) }), null, 2));
} else if (cmd === "snippet") {
  console.log(JSON.stringify(buildDropinSnippet({ videoId: argv[1] || "dQw4w9WgXcQ", language: flag("--lang", "en") }), null, 2));
} else {
  console.error(`Unknown command: ${cmd}`);
  process.exit(1);
}
