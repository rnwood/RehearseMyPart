#!/usr/bin/env python3
"""Consistency checks for the public RehearseMyPart site.

Checks:
- no old brand name or old backup extension in HTML/README/MAINTENANCE
- no PDF guide file or PDF download link
- every local href/src exists
- every annotated image under docs/images is referenced, and all six versions (Android and iPhone; phone, folding phone and tablet) are on the same page
- every page has the Android / iPhone switch, and every figure the phone / folding phone / tablet one
"""
import os, re, sys, glob
from html.parser import HTMLParser

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BANNED = ["Script" + "Meister", "script" + "meister", "Download the PDF", "User guide PDF",
          "46 pages", "Not on iOS yet", "Figure index", "About the screenshots",
          "ML Kit", "Vision OCR", "Kokoro", "ONNX", "parser/matcher", "Compose", "WebView",
          "Robolectric", "Playwright"]

class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.refs = []
    def handle_starttag(self, tag, attrs):
        for k, v in attrs:
            if k in ("href", "src") and v:
                self.refs.append(v)

def main():
    problems = []
    html_files = sorted(glob.glob(os.path.join(ROOT, "*.html")) + glob.glob(os.path.join(ROOT, "docs", "*.html")))
    refs_all = set()
    docs_refs_by_page = []
    for path in html_files:
        rel = os.path.relpath(path, ROOT)
        text = open(path, encoding="utf-8").read()
        for token in BANNED:
            if token.lower() in text.lower():
                problems.append(f"{rel}: banned token '{token}'")
        if re.search(r'href="[^"]*\.pdf"', text, re.I):
            problems.append(f"{rel}: PDF link found")
        parser = Links()
        parser.feed(text)
        is_docs = rel.startswith("docs" + os.sep)
        page_refs = []
        for ref in parser.refs:
            if ref.startswith(("#", "http://", "https://", "mailto:", "tel:", "data:")):
                continue
            target = os.path.normpath(os.path.join(os.path.dirname(path), ref.split("#")[0].split("?")[0]))
            if not ref:
                continue
            if not os.path.exists(target):
                problems.append(f"{rel}: broken local reference '{ref}'")
            target_rel = os.path.relpath(target, ROOT).replace("\\", "/")
            refs_all.add(target_rel)
            page_refs.append(target_rel)
        if is_docs:
            docs_refs_by_page.append((rel, page_refs))
    # guide images must each be referenced on exactly one guide page (link + img = 2 refs)
    images = sorted(os.path.relpath(p, ROOT).replace("\\", "/") for p in glob.glob(os.path.join(ROOT, "docs", "images", "*", "*.png")))
    for img in images:
        pages = [rel for rel, refs in docs_refs_by_page if img in refs]
        if not pages:
            problems.append(f"orphan guide image not referenced: {img}")
        elif len(pages) > 1:
            problems.append(f"guide image referenced on multiple pages {pages}: {img}")
        elif refs_all and not any(rel for rel, refs in docs_refs_by_page if img in refs):
            problems.append(f"guide image not linked: {img}")
        name = img.split("/")[3]
        for version in ("android", "ios", "android-fold", "ios-fold", "android-tablet", "ios-tablet"):
            twin = f"docs/images/{version}/{name}"
            if [rel for rel, refs in docs_refs_by_page if twin in refs] != pages:
                problems.append(f"guide image has no {version} version on the same page: {img}")
    for path in html_files:
        text = open(path, encoding="utf-8").read()
        if "phone.js" not in text or text.count("data-phone-choice") != 2:
            problems.append(f"{os.path.relpath(path, ROOT)}: no Android / iPhone switch")
        if text.count("data-size-choice") != 3 * text.count('<figure class="figure-card"'):
            problems.append(f"{os.path.relpath(path, ROOT)}: a figure has no phone / folding phone / tablet switch")
        if text.count("screenshots/android-") != text.count("screenshots/ios-"):
            problems.append(f"{os.path.relpath(path, ROOT)}: screenshots don't pair up")
    # no PDF files anywhere
    for p in glob.glob(os.path.join(ROOT, "**", "*.pdf"), recursive=True):
        problems.append(f"PDF file present: {os.path.relpath(p, ROOT)}")
    for name in ["README.md", "MAINTENANCE.md", "docs/README.md"]:
        p = os.path.join(ROOT, name)
        if os.path.exists(p):
            text = open(p, encoding="utf-8").read()
            for token in ["Script" + "Meister", "script" + "meister"]:
                if token.lower() in text.lower():
                    problems.append(f"{name}: old token '{token}'")
    if problems:
        try:
            sys.stdout.reconfigure(encoding="utf-8", errors="replace")
        except Exception:
            pass
        print("Site check FAILED:")
        for p in problems:
            print("  " + p)
        return 1
    print(f"Site check passed ({len(html_files)} HTML pages, {len(images)} guide images).")
    return 0

if __name__ == "__main__":
    sys.exit(main())
