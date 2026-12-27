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
    p.evaluate("localStorage.setItem('allowing-language','zh-CN')")
    p.reload()
    assert p.locator("nav a").all_text_contents() == ["Practice", "Library", "Journal"]
    assert p.locator(".shortcut").count() == 4
    assert not p.locator("[data-language]").count()
    for i, route in enumerate(["thinking", "criticism"]):
        p.locator(".shortcut").nth(i).click()
        path("release")
        assert p.evaluate("s.route") == route
        path(1, "pulse", 3, "finish", 0, "home")
    text("Begin releasing")
    assert not p.locator(".saveFocus").is_visible()
    fill(test)
    assert "personal" not in p.evaluate("JSON.stringify(localStorage)")
    text("Save situation")
    path(0, "sense", 2, "recognise", 2, "release")
    before = p.evaluate("history.length")
    path(0, 0)
    assert p.evaluate("history.length") == before
    text("I’m stuck")
    assert p.locator("#assistance details").count() == 6
    tap("#assistance summary")
    text("Return to my practice")
    assert not p.locator("dialog[open]").count()
    assert test in p.locator(".focus").inner_text()
    assert p.evaluate("s.repeat===2 && s.route==='security'")
    text("About this practice")
    text("Pin to Library")
    path(1, "pulse", 0, "havingNow", 0, "finish")
    text("Add a note to my journal")
    fill("A little lighter")
    text("Save note")
    path(0, "home")
    text("Library")
    tap(".pinned button")
    path("guide")
    text("About this practice")
    text("Unpin from Library")
    text("Journal")
    assert p.locator(".note").count() == 2
    tap(".openNote")
    expect(test)
    text("Journal")
    text("Delete")
    text("Delete")
    assert p.locator(".note").count() == 0
    p.evaluate("""localStorage.setItem(storageKey,JSON.stringify([
      {key:'focus',value:'Existing situation',date:1680000000000,start:'guide'},
      {key:'gain',value:'Existing note',date:1680000000001}
    ]))""")
    launch("saved")
    text("Existing situation")
    expect("Existing situation")
    text("Journal")
    assert "Existing note" in p.locator(".note").last.inner_text()
    text("Delete")
    text("Delete")
    launch("goal")
    fill(test)
    text("Save goal")
    path(1, "behind")
    fill("freedom")
    path(0, "imagine", 0, "object")
    fill("Too late")
    path(1, "recognise", 1, "release", 2, "objectAgain", 0, "goalReview", 1, "either", 0, "without", 0, "goalPair")
    for i in range(4):
        assert p.evaluate("s.n") == i
        assert p.locator("h2").inner_text() == p.evaluate("t(goalQuestions[s.n])")
        fill("No " + str(i))
        path(0, "recognise", 0, "release", 2)
    path("holdGoal", 3, "goalTask")
    fill("Ask about shifts")
    path(0, "taskFeel")
    fill("Feeling nervous.")
    path(0, "recognise", 1, "release", 2, "taskReview", 0, "taskDone")
    text("Review this session")
    assert "Too late" in p.locator(".note").first.inner_text()
    assert "Ask about shifts" in p.locator(".note").last.inner_text()
    assert "Feeling nervous" not in p.evaluate("JSON.stringify(localStorage)")
    launch("saved")
    path("journal")
    tap(".openNote")
    path("goal")
    expect(test)
    print("Guide, repeat, help, pins, goals and saved entries OK")
    launch("morning")
    fill("quiet focus")
    path(0, "worksheet")
    fill(test)
    text("I’m stuck")
    text("Return to my practice")
    expect(test)
    path(0, "recognise", 1, "release", 2, "worksheet")
    assert p.evaluate("s.prompt===1 && s.focus==='quiet focus' && !s.next")
    expect("")
    text("Back")
    p.wait_for_selector("#repeatHint")
    assert test in p.locator(".focus").inner_text()
    text("Finish")
    assert p.evaluate("s.next===null")
    assert "quiet focus" not in p.evaluate("JSON.stringify(localStorage)")
    launch("evening")
    path(1, "audio")
    assert p.evaluate("s.track") == 7
    launch("journal")
    text("Add a gain")
    text("Add a category")
    p.select_option("#category", value="3")
    fill("I realised I could check")
    text("Save to journal")
    text("View journal")
    assert "Insight" in p.locator(".note").last.inner_text()
    launch("learn")
    text("Methods and sources")
    assert p.locator('details[open] a').count() == 6
    launch("triple")
    assert "Sedona" in p.locator(".credit").text_content()
    launch("explore")
    tap("summary")
    text("Uncertainty")
    fill("Question")
    path(0, "sense")
    text("Back")
    p.wait_for_selector("#entry")
    expect("Question")
    text("Back")
    p.wait_for_selector("details[open]")
    text("Uncertainty")
    print("Worksheet return, journal, topic and back OK")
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
    launch("deep")
    path("library")
    text("Workbook page guide")
    assert p.locator("details[open] button").count() >= 20
    launch("listen")
    assert p.locator(".row:visible").count() == 4
    text("More guided practices")
    assert p.locator(".row:visible").count() == 8
    launch("learn")
    p.evaluate("localStorage.clear()")
    print("Content and routes", p.evaluate("""()=>{
      let count=0
      function verify(expected){
        if(s.page!==expected || document.documentElement.scrollWidth>innerWidth ||
          /undefined|[一-龥]|[|]/.test(app.innerText))throw Error(expected+' '+app.innerText.slice(0,140))
        if(!app.querySelector('h1,h2')?.textContent)throw Error('missing title')
        count++
      }
      function choose(i){app.querySelectorAll('.answers button')[i].click()}
      for(let i=0;i<5;i++){
        start('learn')
        app.querySelectorAll('.shortcut')[i].click()
        verify('lesson')
      }
      for(let i=0;i<lessons.length;i++){
        s={page:'lesson',i};render();verify('lesson')
        if(!app.querySelector('.credit')?.textContent)throw Error('Missing source '+i)
        app.querySelector('.sheet button').click();verify(s.page)
        if(s.page==='lesson')throw Error('Broken lesson '+i)
      }
      for(let i=0;i<topics.length;i++){
        start('focusTopic',{i});verify('focusTopic')
        choose(0);verify(topics[i][2]||'sense')
      }
      for(let i=0;i<tracks.length;i++){
        start('audio',{track:i});verify('audio')
      }
      for(const [label,items] of collections){
        for(const [id] of items){
          if(typeof id==='string'){start(id);verify(id)}
        }
      }
      for(const [index,route] of ['feeling','thinking','approval','uncertain'].entries()){
        start('guide');choose(0);choose(index)
        if(index===2)choose(0)
        verify('release')
        if(s.route!==route)throw Error(route)
        choose(1);choose(1);verify('steady')
        choose(1);verify(index===2?'release':'recognise')
      }
      for (const [id,book] of Object.entries(workbooks)){
        start(id);verify(id)
        for(let i=0;i<book.prompts.length;i++){
          if(id==='fast'){start(id);choose(i)}else if(!i)choose(0)
          verify('worksheet')
          if(s.prompt!==i||app.querySelector('h2').innerText!==t(book.prompts[i][0]))throw Error(id+' '+i)
          choose(0);verify('recognise');choose(0);verify('release');choose(2)
        }
        verify('bookEnd');choose(1);verify(book.cycle?'worksheet':id)
      }
      return {workbooks:Object.keys(workbooks).length, count, lessons:lessons.length,topics:topics.length}
    }"""))
    p.goto(base + "feelings.html#anger")
    assert p.locator("#anger[open]").count() == 1
    assert p.locator(".emotion-card").count() == 9
    assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")

    launch("home")
    text("Open the door")
    path("door", 0, "through", 0, "open", 1, "through", 0, "open", 0, "finish", 0, "home")
    text("Open the door")
    assert p.evaluate("document.querySelector('.openDoor').naturalWidth > 0")
    text("Play audio · 2 min")
    path("audio")
    p.wait_for_function("media?.currentTime > .2")
    text("Pause")
    assert p.evaluate("playTimer===null && elapsed>0 && $('#narration').paused")
    text("Resume")
    p.wait_for_function("media?.currentTime > elapsed + .1")
    assert p.evaluate("Math.abs(media.duration-120)<.1")
    # Speed up time while still decoding the actual recording in Chromium.
    p.evaluate("media.playbackRate = 12")
    for i in range(1,8):
        p.wait_for_function("i=>lastCue===i", arg=i)
        assert p.locator("#cue").inner_text()==p.evaluate("t(shortCues[lastCue])")
    p.wait_for_function("s.page==='finish'")
    assert p.evaluate("media===null && playTimer===null")
    launch("listen&guide=door")
    text("Play")
    p.wait_for_function("media?.currentTime > .4")
    text("Restart")
    p.wait_for_function("media && !media.paused && media.currentTime < .35")
    p.evaluate("window.previousMedia=media")
    text("Library")
    assert p.evaluate("previousMedia.paused && !media && !playTimer")
    p.route("**/open-the-door.m4a", lambda route: route.abort())
    launch("listen&guide=door")
    text("Play")
    p.wait_for_selector("#soundHelp a:visible")
    assert p.evaluate("!playTimer && !media")
    p.unroute("**/open-the-door.m4a")
    text("Retry")
    p.wait_for_function("media?.currentTime > .1")
    print("Door exercise and real recording with pause, restart, cues, errors and retry OK")
    launch("listen")
    p.evaluate("""()=>{
      Object.defineProperty(window,'speechSynthesis',{value:{
        speak(msg){msg.onerror({error:'voice-unavailable'})},
        getVoices:()=>[],cancel(){}
      }})
      Object.defineProperty(window,'SpeechSynthesisUtterance',{value:class {}})
      start('audio',{track:1});toggleAudio()
    }""")
    assert p.evaluate("!playTimer && !$('#soundHelp').hidden && !$('#voice').disabled")
    text("Play the recorded door guide")
    p.wait_for_function("media?.currentTime > .1")
    launch("listen")
    p.evaluate("""()=>{
      Object.defineProperty(window,'speechSynthesis',{value:{
        speak(){},getVoices:()=>[],cancel(){}
      }})
      Object.defineProperty(window,'SpeechSynthesisUtterance',{value:class {}})
      start('audio',{track:2});toggleAudio()
    }""")
    p.wait_for_function("!playTimer && !$('#soundHelp').hidden",timeout=8500)
    p.uncheck("#voice")
    tap(".primary")
    assert p.evaluate("playTimer!==null && !speech")
    print("Unavailable and stalled device speech recovery OK")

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
 Object.defineProperty(window,'speechSynthesis',{value:{speak:u=>{if(u.lang!=='en-GB')throw Error('Wrong voice');spoken.push(u.text);u.onstart();u.onend()},
          getVoices:()=>[{localService:true,lang:'en_GB'}],cancel(){}}})
 Object.defineProperty(window,'SpeechSynthesisUtterance',{value:class{constructor(text){this.text=text}}})
 let tick
 window.setInterval=fn=>{tick=fn;return 1}
 let count=0
  for(let i=1;i<tracks.length;i++){
   spoken=[]
   const [,min,cues]=tracks[i]
   if(cues.some(q=>!t(q)))throw Error('Missing cue')
   start('audio',{track:i});toggleAudio()
   for(let j=1;j<cues.length;j++){elapsed=(j+.1)*min*60/cues.length;tick()}
   if(JSON.stringify(spoken)!==JSON.stringify(cues.map(t)))throw Error('Cue mismatch')
   count+=spoken.length
   elapsed=min*60;tick()
   if(s.page!=='finish'||playTimer)throw Error('Timer did not stop')
  }
 return count
 }"""),
    )
    assert not errors, errors
    print("Audio controls, timer + all simulated speech sequences OK")
    b.close()
server.shutdown()
