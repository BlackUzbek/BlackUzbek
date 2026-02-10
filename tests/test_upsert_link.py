import unittest

from link_utils import upsert_link_block


class UpsertLinkTests(unittest.TestCase):
    def test_replaces_placeholder(self):
        out = upsert_link_block("Salom\n{AUTO_LINK}", "https://t.me/a/1", "{AUTO_LINK}", "Silka")
        self.assertEqual(out, "Salom\nSilka: https://t.me/a/1")

    def test_replaces_existing_tme_link(self):
        out = upsert_link_block("Old: https://t.me/old/99", "https://t.me/new/10", "{AUTO_LINK}", "Silka")
        self.assertEqual(out, "Old: https://t.me/new/10")

    def test_appends_when_no_link(self):
        out = upsert_link_block("Matn", "https://t.me/new/10", "{AUTO_LINK}", "Silka")
        self.assertEqual(out, "Matn\n\nSilka: https://t.me/new/10")


if __name__ == "__main__":
    unittest.main()
