import subprocess, time, json, sys, re
from playwright.sync_api import sync_playwright
import os, pathlib
# Portable: runs from any clone.  python3 tools/functional.py
#   PB_SITE      folder to serve (default: the repository root)
#   PB_OUT       where results are written (default: tools/out, not committed)
#   PB_CHROME    a Chrome/Chromium binary (default: system Chrome if present, else Playwright's own)
#   PB_BASELINE  git ref whose strategy text must be unchanged (default: origin/main, then main)
ROOT=pathlib.Path(__file__).resolve().parents[1]
site=os.environ.get("PB_SITE") or str(ROOT); PORT=8767; U=f"http://127.0.0.1:{PORT}/index.html"
OUT=pathlib.Path(os.environ.get("PB_OUT") or ROOT/"tools"/"out"); OUT.mkdir(parents=True, exist_ok=True)
CHROME=os.environ.get("PB_CHROME") or ("/usr/bin/google-chrome" if os.path.exists("/usr/bin/google-chrome") else None)
LAUNCH=dict(args=["--no-sandbox"], **({"executable_path":CHROME} if CHROME else {}))
srv=subprocess.Popen(["python3","-m","http.server",str(PORT),"--bind","127.0.0.1"],cwd=site,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
R=[]
def ok(name,cond,extra=""): R.append({"test":name,"pass":bool(cond),"detail":str(extra)[:900]}); print(("PASS " if cond else "FAIL ")+name, (extra if not cond else ""))
GATE="()=>localStorage.setItem('pbpro-access-v1',JSON.stringify({name:'QA',email:'qa@example.org',ts:Date.now()}))"
CSP=[l.split(": ",1)[1] for l in open(site+"/_headers") if "Content-Security-Policy" in l][0].strip()
def ctx_with(b, w=1280, h=900, csp=False, **kw):
    ctx=b.new_context(viewport={"width":w,"height":h}, **kw); page=ctx.new_page()
    errs=[]; fails=[]; hosts=set()
    page.on("pageerror",lambda e:errs.append("PAGEERROR "+str(e)))
    page.on("console",lambda m: errs.append("CONSOLE "+m.text) if m.type=="error" else None)
    page.on("response",lambda r: fails.append(f"{r.status} {r.url}") if r.status>=400 else None)
    page.on("request",lambda rq: hosts.add(re.sub(r'^https?://([^/]+).*',r'\1',rq.url)))
    if csp:
        def handle(route):
            resp=route.fetch(); hd=dict(resp.headers); hd["content-security-policy"]=CSP
            route.fulfill(response=resp, headers=hd)
        page.route("**/index.html*", handle)
    return ctx,page,errs,fails,hosts
def nav(page,r,wait=700):
    page.goto(U+r); page.wait_for_timeout(wait)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(**LAUNCH)
    # ---------- fresh-load checks ----------
    ctx,page,errs,fails,hosts=ctx_with(b)
    nav(page,"#/",1200)
    ok("gate shown on first visit", page.locator(".gate").count()==1)
    ok("gate autofocuses the first field", page.evaluate("()=>document.activeElement.id")=="gate-name")
    # gate validation: no POST on bad input
    posts=[]; page.route("**/", lambda route: (posts.append(route.request.post_data), route.fulfill(status=200, body="ok")) if route.request.method=="POST" else route.continue_())
    page.click(".gate-btn"); page.wait_for_timeout(300)
    ok("gate requires name and focuses it", page.locator(".gate-err").count()==1 and page.evaluate("()=>document.activeElement.id")=="gate-name" and not posts)
    page.fill("#gate-name","QA Tester"); page.fill("#gate-email","not-an-email"); page.click(".gate-btn"); page.wait_for_timeout(300)
    ok("gate rejects bad email, aria-invalid set, no POST", page.locator("#gate-email[aria-invalid='true']").count()==1 and not posts)
    page.fill("#gate-email","qa@example.org"); page.click(".gate-btn"); page.wait_for_timeout(1500)
    ok("gate unlocks after valid submit", page.locator(".gate").count()==0)
    hidden=set(re.findall(r'name="([^"]+)"', re.search(r'<form name="playbook-access".*?</form>', open(site+"/index.html").read(), re.S).group(0)))-{"playbook-access"}|{"form-name"}
    sent=set(k for k in (posts[0] or "").split("&") for k in [k.split("=")[0]])
    ok("gate POST field set matches hidden Netlify form (incl. honeypot)", posts and sent==hidden, f"sent={sorted(sent)} hidden={sorted(hidden)}")
    page.unroute("**/")
    page.goto(U+"#/"); page.reload(); page.wait_for_timeout(900); page.keyboard.press("Tab")
    ok("skip link first after unlock (fresh load)", "skip" in page.evaluate("()=>document.activeElement.className"))
    # ---------- home ----------
    ok("15 strategy chips on home", page.locator(".strat-chip").count()==15, page.locator(".strat-chip").count())
    ok("3 phase stations", page.locator(".phase-station").count()==3)
    ok("heading order has no skips on home", page.evaluate("()=>{const hs=[...document.querySelectorAll('main h1,main h2,main h3,main h4')].map(h=>+h.tagName[1]);let ok=true;for(let i=1;i<hs.length;i++) if(hs[i]>hs[i-1]+1) ok=false;return ok}"))
    page.click(".chip-filter:has-text('We Do')"); page.wait_for_timeout(300)
    ok("filter We Do shows 1 station and aria-pressed", page.locator(".phase-station").count()==1 and page.locator(".chip-filter[aria-pressed='true']").count()==1)
    page.click(".chip-filter:has-text('All')"); page.wait_for_timeout(300)
    # ---------- strategy ----------
    page.click(".strat-chip:has-text('Mini-whiteboards')"); page.wait_for_timeout(800)
    ok("strategy route", page.url.endswith("#/strategy/mini-whiteboards"), page.url)
    ok("heading order has no skips on strategy page", page.evaluate("()=>{const hs=[...document.querySelectorAll('main h1,main h2,main h3,main h4')].map(h=>+h.tagName[1]);let ok=true;for(let i=1;i<hs.length;i++) if(hs[i]>hs[i-1]+1) ok=false;return ok}"), page.evaluate("()=>[...document.querySelectorAll('main h1,main h2,main h3,main h4')].map(h=>h.tagName+':'+h.textContent.trim().slice(0,20)).join(' | ')"))
    page.click(".act-btn:has-text('Mark as tried')"); page.wait_for_timeout(400)
    ok("mark as tried persisted + aria-pressed + announced", page.evaluate("()=>JSON.parse(localStorage.getItem('pbpro-tried-v1')||'{}')['mini-whiteboards']===true") and page.locator(".act-btn[aria-pressed='true']").count()==1 and "tried" in page.locator("#pb-live").inner_text().lower())
    ok("reflection box is an accessible textbox", page.locator(".jr-box[role='textbox'][aria-labelledby]").count()==1)
    jb=page.locator(".jr-box").first; jb.click(); page.keyboard.type("Test reflection note"); page.keyboard.press("Tab"); page.wait_for_timeout(600)
    ok("reflection saved to device", "Test reflection note" in (page.evaluate("()=>localStorage.getItem('pbpro-notes-v1')") or ""))
    ok("'On this page' links are keyboard-reachable hrefs", page.evaluate("()=>[...document.querySelectorAll('.side-nav a')].every(a=>a.getAttribute('href'))"))
    # ---------- search ----------
    page.keyboard.press("/"); page.wait_for_timeout(300)
    ok("search opens with / as a labelled dialog", page.locator(".search-panel[role='dialog'][aria-modal='true']").count()==1 and page.locator(".search-field input[aria-label]").count()==1)
    page.keyboard.type("cold"); page.wait_for_timeout(300)
    ok("search finds Cold Calling", page.locator(".sr-item[role='option']:has-text('Cold Calling')").count()>=1)
    page.keyboard.press("Tab"); page.keyboard.press("Tab"); page.wait_for_timeout(100)
    ok("Tab stays inside search dialog", page.evaluate("()=>!!document.activeElement.closest('.search-panel')"))
    page.keyboard.press("Escape"); page.wait_for_timeout(300)
    ok("Escape closes search and restores focus to opener", page.locator(".search-ov").count()==0 and page.evaluate("()=>document.activeElement.tagName")!="BODY")
    page.keyboard.press("/"); page.wait_for_timeout(200)
    for q in ["(*","   ","x"*200]:
        page.fill(".search-field input", q); page.wait_for_timeout(150)
    ok("search survives odd queries", page.locator(".search-ov").count()==1 and not [e for e in errs if "PAGEERROR" in e])
    page.fill(".search-field input","cold"); page.keyboard.press("Enter"); page.wait_for_timeout(600)
    ok("search result navigates", "cold-calling" in page.url)
    # ---------- edit mode ----------
    nav(page,"#/",700)
    ok("home shows compact dialogue rows, not full strips", page.locator(".phase-station .dlg-row").count()==3 and page.locator(".phase-station .dlg-card").count()==0)
    ok("Edit is in the footer under 'For playbook leads', not in the top bar", page.locator(".tb-edit").count()==0 and page.locator(".topbar button").count()==2 and page.locator(".footer .f-edit").count()==1)
    page.click(".footer .f-edit"); page.wait_for_timeout(500)
    ok("edit mode on: banner + body.editing + full dialogue strips editable", page.evaluate("()=>document.body.classList.contains('editing')") and page.locator(".edit-banner").count()==1 and page.locator(".phase-station .dlg-card").count()==3)
    with page.expect_download() as d: page.click(".eb-btn:has-text('Export content file')")
    txt=open(d.value.path(),encoding="utf-8").read()
    ok("export content file carries v3.0 and photo paths, no base64", 'version": "3.0"' in txt and "photos/hero-maths-lesson.jpg" in txt and "base64" not in txt, f"{len(txt)} chars")
    page.click(".eb-btn:has-text('Done')"); page.wait_for_timeout(300)
    ok("edit mode off after Done", not page.evaluate("()=>document.body.classList.contains('editing')"))
    # ---------- cards / plan / routes ----------
    nav(page,"#/card/cold-calling"); ok("card view renders", page.locator(".qr-card").count()==1)
    nav(page,"#/cards/we-do",900); ok("We Do card set = 5 cards", page.locator(".qr-card").count()==5)
    nav(page,"#/plan")
    ok("plan fields are labelled textboxes", page.locator(".ap-box[role='textbox'][aria-labelledby]").count()>=18 and page.evaluate("()=>[...document.querySelectorAll('.ap-field label')].every(l=>document.getElementById(l.htmlFor))"))
    box=page.locator(".ap-box").first; box.click(); page.keyboard.type("Jane Doe"); page.keyboard.press("Tab"); page.wait_for_timeout(500)
    page.reload(); page.wait_for_timeout(900)
    ok("action plan value survives reload", "Jane Doe" in page.locator(".ap-box").first.inner_text())
    ok("plan page lead keeps the on-screen hint out of print", page.locator(".ph-lead .no-print").count()==1)
    for r,sel in [("#/foundations",".precond"),("#/research",".rcard"),("#/ethos",".ethos-hero"),("#/print",".pb-book")]:
        nav(page,r); ok("route "+r, page.locator(sel).count()>=1)
    ok("print view has a contents page", page.locator(".pb-toc li").count()>=7)
    nav(page,"#/research",900); ok("research page hides empty media placeholders", page.locator(".vc-ph").count()==0)
    for r in ["#/strategy/does-not-exist","#/card/nope","#/cards/nope","#/garbage"]:
        nav(page,r,500); ok("unknown route renders safely "+r, page.locator("main").inner_text().strip()!="" and not [e for e in errs if "PAGEERROR" in e])
    # ---------- XSS: payloads in every sink are escaped ----------
    page.evaluate("""()=>{const n=JSON.parse(localStorage.getItem('pbpro-notes-v1')||'{}'); n['modelling']='<img src=x onerror="window.__pwned=1">'; localStorage.setItem('pbpro-notes-v1',JSON.stringify(n));
      const pl=JSON.parse(localStorage.getItem('pbpro-plan-v1')||'{}'); pl.name='<img src=x onerror="window.__pwned=2">'; localStorage.setItem('pbpro-plan-v1',JSON.stringify(pl));}""")
    nav(page,"#/strategy/modelling"); page.reload(); page.wait_for_timeout(800); nav(page,"#/plan",800)
    ok("stored payloads are escaped, not executed", page.evaluate("()=>window.__pwned===undefined") and "<img" in page.locator(".ap-box").first.inner_text())
    ok("no 4xx/5xx responses across routes", not fails, fails[:5])
    ok("no external hosts contacted", hosts<= {f"127.0.0.1:{PORT}"}, sorted(hosts))
    ok("no page errors across the main run", not [e for e in errs if "PAGEERROR" in e], errs[:5])
    ctx.close()
    # ---------- resilience: corrupt / legacy storage ----------
    for label,setup in [("corrupt content JSON","localStorage.setItem('pbpro-content-v1','{bad')"),("structurally empty content","localStorage.setItem('pbpro-content-v1',JSON.stringify({meta:{}}))"),("stale 2.0 content","localStorage.setItem('pbpro-content-v1',JSON.stringify({...window.PB, meta:{...window.PB.meta, version:'2.0', title:'OLD TITLE'}}))"),("legacy plan without rows","localStorage.setItem('pbpro-plan-v1','{}')"),("non-object notes","localStorage.setItem('pbpro-notes-v1','\"oops\"')")]:
        ctx,page,errs,fails,hosts=ctx_with(b); nav(page,"#/",800); page.evaluate(GATE); page.evaluate("()=>"+setup); page.reload(); page.wait_for_timeout(1000)
        nav(page,"#/plan",700)
        ok("resilient to "+label, page.locator("main").inner_text().strip()!="" and page.locator(".ap-row").count()==4 and not [e for e in errs if "PAGEERROR" in e] and "OLD TITLE" not in page.locator("body").inner_text(), errs[:2])
        ctx.close()
    # error boundary
    ctx,page,errs,fails,hosts=ctx_with(b); nav(page,"#/",800); page.evaluate(GATE)
    page.add_init_script("Object.defineProperty(window,'PB',{get(){return {meta:{version:'3.0'},strategies:[{id:'x',title:'X',phase:'i-do'}],phases:[{id:'i-do',label:'I Do'}]}}})")
    page.reload(); page.wait_for_timeout(1200)
    ok("error boundary shows recovery card instead of blank page", page.locator("body").inner_text().strip()!="" and (page.locator(".boot[role='alert']").count()==1 or page.locator("main").count()==1), page.locator("body").inner_text()[:120])
    ctx.close()
    # ---------- CSP from _headers does not break the app ----------
    ctx,page,errs,fails,hosts=ctx_with(b,csp=True); nav(page,"#/",1200); page.evaluate(GATE); page.reload(); page.wait_for_timeout(1200)
    nav(page,"#/strategy/modelling",900)
    ok("app runs under the published Content-Security-Policy", page.locator(".strat-chip, .dt-head").count()>=1 and not [e for e in errs if "Content Security Policy" in e or "PAGEERROR" in e], [e for e in errs if "Content" in e][:3])
    ctx.close()
    # ---------- theme engine ----------
    ctx,page,errs,fails,hosts=ctx_with(b); nav(page,"#/",800); page.evaluate(GATE)
    page.evaluate("()=>localStorage.setItem('pbpro-content-v1',JSON.stringify({...window.PB, meta:{...window.PB.meta, brand:'#1f3a72', accent:'#f0b429'}}))"); page.reload(); page.wait_for_timeout(1000)
    ok("theme engine applies a school palette", page.evaluate("()=>document.documentElement.style.getPropertyValue('--green-700')").strip().lower()=="#1f3a72")
    page.evaluate("()=>{localStorage.removeItem('pbpro-edits-v1'); localStorage.setItem('pbpro-content-v1',JSON.stringify({...window.PB, meta:{...window.PB.meta, brand:'red;background:url(javascript:1)'}}))}"); page.reload(); page.wait_for_timeout(1000)
    ok("theme engine rejects a non-hex brand value", page.evaluate("()=>document.querySelector('meta[name=theme-color]').content")=="#16633b")
    ctx.close()
    # ---------- mobile ----------
    m,mp,merrs,mfails,mh=ctx_with(b,390,844); nav(mp,"#/",800); mp.evaluate(GATE); mp.reload(); mp.wait_for_timeout(900)
    for r in ["#/","#/strategy/modelling","#/card/cold-calling","#/plan","#/research"]:
        nav(mp,r); sw=mp.evaluate("()=>document.documentElement.scrollWidth"); ok("mobile no horizontal overflow "+r, sw<=390, sw)
    nav(mp,"#/"); ok("mobile wordmark not truncated", mp.evaluate("()=>{const e=document.querySelector('.brand-school');return e&&e.scrollWidth<=e.clientWidth+1}"))
    ok("mobile plan button shows a visible label", mp.locator(".tb-plan .lbl-short").is_visible())
    m.close()
    # ---------- instructional coaching with the playbook ----------
    ctx,page,errs,fails,hosts=ctx_with(b,csp=True); nav(page,"#/",900); page.evaluate(GATE); page.reload(); page.wait_for_timeout(900)
    card = page.locator(".found-band .fcard:has-text('Instructional Coaching with the playbook')")
    ok("'Before the journey begins' holds the Instructional Coaching card", card.count()==1 and card.is_visible() and page.locator(".coach-band").count()==0)
    card.click(); page.wait_for_timeout(600)
    ok("coaching route", page.url.endswith("#/coaching") and page.locator(".coach-week").count()==5 and page.locator("main h1").inner_text().strip()=="Instructional Coaching with the playbook", page.url)
    ok("coaching page: 12 agreement terms and 5 conversation lines", page.locator(".coach-terms li").count()==12 and page.locator(".coach-lines li").count()==5)
    ok("coaching page lists a visit sheet for all 15 strategies", page.locator(".coach-sheets a").count()==15, page.locator(".coach-sheets a").count())
    ok("heading order has no skips on coaching page", page.evaluate("()=>{const hs=[...document.querySelectorAll('main h1,main h2,main h3,main h4')].map(h=>+h.tagName[1]);let ok=true;for(let i=1;i<hs.length;i++) if(hs[i]>hs[i-1]+1) ok=false;return ok}"))
    pdf=page.locator(".coach a[download]").get_attribute("href"); r=page.request.get(U.rsplit("/",1)[0]+"/"+pdf)
    ok("coaching pack PDF is served", r.status==200 and r.body()[:4]==b"%PDF", r.status)
    page.click(".coach-sheets a:has-text('Mini-whiteboards')"); page.wait_for_timeout(600)
    n=page.evaluate("()=>window.PB.strategies.find(s=>s.id==='mini-whiteboards').excellent.length")
    ok("visit sheet route pre-fills the strategy's excellent execution points", page.url.endswith("#/coaching/visit/mini-whiteboards") and page.locator(".cv-table tbody tr").count()==n and n>0, page.url)
    ok("visit sheet hides the site footer", page.locator("footer.footer").count()==0)
    nav(page,"#/coaching/visit/not-a-strategy",500); ok("unknown visit sheet shows Not found, no crash", "Not found" in page.locator("main").inner_text())
    nav(page,"#/strategy/modelling",700); page.click(".act-btn:has-text('Coaching visit sheet')"); page.wait_for_timeout(500)
    ok("strategy page links to its coaching visit sheet", page.url.endswith("#/coaching/visit/modelling"), page.url)
    page.evaluate("()=>{const c=JSON.parse(JSON.stringify(window.PB)); delete c.coaching; localStorage.setItem('pbpro-content-v1',JSON.stringify(c))}"); nav(page,"#/coaching",500); page.reload(); page.wait_for_timeout(900)
    ok("saved 3.0 content without a coaching section still gets the coaching page", page.locator(".coach-week").count()==5)
    ok("coaching pages: no console or page errors, no CSP violations", not errs, errs[:3])
    ctx.close()
    m,mp,merrs,mfails,mh=ctx_with(b,390,844); nav(mp,"#/",800); mp.evaluate(GATE); mp.reload(); mp.wait_for_timeout(900)
    for r in ["#/coaching","#/coaching/visit/cold-calling"]:
        nav(mp,r); sw=mp.evaluate("()=>document.documentElement.scrollWidth"); ok("mobile no horizontal overflow "+r, sw<=390, sw)
    m.close()
    # =====================================================================================
    # Batch 1: safe updates, findable guidance, accessibility, privacy
    # =====================================================================================
    import hashlib, shutil
    def fresh(w=1280,h=900,**kw):
        c,pg,e,f,hs=ctx_with(b,w,h,**kw); nav(pg,"#/",700); pg.evaluate(GATE); pg.reload(); pg.wait_for_timeout(700); return c,pg,e
    LSJ=lambda pg,k: pg.evaluate("(k)=>localStorage.getItem(k)",k)
    # ---------- P0-1: an old full saved copy is converted, backed up, and not assumed to be all edits ----------
    SEED="""()=>{const c=JSON.parse(JSON.stringify(window.PB)); c.strategies[1].steps[0]='DEVICE EDIT step'; c.coaching.title='Coaching with the playbook'; delete c.meta.inclusionNote; localStorage.setItem('pbpro-content-v1',JSON.stringify(c))}"""
    c1,page,errs=fresh(); page.evaluate(SEED); before=LSJ(page,"pbpro-content-v1"); page.reload(); page.wait_for_timeout(1000)
    rec=json.loads(LSJ(page,"pbpro-edits-v1") or "{}")
    ok("migration keeps the old saved copy untouched as a backup", LSJ(page,"pbpro-content-v1")==before)
    ok("migration carries only the real difference, marked unconfirmed", list(rec.get("units",{}).keys())==["strategies/cold-calling/steps"] and rec["units"]["strategies/cold-calling/steps"]["origin"]=="carried", list(rec.get("units",{}).keys()))
    ok("a saved value that equals an earlier published value is refreshed, not treated as an edit", rec.get("migration",{}).get("refreshed")==1 and rec["migration"]["carried"]==1, rec.get("migration"))
    nav(page,"#/coaching",600); ok("refreshed field shows the published text", page.locator("main h1").inner_text().strip()=="Instructional Coaching with the playbook")
    nav(page,"#/strategy/cold-calling",600)
    ok("carried-over change is still shown, with a notice on the page", "DEVICE EDIT step" in page.locator("main").inner_text() and "carried over" in page.locator(".edits-notice").inner_text())
    ok("a field added to the published content reaches a device with saved edits", page.locator(".inclusion-note").count()==1)
    # a correction published later: unedited strategies update, the edited field keeps the device's text and says so
    def corrected(route):
        body=open(os.path.join(site,"content.js"),encoding="utf-8").read()
        body=body.replace('summary: "Show children what success looks like','summary: "PUBLISHED CORRECTION. Show children what success looks like',1).replace('"Pose a clear question to the whole class."','"PUBLISHED CHANGE to an edited step."',1)
        assert "PUBLISHED CORRECTION" in body and "PUBLISHED CHANGE" in body
        route.fulfill(status=200, content_type="application/javascript", body=body)
    page.route("**/content.js", corrected); page.reload(); page.wait_for_timeout(1000)
    nav(page,"#/strategy/modelling",600); ok("a published correction to an unedited strategy reaches a device with saved edits", "PUBLISHED CORRECTION" in page.locator("main").inner_text())
    nav(page,"#/strategy/cold-calling",600); ok("the device's own change to another strategy is kept", "DEVICE EDIT step" in page.locator("main").inner_text() and "PUBLISHED CHANGE" not in page.locator("main").inner_text())
    page.click(".edits-notice .en-btn:has-text('Review changes')"); page.wait_for_timeout(300)
    ok("review panel lists the change, both versions, and flags that the published one has moved on", page.locator(".edits-panel[role='dialog'] .er-item").count()==1 and "PUBLISHED CHANGE" in page.locator(".er-val.pub").inner_text() and page.locator(".er-note").count()==1)
    ok("review panel offers the backup for download", page.locator(".er-foot button:has-text('Download the backup')").count()==1)
    with page.expect_download() as d: page.click(".er-foot button:has-text('Download the backup')")
    ok("downloaded backup is the old saved copy, byte for byte", open(d.value.path(),encoding="utf-8").read()==before)
    page.click(".er-item button:has-text('Keep this device')"); page.wait_for_timeout(200)
    ok("'Keep' confirms a carried-over change", json.loads(LSJ(page,"pbpro-edits-v1"))["units"]["strategies/cold-calling/steps"]["origin"]=="edit" and "not confirmed" not in page.locator(".er-item").inner_text())
    page.click(".er-item button:has-text('Use the published version')"); page.wait_for_timeout(300); page.keyboard.press("Escape"); page.wait_for_timeout(200)
    ok("'Use the published version' drops the change; notice goes; backup stays", "PUBLISHED CHANGE" in page.locator("main").inner_text() and page.locator(".edits-notice").count()==0 and LSJ(page,"pbpro-content-v1")==before)
    ok("migration and review: no console or page errors", not errs, errs[:3]); c1.close()
    # without the history file nothing is dropped silently: every difference is carried for review
    c1,page,errs=fresh(); page.route("**/content-history.js", lambda r: r.fulfill(status=200, content_type="application/javascript", body="/* none */"))
    page.evaluate(SEED); page.reload(); page.wait_for_timeout(1000); rec=json.loads(LSJ(page,"pbpro-edits-v1"))
    ok("with no publishing history, every difference is carried for review and none is discarded", sorted(rec["units"].keys())==["coaching/title","strategies/cold-calling/steps"] and rec["migration"]["refreshed"]==0 and all(u["origin"]=="carried" for u in rec["units"].values()), list(rec["units"].keys())); c1.close()
    # unreadable or older-release copies are set aside, kept, and announced
    for label,setup in [("corrupt","localStorage.setItem('pbpro-content-v1','{bad')"),("2.0","localStorage.setItem('pbpro-content-v1',JSON.stringify({...window.PB, meta:{...window.PB.meta, version:'2.0', title:'OLD TITLE'}}))")]:
        c1,page,errs=fresh(); page.evaluate("()=>"+setup); before=LSJ(page,"pbpro-content-v1"); page.reload(); page.wait_for_timeout(900)
        ok(f"a {label} saved copy is set aside: nothing shown from it, backup kept, notice shown", LSJ(page,"pbpro-content-v1")==before and "OLD TITLE" not in page.locator("body").inner_text() and "kept as a backup" in page.locator(".edits-notice").inner_text() and not errs, errs[:2]); c1.close()
    # ---------- P0-1 / P0-2: editing now saves changes only ----------
    c1,page,errs=fresh(); nav(page,"#/strategy/mini-whiteboards",600)
    page.click(".footer .f-edit"); page.wait_for_timeout(400)
    ok("Edit mode explains that changes stay on this device", "stay on this device only" in page.locator(".edit-banner").inner_text())
    el=page.locator("main [contenteditable='true']").first; orig=el.inner_text(); el.click(); page.keyboard.press("End"); page.keyboard.type(" ZZEDIT"); page.keyboard.press("Tab"); page.wait_for_timeout(400)
    rec=json.loads(LSJ(page,"pbpro-edits-v1") or "{}"); keys=list(rec.get("units",{}).keys())
    ok("an edit saves one changed field, not a copy of the content", len(keys)==1 and keys[0].startswith("strategies/mini-whiteboards/") and rec["units"][keys[0]]["origin"]=="edit" and LSJ(page,"pbpro-content-v1") is None and len(LSJ(page,"pbpro-edits-v1"))<2000, keys)
    page.click(".edit-banner .eb-btn:has-text('Done')"); page.reload(); page.wait_for_timeout(900)
    ok("the edit survives a reload and the notice says this device differs", "ZZEDIT" in page.locator("main").inner_text() and "1 edited item" in page.locator(".edits-notice").inner_text())
    page.click(".edits-notice button:has-text('See the published version')"); page.wait_for_timeout(300)
    ok("'See the published version' shows the published text without deleting the edit", "ZZEDIT" not in page.locator("main").inner_text() and len(json.loads(LSJ(page,"pbpro-edits-v1"))["units"])==1)
    page.click(".edits-notice button:has-text('Back to this device')"); page.wait_for_timeout(300)
    page.once("dialog", lambda dl: dl.accept()); page.click(".edits-notice button:has-text('Reset')"); page.wait_for_timeout(400)
    ok("Reset works from the notice, outside Edit mode", "ZZEDIT" not in page.locator("main").inner_text() and page.locator(".edits-notice").count()==0 and json.loads(LSJ(page,"pbpro-edits-v1"))["units"]=={})
    ok("editing: no console or page errors", not errs, errs[:3]); c1.close()
    # ---------- P1-1 / P1-2: search ----------
    c1,page,errs=fresh()
    def search(q):
        page.keyboard.press("Escape"); page.wait_for_timeout(80); page.keyboard.press("/"); page.wait_for_timeout(200); page.fill(".search-field input",q); page.wait_for_timeout(250)
        return [t.split("\n")[0] for t in page.locator("#search-listbox [role=option]").all_inner_texts()]
    r=search("coaching"); ok("search finds the coaching page", r and r[0]=="Instructional Coaching with the playbook", r[:2])
    r=search("visit sheet"); ok("search finds the visit sheet through the coaching page", "Instructional Coaching with the playbook" in r, r[:3])
    r=search("modeling"); ok("American spelling 'modeling' finds Modelling first", r and r[0].startswith("Modelling"), r[:2])
    r=search("think pair share"); ok("'think pair share' without dashes finds the strategy", r and r[0].startswith("Think"), r[:2])
    r=search("show me"); ok("search reads teacher steps ('show me' finds Mini-whiteboards with the matching line)", "Mini-whiteboards" in r and "Show me" in page.locator("#search-listbox [role=option]:has-text('Mini-whiteboards') .sri-match").inner_text(), r[:3])
    r=search("anxious"); ok("search reads inclusion text and labels it as general adaptations", r==["Cold Calling — within a no-hands-up culture"] and "Inclusion (general adaptations):" in page.locator("#search-listbox .sri-match").inner_text(), r)
    r=search("SEND"); ok("'SEND' returns every strategy's inclusion section, labelled general", len([x for x in r])>=15 and page.locator("#search-listbox .sri-match:has-text('Inclusion (general adaptations)')").count()==15, len(r))
    for need in ["dyslexia","autism","ADHD"]:
        r=search(need); t=page.locator(".sr-need").inner_text() if page.locator(".sr-need").count() else ""
        ok(f"'{need}': search says there is no guidance specific to it and offers general adaptations", "No guidance specific to" in t and "general inclusion adaptations" in t and len(r)==15 and page.locator("#search-listbox .sri-match:has-text('General adaptations:')").count()==15, t[:80])
    ok("the named-need result is announced to screen readers", "No guidance specific to ADHD" in page.locator(".search-results [role=status]").inner_text())
    page.keyboard.press("Enter"); page.wait_for_timeout(900)
    ok("choosing a general-adaptations result opens that strategy at its inclusion section", "#/strategy/modelling" in page.url and page.evaluate("()=>{const r=document.getElementById('send-adaptations').getBoundingClientRect();return r.top<innerHeight&&r.bottom>0}"))
    for q in ["feedback","questioning","retrieval","quiz"]:
        r=search(q); n=len(r)
        first=page.evaluate("()=>[...document.querySelectorAll('#search-listbox [role=option]')].findIndex(o=>o.getAttribute('aria-selected')==='true')")
        page.keyboard.press("ArrowDown"); page.wait_for_timeout(80)
        second=page.evaluate("()=>[...document.querySelectorAll('#search-listbox [role=option]')].findIndex(o=>o.getAttribute('aria-selected')==='true')")
        ok(f"'{q}': the first row shown is selected and the down arrow moves to the next row shown", first==0 and second==min(1,n-1) and page.locator(".search-results [role=status]").inner_text().strip()==(f"{n} results" if n!=1 else "1 result"), (first,second,n))
    r=search("feedback"); page.keyboard.press("ArrowDown"); want=page.locator("#search-listbox [role=option]").nth(1).inner_text().split("\n")[0]; page.keyboard.press("Enter"); page.wait_for_timeout(600)
    ok("Enter opens the highlighted row", page.locator("main h1").inner_text().strip()==want, (want, page.url))
    r=search("xyzzy"); ok("empty search offers a way on", r==[] and page.locator(".sr-browse").is_visible() and "Nothing matches" in page.locator(".sr-empty").inner_text())
    page.click(".sr-browse"); page.wait_for_timeout(200); ok("'Browse all strategies' lists all 15, first one selected", page.locator("#search-listbox [role=option]").count()==15 and page.locator("#search-listbox [role=option]").first.get_attribute("aria-selected")=="true")
    page.keyboard.press("ArrowDown"); page.keyboard.press("ArrowDown"); page.wait_for_timeout(100)
    ok("browse view: arrow keys follow the order shown", page.evaluate("()=>[...document.querySelectorAll('#search-listbox [role=option]')].findIndex(o=>o.getAttribute('aria-selected')==='true')")==2)
    page.keyboard.press("Escape"); ok("search: no console or page errors", not errs, errs[:3]); c1.close()
    # ---------- strategy page: general adaptations are labelled as general ----------
    c1,page,errs=fresh()
    okall=True
    for sid in page.evaluate("()=>window.PB.strategies.map(s=>s.id)"):
        nav(page,"#/strategy/"+sid,350); okall=okall and page.locator("#send-adaptations .inclusion-note").count()==1 and "not specific to a named need" in page.locator("#send-adaptations .inclusion-note").inner_text()
    ok("all 15 strategies say their inclusion adaptations are general, not specific to a named need", okall); c1.close()
    # ---------- P1-4: privacy on a shared device ----------
    c1,page,errs,fails,hosts=ctx_with(b); nav(page,"#/",900)
    page.route("**/", lambda route: route.fulfill(status=200, body="ok") if route.request.method=="POST" else route.continue_())
    page.fill("#gate-name","Private Person"); page.fill("#gate-email","private@example.org"); page.click(".gate-btn"); page.wait_for_timeout(1200)
    allls=page.evaluate("()=>JSON.stringify(Object.fromEntries(Object.keys(localStorage).map(k=>[k,localStorage.getItem(k)])))")
    ok("after the gate, the browser holds no name or email", page.locator(".gate").count()==0 and "Private Person" not in allls and "private@example.org" not in allls, allls[:160])
    page.reload(); page.wait_for_timeout(800); ok("a returning visitor is not asked again", page.locator(".gate").count()==0)
    page.evaluate(GATE); page.reload(); page.wait_for_timeout(800)
    ok("a record saved by the earlier version is trimmed to a flag on first load", "qa@example.org" not in (LSJ(page,"pbpro-access-v1") or "") and page.locator(".gate").count()==0)
    page.evaluate("()=>{localStorage.setItem('pbpro-notes-v1',JSON.stringify({modelling:'my note'}));localStorage.setItem('pbpro-plan-v1',JSON.stringify({name:'Jane'}));localStorage.setItem('pbpro-tried-v1',JSON.stringify({modelling:true}));localStorage.setItem('pbpro-edits-v1',JSON.stringify({v:1,units:{}}))}")
    page.reload(); page.wait_for_timeout(700)
    ok("footer explains device-only data and carries the privacy wording", "saved in this browser only" in page.locator(".footer").inner_text() and "not kept in this browser" in page.locator(".footer .f-privacy").text_content())
    msgs=[]; page.once("dialog", lambda dl: (msgs.append(dl.message), dl.dismiss())); page.click(".footer .f-clear"); page.wait_for_timeout(300)
    ok("'Clear my notes and details' asks first, names what goes, and cancelling keeps everything", msgs and "reflections" in msgs[0] and "action plan" in msgs[0] and LSJ(page,"pbpro-notes-v1") is not None)
    page.once("dialog", lambda dl: dl.accept()); page.click(".footer .f-clear"); page.wait_for_timeout(1500)
    ok("confirming clears notes, plan, tried marks and the gate flag, and leaves device edits alone", all(LSJ(page,k) is None for k in ["pbpro-notes-v1","pbpro-plan-v1","pbpro-tried-v1","pbpro-access-v1"]) and LSJ(page,"pbpro-edits-v1") is not None and page.locator(".gate").count()==1)
    c1.close()
    # ---------- P1-3: accessibility ----------
    ROUTES=["#/","#/strategy/cold-calling","#/foundations","#/research","#/ethos","#/plan","#/card/cold-calling","#/cards/i-do","#/coaching","#/coaching/visit/cold-calling","#/print"]
    axe_path=next((q for q in [ROOT/"tools"/"node_modules"/"axe-core"/"axe.min.js", ROOT/"node_modules"/"axe-core"/"axe.min.js"] if q.exists()), None)
    AXE="async()=>{const r=await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']});return r.violations.map(v=>v.id+' x'+v.nodes.length+' '+v.nodes[0].target.join(' '))}"
    titles=set()
    for w,h in [(1280,800),(390,844)]:
        c1,page,errs,fails,hosts=ctx_with(b,w,h); nav(page,"#/",900)
        if axe_path:
            page.add_script_tag(path=str(axe_path)); v=page.evaluate(AXE); ok(f"axe-core: no WCAG A/AA violations on the access gate at {w}px", not v, v[:3])
        page.evaluate(GATE); page.reload(); page.wait_for_timeout(800); bad=[]; small=[]
        for r in ROUTES:
            nav(page,r,650)
            if w==1280: titles.add(page.title())
            if axe_path:
                page.add_script_tag(path=str(axe_path)); v=page.evaluate(AXE)
                if v: bad.append(r+": "+"; ".join(v[:3]))
            s=page.evaluate("()=>[...document.querySelectorAll('a[href],button,input,select,summary,[role=button],[tabindex=\"0\"]')].filter(e=>{const r=e.getBoundingClientRect();const st=getComputedStyle(e);return r.width>0&&r.height>0&&st.visibility!='hidden'&&(r.width<24||r.height<24)&&!(e.tagName=='A'&&st.display=='inline'&&e.closest('p,li,span'))}).map(e=>(e.innerText||e.className).trim().slice(0,30)+' '+Math.round(e.getBoundingClientRect().width)+'x'+Math.round(e.getBoundingClientRect().height))")
            if s: small.append(r+": "+", ".join(s[:3]))
        if axe_path: ok(f"axe-core: no WCAG A/AA violations on any of the 11 routes at {w}px", not bad, bad[:4])
        ok(f"no interactive target smaller than 24px at {w}px", not small, small[:4])
        if axe_path:
            nav(page,"#/",600); page.keyboard.press("/"); page.wait_for_timeout(250); page.fill(".search-field input","dyslexia"); page.wait_for_timeout(250); page.add_script_tag(path=str(axe_path)); v=page.evaluate(AXE)
            ok(f"axe-core: no violations with the search dialog open at {w}px", not v, v[:3]); page.keyboard.press("Escape")
            page.evaluate(SEED); page.reload(); page.wait_for_timeout(900); page.click(".edits-notice .en-btn"); page.wait_for_timeout(250); page.add_script_tag(path=str(axe_path)); v=page.evaluate(AXE)
            ok(f"axe-core: no violations with the notice and review panel open at {w}px", not v, v[:3])
        c1.close()
    if not axe_path: print("NOTE axe-core not installed (cd tools && npm install): automated accessibility checks skipped")
    ok("every route has its own page title", len(titles)==len(ROUTES), sorted(titles)[:3])
    # ---------- P2-4: crest and first-load weight ----------
    ok("on-screen crest file is under 30 KB", os.path.getsize(os.path.join(site,"icons","shield-sm.png"))<30000, os.path.getsize(os.path.join(site,"icons","shield-sm.png")))
    c1=b.new_context(viewport={"width":390,"height":844}); page=c1.new_page(); sizes=[]
    page.on("response", lambda r: sizes.append((r.url.split("/")[-1], int(r.headers.get("content-length","0") or 0))))
    page.goto(U+"#/"); page.wait_for_timeout(1800); total=sum(x[1] for x in sizes)
    ok("first load is under 700 KB and does not fetch the large crest", total<700000 and not any(n=="shield.png" for n,_ in sizes), total); c1.close()
    # ---------- content integrity and housekeeping ----------
    if shutil.which("node") and shutil.which("git") and (ROOT/".git").exists():
        cur=subprocess.run(["node",str(ROOT/"tools"/"strategy-hash.js"),os.path.join(site,"content.js")],capture_output=True,text=True).stdout
        base=None
        for ref in [os.environ.get("PB_BASELINE"),"origin/main","main"]:
            if not ref: continue
            g=subprocess.run(["git","show",ref+":content.js"],cwd=ROOT,capture_output=True,text=True)
            if g.returncode==0: base=subprocess.run(["node",str(ROOT/"tools"/"strategy-hash.js"),"-"],input=g.stdout,capture_output=True,text=True).stdout; break
        if base: ok("the text of all 15 strategies is identical to the baseline", cur==base and cur.count("\n")==15, "strategy text differs from "+ref)
        h=subprocess.run(["node",str(ROOT/"tools"/"build-history.js"),"--check"],cwd=ROOT,capture_output=True,text=True)
        ok("content-history.js matches the repository history", h.returncode==0, h.stderr.strip()[:900])
    else: print("NOTE node or git not available: content-integrity checks skipped")
    # reduced motion
    rm,rp,_,_,_=ctx_with(b,reduced_motion="reduce"); nav(rp,"#/",800); rp.evaluate(GATE); rp.reload(); rp.wait_for_timeout(800)
    ok("reduced motion honoured", float(rp.evaluate("()=>parseFloat(getComputedStyle(document.querySelector('.view-enter')||document.body).animationDuration)") or 0) <= 0.01)
    rm.close(); b.close()
finally: srv.terminate()
passed=sum(1 for r in R if r["pass"]); print(f"\nSUMMARY {passed}/{len(R)} passed")
json.dump(R,open(OUT/"functional-results.json","w"),indent=1)
sys.exit(0 if passed==len(R) else 1)
