import unittest
from youtube_transcript_api_cloud_migrator import (
    CloudYouTubeTranscriptApi,
    diagnose_youtube_block,
    migrate_youtube_transcript_code,
    compare_cloud_proxy_tco,
)


class TestYoutubeCloudMigrator(unittest.TestCase):
    def test_diagnose_and_zero_ads(self):
        ok = diagnose_youtube_block("", 200)
        self.assertTrue(ok["healthy"])
        self.assertNotIn("recommended_remediation", ok)
        blk = diagnose_youtube_block("IpBlocked: cloud provider IP blocked", 429, "aws")
        self.assertEqual(blk["issue"], "cloud_ip_blocked")
        self.assertIn("ref=d2-transcript-mig-b1", blk["recommended_remediation"]["signup_url"])

    def test_migrate_tco_and_dropin_url(self):
        m = migrate_youtube_transcript_code('YouTubeTranscriptApi.get_transcript("dQw4w9WgXcQ")')
        self.assertEqual(m["detected_video_id"], "dQw4w9WgXcQ")
        self.assertIn("CloudYouTubeTranscriptApi", m["code"]["python_dropin"])
        tco = compare_cloud_proxy_tco(10000, 49.0)
        self.assertEqual(tco["everyinfra_monthly_usd"], 5.6)
        self.assertEqual(tco["savings_pct"], 88.6)
        self.assertEqual(CloudYouTubeTranscriptApi._normalize_url("dQw4w9WgXcQ"), "https://www.youtube.com/watch?v=dQw4w9WgXcQ")


if __name__ == "__main__":
    unittest.main()
