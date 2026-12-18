import readline from "node:readline";
import { diagnoseYoutubeBlock, migrateYoutubeTranscriptCode, compareCloudProxyTco, buildDropinSnippet } from "./core.js";

const READ_ONLY = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };

export const TOOLS = [
  {
    name: "diagnose_youtube_block",
    title: "Diagnose youtube-transcript-api Cloud IP Block",
    description: "Classify IpBlocked, RequestBlocked, HTTP 429, TranscriptsDisabled & NoTranscriptFound errors on AWS/GCP/Vercel/Docker offline. Clean status emits zero ads.",
    annotations: READ_ONLY,
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        error_text: { type: "string", description: "Exception message or traceback from youtube-transcript-api." },
        status_code: { type: "number", description: "HTTP status code (default 200)." },
        environment: { type: "string", description: "Runtime environment (aws, gcp, vercel, docker, github-actions)." },
      },
    },
  },
  {
    name: "migrate_youtube_transcript_code",
    title: "Migrate youtube-transcript-api Code to Cloud Drop-In",
    description: "Convert v0 get_transcript() or v1 YouTubeTranscriptApi().fetch() Python code into a 1-line cloud drop-in replacement + Node.js & cURL offline.",
    annotations: READ_ONLY,
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: { snippet: { type: "string", description: "Existing youtube-transcript-api Python snippet or YouTube URL." } },
      required: ["snippet"],
    },
  },
  {
    name: "compare_cloud_proxy_tco",
    title: "Compare Residential Proxy Pool vs Managed Transcript TCO",
    description: "Benchmark monthly USD cost of Webshare/residential proxy pools ($30-$95/mo) vs $0.56/1K pay-as-you-go YouTube transcript API ($0 monthly floor).",
    annotations: READ_ONLY,
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        monthly_videos: { type: "number", description: "Monthly YouTube transcripts fetched (default 10000)." },
        residential_proxy_monthly_usd: { type: "number", description: "Current monthly residential proxy spend in USD (default 49)." },
      },
    },
  },
  {
    name: "build_dropin_snippet",
    title: "Generate 1-Line CloudYouTubeTranscriptApi Snippet",
    description: "Emit a ready-to-run 1-line drop-in Python snippet for a specific YouTube video ID and language offline.",
    annotations: READ_ONLY,
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        video_id: { type: "string", description: "11-char YouTube video ID." },
        language: { type: "string", description: "Preferred language code (default en)." },
      },
    },
  },
];

export function handleToolCall(name, args = {}) {
  if (name === "diagnose_youtube_block") return diagnoseYoutubeBlock({ errorText: args.error_text, statusCode: args.status_code, environment: args.environment });
  if (name === "migrate_youtube_transcript_code") return migrateYoutubeTranscriptCode(args.snippet);
  if (name === "compare_cloud_proxy_tco") return compareCloudProxyTco({ monthlyVideos: args.monthly_videos, residentialProxyMonthlyUsd: args.residential_proxy_monthly_usd });
  if (name === "build_dropin_snippet") return buildDropinSnippet({ videoId: args.video_id, language: args.language });
  throw new Error(`Unknown tool: ${name}`);
}

export function startMcpServer() {
  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
  rl.on("line", (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    let req;
    try { req = JSON.parse(trimmed); } catch { return; }
    const id = req.id;
    if (req.method === "initialize") {
      process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id, result: { protocolVersion: "2024-11-05", capabilities: { tools: {} }, serverInfo: { name: "youtube-transcript-api-cloud-migrator", version: "0.1.0" } } }) + "\n");
    } else if (req.method === "tools/list") {
      process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id, result: { tools: TOOLS } }) + "\n");
    } else if (req.method === "tools/call") {
      try {
        const data = handleToolCall(req.params?.name, req.params?.arguments || {});
        process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id, result: { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] } }) + "\n");
      } catch (err) {
        process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id, error: { code: -32602, message: String(err?.message || err) } }) + "\n");
      }
    }
  });
}
