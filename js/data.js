// данные проектов. чтобы добавить скриншот, положи файл в img/ и впиши его в поле img, например img: "img/study-on.jpg"
window.PROJECTS = [
  {
    id: "study-on",
    spec: { kb: 116, req: 5 },
    demo: { url: "https://study-on.gdev.uk/", device: "laptop" },
    img: "img/study-on.jpg",
    hero: "img/study-on-case.jpg",
    points: ["Данные из карточки школы в 2ГИС", "Оформление в стиле школы", "Заявки с сайта уходят прямо в WhatsApp"],
    title: "Study On",
    type: "Сайт языковой школы",
    cat: "web",
    glyph: "S",
    c1: "#1b7a6b",
    c2: "#0b2a3d",
    featured: true,
    short: "Сайт школы английского в Астане, заявки уходят в WhatsApp.",
    desc: "Сайт школы английского языка в Астане на чистых HTML, CSS и JavaScript. Данные взяты из карточки школы в 2ГИС, оформление повторяет стиль школы, заявки с сайта отправляются прямо в WhatsApp.",
    stack: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    links: [{ label: "Открыть сайт", url: "https://study-on.gdev.uk/" }]
  },
  {
    id: "dinastiyastomclinic",
    real: true,
    reviews: "/reviews",
    spec: { kb: 135, req: 6 },
    demo: { url: "https://dinastiyastomclinic.com/", device: "laptop" },
    img: "img/dinastiyastomclinic.jpg",
    hero: "img/dinastiyastomclinic-case.jpg",
    points: ["Страницы услуг: имплантация, брекеты, лечение, ортопедия, детская стоматология", "Цены, рассрочка 0-0-24, команда и отзывы с оценками из 2ГИС", "Запись на приём и быстрая связь через WhatsApp"],
    title: "Dinastiya Stom Clinic",
    type: "Сайт стоматологии",
    cat: "web",
    glyph: "D",
    c1: "#c9a24a",
    c2: "#2a1f0b",
    featured: false,
    short: "Сайт стоматологии в Астане: услуги, цены, рассрочка и запись на приём.",
    desc: "Сайт стоматологической клиники Dinastiya Stom Clinic в Астане на чистых HTML, CSS и JavaScript. Отдельные страницы для имплантации, брекетов, лечения, ортопедии и детской стоматологии, блок с ценами и рассрочкой, команда врачей, отзывы и быстрая запись на приём. Оформление выдержано в золотых тонах логотипа клиники.",
    stack: ["HTML", "CSS", "JavaScript"],
    links: [{ label: "Открыть сайт", url: "https://dinastiyastomclinic.com/" }]
  },
  {
    id: "shawarma",
    spec: { kb: 301, req: 17 },
    demo: { url: "https://shawarma.gdev.uk/", device: "laptop" },
    img: "img/shawarma.jpg",
    hero: "img/shawarma-case.jpg",
    points: ["Меню с фильтрами и конструктор «Собери свою» с подсчётом цены", "Корзина и оформление заказа через WhatsApp", "Статус «открыто / закрыто», условия доставки и контакты"],
    title: "Шаурма Ашота",
    type: "Сайт доставки еды",
    cat: "web",
    glyph: "Ш",
    c1: "#f26a00",
    c2: "#3a1600",
    featured: false,
    short: "Сайт шаурмечной в Астане: меню, конструктор шаурмы и заказ через WhatsApp.",
    desc: "Сайт шаурмечной «Шаурма Ашота» в Астане на чистых HTML, CSS и JavaScript. Яркий главный экран, меню с фильтрами, конструктор, где гость собирает шаурму сам, корзина и оформление заказа в WhatsApp, условия доставки и контакты. Статус «открыто / закрыто» считается автоматически по часам работы.",
    stack: ["HTML", "CSS", "JavaScript"],
    links: [{ label: "Открыть сайт", url: "https://shawarma.gdev.uk/" }]
  },
  {
    id: "tasqly",
    real: true,
    spec: { kb: 411, req: 5 },
    demo: { url: "https://tasqly.gdev.uk/", embed: "https://tasqly.wsmp.workers.dev/", device: "laptop" },
    img: "img/tasqly.jpg",
    hero: "img/tasqly-case.jpg",
    points: ["Задачи, проекты, заметки, чат и диск в одном месте", "Трекер времени, календарь и ИИ-помощник сбоку", "Строгий монохром с одним лаймовым акцентом"],
    title: "Tasqly",
    type: "Рабочее пространство",
    cat: "web",
    glyph: "q",
    c1: "#a78bfa",
    c2: "#050608",
    featured: false,
    short: "Рабочее пространство для команд: задачи, заметки, чат, диск и ИИ.",
    desc: "Tasqly — рабочее пространство для команд в духе ClickUp: проекты трёх типов, задачи, заметки, чат, диск, трекер времени, календарь и ИИ-помощник в боковой панели. Строгий монохромный дизайн с одним лаймовым акцентом, лендинг с тарифами и личный кабинет.",
    stack: ["HTML", "CSS", "JavaScript", "Cloudflare Workers", "D1"],
    links: [{ label: "Открыть приложение", url: "https://tasqly.gdev.uk/" }]
  },
  {
    id: "mid-century",
    real: true,
    spec: { kb: 21, req: 2 },
    demo: { embed: "https://gdev49df.github.io/mid-century/#living", device: "laptop" },
    img: "img/mid-century.jpg",
    hero: "img/mid-century-case.jpg",
    points: ["Трёхмерная модель гостиной с кухней и подписанными точками обзора", "10 ракурсов с плавными пролётами камеры и автотуром", "Стрелки, клавиши ← / → и вращение мышью"],
    title: "Mid-Century",
    type: "3D-просмотр интерьера",
    cat: "web",
    glyph: "M",
    c1: "#d97706",
    c2: "#1c1410",
    featured: false,
    short: "3D-просмотр гостиной в стиле mid-century с плавными пролётами камеры.",
    desc: "Mid-Century — просмотр 3D-модели гостиной в стиле середины века. Камера плавно пролетает между десятью ракурсами: диван, кухня, детали интерьера. Можно включить автотур, листать стрелками и клавишами или вращать сцену мышью.",
    stack: ["HTML", "CSS", "JavaScript", "three.js"],
    links: []
  },
  {
    id: "tapty",
    real: true,
    img: "img/tapty.jpg",
    hero: "img/tapty-case.jpg",
    points: ["Подача объявления с фото и кнопка «Заполнить по фото»", "Чат с продавцом, отзывы и избранное", "Поиск по городам и районам, русский и казахский языки"],
    title: "tapty.",
    type: "Маркет объявлений",
    cat: "app",
    glyph: "t",
    c1: "#7837d4",
    c2: "#14082a",
    featured: false,
    short: "Объявления по Казахстану: сайт и приложение для телефона.",
    desc: "tapty. — объявления по Казахстану: сайт и PWA-приложение на чистых HTML, CSS и JavaScript с сервером на Cloudflare Workers и базой D1. Объявления можно искать и фильтровать по городам и районам, а своё подать с фото: нейросеть подскажет категорию, заголовок и описание. Внутри есть чат с продавцом, отзывы, избранное, русский и казахский языки.",
    stack: ["HTML", "CSS", "JavaScript", "PWA", "Cloudflare Workers", "D1"],
    links: [{ label: "Открыть приложение", url: "https://tapty.gdev.uk/" }]
  }
];

window.SERVICES = [
  { id: "landing", title: "Одностраничный лендинг", text: "Идеален для запуска продукта, акции или услуги. Конвертирует трафик в заявки.", price: 150, days: 5 },
  { id: "multi", title: "Многостраничный сайт", text: "Полноценный сайт компании с несколькими разделами. Вызывает доверие у клиентов.", price: 250, days: 7 },
  { id: "card", title: "Сайт-визитка", text: "Компактное онлайн-представительство. Подходит для специалистов и малого бизнеса.", price: 90, days: 4 },
  { id: "shop", title: "Интернет-магазин", text: "Полноценный магазин с корзиной, оплатой и каталогом. Продажи онлайн 24/7.", price: 500, days: 14 },
  { id: "pwa", title: "PWA-приложение", text: "Приложение, которое ставится на экран телефона, работает без сети и открывается как обычное.", price: 300, days: 7 },
  { id: "corp", title: "Корпоративный сайт", text: "Представительный сайт компании: услуги, команда, кейсы и контакты в одной системе.", price: 350, days: 7 }
];

window.STACK = ["HTML", "CSS", "JavaScript", "PWA", "Service Worker", "Cloudflare Workers", "D1", "GitHub Pages"];

// иконки соцсетей
(function () {
  var s = function (inner, fill) { return '<svg viewBox="0 0 24 24" width="20" height="20" ' + (fill ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"') + ">" + inner + "</svg>"; };
  window.ICONS = {
    tg: s('<path d="M21 4 3 11l6 2.2L11 20l3-4.2 5 3.7L21 4Z"/><path d="m9 13.2 12-9.2"/>'),
    ig: s('<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/>'),
    wa: s('<path d="M3.5 20.5l1.4-4.6A8.5 8.5 0 1 1 8.2 19.2l-4.7 1.3Z"/><path d="M9.2 8.8c.2 2.2 2.8 4.8 5 5l1.2-1.2-1.7-1-.8.7c-.8-.3-1.4-.9-1.7-1.7l.7-.8-1-1.7-1.7 1.7Z"/>'),
    mail: s('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>')
  };
})();

/* Отзывы клиентов о работе gDev. Формат: { name: "Имя", project: "Название проекта", text: "Текст", rating: 5, date: "Ноябрь 2026", source: "2ГИС" } */
window.REVIEWS = [
  {
    name: "Клиент",
    project: "Сайт Dinastiya Stom Clinic",
    text: "Хочу выразить искреннюю благодарность за проделанную работу, Ғалыма! Сайт компании получился именно таким, каким мы хотели его видеть: современным, стильным, удобным и профессиональным. Все пожелания были учтены, работа выполнена чётко, качественно и в оговорённые сроки. Отдельно хочется отметить ответственный подход, внимательность к деталям и умение слышать клиента. Результатом полностью довольны! Однозначно рекомендую как грамотного и надёжного специалиста. Спасибо за отличную работу. ✊🏻"
  }
];

/* Новости gDev, сверху самые новые. date: ГГГГ-ММ-ДД */
window.NEWS = [
  { date: "2026-12-05", title: "Сайт gDev в новом формате", text: "Новые страницы кейсов, комьюнити и чат gDi.", url: "/" },
  { date: "2026-12-02", title: "Условия работы на сайте", text: "Добавили страницу с общими правилами работы над проектом.", url: "/terms" },
  { date: "2026-11-28", title: "tapty. в портфолио", text: "Маркет объявлений по Казахстану: сайт и приложение для телефона.", url: "/work/tapty" }
];

/* Мероприятия. Формат: { date: "2026-12-20", time: "18:00", title: "Название", place: "Онлайн", url: "https://..." } */
window.EVENTS = [];
