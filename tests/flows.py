import os
from playwright.sync_api import sync_playwright
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


root = Path(__file__).resolve().parents[1]
server = ThreadingHTTPServer(
    ("127.0.0.1", 0), partial(QuietHandler, directory=str(root))
)
Thread(target=server.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{server.server_port}/"


with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=os.getenv("CHROMIUM"))
    p = b.new_page(viewport=dict(width=320, height=700), is_mobile=True, has_touch=True)
    p.set_default_timeout(6000)
    errors = []
    p.on("pageerror", lambda e: errors.append(str(e)))
    p.on("dialog", lambda d: d.accept())
    p.goto(base)
    p.evaluate("localStorage.clear()")

    def state():
        return p.evaluate("s.page")

    def tap(sel):
        p.locator(sel).first.click()

    def text(t):
        p.get_by_text(t, exact=True).first.click()

    def path(*choices):
        for i in choices:
            if type(i) == int:
                p.locator(".answers button").nth(i).click()
            else:
                assert state() == i, (state(), i, p.locator("#app").inner_text())

    def fill(val):
        p.fill("#entry", val)

    def launch(page):
        p.goto(base + "?practice=" + page)

    def expect(val):
        assert p.input_value("#entry") == val

    test = "I want to meet my goal | 123 <script>bad()</script>"
    launch("quick")
    path("quick", 0, "allow", 4, "finish", 0, "home")
    text("Guided release")
    fill(test)
    tap('[data-language="zh-CN"]')
    expect(test)
    tap('[data-language="en"]')
    expect(test)
    assert "personal" not in p.evaluate("JSON.stringify(localStorage)")
    text("Save focus on this device")
    path(
        0,
        "freedom",
        2,
        "notice",
        2,
        "picker",
        4,
        "unknown",
        0,
        "could",
        0,
        "would",
        0,
        "when",
        0,
        "check",
    )
    path(0, "lighter", 0, 2, "finish")
    fill("Tired, but a little better.")
    text("Save note on this device")
    path(0, "home")
    tap("#saved")
    assert p.locator(".note").count() == 2
    tap('button.note, .note button[data-tap]:not(:text("Delete"))')
    expect(test)
    tap("#saved")
    text("Delete")
    text("Delete")
    assert p.locator(".note").count() == 0
    launch("goal")
    fill(test)
    path(0, "behind")
    fill("freedom")
    path(0, "imagine", 0, "object")
    fill("Too late")
    path(1, "picker", 0, "wanting", 0, "contrast", 0, "loosen", 0, "moreRelease")
    before = p.evaluate("history.length")
    path(0, 0, 1, "wantCheck", 0, "have", 2, "objectAgain")
    assert p.evaluate("history.length") == before + 3
    path(0, "goalReview", 1, "either", 1, "picker", 2, "wanting", 0, "contrast", 1, "have", 2, "either", 0, "without")
    assert "yet" not in p.locator("h2").inner_text()
    tap('[data-language="zh-CN"]')
    assert "暂时" not in p.locator("h2").inner_text()
    tap('[data-language="en"]')
    path(0, "goalPair")
    for i in range(4):
        assert p.evaluate("s.n") == i
        assert p.locator("h2").inner_text() == p.evaluate("t(goalQuestions[s.n])")
        fill("No " + str(i))
        if i == 0:
            path(0, "picker", 1, "wanting", 0, "contrast", 0, "loosen", 1, "wantCheck", 2, "stillWant", 2)
        else:
            path(2, "notice", 0, "allow", 0, "could", 0, "would", 0, "when", 0)
    path("holdGoal")
    assert test in p.locator(".focus").inner_text()
    path(1, "picker", 0, "wanting", 0, 1, "have", 2, "holdGoal", 0, "finish")
    launch("either")
    path(0, 0, 1, 1, 1, 1, "holdGoal")
    print("Goal, wants, saved entries and language OK")
    launch("topics")
    fill("approval")
    path(0, "sides", 2, "pair")
    fill("more praise")
    text("I need help")
    text("Return to my practice")
    p.wait_for_selector("#entry")
    expect("more praise")
    path(2, "notice", 4, "blank", 1, "pair", 1, 1, 1, "pairDone")
    launch("self-approval")
    path(0, "approvalCheck", 0, "critic", 0, "lessCriticism", 0, 1, "esteem", 1, "lookAgain", 0, "critic", 1, "esteem", 0, "approvalSource", 0, "moreApproval", 0, 0, 2, "check")
    launch("wants")
    path(0, "freedom", 0, "decide", 1, "resist", 0, "picker", 3, "several", 1, "wanting", 0, "contrast", 0, "loosen", 2, "effort", 0, "check")
    launch("cap")
    path(0, "capDecide", 0, "capAgain", 0, "capNotice", 0, "capMind", 0, "fromCap")
    for choice in range(3):
        path(choice, "wanting", 0, "contrast", 0, "loosen", 0, "moreRelease", 1, "wantCheck", 0, "have", 2, "fromCap")
    path(4, "check")
    launch("cap")
    path(3, "capChoose", 1, "state", 0, "fromCap", 4, "check")
    launch("six")
    assert p.locator("li").count() == 6
    assert "separation" in p.locator(".sheet").inner_text()
    launch("learn")
    text("Methods and sources")
    assert p.locator('details[open] a').count() == 6
    launch("triple")
    assert "Sedona" in p.locator(".credit").inner_text()
    launch("guide")
    fill(test)
    path(0, "freedom", 0, "decide", 0, "picker", 2, "wanting", 0, "contrast")
    tap("details.explain summary")
    tap('[data-language="zh-CN"]')
    assert p.locator("details[open]").count() == 1
    assert test in p.locator(".focus").inner_text()
    tap('[data-language="en"]')
    text("Simple mode")
    assert not p.locator("details.explain").count()
    text("Show guidance")

    launch("explore")
    p.locator("summary").first.click()
    text("Uncertainty")
    fill("Question")
    path(0, "notice")
    text("Back")
    p.wait_for_selector("#entry")
    expect("Question")
    text("Back")
    p.wait_for_selector("details[open]")
    text("Uncertainty")
    print("Topic flows, self-approval, CAP, back OK")
    launch("learn")
    for lang in ["en", "zh-CN"]:
        tap('[data-language="' + lang + '"]')
        print(
            lang,
            p.evaluate("""()=>{
  let count=0
  function check(){
    if(document.documentElement.scrollWidth>innerWidth||app.innerText.includes("undefined")||app.innerText.includes('|'))throw Error(s.page+' '+app.innerText)
    count++
  }
  for(let i=0;i<lessons.length;i++){
   s={page:'lesson',i};render();check()
   if(!app.querySelector('.credit')?.innerText)throw Error('Missing source '+i)
   app.querySelector('.sheet button').click();check();if(s.page==='lesson')throw Error('Broken lesson '+i)
  }
  for(let i=0;i<topics.length;i++){
   s={page:'focusTopic',i};render();check();app.querySelector('.answers button').click();check()
  }
  for(let i=0;i<tracks.length;i++){
   s={page:'audio',track:i};render();check()
  }
  for (const page of ['home','learn','explore','saved','six','help','quick','stuck','first','cap','chart','guide','wants','feelings','topic','goal','self','love','triple','listen']){
   s={page};render();check()
  }
  return count
 }"""),
        )
    launch("morning")
    fill("quiet focus")
    path(0, "worksheet")
    fill(test)
    tap('[data-language="zh-CN"]')
    expect(test)
    tap('[data-language="en"]')
    path(0, "picker", 1, "wanting", 0, 1, "have", 2, "bookReturn", 2, "worksheet")
    expect(test)
    path(1, 1, 2, "allow", 3, "bookReturn", 0, "bookEnd", 0, "lighter", 0, 2, "finish")
    assert "quiet focus" not in p.evaluate("JSON.stringify(localStorage)")
    launch("evening")
    path(1,"audio")
    assert p.evaluate("s.track") == 7
    launch("pause")
    path(0,"worksheet")
    text("CAP")
    path(0,0,0,0,0,4,"bookReturn",0,"worksheet")
    assert p.evaluate("s.prompt") == 1
    launch("conversation")
    fill("one person")
    text("Save focus on this device")
    path(0, 1, 1, 1, "bookEnd", 2, "worksheet")
    assert "one person" in p.locator(".focus").inner_text()
    tap("#saved")
    text("one person")
    path("conversation")
    expect("one person")
    launch("journal")
    p.select_option("#category", value="3")
    fill("I realised I could check")
    tap('[data-language="zh-CN"]')
    assert p.input_value("#category") == "3"
    tap('[data-language="en"]')
    text("Save note on this device")
    text("Read saved notes")
    assert p.locator(".note").count()==1
    assert "Insight" in p.locator(".note").inner_text()
    text("Delete")
    assert p.locator(".note").count()==0
    launch("think")
    path(1,"thinking",0,"unwind",1,0,0,0,0,"approvalCheck",0,"critic",1,"esteem",0,0,"moreApproval",2,"check")
    launch("goal")
    fill("I work flexible hours.")
    path(0,0,0,"object")
    fill(test)
    path(1,1,0,1,2,"objectAgain",0,"goalReview",2,"goalTask")
    fill("Ask about shifts")
    path(0,"taskFeel")
    fill("Feeling nervous.")
    path(0,1,0,1,2,"taskReview",0,"taskDone")
    text("Review this session")
    assert test in p.locator(".note").first.inner_text()
    assert "Ask about shifts" in p.locator(".note").last.inner_text()
    assert "Feeling nervous" not in p.evaluate("JSON.stringify(localStorage)")
    path(0,"goalTask")
    expect("")
    launch("home")
    for tab in ["deep", "explore", "learn", "home"]:
        tap("nav a[href='" + ("?practice=" + tab if tab!="home" else "./") + "']")
        path(tab)
    print("New practice returns, journal, goal chart and navigation OK")
    for lang in ["en", "zh-CN"]:
        tap('[data-language="' + lang + '"]')
        print(lang, p.evaluate("""()=>{
          let count=0
          function verify(page){
            if(s.page!==page || document.documentElement.scrollWidth>innerWidth || (app.innerText.includes('undefined')||app.innerText.includes('|')))throw Error(page+' '+app.innerText)
            if(!document.querySelector('h2')?.textContent)throw Error('missing title')
            count++
          }
          function choose(i){app.querySelectorAll('.answers button')[i].click()}
          for (const [id,book] of Object.entries(workbooks)){
            for(const [title,hint] of [book.focus,...book.prompts]){
              if([title,hint].some(x=>x.split('|').length!==2))throw Error('missing translation '+id)
            }
            start(id);verify(id)
            for(let i=0;i<book.prompts.length;i++){
              if(id==='fast'){start(id);choose(i)}else if(!i)choose(0)
              verify('worksheet')
              if(s.prompt!==i||app.querySelector('h2').innerText!==t(book.prompts[i][0]))throw Error(id+' '+i)
              choose(0);verify('picker');choose(0);choose(0);choose(1);choose(2);verify('bookReturn');choose(0)
            }
            verify('bookEnd');choose(1);verify(book.cycle?'worksheet':id)
          }
          return [Object.keys(workbooks).length, count,lessons.length]
        }"""))
    tap('[data-language="en"]')

    launch("listen")
    p.locator(".row").first.click()
    if p.locator("#voice").count():
        p.uncheck("#voice")
    p.check("#wind")
    tap(".primary")
    p.wait_for_timeout(600)
    assert p.evaluate("playTimer!==null")
    tap(".primary")
    assert p.evaluate("playTimer===null && elapsed>0 && ambience===null")
    tap(".primary")
    p.evaluate("elapsed=120")
    p.wait_for_timeout(450)
    path("finish")
    launch("listen")
    print(
        "Speech simulation",
        p.evaluate("""async ()=>{
 let spoken=[]
 Object.defineProperty(window,'speechSynthesis',{value:{speak:u=>spoken.push(u.text),getVoices:()=>[],cancel(){}}})
 Object.defineProperty(window,'SpeechSynthesisUtterance',{value:class{constructor(text){this.text=text}}})
 let tick
 window.setInterval=fn=>{tick=fn;return 1}
 let count=0
 for(const lang of ['en','zh-CN']){
  setLanguage(lang)
  for(let i=0;i<tracks.length;i++){
   spoken=[]
   const [,min,cues]=tracks[i]
   if(cues.some(q=>q.split('|').length!==2))throw Error('Missing translation')
   start('audio',{track:i});toggleAudio()
   for(let j=1;j<cues.length;j++){elapsed=(j+.1)*min*60/cues.length;tick()}
   if(JSON.stringify(spoken)!==JSON.stringify(cues.map(t)))throw Error('Cue mismatch')
   count+=spoken.length
   elapsed=min*60;tick()
   if(s.page!=='finish'||playTimer)throw Error('Timer did not stop')
  }
 }
 return count
 }"""),
    )
    assert not errors, errors
    print("Audio controls, timer + all simulated speech sequences OK")
    b.close()
server.shutdown()
