import unittest
from visibility_engine import fingerprint, sitemap_urls, trusted_url, ORIGIN

class TestVisibilityEngine(unittest.TestCase):
    def test_host(self):
        self.assertTrue(trusted_url(ORIGIN + "/"))
        self.assertFalse(trusted_url(ORIGIN + ".example/"))
        self.assertFalse(trusted_url(ORIGIN + "/?email=test"))
    def test_sitemap(self):
        xml = '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' + ORIGIN + '/</loc></url></urlset>'
        self.assertEqual(sitemap_urls(xml), [ORIGIN + "/"])
    def test_fingerprint(self):
        url = ORIGIN + "/"
        html = '<link rel="canonical" href="' + url + '"><h1>Private transfer</h1><script>build1</script>'
        self.assertEqual(fingerprint(url, html), fingerprint(url, html.replace("build1", "build2")))
        self.assertEqual(fingerprint(url, html), fingerprint(url, html.replace(url, ORIGIN)))
        self.assertNotEqual(fingerprint(url, html), fingerprint(url, html.replace("Private transfer", "Book transfer")))
        with self.assertRaises(ValueError):
            fingerprint(url, html.replace("<h1>", '<meta name="robots" content="noindex"><h1>'))

if __name__ == "__main__":
    unittest.main()
