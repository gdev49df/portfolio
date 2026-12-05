/* Посты в комьюнити. Нужен сервер: разверните worker/community.js в Cloudflare
   и впишите адрес воркера в API_URL. Пока он пустой, публиковать нельзя. */
(function () {
  "use strict";
  var API_URL = "https://gdev-community.wsmp.workers.dev";

  var API = (window.GDEV_API || API_URL).replace(/\/$/, "");
  var top = document.getElementById("cm-top"), feed = document.getElementById("cm-feed");
  if (!top || !feed) return;
  var t = window.t || function (x) { return x; };
  var token = null, user = null, mode = "login";
  try { token = localStorage.getItem("gdev-token"); user = JSON.parse(localStorage.getItem("gdev-user")); } catch (e) {}
  if (!token) user = null;

  var ERR = {
    login_format: "Логин: 3–20 символов, латинские буквы, цифры и _",
    password_format: "Пароль: от 8 до 72 символов",
    taken: "Такой логин уже занят",
    wrong: "Неверный логин или пароль",
    slow: "Слишком часто. Попробуйте чуть позже",
    auth: "Войдите ещё раз",
    empty: "Напишите текст поста"
  };

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function button(cls, text, fn) {
    var b = el("button", cls, text);
    b.type = "button";
    if (fn) b.addEventListener("click", fn);
    return b;
  }
  function message(code) { return t(ERR[code] || "Не получилось. Проверьте интернет и попробуйте ещё раз"); }

  function api(path, method, body) {
    var h = {};
    if (body) h["content-type"] = "application/json";
    if (token) h.authorization = "Bearer " + token;
    return fetch(API + path, { method: method || "GET", headers: h, body: body ? JSON.stringify(body) : undefined })
      .then(function (r) {
        return r.json().then(function (d) {
          if (r.ok) return d;
          if (r.status === 401 && d.error === "auth") { forget(); drawTop(); }
          var e = new Error(d.error); e.code = d.error; throw e;
        });
      });
  }
  function remember(d) {
    token = d.token; user = d.user;
    try { localStorage.setItem("gdev-token", token); localStorage.setItem("gdev-user", JSON.stringify(user)); } catch (e) {}
    window.paintAccount();
  }
  function forget() {
    token = null; user = null;
    try { localStorage.removeItem("gdev-token"); localStorage.removeItem("gdev-user"); } catch (e) {}
    window.paintAccount();
  }

  function field(type, name, auto) {
    var i = el("input");
    i.type = type; i.placeholder = t(name); i.setAttribute("aria-label", t(name)); i.autocomplete = auto; i.required = true;
    return i;
  }

  /* ---------- вход и регистрация: строка в ленте и окно ---------- */
  var dlg = null;

  function guestRow() {
    var row = el("div", "cm-guest");
    var ava = el("span", "cm-ava cm-anon");
    ava.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8.5" r="3.5"/><path d="M5 19.5c1.2-3.3 3.8-5 7-5s5.8 1.7 7 5"/></svg>';
    row.append(ava,
      button("cm-fake", t("Что нового?"), function () { openAuth("login"); }),
      button("btn sm", t("Войти"), function () { openAuth("login"); }));
    return row;
  }

  function dialog() {
    if (!dlg) {
      dlg = el("dialog", "cm-dlg");
      dlg.setAttribute("aria-label", t("Аккаунт"));
      var downOutside = false; // закрываем по клику мимо окна, но не при выделении текста
      dlg.addEventListener("pointerdown", function (e) { downOutside = e.target === dlg; });
      dlg.addEventListener("click", function (e) { if (downOutside && e.target === dlg) dlg.close(); });
      document.querySelector(".cm").append(dlg);
    }
    return dlg;
  }
  function fill(d, nodes) {
    var close = button("cm-x", "×", function () { d.close(); });
    close.setAttribute("aria-label", t("Закрыть"));
    var box = el("div", "cm-sheet");
    box.append.apply(box, [close].concat(nodes));
    d.textContent = "";
    d.append(box);
  }
  function openAuth(next) {
    mode = next;
    dialog();
    drawAuth();
    if (!dlg.open) dlg.showModal();
    var first = dlg.querySelector("input");
    if (first) first.focus();
  }

  function drawAuth() {
    var login = field("text", "Логин", "username"), pass = field("password", "Пароль", "current-password");
    login.maxLength = 20; pass.maxLength = 72; login.autocapitalize = "none"; login.spellcheck = false;

    var tabs = el("div", "cm-tabs");
    var hint = el("p", "cm-muted"), err = el("p", "cm-err"), terms = el("p", "cm-muted cm-terms");
    err.setAttribute("role", "alert");
    var go = el("button", "btn cm-go");
    go.type = "submit";

    function set(next) {
      mode = next;
      var reg = mode === "register";
      tabs.dataset.mode = mode;
      tabs.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.m === mode)); });
      go.textContent = t(reg ? "Создать аккаунт" : "Войти");
      pass.autocomplete = reg ? "new-password" : "current-password";
      hint.textContent = reg ? t("Логин: латинские буквы, цифры и _. Пароль: от 8 символов.") : "";
      terms.textContent = reg ? t("Восстановить пароль нельзя, сохраните его. Регистрируясь, вы соглашаетесь с политикой конфиденциальности.") : "";
      err.textContent = "";
    }
    ["login", "register"].forEach(function (m) {
      var b = button("", t(m === "login" ? "Вход" : "Регистрация"), function () { set(m); });
      b.dataset.m = m;
      tabs.append(b);
    });

    var eye = button("cm-eye", t("Показать"), function () {
      var hide = pass.type === "password";
      pass.type = hide ? "text" : "password";
      eye.textContent = t(hide ? "Скрыть" : "Показать");
    });
    var passBox = el("div", "cm-pass");
    passBox.append(pass, eye);

    var f = el("form", "cm-auth");
    f.noValidate = true;
    f.append(tabs, login, passBox, hint, err, go, terms);
    set(mode);
    if (!API) {
      err.textContent = t("Посты ещё не подключены: аккаунты заработают после запуска сервера.");
      go.disabled = login.disabled = pass.disabled = true;
    }
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!API || go.disabled) return;
      go.disabled = true; err.textContent = "";
      api(mode === "register" ? "/register" : "/login", "POST", { login: login.value, password: pass.value })
        .then(function (d) { remember(d); dlg.close(); drawTop(); load(); })
        .catch(function (x) { err.textContent = message(x.code); })
        .then(function () { go.disabled = false; });
    });

    fill(dlg, [el("h2", "", t("Комьюнити") + " gDev"), el("p", "cm-note", t("Чтобы писать посты, войдите по логину и паролю.")), f]);
  }

  /* ---------- новый пост ---------- */
  function avatar(name, cls) {
    var a = el("span", "cm-ava" + (cls ? " " + cls : ""), name.charAt(0));
    a.style.background = window.userColor(name);
    a.setAttribute("aria-hidden", "true");
    return a;
  }

  function composer() {
    var box = el("form", "cm-new");
    var area = el("textarea");
    area.maxLength = 500; area.rows = 1; area.placeholder = t("Что нового?"); area.setAttribute("aria-label", t("Что нового?"));
    var count = el("span", "cm-muted"), err = el("p", "cm-err");
    var go = el("button", "btn sm", t("Опубликовать"));
    go.type = "submit"; go.disabled = true;
    function sync() {
      count.textContent = area.value ? area.value.length + " / 500" : "";
      go.disabled = !area.value.trim();
      area.style.height = "auto";
      if (area.value) area.style.height = area.scrollHeight + "px";
    }
    area.addEventListener("input", sync);
    var foot = el("div", "cm-foot");
    foot.append(count, go);
    var col = el("div");
    col.append(el("b", "", user.login), area, err, foot);
    box.append(avatar(user.login), col);
    box.addEventListener("submit", function (e) {
      e.preventDefault();
      if (go.disabled) return;
      go.disabled = true; err.textContent = "";
      api("/posts", "POST", { text: area.value })
        .then(function (d) {
          area.value = ""; sync();
          var empty = feed.querySelector(".cm-empty");
          if (empty) empty.remove();
          feed.prepend(postNode(d.post));
        })
        .catch(function (x) { err.textContent = message(x.code); go.disabled = false; });
    });
    return box;
  }

  /* ---------- окно аккаунта (значок в шапке) ---------- */
  function openAccount() {
    if (!user) { openAuth("login"); return; }
    var d = dialog();
    var err = el("p", "cm-err");
    var out = button("btn cm-out", t("Выйти"), function () {
      api("/logout", "POST").catch(function () {});
      forget(); d.close(); drawTop(); load();
    });
    var del = button("cm-danger", t("Удалить аккаунт"), function () {
      if (del.dataset.sure !== "1") { del.dataset.sure = "1"; del.textContent = t("Нажмите ещё раз: аккаунт и посты удалятся"); return; }
      api("/me", "DELETE").then(function () { forget(); d.close(); drawTop(); load(); }).catch(function (x) { err.textContent = message(x.code); });
    });
    var menu = el("div", "cm-menu");
    menu.append(out, del, err);
    fill(d, [avatar(user.login, "cm-big"), el("h2", "", "@" + user.login), menu]);
    if (!d.open) d.showModal();
    out.focus();
  }

  function drawTop() {
    top.textContent = "";
    top.append(user ? composer() : guestRow());
  }

  /* ---------- лента ---------- */
  function ago(ms) {
    var s = Math.max(0, (Date.now() - ms) / 1000), lang = (window.I18N && window.I18N.lang) || "ru";
    if (s < 60) return t("только что");
    var u = s < 3600 ? [60, "minute"] : s < 86400 ? [3600, "hour"] : [86400, "day"];
    var n = Math.floor(s / u[0]);
    if (lang === "kk") return n + " " + { minute: "мин", hour: "сағ", day: "күн" }[u[1]] + " бұрын"; // не все браузеры знают kk
    return new Intl.RelativeTimeFormat(lang, { style: "short" }).format(-n, u[1]);
  }
  function needLogin() {
    if (user) return false;
    openAuth("login");
    return true;
  }

  function postNode(p, isReply) {
    var n = el("article", "cm-post");
    var ava = el("span", "cm-ava", p.login.charAt(0));
    ava.style.background = window.userColor(p.login);
    ava.setAttribute("aria-hidden", "true");
    var body = el("div");
    var head = el("div", "cm-head");
    head.append(el("b", "", p.login), el("span", "cm-muted", ago(p.created)));
    var acts = el("div", "cm-acts");
    var like = button("", "", function () {
      if (needLogin()) return;
      api("/posts/" + p.id + "/like", "POST").then(function (d) { p.liked = d.liked; p.likes = d.likes; paint(); }).catch(function () {});
    });
    function paint() { like.textContent = (p.liked ? "♥ " : "♡ ") + p.likes; like.setAttribute("aria-pressed", String(!!p.liked)); like.setAttribute("aria-label", t("Нравится") + ": " + p.likes); }
    paint();
    acts.append(like);
    var thread = null, answers = null;
    if (!isReply) {
      var rep = button("", t("Ответы") + " " + p.replies, function () {
        if (thread) { thread.remove(); thread = null; return; }
        thread = el("div", "cm-replies");
        answers = el("div");
        thread.append(answers);
        var mine = thread;
        api("/posts/" + p.id + "/replies").then(function (d) {
          d.posts.forEach(function (r) { answers.append(postNode(r, true)); });
        }).catch(function (x) { mine.append(el("p", "cm-err", message(x.code))); });
        if (user) {
          var f = el("form", "cm-reply"), input = field("text", "Ваш ответ", "off"), send = el("button", "btn sm", "→");
          input.maxLength = 500; send.type = "submit"; send.setAttribute("aria-label", t("Ответить"));
          f.append(input, send);
          var box = answers;
          f.addEventListener("submit", function (e) {
            e.preventDefault();
            if (!input.value.trim() || send.disabled) return;
            send.disabled = true;
            api("/posts", "POST", { text: input.value, parent: p.id })
              .then(function (d) { box.append(postNode(d.post, true)); input.value = ""; p.replies++; rep.textContent = t("Ответы") + " " + p.replies; })
              .catch(function (x) { input.value = ""; input.placeholder = message(x.code); })
              .then(function () { send.disabled = false; });
          });
          thread.append(f);
        }
        n.append(thread);
      });
      acts.append(rep);
    }
    if (p.canDelete) {
      var del = button("", t("Удалить"), function () {
        if (del.dataset.sure !== "1") { del.dataset.sure = "1"; del.textContent = t("Точно удалить?"); return; }
        api("/posts/" + p.id, "DELETE").then(function () { n.remove(); }).catch(function () {});
      });
      acts.append(del);
    } else {
      var rpt = el("a", "", t("Пожаловаться"));
      rpt.href = "https://t.me/ddwwks?text=" + encodeURIComponent("Жалоба на пост №" + p.id + " (@" + p.login + ") на gDev");
      rpt.target = "_blank"; rpt.rel = "noopener";
      acts.append(rpt);
    }
    body.append(head, el("p", "cm-text", p.text), acts);
    n.append(ava, body);
    return n;
  }

  var seq = 0;
  function load(before) {
    var my = ++seq;
    var note = function (text) { var p = el("p", "cm-note cm-pad cm-empty", t(text)); return p; };
    if (!API) { feed.textContent = ""; feed.append(note("Здесь будут посты участников.")); return; }
    if (!before) { feed.textContent = ""; feed.append(note("Загрузка…")); }
    api("/posts" + (before ? "?before=" + before : "")).then(function (d) {
      if (my !== seq) return;
      if (!before) feed.textContent = "";
      var old = feed.querySelector(".cm-more");
      if (old) old.remove();
      d.posts.forEach(function (p) { feed.append(postNode(p)); });
      if (!before && !d.posts.length) feed.append(note("Пока нет постов. Напишите первым."));
      if (d.more) feed.append(button("cm-more", t("Показать ещё"), function () { load(d.posts[d.posts.length - 1].id); }));
    }).catch(function () {
      if (my !== seq) return;
      feed.textContent = ""; feed.append(note("Не получилось загрузить посты."));
    });
  }

  var acc = document.querySelector(".acc");
  if (acc) acc.addEventListener("click", function (e) { e.preventDefault(); openAccount(); });

  drawTop();
  load();
  if (location.hash === "#account") {
    history.replaceState(null, "", location.pathname + location.search);
    openAccount();
  }
})();
