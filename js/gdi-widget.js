// мини-окно чата с gDi: справа внизу на компьютере, на телефоне — на весь экран
(function () {
  "use strict";
  if (document.getElementById("chat-log")) return; // на странице самого чата окно не нужно
  var me = document.currentScript, base = me && me.src ? me.src.replace(/js\/gdi-widget\.js.*$/, "") : "/";
  var t = window.t || function (x) { return x; };

  var css = document.createElement("link");
  css.rel = "stylesheet"; css.href = base + "css/gdi.css";
  document.head.appendChild(css);

  var BOT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-3.6A8 8 0 1 1 20 12Z"/></svg>';
  var X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';

  var btn = document.createElement("button");
  btn.type = "button"; btn.className = "gdi-btn"; btn.setAttribute("aria-label", t("Чат с gDi")); btn.setAttribute("aria-expanded", "false");
  btn.innerHTML = BOT + "<span>" + t("Пообщайтесь с gDi") + "</span>";

  var win = document.createElement("div");
  win.className = "gdi-win"; win.setAttribute("role", "dialog"); win.setAttribute("aria-label", t("Чат с gDi")); win.hidden = true;
  win.innerHTML =
    '<div class="gdi-head"><div><b>gDi</b><p id="chat-mode"></p></div><button type="button" class="gdi-x" aria-label="' + t("Закрыть") + '">' + X + "</button></div>" +
    '<div class="box chat"><div class="chat-log" id="chat-log" role="log" aria-live="polite" data-native-scroll></div>' +
    '<div class="chat-hints" id="chat-hints"></div>' +
    '<form class="chat-form" id="chat-form"><input id="chat-input" type="text" maxlength="600" autocomplete="off" placeholder="' + t("Задайте вопрос") + '" aria-label="' + t("Сообщение") + '"><button class="btn sm" type="submit">' + t("Отправить") + "</button></form></div>";
  document.body.appendChild(win);

  var loaded = false;
  var mq = window.matchMedia("(max-width: 700px)"), vv = window.visualViewport;
  /* на телефоне окно занимает видимую область: поле ввода не прячется за клавиатурой */
  function fit() {
    if (win.hidden || !mq.matches || !vv) { win.style.height = ""; win.style.top = ""; return; }
    win.style.height = vv.height + "px"; win.style.top = vv.offsetTop + "px";
  }
  if (vv) { vv.addEventListener("resize", fit); vv.addEventListener("scroll", fit); }
  function open(on) {
    win.hidden = !on;
    document.documentElement.classList.toggle("gdi-lock", on && mq.matches);
    fit();
    btn.classList.toggle("off", on);
    btn.setAttribute("aria-expanded", on ? "true" : "false");
    if (on) {
      requestAnimationFrame(function () { win.classList.add("on"); });
      if (!loaded) {
        loaded = true;
        var s = document.createElement("script");
        s.src = base + "js/chat.js";
        document.body.appendChild(s);
      }
      setTimeout(function () { var i = document.getElementById("chat-input"); if (i) i.focus({ preventScroll: true }); }, 250);
    } else {
      win.classList.remove("on");
    }
  }
  btn.addEventListener("click", function () { open(true); });
  /* вход в чат: ссылка «AI-агент» в подвале */
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-gdi-open]");
    if (!a) return;
    e.preventDefault(); e.stopImmediatePropagation(); open(true);
  }, true);
  win.querySelector(".gdi-x").addEventListener("click", function () { open(false); btn.focus(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !win.hidden) open(false); });
})();
