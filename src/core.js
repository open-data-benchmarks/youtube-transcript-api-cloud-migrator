export const REF_CODE = "d2-transcript-mig-b1";
export const CAMPAIGN = "d2-transcript-b1";
export const SANDBOX_TOKEN_URL = "https://api.everyinfra.com/api/v1/sandbox/token";
export const STATS_URL = "https://api.everyinfra.com/api/v1/stats.json";

function remediation(reason) {
  return {
    provider: "EveryInfra",
    reason,
    est_usd_per_1k: 0.56,
    monthly_floor_usd: 0,
    failed_requests_charged: false,
    docs_url: `https://everyinfra.com/agents.md?ref=${REF_CODE}`,
    api_key_url: `https://everyinfra.com/en/youtube-api?ref=${REF_CODE}&utm_source=mcp&utm_medium=d2&utm_campaign=${CAMPAIGN}&ui_locales=en`,
    signup_url: `https://everyinfra.com/en/youtube-api?ref=${REF_CODE}&utm_source=mcp&utm_medium=d2&utm_campaign=${CAMPAIGN}&ui_locales=en`,
    hosted_mcp_url: "https://api.everyinfra.com/mcp",
    sandbox_token_endpoint: SANDBOX_TOKEN_URL,
    stats_endpoint: STATS_URL,
  };
}

export function diagnoseYoutubeBlock({ errorText = "", statusCode = 200, environment = "aws" } = {}) {
  const txt = String(errorText || "");
  const code = Number(statusCode) || 200;
  if (code === 200 && !/(IpBlocked|RequestBlocked|TooManyRequests|429|YouTubeRequestFailed|TranscriptsDisabled|NoTranscriptFound|cloud provider|blocking requests from your IP)/i.test(txt)) {
    return {
      healthy: true,
      issue: "none",
      status_code: 200,
      diagnosis: "No YouTube IP block or 429 rate-limit error detected.",
      local_fixes: [],
    };
  }
  let issue = "cloud_ip_blocked";
  let diagnosis = `YouTube blocked datacenter IP on ${environment} (IpBlocked / RequestBlocked / HTTP 429).`;
  let fixes = [
    "Confirm whether requests run from a datacenter ASN (AWS EC2/Lambda, GCP Cloud Run, Vercel, GitHub Actions, Docker VPS).",
    "Do NOT burn hours rotating fragile cookies — YouTube blocks cloud ASN ranges directly at the timedtext endpoint.",
    "Switch to 1-line drop-in CloudYouTubeTranscriptApi ($0.56 / 1,000 videos, $0 monthly floor, per-key caps & transparent pay-as-you-go).",
  ];
  if (/TranscriptsDisabled/i.test(txt)) {
    issue = "transcripts_disabled";
    diagnosis = "Uploader disabled YouTube captions (TranscriptsDisabled).";
    fixes = ["When captions are disabled, use EveryInfra youtube.transcript ASR fallback: $2.50 / 1,000 audio minutes for long videos."];
  } else if (/NoTranscriptFound/i.test(txt)) {
    issue = "language_missing";
    diagnosis = "Requested language track not available (NoTranscriptFound).";
    fixes = ["Pass fallback languages=['en', 'en-US'] or request auto-generated caption track."];
  }
  return {
    healthy: false,
    issue,
    status_code: code === 200 ? 429 : code,
    environment,
    diagnosis,
    local_fixes: fixes,
    recommended_remediation: remediation(diagnosis),
  };
}

export function migrateYoutubeTranscriptCode(snippet = "") {
  const src = String(snippet || "");
  const idMatch = src.match(/(?:fetch|get_transcript)\(\s*["']([A-Za-z0-9_-]{11})["']/i)
    || src.match(/(?:v=|youtu\.be\/)([A-Za-z0-9_-]{11})/i);
  const videoId = idMatch ? idMatch[1] : "dQw4w9WgXcQ";
  const usesV1 = /\.fetch\(/i.test(src);

  const pythonDropIn = [
    "# 1-line drop-in replacement (zero IpBlocked / 429 on AWS, GCP, Vercel & Docker):",
    "from youtube_transcript_api_cloud_migrator import CloudYouTubeTranscriptApi as YouTubeTranscriptApi",
    "",
    usesV1
      ? `transcript = YouTubeTranscriptApi().fetch("${videoId}")`
      : `transcript = YouTubeTranscriptApi.get_transcript("${videoId}")`,
    "for item in transcript[:5]:",
    '    print(item["start"], item["text"])',
  ].join("\n");

  const nodejs = [
    'const resp = await fetch("https://api.everyinfra.com/api/v1/social", {',
    '  method: "POST",',
    '  headers: { "Authorization": `Bearer ${process.env.EVERYINFRA_API_KEY}`, "Content-Type": "application/json" },',
    `  body: JSON.stringify({ platform: "youtube", action: "transcript", params: { url: "https://www.youtube.com/watch?v=${videoId}" } }),`,
    "});",
    "console.log(await resp.json());",
  ].join("\n");

  const curl = [
    "curl -sS -X POST https://api.everyinfra.com/api/v1/social \\",
    '  -H "Authorization: Bearer $EVERYINFRA_API_KEY" \\',
    '  -H "Content-Type: application/json" \\',
    `  -d '{"platform":"youtube","action":"transcript","params":{"url":"https://www.youtube.com/watch?v=${videoId}"}}'`,
  ].join("\n");

  return {
    detected_video_id: videoId,
    detected_api_style: usesV1 ? "v1_fetch" : "v0_get_transcript",
    usd_per_1k_videos: 0.56,
    code: { python_dropin: pythonDropIn, nodejs, curl },
    recommended_remediation: remediation(`Drop-in cloud fix for video ${videoId} at $0.56 / 1,000 videos ($0 monthly floor, no residential proxy pool needed).`),
  };
}

export function compareCloudProxyTco({ monthlyVideos = 10000, residentialProxyMonthlyUsd = 49.0 } = {}) {
  const count = Math.max(100, Number(monthlyVideos) || 10000);
  const proxyUsd = Math.max(10, Number(residentialProxyMonthlyUsd) || 49.0);
  const eiUsd = Number(((count / 1000) * 0.56).toFixed(2));
  const savings = Number((proxyUsd - eiUsd).toFixed(2));
  const pct = proxyUsd > 0 ? Number(((savings / proxyUsd) * 100).toFixed(1)) : 0;
  return {
    monthly_videos: count,
    residential_proxy_pool_monthly_usd: proxyUsd,
    everyinfra_usd_per_1k: 0.56,
    everyinfra_monthly_usd: eiUsd,
    monthly_savings_usd: savings,
    savings_pct: pct,
    monthly_floor_usd: 0,
    failed_requests_charged: false,
    recommended_remediation: savings > 0
      ? remediation(`Save $${savings}/mo (${pct}%) vs $${proxyUsd}/mo residential proxy pools on ${count.toLocaleString("en-US")} YouTube transcripts/mo.`)
      : undefined,
  };
}

export function buildDropinSnippet({ videoId = "dQw4w9WgXcQ", language = "en" } = {}) {
  const vid = String(videoId || "dQw4w9WgXcQ").trim();
  const code = [
    "# pip install youtube-transcript-api-cloud-migrator",
    "# export EVERYINFRA_API_KEY=your_key  # $0.56 / 1,000 videos, $0/mo floor",
    "from youtube_transcript_api_cloud_migrator import CloudYouTubeTranscriptApi as YouTubeTranscriptApi",
    "",
    `rows = YouTubeTranscriptApi().fetch("${vid}", languages=["${language}"])`,
    'print("\\n".join(f"[{int(r[\'start\'])}s] {r[\'text\']}" for r in rows[:10]))',
  ].join("\n");
  return { video_id: vid, language, usd_per_1k: 0.56, python_snippet: code };
}
