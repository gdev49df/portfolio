// админка мероприятий: пароль проверяет воркер сообщества, сам пароль нигде в коде не хранится
(function () {
  "use strict";
  var API = (window.GDEV_API || "https://gdev-community.wsmp.workers.dev").replace(/\/$/, "");
  var $ = function (id) { return document.getElementById(id); };
  var token = null;
  try { token = sessionStorage.getItem("gdev-admin"); } catch (e) {}

  var ERR = { password: "Неверный пароль", slow: "Слишком много попыток, подождите 15 минут", noadmin: "Пароль на сервере ещё не задан", title: "Введите название", date: "Укажите дату", time: "Время в формате 18:00", link: "Ссылка не подходит", auth: "Сессия закончилась, войдите снова", server: "Ошибка сервера" };

  function api(method, path, data) {
    return fetch(API + path, {
      method: method,
      headers: Object.assign({ "content-type": "application/json" }, token ? { authorization: "Bearer " + token } : {}),
      body: data ? JSON.stringify(data) : undefined
    }).then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || "server"); return j; }); });
  }
  function msg(e) { return ERR[e.message] || "Нет связи с сервером"; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function show(on) { $("ad-login").hidden = on; $("ad-app").hidden = !on; if (on) load(); }

  function load() {
    api("GET", "/events").then(function (d) {
      var today = new Date().toLocaleDateString("sv-SE");
      var list = d.events.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; });
      $("ad-list").innerHTML = list.length ? list.map(function (x) {
        var when = new Date(x.date + "T12:00:00").toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" });
        return '<div class="ad-item' + (x.date < today ? " past" : "") + '"><div><b>' + esc(x.title) + "</b><span>" + esc([when, x.time, x.place].filter(Boolean).join(" · ")) + '</span></div><button type="button" class="ad-del" data-id="' + x.id + '">Удалить</button></div>';
      }).join("") : '<p class="ad-empty">Пока ничего нет</p>';
    }).catch(function () { $("ad-list").innerHTML = '<p class="ad-empty">Не удалось загрузить список</p>'; });
  }

  $("ad-login").addEventListener("submit", function (e) {
    e.preventDefault();
    $("ad-login-err").textContent = "";
    api("POST", "/admin/login", { password: $("ad-pass").value }).then(function (d) {
      token = d.token; try { sessionStorage.setItem("gdev-admin", token); } catch (x) {}
      $("ad-pass").value = ""; show(true);
    }).catch(function (x) { $("ad-login-err").textContent = msg(x); });
  });

  $("ad-form").addEventListener("submit", function (e) {
    e.preventDefault();
    $("ad-err").textContent = "";
    api("POST", "/admin/events", { title: $("ad-title").value, date: $("ad-date").value, time: $("ad-time").value, place: $("ad-place").value, url: $("ad-url").value }).then(function () {
      $("ad-form").reset(); load();
    }).catch(function (x) {
      if (x.message === "auth") { token = null; show(false); $("ad-login-err").textContent = ERR.auth; return; }
      $("ad-err").textContent = msg(x);
    });
  });

  $("ad-list").addEventListener("click", function (e) {
    var b = e.target.closest(".ad-del"); if (!b) return;
    if (!confirm("Удалить мероприятие?")) return;
    api("DELETE", "/admin/events/" + b.getAttribute("data-id")).then(load).catch(function (x) { if (x.message === "auth") { token = null; show(false); } });
  });

  $("ad-out").addEventListener("click", function () { token = null; try { sessionStorage.removeItem("gdev-admin"); } catch (e) {} show(false); });

  show(!!token);
})();
