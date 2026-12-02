import sys, subprocess, time
from playwright.sync_api import sync_playwright
site, outdir = sys.argv[1], sys.argv[2]
routes = {"card":"#/card/cold-calling","cards":"#/cards/we-do","plan":"#/plan","print":"#/print","strategy":"#/strategy/modelling","coaching-cards":"#/coaching/cards"}
srv = subprocess.Popen(["python3","-m","http.server","8766","--bind","127.0.0.1"], cwd=site, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
try:
  with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    ctx=b.new_context(viewport={"width":1280,"height":900}); page=ctx.new_page()
    page.goto("http://127.0.0.1:8766/index.html#/"); page.wait_for_timeout(1000)
    page.evaluate("()=>localStorage.setItem('pbpro-access-v1', JSON.stringify({name:'QA',email:'qa@example.org',ts:Date.now()}))")
    for name,r in routes.items():
        page.goto("http://127.0.0.1:8766/index.html"+r); page.reload(); page.wait_for_timeout(1500)
        page.evaluate("""async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,40));} window.scrollTo(0,0);}"""); page.wait_for_timeout(400)
        page.emulate_media(media="print")
        fmt = "A5" if name in ("card","cards","coaching-cards") else "A4"
        page.pdf(path=f"{outdir}/{name}.pdf", format=fmt, print_background=True, prefer_css_page_size=True)
        page.emulate_media(media="screen")
    b.close()
finally: srv.terminate()
