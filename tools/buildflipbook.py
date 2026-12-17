"""Build downloads/playbook-flipbook.pdf from the flipbook pages (flipbook/pages.html).

Run from the repository root after changing flipbook/pages.html or flipbook/flipbook.css:
    python3 tools/buildflipbook.py
Needs Python 3 with Playwright and Chrome (the same set-up as tools/functional.py).
The PDF is A5 portrait, one flipbook page per sheet, with working contents links, and
is the version to attach to an email."""
import os, subprocess, sys, time
from playwright.sync_api import sync_playwright

site = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
out = os.path.join(site, "downloads", "playbook-flipbook.pdf")
port = "8768"
srv = subprocess.Popen([sys.executable, "-m", "http.server", port, "--bind", "127.0.0.1"], cwd=site,
                       stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
try:
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=os.environ.get("CHROME", "/usr/bin/google-chrome"), args=["--no-sandbox"])
        page = b.new_page(viewport={"width": 900, "height": 1200})
        page.goto("http://127.0.0.1:" + port + "/flipbook/?print")
        page.wait_for_selector("[data-ready]")
        page.evaluate("document.fonts.ready")
        # background photos load lazily: wait until every one has decoded
        page.evaluate("""() => Promise.all([...document.querySelectorAll('.fl-ph')].map(e => new Promise(r => {
            const u = getComputedStyle(e).backgroundImage.slice(5, -2); const i = new Image(); i.onload = i.onerror = r; i.src = u; })))""")
        page.wait_for_timeout(500)
        page.emulate_media(media="print")
        page.pdf(path=out, format="A5", print_background=True, prefer_css_page_size=True,
                 margin={"top": "0", "right": "0", "bottom": "0", "left": "0"})
        b.close()
finally:
    srv.terminate()
print("wrote", out, os.path.getsize(out) // 1024, "KB")
