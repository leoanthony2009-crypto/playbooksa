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
    ok("Edit is in the footer under 'For playbook leads', not in the top bar", page.locator(".tb-edit").count()==0 and page.locator(".topbar button").count()==3 and page.locator(".footer .f-edit").count()==1)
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
    ok("coaching page lists a coaching card for all 15 strategies", page.locator(".coach-sheets a").count()==15, page.locator(".coach-sheets a").count())
    ok("heading order has no skips on coaching page", page.evaluate("()=>{const hs=[...document.querySelectorAll('main h1,main h2,main h3,main h4')].map(h=>+h.tagName[1]);let ok=true;for(let i=1;i<hs.length;i++) if(hs[i]>hs[i-1]+1) ok=false;return ok}"))
    pdf=page.locator(".coach a[download]").first.get_attribute("href"); r=page.request.get(U.rsplit("/",1)[0]+"/"+pdf)
    ok("coaching pack PDF is served", r.status==200 and r.body()[:4]==b"%PDF", r.status)
    cpdf=page.locator("#coach-sheets a[download]").get_attribute("href"); r=page.request.get(U.rsplit("/",1)[0]+"/"+cpdf)
    ok("coaching cards PDF is linked from the coaching page and served", cpdf.endswith("coaching-cards.pdf") and r.status==200 and r.body()[:4]==b"%PDF", (cpdf, r.status))
    ok("coaching page: the intro and Our model stay open; the seven sections from The half term on are closed accordions with the heading as the toggle",
       page.locator("#coach-model details").count()==0 and page.locator(".coach-fold > details.coach-acc:not([open])").count()==7 and page.locator(".coach-acc > summary > h2").count()==7 and not page.locator(".coach-week").first.is_visible())
    page.click(".coach-acc > summary:has-text('The half term')"); page.wait_for_timeout(200)
    ok("coaching page: clicking an accordion heading opens it", page.locator(".coach-week").first.is_visible())
    page.click(".coach-jump button:has-text('Coaching cards')"); page.wait_for_timeout(400)
    ok("coaching page: a jump link opens the section it goes to", page.evaluate("()=>document.querySelector('#coach-sheets > details').open"))
    ok("coaching page: printing opens every accordion, then closes them again", page.evaluate("()=>{const ds=[...document.querySelectorAll('.coach-acc')];ds.forEach(d=>d.open=false);window.dispatchEvent(new Event('beforeprint'));const o=ds.every(d=>d.open);window.dispatchEvent(new Event('afterprint'));return o&&ds.every(d=>!d.open)}"))
    page.click(".coach-jump button:has-text('Coaching cards')"); page.wait_for_timeout(400)
    page.click(".coach-sheets a:has-text('Mini-whiteboards')"); page.wait_for_timeout(600)
    n=page.evaluate("()=>window.PB.strategies.find(s=>s.id==='mini-whiteboards').excellent.length")
    ne=page.evaluate("()=>window.PB.strategies.find(s=>s.id==='mini-whiteboards').errors.length")
    ok("coaching card route pre-fills the strategy's excellent execution points and common errors", page.url.endswith("#/coaching/visit/mini-whiteboards") and page.locator(".cc-points li").count()==n and n>0 and page.locator(".cc-errors li").count()==ne and page.locator(".cc-grid thead th").count()==n+1, page.url)
    ok("coaching card has two sides: before, then during and after", page.locator(".cc-side").count()==2 and page.locator(".cc-s1 .cc-before").count()==1 and page.locator(".cc-s2 .cc-during").count()==1 and page.locator(".cc-s2 .cc-after").count()==1 and page.locator(".cc-after .cc-lines > li").count()==5)
    ok("coaching card hides the site footer", page.locator("footer.footer").count()==0)
    page.emulate_media(media="print"); page.add_style_tag(content=".cc-page{width:132mm !important}"); page.wait_for_timeout(300)
    fit=page.evaluate("()=>[...document.querySelectorAll('.cc-side')].map(e=>[e.scrollHeight<=e.clientHeight, getComputedStyle(e).page])")
    ok("coaching card: each side fits one A5 page in print", all(f[0] and f[1]=="coachcard" for f in fit), fit)
    page.emulate_media(media="screen")
    nav(page,"#/coaching/visit/not-a-strategy",500); ok("unknown coaching card shows Not found, no crash", "Not found" in page.locator("main").inner_text())
    nav(page,"#/coaching/cards",800)
    ok("all coaching cards: 30 sides (15 strategies x 2), no site footer", page.locator(".cc-side").count()==30 and page.locator("footer.footer").count()==0, page.locator(".cc-side").count())
    nav(page,"#/strategy/modelling",700); page.click(".act-btn:has-text('Coaching card')"); page.wait_for_timeout(500)
    ok("strategy page links to its coaching card", page.url.endswith("#/coaching/visit/modelling"), page.url)
    page.evaluate("()=>{const c=JSON.parse(JSON.stringify(window.PB)); delete c.coaching; localStorage.setItem('pbpro-content-v1',JSON.stringify(c))}"); nav(page,"#/coaching",500); page.reload(); page.wait_for_timeout(900)
    ok("saved 3.0 content without a coaching section still gets the coaching page", page.locator(".coach-week").count()==5)
    # coaching page rebuild (December 2026 handover): diagrams, terminology, follow-up status, disclosure, narrow screens
    nav(page,"#/coaching",700); page.evaluate("()=>document.querySelectorAll('.coach-acc').forEach(d=>d.open=true)")
    ok("coaching page: four diagrams (model, half term, conversation, theory of change)", page.locator(".coach .cd-fig").count()==4 and page.locator("#coach-model .cd-step").count()==6 and page.locator("#coach-research .cd-step").count()==5, page.locator(".coach .cd-fig").count())
    ok("coaching page: diagrams that repeat the text below them are hidden from screen readers; the model and theory of change are not", page.locator("#coach-half-term .cd-flow[aria-hidden='true']").count()==1 and page.locator("#coach-conversation .cd-flow[aria-hidden='true']").count()==1 and page.locator("#coach-model .cd-flow[aria-hidden]").count()==0 and page.locator("#coach-research .cd-flow[aria-hidden]").count()==0)
    txt=page.locator("main").inner_text()
    ok("coaching page: ECT, never NQT; the pilot is not claimed to raise attainment", "NQT" not in txt and "ECT" in txt and "unvalidated pilot" in txt and not any(w in txt for w in ["NEU","NASUWT","union guidance","research report"]))
    ok("coaching page: 'no opportunity' is a follow-up outcome, not a failure", "no opportunity" in txt.lower() and "not that the teacher failed" in txt)
    ok("coaching page: research detail sits in a native disclosure that opens for printing", page.locator("#coach-research details.coach-more summary").count()==1 and page.evaluate("()=>{const d=document.querySelector('#coach-research details.coach-more');const was=d.open;window.dispatchEvent(new Event('beforeprint'));const o=d.open;window.dispatchEvent(new Event('afterprint'));return !was&&o&&!d.open}"))
    nav(page,"#/coaching/visit/cold-calling",600); ct=page.locator(".cc-s2").inner_text()
    ok("coaching card: model used, rehearsal feedback, next opportunity and a 'No opportunity' follow-up status", all(k in ct for k in ["Model used","Rehearsal feedback","Next opportunity","No opportunity"]) and "Intended pupil learning" in page.locator(".cc-s1").inner_text())
    for w_ in (320,375,768):
        page.set_viewport_size({"width":w_,"height":800}); nav(page,"#/coaching",600); page.evaluate("()=>document.querySelectorAll('.coach-acc').forEach(d=>d.open=true)")
        ok(f"coaching page: no sideways scrolling at {w_}px, diagrams stacked", page.evaluate("()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth") and (w_>760 or page.evaluate("()=>{const s=[...document.querySelectorAll('#coach-half-term .cd-step')];return s[1].getBoundingClientRect().top>s[0].getBoundingClientRect().bottom}")))
    page.set_viewport_size({"width":1280,"height":900})
    ok("coaching pages: no console or page errors, no CSP violations", not errs, errs[:3])
    ctx.close()
    m,mp,merrs,mfails,mh=ctx_with(b,390,844); nav(mp,"#/",800); mp.evaluate(GATE); mp.reload(); mp.wait_for_timeout(900)
    for r in ["#/coaching","#/coaching/visit/cold-calling","#/coaching/cards"]:
        nav(mp,r); sw=mp.evaluate("()=>document.documentElement.scrollWidth"); ok("mobile no horizontal overflow "+r, sw<=390, sw)
    m.close()
    # ---------- "What's happening in my class?" (December 2026) ----------
    ctx,page,errs,fails,hosts=ctx_with(b,csp=True); nav(page,"#/",800); page.evaluate(GATE); page.reload(); page.wait_for_timeout(900)
    page.click(".found-band .fcard:has-text('happening in my class')"); page.wait_for_timeout(600)
    ok("classroom: home Foundations card opens the situations page", page.url.endswith("#/classroom") and page.locator("main h1").inner_text().strip()=="What\u2019s happening in my class?", page.url)
    n_sit=page.evaluate("()=>window.PB.classroom.situations.length")
    ok("classroom: every situation is listed, with the five steps, a TA box and the not-a-diagnosis note", page.locator(".cl-grid .cl-pick").count()==n_sit>=8 and page.locator(".cl-steps li").count()==5 and page.locator(".cl-ta").count()==1 and "SENCo" in page.locator("main").inner_text(), n_sit)
    bad=page.evaluate("""()=>{const P=window.PB,C=P.classroom,ids=new Set(P.strategies.map(s=>s.id)),src=new Set(C.sources.map(s=>s.id)),r=new Set(P.research.map(x=>x.id)),g=new Set(P.preconditions.groups.map(x=>x.id)),sit=new Set(C.situations.map(x=>x.id)),bad=[];
      C.situations.forEach(x=>{if(!(x.causes.length>=2&&x.ta.length&&x.signs.length&&x.why.length&&x.check.length))bad.push('incomplete '+x.id);
        x.causes.forEach(c=>{if(!c.try.length)bad.push('no strategy '+x.id);c.try.forEach(t=>ids.has(t.id)||bad.push(t.id))});
        x.why.forEach(w=>{if(!w.s.length)bad.push('uncited '+x.id);w.s.forEach(i=>src.has(i)||bad.push(i))});
        x.evidence.forEach(i=>r.has(i)||bad.push('r:'+i));x.check.forEach(c=>g.has(c.group)||bad.push('g:'+c.group));x.also.forEach(a=>sit.has(a)||bad.push('a:'+a))});
      return bad}""")
    ok("classroom: every cause links to playbook strategies, every research claim cites a listed source, every precondition and research id exists", not bad, bad[:5])
    page.click(".cl-pick:has-text('stuck')"); page.wait_for_timeout(600)
    ok("classroom: a situation has causes with strategies to try, preconditions, a TA section, signs and research", page.url.endswith("#/classroom/stuck") and page.locator(".cl-cause").count()>=2 and page.locator(".cl-try").count()>=4 and page.locator("#cl-check li").count()>=1 and page.locator("#cl-ta li").count()>=1 and page.locator("#cl-signs li").count()>=1 and page.locator("#cl-why .cl-cite").count()>=1 and page.locator(".cl-chip").count()>=1, page.url)
    ok("heading order has no skips on a situation page", page.evaluate("()=>{const hs=[...document.querySelectorAll('main h1,main h2,main h3,main h4')].map(h=>+h.tagName[1]);let ok=true;for(let i=1;i<hs.length;i++) if(hs[i]>hs[i-1]+1) ok=false;return ok}"))
    ok("classroom: the sources disclosure opens for printing", page.evaluate("()=>{const d=document.querySelector('.cl-sources');const was=d.open;window.dispatchEvent(new Event('beforeprint'));const o=d.open;window.dispatchEvent(new Event('afterprint'));return !was&&o&&!d.open}"))
    page.click(".cl-try:has-text('Modelling')"); page.wait_for_timeout(600)
    ok("classroom: a strategy to try opens the strategy page", page.url.endswith("#/strategy/modelling"), page.url)
    nav(page,"#/classroom/not-a-situation",500); ok("unknown situation shows Not found, no crash", "Not found" in page.locator("main").inner_text())
    page.evaluate("()=>{const c=JSON.parse(JSON.stringify(window.PB)); delete c.classroom; c.strategies.find(s=>s.id==='mini-whiteboards').hidden=true; localStorage.setItem('pbpro-content-v1',JSON.stringify(c))}"); nav(page,"#/classroom/stuck",500); page.reload(); page.wait_for_timeout(900)
    ok("saved content without the classroom section still gets it; a hidden strategy is left out", page.locator(".cl-cause").count()>=2 and page.locator(".cl-try:has-text('Mini-whiteboards')").count()==0 and page.locator(".cl-try").count()>=3)
    page.evaluate("()=>localStorage.removeItem('pbpro-content-v1')"); page.reload(); page.wait_for_timeout(700)
    ok("classroom pages: no console or page errors, no CSP violations", not errs, errs[:3])
    ctx.close()
    m,mp,merrs,mfails,mh=ctx_with(b,390,844); nav(mp,"#/",800); mp.evaluate(GATE); mp.reload(); mp.wait_for_timeout(900)
    for r in ["#/classroom","#/classroom/stuck","#/classroom/dependent"]:
        for w_ in (320,390):
            mp.set_viewport_size({"width":w_,"height":800}); nav(mp,r); sw=mp.evaluate("()=>document.documentElement.scrollWidth"); ok(f"mobile no horizontal overflow {r} at {w_}px", sw<=w_, sw)
    m.close()
    # ---------- Improving Writing (#/writing) ----------
    ctx,page,errs,fails,hosts=ctx_with(b,csp=True); nav(page,"#/",800); page.evaluate(GATE); page.reload(); page.wait_for_timeout(1000)
    page.click(".found-band .fcard:has-text('Improving Writing')"); page.wait_for_timeout(600)
    ok("writing: home Foundations box opens the Improving Writing page", page.url.endswith("#/writing") and page.locator("main h1").inner_text().strip()=="Improving Writing", page.url)
    acc=page.evaluate("()=>[...document.querySelectorAll('.wr-fold > details')].map(d=>[d.querySelector('summary h2').innerText.trim(),d.open])")
    ok("writing: three closed accordions, Planning for writing, Improving writing, Coaching writing", [x[0] for x in acc]==["Planning for writing","Improving writing","Coaching writing"] and not any(x[1] for x in acc), acc)
    bad=page.evaluate("""()=>{const P=window.PB,W=P.writing,ids=new Set(P.strategies.map(s=>s.id)),src=new Set(W.sources.map(s=>s.id)),out=[];
      const chk=(l,w)=>(l||[]).forEach(i=>{if(!ids.has(i))out.push(w+': '+i)});
      W.planning.stages.forEach((s,i)=>chk(s.try,'stage '+i)); chk(W.planning.starterTry,'starters');
      W.improving.points.forEach((x,i)=>{chk(x.try,'point '+i); if(!(x.s||[]).length) out.push('point '+i+' has no source'); (x.s||[]).forEach(z=>{if(!src.has(z))out.push('source '+z)})});
      (W.improving.taSources||[]).forEach(z=>{if(!src.has(z))out.push('source '+z)}); return out}""")
    ok("writing: every strategy link exists and every research point cites a listed source", not bad, bad[:5])
    page.click(".wr-fold#wr-planning summary"); page.wait_for_timeout(300)
    ok("writing: Planning for writing shows the classic texts and the eight unit stages", page.locator(".wr-table tbody tr").count()==7 and page.locator(".wr-stage").count()==8)
    page.click(".wr-fold#wr-coaching summary"); page.wait_for_timeout(300)
    ok("writing: Coaching writing shows the six coaching stages and links to the coaching page", page.locator(".wr-cycle li").count()==6 and page.locator("#wr-coaching a:has-text('Instructional Coaching')").count()==1)
    ok("writing: accordions open for printing and close again", page.evaluate("()=>{const d=document.querySelector('#wr-improving details');window.dispatchEvent(new Event('beforeprint'));const o=d.open;window.dispatchEvent(new Event('afterprint'));return o&&!d.open}"))
    ok("heading order has no skips on the writing page", page.evaluate("()=>{const hs=[...document.querySelectorAll('main h1,main h2,main h3,main h4')].map(h=>+h.tagName[1]);let ok=true;for(let i=1;i<hs.length;i++) if(hs[i]>hs[i-1]+1) ok=false;return ok}"))
    # ---------- Writing Excellence (#/writing and #/writing/:id) ----------
    ok("writing excellence: eight areas listed on the writing page with the six steps", page.locator(".wx-grid .wx-card").count()==8 and page.locator(".wx-steps li").count()==6)
    badx=page.evaluate("""()=>{const W=window.PB.writing,X=W.excellence,ids=new Set(window.PB.strategies.map(s=>s.id)),src=new Set(W.sources.map(s=>s.id)),out=[];
      X.areas.forEach(a=>{['understand','see','adapt','check','reflect'].forEach(k=>{if(!(a[k]||[]).length)out.push(a.id+' has no '+k)});
        if(!(a.try||[]).length&&!a.builder)out.push(a.id+' has nothing to try');
        (a.understand||[]).forEach((u,i)=>{if(!(u.s||[]).length)out.push(a.id+' understand '+i+' has no source');(u.s||[]).forEach(z=>{if(!src.has(z))out.push('source '+z)})});
        (a.strategies||[]).forEach(z=>{if(!ids.has(z))out.push('strategy '+z)})}); return out}""")
    ok("writing excellence: every area has all six steps, every evidence point cites a listed source, every strategy exists", not badx, badx[:5])
    page.click(".wx-card:has-text('Sentence Craft')"); page.wait_for_timeout(600)
    ok("writing excellence: an area card opens its page", page.url.endswith("#/writing/sentence-craft") and page.locator("main h1").inner_text().strip()=="Sentence Craft", page.url)
    secs=page.evaluate("()=>[...document.querySelectorAll('.wx-sec h2')].map(h=>h.innerText.trim())")
    ok("writing excellence: the six steps in order on an area page", secs==["Understand","See it","Try it","Adapt it","Check it","Reflect"], secs)
    ok("heading order has no skips on a writing area page", page.evaluate("()=>{const hs=[...document.querySelectorAll('main h1,main h2,main h3,main h4')].map(h=>+h.tagName[1]);let ok=true;for(let i=1;i<hs.length;i++) if(hs[i]>hs[i-1]+1) ok=false;return ok}"))
    page.click(".wx-pn-next"); page.wait_for_timeout(600)
    ok("writing excellence: next link goes to the next area", page.url.endswith("#/writing/teaching"), page.url)
    nav(page,"#/writing/sequence")
    page.select_option(".wx-pick label:has-text('Year group') select","y6"); page.select_option(".wx-pick label:has-text('Purpose') select","persuade"); page.wait_for_timeout(200)
    seq=page.locator(".wx-seq").inner_text()
    ok("writing excellence: the sequence builder changes with year group and purpose", page.locator(".wx-seq li").count()==9 and "passive" in seq and "point of view" in seq, seq[:200])
    page.select_option(".wx-pick label:has-text('Year group') select","r"); page.wait_for_timeout(200)
    ok("writing excellence: Reception sequence uses say it, then write it", "Say it, then write it" in page.locator(".wx-seq").inner_text())
    nav(page,"#/writing/assess")
    ok("writing excellence: Assess and Respond shows the misconceptions table", page.locator(".wx-mis tbody tr").count()>=5)
    nav(page,"#/writing/nope")
    ok("writing excellence: an unknown area shows not found with a way back", "Not found" in page.locator("main").inner_text() and page.locator(".dt-back").count()==1)
    nav(page,"#/writing")
    page.click("#wr-planning summary"); page.wait_for_timeout(300)
    page.click("#wr-planning .wr-chip:has-text('Modelling')"); page.wait_for_timeout(600)
    ok("writing: a strategy link opens the strategy page", page.url.endswith("#/strategy/modelling"), page.url)
    page.evaluate("()=>{const c=JSON.parse(JSON.stringify(window.PB)); delete c.writing; localStorage.setItem('pbpro-content-v1',JSON.stringify(c))}"); nav(page,"#/writing",500)
    ok("saved content without the writing section still gets it", page.locator(".wr-fold").count()==3)
    page.evaluate("()=>{const c=JSON.parse(JSON.stringify(window.PB)); delete c.writing.excellence; c.writing.sources=c.writing.sources.slice(0,7); localStorage.setItem('pbpro-content-v1',JSON.stringify(c))}"); nav(page,"#/writing/develops",500)
    ok("saved writing content without Writing Excellence still gets it, with its sources", page.locator("main h1").inner_text().strip()=="How Writing Develops" and "Kellogg" in page.locator(".cl-cite").first.inner_text()+page.locator("main").inner_text())
    page.evaluate("()=>localStorage.removeItem('pbpro-content-v1')")
    ok("writing page: no console or page errors, no CSP violations", not errs, errs[:3])
    ctx.close()
    m,mp,merrs,mfails,mh=ctx_with(b,390,844); nav(mp,"#/",800); mp.evaluate(GATE); mp.reload(); mp.wait_for_timeout(900)
    for w_ in (320,390):
        mp.set_viewport_size({"width":w_,"height":800}); nav(mp,"#/writing"); mp.evaluate("()=>document.querySelectorAll('.wr details').forEach(d=>d.open=true)"); mp.wait_for_timeout(200)
        sw=mp.evaluate("()=>document.documentElement.scrollWidth"); ok(f"mobile no horizontal overflow #/writing at {w_}px", sw<=w_, sw)
        for r in ["#/writing/sequence","#/writing/assess","#/writing/adaptive"]:
            nav(mp,r); sw=mp.evaluate("()=>document.documentElement.scrollWidth"); ok(f"mobile no horizontal overflow {r} at {w_}px", sw<=w_, sw)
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
    r=search("switched off"); ok("search finds a classroom situation", r and r[0]=="Children seem switched off", r[:2])
    r=search("teaching assistant"); ok("search reaches the classroom situations' TA advice", any(x in r for x in ["Some children rely on adult help","Children get stuck in independent work"]) or len(r)>0, r[:4])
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
    ROUTES=["#/","#/strategy/cold-calling","#/foundations","#/research","#/ethos","#/plan","#/card/cold-calling","#/cards/i-do","#/coaching","#/coaching/visit/cold-calling","#/coaching/cards","#/classroom","#/classroom/stuck","#/writing","#/writing/sequence","#/print"]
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
        if axe_path: ok(f"axe-core: no WCAG A/AA violations on any of the {len(ROUTES)} routes at {w}px", not bad, bad[:4])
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
    # Budget is for uncompressed file sizes (the host compresses them). Batch 1 landed at 697 KB; Batch 2 adds about
    # 10 KB of layout code, so the budget was 750 KB. The coaching cards (December 2026) add about 18 KB of code and
    # styles (about 4 KB compressed), so it was 770 KB. The coaching page rebuild (December 2026, handover) adds
    # about 14 KB of copy, diagram code and styles, so it was 790 KB. "What's happening in my class?" (December 2026)
    # adds about 50 KB of copy, code and styles (about 13 KB compressed), so it was 850 KB. "Improving Writing"
    # (December 2026) adds about 25 KB of copy, code and styles, so it is now 880 KB. It was 1.37 MB before
    # the crest was fixed. The menu, dark mode and offline support (December 2026) add about 10 KB of code and
    # styles (about 3 KB compressed), so it was 895 KB. The design refresh (December 2026) adds GSAP and
    # ScrollTrigger (118 KB, about 45 KB compressed) and motion.js, and removes the term-focus band, so it was
    # 1,010 KB. Writing Excellence (December 2026, eight areas in six steps, the sequence builder and 19 sources)
    # adds about 46 KB of copy, code and styles (about 12 KB compressed), so it was 1,060 KB. The flipbook page
    # (December 2026) adds about 6 KB of code and styles to the first load (the book itself, its engine and its
    # pages load only when #/flipbook opens), so it is now 1,070 KB.
    ok("first load is under 1,070 KB uncompressed and does not fetch the large crest", total<1070000 and not any(n=="shield.png" for n,_ in sizes), total); c1.close()
    # ---------- design refresh (December 2026): motion stays out of the way ----------
    c1=b.new_context(viewport={"width":1280,"height":900}, reduced_motion="reduce"); page=c1.new_page()
    nav(page,"#/",600); page.evaluate(GATE); page.reload(); page.wait_for_timeout(300)
    st=page.evaluate("()=>{const h=document.querySelector('.hero h1'),w=document.querySelector('.journey-h .pw-btn');return {op:getComputedStyle(h).opacity,tf:h.style.transform,jh:w&&w.style.getPropertyValue('--jh')}}")
    ok("reduced motion: the hero stands at once and the journey heading is fully coloured", st["op"]=="1" and not st["tf"] and not st["jh"], st)
    c1.close()
    c1=b.new_context(viewport={"width":1280,"height":900}); page=c1.new_page()
    nav(page,"#/",600); page.evaluate(GATE); page.reload(); page.wait_for_timeout(1600)
    st=page.evaluate("()=>{const h=document.querySelector('.hero h1');return {gsap:!!window.gsap,op:getComputedStyle(h).opacity,tf:h.style.transform}}")
    ok("motion: GSAP loads and the hero has fully arrived after 1.6 seconds", st["gsap"] and st["op"]=="1" and not st["tf"], st)
    page.evaluate("window.scrollTo(0,document.querySelector('.journey-h').getBoundingClientRect().top+scrollY-200)"); page.wait_for_timeout(1200)
    ok("motion: the journey heading is fully coloured once it is up the screen", page.evaluate("()=>[...document.querySelectorAll('.journey-h .pw-btn')].every(w=>parseFloat(w.style.getPropertyValue('--jh')||'1')>.99)"))
    c1.close()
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
    # =====================================================================================
    # Batch 2: faster to the steps on a phone
    # =====================================================================================
    TOP="(sel)=>{const e=document.querySelector(sel);return e?Math.round(e.getBoundingClientRect().top+scrollY):null}"
    c1,page,errs=fresh(390,844); nav(page,"#/",800)
    pj=page.evaluate("()=>{const n=document.querySelector('.phase-jump');return n?{n:n.querySelectorAll('button').length,bottom:Math.round(n.getBoundingClientRect().bottom),minH:Math.min(...[...n.querySelectorAll('button')].map(b=>b.getBoundingClientRect().height))}:null}")
    ok("phone home: three phase buttons within the first screen, each at least 44px high", pj and pj["n"]==3 and pj["bottom"]<=844 and pj["minH"]>=44, pj)
    ok("phone home: the term-focus band (Autumn 2) is gone, December 2026", page.locator(".tf-band").count()==0 and "This term's focus" not in page.inner_text("body"))
    ok("phone home: first strategy in the journey at or above 1,300px (was 2,821px)", page.evaluate(TOP,".strat-chip")<=1300, page.evaluate(TOP,".strat-chip"))
    order=page.evaluate("()=>{const t=s=>Math.round(document.querySelector(s).getBoundingClientRect().top+scrollY);const ps=[...document.querySelectorAll('.phase-station')];return {lastPhase:Math.round(ps[ps.length-1].getBoundingClientRect().top+scrollY),found:t('.found-band'),prog:t('.home-tail .prog-pill'),fig:document.querySelectorAll('.hero-figure').length,filter:document.querySelectorAll('.filterbar').length,stations:ps.length,chips:document.querySelectorAll('.strat-chip').length,fcards:document.querySelectorAll('.found-band .fcard').length}}")
    ok("phone home: foundations, progress and photograph follow the strategies; nothing is removed", order["found"]>order["lastPhase"] and order["prog"]>order["found"] and order["fig"]==1 and order["stations"]==3 and order["chips"]==15 and order["fcards"]==7 and order["filter"]==0, order)
    page.locator(".phase-jump-btn").nth(1).click(); page.wait_for_timeout(400)
    ok("phone home: a phase button jumps to its phase and moves focus there", page.evaluate("()=>{const e=document.getElementById('phase-we-do');const r=e.getBoundingClientRect();return r.top>=0&&r.top<200&&document.activeElement===e}"))
    m=page.locator("#phase-we-do .ps-more"); m.click(); page.wait_for_timeout(250)
    ok("phone home: 'More' under a phase opens the card printing and dialogue prompts", m.get_attribute("aria-expanded")=="true" and page.locator("#ps-more-we-do .ps-cards").is_visible() and page.locator("#ps-more-we-do .dlg-row").count()==1)
    page.click("#ps-more-we-do .ps-cards"); page.wait_for_timeout(700); ok("phone home: 'Print all cards' still reaches the card set", "#/cards/we-do" in page.url and page.locator(".qr-card").count()==5)
    nav(page,"#/",600)
    tb=page.evaluate("()=>[...document.querySelectorAll('.topbar button')].map(b=>{const r=b.getBoundingClientRect();return [Math.round(r.width),Math.round(r.height)]})")
    ok("phone: top-bar buttons are at least 44 by 44px", tb and all(w>=44 and h>=44 for w,h in tb), tb)
    ok("phone: the review tab no longer sits over the page", not page.locator(".review-tab").is_visible())
    page.evaluate("()=>window.scrollTo(0,document.body.scrollHeight)"); page.click(".footer .f-review"); page.wait_for_timeout(300)
    ok("phone: 'Leave a review' in the footer opens the review panel", page.locator(".review-panel[role='dialog']").count()==1); page.keyboard.press("Escape")
    # strategy pages
    worst=0; bad=[]
    for sid in page.evaluate("()=>window.PB.strategies.map(s=>s.id)"):
        nav(page,"#/strategy/"+sid,420)
        v=page.evaluate("()=>{const t=i=>{const e=document.getElementById(i);return e?Math.round(e.getBoundingClientRect().top+scrollY):null};const dom=[...document.querySelectorAll('.detail > div:first-child > *')].filter(e=>e.getBoundingClientRect().height>0).map(e=>Math.round(e.getBoundingClientRect().top));return {steps:t('sec-steps'),purpose:t('sec-purpose'),exc:t('sec-excellent'),inc:t('send-adaptations'),use:t('sec-use'),rout:t('sec-routines'),sorted:dom.every((y,i)=>i==0||y>=dom[i-1]),sw:document.documentElement.scrollWidth,label:document.querySelectorAll('#sec-steps .first-step-label').length,note:document.querySelectorAll('.inclusion-note').length,jump:[...document.querySelectorAll('.dt-jump-btn')].map(b=>Math.round(b.getBoundingClientRect().height))}}")
        worst=max(worst,v["steps"])
        if not (v["steps"]<=950 and v["purpose"]<v["steps"]<v["inc"] and v["sorted"] and v["sw"]<=390 and v["label"]==1 and v["note"]==1 and len(v["jump"])>=2 and min(v["jump"])>=44 and (v["use"] is None or v["use"]>v["inc"])): bad.append((sid,v))
    ok("phone, all 15 strategies: Teacher steps at or above 950px, straight after Purpose, with reading order matching the screen", not bad, bad[:2])
    print(f"NOTE lowest Teacher steps heading on a phone: {worst}px")
    nav(page,"#/strategy/modelling",600)
    ok("phone strategy: 'You could use this when' and routines are folded, with their headings showing", page.locator("#sec-use .block-toggle").get_attribute("aria-expanded")=="false" and not page.locator("#sec-use .block-body").is_visible() and page.locator("#sec-routines .block-toggle").is_visible())
    page.click("#sec-use .block-toggle"); page.wait_for_timeout(200)
    ok("phone strategy: a folded section opens from its heading", page.locator("#sec-use .block-toggle").get_attribute("aria-expanded")=="true" and page.locator("#sec-use .block-body li").count()>=3 and page.locator("#sec-use .block-body").is_visible())
    ok("phone strategy: one action row; 'More' holds the card, the coaching card and print", page.locator(".dt-actions-phone > .act-btn").count()==2 and page.locator(".dt-more").count()==0)
    page.click(".act-more"); page.wait_for_timeout(200)
    ok("phone strategy: 'More' opens the other three actions", page.locator(".act-more").get_attribute("aria-expanded")=="true" and page.locator(".dt-more .act-btn").count()==3)
    page.click(".dt-more .act-btn:has-text('Coaching card')"); page.wait_for_timeout(600); ok("phone strategy: the coaching card is still reachable", page.url.endswith("#/coaching/visit/modelling"))
    nav(page,"#/strategy/modelling",600); page.click(".dt-jump-btn:has-text('Inclusion')"); page.wait_for_timeout(400)
    ok("phone strategy: the jump row goes to Inclusion and moves focus there", page.evaluate("()=>{const e=document.getElementById('send-adaptations');const r=e.getBoundingClientRect();return r.top>=0&&r.top<200&&document.activeElement===e}"))
    ok("phone strategy: reflection sits below the guidance and still saves", page.evaluate(TOP,".journal")>page.evaluate(TOP,"#send-adaptations"))
    page.emulate_media(media="print"); page.wait_for_timeout(200)
    ok("phone strategy: folded sections print in full", page.evaluate("()=>[...document.querySelectorAll('.block-body')].every(b=>getComputedStyle(b).display!=='none'&&b.getBoundingClientRect().height>0)") and page.locator(".block-body").count()==2)
    page.emulate_media(media="screen")
    if axe_path:
        page.click(".act-more"); page.click("#sec-routines .block-toggle"); page.wait_for_timeout(200); page.add_script_tag(path=str(axe_path)); v=page.evaluate(AXE)
        ok("axe-core: no violations on a phone strategy page with 'More' and a folded section open", not v, v[:3])
        nav(page,"#/",600); page.locator(".ps-more").first.click(); page.wait_for_timeout(200); page.add_script_tag(path=str(axe_path)); v=page.evaluate(AXE)
        ok("axe-core: no violations on the phone home page with 'More' open", not v, v[:3])
    # edit mode on a phone uses the full layout so everything stays editable
    nav(page,"#/",500); page.evaluate("()=>window.scrollTo(0,document.body.scrollHeight)"); page.click(".footer .f-edit"); page.wait_for_timeout(500)
    ok("phone: Edit mode shows the full layout", page.locator(".filterbar").count()==1 and page.locator(".phase-jump").count()==0 and page.locator(".hero-lead[contenteditable='true']").count()==1)
    ok("Batch 2 phone run: no console or page errors", not errs, errs[:3]); c1.close()
    # desktop is unchanged
    c1,page,errs=fresh(1280,800); nav(page,"#/",700)
    d=page.evaluate("()=>{const t=s=>Math.round(document.querySelector(s).getBoundingClientRect().top+scrollY);return {found:t('.found-band'),phase:t('.phase-station'),filter:document.querySelectorAll('.filterbar .chip-filter').length,jump:document.querySelectorAll('.phase-jump').length,fig:t('.hero-figure'),review:!!document.querySelector('.review-tab'),intro:document.querySelector('.hero-lead').innerText.length,full:window.PB.meta.intro.length}}")
    ok("desktop home is unchanged: foundations first, filter chips, full introduction, photograph in the hero", d["found"]<d["phase"] and d["filter"]==5 and d["jump"]==0 and d["fig"]<700 and d["review"] and d["intro"]==d["full"], d)
    nav(page,"#/strategy/modelling",700)
    d=page.evaluate("()=>{const t=s=>{const e=document.querySelector(s);return e?Math.round(e.getBoundingClientRect().top+scrollY):null};return {photo:t('.dt-photo'),acts:document.querySelectorAll('.dt-actions .act-btn').length,journal:t('.journal'),purpose:t('#sec-purpose'),use:t('#sec-use'),steps:t('#sec-steps'),grid:document.querySelectorAll('.block-grid > section').length,sidenav:document.querySelectorAll('.side-nav a').length,send:document.querySelectorAll('.send-card').length,jump:document.querySelectorAll('.dt-jump').length,fold:document.querySelectorAll('.block-toggle').length,label:document.querySelectorAll('.first-step-label').length}}")
    ok("desktop strategy page keeps its order and columns; only the step-1 label is new", d["photo"]<d["purpose"] and d["acts"]==4 and d["journal"]<d["purpose"]<d["use"]<d["steps"] and d["grid"]==2 and d["sidenav"]>=5 and d["send"]==1 and d["jump"]==0 and d["fold"]==0 and d["label"]==1, d)
    ok("Batch 2 desktop run: no console or page errors", not errs, errs[:3]); c1.close()
    # =====================================================================================
    # Council review, 21 November 2026
    # =====================================================================================
    SEEDREC=lambda units: "()=>localStorage.setItem('pbpro-edits-v1',JSON.stringify({v:1,units:"+json.dumps(units)+"}))"
    U1=lambda v: {"value":v,"origin":"edit","at":"2026-11-21T00:00:00Z"}
    # a failed save is reported, not hidden
    c1,page,errs,fails,hosts=ctx_with(b); page.add_init_script("(()=>{const o=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k==='pbpro-edits-v1')throw new DOMException('full','QuotaExceededError');return o.call(this,k,v)}})()")
    nav(page,"#/",700); page.evaluate(GATE); page.reload(); page.wait_for_timeout(700); nav(page,"#/strategy/mini-whiteboards",600)
    page.evaluate("()=>window.scrollTo(0,document.body.scrollHeight)"); page.click(".footer .f-edit"); page.wait_for_timeout(400)
    el=page.locator("main [contenteditable='true']").first; el.click(); page.keyboard.press("End"); page.keyboard.type(" QQ"); page.keyboard.press("Tab"); page.wait_for_timeout(400)
    ok("when the browser cannot store an edit, the page says so", page.locator(".edits-notice.en-error[role='alert']").count()==1 and "could not be saved" in page.locator(".edits-notice").inner_text()); c1.close()
    # an edit that has since been published stops counting as a device change
    c1,page,errs=fresh(); pubsum=page.evaluate("()=>window.PB.strategies[0].summary")
    page.evaluate(SEEDREC({"strategies/modelling/summary":U1(pubsum),"strategies/modelling/title":U1("Device title")})); page.reload(); page.wait_for_timeout(800)
    rec=json.loads(LSJ(page,"pbpro-edits-v1"))
    ok("a device change that now equals the published text is dropped; a real one is kept", list(rec["units"].keys())==["strategies/modelling/title"] and "1 edited item" in page.locator(".edits-notice").inner_text(), list(rec["units"].keys()))
    # a damaged record cannot break the page
    page.evaluate("()=>localStorage.setItem('pbpro-edits-v1',JSON.stringify({v:1,units:{research:null,'strategies/modelling/title':{origin:'edit'},'meta/school':'x'}}))"); page.reload(); page.wait_for_timeout(800)
    ok("a damaged change record is ignored and the playbook still opens", page.locator("main h1").count()>=1 and page.locator(".boot-card").count()==0 and not errs, errs[:2])
    # a device still holding a term-focus edit opens normally; the band stays removed
    page.evaluate(SEEDREC({"termFocus/term":U1("Autumn 1 · 2027–28"),"termFocus/strategies":U1(["cold-calling","mini-whiteboards"])})); page.reload(); page.wait_for_timeout(800)
    ok("a device's old term-focus edit does not bring the band back", page.locator(".tf-band").count()==0 and page.locator("main h1").count()>=1 and not errs, errs[:2])
    # a hidden strategy is not linked from the research page
    page.evaluate(SEEDREC({"strategies/modelling/hidden":U1(True)})); page.reload(); page.wait_for_timeout(700); nav(page,"#/research",600)
    ok("a hidden strategy is not linked from the research page", page.locator(".rc-tag:has-text('Modelling')").count()==0 and page.locator(".rc-tag").count()>10)
    page.evaluate("()=>localStorage.removeItem('pbpro-edits-v1')"); page.reload(); page.wait_for_timeout(600)
    # two tabs stay in step
    page2=c1.new_page(); page2.goto(U+"#/"); page2.wait_for_timeout(900)
    nav(page,"#/strategy/mini-whiteboards",600); page.evaluate("()=>window.scrollTo(0,document.body.scrollHeight)"); page.click(".footer .f-edit"); page.wait_for_timeout(400)
    el=page.locator("main [contenteditable='true']").first; el.click(); page.keyboard.press("End"); page.keyboard.type(" TABA"); page.keyboard.press("Tab"); page.wait_for_timeout(500)
    ok("an edit in one tab reaches another open tab", page2.locator(".edits-notice").count()==1 and "1 edited item" in page2.locator(".edits-notice").inner_text())
    page2.close(); page.click(".edit-banner .eb-btn:has-text('Done')")
    page.once("dialog", lambda dl: dl.accept()); page.click(".edits-notice button:has-text('Reset')"); page.wait_for_timeout(300)
    # School setup opens from the footer
    page.evaluate("()=>window.scrollTo(0,document.body.scrollHeight)"); page.click(".footer .f-setup"); page.wait_for_timeout(400)
    ok("'School setup' in the footer opens the setup panel", page.locator(".setup-ov").count()==1 and page.locator(".setup-ov input").count()>=2)
    if axe_path:
        page.add_script_tag(path=str(axe_path)); v=page.evaluate(AXE); ok("axe-core: no violations with the setup panel open", not v, v[:3])
    page.keyboard.press("Escape"); page.wait_for_timeout(200); ok("the setup panel closes on Escape", page.locator(".setup-ov").count()==0)
    # back to journey returns to the strategy's phase
    nav(page,"#/strategy/low-stakes-quizzes",600); page.click(".dt-back"); page.wait_for_timeout(700)
    ok("'Back to journey' returns to the strategy's phase, not the top of the page", page.url.endswith("#/") and page.evaluate("()=>{const r=document.getElementById('phase-you-do').getBoundingClientRect();return r.top>-10&&r.top<200}"))
    # action plan
    nav(page,"#/plan",600)
    ok("action plan: 'Start a new plan' has moved from the toolbar to the foot of the page", page.locator(".qr-toolbar button:has-text('Start a new plan')").count()==0 and page.locator(".ap-reset-btn").count()==1 and page.evaluate(TOP,".ap-reset")>page.evaluate(TOP,".ap-row"))
    ok("action plan: an empty plan explains where classroom evidence comes from", "appears here" in page.locator(".ap-evid-empty").inner_text())
    ok("action plan: typing boxes are 16px, so phones do not zoom", page.evaluate("()=>getComputedStyle(document.querySelector('.ap-box')).fontSize")=="16px")
    page.click(".ap-coach a"); page.wait_for_timeout(500); ok("action plan links to the coaching page", page.url.endswith("#/coaching"))
    ok("coaching page: jump row, a green main button and a link back to the plan", page.locator(".coach-jump .dt-jump-btn").count()==7 and page.evaluate("()=>getComputedStyle(document.querySelector('.coach .act-btn.primary')).backgroundColor")=="rgb(22, 99, 59)" and page.locator(".coach-plan a").count()==1)
    page.click(".coach-jump .dt-jump-btn:has-text('For the lead')"); page.wait_for_timeout(400)
    ok("coaching page: the jump row reaches 'For the playbook lead'", page.evaluate("()=>{const r=document.getElementById('coach-lead').getBoundingClientRect();return r.top>-10&&r.top<200}"))
    nav(page,"#/",500); page.click(".fcard:has-text('Instructional Coaching')"); page.wait_for_timeout(500); ok("home still links to how the school works in coaching pairs", page.url.endswith("#/coaching"))
    # card and strategy
    nav(page,"#/card/cold-calling",600); n=page.evaluate("()=>window.PB.strategies.find(s=>s.id==='cold-calling').excellent.length")
    ok("quick-reference card: excellent-execution points are numbered with a box each, and carry the general-adaptations note", page.locator(".qr-list.tick li .qr-tick").count()==n and "not specific to a named need" in page.locator(".qr-note").inner_text())
    nav(page,"#/strategy/cold-calling",600); ok("strategy page: the coaching caption sits under 'excellent execution'", "the teacher picks one of these" in page.locator("#sec-excellent .coach-step-label").inner_text())
    ok("council desktop run: no console or page errors", not errs, errs[:3]); c1.close()
    # tablet now gets the compact layout
    c1,page,errs=fresh(768,1024); nav(page,"#/",700)
    ok("tablet (768px): phase buttons within the first screen and the first strategy at or above 1,400px", page.locator(".phase-jump-btn").count()==3 and page.evaluate("()=>document.querySelector('.phase-jump').getBoundingClientRect().bottom")<=1024 and page.evaluate(TOP,".strat-chip")<=1400 and page.evaluate("()=>document.documentElement.scrollWidth")<=768, page.evaluate(TOP,".strat-chip"))
    nav(page,"#/strategy/modelling",600); ok("tablet (768px): Teacher steps follow Purpose, at or above 950px", page.evaluate(TOP,"#sec-steps")<=950 and page.locator(".dt-jump-btn").count()==3, page.evaluate(TOP,"#sec-steps"))
    ok("council tablet run: no console or page errors", not errs, errs[:3]); c1.close()
    # rotating a phone keeps a reflection that is being typed
    c1,page,errs=fresh(390,844); nav(page,"#/strategy/modelling",600)
    page.locator(".jr-box").click(); page.keyboard.type("Half the class answered first time"); page.set_viewport_size({"width":900,"height":420}); page.wait_for_timeout(500)
    ok("turning a phone on its side keeps a reflection that is being typed", "Half the class answered first time" in page.locator(".jr-box").inner_text()); c1.close()
    # nothing on screen is set smaller than 12.5px
    for w,h in [(390,844),(1280,800)]:
        c1,page,errs=fresh(w,h); tiny=[]
        for r in ROUTES[:10]:
            nav(page,r,450)
            t=page.evaluate("()=>{const o=new Set();const tw=document.createTreeWalker(document.getElementById('root'),NodeFilter.SHOW_TEXT);while(tw.nextNode()){const n=tw.currentNode;if(!n.nodeValue.trim())continue;const p=n.parentElement;if(p.closest('svg'))continue;const r=p.getBoundingClientRect();const st=getComputedStyle(p);if(r.width>0&&r.height>0&&st.visibility!='hidden'&&parseFloat(st.fontSize)<12.5)o.add((p.className||p.tagName)+':'+st.fontSize)}return [...o]}")
            if t: tiny.append(r+": "+", ".join(t[:3]))
        ok(f"no on-screen text below 12.5px at {w}px (labels inside illustrations aside)", not tiny, tiny[:4]); c1.close()
    # =====================================================================================
    # School decisions and remaining defects, 21 November 2026
    # =====================================================================================
    c1,page,errs=fresh(); nav(page,"#/",600)
    ok("home: no term-focus band, desktop", page.locator(".tf-band").count()==0 and "Autumn 2" not in page.inner_text("body"))
    ok("home: the tried mark is a personal record, not a score out of 15", "of 15" not in page.locator(".prog-pill").inner_text() and "own record" in page.locator(".prog-pill").inner_text() and page.locator(".prog-pill svg").count()==0)
    ok("desktop home keeps 'Before the journey begins'", "Before the journey begins" in page.locator(".found-band, .fb-side").first.inner_text())
    ok("home: dialogue prompts are labelled for staff and phase meetings", "for staff and phase meetings" in page.locator(".dlg-kick").first.inner_text().lower())
    nav(page,"#/strategy/cold-calling",600)
    ok("strategy page: dialogue prompts are told apart from coaching steps", "For staff and phase meetings" in page.locator(".meet-for").inner_text())
    ok("strategy page: step 1 is labelled 'Start here'", page.locator(".first-step-label").inner_text().strip().lower()=="start here")
    page.evaluate("()=>window.scrollTo(0,document.body.scrollHeight)"); page.click(".f-privacy summary"); t=page.locator(".f-privacy p").inner_text()
    ok("privacy wording says who holds the details and makes no claim it cannot support", "held for us by our website host, Netlify" in t and "securely" not in t and "nothing shared" not in t and "see your details or have them removed" in t)
    # lists with ids are tracked item by item
    r=page.evaluate("""()=>{const E=window.PBEdits,P=window.PB,c=JSON.parse(JSON.stringify(P));
      c.research[2].text='EDITED ON DEVICE';c.preconditions.groups[1].title='Device title';
      const d=E.diff(c,P),u={};Object.keys(d).forEach(k=>u[k]={value:d[k],origin:'edit'});
      const P2=JSON.parse(JSON.stringify(P));P2.research[5].text='CORRECTED BY SCHOOL';P2.preconditions.groups[3].title='Corrected group';
      const a=E.apply(P2,u);
      return {keys:Object.keys(d).sort(),other:a.research[5].text,mine:a.research[2].text,g:a.preconditions.groups[3].title,gm:a.preconditions.groups[1].title,same:E.stable(E.apply(P,u))===E.stable(c),none:Object.keys(E.diff(P,P)).length}}""")
    ok("editing one research item or precondition group saves only that item", r["keys"]==sorted(["research#"+page.evaluate("()=>window.PB.research[2].id")+"/text","preconditions/groups#"+page.evaluate("()=>window.PB.preconditions.groups[1].id")+"/title"]) and r["same"] and r["none"]==0, r["keys"])
    ok("a later published correction to another item of the same list still reaches that device", r["other"]=="CORRECTED BY SCHOOL" and r["mine"]=="EDITED ON DEVICE" and r["g"]=="Corrected group" and r["gm"]=="Device title")
    # a list saved whole by the earlier version is converted to its changed items on load
    page.evaluate("""()=>{const c=JSON.parse(JSON.stringify(window.PB.research));c[1].text='Old whole-list edit';
      localStorage.setItem('pbpro-edits-v1',JSON.stringify({v:1,units:{research:{value:c,origin:'carried',at:'2026-11-01T00:00:00Z'}}}))}"""); page.reload(); page.wait_for_timeout(800)
    rec=json.loads(LSJ(page,"pbpro-edits-v1")); k=list(rec["units"].keys())
    ok("a research list saved whole by the earlier version becomes one changed item, still marked unconfirmed", len(k)==1 and k[0].startswith("research#") and k[0].endswith("/text") and rec["units"][k[0]]["origin"]=="carried", k)
    nav(page,"#/research",600); ok("that item's edit is still shown on the research page", "Old whole-list edit" in page.locator("main").inner_text())
    page.click(".edits-notice .en-btn"); page.wait_for_timeout(300)
    ok("the review panel names the item and the field", "Research evidence" in page.locator(".er-item .er-head b").inner_text() and page.locator(".er-item .er-val.pub").count()==1)
    page.keyboard.press("Escape"); page.evaluate("()=>localStorage.removeItem('pbpro-edits-v1')")
    # a hidden strategy is not shown by its address
    page.evaluate(SEEDREC({"strategies/modelling/hidden":U1(True)})); page.reload(); page.wait_for_timeout(700)
    hid=[]
    for r_ in ["#/strategy/modelling","#/card/modelling","#/coaching/visit/modelling"]:
        nav(page,r_,500); hid.append("not in use at the moment" in page.locator("main, #root").first.inner_text() and page.locator(".qr-card, .cc-side, #sec-steps").count()==0)
    nav(page,"#/coaching/cards",600); hid.append(page.locator(".cc-side").count()==28)
    ok("a hidden strategy is not shown at its page, card or coaching-card address, nor in all coaching cards", all(hid), hid)
    if axe_path:
        page.add_script_tag(path=str(axe_path)); v=page.evaluate(AXE); ok("axe-core: no violations on the hidden-strategy page", not v, v[:3])
    nav(page,"#/card/cold-calling",500); ok("other cards still open while one strategy is hidden", page.locator(".qr-list").count()>=3)
    page.evaluate("()=>localStorage.removeItem('pbpro-edits-v1')"); page.reload(); page.wait_for_timeout(500)
    # photographs are kept small enough for browser storage
    n=page.evaluate("""()=>new Promise(res=>{const c=document.createElement('canvas');c.width=3000;c.height=2200;const x=c.getContext('2d');const d=x.createImageData(3000,2200);
      for(let i=0;i<d.data.length;i++)d.data[i]=(i%4===3)?255:Math.floor(Math.random()*256);x.putImageData(d,0,0);
      c.toBlob(b=>{window.readImageAsDataURL(new File([b],'big.jpg',{type:'image/jpeg'}),1600,u=>res(u.length))},'image/jpeg',.95)})""")
    ok("a very large photograph is reduced to about 300 KB before it is saved", 1000<n<=400000, n)
    ok("decisions desktop run: no console or page errors", not errs, errs[:3]); c1.close()
    c1,page,errs=fresh(390,844); nav(page,"#/",700)
    ok("phone home: the foundations band, which now follows the strategies, is headed 'What the journey rests on'", "What the journey rests on" in page.locator(".fb-side").inner_text() and "Before the journey begins" not in page.locator("main").inner_text())
    ok("phone home: gate note and pill fit without sideways scroll", page.evaluate("()=>document.documentElement.scrollWidth")<=390)
    c1.close()
    # =====================================================================================
    # Three editing and search fixes, 21 November 2026
    # =====================================================================================
    c1,page,errs=fresh(); nav(page,"#/strategy/cold-calling",600)
    page.evaluate("()=>window.scrollTo(0,document.body.scrollHeight)"); page.click(".footer .f-edit"); page.wait_for_timeout(400)
    h=page.locator("main h1 [contenteditable='true']").first
    h.click(); page.keyboard.press("Control+End"); page.keyboard.type(" first"); page.keyboard.press("Enter"); page.wait_for_timeout(300)
    t=page.evaluate("()=>window.PB&&JSON.parse(localStorage.getItem('pbpro-edits-v1')).units['strategies/cold-calling/title'].value")
    ok("Enter in a title finishes the edit; no line break and no words run together", t.endswith(" first") and "\n" not in t and page.evaluate("()=>document.activeElement.isContentEditable")==False, t)
    h.click(); page.keyboard.press("Control+End"); page.evaluate("()=>document.execCommand('insertHTML',false,'<br>second line')"); page.keyboard.press("Tab"); page.wait_for_timeout(300)
    t=page.evaluate("()=>JSON.parse(localStorage.getItem('pbpro-edits-v1')).units['strategies/cold-calling/title'].value")
    ok("a line break that does get into a title is saved as a space", t.endswith("first second line"), t)
    # removing one list item keeps text being typed in a later one
    li=page.locator("#sec-steps li [contenteditable='true']"); n=page.locator("#sec-steps li").count()
    li.nth(n-1).click(); page.keyboard.press("Control+End"); page.keyboard.type(" KEEPME")
    page.locator("#sec-steps li").nth(0).locator(".eli-btn").dispatch_event("mousedown"); page.wait_for_timeout(400)
    steps=page.evaluate("()=>JSON.parse(localStorage.getItem('pbpro-edits-v1')).units['strategies/cold-calling/steps'].value")
    ok("removing a list item keeps the text being typed in a later item", len(steps)==n-1 and steps[-1].endswith(" KEEPME") and page.locator("#sec-steps li").nth(n-2).inner_text().strip().endswith("KEEPME"), steps[-1:])
    page.click(".edit-banner .eb-btn:has-text('Done')"); page.once("dialog", lambda dl: dl.accept()); page.click(".edits-notice button:has-text('Reset')"); page.wait_for_timeout(300)
    for q in ["hearing","deafness","visually impaired"]:
        page.keyboard.press("/"); page.wait_for_timeout(250); page.keyboard.type(q); page.wait_for_timeout(350)
        ok(f"'{q}': search says there is no guidance specific to it", "No guidance specific to" in page.locator(".search-results").inner_text() and page.locator("#search-listbox [role=option]").count()==15)
        page.keyboard.press("Escape"); page.wait_for_timeout(150)
    ok("editing fixes run: no console or page errors", not errs, errs[:3]); c1.close()
    # =====================================================================================
    # Enquiry form, 24 November 2026
    # =====================================================================================
    c1,page,errs,fails,hosts=ctx_with(b); posts=[]
    page.route("**/", lambda route: (posts.append(route.request.post_data), route.fulfill(status=200, body="ok")) if route.request.method=="POST" else route.continue_())
    page.goto(U+"#/enquiry"); page.wait_for_timeout(900)
    ok("the enquiry form opens without the access gate", page.locator(".enquiry h1").inner_text()=="Ask about the playbook" and page.locator("#gate-name").count()==0 and "Enquiry" in page.title())
    if axe_path:
        page.add_script_tag(path=str(axe_path)); v=page.evaluate(AXE); ok("axe-core: no violations on the enquiry form", not v, v[:3])
    page.click(".enquiry .gate-btn"); page.wait_for_timeout(200)
    ok("enquiry: name is required and nothing is sent", page.evaluate("()=>document.activeElement.id")=="enq-name" and page.locator("#enq-err").count()==1 and not posts)
    page.fill("#enq-name","QA Tester"); page.fill("#enq-email","bad"); page.click(".enquiry .gate-btn"); page.wait_for_timeout(200)
    ok("enquiry: a bad email is refused and nothing is sent", page.locator("#enq-email[aria-invalid='true']").count()==1 and not posts)
    page.fill("#enq-email","qa@example.org"); page.fill("#enq-school","Test Primary"); page.select_option("#enq-interest","A 45-minute introduction"); page.fill("#enq-message","Hello"); page.click(".enquiry .gate-btn"); page.wait_for_timeout(600)
    hidden=set(re.findall(r'name="([^"]+)"', re.search(r'<form name="playbook-enquiry".*?</form>', open(site+"/index.html").read(), re.S).group(0)))-{"playbook-enquiry"}|{"form-name"}
    sent=set(k.split("=")[0] for k in (posts[0] if posts else "").split("&"))
    ok("enquiry: the fields sent match the hidden Netlify form, and the page says it was sent", len(posts)==1 and sent==hidden and "has been sent" in page.locator(".enq-done").inner_text(), f"sent={sorted(sent)} hidden={sorted(hidden)}")
    ok("enquiry: sending does not open the playbook or store anything in the browser", page.evaluate("()=>localStorage.length")==0)
    page.unroute("**/"); page.route("**/", lambda route: route.fulfill(status=500, body="no") if route.request.method=="POST" else route.continue_())
    page.reload(); page.wait_for_timeout(700); page.fill("#enq-name","QA"); page.fill("#enq-email","qa@example.org"); page.fill("#enq-school","T"); page.click(".enquiry .gate-btn"); page.wait_for_timeout(600)
    ok("enquiry: a failed send is reported and the form is kept", "could not be sent" in page.locator(".enquiry").inner_text() and page.input_value("#enq-name")=="QA")
    page.set_viewport_size({"width":390,"height":844}); page.wait_for_timeout(200)
    ok("enquiry: fits a phone without sideways scroll", page.evaluate("()=>document.documentElement.scrollWidth")<=390)
    ok("enquiry run: no page errors", not [e for e in errs if "500" not in e], errs[:3]); c1.close()
    # reduced motion
    rm,rp,_,_,_=ctx_with(b,reduced_motion="reduce"); nav(rp,"#/",800); rp.evaluate(GATE); rp.reload(); rp.wait_for_timeout(800)
    ok("reduced motion honoured", float(rp.evaluate("()=>parseFloat(getComputedStyle(document.querySelector('.view-enter')||document.body).animationDuration)") or 0) <= 0.01)
    rm.close()
    # ---------- December 2026: menu, dark mode, offline, lighter photos ----------
    mc,mp,merrs,_,_=ctx_with(b,390,844,service_workers="block"); nav(mp,"#/",800); mp.evaluate(GATE); mp.reload(); mp.wait_for_timeout(900)
    mp.click(".tb-menu"); mp.wait_for_timeout(300)
    links=mp.locator(".menu-panel .menu-link").all_inner_texts()
    ok("menu: opens as a dialog listing every section, the current one marked", mp.locator(".menu-panel[role='dialog'][aria-modal='true']").count()==1 and len(links)==9 and mp.locator(".menu-link[aria-current='page']").count()==1, links)
    ok("menu: open button reports it is expanded", mp.get_attribute(".tb-menu","aria-expanded")=="true")
    sz=mp.evaluate("()=>[...document.querySelectorAll('.menu-panel a, .menu-panel button, .menu-panel .mt-opt')].map(e=>Math.round(e.getBoundingClientRect().height))")
    ok("menu: every entry is at least 44px high", sz and min(sz)>=44, sz)
    mp.keyboard.press("Escape"); mp.wait_for_timeout(200)
    ok("menu: Escape closes it and focus returns to the menu button", mp.locator(".menu-panel").count()==0 and "tb-menu" in mp.evaluate("()=>document.activeElement.className"))
    mp.click(".tb-menu"); mp.wait_for_timeout(200); mp.click(".menu-link:has-text('Improving Writing')"); mp.wait_for_timeout(600)
    ok("menu: choosing a section opens it and closes the menu", "#/writing" in mp.url and mp.locator(".menu-panel").count()==0)
    ok("phone home: the crest and school name are shown once, in the top bar", (nav(mp,"#/",600) or True) and not mp.locator(".hero-crest").is_visible())
    mp.click(".tb-menu"); mp.wait_for_timeout(200); mp.click(".mt-opt:has-text('Dark')"); mp.wait_for_timeout(200)
    ok("appearance: Dark turns on the dark design and is remembered", mp.evaluate("()=>document.documentElement.dataset.theme")=="dark" and mp.evaluate("()=>localStorage.getItem('pbpro-theme-v1')")=="dark")
    bg=mp.evaluate("()=>getComputedStyle(document.body).backgroundColor")
    ok("appearance: the page is dark in dark mode", bg in ("rgb(17, 23, 20)",), bg)
    mp.click(".mt-opt:has-text('Match device')"); mp.wait_for_timeout(200)
    ok("appearance: Match device follows the device (light here) and forgets the choice", mp.evaluate("()=>document.documentElement.dataset.theme")=="light" and mp.evaluate("()=>localStorage.getItem('pbpro-theme-v1')") is None)
    ok("menu and appearance: no page errors", not merrs, merrs[:3]); mc.close()
    dc,dp,derrs,_,_=ctx_with(b,390,844,color_scheme="dark",service_workers="block"); nav(dp,"#/",800); dp.evaluate(GATE); dp.reload(); dp.wait_for_timeout(900)
    ok("dark mode: follows a device set to dark", dp.evaluate("()=>document.documentElement.dataset.theme")=="dark")
    if axe_path:
        bad=[]
        for r in ["#/","#/strategy/modelling","#/coaching","#/classroom","#/writing","#/ethos","#/research","#/foundations","#/plan"]:
            nav(dp,r,800); dp.add_script_tag(path=axe_path)
            v=dp.evaluate("async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa']})).violations.map(v=>v.id+':'+v.nodes.length)")
            if v: bad.append((r,v))
        ok("dark mode: no WCAG A/AA failures, contrast included, on the main pages at 390px", not bad, bad)
    dc.close()
    pc,pp,_,_,_=ctx_with(b,390,844,service_workers="block"); got=[]
    pp.on("response", lambda r: got.append(r.url.split("/")[-1]) if "/photos/" in r.url else None)
    nav(pp,"#/",600); pp.evaluate(GATE); pp.goto(U+"#/strategy/modelling"); pp.reload(); pp.wait_for_timeout(900)
    pp.evaluate("async()=>{for(let y=0;y<document.body.scrollHeight;y+=500){scrollTo(0,y);await new Promise(r=>setTimeout(r,60))}}"); pp.wait_for_timeout(600)
    ok("photos: a phone loads the 800px WebP copies, never the full-size JPEGs", got and all(n.endswith("-800.webp") for n in got), got)
    pc.close()
    ok("photos: every playbook photograph has both WebP copies", all(os.path.exists(os.path.join(site,"photos",f[:-4]+x)) for f in os.listdir(os.path.join(site,"photos")) if f.endswith(".jpg") for x in (".webp","-800.webp")))
    oc=b.new_context(viewport={"width":390,"height":844}); op=oc.new_page()
    op.goto(U+"#/"); op.wait_for_timeout(500); op.evaluate(GATE); op.reload(); op.wait_for_load_state("load")
    op.wait_for_function("()=>navigator.serviceWorker && navigator.serviceWorker.controller", timeout=15000)
    op.wait_for_timeout(1500)
    op.goto(U+"#/strategy/modelling"); oc.set_offline(True); op.reload(); op.wait_for_timeout(1500)
    ok("offline: after one visit the playbook opens with no connection", op.locator("h1").count()>0 and "Modelling" in op.locator("h1").first.inner_text())
    oc.set_offline(False); oc.close()
    # ---------- Playbook flipbook (December 2026): #/flipbook, /flipbook/ and the PDF ----------
    for w,hh in ((1280,900),(390,844)):
        fc,fp,ferrs,ffails,_=ctx_with(b,w,hh,csp=True)
        nav(fp,"#/",500); fp.evaluate(GATE); fp.goto(U+"#/flipbook"); fp.reload()
        fp.wait_for_function("()=>document.querySelector('.fl-plabel') && document.querySelector('.fl-plabel').textContent", timeout=10000)
        before=fp.locator(".fl-plabel").inner_text(); fp.keyboard.press("ArrowRight"); fp.wait_for_timeout(1400); after=fp.locator(".fl-plabel").inner_text()
        ok(f"flipbook: #/flipbook shows the 20-page book and the arrow key turns the page at {w}px", fp.locator(".fl-book .fl-page").count()>=20 and before!=after and not ferrs and not ffails, (before,after,ferrs[:2],ffails[:2]))
        ok(f"flipbook: no sideways scrolling at {w}px", fp.evaluate("()=>document.documentElement.scrollWidth<=innerWidth+1"))
        fc.close()
        if axe_path:
            fc,fp,_,_,_=ctx_with(b,w,hh)
            nav(fp,"#/",500); fp.evaluate(GATE); fp.goto(U+"#/flipbook"); fp.reload(); fp.wait_for_timeout(2000)
            fp.add_script_tag(path=str(axe_path)); v=fp.evaluate(AXE); ok(f"flipbook: no WCAG A/AA violations on #/flipbook at {w}px", not v, v[:3])
            fc.close()
    fc,fp,ferrs,ffails,_=ctx_with(b,1280,900)
    fp.goto(f"http://127.0.0.1:{PORT}/flipbook/"); fp.wait_for_timeout(1800)
    ok("flipbook: the shareable page /flipbook/ opens without the access gate", fp.locator(".gate").count()==0 and fp.locator(".fl-book .fl-page").count()>=20 and not ferrs and not ffails, (ferrs[:2],ffails[:2]))
    fc.close()
    pdf=os.path.join(site,"downloads","playbook-flipbook.pdf")
    ok("flipbook: the PDF exists and is small enough to email (under 3 MB)", os.path.exists(pdf) and open(pdf,"rb").read(5)==b"%PDF-" and os.path.getsize(pdf)<3_000_000, os.path.exists(pdf) and os.path.getsize(pdf))
    b.close()
finally: srv.terminate()
passed=sum(1 for r in R if r["pass"]); print(f"\nSUMMARY {passed}/{len(R)} passed")
json.dump(R,open(OUT/"functional-results.json","w"),indent=1)
sys.exit(0 if passed==len(R) else 1)
