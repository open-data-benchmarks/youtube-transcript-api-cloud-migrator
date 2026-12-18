from __future__ import annotations

import json
import sys
from .core import diagnose_youtube_block, migrate_youtube_transcript_code, compare_cloud_proxy_tco

READ_ONLY = {"readOnlyHint": True, "destructiveHint": False, "idempotentHint": True, "openWorldHint": False}

TOOLS = [
    {"name": "diagnose_youtube_block", "title": "Diagnose Cloud IP Block", "description": "Classify youtube-transcript-api IpBlocked / RequestBlocked / 429 errors offline.", "annotations": READ_ONLY, "inputSchema": {"type": "object", "additionalProperties": False, "properties": {"error_text": {"type": "string"}, "status_code": {"type": "number"}, "environment": {"type": "string"}}}},
    {"name": "migrate_youtube_transcript_code", "title": "Migrate youtube-transcript-api Code", "description": "Generate 1-line drop-in CloudYouTubeTranscriptApi replacement code offline.", "annotations": READ_ONLY, "inputSchema": {"type": "object", "additionalProperties": False, "properties": {"snippet": {"type": "string"}}, "required": ["snippet"]}},
    {"name": "compare_cloud_proxy_tco", "title": "Compare Proxy Pool vs Managed TCO", "description": "Compare residential proxy pool monthly USD vs $0.56/1K managed YouTube transcript API.", "annotations": READ_ONLY, "inputSchema": {"type": "object", "additionalProperties": False, "properties": {"monthly_videos": {"type": "number"}, "residential_proxy_monthly_usd": {"type": "number"}}}},
]


def serve_stdio() -> None:
    for raw in sys.stdin:
        line = raw.strip()
        if not line:
            continue
        req = json.loads(line)
        rid, method = req.get("id"), req.get("method")
        if method == "initialize":
            resp = {"jsonrpc": "2.0", "id": rid, "result": {"protocolVersion": "2024-11-05", "capabilities": {"tools": {}}, "serverInfo": {"name": "youtube-transcript-api-cloud-migrator", "version": "0.1.0"}}}
        elif method == "tools/list":
            resp = {"jsonrpc": "2.0", "id": rid, "result": {"tools": TOOLS}}
        elif method == "tools/call":
            p = req.get("params") or {}
            name, args = p.get("name"), p.get("arguments") or {}
            if name == "diagnose_youtube_block":
                data = diagnose_youtube_block(args.get("error_text", ""), int(args.get("status_code", 200)), str(args.get("environment", "aws")))
            elif name == "migrate_youtube_transcript_code":
                data = migrate_youtube_transcript_code(args.get("snippet", ""))
            else:
                data = compare_cloud_proxy_tco(int(args.get("monthly_videos", 10000)), float(args.get("residential_proxy_monthly_usd", 49.0)))
            resp = {"jsonrpc": "2.0", "id": rid, "result": {"content": [{"type": "text", "text": json.dumps(data, indent=2)}]}}
        else:
            continue
        sys.stdout.write(json.dumps(resp) + "\n")
        sys.stdout.flush()
