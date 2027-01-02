"""Validate crawlable HTML from a production Next build (run after npm run build)."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse
import json
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent.parent
DOMAIN = "https://santiagovalparaisotransfer.cl"

class Page(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.canonicals = []
        self.descriptions = []
        self.robots = []
        self.links = set()
        self.structured = []
        self.title_parts = []
        self.text_parts = []
        self.in_title = False
        self.in_script = False
        self.in_json = False
        self.json_parts = []
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "link" and a.get("rel") == "canonical":
            self.canonicals.append(a.get("href"))
        if tag == "meta" and a.get("name") == "description":
            self.descriptions.append(a.get("content"))
        if tag == "meta" and a.get("name") in ("robots", "googlebot"):
            self.robots.append(a.get("content", ""))
        if tag == "a" and a.get("href"):
            self.links.add(a["href"])
        if tag == "title":
            self.in_title = True
        if tag == "script":
            self.in_script = True
            self.in_json = a.get("type") == "application/ld+json"
            self.json_parts = []

    def handle_data(self, data):
        if self.in_title:
            self.title_parts.append(data)
        elif self.in_json:
            self.json_parts.append(data)
        elif not self.in_script:
            self.text_parts.append(data)

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False
        if tag == "script":
            if self.in_json:
                self.structured.append(json.loads("".join(self.json_parts)))
            self.in_script = self.in_json = False

    @property
    def text(self):
        return " ".join(self.text_parts)

def load_page(path):
    name = "index" if path == "/" else path.lstrip("/")
    return Page((ROOT / ".next/server/app" / (name + ".html")).read_text())

def test_search_pages():
    urls = [e.text for e in ET.parse(ROOT / "public/sitemap.xml").getroot().iter() if e.tag.endswith("}loc")]
    paths = {urlparse(url).path for url in urls}
    assert len(urls) == len(paths) == 16
    pages = {path: load_page(path) for path in paths}
    titles, descriptions = set(), set()
    for path, page in pages.items():
        assert page.canonicals in ([DOMAIN + path], [DOMAIN] if path == "/" else []), (path, page.canonicals)
        assert len(page.descriptions) == 1 and 25 <= len(page.descriptions[0]) <= 160, path
        assert not any("noindex" in r.lower() for r in page.robots), path
        title = "".join(page.title_parts)
        assert title and title not in titles, path
        assert page.descriptions[0] not in descriptions, path
        titles.add(title)
        descriptions.add(page.descriptions[0])
        org = next(item for data in page.structured for item in data.get("@graph", []) if item.get("@type") == "Organization")
        assert org["telephone"] == "+56932360009"
        assert org["email"] == "reservas@santiagovalparaisotransfer.cl"
    pairs = [
        ("santiago", "santiago-city-tour", "Providencia or Las Condes"),
        ("valparaiso", "valparaiso-day-trip", "Valparaíso rather than San Antonio"),
        ("vina-del-mar", "vina-del-mar-day-trip", "neighboring coastal town"),
        ("custom-destination", "wine-and-custom-tours", "several stops"),
    ]
    for destination, tour, expected in pairs:
        airport_url = "/airport-transfers/" + destination
        tour_url = "/private-tours/" + tour
        airport = pages[airport_url]
        assert expected in airport.text, airport_url
        assert tour_url in airport.links, airport_url
        tour_return_link = "/airport-transfers" if destination == "custom-destination" else airport_url
        assert tour_return_link in pages[tour_url].links, tour_url
        assert "mailto:reservas@santiagovalparaisotransfer.cl" in airport.links
        assert "tel:+56932360009" in airport.links
    for path in ("/", "/airport-transfers"):
        assert all("/airport-transfers/" + slug in pages[path].links for slug, *_ in pairs)
    guide = "/travel-guide/valparaiso-to-santiago"
    linked_routes = {
        "/valparaiso-cruise-port-to-santiago",
        "/santiago-to-valparaiso",
        "/valparaiso-to-santiago",
        "/santiago-to-valparaiso-cruise-port",
        "/private-tours/valparaiso-day-trip",
    }
    assert linked_routes | {"/airport-transfers/valparaiso"} <= pages[guide].links
    for path in linked_routes | {"/"}:
        assert guide in pages[path].links, path
    assert "USD 62.50" in " ".join(pages[guide].text.split())
    assert "San Antonio are separate ports" in pages[guide].text
    assert "USD 112.50" in pages["/private-tours/valparaiso-day-trip"].text
    assert "mailto:reservas@santiagovalparaisotransfer.cl" in pages[guide].links
    print("Verified: 16 unique indexable pages, correct canonicals, robots, structured contact, route guide links and valid fare examples.")

if __name__ == "__main__":
    test_search_pages()
