import subprocess, time, json, sys, re
from playwright.sync_api import sync_playwright
site="/home/claude/site"; PORT=8767; U=f"http://127.0.0.1:{PORT}/index.html"
srv=subprocess.Popen(["python3","-m","http.server",str(PORT),"--bind","127.0.0.1"],cwd=site,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
R=[]
def ok(name,cond,extra=""): R.append({"test":name,"pass":bool(cond),"detail":str(extra)[:300]}); print(("PASS " if cond else "FAIL ")+name, (extra if not cond else ""))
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
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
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
    ok("edit toggle present in top bar", page.locator(".tb-edit").count()==1)
    page.click(".tb-edit"); page.wait_for_timeout(500)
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
    page.evaluate("()=>localStorage.setItem('pbpro-content-v1',JSON.stringify({...window.PB, meta:{...window.PB.meta, brand:'red;background:url(javascript:1)'}}))"); page.reload(); page.wait_for_timeout(1000)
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
    # reduced motion
    rm,rp,_,_,_=ctx_with(b,reduced_motion="reduce"); nav(rp,"#/",800); rp.evaluate(GATE); rp.reload(); rp.wait_for_timeout(800)
    ok("reduced motion honoured", float(rp.evaluate("()=>parseFloat(getComputedStyle(document.querySelector('.view-enter')||document.body).animationDuration)") or 0) <= 0.01)
    rm.close(); b.close()
finally: srv.terminate()
passed=sum(1 for r in R if r["pass"]); print(f"\nSUMMARY {passed}/{len(R)} passed")
json.dump(R,open("/home/claude/shots/functional-results.json","w"),indent=1)
sys.exit(0 if passed==len(R) else 1)
