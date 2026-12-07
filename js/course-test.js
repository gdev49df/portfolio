(function () {
  "use strict";
  var root = document.getElementById("ct");
  if (!root) return;
  var current = 0, missed = [], opts = [], locked = false;

  // Уроки курса
  var LESSONS = {
    1: 'Старт: окружение, цикл вайбкодинга, выбор бота',
    2: 'Архитектура и техническое задание',
    3: 'Сайт: интерфейс и интерактив',
    4: 'Git и публикация сайта на GitHub Pages',
    5: 'Серверная часть: Worker, база D1 и API заявок',
    6: 'Telegram-бот на Worker',
    7: 'Админ-панель',
    8: 'Автоматизация: уведомления, отчёты, внешний API',
    9: 'Тестирование, рефакторинг, исправление ошибок',
    10: 'Запуск, сдача и что дальше'
  };

  // Первый вариант в каждом вопросе — правильный. Порядок вариантов перемешивается при показе.
  var QUESTIONS = [
    {
      lesson: 1,
      text: 'Что такое вайбкодинг?',
      options: [
        'Описываешь задачу словами, ИИ пишет код, ты проверяешь результат',
        'Пишешь весь код вручную без подсказок',
        'Скачиваешь готовый сайт и меняешь в нём название'
      ],
      topic: 'как устроен вайбкодинг и цикл «задача, код, проверка, правка»'
    },
    {
      lesson: 2,
      text: 'Почему сайт на GitHub Pages сам не может хранить заявки клиентов?',
      options: [
        'Он только показывает страницы, для хранения данных нужен сервер и база',
        'GitHub запрещает формы на сайтах',
        'Заявки хранятся в самом браузере у владельца сайта'
      ],
      topic: 'из каких частей состоит проект: сайт, сервер, база'
    },
    {
      lesson: 3,
      text: 'Что значит «адаптивный» сайт?',
      options: [
        'Он подстраивается под размер экрана: телефон, планшет, компьютер',
        'Он быстро загружается',
        'Он меняет цвета каждый день'
      ],
      topic: 'адаптивная вёрстка и мобильный вид'
    },
    {
      lesson: 4,
      text: 'Что такое коммит в Git?',
      options: [
        'Сохранение изменений в истории проекта с подписью, что изменили',
        'Удаление всех файлов проекта',
        'Скачивание чужого сайта'
      ],
      topic: 'Git: коммиты, история и откат'
    },
    {
      lesson: 5,
      text: 'Для чего нужен Worker на Cloudflare?',
      options: [
        'Это код в облаке: принимает запросы с сайта и работает с базой',
        'Это программа для рисования макетов',
        'Это домен для сайта'
      ],
      topic: 'серверный код: Worker, API и база D1'
    },
    {
      lesson: 6,
      text: 'Что такое токен Telegram-бота?',
      options: [
        'Пароль от бота: его никому не показывают и не кладут в код',
        'Название бота, которое видят все',
        'Ссылка на чат с ботом'
      ],
      topic: 'создание бота и хранение токена в секретах'
    },
    {
      lesson: 7,
      text: 'Зачем админку закрывают ключом или паролем?',
      options: [
        'Чтобы чужие не увидели имена и телефоны клиентов',
        'Чтобы страница быстрее открывалась',
        'Чтобы сайт выше показывался в поиске'
      ],
      topic: 'защита админки и данные клиентов'
    },
    {
      lesson: 8,
      text: 'Что такое внешний API?',
      options: [
        'Способ получить данные или действие у чужого сервиса через запрос',
        'Программа, которую устанавливают на компьютер',
        'Другое название базы данных'
      ],
      topic: 'внешние сервисы, отчёты и обработка ошибок'
    },
    {
      lesson: 9,
      text: 'Что такое рефакторинг?',
      options: [
        'Наведение порядка в коде без изменения того, как он работает',
        'Полное удаление проекта и написание заново',
        'Добавление новых функций'
      ],
      topic: 'проверка кода, рефакторинг и поиск ошибок'
    },
    {
      lesson: 10,
      text: 'Для чего нужны логи?',
      options: [
        'Это записи о том, что происходило в программе, по ним ищут причину ошибки',
        'Это картинки для оформления сайта',
        'Это список клиентов'
      ],
      topic: 'запуск, логи и передача проекта клиенту'
    }
  ];

  QUESTIONS = QUESTIONS.concat([
    {
      lesson: 2,
      text: 'Что такое техническое задание (ТЗ)?',
      options: [
        'Описание того, что должен делать проект, до начала работы',
        'Список ошибок, найденных после запуска',
        'Пароль для входа в админку'
      ],
      topic: 'зачем нужно ТЗ перед началом работы'
    },
    {
      lesson: 4,
      text: 'Как сайт с GitHub попадает в интернет через GitHub Pages?',
      options: [
        'Ты отправляешь файлы в репозиторий, и Pages публикует их по ссылке',
        'Нужно покупать отдельный сервер',
        'Сайт открывается только с твоего компьютера'
      ],
      topic: 'публикация сайта на GitHub Pages'
    },
    {
      lesson: 5,
      text: 'Для чего нужна база данных D1?',
      options: [
        'Хранить данные: заявки, пользователей, записи',
        'Рисовать дизайн страницы',
        'Ускорять мигание курсора'
      ],
      topic: 'база данных D1 и хранение заявок'
    },
    {
      lesson: 6,
      text: 'Где безопасно хранить токен бота и другие секреты?',
      options: [
        'В Secrets на Cloudflare, а не в коде сайта',
        'В открытом файле script.js на GitHub',
        'В описании репозитория'
      ],
      topic: 'хранение секретов и токенов'
    },
    {
      lesson: 9,
      text: 'Что делать, если ИИ написал код и он не работает?',
      options: [
        'Описать ошибку или показать текст из консоли и попросить исправить',
        'Удалить проект и начать заново',
        'Ничего, код всегда работает с первого раза'
      ],
      topic: 'как искать и исправлять ошибки вместе с ИИ'
    }
  ]).sort(function (a, b) { return a.lesson - b.lesson; });

  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function start() { current = 0; missed = []; question(); }

  function question() {
    var q = QUESTIONS[current]; locked = false;
    opts = shuffle(q.options.map(function (t, i) { return { t: t, ok: i === 0 }; }));
    root.innerHTML =
      '<div class="ct-bar"><i style="width:' + (Math.max(current - 1, 0) / QUESTIONS.length * 100) + '%"></i></div>' +
      '<h2 class="ct-head">Тест на уровень</h2><p class="ct-count">Вопрос ' + (current + 1) + ' из ' + QUESTIONS.length + "</p>" +
      '<h2 class="ct-q">' + esc(q.text) + "</h2>" +
      '<div class="ct-opts">' + opts.map(function (o, i) { return '<button class="ct-opt" data-i="' + i + '"><b>' + (i + 1) + "</b><span>" + esc(o.t) + "</span></button>"; }).join("") + "</div>" +
      '<button class="ct-skip" data-i="-1">Не знаю</button>';
    root.className = "ct ct-in";
    grow(current / QUESTIONS.length * 100);
  }

  function answer(i) {
    if (locked) return; locked = true;
    var ok = i >= 0 && opts[i].ok;
    if (!ok) missed.push(current);
    var btns = root.querySelectorAll(".ct-opt");
    if (i >= 0 && btns[i]) btns[i].classList.add("picked");
    root.classList.add("ct-out");
    current++;
    setTimeout(function () { if (current < QUESTIONS.length) question(); else finish(); }, 260);
  }

  function grow(to) {
    var bar = root.querySelector(".ct-bar i");
    if (bar) { void bar.offsetWidth; requestAnimationFrame(function () { bar.style.width = to + "%"; }); }
  }
  function countUp(el, to) {
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var t0 = null;
    function tick(t) { if (t0 === null) t0 = t; var p = Math.min((t - t0) / 700, 1); el.textContent = Math.max(1, Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(tick); }
    el.textContent = "1"; requestAnimationFrame(tick);
  }

  function finish() {
    var from = missed.length ? QUESTIONS[missed[0]].lesson : 1;
    var fast = !missed.length;
    root.innerHTML =
      '<div class="ct-bar"><i style="width:100%"></i></div>' +
      '<h2 class="ct-head">Твой результат</h2>' +
      '<p class="ct-count">Верных ответов: ' + (QUESTIONS.length - missed.length) + " из " + QUESTIONS.length + "</p>" +
      '<div class="ct-num">' + from + "</div>" +
      '<h2 class="ct-q">Начинай с урока ' + from + (fast ? " в быстром темпе" : "") + "</h2>" +
      '<p class="ct-lead">' + esc(LESSONS[from]) + (fast ? ". Ты отвечаешь уверенно, поэтому можно пройти первые уроки быстро." : ". Предыдущие темы можно пройти бегло: они тебе уже знакомы.") + "</p>" +
      (missed.length ? '<p class="ct-lead">Стоит повторить:</p><ul class="ct-list">' + missed.map(function (m) { return "<li>" + esc(QUESTIONS[m].topic) + "</li>"; }).join("") + "</ul>" : "") +
      '<button class="btn ghost" id="ctAgain">Пройти заново</button>';
    root.className = "ct ct-in ct-done";
    grow(100);
    countUp(document.querySelector(".ct-num"), from);
    document.getElementById("ctAgain").addEventListener("click", intro);
  }

  function intro() {
    root.innerHTML = '<h2 class="ct-head">Определим, с чего начать</h2><p class="ct-lead">15 коротких вопросов по темам курса. Выбери один из трёх ответов; если не знаешь, нажми «Не знаю». В конце увидишь, с какого урока начинать.</p><button class="btn light" id="ctStart">Начать тест</button>';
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
