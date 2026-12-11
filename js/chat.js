/* Чат gDi.
   Пока AI_URL пустой, отвечает по готовой базе (без сервера). Чтобы подключить нейросеть,
   разверните worker/gdev-api.js в Cloudflare и впишите в API адрес воркера (без / на конце). */
(function () {
  "use strict";
  var API = "https://portfolio.wsmp.workers.dev";
  var AI_URL = API ? API + "/chat" : "";

  var log = document.getElementById("chat-log");
  var form = document.getElementById("chat-form");
  var input = document.getElementById("chat-input");
  if (!log || !form) return;
  var t = window.t || function (x) { return x; };
  var I = window.I18N;
  var history = [], busy = false;

  function services() {
    return window.SERVICES.map(function (s) { return "• " + t(s.title) + ": " + I.priceFrom(s.price) + ", " + I.daysFrom(s.days); }).join("\n");
  }
  function projects() { return window.PROJECTS.map(function (p) { return "• " + t(p.title) + " — " + t(p.type); }).join("\n"); }

  // порядок важен: первое совпавшее правило отвечает
  var RULES = [
    { re: /pwa|приложени|қосымша|\bapp/i, text: function () { return t("PWA — это сайт, который ставится на экран телефона и работает как приложение. Цена от $300, срок от 7 дней."); }, link: ["/quiz", "Обсудить проект"] },
    { re: /цен|стои|сколько|прайс|баға|қанша|тұрады|price|cost|how much/i, text: function () { return t("Ориентиры по цене и сроку:") + "\n" + services() + "\n" + t("Точную сумму назову после обсуждения."); }, link: ["/#estimate-sec", "Посчитать"] },
    { re: /срок|долго|быстро|мерзім|уақыт|how long|deadline|time/i, text: function () { return t("Ориентиры по цене и сроку:") + "\n" + services(); }, link: ["/quiz", "Обсудить проект"] },
    { re: /проект|портфолио|работы|кейс|жоба|жұмыс|portfolio|project|work/i, text: function () { return t("Что есть в портфолио:") + "\n" + projects(); }, link: ["/portfolio", "Все работы"] },
    { re: /связ|контакт|телеграм|ватсап|написать|номер|почт|байланыс|contact|telegram|whatsapp|email/i, text: function () { return "Telegram: @ddwwks\nWhatsApp: +7 775 121 32 71\nEmail: work@gdev.uk"; }, link: ["/contacts", "Контакты"] },
    { re: /технолог|на чём|на чем|конструктор|html|stack|tech/i, text: function () { return t("Делаю на чистом HTML, CSS и JavaScript, без конструкторов. Размещаю на GitHub Pages или Cloudflare."); } },
    { re: /кто|gdev|ғалым|галым|кім|who/i, text: function () { return t("Ғалым — дизайнер и разработчик из Астаны. Один исполнитель на весь проект."); }, link: ["/about", "Обо мне"] },
    { re: /привет|здравств|салам|сәлем|hello|^hi\b|hey/i, text: function () { return t("Здравствуйте! Спросите про услуги, цены, сроки или проекты."); } }
  ];
  function local(q) {
    var r = RULES.filter(function (x) { return x.re.test(q); })[0];
    if (r) return { text: r.text(), link: r.link };
    return { text: t("На это у меня нет готового ответа. Напишите Ғалыму в Telegram, он ответит."), link: ["https://t.me/ddwwks", "Написать в Telegram"] };
  }

  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function down() { log.scrollTop = log.scrollHeight; }

  function addLink(m, link) {
    var a = document.createElement("a");
    a.href = link[0]; a.textContent = t(link[1]) + " →";
    if (/^https:/.test(link[0])) { a.target = "_blank"; a.rel = "noopener"; }
    m.appendChild(a);
  }

  // ответ печатается по словам, целиком не дольше пары секунд
  function type(m, text, done) {
    var parts = text.split(/(\s+)/), i = 0, step = Math.max(1, Math.ceil(parts.length / 70));
    var body = document.createTextNode("");
    m.appendChild(body);
    m.classList.add("typing");
    (function next() {
      var stick = log.scrollHeight - log.scrollTop - log.clientHeight < 60;
      body.data += parts.slice(i, i += step).join("");
      if (stick) down();
      if (i < parts.length) { setTimeout(next, 28); return; }
      m.classList.remove("typing");
      done();
      if (stick) down();
    })();
  }

  function add(text, who, link, done) {
    var m = document.createElement("div");
    m.className = "msg " + (who || "");
    log.appendChild(m);
    function end() { if (link) addLink(m, link); if (done) done(); }
    if (who === "wait") {
      m.setAttribute("aria-label", t("gDi печатает"));
      m.innerHTML = "<i></i><i></i><i></i>";
    } else if (who === "me" || calm) { m.textContent = text; end(); }
    else type(m, text, end);
    down();
    return m;
  }

  function reply(res, wait) {
    wait.remove();
    add(res.text, "", res.link, function () { busy = false; form.classList.remove("busy"); });
    history.push({ role: "assistant", content: res.text });
  }

  function send(q) {
    q = q.trim();
    if (!q || busy) return;
    busy = true;
    form.classList.add("busy");
    add(q, "me");
    history.push({ role: "user", content: q });
    var wait = add("", "wait");
    if (!AI_URL) { setTimeout(function () { reply(local(q), wait); }, calm ? 200 : 800); return; }
    var stop = new AbortController(), timer = setTimeout(function () { stop.abort(); }, 25000);
    fetch(AI_URL, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ lang: I.lang, messages: history.slice(-8) }), signal: stop.signal })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) { if (!d.reply) throw new Error("empty"); reply({ text: d.reply }, wait); })
      .catch(function () { var r = local(q); r.text = t("Нейросеть сейчас недоступна, отвечаю по готовой базе.") + "\n\n" + r.text; reply(r, wait); })
      .then(function () { clearTimeout(timer); });
  }

  document.getElementById("chat-mode").textContent = t(AI_URL ? "Нейросеть может ошибаться, цену и срок уточняйте у Ғалыма." : "Отвечает по готовой базе о gDev: услуги, цены, сроки, проекты.");
  var hints = document.getElementById("chat-hints");
  ["Сколько стоит сайт?", "Какие у вас проекты?", "Что такое PWA?", "Как связаться?"].forEach(function (h) {
    var b = document.createElement("button");
    b.type = "button"; b.textContent = t(h);
    b.style.setProperty("--i", hints.children.length);
    b.addEventListener("click", function () { send(b.textContent); });
    hints.appendChild(b);
  });
  form.addEventListener("submit", function (e) { e.preventDefault(); if (busy) return; send(input.value); input.value = ""; });
  add(t("Здравствуйте! Я gDi. Спросите про услуги, цены, сроки или проекты."));
})();
