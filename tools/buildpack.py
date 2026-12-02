#!/usr/bin/env python3
"""Builds downloads/coaching-with-the-playbook.pdf from pack/coaching-pack.html.

    python3 tools/buildpack.py            # writes downloads/coaching-with-the-playbook.pdf
    python3 tools/buildpack.py OUT.pdf    # writes somewhere else

Needs Python 3 with Playwright (pip install playwright). Uses system Chrome if present (PB_CHROME to override).
Every page must fit one A4 sheet: the build stops if any page's content runs over."""
import os, sys, pathlib, subprocess, time
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parents[1]
OUT = sys.argv[1] if len(sys.argv) > 1 else str(ROOT / "downloads" / "coaching-with-the-playbook.pdf")
CHROME = os.environ.get("PB_CHROME") or ("/usr/bin/google-chrome" if os.path.exists("/usr/bin/google-chrome") else None)
PORT = 8768
srv = subprocess.Popen(["python3", "-m", "http.server", str(PORT), "--bind", "127.0.0.1"], cwd=str(ROOT), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
try:
    with sync_playwright() as p:
        b = p.chromium.launch(args=["--no-sandbox"], **({"executable_path": CHROME} if CHROME else {}))
        page = b.new_page(viewport={"width": 794, "height": 1123})
        page.goto(f"http://127.0.0.1:{PORT}/pack/coaching-pack.html")
        page.wait_for_load_state("networkidle"); page.evaluate("document.fonts.ready")
        pages = page.evaluate("""()=>[...document.querySelectorAll('body > div')].map((d,i)=>{
            const r=d.getBoundingClientRect(); let over=false;
            d.querySelectorAll('*').forEach(e=>{const x=e.getBoundingClientRect(); if(x.bottom>r.bottom+0.5||x.right>r.right+0.5) over=true});
            return [i+1, d.scrollHeight<=d.clientHeight+1 && !over]})""")
        bad = [n for n, ok in pages if not ok]
        if bad:
            sys.exit(f"Pages running over A4: {bad}")
        page.emulate_media(media="print")
        page.pdf(path=OUT, format="A4", print_background=True, prefer_css_page_size=True)
        b.close()
        print(f"{OUT}: {len(pages)} pages")
finally:
    srv.terminate()
