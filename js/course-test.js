(function () {
  "use strict";
  var root = document.getElementById("ct");
  if (!root) return;
  var current = 0, missed = [], opts = [], locked = false;
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function start() { current = 0; missed = []; question(); }

  function question() {
    var q = QUESTIONS[current]; locked = false;
    opts = shuffle(q.options.map(function (t, i) { return { t: t, ok: i === 0 }; }));
    root.innerHTML =
      '<div class="ct-bar"><i style="width:' + (current / QUESTIONS.length * 100) + '%"></i></div>' +
      '<p class="ct-count">Вопрос ' + (current + 1) + ' из ' + QUESTIONS.length + "</p>" +
      '<h2 class="ct-q">' + esc(q.text) + "</h2>" +
      '<div class="ct-opts">' + opts.map(function (o, i) { return '<button class="ct-opt" data-i="' + i + '"><b>' + (i + 1) + "</b><span>" + esc(o.t) + "</span></button>"; }).join("") + "</div>" +
      '<button class="ct-skip" data-i="-1">Не знаю</button>';
    root.className = "ct ct-in";
  }

  function answer(i) {
    if (locked) return; locked = true;
    if (i < 0 || !opts[i].ok) missed.push(current);
    current++;
    if (current < QUESTIONS.length) question(); else finish();
  }

  function finish() {
    var from = missed.length ? QUESTIONS[missed[0]].lesson : 1;
    var fast = !missed.length;
    root.innerHTML =
      '<div class="ct-bar"><i style="width:100%"></i></div>' +
      '<p class="ct-count">Результат: ' + (QUESTIONS.length - missed.length) + " из " + QUESTIONS.length + "</p>" +
      '<div class="ct-num">' + from + "</div>" +
      '<h2 class="ct-q">Начинай с урока ' + from + (fast ? " в быстром темпе" : "") + "</h2>" +
      '<p class="ct-lead">' + esc(LESSONS[from]) + (fast ? ". Ты отвечаешь уверенно, поэтому можно пройти первые уроки быстро." : ". Предыдущие темы можно пройти бегло: они тебе уже знакомы.") + "</p>" +
      (missed.length ? '<p class="ct-lead">Стоит повторить:</p><ul class="ct-list">' + missed.map(function (m) { return "<li>" + esc(QUESTIONS[m].topic) + "</li>"; }).join("") + "</ul>" : "") +
      '<button class="btn ghost" id="ctAgain">Пройти заново</button>';
    root.className = "ct ct-in";
    document.getElementById("ctAgain").addEventListener("click", intro);
  }

  function intro() {
    root.innerHTML = '<p class="ct-lead">10 коротких вопросов по темам курса. Выбери один из трёх ответов; если не знаешь, нажми «Не знаю». В конце увидишь, с какого урока начинать.</p><button class="btn light" id="ctStart">Начать тест</button>';
    root.className = "ct ct-in";
    document.getElementById("ctStart").addEventListener("click", start);
  }

  root.addEventListener("click", function (e) {
    var b = e.target.closest("[data-i]"); if (b) answer(parseInt(b.getAttribute("data-i"), 10));
  });
  document.addEventListener("keydown", function (e) {
    if (!root.querySelector(".ct-opts")) return;
    if (e.key >= "1" && e.key <= "3") answer(parseInt(e.key, 10) - 1);
    else if (e.key === "0") answer(-1);
  });
  intro();
})();
