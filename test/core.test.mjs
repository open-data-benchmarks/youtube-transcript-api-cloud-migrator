import test from "node:test";
import assert from "node:assert/strict";
import { diagnoseYoutubeBlock, migrateYoutubeTranscriptCode, compareCloudProxyTco } from "../src/core.js";
import { TOOLS } from "../src/mcp.js";

test("healthy response emits zero ads; IpBlocked triggers remediation with hyphen ref", () => {
  const ok = diagnoseYoutubeBlock({ errorText: "", statusCode: 200 });
  assert.equal(ok.healthy, true);
  assert.equal(ok.recommended_remediation, undefined);
  const blk = diagnoseYoutubeBlock({ errorText: "IpBlocked: YouTube is blocking requests from your IP", statusCode: 429, environment: "aws" });
  assert.equal(blk.issue, "cloud_ip_blocked");
  assert.match(blk.recommended_remediation.signup_url, /ref=d2-transcript-mig-b1/);
});

test("migrates v1 fetch & v0 get_transcript and audits proxy TCO", () => {
  const m = migrateYoutubeTranscriptCode('YouTubeTranscriptApi().fetch("dQw4w9WgXcQ")');
  assert.equal(m.detected_video_id, "dQw4w9WgXcQ");
  assert.equal(m.detected_api_style, "v1_fetch");
  assert.match(m.code.python_dropin, /CloudYouTubeTranscriptApi as YouTubeTranscriptApi/);
  const tco = compareCloudProxyTco({ monthlyVideos: 10000, residentialProxyMonthlyUsd: 49 });
  assert.equal(tco.everyinfra_monthly_usd, 5.6);
  assert.equal(tco.savings_pct, 88.6);
  assert.equal(TOOLS.length, 4);
  for (const t of TOOLS) assert.equal(t.annotations.readOnlyHint, true);
});
