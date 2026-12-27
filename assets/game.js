/* YellowFlash Data Analyst Games — shared engine.
   ANALYTICS (Sankar): paste your Google Analytics 4 Measurement ID below
   (looks like G-XXXXXXXXXX). While empty, NO tracking script loads. */
var CONFIG = { GA4_MEASUREMENT_ID: "G-QNE2LZ75MJ" };

function normalizeAnswer(s) {
  return String(s == null ? "" : s)
    .trim().toLowerCase()
    .replace(/[“”]/g, '"').replace(/[‘’]/g, "'")
    .replace(/"/g, "'")
    .replace(/\s+/g, " ")
    .replace(/;+\s*$/, "")
    .replace(/\s*([(),=<>+\-*/%{}[\]:])\s*/g, "$1")
    .trim();
}
function isCorrect(input, level) {
  var n = normalizeAnswer(input);
  if (!n) return false;
  var accepted = [level.answer].concat(level.variants || []);
  for (var i = 0; i < accepted.length; i++) {
    var a = normalizeAnswer(accepted[i]);
    if (n === a) return true;
    if (n.replace(/ /g, "") === a.replace(/ /g, "")) return true;
  }
  return false;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = { normalizeAnswer: normalizeAnswer, isCorrect: isCorrect, CONFIG: CONFIG };
}

function track(eventName, params) {
  try {
    fetch("/api/event", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event: eventName, params: params || {} }), keepalive: true }).catch(function () {});
  } catch (e) {}
  if (!CONFIG.GA4_MEASUREMENT_ID) return;
  if (typeof window.gtag === "function") window.gtag("event", eventName, params || {});
}
(function loadAnalytics() {
  if (typeof document === "undefined") return;
  var id = CONFIG.GA4_MEASUREMENT_ID;
  if (!id) return;
  var s = document.createElement("script"); s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date()); window.gtag("config", id);
})();

if (typeof document !== "undefined" && typeof window !== "undefined" && window.GAME_DATA) {
  (function () {
    var G = window.GAME_DATA;
    var lang = localStorage.getItem("yf_lang") || "ta";
    var profile = null; try { profile = JSON.parse(localStorage.getItem("yf_profile") || "null"); } catch (e) {}
    var key = "yf_progress_" + G.id;
    var prog = { level: 1, done: {}, xp: 0, stars: 0, history: { sessions: 0, starts: 0, completed: 0, last: null } };
    try { var saved = JSON.parse(localStorage.getItem(key) || "null"); if (saved) prog = saved; } catch (e) {}
    var attempts = 0, answerShown = false, selectedAge = "", selectedRole = "";

    function save() { localStorage.setItem(key, JSON.stringify(prog)); }
    function t(obj) { return (obj && (obj[lang] || obj.en || obj.ta)) || ""; }
    function el(id) { return document.getElementById(id); }
    function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

    var UI = {
      ta: { start: "Game Start பண்ணு ▶", skip: "Skip — நேரா விளையாடு", age: "உங்க age group என்ன?", role: "நீங்க யாரு?", nick: "Nickname (optional)",
        check: "Check பண்ணு ✓", hint: "Hint 💡", show: "பதில் காட்டு 👀", next: "அடுத்த Level ▶", type: "உங்க answer-ஐ type பண்ணுங்க:",
        wrong: "தப்பு! பரவாயில்ல, மறுபடி try பண்ணுங்க. ", wrong3: "3 வாட்டி தப்பாயிடுச்சு. இப்போ பக்கத்துல இருக்க 'பதில் காட்டு' button-ஐ click பண்ணி பதில் பாத்து, அதை type பண்ணுங்க.",
        correct: "Correct! Super! 🎉", answerIs: "பதில் இது தான் — இதை type பண்ணி Check பண்ணுங்க:", level: "Level", xp: "XP", stars: "Stars",
        history: "My History", sessions: "Sessions", starts: "Game starts", completed: "Levels முடிச்சது", last: "கடைசியா விளையாடினது",
        congrats: "Congratulations! 🏆", master: "நீங்க இந்த game-ஓட 20 levels-ம் master பண்ணிட்டீங்க!", again: "மறுபடி விளையாடு", home: "← Home",
        empty: "முதல்ல answer type பண்ணுங்க.", attempts: "தப்பு attempts" },
      en: { start: "Start Game ▶", skip: "Skip — play now", age: "What is your age group?", role: "Who are you?", nick: "Nickname (optional)",
        check: "Check ✓", hint: "Hint 💡", show: "Show Answer 👀", next: "Next Level ▶", type: "Type your answer:",
        wrong: "Wrong! No problem, try again. ", wrong3: "3 wrong attempts. Now click 'Show Answer' beside Check, see the answer, and type it.",
        correct: "Correct! Super! 🎉", answerIs: "Here is the answer — type it and press Check:", level: "Level", xp: "XP", stars: "Stars",
        history: "My History", sessions: "Sessions", starts: "Game starts", completed: "Levels completed", last: "Last played",
        congrats: "Congratulations! 🏆", master: "You mastered all 20 levels of this game!", again: "Play again", home: "← Home",
        empty: "Type an answer first.", attempts: "Wrong attempts" }
    };
    function u(k) { return UI[lang][k]; }

    function render() {
      var doneCount = Object.keys(prog.done).length;
      el("game-title").textContent = t(G.title);
      el("game-sub").textContent = t(G.subtitle);
      el("home-link").textContent = u("home");
      el("lang-btn").textContent = lang === "ta" ? "English" : "தமிழ்";
      el("stat-level").textContent = u("level") + " " + Math.min(prog.level, 20) + " / 20";
      el("stat-xp").textContent = u("xp") + ": " + prog.xp;
      el("stat-stars").textContent = "⭐ " + prog.stars;
      el("progress-bar").style.width = (doneCount / 20 * 100) + "%";
      el("skillmap").innerHTML = G.levels.map(function (lv, i) {
        var n = i + 1, cls = prog.done[n] ? "done" : (n === prog.level ? "current" : (n < prog.level ? "" : "locked"));
        return '<button class="chip ' + cls + '" data-level="' + n + '">' + (prog.done[n] ? "✓ " : "") + n + ". " + esc(lv.concept) + "</button>";
      }).join("");
      Array.prototype.forEach.call(el("skillmap").querySelectorAll(".chip"), function (b) {
        b.onclick = function () { var n = +b.getAttribute("data-level"); if (n <= prog.level) { prog.level = n; attempts = 0; answerShown = false; save(); render(); } };
      });
      el("history-box").innerHTML = "<h3>" + u("history") + "</h3><p>" + u("sessions") + ": " + prog.history.sessions +
        " • " + u("starts") + ": " + prog.history.starts + " • " + u("completed") + ": " + doneCount + "/20" +
        (prog.history.last ? " • " + u("last") + ": " + new Date(prog.history.last).toLocaleString() : "") + "</p>";

      if (!profile) { renderOnboarding(); return; }
      el("onboarding").classList.add("hidden");
      if (doneCount >= 20) { renderCongrats(); return; }
      el("congrats").classList.add("hidden");
      el("level-box").classList.remove("hidden");
      var lv = G.levels[prog.level - 1];
      el("level-title").textContent = u("level") + " " + prog.level + " — " + lv.concept;
      el("story").textContent = t(lv.story);
      el("task").textContent = t(lv.task);
      el("data").textContent = lv.data || "";
      el("type-label").textContent = u("type");
      el("check-btn").textContent = u("check");
      el("hint-btn").textContent = u("hint");
      el("show-btn").textContent = u("show");
      el("show-btn").classList.toggle("hidden", attempts < 3);
      el("attempts").textContent = attempts ? (u("attempts") + ": " + attempts + " / 3") : "";
    }

    function renderOnboarding() {
      el("level-box").classList.add("hidden"); el("congrats").classList.add("hidden");
      var box = el("onboarding"); box.classList.remove("hidden");
      var ages = ["Under 18", "18-24", "25-34", "35+"];
      var roles = [["student", "Student"], ["working", "Working"], ["jobseeker", "Job seeker"], ["other", "Other"]];
      box.innerHTML = "<h2>" + esc(t(G.title)) + "</h2><p class='story'>" + esc(t(G.intro)) + "</p>" +
        "<label>" + u("age") + "</label><div class='choice-grid'>" +
        ages.map(function (a) { return '<button class="choice age-choice' + (selectedAge === a ? " selected" : "") + '" data-v="' + a + '">' + a + "</button>"; }).join("") + "</div>" +
        "<label>" + u("role") + "</label><div class='choice-grid'>" +
        roles.map(function (r) { return '<button class="choice role-choice' + (selectedRole === r[0] ? " selected" : "") + '" data-v="' + r[0] + '">' + r[1] + "</button>"; }).join("") + "</div>" +
        "<label>" + u("nick") + "</label><input type='text' id='nick' maxlength='30'>" +
        "<div class='actions'><button class='btn' id='start-btn'>" + u("start") + "</button>" +
        "<button class='btn secondary' id='skip-btn'>" + u("skip") + "</button></div>";
      Array.prototype.forEach.call(box.querySelectorAll(".age-choice"), function (b) { b.onclick = function () { selectedAge = b.getAttribute("data-v"); renderOnboarding(); }; });
      Array.prototype.forEach.call(box.querySelectorAll(".role-choice"), function (b) { b.onclick = function () { selectedRole = b.getAttribute("data-v"); renderOnboarding(); }; });
      el("start-btn").onclick = function () {
        profile = { age_group: selectedAge || "unknown", role: selectedRole || "other", nick: (el("nick").value || "").trim() };
        localStorage.setItem("yf_profile", JSON.stringify(profile));
        track("onboarding_complete", { age_group: profile.age_group, role: profile.role });
        startGame();
      };
      el("skip-btn").onclick = function () {
        profile = { age_group: "unknown", role: "other", nick: "" };
        localStorage.setItem("yf_profile", JSON.stringify(profile));
        startGame();
      };
    }
    function startGame() {
      prog.history.starts++; prog.history.last = new Date().toISOString(); save();
      track("game_start", { game: G.id }); render();
    }
    function renderCongrats() {
      el("level-box").classList.add("hidden"); el("onboarding").classList.add("hidden");
      var box = el("congrats"); box.classList.remove("hidden");
      box.innerHTML = "<div class='center'><div class='big'>🏆</div><h2>" + u("congrats") + "</h2><p class='story'>" +
        esc(t(G.ending)) + "</p><p>" + u("master") + "</p><p>⭐ " + prog.stars + " • " + u("xp") + ": " + prog.xp + "</p>" +
        "<div class='actions' style='justify-content:center'><button class='btn' id='again-btn'>" + u("again") + "</button>" +
        "<a class='btn secondary' href='index.html'>" + u("home") + "</a></div></div>";
      el("again-btn").onclick = function () {
        prog = { level: 1, done: {}, xp: 0, stars: 0, history: prog.history }; attempts = 0; answerShown = false; save(); render();
      };
    }
    function feedback(kind, msg) { var f = el("feedback"); f.className = "feedback " + kind; f.textContent = msg; }

    el("lang-btn").onclick = function () { lang = lang === "ta" ? "en" : "ta"; localStorage.setItem("yf_lang", lang); render(); };
    el("hint-btn").onclick = function () { feedback("info", "💡 " + t(G.levels[prog.level - 1].hint)); };
    el("show-btn").onclick = function () {
      if (attempts < 3) return;
      answerShown = true;
      var box = el("answer-box"); box.style.display = "block";
      box.innerHTML = esc(u("answerIs")) + "<br><code>" + esc(G.levels[prog.level - 1].answer) + "</code>";
    };
    el("check-btn").onclick = function () {
      var lv = G.levels[prog.level - 1];
      var input = el("answer-input").value;
      if (!input.trim()) { feedback("info", u("empty")); return; }
      if (isCorrect(input, lv)) {
        var earned = answerShown ? 1 : (attempts === 0 ? 3 : (attempts <= 2 ? 2 : 1));
        if (!prog.done[prog.level]) {
          prog.done[prog.level] = earned; prog.stars += earned; prog.xp += earned * 10;
          prog.history.completed = Object.keys(prog.done).length;
          track("mission_complete", { game: G.id, level: prog.level });
          if (Object.keys(prog.done).length >= 20) track("game_complete", { game: G.id });
        }
        feedback("good", u("correct") + " ⭐".repeat(earned));
        el("next-btn").classList.remove("hidden"); el("next-btn").textContent = u("next");
        save(); renderStatsOnly();
      } else {
        attempts++;
        feedback("bad", attempts >= 3 ? u("wrong3") : u("wrong") + t(lv.hint));
        el("show-btn").classList.toggle("hidden", attempts < 3);
        el("attempts").textContent = u("attempts") + ": " + attempts + " / 3";
      }
    };
    function renderStatsOnly() {
      var doneCount = Object.keys(prog.done).length;
      el("stat-xp").textContent = u("xp") + ": " + prog.xp;
      el("stat-stars").textContent = "⭐ " + prog.stars;
      el("progress-bar").style.width = (doneCount / 20 * 100) + "%";
    }
    el("next-btn").onclick = function () {
      if (prog.level < 20) prog.level++;
      attempts = 0; answerShown = false;
      el("answer-input").value = ""; el("answer-box").style.display = "none";
      el("feedback").className = "feedback"; el("next-btn").classList.add("hidden");
      prog.history.last = new Date().toISOString(); save(); render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    el("answer-input").addEventListener("keydown", function (e) {
      if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); el("check-btn").click(); }
    });

    prog.history.sessions++; prog.history.last = new Date().toISOString(); save();
    track("page_view", { game: G.id });
    render();
  })();
}
