import sys, json, asyncio, subprocess, time
from playwright.sync_api import sync_playwright
site, outdir = sys.argv[1], sys.argv[2]
routes = ["#/", "#/foundations", "#/research", "#/ethos", "#/plan", "#/print",
          "#/strategy/modelling", "#/strategy/think-pair-share", "#/card/cold-calling", "#/cards/we-do"]
srv = subprocess.Popen(["python3","-m","http.server","8765","--bind","127.0.0.1"], cwd=site, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
report=[]
try:
  with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    for vw in [(1280,900),(390,844)]:
        ctx = b.new_context(viewport={"width":vw[0],"height":vw[1]}, device_scale_factor=1)
        page = ctx.new_page()
        errs=[]; page.on("pageerror", lambda e: errs.append(str(e))); page.on("console", lambda m: errs.append(m.text) if m.type=="error" else None)
        # bypass access gate: pre-seed localStorage after first load
        page.goto("http://127.0.0.1:8765/index.html#/"); page.wait_for_timeout(1500)
        page.evaluate("""()=>localStorage.setItem('pbpro-access-v1', JSON.stringify({name:'QA',email:'qa@example.org',school:'QA',role:'Tester',ts:Date.now()}))""")
        page.on("requestfailed", lambda rq: errs.append("FAILED "+rq.url))
        page.reload(); page.wait_for_timeout(1500)
        for r in routes:
            page.goto("http://127.0.0.1:8765/index.html"+r); page.wait_for_timeout(900)
            page.evaluate("""async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,60));} window.scrollTo(0,0);}"""); page.wait_for_timeout(700)
            name=r.replace('#/','').replace('/','_') or 'home'
            page.screenshot(path=f"{outdir}/{vw[0]}-{name}.png", full_page=True)
            txt=page.inner_text("body")
            report.append({"vw":vw[0],"route":r,"chars":len(txt),"h1":page.locator("h1").all_inner_texts()[:2]})
        report.append({"vw":vw[0],"errors":errs})
        ctx.close()
    b.close()
finally:
    srv.terminate()
json.dump(report, open(f"{outdir}/report.json","w"), indent=1)
for r in report: print(r)
