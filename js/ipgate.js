// если IP-адрес посетителя изменился с прошлого визита, перед входом просим подтвердить, что это он
(function () {
  "use strict";
  var KEY = "gdev-ip";
  var t = window.t || function (x) { return x; };
  var el, busy;

  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  function device() {
    var u = navigator.userAgent;
    if (/iPhone/.test(u)) return "iPhone";
    if (/iPad/.test(u)) return "iPad";
    if (/Android/.test(u)) return "Android";
    if (/Windows/.test(u)) return "Windows";
    if (/Mac OS X|Macintosh/.test(u)) return "Mac";
    if (/Linux/.test(u)) return "Linux";
    return t("Неизвестно");
  }
  function browser() {
    var u = navigator.userAgent;
    if (/Instagram/.test(u)) return "Instagram";
    if (/Edg\//.test(u)) return "Edge";
    if (/OPR\/|Opera/.test(u)) return "Opera";
    if (/YaBrowser/.test(u)) return "Yandex";
    if (/Firefox|FxiOS/.test(u)) return "Firefox";
    if (/Chrome|CriOS/.test(u)) return "Chrome";
    if (/Safari/.test(u)) return "Safari";
    return t("Неизвестно");
  }

  var ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="16" height="11" rx="2"/><path d="M2 19h20"/></svg>';
  var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

  function show(ip) {
    el = document.createElement("div");
    el.className = "ipg";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.innerHTML =
      '<div class="ipg-card"><i class="ipg-grip"></i>' +
      '<div class="ipg-ico">' + ICON + '</div>' +
      '<h2>' + t("Это вы?") + '</h2>' +
      '<p>' + t("Мы заметили вход с нового IP-адреса.") + '</p>' +
      '<div class="ipg-rows">' +
      '<div><span>' + t("Устройство") + '</span><b>' + device() + '</b></div>' +
      '<div><span>' + t("Браузер") + '</span><b>' + browser() + '</b></div>' +
      '<div><span>IP</span><b>' + ip + '</b></div>' +
      '<div><span>' + t("Когда") + '</span><b>' + t("Только что") + '</b></div></div>' +
      '<div class="ipg-track"><div class="ipg-fill"></div><div class="ipg-label">' + t("Сдвиньте, чтобы подтвердить") + '</div>' +
      '<button class="ipg-knob" type="button" role="slider" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-label="' + t("Сдвиньте, чтобы подтвердить") + '">' + ARROW + '</button></div>' +
      '<div class="ipg-done">' + CHECK + '</div></div>';
    document.body.appendChild(el);
    document.documentElement.style.overflow = "hidden";
    requestAnimationFrame(function () { el.classList.add("on"); });

    var track = el.querySelector(".ipg-track"), knob = el.querySelector(".ipg-knob"), fill = el.querySelector(".ipg-fill"), label = el.querySelector(".ipg-label");
    var max = 0, x = 0, drag = false, sx = 0, target = 0, vel = 0, raf = 0, last = 0, mode = "";

    function paint(px) {
      knob.style.transition = "none"; fill.style.transition = "none";
      knob.style.transform = "translateX(" + px.toFixed(2) + "px)";
      fill.style.width = Math.max(0, px + 50).toFixed(2) + "px";
      label.style.opacity = Math.max(0, Math.min(1, 1 - px / (max * 0.6 || 1)));
      knob.setAttribute("aria-valuenow", Math.round(max ? Math.max(0, Math.min(1, px / max)) * 100 : 0));
    }
    /* один цикл анимации: за пальцем с лёгким запаздыванием, после отпускания пружина с перелётом */
    function loop(now) {
      var dt = Math.min(0.032, (now - (last || now)) / 1000 || 0.016); last = now;
      if (mode === "drag") {
        x += (target - x) * (1 - Math.pow(0.0008, dt));
      } else if (mode === "spring") {
        var f = -220 * (x - target) - 13 * vel;
        vel += f * dt; x += vel * dt;
        if (Math.abs(x - target) < 0.3 && Math.abs(vel) < 4) { x = target; mode = ""; }
      }
      paint(x);
      if (mode) raf = requestAnimationFrame(loop); else { raf = 0; last = 0; }
    }
    function run(m) { mode = m; if (!raf) { last = 0; raf = requestAnimationFrame(loop); } }

    function approve() {
      if (busy) return; busy = true;
      set(KEY, ip);
      target = max; vel = Math.max(vel, 600); run("spring");
      setTimeout(function () { el.classList.add("ok"); el.querySelector("h2").textContent = t("Подтверждено"); el.querySelector("p").textContent = t("Добро пожаловать обратно."); }, 250);
      setTimeout(function () { el.classList.add("out"); document.documentElement.style.overflow = ""; }, 1300);
      setTimeout(function () { el.remove(); }, 1650);
    }
    knob.addEventListener("pointerdown", function (e) {
      if (busy) return;
      max = track.clientWidth - 54; drag = true; sx = e.clientX - x; vel = 0;
      knob.setPointerCapture(e.pointerId); run("drag");
    });
    knob.addEventListener("pointermove", function (e) {
      if (!drag) return;
      var raw = e.clientX - sx;
      /* резиновое сопротивление за краями */
      if (raw < 0) raw = -14 * (1 - Math.exp(raw / 40));
      else if (raw > max) raw = max + 14 * (1 - Math.exp(-(raw - max) / 40));
      target = raw;
    });
    function up() {
      if (!drag) return; drag = false;
      if (x >= max * 0.9) approve(); else { target = 0; run("spring"); }
    }
    knob.addEventListener("pointerup", up);
    knob.addEventListener("pointercancel", up);
    knob.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " " || e.key === "ArrowRight") { e.preventDefault(); max = track.clientWidth - 54; approve(); }
    });
  }

  function check() {
    if (sessionStorage.getItem("gdev-ip-ok")) return;
    fetch("https://api.ipify.org?format=json", { cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        var ip = d && d.ip; if (!ip) return;
        try { sessionStorage.setItem("gdev-ip-ok", "1"); } catch (e) {}
        var last = get(KEY);
        if (!last) { set(KEY, ip); return; }
        if (last !== ip) show(ip);
      })
      .catch(function () {});
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", check); else check();
})();
