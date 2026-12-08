/* FoxFlow demo booking widget — one shared script for all demo sites.
   Each page defines window.CFG = { services:[{n,d,p}], hours:[...], cta, doneText, mode } before loading this. */
(function () {
  var CFG = window.CFG, box = document.getElementById("book");
  if (!CFG || !box) return;
  var DN = ["Ne", "Po", "Ut", "St", "Št", "Pi", "So"];
  var st = { step: 0, svc: null, day: null, time: null, name: "", phone: "" };
  var days = [], now = new Date();
  for (var i = 1; days.length < 7; i++) { var x = new Date(now); x.setDate(now.getDate() + i); if (x.getDay() !== 0) days.push(x); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function taken(di, t) { return ((di * 7 + parseInt(t, 10) * 3 + t.length) % 4) === 0; }
  function dayLabel(d) { return DN[d.getDay()] + " " + d.getDate() + "." + (d.getMonth() + 1) + "."; }
  function render() {
    var labels = ["Služba", CFG.mode === "order" ? "Vyzdvihnutie" : "Termín", "Kontakt"], h = '<div class="bk-steps">';
    labels.forEach(function (s, i) { h += '<span class="' + (i === st.step ? "on" : i < st.step ? "done" : "") + '">' + (i + 1) + ". " + s + "</span>"; });
    h += "</div>";
    if (st.step === 0) {
      h += '<div class="bk-list">';
      CFG.services.forEach(function (s, i) { h += '<button type="button" class="bk-svc' + (st.svc === i ? " sel" : "") + '" data-svc="' + i + '"><span><b>' + esc(s.n) + "</b><small>" + esc(s.d) + "</small></span><em>" + esc(s.p) + "</em></button>"; });
      h += "</div>";
    }
    if (st.step === 1) {
      h += '<div class="bk-days">';
      days.forEach(function (d, i) { h += '<button type="button" class="bk-day' + (st.day === i ? " sel" : "") + '" data-day="' + i + '"><small>' + DN[d.getDay()] + "</small><b>" + d.getDate() + "." + (d.getMonth() + 1) + ".</b></button>"; });
      h += "</div>";
      if (st.day !== null) {
        h += '<div class="bk-times">';
        CFG.hours.forEach(function (t) { var x = taken(st.day, t); h += '<button type="button" class="bk-time' + (st.time === t ? " sel" : "") + '" data-time="' + t + '"' + (x ? " disabled" : "") + ">" + t + "</button>"; });
        h += "</div>";
      } else h += '<p class="bk-hint">Vyberte deň</p>';
    }
    if (st.step === 2) {
      h += '<div class="bk-form"><label>Meno<input id="bkName" value="' + esc(st.name) + '" autocomplete="name"></label>' +
        '<label>Telefón<input id="bkPhone" value="' + esc(st.phone) + '" inputmode="tel" autocomplete="tel" placeholder="+421"></label>' +
        '<div class="bk-sum">' + esc(CFG.services[st.svc].n) + " · " + dayLabel(days[st.day]) + " · " + st.time + "</div></div>";
    }
    if (st.step === 3) {
      h += '<div class="bk-done"><div class="bk-check">✓</div><h3>Hotovo' + (st.name ? ", " + esc(st.name) : "") + "!</h3><p>" + esc(CFG.doneText) + "</p>" +
        '<p class="bk-demo">Toto je ukážka – rezervácia sa nikam neodoslala.</p><button type="button" class="bk-btn" data-reset="1">Skúsiť znova</button></div>';
    } else {
      var can = st.step === 0 ? st.svc !== null : st.step === 1 ? st.time !== null : true;
      h += '<div class="bk-nav">' + (st.step > 0 ? '<button type="button" class="bk-back" data-back="1">← Späť</button>' : "<span></span>") +
        '<button type="button" class="bk-btn" data-next="1"' + (can ? "" : " disabled") + ">" + (st.step === 2 ? esc(CFG.cta) : "Pokračovať →") + "</button></div>";
    }
    box.innerHTML = h;
  }
  box.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b || b.disabled) return;
    var d = b.dataset;
    if (d.svc != null) st.svc = +d.svc;
    else if (d.day != null) { st.day = +d.day; st.time = null; }
    else if (d.time != null) st.time = d.time;
    else if (d.next) { if (st.step === 2) { st.name = document.getElementById("bkName").value.trim(); st.phone = document.getElementById("bkPhone").value.trim(); } st.step++; }
    else if (d.back) st.step--;
    else if (d.reset) { st.step = 0; st.svc = null; st.day = null; st.time = null; }
    render();
  });
  render();
})();
