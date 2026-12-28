"""Notify IndexNow only when verified production content has changed."""
import argparse
import hashlib
import json
from html.parser import HTMLParser
from pathlib import Path
import re
import urllib.error
import urllib.request
from urllib.parse import urlsplit
import xml.etree.ElementTree as ET

HOST = "santiagovalparaisotransfer.cl"
ORIGIN = "https://" + HOST
ENDPOINT = "https://api.indexnow.org/indexnow"
STATE = Path(".svt-visibility/indexnow-state.json")
KEY = (Path(__file__).resolve().parent / "indexnow-key.txt").read_text().strip()


def trusted_url(url):
    parts = urlsplit(url)
    return parts.scheme == "https" and parts.netloc == HOST and not parts.query and not parts.fragment


def get(url):
    if not trusted_url(url):
        raise ValueError(f"Not a production URL: {url}")
    request = urllib.request.Request(url, headers={"User-Agent": "SVTVisibilityEngine/1.0"})
    with urllib.request.urlopen(request, timeout=25) as response:
        if not trusted_url(response.geturl()):
            raise ValueError(f"Unexpected redirect: {response.geturl()}")
        return response.read(8_000_000).decode("utf-8")


class ContentParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.parts = []
        self.skip = 0
        self.canonical = None
        self.noindex = False
        self.heading_count = 0

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        if tag in ("script", "style", "noscript"):
            self.skip += 1
            return
        if self.skip:
            return
        if tag == "link" and values.get("rel") == "canonical":
            self.canonical = values.get("href")
        if tag == "meta":
            name = values.get("name", "").lower()
            if name in ("robots", "googlebot") and "noindex" in values.get("content", "").lower():
                self.noindex = True
            if name == "description":
                self.parts.append(values.get("content", ""))
        if tag == "h1":
            self.heading_count += 1
        if tag == "a":
            href = values.get("href", "")
            if href.startswith("/") and not href.startswith("//"):
                self.parts.append(href)

    def handle_endtag(self, tag):
        if tag in ("script", "style", "noscript") and self.skip:
            self.skip -= 1

    def handle_data(self, data):
        if not self.skip:
            text = " ".join(data.split())
            if text:
                self.parts.append(text)


def fingerprint(url, html):
    parser = ContentParser()
    parser.feed(html)
    if parser.noindex or not parser.canonical or not trusted_url(parser.canonical) or parser.canonical.rstrip("/") != url.rstrip("/"):
        raise ValueError(f"Page must be indexable and self-canonical: {url}")
    if parser.heading_count < 1:
        raise ValueError(f"No primary heading on {url}")
    return hashlib.sha256("\n".join(parser.parts).encode()).hexdigest()


def sitemap_urls(xml):
    root = ET.fromstring(xml)
    ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    if root.tag != "{http://www.sitemaps.org/schemas/sitemap/0.9}urlset":
        raise ValueError("Expected a sitemap urlset.")
    urls = [node.text.strip() for node in root.findall("s:url/s:loc", ns) if node.text]
    if not 1 <= len(urls) <= 100 or any(not trusted_url(u) for u in urls):
        raise ValueError("Invalid or unexpected sitemap URLs.")
    return sorted(set(urls))


def submit(urls):
    payload = {"host": HOST, "key": KEY, "keyLocation": f"{ORIGIN}/{KEY}.txt", "urlList": urls}
    request = urllib.request.Request(ENDPOINT, data=json.dumps(payload).encode(),
                                     headers={"Content-Type": "application/json; charset=utf-8"}, method="POST")
    with urllib.request.urlopen(request, timeout=30) as response:
        if response.status not in (200, 202):
            raise RuntimeError(f"Unexpected IndexNow response: {response.status}")
        print(f"IndexNow accepted request: HTTP {response.status}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()
    if not re.fullmatch(r"[a-f0-9]{32}", KEY):
        raise ValueError("Invalid IndexNow key.")
    if get(f"{ORIGIN}/{KEY}.txt").strip() != KEY:
        raise RuntimeError("IndexNow verification key not yet live.")
    urls = sitemap_urls(get(ORIGIN + "/sitemap.xml"))
    previous = json.loads(STATE.read_text()) if STATE.exists() else {}
    current = {url: fingerprint(url, get(url)) for url in urls}
    changed = [url for url, digest in current.items() if previous.get(url) != digest]
    for url in previous.keys() - current.keys():
        if not trusted_url(url):
            continue
        try:
            get(url)
        except urllib.error.HTTPError as error:
            if error.code in (404, 410):
                changed.append(url)
            else:
                raise
    if not changed:
        print("No changes detected in published content.")
        return
    print("Changed or deleted production URLs:", *changed, sep="\n")
    if args.dry_run:
        return
    submit(changed)
    STATE.parent.mkdir(exist_ok=True)
    STATE.write_text(json.dumps(current, sort_keys=True, indent=2) + "\n")


if __name__ == "__main__":
    main()
