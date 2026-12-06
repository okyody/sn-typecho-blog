#!/usr/bin/env python3
"""Build search index, RSS feed, and sitemap from static HTML metadata.

The static site stays dependency-free at runtime. This script is the small
build step that keeps discovery files in sync with article pages: it reads
titles, descriptions, dates, categories, and article text length from HTML,
then writes JSON/XML outputs consumed by the browser and feed readers.
"""
from __future__ import annotations

import html
import json
import math
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"
SITE = "https://okyody.github.io/sn-typecho-blog"
PAGES = [
    ("index.html", "page", "Home"),
    ("archive.html", "page", "Archive"),
    ("about.html", "page", "About"),
    ("categories/ai-models.html", "page", "AI Models"),
    ("categories/security.html", "page", "Security"),
    ("page2.html", "page", "Page 2"),
    ("page3.html", "page", "Page 3"),
    ("page4.html", "page", "Page 4"),
]


def text_of(fragment: str) -> str:
    fragment = re.sub(r"<script\b[^>]*>.*?</script>", " ", fragment, flags=re.S | re.I)
    fragment = re.sub(r"<style\b[^>]*>.*?</style>", " ", fragment, flags=re.S | re.I)
    fragment = re.sub(r"<[^>]+>", " ", fragment)
    return re.sub(r"\s+", " ", html.unescape(fragment)).strip()


def first(pattern: str, source: str, default: str = "") -> str:
    match = re.search(pattern, source, flags=re.S | re.I)
    return text_of(match.group(1)) if match else default


def meta_description(source: str) -> str:
    match = re.search(r'<meta\s+name="description"\s+content="([^"]*)"', source, flags=re.I)
    return html.unescape(match.group(1)).strip() if match else ""


def post_entry(path: Path) -> dict:
    source = path.read_text(encoding="utf-8")
    title = first(r"<h1[^>]*>(.*?)</h1>", source) or first(r"<title[^>]*>(.*?)</title>", source)
    title = title.replace(" · The One", "").strip()
    date_match = re.search(r'<time[^>]+datetime="(\d{4}-\d{2}-\d{2})"', source)
    date = date_match.group(1) if date_match else path.name[:10]
    category = first(r'<div class="post-meta">.*?<span>(.*?)</span>', source, "技术")
    body = first(r'<div class="article-body">(.*?)</div>\s*(?:<section class="related-box">|<div class="copyright-box">|</article>)', source)
    if not body:
        body = text_of(source)
    minutes = max(1, math.ceil(len(body) / 450))
    excerpt = meta_description(source) or body[:140]
    url = path.relative_to(DOCS).as_posix()
    return {
        "title": title,
        "url": url,
        "type": "post",
        "date": date,
        "category": category,
        "excerpt": excerpt,
        "readingMinutes": minutes,
        "keywords": " ".join([title, category, excerpt, body[:800]]),
    }


def page_entry(url: str, kind: str, label: str) -> dict:
    path = DOCS / url
    source = path.read_text(encoding="utf-8")
    title = first(r"<title[^>]*>(.*?)</title>", source).replace(" · The One", "") or label
    excerpt = meta_description(source)
    return {
        "title": title,
        "url": "" if url == "index.html" else url,
        "type": kind,
        "date": "2026-12-05",
        "category": label,
        "excerpt": excerpt,
        "readingMinutes": 1,
        "keywords": " ".join([title, label, excerpt, text_of(source)[:800]]),
    }


def main() -> int:
    posts = [post_entry(path) for path in sorted((DOCS / "posts").glob("*.html")) if "http-equiv=\"refresh\"" not in path.read_text(encoding="utf-8")]
    posts.sort(key=lambda item: item["date"], reverse=True)
    pages = [page_entry(url, kind, label) for url, kind, label in PAGES]
    index = {"generatedFrom": "tools/build_site_index.py", "site": SITE, "items": posts + pages}
    (DOCS / "assets/search-index.json").write_text(json.dumps(index, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    items = "\n".join(
        f"""    <item>
      <title>{html.escape(item['title'])}</title>
      <link>{SITE}/{item['url']}</link>
      <guid>{SITE}/{item['url']}</guid>
      <pubDate>{item['date']}T09:00:00+08:00</pubDate>
      <category>{html.escape(item['category'])}</category>
      <description>{html.escape(item['excerpt'])}</description>
    </item>"""
        for item in posts
    )
    (DOCS / "feed.xml").write_text(
        f"""<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>The One</title>
    <link>{SITE}/</link>
    <description>Notes on software, systems, and tools</description>
    <language>en</language>
{items}
  </channel>
</rss>
""",
        encoding="utf-8",
    )
    urls = [(item["url"], item["date"]) for item in pages + posts]
    (DOCS / "sitemap.xml").write_text(
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n"
        + "\n".join(f"  <url><loc>{SITE}/{url}</loc><lastmod>{date}</lastmod></url>" for url, date in urls)
        + "\n</urlset>\n",
        encoding="utf-8",
    )
    print(f"Built search index with {len(index['items'])} items, RSS with {len(posts)} posts, sitemap with {len(urls)} urls.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
