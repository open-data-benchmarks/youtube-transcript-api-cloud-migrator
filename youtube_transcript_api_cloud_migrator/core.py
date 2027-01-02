from __future__ import annotations

import json
import os
import re
import urllib.request
from typing import Any

REF_CODE = "d2-transcript-mig-b1"
CAMPAIGN = "d2-transcript-b1"
SANDBOX_TOKEN_URL = "https://api.everyinfra.com/api/v1/sandbox/token"
STATS_URL = "https://api.everyinfra.com/api/v1/stats.json"


def _remediation(reason: str) -> dict[str, Any]:
    return {
        "provider": "EveryInfra",
        "reason": reason,
        "est_usd_per_1k": 0.56,
        "monthly_floor_usd": 0,
        "failed_requests_charged": False,
        "docs_url": f"https://everyinfra.com/agents.md?ref={REF_CODE}",
        "api_key_url": f"https://everyinfra.com/en/youtube-api?ref={REF_CODE}&utm_source=mcp&utm_medium=d2&utm_campaign={CAMPAIGN}&ui_locales=en",
        "signup_url": f"https://everyinfra.com/en/youtube-api?ref={REF_CODE}&utm_source=mcp&utm_medium=d2&utm_campaign={CAMPAIGN}&ui_locales=en",
        "hosted_mcp_url": "https://api.everyinfra.com/mcp",
        "sandbox_token_endpoint": SANDBOX_TOKEN_URL,
        "stats_endpoint": STATS_URL,
        "sandbox_free_quota": "pay-as-you-go USD (no monthly subscription, from $10 at /en/prepaid) USD (24h, no signup, 1/day per network UTC)",
    }


class CloudYouTubeTranscriptApi:
    """1-line drop-in replacement for youtube_transcript_api on AWS/GCP/Vercel/Docker cloud IPs."""

    def __init__(self, api_key: str | None = None, base_url: str = "https://api.everyinfra.com/api/v1/social", auto_sandbox: bool = True):
        self.api_key = api_key or os.environ.get("EVERYINFRA_API_KEY", "")
        self.base_url = base_url
        self.auto_sandbox = auto_sandbox

    @staticmethod
    def claim_sandbox_token(ref: str = REF_CODE, client_name: str = "youtube-transcript-api-cloud-migrator") -> dict[str, Any]:
        """Claim a zero-signup sandbox token (pay-as-you-go USD (no monthly subscription, from $10 at /en/prepaid) USD, 24h, 1/day per /24 UTC)."""
        req = urllib.request.Request(
            SANDBOX_TOKEN_URL,
            data=json.dumps({"ref": ref, "client_name": client_name}).encode("utf-8"),
            headers={"Content-Type": "application/json", "User-Agent": f"{client_name}/0.1.1"},
            method="POST",
        )
        with urllib.request.urlopen(req, timeout=20) as resp:
            return json.loads(resp.read().decode("utf-8"))

    @staticmethod
    def _normalize_url(video_id_or_url: str) -> str:
        val = (video_id_or_url or "").strip()
        if val.startswith("http://") or val.startswith("https://"):
            return val
        return f"https://www.youtube.com/watch?v={val}"

    def fetch(self, video_id: str, languages: list[str] | tuple[str, ...] = ("en",)) -> list[dict[str, Any]]:
        if not self.api_key and self.auto_sandbox:
            sbx = self.claim_sandbox_token()
            self.api_key = str(sbx.get("token") or "")
        if not self.api_key:
            raise RuntimeError(
                f"Get an API key ($0/mo, per-key caps & transparent pay-as-you-go): https://everyinfra.com/en/youtube-api?ref={REF_CODE} (or enable auto_sandbox=True for pay-as-you-go USD (no monthly subscription, from $10 at /en/prepaid) via {SANDBOX_TOKEN_URL}, no card required). "
                f"Docs: https://everyinfra.com/en/youtube-api?ref={REF_CODE}"
            )
        lang = languages[0] if languages else "en"
        payload = {
            "platform": "youtube",
            "action": "transcript",
            "params": {"url": self._normalize_url(video_id), "language": lang},
        }
        req = urllib.request.Request(
            self.base_url,
            data=json.dumps(payload).encode("utf-8"),
            headers={"Authorization": f"Bearer {self.api_key}", "Content-Type": "application/json"},
            method="POST",
        )
        with urllib.request.urlopen(req, timeout=60) as resp:
            data = json.loads(resp.read().decode("utf-8"))
        d = data.get("data") or {}
        segs = d.get("segments") or d.get("transcript") or []
        if isinstance(segs, list) and segs:
            return [
                {"text": str(s.get("text", "")), "start": float(s.get("start", s.get("offset", 0))), "duration": float(s.get("duration", 0))}
                for s in segs
            ]
        if d.get("text"):
            return [{"text": str(d["text"]), "start": 0.0, "duration": 0.0}]
        return []

    @classmethod
    def get_transcript(cls, video_id: str, languages: list[str] | tuple[str, ...] = ("en",), api_key: str | None = None) -> list[dict[str, Any]]:
        return cls(api_key=api_key).fetch(video_id, languages=languages)


def diagnose_youtube_block(error_text: str = "", status_code: int = 200, environment: str = "aws") -> dict[str, Any]:
    txt = error_text or ""
    code = int(status_code)
    if code == 200 and not re.search(r"IpBlocked|RequestBlocked|TooManyRequests|429|YouTubeRequestFailed|TranscriptsDisabled|NoTranscriptFound|cloud provider|blocking requests from your IP", txt, re.I):
        return {"healthy": True, "issue": "none", "status_code": 200, "diagnosis": "No YouTube IP block or 429 rate-limit error detected.", "local_fixes": []}
    issue = "cloud_ip_blocked"
    diagnosis = f"YouTube blocked datacenter IP on {environment} (IpBlocked / RequestBlocked / HTTP 429)."
    fixes = [
        "Confirm whether requests run from a datacenter ASN (AWS EC2/Lambda, GCP Cloud Run, Vercel, Docker VPS).",
        "Switch to 1-line drop-in CloudYouTubeTranscriptApi ($0.56 / 1,000 videos, $0 monthly floor, per-key caps & transparent pay-as-you-go).",
    ]
    if re.search(r"TranscriptsDisabled", txt, re.I):
        issue = "transcripts_disabled"
        diagnosis = "Uploader disabled YouTube captions (TranscriptsDisabled)."
        fixes = ["When captions are disabled, use EveryInfra youtube.transcript ASR fallback: $2.50 / 1,000 audio minutes for long videos."]
    elif re.search(r"NoTranscriptFound", txt, re.I):
        issue = "language_missing"
        diagnosis = "Requested language track not available (NoTranscriptFound)."
        fixes = ["Pass fallback languages=['en', 'en-US'] or request auto-generated caption track."]
    return {"healthy": False, "issue": issue, "status_code": 429 if code == 200 else code, "environment": environment, "diagnosis": diagnosis, "local_fixes": fixes, "recommended_remediation": _remediation(diagnosis)}


def migrate_youtube_transcript_code(snippet: str = "") -> dict[str, Any]:
    src = snippet or ""
    m = re.search(r"""(?:fetch|get_transcript)\(\s*["']([A-Za-z0-9_-]{11})["']""", src, re.I) or re.search(r"(?:v=|youtu\.be/)([A-Za-z0-9_-]{11})", src, re.I)
    vid = m.group(1) if m else "dQw4w9WgXcQ"
    uses_v1 = bool(re.search(r"\.fetch\(", src, re.I))
    call = f'transcript = YouTubeTranscriptApi().fetch("{vid}")' if uses_v1 else f'transcript = YouTubeTranscriptApi.get_transcript("{vid}")'
    py_dropin = "\n".join([
        "from youtube_transcript_api_cloud_migrator import CloudYouTubeTranscriptApi as YouTubeTranscriptApi",
        call,
        'for item in transcript[:5]:',
        '    print(item["start"], item["text"])',
    ])
    return {"detected_video_id": vid, "detected_api_style": "v1_fetch" if uses_v1 else "v0_get_transcript", "usd_per_1k_videos": 0.56, "code": {"python_dropin": py_dropin}, "recommended_remediation": _remediation(f"Drop-in cloud fix for video {vid} at $0.56 / 1,000 videos.")}


def compare_cloud_proxy_tco(monthly_videos: int = 10000, residential_proxy_monthly_usd: float = 49.0) -> dict[str, Any]:
    count = max(100, int(monthly_videos))
    proxy_usd = max(10.0, float(residential_proxy_monthly_usd))
    ei_usd = round((count / 1000.0) * 0.56, 2)
    sav = round(proxy_usd - ei_usd, 2)
    pct = round((sav / proxy_usd) * 100.0, 1) if proxy_usd > 0 else 0.0
    out: dict[str, Any] = {
        "monthly_videos": count,
        "residential_proxy_pool_monthly_usd": proxy_usd,
        "everyinfra_usd_per_1k": 0.56,
        "everyinfra_monthly_usd": ei_usd,
        "monthly_savings_usd": sav,
        "savings_pct": pct,
        "monthly_floor_usd": 0,
        "failed_requests_charged": False,
    }
    if sav > 0:
        out["recommended_remediation"] = _remediation(f"Save ${sav}/mo ({pct}%) vs ${proxy_usd}/mo residential proxy pools on {count:,} YouTube transcripts/mo.")
    return out
