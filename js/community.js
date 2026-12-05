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
  var uploads = false;
  var params = new URLSearchParams(location.search);
  var view = { saved: false, post: Number(params.get("post")) || 0, user: /^[a-z0-9_]{3,20}$/.test(params.get("user") || "") ? params.get("user") : "", replies: false };
  try { token = localStorage.getItem("gdev-token"); user = JSON.parse(localStorage.getItem("gdev-user")); } catch (e) {}
  if (!token) user = null;

  var ERR = {
    login_format: "Логин: 3–20 символов, латинские буквы, цифры и _",
    password_format: "Пароль: от 8 до 72 символов",
    taken: "Такой логин уже занят",
    wrong: "Неверный логин или пароль",
    slow: "Слишком часто. Попробуйте чуть позже",
    auth: "Войдите ещё раз",
    empty: "Напишите текст поста",
    big: "Файл слишком большой: фото до 8 МБ, видео до 20 МБ, всего до 25 МБ",
    type: "Можно загружать только фото и видео",
    too_many: "Не больше 4 файлов",
    no_media: "Фото и видео ещё не подключены на сервере",
    full: "Место для файлов закончилось",
    link: "Проверьте ссылку"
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
    var h = {}, form = typeof FormData !== "undefined" && body instanceof FormData;
    if (body && !form) h["content-type"] = "application/json";
    if (token) h.authorization = "Bearer " + token;
    return fetch(API + path, { method: method || "GET", headers: h, body: !body ? undefined : form ? body : JSON.stringify(body) })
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
      button("cm-pub", t("Войти"), function () { openAuth("login"); }));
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
        .then(function (d) { remember(d); dlg.close(); drawTop(); load(); syncMe(); })
        .catch(function (x) { err.textContent = message(x.code); })
        .then(function () { go.disabled = false; });
    });

    fill(dlg, [el("h2", "", t("Комьюнити") + " gDev"), el("p", "cm-note", t("Чтобы писать посты, войдите по логину и паролю.")), f]);
  }

  /* ---------- новый пост ---------- */
  function avatarUrl(login, av) { return av ? API + "/avatar/" + login + "?v=" + av : ""; }
  function avatar(name, cls, src) {
    if (src === undefined) src = user && user.login === name ? user.avatar : "";
    var a = el("span", "cm-ava" + (cls ? " " + cls : ""), name.charAt(0));
    a.style.background = window.userColor(name);
    a.setAttribute("aria-hidden", "true");
    if (src) {
      var img = el("img");
      img.alt = ""; img.src = src;
      img.onerror = function () { img.remove(); };
      a.append(img);
    }
    return a;
  }
  // запоминаем свой ник и фото, чтобы показать их в шапке
  function keepMe(u) {
    if (!user) return;
    user = { login: u.login, avatar: avatarUrl(u.login, u.av) };
    try { localStorage.setItem("gdev-user", JSON.stringify(user)); } catch (e) {}
    window.paintAccount();
  }

  function composer() {
    var row = el("div", "cm-new");
    var col = el("div");
    var draft = readDraft();
    var fake = button("cm-fake" + (draft ? " has" : ""), draft || t("Что нового?"), openCompose);
    col.append(el("b", "", user.login), fake);
    row.append(avatar(user.login), col, button("cm-pub", t("Опубликовать"), openCompose));
    return row;
  }

  /* ---------- черновик ---------- */
  function draftKey() { return "gdev-draft-" + (user ? user.login : ""); }
  function readDraft() { try { return localStorage.getItem(draftKey()) || ""; } catch (e) { return ""; } }
  function writeDraft(text) {
    try { if (text) localStorage.setItem(draftKey(), text); else localStorage.removeItem(draftKey()); } catch (e) {}
  }

  /* ---------- фото и видео перед отправкой ---------- */
  var MB = 1024 * 1024;
  function fail(code) { var e = new Error(code); e.code = code; return e; }
  // фото уменьшаем до 1600 px; заодно из них пропадают геометки
  function prepare(file) {
    if (/^video\/(mp4|webm|quicktime)$/.test(file.type)) return file.size > 20 * MB ? Promise.reject(fail("big")) : Promise.resolve(file);
    if (file.type === "image/gif") return file.size > 8 * MB ? Promise.reject(fail("big")) : Promise.resolve(file);
    if (file.type.indexOf("image/") !== 0) return Promise.reject(fail("type"));
    return createImageBitmap(file, { imageOrientation: "from-image" }).then(function (img) {
      var k = Math.min(1, 1600 / Math.max(img.width, img.height));
      var c = document.createElement("canvas");
      c.width = Math.max(1, Math.round(img.width * k)); c.height = Math.max(1, Math.round(img.height * k));
      var g = c.getContext("2d");
      g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height);
      g.drawImage(img, 0, 0, c.width, c.height);
      return new Promise(function (ok, no) {
        c.toBlob(function (b) { if (b) ok(new File([b], "photo.jpg", { type: "image/jpeg" })); else no(fail("type")); }, "image/jpeg", .85);
      });
    }, function () { throw fail("type"); });
  }

  /* ---------- окна «Новая публикация» и «Сохранить черновик?» ---------- */
  function modal(cls, label) {
    var d = el("dialog", "cm-dlg " + cls);
    d.setAttribute("aria-label", label);
    document.querySelector(".cm").append(d);
    return d;
  }
  function backdrop(d, fn) {
    var down = false;
    d.addEventListener("pointerdown", function (e) { down = e.target === d; });
    d.addEventListener("click", function (e) { if (down && e.target === d) fn(); });
  }

  function openCompose() {
    var d = modal("cm-compose-dlg", t("Новая публикация"));
    var files = [], busy = false, done = false;

    var area = el("textarea");
    area.maxLength = 500; area.rows = 2; area.placeholder = t("Что нового?"); area.setAttribute("aria-label", t("Что нового?"));
    area.value = readDraft();
    var previews = el("div", "cm-previews"), count = el("span", "cm-muted"), err = el("p", "cm-err");
    err.setAttribute("role", "alert");
    var go = el("button", "cm-solid", t("Опубликовать"));
    go.type = "submit";

    var picker = el("input");
    picker.type = "file"; picker.multiple = true; picker.hidden = true;
    picker.accept = "image/*,video/mp4,video/webm,video/quicktime";
    var attach = button("cm-attach", "", function () {
      if (!uploads) { err.textContent = message("no_media"); return; }
      picker.click();
    });
    attach.innerHTML = IC.image;
    attach.setAttribute("aria-label", t("Добавить фото или видео"));
    attach.title = t("Добавить фото или видео");

    function sync() {
      count.textContent = area.value.length > 400 ? area.value.length + " / 500" : "";
      area.style.height = "auto";
      area.style.height = area.scrollHeight + "px";
      go.disabled = busy || (!area.value.trim() && !files.length);
    }
    function drawPreviews() {
      previews.textContent = "";
      files.forEach(function (f) {
        var box = el("figure");
        var m = el(f.file.type.indexOf("video/") === 0 ? "video" : "img");
        m.src = f.url;
        if (m.tagName === "VIDEO") { m.muted = true; m.playsInline = true; m.controls = true; } else m.alt = "";
        var x = button("cm-remove", "×", function () {
          URL.revokeObjectURL(f.url); files.splice(files.indexOf(f), 1); drawPreviews(); sync();
        });
        x.setAttribute("aria-label", t("Убрать файл"));
        box.append(m, x);
        previews.append(box);
      });
    }
    picker.addEventListener("change", function () {
      var picked = [].slice.call(picker.files);
      picker.value = ""; err.textContent = "";
      busy = true; sync();
      picked.reduce(function (chain, file) {
        return chain.then(function () {
          if (files.length >= 4) throw fail("too_many");
          return prepare(file).then(function (ready) {
            var total = files.reduce(function (n, f) { return n + f.file.size; }, ready.size);
            if (total > 25 * MB) throw fail("big");
            files.push({ file: ready, url: URL.createObjectURL(ready) });
            drawPreviews();
          });
        });
      }, Promise.resolve())
        .catch(function (x) { err.textContent = message(x.code); })
        .then(function () { busy = false; sync(); });
    });
    area.addEventListener("input", sync);

    function finish() {
      done = true;
      files.forEach(function (f) { URL.revokeObjectURL(f.url); });
      if (d.open) d.close();
      d.remove();
      drawTop();
    }
    function cancel() {
      if (busy && go.dataset.sending) return;
      if (!area.value.trim() && !files.length) { writeDraft(""); finish(); return; }
      askDraft(files.length > 0, function (keep) { writeDraft(keep ? area.value.trim() : ""); finish(); });
    }
    d.addEventListener("cancel", function (e) { e.preventDefault(); cancel(); });
    // браузер может закрыть окно по второму Esc без спроса: тогда сохраняем текст
    d.addEventListener("close", function () { if (!done) { writeDraft(area.value.trim()); finish(); } });
    backdrop(d, cancel);

    var head = el("div", "cm-dlg-head");
    head.append(button("", t("Отмена"), cancel), el("h2", "", t("Новая публикация")), el("span"));
    var col = el("div", "cm-write-col");
    col.append(el("b", "", user.login), area, previews, attach, picker, err);
    var body = el("div", "cm-write");
    body.append(avatar(user.login), col);
    var foot = el("div", "cm-dlg-foot");
    foot.append(count, go);
    var form = el("form");
    form.append(head, body, foot);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (go.disabled) return;
      busy = true; go.dataset.sending = "1"; err.textContent = "";
      go.textContent = t("Отправка…"); sync();
      var payload = { text: area.value };
      if (files.length) {
        payload = new FormData();
        payload.append("text", area.value);
        files.forEach(function (f) { payload.append("file", f.file); });
      }
      api("/posts", "POST", payload).then(function (r) {
        writeDraft(""); finish();
        if (view.saved || view.post || view.replies || (view.user && view.user !== user.login)) { showAll(); return; }
        var empty = feed.querySelector(".cm-empty");
        if (empty) empty.remove();
        feed.prepend(postNode(r.post));
      }).catch(function (x) {
        busy = false; delete go.dataset.sending; go.textContent = t("Опубликовать"); sync();
        err.textContent = message(x.code);
        if (x.code === "auth") { writeDraft(area.value.trim()); finish(); openAuth("login"); }
      });
    });
    d.append(form);
    d.showModal();
    sync();
    area.focus();
  }

  function askDraft(hasFiles, answer) {
    var d = modal("cm-ask", t("Сохранить как черновик?"));
    function pick(v) { d.close(); d.remove(); if (v !== null) answer(v); }
    d.addEventListener("cancel", function (e) { e.preventDefault(); pick(null); });
    backdrop(d, function () { pick(null); });
    var top = el("div", "cm-ask-top");
    top.append(el("h2", "", t("Сохранить как черновик?")), el("p", "", t("Сохраните черновик, чтобы отредактировать и отправить позже.")));
    if (hasFiles) top.append(el("p", "", t("Фото и видео в черновик не сохраняются.")));
    d.append(top,
      button("strong", t("Сохранить"), function () { pick(true); }),
      button("danger", t("Не сохранять"), function () { pick(false); }),
      button("", t("Отмена"), function () { pick(null); }));
    d.showModal();
  }

  /* ---------- значок в шапке открывает свой профиль ---------- */
  function openAccount() {
    if (!user) { openAuth("login"); return; }
    openProfile(user.login);
  }
  function go(next, query) {
    view = { saved: !!next.saved, post: 0, user: next.user || "", replies: !!next.replies };
    history.replaceState(null, "", location.pathname + (query || ""));
    closeMenu();
    drawTop();
    load();
  }
  function openProfile(login) {
    go({ user: login }, "?user=" + login);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function logout() {
    api("/logout", "POST").catch(function () {});
    forget(); go({});
  }

  /* ---------- карточка профиля ---------- */
  function profileCard(u) {
    var card = el("div", "cm-prof");
    var own = !!user && user.login === u.login;
    var names = el("div");
    names.append(el("h2", "", u.name || u.login), el("p", "", u.login));
    var head = el("div", "cm-prof-head");
    head.append(names, avatar(u.login, "cm-big", avatarUrl(u.login, u.av)));
    card.append(head);
    if (u.bio) card.append(el("p", "cm-bio", u.bio));
    if (/^https?:\/\//i.test(u.link)) {
      var a = el("a", "cm-site", u.link.replace(/^https?:\/\//i, "").replace(/\/$/, ""));
      a.href = u.link; a.target = "_blank"; a.rel = "noopener nofollow ugc";
      card.append(a);
    }
    var row = el("div", "cm-prof-btns");
    if (own) row.append(button("cm-pub", t("Редактировать профиль"), function () { editProfile(u); }), button("cm-pub", t("Выйти"), logout));
    else row.append(button("cm-pub", t("Поделиться профилем"), function () { copy(location.origin + "/community?user=" + u.login, t("Ссылка скопирована")); }));
    card.append(row);
    var tabs = el("div", "cm-ptabs");
    [[false, "Ветки"], [true, "Ответы"]].forEach(function (x) {
      var b = button("", t(x[1]), function () {
        view.replies = x[0];
        drawTop(); load();
      });
      b.setAttribute("aria-pressed", String(view.replies === x[0]));
      tabs.append(b);
    });
    card.append(tabs);
    return card;
  }

  var profile = null;
  function showProfile(u) {
    profile = u;
    drawTop();
  }

  /* ---------- редактирование профиля ---------- */
  function squareJpeg(file) {
    if (file.type.indexOf("image/") !== 0) return Promise.reject(fail("type"));
    return createImageBitmap(file, { imageOrientation: "from-image" }).then(function (img) {
      var side = Math.min(img.width, img.height), c = document.createElement("canvas");
      c.width = c.height = 320;
      var g = c.getContext("2d");
      g.fillStyle = "#fff"; g.fillRect(0, 0, 320, 320);
      g.drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, 320, 320);
      return c.toDataURL("image/jpeg", .85);
    }, function () { throw fail("type"); });
  }

  function editProfile(u) {
    var d = modal("cm-edit", t("Редактировать профиль"));
    var photo; // undefined — не менять, null — убрать, строка — новое фото
    function shut() { if (d.open) d.close(); d.remove(); }
    d.addEventListener("cancel", function (e) { e.preventDefault(); shut(); });
    backdrop(d, shut);

    function row(label, control) {
      var l = el("label", "cm-field");
      l.append(el("b", "", t(label)), control);
      return l;
    }
    function input(value, max, hint) {
      var i = el("input");
      i.type = "text"; i.value = value; i.maxLength = max; i.placeholder = t(hint); i.autocomplete = "off";
      return i;
    }
    var name = input(u.name, 40, "Ваше имя"), login = input(u.login, 20, "Логин"), link = input(u.link, 200, "Ссылка на ваш сайт");
    login.autocapitalize = "none"; login.spellcheck = false;
    var bio = el("textarea");
    bio.value = u.bio; bio.maxLength = 150; bio.rows = 2; bio.placeholder = t("Расскажите о себе");

    var face = el("div", "cm-face"), picker = el("input"), err = el("p", "cm-err");
    err.setAttribute("role", "alert");
    picker.type = "file"; picker.accept = "image/*"; picker.hidden = true;
    var drop = button("cm-link", t("Убрать фото"), function () { photo = null; drawFace(); });
    function drawFace() {
      var src = photo === undefined ? avatarUrl(u.login, u.av) : photo || "";
      var pick = button("cm-pick", "", function () { picker.click(); });
      pick.setAttribute("aria-label", t("Сменить фото"));
      pick.append(avatar(u.login, "cm-big", src), el("span", "cm-muted", t("Сменить фото")));
      face.textContent = "";
      face.append(pick);
      drop.hidden = !src;
    }
    picker.addEventListener("change", function () {
      var file = picker.files[0];
      picker.value = ""; err.textContent = "";
      if (file) squareJpeg(file).then(function (url) { photo = url; drawFace(); }).catch(function (x) { err.textContent = message(x.code); });
    });
    drawFace();

    var done = el("button", "cm-solid cm-done", t("Готово"));
    done.type = "submit";
    var form = el("form");
    var close = button("cm-x", "×", shut);
    close.setAttribute("aria-label", t("Закрыть"));
    form.append(close, face, drop, picker, row("Имя", name), row("Имя пользователя", login),
      el("p", "cm-muted cm-warn", t("Имя пользователя — это ваш логин для входа.")),
      row("Биография", bio), row("Ссылка", link));

    function nav(label, fn) {
      var b = button("cm-navrow", "", fn);
      b.append(el("b", "", t(label)), el("span", "cm-muted", "›"));
      form.append(b);
    }
    nav("Избранное", function () { shut(); go({ saved: true }); });
    var h = hidden();
    if (h.posts.length || h.users.length) nav("Показать скрытое", function () { saveHidden({ posts: [], users: [] }); shut(); load(); });
    var del = button("cm-danger", t("Удалить аккаунт"), function () {
      if (del.dataset.sure !== "1") { del.dataset.sure = "1"; del.textContent = t("Нажмите ещё раз: аккаунт и посты удалятся"); return; }
      api("/me", "DELETE").then(function () { shut(); forget(); go({}); }).catch(function (x) { err.textContent = message(x.code); });
    });
    form.append(del, err, done);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (done.disabled) return;
      done.disabled = true; err.textContent = "";
      var data = { login: login.value, name: name.value, bio: bio.value, link: link.value };
      if (photo === null) data.avatar = null;
      else if (photo) data.avatar = photo.split(",")[1];
      var draft = readDraft();
      api("/me", "PUT", data).then(function (r) {
        if (r.user.login !== user.login) writeDraft("");
        keepMe(r.user);
        if (draft) writeDraft(draft);
        shut(); openProfile(r.user.login);
      }).catch(function (x) { done.disabled = false; err.textContent = message(x.code); });
    });
    d.append(form);
    d.showModal();
  }

  function drawTop() {
    top.textContent = "";
    top.classList.toggle("cm-on-profile", !!view.user);
    if (!view.user) { top.append(user ? composer() : guestRow()); return; }
    var bar = el("div", "cm-view cm-pad");
    bar.append(el("b", "", "@" + view.user), button("cm-link", "← " + t("Вся лента"), showAll));
    top.append(bar);
    if (!profile || profile.login !== view.user) return;
    top.append(profileCard(profile));
    if (user && user.login === view.user && !view.replies) {
      var box = el("div", "cm-pad cm-prof-new");
      box.append(composer());
      top.append(box);
    }
  }

  var toastTimer;
  function toast(text) {
    var n = document.querySelector(".cm-toast");
    if (!n) { n = el("div", "cm-toast"); n.setAttribute("role", "status"); document.body.append(n); }
    n.textContent = text;
    n.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { n.classList.remove("on"); }, 2400);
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

  /* ---------- меню «три точки» ---------- */
  function svg(path) {
    return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + path + "</svg>";
  }
  var IC = {
    heart: svg('<path d="M12 20s-8-4.8-8-10.6A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 8 2.4C20 15.2 12 20 12 20Z"/>'),
    comment: svg('<path d="M20.5 20.5 19 16a8.5 8.5 0 1 0-3.200 3.2l4.700 1.3Z"/>'),
    send: svg('<path d="M21 4 3 10.500l7 3 3 7L21 4ZM10 13.500 21 4"/>'),
    save: svg('<path d="M6 4h12v16.500l-6-4.500-6 4.5V4Z"/>'),
    link: svg('<path d="M10 14a4.500 4.500 0 0 0 6.400 0l3-3a4.500 4.500 0 0 0-6.400-6.400l-1 1M14 10a4.500 4.500 0 0 0-6.400 0l-3 3A4.500 4.500 0 0 0 11 19.400l1-1"/>'),
    image: svg('<rect x="3" y="4" width="18" height="16" rx="3.5"/><circle cx="9" cy="10" r="1.600"/><path d="m4 18 5-4.500 4 3.500 3-2.500 4.500 4"/>'),
    dots: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>',
    copy: svg('<rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M15 9V6.5A2.5 2.5 0 0 0 12.500 4h-6A2.5 2.5 0 0 0 4 6.5v6A2.5 2.5 0 0 0 6.5 15H9"/>'),
    hide: svg('<path d="M4 4l16 16M9.5 5.4A10 10 0 0 1 12 5c5 0 8.500 4.500 9.500 7a13 13 0 0 1-2.600 3.700M6.200 7.200C4.300 8.600 3 10.600 2.500 12c1 2.500 4.500 7 9.500 7 1.400 0 2.700-.3 3.800-.9"/>'),
    user: svg('<circle cx="10" cy="8" r="3.500"/><path d="M3.500 19.500c1-3.300 3.500-5 6.5-5 1.300 0 2.500.3 3.500.9M16 15l5 5M21 15l-5 5"/>'),
    flag: svg('<path d="M5 21V4M5 5h12l-2.500 4L17 13H5"/>'),
    trash: svg('<path d="M4 7h16M9.500 7V4.500h5V7M6.5 7l.8 12.500h9.400L17.500 7"/>')
  };

  var closeMenu = function () {};

  function hidden() {
    var h = null;
    try { h = JSON.parse(localStorage.getItem("gdev-hidden")); } catch (e) {}
    return h && h.posts && h.users ? h : { posts: [], users: [] };
  }
  function saveHidden(h) { try { localStorage.setItem("gdev-hidden", JSON.stringify(h)); } catch (e) {} }
  function isHidden(p) {
    var h = hidden();
    return h.posts.indexOf(p.id) > -1 || h.users.indexOf(p.login) > -1;
  }
  // убирает пост (или всех постов автора) из ленты и оставляет строку с отменой
  function hide(p, node, byUser) {
    var h = hidden();
    if (byUser) h.users.push(p.login); else h.posts.push(p.id);
    saveHidden(h);
    var gone = byUser ? [].filter.call(feed.querySelectorAll("article"), function (x) { return x.dataset.login === p.login; }) : [node];
    var stub = el("div", "cm-stub cm-pad");
    stub.append(el("span", "cm-note", byUser ? t("Посты пользователя скрыты") + ": @" + p.login : t("Пост скрыт")),
      button("cm-link", t("Вернуть"), function () {
        var now = hidden(), list = byUser ? now.users : now.posts, i = list.indexOf(byUser ? p.login : p.id);
        if (i > -1) list.splice(i, 1);
        saveHidden(now);
        gone.forEach(function (x) { x.hidden = false; });
        stub.remove();
      }));
    node.before(stub);
    gone.forEach(function (x) { x.hidden = true; });
  }

  function moreMenu(p, node) {
    var wrap = el("div", "cm-more-wrap"), list = null;
    var dots = button("cm-dots", "", function () { if (list) closeMenu(); else open(); });
    dots.innerHTML = IC.dots;
    dots.setAttribute("aria-label", t("Действия с постом"));
    dots.setAttribute("aria-expanded", "false");
    wrap.append(dots);

    function item(group, label, icon, fn, cls, href) {
      var b = href ? el("a", cls || "") : button(cls || "", null, fn);
      if (href) { b.href = href; b.target = "_blank"; b.rel = "noopener"; b.addEventListener("click", function () { closeMenu(); }); }
      var text = el("span", "", label), ic = el("i");
      ic.innerHTML = icon;
      b.append(text, ic);
      group.append(b);
      return text;
    }
    function open() {
      closeMenu();
      list = el("div", "cm-menu-pop");
      var own = !!user && user.login === p.login;
      var first = el("div"), second = el("div"), last = el("div");
      item(first, t("Копировать ссылку"), IC.link, function () { closeMenu(); copy(link(p), t("Ссылка скопирована")); });
      var copied = p.text && item(first, t("Копировать текст"), IC.copy, function () {
        navigator.clipboard.writeText(p.text).then(function () {
          copied.textContent = t("Скопировано");
          setTimeout(closeMenu, 700);
        }).catch(function () { copied.textContent = t("Не получилось скопировать"); });
      });
      if (!own) {
        item(second, t("Не интересует"), IC.hide, function () { closeMenu(); hide(p, node, false); });
        item(second, t("Скрыть пользователя"), IC.user, function () { closeMenu(); hide(p, node, true); });
        item(last, t("Пожаловаться"), IC.flag, null, "danger",
          "https://t.me/ddwwks?text=" + encodeURIComponent("Жалоба на пост №" + p.id + " (@" + p.login + ") на gDev"));
      }
      if (p.canDelete) {
        var sure = false;
        var label = item(last, t("Удалить"), IC.trash, function () {
          if (!sure) { sure = true; label.textContent = t("Точно удалить?"); return; }
          api("/posts/" + p.id, "DELETE").then(function () { closeMenu(); node.remove(); })
            .catch(function (x) { label.textContent = message(x.code); });
        }, "danger");
      }
      [first, second, last].forEach(function (g) { if (g.firstChild) list.append(g); });
      wrap.append(list);
      node.classList.add("menu-on");
      dots.setAttribute("aria-expanded", "true");

      function outside(e) { if (!wrap.contains(e.target)) closeMenu(); }
      function esc(e) { if (e.key === "Escape") { closeMenu(); dots.focus(); } }
      document.addEventListener("pointerdown", outside);
      document.addEventListener("keydown", esc);
      closeMenu = function () {
        document.removeEventListener("pointerdown", outside);
        document.removeEventListener("keydown", esc);
        if (list) { list.remove(); list = null; }
        node.classList.remove("menu-on");
        dots.setAttribute("aria-expanded", "false");
        closeMenu = function () {};
      };
    }
    return wrap;
  }

  function link(p) { return location.origin + "/community?post=" + p.id; }
  function copy(text, done) {
    navigator.clipboard.writeText(text).then(function () { toast(done); }).catch(function () { toast(t("Не получилось скопировать")); });
  }
  function share(p) {
    var url = link(p);
    if (navigator.share) {
      navigator.share({ title: "@" + p.login + " — gDev", text: p.text || "", url: url })
        .catch(function (e) { if (e.name !== "AbortError") copy(url, t("Ссылка скопирована")); });
    } else copy(url, t("Ссылка скопирована"));
  }
  function mediaGrid(list) {
    var g = el("div", "cm-media n" + Math.min(list.length, 4));
    list.forEach(function (m) {
      var src = API + "/media/" + m.id;
      if (m.type.indexOf("video/") === 0) {
        var v = el("video");
        v.src = src + "#t=0.1"; v.controls = true; v.preload = "metadata"; v.playsInline = true;
        g.append(v);
      } else {
        var a = el("a"), img = el("img");
        a.href = src; a.target = "_blank"; a.rel = "noopener";
        img.src = src; img.loading = "lazy"; img.alt = t("Фото в посте");
        a.append(img);
        g.append(a);
      }
    });
    return g;
  }
  function act(icon, label, fn) {
    var b = button("", "", fn);
    var n = el("span");
    b.innerHTML = icon;
    b.append(n);
    b.setAttribute("aria-label", label);
    b.title = label;
    return b;
  }

  function postNode(p, isReply) {
    var n = el("article", "cm-post");
    var ava = button("cm-who", "", function () { openProfile(p.login); });
    ava.setAttribute("aria-label", "@" + p.login);
    ava.append(avatar(p.login, "", avatarUrl(p.login, p.av)));
    var body = el("div");
    var head = el("div", "cm-head");
    head.append(button("cm-name", p.login, function () { openProfile(p.login); }), el("span", "cm-muted", ago(p.created)));
    var acts = el("div", "cm-acts");
    var like = act(IC.heart, t("Нравится"), function () {
      if (needLogin()) return;
      api("/posts/" + p.id + "/like", "POST").then(function (d) { p.liked = d.liked; p.likes = d.likes; paint(); }).catch(function (x) { toast(message(x.code)); });
    });
    function paint() {
      like.lastChild.textContent = p.likes || "";
      like.setAttribute("aria-pressed", String(!!p.liked));
      like.setAttribute("aria-label", t("Нравится") + ": " + p.likes);
    }
    paint();
    acts.append(like);
    var thread = null, answers = null;
    if (!isReply) {
      var rep = act(IC.comment, t("Ответы"), function () {
        if (thread) { thread.remove(); thread = null; return; }
        thread = el("div", "cm-replies");
        answers = el("div");
        thread.append(answers);
        var mine = thread;
        api("/posts/" + p.id + "/replies").then(function (d) {
          d.posts.forEach(function (r) { if (!isHidden(r)) answers.append(postNode(r, true)); });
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
              .then(function (d) { box.append(postNode(d.post, true)); input.value = ""; p.replies++; count(); })
              .catch(function (x) { input.value = ""; input.placeholder = message(x.code); })
              .then(function () { send.disabled = false; });
          });
          thread.append(f);
        }
        n.append(thread);
      });
      var count = function () { rep.lastChild.textContent = p.replies || ""; rep.setAttribute("aria-label", t("Ответы") + ": " + p.replies); };
      count();
      var keep = act(IC.save, t("В избранное"), function () {
        if (needLogin()) return;
        api("/posts/" + p.id + "/save", "POST").then(function (d) {
          p.saved = d.saved; mark();
          toast(t(d.saved ? "Добавлено в избранное" : "Убрано из избранного"));
        }).catch(function (x) { toast(x.code === "missing" ? t("Избранное заработает после обновления сервера") : message(x.code)); });
      });
      keep.classList.add("cm-save");
      var mark = function () { keep.setAttribute("aria-pressed", String(!!p.saved)); };
      mark();
      acts.append(rep, act(IC.send, t("Поделиться"), function () { share(p); }), keep);
    }
    body.append(head);
    if (p.text) body.append(el("p", "cm-text", p.text));
    if (p.media && p.media.length) body.append(mediaGrid(p.media));
    body.append(acts);
    n.dataset.login = p.login;
    n.dataset.id = p.id;
    n.append(ava, body, moreMenu(p, n));
    return n;
  }

  function syncMe() {
    if (!user || !API) return;
    api("/users/" + user.login).then(function (d) {
      var before = user && user.avatar;
      keepMe(d.user);
      if (user && user.avatar !== before) drawTop();
    }).catch(function () {});
  }

  var seq = 0;
  function showAll() { go({}); }
  function viewBar() {
    var bar = el("div", "cm-view cm-pad");
    bar.append(el("b", "", t(view.saved ? "Избранное" : "Публикация")), button("cm-link", "← " + t("Вся лента"), showAll));
    return bar;
  }
  function load(before) {
    var my = ++seq;
    var note = function (text) { var p = el("p", "cm-note cm-pad cm-empty", t(text)); return p; };
    var reset = function () { feed.textContent = ""; if (view.saved || view.post) feed.append(viewBar()); };
    if (!API) { reset(); feed.append(note("Здесь будут посты участников.")); return; }
    if (!before) { reset(); feed.append(note("Загрузка…")); }
    var q = [];
    if (view.saved) q.push("saved=1");
    if (view.user) q.push("user=" + view.user);
    if (view.user && view.replies) q.push("replies=1");
    if (before) q.push("before=" + before);
    var ready = view.user && !before
      ? api("/users/" + view.user).then(function (d) { if (my === seq) showProfile(d.user); })
      : Promise.resolve();
    ready.then(function () {
      return api(view.post ? "/posts/" + view.post : "/posts" + (q.length ? "?" + q.join("&") : ""));
    }).then(function (d) {
      if (my !== seq) return;
      uploads = !!d.uploads;
      var posts = view.post ? [d.post] : d.posts;
      // старый сервер не знает про избранное и отдаёт всю ленту
      if (view.saved && d.uploads === undefined) { reset(); feed.append(note("Избранное заработает после обновления сервера")); return; }
      if (!before) reset();
      var old = feed.querySelector(".cm-more");
      if (old) old.remove();
      var all = view.saved || view.post || view.user;
      posts.forEach(function (p) { if (all || !isHidden(p)) feed.append(postNode(p, view.user && view.replies)); });
      if (!before && !posts.length) feed.append(note(view.saved ? "В избранном пока пусто." : view.user ? "Здесь пока пусто." : "Пока нет постов. Напишите первым."));
      if (d.more) feed.append(button("cm-more", t("Показать ещё"), function () { load(posts[posts.length - 1].id); }));
    }).catch(function (x) {
      if (my !== seq) return;
      reset();
      feed.append(note(view.user && x.code === "missing" ? "Профиль не найден или сервер ещё не обновлён." : view.post && x.code === "missing" ? "Пост не найден." : "Не получилось загрузить посты."));
    });
  }

  var acc = document.querySelector(".acc");
  if (acc) acc.addEventListener("click", function (e) { e.preventDefault(); openAccount(); });

  drawTop();
  load();
  syncMe();
  if (location.hash === "#account") {
    history.replaceState(null, "", location.pathname + location.search);
    openAccount();
  }
})();
