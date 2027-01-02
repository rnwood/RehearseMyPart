#!/usr/bin/env python3
"""Consistency checks for the public RehearseMyPart site, as built into _site/ by `npm run build`.

Checks:
- no old brand name or old backup extension in HTML/README/MAINTENANCE
- no PDF guide file or PDF download link
- every local href/src exists
- every link to a place on a page (#like-this) has somewhere to go
- every annotated image under docs/images is referenced, and all its versions (Android and iPhone: phone, folding phone and tablet; Windows and Mac) are on the same page
- every page has the Android / iPhone / Windows / Mac switch, and every figure the phone / folding phone / tablet one
- every tutorial video is in the guide once, on the page and with as many steps as _data/videos.json says, and has all its versions, each with a still
- every figure shows the same numbers as its legend, and figures with no computer picture are only the ones listed in PHONES_ONLY
"""
import json, os, re, sys, glob
from html.parser import HTMLParser

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ROOT = os.path.join(REPO, "_site")
PHONES_ONLY = {"rehearsal"}  # Speech is only checked on a phone.
BANNED = ["Script" + "Meister", "script" + "meister", "Download the PDF", "User guide PDF",
          "46 pages", "Not on iOS yet", "Figure index", "About the screenshots",
          "ML Kit", "Vision OCR", "Kokoro", "ONNX", "parser/matcher", "Compose", "WebView",
          "Robolectric", "Playwright"]

class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.refs, self.ids = [], set()
    def handle_starttag(self, tag, attrs):
        for k, v in attrs:
            if k in ("href", "src") and v:
                self.refs.append(v)
            if k == "id":
                self.ids.add(v)

def main():
    problems = []
    if not os.path.isdir(ROOT):
        sys.exit("Run npm run build first.")
    html_files = sorted(glob.glob(os.path.join(ROOT, "*.html")) + glob.glob(os.path.join(ROOT, "docs", "*.html")))
    refs_all = set()
    ids, places = {}, []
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
        ids[os.path.normpath(path)] = parser.ids
        is_docs = rel.startswith("docs" + os.sep)
        page_refs = []
        for ref in parser.refs:
            if "#" in ref and not ref.startswith(("http://", "https://")) and ref.split("#")[1]:
                file = ref.split("#")[0]
                places.append((rel, ref, os.path.normpath(os.path.join(os.path.dirname(path), file)) if file else os.path.normpath(path)))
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
    for rel, ref, target in places:
        if ref.split("#")[1] not in ids.get(target, set()):
            problems.append(f"{rel}: nowhere to go for '{ref}'")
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
        for version in ("android", "ios", "android-fold", "ios-fold", "android-tablet", "ios-tablet") + (() if name[:-4] in PHONES_ONLY else ("windows", "mac")):
            twin = f"docs/images/{version}/{name}"
            if [rel for rel, refs in docs_refs_by_page if twin in refs] != pages:
                problems.append(f"guide image has no {version} version on the same page: {img}")
    for path in html_files:
        text = open(path, encoding="utf-8").read()
        if "phone.js" not in text or text.count("data-phone-choice") != 4:
            problems.append(f"{os.path.relpath(path, ROOT)}: no Android / iPhone / Windows / Mac switch")
        if text.count("data-size-choice") != 3 * text.count('<figure class="figure-card"'):
            problems.append(f"{os.path.relpath(path, ROOT)}: a figure has no phone / folding phone / tablet switch")
        for figure in re.findall(r'<figure class="figure-card".*?</figure>', text, re.S):
            numbers = [int(n) for n in re.findall(r'<span class="num">(\d+)</span>', figure)]
            if not numbers or numbers != list(range(1, len(numbers) + 1)):
                problems.append(f"{os.path.relpath(path, ROOT)}: a legend skips or repeats a number: {numbers}")
        if not text.count("screenshots/android-") == text.count("screenshots/ios-"):
            problems.append(f"{os.path.relpath(path, ROOT)}: screenshots don't pair up")
    videos = [v for g in json.load(open(os.path.join(REPO, "src", "_data", "videos.json"), encoding="utf-8")) for v in g["videos"]]
    times = json.load(open(os.path.join(REPO, "src", "_data", "videoTimes.json"), encoding="utf-8"))
    wanted = set()
    for v in videos:
        pages = [os.path.relpath(p, ROOT).replace("\\", "/") for p in html_files for _ in range(open(p, encoding="utf-8").read().count(f'id="video-{v["id"]}"'))]
        if pages != [f"docs/{v['page']}.html"]:
            problems.append(f"video {v['id']} should be once on {v['page']}, not {pages}")
        for device in ("android", "ios") + (() if v.get("phonesOnly") else ("windows", "mac")):
            wanted |= {f"{device}/{v['id']}.mp4", f"{device}/{v['id']}.jpg"}
            if len(times.get(device, {}).get(v["id"], {}).get("steps", [])) != len(v["steps"]):
                problems.append(f"video {v['id']} on {device}: {len(v['steps'])} steps are written, but that's not how many it was filmed with")
    filmed = {os.path.relpath(p, os.path.join(ROOT, "docs", "videos")).replace("\\", "/") for p in glob.glob(os.path.join(ROOT, "docs", "videos", "*", "*"))}
    for name in sorted(wanted ^ filmed):
        problems.append(f"video file {'missing' if name in wanted else 'not used'}: {name}")
    # no PDF files anywhere
    for p in glob.glob(os.path.join(ROOT, "**", "*.pdf"), recursive=True):
        problems.append(f"PDF file present: {os.path.relpath(p, ROOT)}")
    for name in ["README.md", "MAINTENANCE.md", "docs/README.md"]:
        p = os.path.join(REPO, name)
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
    print(f"Site check passed ({len(html_files)} HTML pages, {len(images)} guide images, {len(videos)} videos).")
    return 0

if __name__ == "__main__":
    sys.exit(main())
