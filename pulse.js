/* Anonymous daily totals for the site owner's report: how many browsers visited, opened the study notes, started or
   finished a mock exam, opened a video. No cookies and no identifier: the only thing sent is which kind of thing
   happened, on which track and page (and a finished mock's score). Whether this browser was already counted today is
   remembered here, in localStorage. Browsers that ask not to be tracked (Global Privacy Control, Do Not Track) send
   nothing. The receiver is pulse/ in this repo. */
(function(){
  var URL_ = "https://certprep-pulse.sandhya-gunturi88.workers.dev/e";
  var TRACKS = ["ccao-f", "ccdv-f", "ccdv-p", "ccar-f", "ccar-p"];
  var off = location.hostname !== "certprep.cardzo.co.in" || navigator.globalPrivacyControl === true ||
    navigator.doNotTrack === "1" || navigator.webdriver === true;

  function today(){ return new Date().toISOString().slice(0, 10); }

  /* True the first time `key` happens today in this browser. */
  function firstToday(key){
    try{
      var m = JSON.parse(localStorage.getItem("cp-pulse") || "null");
      if(!m || m.d !== today()) m = { d: today() };
      if(m[key]) return false;
      m[key] = 1;
      localStorage.setItem("cp-pulse", JSON.stringify(m));
    }catch(e){}
    return true;
  }

  function track(){
    var q = new URLSearchParams(location.search), seg = location.pathname.split("/");
    var t = q.get("track") || (q.get("doc") || "").split("/")[0];
    if(TRACKS.indexOf(t) >= 0) return t;
    for(var i = 0; i < seg.length; i++) if(TRACKS.indexOf(seg[i]) >= 0) return seg[i];
    try{ t = JSON.parse(localStorage.getItem("fc-track")); }catch(e){ t = null; }
    return TRACKS.indexOf(t) >= 0 ? t : "";
  }

  function page(){
    var p = location.pathname;
    if(/mock-exam-player\.html$/.test(p)) return "mock";
    var f = p.split("/").pop().replace(/\.html$/, "");
    var map = { "": "home", index: "home", path: "journey", learn: "learn", videos: "videos", flashcards: "flashcards", read: "read", "404": "404" };
    return map[f] || (document.title.indexOf("Not found") >= 0 ? "404" : "other");
  }

  function send(e, extra){
    if(off) return;
    var m = { e: e, t: track(), p: page() };
    if(extra && extra.v !== undefined) m.v = extra.v;
    var body = JSON.stringify(m);
    try{
      if(navigator.sendBeacon && navigator.sendBeacon(URL_, body)) return;
      fetch(URL_, { method: "POST", body: body, keepalive: true, mode: "no-cors" });
    }catch(x){}
  }

  /* Pages call window.cpPulse("mock_start"), ("mock_done", {v: pct}) or ("tick") at those moments. */
  window.cpPulse = send;

  send("view");
  if(firstToday("visit")) send("visit");
  var p = page(), t = track();
  if((p === "learn" || p === "read") && firstToday("learn:" + t)) send("learn");
  if(p === "flashcards" && firstToday("flash:" + t)) send("flash");

  /* A video counts when its play button or a YouTube link is pressed. */
  document.addEventListener("click", function(ev){
    var a = ev.target && ev.target.closest && ev.target.closest('a[href*="youtu"], [data-pulse="video"]');
    if(a) send("video");
  }, true);
})();
