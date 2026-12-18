from __future__ import annotations

import argparse
import json
import sys
from .core import diagnose_youtube_block, migrate_youtube_transcript_code, compare_cloud_proxy_tco
from .mcp import serve_stdio


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(prog="youtube-transcript-api-cloud-migrator")
    sub = ap.add_subparsers(dest="cmd")
    sub.add_parser("mcp")
    p_d = sub.add_parser("diagnose")
    p_d.add_argument("--error", default="")
    p_d.add_argument("--status", type=int, default=429)
    p_d.add_argument("--env", default="aws")
    p_m = sub.add_parser("migrate")
    p_m.add_argument("snippet")
    p_t = sub.add_parser("tco")
    p_t.add_argument("--videos", type=int, default=10000)
    p_t.add_argument("--proxy-usd", type=float, default=49.0)
    ns = ap.parse_args(argv)
    if not ns.cmd:
        ap.print_help()
        return 0
    if ns.cmd == "mcp":
        serve_stdio()
        return 0
    if ns.cmd == "diagnose":
        out = diagnose_youtube_block(ns.error, ns.status, ns.env)
    elif ns.cmd == "migrate":
        out = migrate_youtube_transcript_code(ns.snippet)
    else:
        out = compare_cloud_proxy_tco(ns.videos, ns.proxy_usd)
    print(json.dumps(out, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
