(function () {
  "use strict";

  // адрес без .html: /services.html -> /services, /index.html -> /
  (function cleanUrl() {
    var p = location.pathname;
    if (/\.html$/.test(p) && window.history && history.replaceState) {
      var c = p.replace(/index\.html$/, "").replace(/\.html$/, "");
      history.replaceState(null, "", (c || "/") + location.search + location.hash);
    }
  })();

  var TG = "https://t.me/ddwwks";
  var IG = "https://www.instagram.com/bauyrzhanov_12_/";
  var MAIL = "mailto:work@gdev.uk";
  var WA = "https://wa.me/77751213271";
  var t = window.t || function (x) { return x; };
  var LABEL = { tg: "Telegram", wa: "WhatsApp", ig: "Instagram", mail: "Email" };
  var LINK = { tg: TG, wa: WA, ig: IG, mail: MAIL };
  function soc(key, i) {
    return '<a href="' + LINK[key] + '"' + (i == null ? "" : ' style="--i:' + i + '"') + ' target="_blank" rel="noopener" aria-label="' + LABEL[key] + '">' + window.ICONS[key] + "</a>";
  }
  var page = document.body.getAttribute("data-page") || "";

  var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>';
  var LOGO = 'g<i>Dev</i>';

  function lbl(p) { return (p.kind ? t(p.kind) + " • " : "") + t(p.type); }
  var NAV = [
    ["home", "/", t("Главная")],
    ["services", "/services", t("Услуги")],
    ["portfolio", "/portfolio", t("Портфолио")],
    ["reviews", "/reviews", t("Отзывы")],
    ["about", "/about", t("Обо мне")],
    ["contacts", "/contacts", t("Контакты")]
  ];

  /* ---------- шапка и подвал ---------- */
  function buildLayout() {
    var hdr = document.getElementById("site-header");
    if (hdr) {
      var CHEV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';
      var mnavItems = NAV.filter(function (n) { return n[0] !== "contacts"; }).concat([["quiz", "/quiz", t("Обсудить проект")]]);
      var items = mnavItems;
      var subs = "";
      var mlinks = mnavItems.map(function (n, i) {
        if (n[3]) {
          var on = n[3].some(function (x) { return x[0] === page; });
          subs += '<div class="mn-sub" id="mn-sub-' + i + '" aria-hidden="true"><div class="mn-card" role="dialog" aria-label="' + n[2] + '">' +
            '<div class="mn-top"><button type="button" class="mn-back" aria-label="' + t("Назад") + '">' + CHEV + '</button><span>' + n[2] + '</span></div>' +
            n[3].map(function (x) { return '<a href="' + x[1] + '"' + (x[0] === page ? ' aria-current="page"' : "") + ">" + x[2] + "</a>"; }).join("") + "</div></div>";
          return '<button type="button" class="mn-grp' + (on ? " on" : "") + '" data-sub="mn-sub-' + i + '" aria-expanded="false" style="--i:' + i + '">' + n[2] + CHEV + "</button>";
        }
        return '<a href="' + n[1] + '" style="--i:' + i + '"' + (n[0] === page ? ' aria-current="page"' : "") + ">" + n[2] + "</a>";
      }).join("");
      var cur = (window.I18N && window.I18N.lang) || "ru";
      var langs = [["ru", "Русский"], ["kk", "Қазақша"], ["en", "English"]].map(function (l) {
        return '<button type="button" data-l="' + l[0] + '" aria-pressed="' + (l[0] === cur) + '" lang="' + l[0] + '">' + l[1] + "</button>";
      }).join("");
      hdr.innerHTML =
        '<div class="aurora" aria-hidden="true"><i class="orb o1"></i><i class="orb o2"></i><i class="orb o3"></i></div>' +
        '<header class="hdr">' +
        '<a class="logo" href="/" aria-label="gDev, ' + t("на главную") + '">' + LOGO + "</a>" +
        '<nav class="hnav" aria-label="' + t("Разделы") + '">' + NAV.map(function (n) {
          function a(x) { return '<a href="' + x[1] + '"' + (x[0] === page ? ' aria-current="page"' : "") + ">" + x[2] + "</a>"; }
          if (!n[3]) return a(n);
          var on = n[3].some(function (x) { return x[0] === page; });
          return '<div class="drop"><button type="button" class="drop-btn' + (on ? " on" : "") + '" aria-expanded="false">' + n[2] + '</button><div class="drop-list">' + n[3].map(a).join("") + "</div></div>";
        }).join("") + "</nav>" +
        '<span class="hdr-time" aria-label="' + t("Время в Астане") + '"><span>' + t("Астана") + '</span> <b></b></span>' +
        '<a class="hdr-cta" href="/quiz">' + t("Обсудить проект") + "</a>" +
        '<button class="menu-btn" type="button" aria-label="' + t("Открыть меню") + '" aria-expanded="false"><span class="lbl">' + t("Меню") + '</span><span class="lines"><i></i><i></i></span></button>' +
        "</header>" +
        '<nav class="mnav" aria-label="' + t("Основное меню") + '" aria-hidden="true">' + mlinks + subs +
        '<div class="soc">' + soc("tg", items.length) + soc("wa", items.length + 1) + soc("ig", items.length + 2) + soc("mail", items.length + 3) + "</div>" +
        '<div class="mtools"><button type="button" class="theme-btn" aria-label="' + t("Сменить тему") + '">' +
        '<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500Z"/></svg>' +
        '<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></svg></button>' +
        '<div class="mlang">' + langs + "</div></div>" +
        "</nav>";
      hdr.querySelectorAll(".mlang button[data-l]").forEach(function (b) {
        b.addEventListener("click", function () {
          if (b.getAttribute("data-l") !== cur) window.setLang(b.getAttribute("data-l"));
        });
      });
    }

    var ftr = document.getElementById("site-footer");
    if (ftr) {
      var flinks = NAV.map(function (n) { return '<a href="' + n[1] + '">' + n[2] + "</a>"; }).join("") + '<a href="/ai" data-gdi-open>' + t("AI-агент") + "</a>";
      var cons = [["Telegram", TG], ["WhatsApp", WA], ["Instagram", IG], ["work@gdev.uk", MAIL]].map(function (c) { return '<a href="' + c[1] + '" target="_blank" rel="noopener">' + c[0] + "</a>"; }).join("");
      ftr.innerHTML =
        '<footer class="ftr"><div class="wrap">' +
        '<div class="ftr-grid">' +
        '<div class="ftr-brand"><a class="ftr-mark" href="/" aria-label="gDev, ' + t("на главную") + '">' + LOGO + "</a><p>" + t("Делаю современные сайты для бизнеса в Казахстане и России: от первой идеи до результата, который приводит клиентов и заявки.") + "</p></div>" +
        '<nav class="ftr-col" aria-label="' + t("Разделы") + '"><h4>' + t("Разделы") + "</h4>" + flinks + "</nav>" +
        '<nav class="ftr-col" aria-label="' + t("Документы") + '"><h4>' + t("Документы") + '</h4><a href="/terms">' + t("Условия работы") + '</a><a href="/privacy">' + t("Политика конфиденциальности") + "</a></nav>" +
        '<div class="ftr-col"><h4>' + t("Связаться") + "</h4>" + cons + "</div></div>" +
        '<p class="ftr-hint">' + (window.matchMedia && matchMedia("(hover: none)").matches ? t("Нашли ошибку на сайте? Напишите нам") : t("Нашли ошибку на сайте? Выделите текст с ошибкой, нажмите Ctrl+Enter и напишите нам")) + ' <button type="button" class="ftr-report">' + t("Сообщить об ошибке") + "</button></p>" +
        '<div class="ftr-bot"><span>© <span id="y"></span> ' + t("Разработано") + ' gDev</span>' +
        '<a href="/privacy">' + t("Политика конфиденциальности") + "</a></div>" +
        "</div></footer>";
      var y = document.getElementById("y");
      if (y) y.textContent = new Date().getFullYear();
    }

    var veil = document.createElement("div");
    veil.className = "veil";
    document.body.appendChild(veil);
  }

  /* ---------- меню ---------- */
  function initMenu() {
    var b = document.querySelector(".menu-btn");
    var m = document.querySelector(".mnav");
    var h = document.querySelector(".hdr");
    if (!b) return;
    var lbl = b.querySelector(".lbl");
    function set(open) {
      document.body.classList.toggle("menu-open", open);
      b.setAttribute("aria-expanded", open ? "true" : "false");
      b.setAttribute("aria-label", open ? t("Закрыть меню") : t("Открыть меню"));
      if (lbl) lbl.textContent = open ? t("Закрыть") : t("Меню");
      if (m) m.setAttribute("aria-hidden", open ? "false" : "true");
      document.body.style.overflow = open ? "hidden" : "";
    }
    function closeSub() {
      if (!m) return;
      m.classList.remove("sub-open");
      m.querySelectorAll(".mn-sub.on").forEach(function (x) { x.classList.remove("on"); x.setAttribute("aria-hidden", "true"); });
      m.querySelectorAll(".mn-grp").forEach(function (x) { x.setAttribute("aria-expanded", "false"); });
    }
    if (m) {
      m.querySelectorAll(".mn-grp").forEach(function (g) {
        g.addEventListener("click", function () {
          var sub = document.getElementById(g.getAttribute("data-sub"));
          if (!sub) return;
          m.classList.add("sub-open"); sub.classList.add("on"); sub.setAttribute("aria-hidden", "false"); g.setAttribute("aria-expanded", "true");
        });
      });
      m.querySelectorAll(".mn-back").forEach(function (x) { x.addEventListener("click", closeSub); });
      m.querySelectorAll(".mn-sub").forEach(function (x) { x.addEventListener("click", function (e) { if (e.target === x) closeSub(); }); });
    }
    b.addEventListener("click", function () { closeSub(); set(!document.body.classList.contains("menu-open")); });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      if (m && m.classList.contains("sub-open")) closeSub(); else set(false);
    });
    function onScroll() { if (h) h.classList.toggle("scrolled", window.scrollY > 24); }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // время астаны (UTC+5) и москвы (UTC+3)
    function tick() {
      var now = Date.now();
      document.querySelectorAll(".clock b").forEach(function (el) {
        var d = new Date(now + Number(el.getAttribute("data-tz")) * 3600000);
        el.textContent = String(d.getUTCHours()).padStart(2, "0") + ":" + String(d.getUTCMinutes()).padStart(2, "0");
      });
    }
    tick();
    setInterval(tick, 15000);
  }

  /* ---------- выпадающий список в шапке ---------- */
  function initDrop() {
    document.querySelectorAll(".drop").forEach(function (d) {
      var b = d.querySelector(".drop-btn"), hover = false;
      function set(open) { d.classList.toggle("open", open); b.setAttribute("aria-expanded", String(open)); }
      // после наведения мышью первый клик не должен сразу закрывать список
      b.addEventListener("click", function () { set(hover || !d.classList.contains("open")); hover = false; });
      document.addEventListener("click", function (e) { if (!d.contains(e.target)) set(false); });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") set(false); });
      d.addEventListener("focusout", function (e) { if (e.relatedTarget && !d.contains(e.relatedTarget)) set(false); });
      d.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") { hover = !d.classList.contains("open"); set(true); } });
      d.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") set(false); });
    });
  }


  /* ---------- тема ---------- */
  function initTheme() {
    var root = document.documentElement, b = document.querySelector(".theme-btn"), timer;
    var meta = document.querySelector('meta[name="theme-color"]');
    function paint(th) {
      root.setAttribute("data-theme", th);
      if (meta) meta.setAttribute("content", th === "dark" ? (page === "home" ? "#020203" : "#0b0c10") : "#ffffff");
    }
    paint(root.getAttribute("data-theme"));
    // возврат кнопкой «назад»: подхватить тему, выбранную на другой странице
    window.addEventListener("pageshow", function () {
      try { var s = localStorage.getItem("gws-theme"); if (s === "dark" || s === "light") paint(s); } catch (e) {}
    });
    if (!b) return;
    b.addEventListener("click", function () {
      var th = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      try { localStorage.setItem("gws-theme", th); } catch (e) {}
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { paint(th); return; }
      if (document.startViewTransition) { document.startViewTransition(function () { paint(th); }); return; }
      root.classList.add("theming");
      paint(th);
      clearTimeout(timer);
      timer = setTimeout(function () { root.classList.remove("theming"); }, 600);
    });
  }

  /* ---------- контакты: текст-субтитры ---------- */
  function initContacts() {
    var el = document.getElementById("subs"), sec = document.getElementById("subs-sec");
    if (!el || !sec) return;
    var text = el.textContent.trim();
    el.setAttribute("aria-label", text);
    el.innerHTML = text.split(/\s+/).map(function (w) { return '<span aria-hidden="true">' + w + "</span>"; }).join(" ");
    var words = el.querySelectorAll("span");
    var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var hint = document.getElementById("subs-hint");
    function paint() {
      var r = sec.getBoundingClientRect();
      if (hint) hint.style.opacity = r.top < -40 ? "0" : "";
      var p = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - window.innerHeight)));
      var n = calm ? words.length : Math.round(Math.min(1, p * 1.12) * words.length);
      words.forEach(function (w, i) { w.classList.toggle("lit", i < Math.max(n, 3)); });
    }
    window.addEventListener("scroll", paint, { passive: true });
    window.addEventListener("resize", paint);
    paint();
  }

  /* ---------- новости и мероприятия ---------- */
  function renderNews() {
    var lang = (window.I18N && window.I18N.lang) || "ru";
    function day(s) { return new Date(s + "T12:00:00").toLocaleDateString(lang === "kk" ? "kk-KZ" : lang === "en" ? "en-GB" : "ru-RU", { day: "numeric", month: "long", year: "numeric" }); }
    var n = document.getElementById("news-list");
    if (n && window.NEWS) {
      n.innerHTML = window.NEWS.map(function (x) {
        return '<article class="box post"><small class="muted">' + day(x.date) + '</small><h3><a href="' + x.url + '">' + t(x.title) + '</a></h3><p class="muted">' + t(x.text) + "</p></article>";
      }).join("");
    }
  }

  /* ---------- плавный переход между страницами ---------- */
  function initTransitions() {
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest("a[href]");
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (a.target === "_blank" || a.hasAttribute("download")) return;
      var url;
      try { url = new URL(a.href, location.href); } catch (err) { return; }
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname && url.search === location.search) return;
      e.preventDefault();
      document.body.classList.add("leaving");
      setTimeout(function () { location.href = a.href; }, 360);
    });
    window.addEventListener("pageshow", function (e) {
      if (e.persisted) {
        document.body.classList.remove("leaving", "menu-open");
        document.body.style.overflow = "";
      }
    });
  }

  /* ---------- появление при прокрутке ---------- */
  function splitWords() {
    document.querySelectorAll("[data-split]").forEach(function (el) {
      var text = el.textContent.trim();
      var words = text.split(/\s+/);
      var acc = (el.getAttribute("data-accent") || "").toLowerCase();
      var from = acc ? text.toLowerCase().indexOf(acc) : -1;
      var to = from > -1 ? from + acc.length : -1;
      var pos = 0;
      el.setAttribute("aria-label", text);
      var lines = el.hasAttribute("data-lines");
      el.innerHTML = words.map(function (w, i) {
        var start = text.indexOf(w, pos);
        pos = start + w.length;
        var on = from > -1 && start >= from && start < to;
        return '<span class="w' + (on ? " acc" : "") + '" aria-hidden="true" style="--i:' + i + '">' + w + "</span>" + (lines && /[.!?]$/.test(w) && i < words.length - 1 ? "<br>" : "");
      }).join(" ");
      el.classList.add("split");
    });
  }


  function initReveal() {
    var els = document.querySelectorAll("[data-reveal], .split, [data-bg]");
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0, rootMargin: "0px 0px -4% 0px" });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- услуги ---------- */
  function renderServices() {
    var host = document.getElementById("svc-grid");
    if (!host || !window.SERVICES) return;
    host.className = "sv-grid";
    var go = '<span class="go" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>';
    var cards = window.SERVICES.map(function (s, i) {
      var n = i + 1 < 10 ? "0" + (i + 1) : "" + (i + 1);
      return '<a class="sv" href="/quiz" data-reveal style="--d:' + ((i % 3) * 0.1) + 's"><span class="n">' + n + "</span>" +
        "<h3>" + t(s.title) + "</h3><p>" + t(s.text) + "</p>" +
        '<div class="foot"><div class="meta"><b>' + window.I18N.priceFrom(s.price) + "</b><span>" + (s.days ? window.I18N.daysFrom(s.days) : t("срок обсуждается")) + "</span></div>" + go + "</div></a>";
    }).join("");
    var quiz = '<a class="sv sv-quiz" href="/quiz" data-reveal style="--d:.2s"><span class="n">?</span>' +
      "<h3>" + t("Не знаете, что выбрать?") + "</h3><p>" + t("Ответьте на несколько вопросов, и по ответам я подскажу подходящий формат.") + "</p>" +
      '<div class="foot"><div class="meta"><b class="q">' + t("Пройти квиз") + "</b></div>" + go + "</div></a>";
    host.innerHTML = cards + quiz;
    host.querySelectorAll(".sv").forEach(function (c) {
      c.addEventListener("pointermove", function (e) {
        if (e.pointerType !== "mouse") return;
        var r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
        c.style.transform = "perspective(900px) rotateX(" + (-py * 5).toFixed(2) + "deg) rotateY(" + (px * 6).toFixed(2) + "deg) scale(1.02)";
      });
      c.addEventListener("pointerleave", function () { c.style.transform = ""; });
    });
  }

  /* ---------- проекты ---------- */
  var coverHTML = function (p, big) {
    var src = big && p.hero ? p.hero : p.img;
    return '<div class="cover" style="--c1:' + p.c1 + ";--c2:" + p.c2 + '">' +
      (src ? '<img src="/' + src + '" alt="' + t(p.title) + '" loading="lazy">' : '<span class="glyph" aria-hidden="true">' + p.glyph + "</span>") +
      "</div>";
  };

  /* главная: одна большая работа, остальные маленькие; клик по маленькой открывает её в большой карточке */
  function renderShowcase(host) {
    var all = window.PROJECTS, cur = (all.filter(function (x) { return x.id === "tasqly"; })[0] || all[0]).id, busy = false;
    host.innerHTML = '<div class="sc-main" id="sc-main" data-reveal></div><div class="sc-grid" id="sc-grid" data-reveal style="--d:.1s"></div>';
    var main = document.getElementById("sc-main"), grid = document.getElementById("sc-grid");
    function cv(p) { return '<div class="cover" style="--c1:' + p.c1 + ";--c2:" + p.c2 + '">' + (p.hero || p.img ? '<img src="/' + (p.hero || p.img) + '" alt="' + t(p.title) + '" loading="lazy">' : '<span class="glyph" aria-hidden="true">' + p.glyph + "</span>") + "</div>"; }
    function draw() {
      var p = all.filter(function (x) { return x.id === cur; })[0];
      main.innerHTML = '<a class="sc-pic" href="/work/' + p.id + '" aria-label="' + t(p.title) + '">' + cv(p) + "</a>" +
        '<div class="sc-info"><p class="sc-type">' + lbl(p) + "</p><h3>" + t(p.title) + "</h3><p class=\"sc-text\">" + t(p.short) + '</p><a class="btn" href="/work/' + p.id + '">' + t("Открыть проект") + " " + ARROW + "</a>" + "</div>";
      var rest = all.filter(function (x) { return x.id !== cur; });
      grid.style.setProperty("--cols", Math.min(rest.length, 4));
      grid.innerHTML = rest.map(function (x) {
        var card = '<button type="button" class="sc-card" data-id="' + x.id + '">' + cv(x) + '<span class="sc-name">' + t(x.title) + '</span><span class="sc-sub">' + lbl(x) + "</span></button>";
        return card;
      }).join("");
    }
    draw();
    grid.addEventListener("click", function (e) {
      var b = e.target.closest(".sc-card");
      if (!b) return;
      if (busy) return;
      busy = true;
      main.classList.add("swap"); grid.classList.add("swap");
      if (window.innerWidth < 900) main.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(function () {
        cur = b.getAttribute("data-id");
        draw();
        void main.offsetWidth;
        main.classList.remove("swap"); grid.classList.remove("swap");
        setTimeout(function () { busy = false; }, 450);
      }, 300);
    });
  }

  function renderWorks() {
    var host = document.getElementById("works");
    if (!host || !window.PROJECTS) return;
    if (host.hasAttribute("data-showcase")) { renderShowcase(host); return; }
    var list = window.PROJECTS.filter(function (p) { return host.hasAttribute("data-featured") ? p.featured : true; });
    host.innerHTML = list.map(function (p, i) {
      return '<a class="work" href="/work/' + p.id + '" data-cat="' + p.cat + '" data-real="' + (p.real ? 1 : 0) + '" data-reveal style="--d:' + ((i % 2) * 0.12) + 's">' +
        coverHTML(p) +
        '<div class="work-info"><div class="t">' + lbl(p) + "</div><h3>" + t(p.title) + ARROW + "</h3><p>" + t(p.short) + "</p></div></a>";
    }).join("");

    var f = document.getElementById("filters");
    if (f) {
      var cat = "all", real = false;
      var apply = function () {
        host.querySelectorAll(".work").forEach(function (w) {
          var hide = (cat !== "all" && w.getAttribute("data-cat") !== cat) || (real && w.getAttribute("data-real") !== "1");
          w.classList.toggle("hide", hide);
        });
      };
      f.addEventListener("click", function (e) {
        var sw = e.target.closest(".sw");
        if (sw) { real = sw.getAttribute("aria-checked") !== "true"; sw.setAttribute("aria-checked", String(real)); apply(); return; }
        var c = e.target.closest(".chip");
        if (!c) return;
        f.querySelectorAll(".chip").forEach(function (x) { x.setAttribute("aria-pressed", x === c ? "true" : "false"); });
        cat = c.getAttribute("data-cat");
        apply();
      });
    }
  }

  /* ---------- страница кейса ---------- */
  var CAT = { web: "Сайты", telegram: "Telegram", app: "Приложения", minecraft: "Minecraft" };
  function renderCase() {
    var host = document.getElementById("case-body");
    if (!host || !window.PROJECTS) return;
    var id = document.body.getAttribute("data-id");
    var list = window.PROJECTS;
    var i = list.map(function (x) { return x.id; }).indexOf(id);
    if (i < 0) return;
    var p = list[i];
    var prev = list[(i + list.length - 1) % list.length];
    var next = list[(i + 1) % list.length];
    document.title = t(p.title) + " — " + t("Кейс") + " — gDev";

    var url = p.links[0] ? p.links[0].url : "";
    var host0 = url.replace(/^https?:\/\//, "").replace(/\/$/, "");
    var out = ARROW.replace("<svg", '<svg width="16" height="16"');
    function link(l, cls) { return '<a class="btn ' + cls + '" href="' + l.url + '" target="_blank" rel="noopener">' + t(l.label) + out + "</a>"; }
    function fact(k, v) { return "<div><dt>" + t(k) + "</dt><dd>" + v + "</dd></div>"; }

    host.innerHTML =
      '<a class="back" href="/portfolio">← ' + t("Все работы") + "</a>" +
      '<h1 class="vac-title">' + t(p.title) + "</h1>" +
      '<div class="vac-chips">' + (url ? '<span class="live">' + t("Запущен") + "</span>" : "") + "<em>" + t(p.type) + "</em><em>" + t(CAT[p.cat] || p.cat) + "</em><em>2026</em></div>" +
      '<div class="vac">' +
      '<div class="box vac-main">' +
      "<h2>" + t("Обзор") + '</h2><p class="case-desc">' + t(p.desc) + "</p>" +
      "<h2>" + t("Что внутри") + '</h2><ul class="bul">' + p.points.map(function (x) { return "<li>" + t(x) + "</li>"; }).join("") + "</ul>" +
      "<h2>" + t("Технологии") + '</h2><div class="tags-row">' + p.stack.map(function (s) { return "<em>" + s + "</em>"; }).join("") + "</div>" +
      (p.img || p.hero ? "<h2>" + t("Как выглядит") + '</h2><div class="case-pic"><img src="/' + (p.img || p.hero) + '" alt="' + t(p.title) + '"></div>' : "") +
      "</div>" +
      '<aside class="vac-side">' +
      '<div class="box comp"><div class="comp-top" style="--c1:' + p.c1 + ";--c2:" + p.c2 + '"></div><span class="comp-ava" aria-hidden="true">' + p.glyph + "</span><b>" + t(p.title) + "</b><small>" + t(p.type) + "</small></div>" +
      '<dl class="box vfacts">' + fact("Тип проекта", t(p.type)) + fact("Направление", t(CAT[p.cat] || p.cat)) + fact("Год", "2026") + fact("Разработано", "gDev") +
      (url ? fact("Ссылка", '<a href="' + url + '" target="_blank" rel="noopener">' + host0 + "</a>") : "") + "</dl>" +
      p.links.map(function (l, n) { return link(l, n ? "ghost" : ""); }).join("") +
      '<a class="btn ghost" href="/quiz">' + t("Обсудить проект") + "</a>" +
      (p.reviews ? '<a class="btn ghost" href="' + p.reviews + '">' + t("Отзыв клиента") + "</a>" : "") +
      "</aside></div>" +
      '<div class="cnav"><a class="cn-back" href="/work/' + prev.id + '">‹ ' + t(prev.title) + '</a><a class="cn-next" href="/work/' + next.id + '">' + t("Следующий проект") + ": " + t(next.title) + "</a></div>";
    if (p.demo) initDemo(host.querySelector(".case-pic"), p);
  }

  /* ---------- страница отзывов ---------- */
  function renderReviews() {
    var host = document.getElementById("reviews-list");
    if (!host || !window.REVIEWS) return;
    var R = { items: window.REVIEWS };
    var star = '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.500l6.100-.9L12 3Z"/></svg>';
    if (!R.items.length) {
      host.innerHTML = '<div class="rev-empty" data-reveal><h3>' + t("Отзывы скоро появятся") + "</h3><p>" + t("Мы собираем отзывы клиентов о моих работах. Загляните сюда позже.") + '</p><a class="btn ghost" href="/portfolio">' + t("Все работы") + "</a></div>";
      return;
    }
    var Q = '<svg class="rev-q" viewBox="0 0 48 40" width="40" height="34" fill="currentColor" aria-hidden="true"><path d="M0 24C0 10 8 2 20 0v7c-6 2-9 6-9 11h9v22H0V24Zm28 0C28 10 36 2 48 0v7c-6 2-9 6-9 11h9v22H28V24Z"/></svg>';
    host.innerHTML = R.items.map(function (r, i) {
      var nm = t(r.name), ini = esc2(String(nm).replace(/[^A-Za-zА-Яа-яЁёҒғ]/g, "").slice(0, 2).toUpperCase());
      var meta = [t(r.project), r.date, r.source].filter(Boolean).join(" · ");
      return '<figure class="rev" data-reveal style="--d:' + ((i % 3) * 0.08) + 's">' + Q +
        "<blockquote>" + esc2(r.text) + "</blockquote>" +
        '<figcaption><span class="rev-ava" aria-hidden="true">' + ini + '</span><div><b>' + esc2(nm) + "</b>" + (meta ? "<span>" + esc2(meta) + "</span>" : "") + "</div>" +
        (r.url ? '<a class="rev-src" href="' + esc2(r.url) + '" target="_blank" rel="noopener">' + t("Оригинал отзыва") + " ↗</a>" : "") + "</figcaption></figure>";
    }).join("");
  }
  function esc2(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* живой предпросмотр: сайт открывается прямо в рамке ноутбука или телефона */
  function initDemo(cover, p) {
    if (!cover) return;
    var phone = p.demo.device === "phone";
    var live = null;
    function fit() {
      if (!live) return;
      var w = phone ? 390 : 1280, h = phone ? 780 : 800, box = live.querySelector(".demo-fit");
      var k = Math.min(1, box.clientWidth / w);
      var fr = live.querySelector("iframe");
      fr.style.width = w + "px"; fr.style.height = h + "px"; fr.style.transform = "scale(" + k + ")";
      box.style.height = Math.round(h * k) + "px";
    }
    (function () {
      live = document.createElement("div");
      live.className = "demo " + (phone ? "demo-phone" : "demo-laptop");
      live.innerHTML = '<div class="demo-top"><span class="demo-hint">' + t("Это живой сайт: листай и нажимай") + '</span></div>' +
        '<div class="demo-dev"><div class="demo-fit"><div class="demo-load">' + t("Загрузка…") + '</div><iframe title="' + t(p.title) + '" src="' + (p.demo.embed || p.demo.url) + '" loading="eager" referrerpolicy="no-referrer" sandbox="allow-scripts allow-same-origin allow-forms allow-popups"></iframe></div></div>' + (phone ? "" : '<div class="demo-base"></div>');
      cover.classList.add("demo-on");
      cover.appendChild(live);
      live.querySelector("iframe").addEventListener("load", function () { var l = live && live.querySelector(".demo-load"); if (l) l.remove(); });
      window.addEventListener("resize", fit); fit();
    })();
  }

  /* ---------- лента стека ---------- */
  function renderTicker() {
    var tk = document.getElementById("ticker");
    if (!tk || !window.STACK) return;
    var items = window.STACK.map(function (s) { return "<span>" + t(s) + "</span>"; }).join("");
    tk.innerHTML = '<div class="stack">' + items + "</div>";
  }

  /* ---------- faq ---------- */
  function initFaq() {
    var all = document.querySelectorAll(".qa");
    all.forEach(function (qa) {
      var b = qa.querySelector("button");
      b.setAttribute("aria-expanded", qa.classList.contains("open") ? "true" : "false");
      b.addEventListener("click", function () {
        var willOpen = !qa.classList.contains("open");
        // открыт только один вопрос: остальные закрываются
        all.forEach(function (o) {
          o.classList.remove("open");
          o.querySelector("button").setAttribute("aria-expanded", "false");
        });
        if (willOpen) {
          qa.classList.add("open");
          b.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  /* ---------- сообщение об ошибке на странице: Ctrl+Enter ---------- */
  function initReport() {
    var dlg = null, lastFocus = null;
    function close() {
      if (!dlg) return;
      document.removeEventListener("keydown", onEsc, true);
      dlg.classList.remove("on");
      document.documentElement.classList.remove("rep-lock");
      var d = dlg; dlg = null;
      setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 300);
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    function onEsc(e) { if (e.key === "Escape") { e.preventDefault(); close(); } }
    function open() {
      if (dlg) return;
      var sel = "";
      try { sel = String(window.getSelection() || "").replace(/\s+/g, " ").trim().slice(0, 500); } catch (e) {}
      lastFocus = document.activeElement;
      dlg = document.createElement("div");
      dlg.className = "rep";
      dlg.setAttribute("role", "dialog");
      dlg.setAttribute("aria-modal", "true");
      dlg.setAttribute("aria-labelledby", "rep-title");
      dlg.innerHTML =
        '<div class="rep-box">' +
        '<div class="rep-head"><h2 id="rep-title">' + t("Сообщить об ошибке на странице") + '</h2>' +
        '<button type="button" class="rep-x" aria-label="' + t("Закрыть") + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>' +
        '<form class="rep-form" novalidate><div class="field"><label for="rep-text">' + t("Текст сообщения") + '*</label>' +
        '<textarea id="rep-text" rows="6" maxlength="1500"></textarea><p class="rep-err" hidden>' + t("Опишите, в чём ошибка") + '</p></div>' +
        '<button type="submit" class="btn sm">' + t("Отправить") + '</button>' +
        '<p class="rep-note">' + t("Сообщение откроется в Telegram, отправьте его там.") + "</p></form></div>";
      document.body.appendChild(dlg);
      document.documentElement.classList.add("rep-lock");
      var ta = dlg.querySelector("textarea");
      ta.value = sel ? sel + "\n---\n" : "";
      requestAnimationFrame(function () { dlg.classList.add("on"); ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); });
      document.addEventListener("keydown", onEsc, true);
      dlg.addEventListener("mousedown", function (e) { if (e.target === dlg) close(); });
      dlg.querySelector(".rep-x").addEventListener("click", close);
      ta.addEventListener("keydown", function (e) { if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); dlg.querySelector("form").requestSubmit ? dlg.querySelector("form").requestSubmit() : send(); } });
      dlg.querySelector("form").addEventListener("submit", function (e) { e.preventDefault(); send(); });
      function send() {
        var v = ta.value.trim();
        var empty = !v || v.replace(/-{3}/g, "").trim() === "";
        dlg.querySelector(".rep-err").hidden = !empty;
        if (empty) { ta.focus(); return; }
        var msg = "Ошибка на сайте gDev\n" + location.href.split("#")[0] + "\n\n" + v;
        if (navigator.clipboard) navigator.clipboard.writeText(msg).catch(function () {});
        window.open(TG + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
        close();
      }
    }
    document.addEventListener("keydown", function (e) {
      if (e.repeat || dlg || e.key !== "Enter" || !(e.ctrlKey || e.metaKey)) return;
      e.preventDefault(); open();
    });
    document.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest(".ftr-report");
      if (b) { e.preventDefault(); open(); }
    });
  }

  /* ---------- запуск ---------- */
  buildLayout();
  initMenu();
  initDrop();
  initTheme();
  initContacts();
  renderNews();
  initReport();
  initTransitions();
  renderServices();
  renderWorks();
  renderCase();
  renderReviews();
  renderTicker();
  initFaq();
  splitWords();
  // небольшая пауза, чтобы первая анимация успела проиграться после загрузки шрифтов
  var intro = document.querySelector(".intro");
  var wait = intro ? (window.matchMedia("(max-width: 680px)").matches ? 900 : 1250) : 120;
  if (intro) {
    intro.addEventListener("animationend", function (e) { if (e.animationName === "introOut") intro.remove(); });
    setTimeout(function () { if (intro.parentNode) intro.remove(); }, 4000);
  }
  var started = false;
  function startReveal() { if (started) return; started = true; setTimeout(initReveal, wait); }
  window.addEventListener("load", startReveal);
  if (document.readyState === "complete") startReveal();

  /* мягкая прокрутка колёсиком, лёгкое скольжение (только мышь/трекпад, на телефоне родная) */
  (function () {
    var target = window.scrollY, cur = target, raf = 0;
    function max() { return document.documentElement.scrollHeight - window.innerHeight; }
    function jump(y) { window.scrollTo({ top: y, left: 0, behavior: "instant" }); }
    function tick() {
      var d = target - cur;
      if (Math.abs(d) < 0.4) { cur = target; jump(cur); raf = 0; return; }
      cur += d * 0.065;
      jump(cur);
      raf = requestAnimationFrame(tick);
    }
    window.addEventListener("wheel", function (e) {
      if (e.ctrlKey || e.defaultPrevented || document.body.classList.contains("menu-open")) return;
      if (e.target.closest && e.target.closest("textarea, input, select, [data-native-scroll]")) return;
      e.preventDefault();
      if (!raf) { cur = window.scrollY; target = cur; }
      var dy = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY;
      target = Math.max(0, Math.min(max(), target + dy * 0.8));
      if (!raf) raf = requestAnimationFrame(tick);
    }, { passive: false });
    // клавиши, якоря и перетаскивание ползунка двигают страницу сами: синхронизируемся
    window.addEventListener("scroll", function () {
      if (!raf) { cur = target = window.scrollY; }
      else if (Math.abs(window.scrollY - cur) > 60) { cancelAnimationFrame(raf); raf = 0; cur = target = window.scrollY; }
    }, { passive: true });
  })();

  /* карточки проектов: наклоняются за курсором, на телефоне вращаются от свайпа вбок */
  (function () {
    var SEL = ".sc-pic", cur = null, st = null, moved = 0, raf = 0;
    function cover(el) { return el.querySelector(".cover"); }
    /* плавное следование с инерцией: значения догоняют цель каждый кадр, возврат мягче и дольше */
    var act = [], last = 0, calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function paint(c, t) {
      c.style.transform = "perspective(900px) rotateX(" + t.rx.toFixed(3) + "deg) rotateY(" + t.ry.toFixed(3) + "deg) scale(" + (1 + t.k * 0.01).toFixed(4) + ")";
      c.style.setProperty("--gx", t.gx.toFixed(1) + "%"); c.style.setProperty("--gy", t.gy.toFixed(1) + "%");
    }
    function loop(now) {
      var dt = Math.min(48, now - last); last = now; var busy = false;
      for (var i = act.length - 1; i >= 0; i--) {
        var c = act[i], t = c._t, a = calm ? 1 : 1 - Math.exp(-dt / t.tau);
        t.rx += (t.trx - t.rx) * a; t.ry += (t.try_ - t.ry) * a; t.gx += (t.tgx - t.gx) * a; t.gy += (t.tgy - t.gy) * a; t.k += (t.tk - t.k) * a;
        var near = Math.abs(t.trx - t.rx) < 0.004 && Math.abs(t.try_ - t.ry) < 0.004 && Math.abs(t.tk - t.k) < 0.004 && Math.abs(t.tgx - t.gx) < 0.2 && Math.abs(t.tgy - t.gy) < 0.2;
        if (near && t.rest) {
          c.style.transform = ""; c.style.removeProperty("--gx"); c.style.removeProperty("--gy"); c.style.removeProperty("transition");
          c.classList.remove("tilt-back"); t.on = false; act.splice(i, 1); continue;
        }
        if (!near) busy = true;
        paint(c, t);
      }
      raf = busy ? requestAnimationFrame(loop) : 0;
    }
    function aim(c, rx, ry, gx, gy, k, rest) {
      var t = c._t || (c._t = { rx: 0, ry: 0, gx: 50, gy: 50, k: 0 });
      t.trx = rx; t.try_ = ry; t.tk = k; t.rest = rest; t.tau = rest ? 150 : 85;
      if (rest) { t.tgx = t.gx; t.tgy = t.gy; } else { t.tgx = gx; t.tgy = gy; }
      if (!t.on) { t.on = true; act.push(c); c.style.setProperty("transition", "border-color .4s ease, box-shadow .3s ease", "important"); }
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
    }
    function reset(c) {
      if (!c) return;
      c.classList.remove("tilting"); c.classList.add("tilt-back");
      if (c._t && c._t.on) aim(c, 0, 0, 0, 0, 0, true);
      else { c.style.transform = ""; c.style.removeProperty("--gx"); c.style.removeProperty("--gy"); }
    }
    function move(c, e, el, drag) {
      var r = c.getBoundingClientRect();
      var px = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)), py = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
      var max = 5;
      if (drag) max *= 1.6;
      c.classList.remove("tilt-back"); c.classList.add("tilting");
      aim(c, (0.5 - py) * max, (px - 0.5) * max * 1.6, px * 100, py * 100, 1, false);
    }
    document.addEventListener("pointermove", function (e) {
      if (st && st.id === e.pointerId) {
        moved = Math.max(moved, Math.abs(e.clientX - st.x) + Math.abs(e.clientY - st.y));
        if (e.pointerType === "touch") { if (Math.abs(e.clientX - st.x) < 4) return; }
        move(st.c, e, st.el, true); return;
      }
      if (e.pointerType !== "mouse") return;
      var el = e.target.closest && e.target.closest(SEL);
      if (!el) { if (cur) { reset(cover(cur)); cur = null; } return; }
      if (cur && cur !== el) reset(cover(cur));
      cur = el; var c = cover(el); if (c) move(c, e, el, false);
    }, { passive: true });
    document.addEventListener("pointerdown", function (e) {
      var el = e.target.closest && e.target.closest(SEL);
      if (!el || (e.pointerType === "mouse" && e.button !== 0)) return;
      var c = cover(el); if (!c) return;
      st = { id: e.pointerId, x: e.clientX, y: e.clientY, el: el, c: c }; moved = 0;
    }, { passive: true });
    function up(e) {
      if (!st || st.id !== e.pointerId) return;
      var c = st.c; st = null;
      if (e.pointerType === "mouse" && cur) { return; }
      reset(c);
    }
    document.addEventListener("pointerup", up, { passive: true });
    document.addEventListener("pointercancel", up, { passive: true });
    document.addEventListener("click", function (e) {
      if (moved > 8 && e.target.closest && e.target.closest(SEL)) { e.preventDefault(); e.stopPropagation(); }
      moved = 0;
    }, true);
    document.addEventListener("dragstart", function (e) { if (e.target.closest && e.target.closest(SEL)) e.preventDefault(); });
  })();
})();

// этапы: раскрывается одна карточка, по наведению или нажатию
(function () {
  var box = document.querySelector(".steps");
  if (!box) return;
  var items = [].slice.call(box.querySelectorAll(".step"));
  function on(el) { items.forEach(function (s) { s.classList.toggle("on", s === el); }); }
  items.forEach(function (s) {
    s.addEventListener("mouseenter", function () { if (matchMedia("(hover: hover)").matches) on(s); });
    s.addEventListener("click", function () { on(s); });
  });
  on(items[0]);
})();

/* раскрывающиеся блоки «варианты сайтов / PWA»: плавная высота */
(function () {
  function init() {
    var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelectorAll("details.cat-col").forEach(function (d) {
      var sum = d.querySelector("summary"), ul = d.querySelector("ul"), run = null;
      if (!sum || !ul) return;
      sum.addEventListener("click", function (e) {
        e.preventDefault();
        if (calm) { d.open = !d.open; return; }
        if (run) run.cancel();
        var opening = !d.open;
        ul.style.overflow = "hidden";
        if (opening) { d.open = true; }
        var full = ul.scrollHeight;
        var from = opening ? 0 : ul.offsetHeight, to = opening ? full : 0;
        run = ul.animate([{ height: from + "px", opacity: opening ? 0 : 1 }, { height: to + "px", opacity: opening ? 1 : 0 }], { duration: 380, easing: "cubic-bezier(.2,.7,.2,1)" });
        run.onfinish = function () { run = null; ul.style.overflow = ""; if (!opening) d.open = false; };
        run.oncancel = function () { ul.style.overflow = ""; };
      });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();

/* новогодняя плашка со скидкой */
(function () {
  function init() {
    if (Date.now() > Date.parse("2027-01-10T23:59:59+05:00")) return; /* акция закончилась */
    /* закрытая плашка не возвращается при переходах по сайту, но появляется снова после обновления страницы */
    try {
      var nav = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
      if (nav && nav.type === "reload") sessionStorage.removeItem("gdev-promo-x");
      if (sessionStorage.getItem("gdev-promo-x")) return;
    } catch (e) {}
    var t = (window.I18N && window.I18N.t) ? window.I18N.t : function (s) { return s; };
    var bar = document.createElement("div");
    bar.className = "promo"; bar.setAttribute("role", "region"); bar.setAttribute("aria-label", t("Новогодняя скидка"));
    bar.innerHTML = '<a class="promo-in" href="/quiz"><span class="promo-eye">' + t("Новогодняя скидка") + '</span><b class="promo-pct">−20%</b><span class="promo-t">' + t("на все услуги до 10 января") + '</span><span class="promo-go">' + t("Обсудить проект") + '<i aria-hidden="true">→</i></span></a>' +
      '<button class="promo-x" type="button" aria-label="' + t("Закрыть") + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
    document.body.insertBefore(bar, document.body.firstChild);
    document.documentElement.classList.add("has-promo");
    bar.querySelector(".promo-x").addEventListener("click", function () {
      try { sessionStorage.setItem("gdev-promo-x", "1"); } catch (e) {}
      document.documentElement.classList.remove("has-promo"); bar.remove();
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();

/* крупный текст: слова загораются по мере прокрутки */
(function () {
  function init() {
    var els = document.querySelectorAll("[data-stmt]");
    if (!els.length) return;
    var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    els.forEach(function (el) {
      var text = el.textContent.trim(), accents = (el.getAttribute("data-accent") || "").toLowerCase().split("|").filter(Boolean), low = text.toLowerCase();
      var ranges = accents.map(function (a) { var s = low.indexOf(a); return s < 0 ? null : [s, s + a.length]; }).filter(Boolean);
      var pos = 0;
      el.setAttribute("aria-label", text);
      el.innerHTML = text.split(/\s+/).map(function (w) {
        var s = text.indexOf(w, pos); pos = s + w.length;
        var acc = ranges.some(function (r) { return s >= r[0] && s < r[1]; });
        return '<span class="stw' + (acc ? " acc" : "") + '" aria-hidden="true">' + w + "</span>";
      }).join(" ");
      var words = el.querySelectorAll(".stw");
      function paint() {
        var r = el.getBoundingClientRect(), vh = window.innerHeight;
        var p = calm ? 1 : (vh * 0.85 - r.top) / (r.height + vh * 0.35);
        p = Math.max(0, Math.min(1, p));
        var n = Math.round(p * words.length);
        words.forEach(function (w, i) { w.classList.toggle("on", i < n); });
      }
      window.addEventListener("scroll", paint, { passive: true });
      window.addEventListener("resize", paint);
      paint();
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();

/* время в Астане в шапке */
(function () {
  function tick() {
    var el = document.querySelector(".hdr-time b");
    if (!el) return;
    var s;
    try { s = new Intl.DateTimeFormat("ru-RU", { timeZone: "Asia/Almaty", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date()); }
    catch (e) { var d = new Date(Date.now() + new Date().getTimezoneOffset() * 60000 + 5 * 3600000); s = ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2); }
    el.textContent = s;
  }
  function init() { tick(); setInterval(tick, 15000); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
