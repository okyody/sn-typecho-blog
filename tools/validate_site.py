#!/usr/bin/env python3
"""Validate the static site and repository metadata.

Checks are intentionally dependency-free so the same script can run locally
and in CI. It verifies HTML structure, internal links, image alt text,
basic SEO metadata, RSS/sitemap XML, search-index structure, service-worker
syntax, and JavaScript syntax when Node is available.
"""
from __future__ import annotations

import json
import subprocess
import sys
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlparse

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"}


class PageParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.stack: list[str] = []
        self.errors: list[str] = []
        self.links: list[str] = []
        self.images: list[dict[str, str]] = []
        self.title = ""
        self.description = ""
        self.in_title = False

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        data = {k: v or "" for k, v in attrs}
        if tag not in VOID:
            self.stack.append(tag)
        if tag == "title":
            self.in_title = True
        if tag == "meta" and data.get("name") == "description":
            self.description = data.get("content", "")
        for attr in ("href", "src"):
            if data.get(attr):
                self.links.append(data[attr])
        if tag == "img":
            self.images.append(data)

    def handle_startendtag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        self.handle_starttag(tag, attrs)
        if tag not in VOID and self.stack and self.stack[-1] == tag:
            self.stack.pop()

    def handle_endtag(self, tag: str) -> None:
        if tag == "title":
            self.in_title = False
        if tag in VOID:
            return
        if not self.stack:
            self.errors.append(f"unexpected closing tag </{tag}>")
            return
        if self.stack[-1] == tag:
            self.stack.pop()
        elif tag in self.stack:
            while self.stack and self.stack[-1] != tag:
                self.errors.append(f"unclosed <{self.stack.pop()}> before </{tag}>")
            self.stack.pop()
        else:
            self.errors.append(f"stray closing tag </{tag}>")

    def handle_data(self, data: str) -> None:
        if self.in_title:
            self.title += data.strip()


def local_target(page: Path, raw: str) -> Path | None:
    parsed = urlparse(raw)
    if parsed.scheme or parsed.netloc or raw.startswith(("#", "mailto:", "tel:", "javascript:")):
        return None
    path = unquote(parsed.path)
    if not path:
        return None
    if path.startswith("/"):
        return DOCS / path.lstrip("/")
    return (page.parent / path).resolve()


def main() -> int:
    failures: list[str] = []
    pages = sorted(DOCS.rglob("*.html"))
    if not pages:
        failures.append("no HTML pages found under docs/")
    for page in pages:
        parser = PageParser()
        parser.feed(page.read_text(encoding="utf-8"))
        rel = page.relative_to(ROOT)
        for error in parser.errors:
            failures.append(f"{rel}: {error}")
        if parser.stack:
            failures.append(f"{rel}: unclosed tags {parser.stack}")
        if not parser.title:
            failures.append(f"{rel}: missing <title>")
        if not parser.description:
            failures.append(f"{rel}: missing meta description")
        for image in parser.images:
            if not image.get("alt"):
                failures.append(f"{rel}: image missing alt: {image.get('src', '')}")
        for raw in parser.links:
            target = local_target(page, raw)
            if target is not None and not target.exists():
                failures.append(f"{rel}: broken local link {raw}")
    for xml_name in ("feed.xml", "sitemap.xml"):
        try:
            ET.parse(DOCS / xml_name)
        except Exception as exc:  # noqa: BLE001
            failures.append(f"docs/{xml_name}: invalid XML: {exc}")
    try:
        json.loads((DOCS / "site.webmanifest").read_text(encoding="utf-8"))
    except Exception as exc:  # noqa: BLE001
        failures.append(f"docs/site.webmanifest: invalid JSON: {exc}")
    try:
        search_index = json.loads((DOCS / "assets/search-index.json").read_text(encoding="utf-8"))
        items = search_index.get("items", [])
        if not items:
            failures.append("docs/assets/search-index.json: no items")
        for item in items:
            for field in ("title", "url", "type", "category", "excerpt", "readingMinutes"):
                if field not in item:
                    failures.append(f"docs/assets/search-index.json: item missing {field}: {item.get('title', '')}")
            target = DOCS / item.get("url", "")
            if item.get("url") and not target.exists():
                failures.append(f"docs/assets/search-index.json: missing target {item.get('url')}")
    except Exception as exc:  # noqa: BLE001
        failures.append(f"docs/assets/search-index.json: invalid JSON: {exc}")
    for js in (DOCS / "assets/app.js", DOCS / "sw.js", ROOT / "usr/themes/sn-handsome/assets/app.js"):
        result = subprocess.run(["node", "--check", str(js)], text=True, capture_output=True)
        if result.returncode != 0:
            failures.append(f"{js.relative_to(ROOT)}: node --check failed: {result.stderr.strip()}")
    if failures:
        print("Validation failed:")
        for failure in failures:
            print(f"- {failure}")
        return 1
    print(f"Validation passed: {len(pages)} HTML pages, RSS, sitemap, manifest, search index, service worker, and JavaScript syntax.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
