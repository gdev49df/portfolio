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
  }
  function forget() {
    token = null; user = null;
    try { localStorage.removeItem("gdev-token"); localStorage.removeItem("gdev-user"); } catch (e) {}
  }

  function field(type, name, auto) {
    var i = el("input");
    i.type = type; i.placeholder = t(name); i.setAttribute("aria-label", t(name)); i.autocomplete = auto; i.required = true;
    return i;
  }

  /* ---------- вход и регистрация ---------- */
  function authForm() {
    var reg = mode === "register";
    var f = el("form", "cm-auth");
    f.noValidate = true;
    var login = field("text", "Логин", "username"), pass = field("password", "Пароль", reg ? "new-password" : "current-password");
    login.maxLength = 20; pass.maxLength = 72; login.autocapitalize = "none";
    var err = el("p", "cm-err");
    var go = el("button", "btn sm", t(reg ? "Создать аккаунт" : "Войти"));
    go.type = "submit";
    var row = el("div", "cm-row");
    row.append(go, button("cm-link", t(reg ? "У меня уже есть аккаунт" : "Регистрация"), function () { mode = reg ? "login" : "register"; drawTop(); }));
    f.append(el("p", "cm-note", t("Чтобы писать посты, войдите по логину и паролю.")), login, pass, err, row);
    if (reg) f.append(el("p", "cm-muted", t("Восстановить пароль нельзя, сохраните его. Регистрируясь, вы соглашаетесь с политикой конфиденциальности.")));
    if (!API) {
      f.prepend(el("p", "cm-err", t("Посты ещё не подключены: аккаунты заработают после запуска сервера.")));
      go.disabled = login.disabled = pass.disabled = true;
    }
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!API) return;
      go.disabled = true; err.textContent = "";
      api(reg ? "/register" : "/login", "POST", { login: login.value, password: pass.value })
        .then(function (d) { remember(d); drawTop(); load(); })
        .catch(function (x) { err.textContent = message(x.code); go.disabled = false; });
    });
    return f;
  }

  /* ---------- новый пост ---------- */
  function composer() {
    var box = el("form");
    var area = el("textarea");
    area.maxLength = 500; area.rows = 2; area.placeholder = t("Что нового?"); area.setAttribute("aria-label", t("Что нового?"));
    var count = el("span", "cm-muted", "0 / 500"), err = el("p", "cm-err");
    var go = el("button", "btn sm", t("Опубликовать"));
    go.type = "submit"; go.disabled = true;
    area.addEventListener("input", function () { count.textContent = area.value.length + " / 500"; go.disabled = !area.value.trim(); });
    var who = el("div", "cm-row");
    var del = button("cm-muted", t("Удалить аккаунт"), function () {
      if (del.dataset.sure !== "1") { del.dataset.sure = "1"; del.textContent = t("Нажмите ещё раз: аккаунт и посты удалятся"); return; }
      api("/me", "DELETE").then(function () { forget(); drawTop(); load(); }).catch(function (x) { err.textContent = message(x.code); });
    });
    who.append(el("b", "", "@" + user.login), button("cm-link", t("Выйти"), function () {
      api("/logout", "POST").catch(function () {});
      forget(); drawTop(); load();
    }));
    var row = el("div", "cm-row");
    row.append(count, go);
    var foot = el("div", "cm-row");
    foot.append(del);
    box.append(who, area, row, err, foot);
    box.addEventListener("submit", function (e) {
      e.preventDefault();
      go.disabled = true; err.textContent = "";
      api("/posts", "POST", { text: area.value })
        .then(function (d) {
          area.value = ""; count.textContent = "0 / 500";
          var empty = feed.querySelector(".cm-empty");
          if (empty) empty.remove();
          feed.prepend(postNode(d.post));
        })
        .catch(function (x) { err.textContent = message(x.code); go.disabled = false; });
    });
    return box;
  }

  function drawTop() {
    top.textContent = "";
    top.append(user ? composer() : authForm());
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
  function color(name) {
    var h = 0;
    for (var i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % 360;
    return "hsl(" + h + " 55% 48%)";
  }
  function needLogin() {
    if (user) return false;
    top.scrollIntoView({ block: "center" });
    var i = top.querySelector("input");
    if (i) i.focus({ preventScroll: true });
    return true;
  }

  function postNode(p, isReply) {
    var n = el("article", "cm-post");
    var ava = el("span", "cm-ava", p.login.charAt(0));
    ava.style.background = color(p.login);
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

  drawTop();
  load();
})();
