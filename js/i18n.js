// переводы интерфейса. ключ: русский текст, значение: [казахский, английский]
// язык хранится в localStorage ("gws-lang"), переключается кнопками в шапке или ссылкой ?lang=kk
(function () {
  "use strict";

  var T = {
    "Время в Астане": ["Астана уақыты", "Astana time"],
    "Что говорят клиенты": ["Клиенттер не дейді", "What clients say"],
    "Отзывы опубликованы без изменений.": ["Пікірлер өзгертусіз жарияланған.", "Reviews are published unchanged."],
    "Оригинал отзыва": ["Түпнұсқа пікір", "Original review"],
    "вёрстка": ["беттеу", "layout"],
    "логика": ["логика", "logic"],
    "приложения": ["қосымшалар", "apps"],
    "сервер": ["сервер", "server"],
    "дизайн": ["дизайн", "design"],
    "запуск": ["іске қосу", "launch"],
    "движение": ["қозғалыс", "motion"],
    "подход": ["тәсіл", "approach"],
    "Чистый код": ["Таза код", "Clean code"],
    "Многостраничный": ["Көпбетті", "Multi-page"],
    "Веб-приложение": ["Веб-қосымша", "Web app"],
    "PWA": ["PWA", "PWA"],
    "Услуги и цены": ["Қызметтер мен бағалар", "Services and prices"],
    "Обучение": ["Оқыту", "Learning"],
    "Нашли ошибку на сайте? Напишите нам": ["Сайттан қате таптыңыз ба? Бізге жазыңыз", "Found a mistake on the site? Write to us"],
    "на все услуги до 10 января": ["барлық қызметтерге, 10 қаңтарға дейін", "off all services until January 10"],
    "Новогодняя скидка": ["Жаңа жылдық жеңілдік", "New Year discount"],
    "Новогодняя скидка 30% на все услуги": ["Барлық қызметтерге 30% жаңа жылдық жеңілдік", "New Year discount: 30% off all services"],
    "15 вопросов: узнаете, с какого урока начать": ["15 сұрақ: қай сабақтан бастау керегін білесіз", "15 questions: find out which lesson to start from"],
    "Пообщайтесь с gDi": ["gDi-мен сөйлесіңіз", "Chat with gDi"],
    "Код и ИИ": ["Код және ЖИ", "Code and AI"],
    "Публикация": ["Жариялау", "Publishing"],
    "Сервер и бот": ["Сервер және бот", "Server and bot"],
    "Не знаешь, с какого урока начать, пройди короткий тест из 15 вопросов.": ["Қай сабақтан бастарыңды білмесең, 15 сұрақтан тұратын қысқа тесттен өт.", "Not sure which lesson to start with? Take a short 15-question test."],
    "Задайте вопрос": ["Сұрақ қойыңыз", "Ask a question"],
    "С какого урока начинать": ["Қай сабақтан бастау керек", "Which lesson to start with"],
    "Курсы": ["Курстар", "Courses"],
    "Курсы по вайбкодингу": ["Вайбкодинг курстары", "Vibe coding courses"],
    "Чему научитесь": ["Нені үйренесіз", "What you'll learn"],
    "С какими инструментами будете работать": ["Қандай құралдармен жұмыс істейсіз", "Tools you'll work with"],
    "О курсе: программа, цена, что получишь": ["Курс туралы: бағдарлама, баға, не аласың", "About the course: program, price, what you get"],
    "Научу делать сайты и боты с Claude": ["Claude көмегімен сайттар мен боттар жасауды үйретемін", "I'll teach you to build sites and bots with Claude"],
    "Индивидуальный курс: за 10 уроков ты сам собираешь сайт и Telegram-бота для бизнеса.": ["Жеке курс: 10 сабақта бизнеске арналған сайт пен Telegram-ботты өзің жинайсың.", "A one-on-one course: in 10 lessons you build a website and a Telegram bot for a business yourself."],
    "Пройти тест уровня": ["Деңгей тестінен өту", "Take the level test"],
    "Код пишет Claude, ты ставишь задачи и проверяешь результат. Я рядом на каждом уроке.": ["Кодты Claude жазады, сен тапсырма қойып, нәтижені тексересің. Мен әр сабақта қасыңдамын.", "Claude writes the code, you set the tasks and check the result. I'm with you in every lesson."],
    "10 индивидуальных уроков по 60 минут": ["60 минуттық 10 жеке сабақ", "10 one-on-one lessons of 60 minutes"],
    "Всё делаем на уроке вместе, без домашних заданий": ["Бәрін сабақта бірге жасаймыз, үй тапсырмасыз", "We do everything together in the lesson, no homework"],
    "Конспект и готовые запросы для Claude на каждый урок": ["Әр сабаққа конспект және Claude-қа дайын сұраныстар", "Notes and ready prompts for Claude for every lesson"],
    "За весь курс из 10 уроков": ["10 сабақтан тұратын бүкіл курс үшін", "For the whole course of 10 lessons"],
    "Подробнее о курсе": ["Курс туралы толығырақ", "More about the course"],
    "Это вы?": ["Бұл сіз бе?", "Is this you?"],
    "Мы заметили вход с нового IP-адреса.": ["Жаңа IP-мекенжайынан кіру байқалды.", "We noticed a sign-in from a new IP address."],
    "Устройство": ["Құрылғы", "Device"],
    "Браузер": ["Браузер", "Browser"],
    "Когда": ["Қашан", "When"],
    "Только что": ["Дәл қазір", "Just now"],
    "Неизвестно": ["Белгісіз", "Unknown"],
    "Сдвиньте, чтобы подтвердить": ["Растау үшін жылжытыңыз", "Slide to approve"],
    "Подтверждено": ["Расталды", "Approved"],
    "Добро пожаловать обратно.": ["Қайта қош келдіңіз.", "Welcome back."],
    "До $150": ["$150 дейін", "Up to $150"],
    "$150 – $300": ["$150 – $300", "$150 – $300"],
    "$300 – $600": ["$300 – $600", "$300 – $600"],
    "От $600": ["$600 бастап", "From $600"],
    "$300 – $500": ["$300 – $500", "$300 – $500"],
    "$500 – $900": ["$500 – $900", "$500 – $900"],
    "От $900": ["$900 бастап", "From $900"],
    "Проверьте ссылку": ["Сілтемені тексеріңіз", "Check the link"],
    "Редактировать профиль": ["Профильді өңдеу", "Edit profile"],
    "Поделиться профилем": ["Профильмен бөлісу", "Share profile"],
    "Ветки": ["Жазбалар", "Posts"],
    "Ваше имя": ["Атыңыз", "Your name"],
    "Ссылка на ваш сайт": ["Сайтыңыздың сілтемесі", "Link to your site"],
    "Расскажите о себе": ["Өзіңіз туралы жазыңыз", "Tell about yourself"],
    "Убрать фото": ["Фотоны алып тастау", "Remove photo"],
    "Сменить фото": ["Фотоны ауыстыру", "Change photo"],
    "Готово": ["Дайын", "Done"],
    "Имя": ["Аты", "Name"],
    "Имя пользователя": ["Пайдаланушы аты", "Username"],
    "Имя пользователя — это ваш логин для входа.": ["Пайдаланушы аты — кіруге арналған логиніңіз.", "Your username is also your sign-in login."],
    "Биография": ["Өмірбаян", "Bio"],
    "Здесь пока пусто.": ["Мұнда әзірге бос.", "Nothing here yet."],
    "Профиль не найден или сервер ещё не обновлён.": ["Профиль табылмады немесе сервер әлі жаңартылмаған.", "Profile not found, or the server has not been updated yet."],
    "Файл слишком большой: фото до 8 МБ, видео до 20 МБ, всего до 25 МБ": ["Файл тым үлкен: фото 8 МБ-қа, видео 20 МБ-қа, барлығы 25 МБ-қа дейін", "File too large: photos up to 8 MB, video up to 20 MB, 25 MB in total"],
    "Можно загружать только фото и видео": ["Тек фото мен видео жүктеуге болады", "Only photos and videos can be uploaded"],
    "Не больше 4 файлов": ["4 файлдан артық емес", "No more than 4 files"],
    "Фото и видео ещё не подключены на сервере": ["Серверде фото мен видео әлі қосылмаған", "Photos and videos are not enabled on the server yet"],
    "Место для файлов закончилось": ["Файлдарға орын бітті", "File storage is full"],
    "Новая публикация": ["Жаңа жарияланым", "New post"],
    "Добавить фото или видео": ["Фото немесе видео қосу", "Add photo or video"],
    "Убрать файл": ["Файлды алып тастау", "Remove file"],
    "Отмена": ["Бас тарту", "Cancel"],
    "Отправка…": ["Жіберілуде…", "Sending…"],
    "Сохранить как черновик?": ["Черновик ретінде сақтау керек пе?", "Save as draft?"],
    "Сохраните черновик, чтобы отредактировать и отправить позже.": ["Кейін өңдеп жіберу үшін черновикке сақтаңыз.", "Save a draft to edit and post it later."],
    "Фото и видео в черновик не сохраняются.": ["Фото мен видео черновикке сақталмайды.", "Photos and videos are not kept in drafts."],
    "Сохранить": ["Сақтау", "Save"],
    "Не сохранять": ["Сақтамау", "Don't save"],
    "Избранное": ["Таңдаулылар", "Saved"],
    "Копировать ссылку": ["Сілтемені көшіру", "Copy link"],
    "Ссылка скопирована": ["Сілтеме көшірілді", "Link copied"],
    "Фото в посте": ["Жазбадағы фото", "Photo in post"],
    "В избранное": ["Таңдаулыларға", "Save"],
    "Добавлено в избранное": ["Таңдаулыларға қосылды", "Added to saved"],
    "Убрано из избранного": ["Таңдаулылардан алынды", "Removed from saved"],
    "Избранное заработает после обновления сервера": ["Таңдаулылар сервер жаңартылғаннан кейін жұмыс істейді", "Saved posts will work after the server is updated"],
    "Поделиться": ["Бөлісу", "Share"],
    "Публикация": ["Жарияланым", "Post"],
    "Вся лента": ["Барлық лента", "Whole feed"],
    "В избранном пока пусто.": ["Таңдаулылар әзірге бос.", "Nothing saved yet."],
    "Пост не найден.": ["Жазба табылмады.", "Post not found."],
    "Действия с постом": ["Жазба әрекеттері", "Post actions"],
    "Копировать текст": ["Мәтінді көшіру", "Copy text"],
    "Скопировано": ["Көшірілді", "Copied"],
    "Не получилось скопировать": ["Көшіру мүмкін болмады", "Could not copy"],
    "Не интересует": ["Қызық емес", "Not interested"],
    "Скрыть пользователя": ["Пайдаланушыны жасыру", "Hide user"],
    "Пост скрыт": ["Жазба жасырылды", "Post hidden"],
    "Посты пользователя скрыты": ["Пайдаланушы жазбалары жасырылды", "User's posts hidden"],
    "Вернуть": ["Қайтару", "Undo"],
    "Показать скрытое": ["Жасырылғанды көрсету", "Show hidden"],
    "Аккаунт": ["Аккаунт", "Account"],
    "Вход": ["Кіру", "Sign in"],
    "Показать": ["Көрсету", "Show"],
    "Скрыть": ["Жасыру", "Hide"],
    "Логин: латинские буквы, цифры и _. Пароль: от 8 символов.": ["Логин: латын әріптері, сандар және _. Құпиясөз: кемінде 8 таңба.", "Login: Latin letters, digits and _. Password: at least 8 characters."],
    "Расскажите о задаче. Напишите, что хотите сделать, и я вернусь с ценой и сроком. Без посредников: вы общаетесь с тем, кто делает ваш сайт.": ["Тапсырмаңыз туралы айтыңыз. Не істегіңіз келетінін жазыңыз, мен баға мен мерзімді айтамын. Делдалсыз: сайтыңызды жасайтын адаммен тікелей сөйлесесіз.", "Tell me about your task. Write what you want to build, and I will come back with a price and a timeline. No middlemen: you talk to the person who builds your site."],
    "Листайте ↓": ["Төмен айналдырыңыз ↓", "Scroll ↓"],
    "На сайте нет рекламных трекеров и аналитики. Аккаунт нужен только для постов в комьюнити; остальные разделы работают без него и не сохраняют ваши данные на серверах.": ["Сайтта жарнамалық трекерлер мен аналитика жоқ. Аккаунт тек қауымдастықтағы жазбалар үшін керек; қалған бөлімдер онсыз жұмыс істейді және деректеріңізді серверде сақтамайды.", "The site has no advertising trackers or analytics. An account is needed only for community posts; the other sections work without it and do not store your data on servers."],
    "Аккаунты и посты в комьюнити": ["Қауымдастықтағы аккаунттар мен жазбалар", "Community accounts and posts"],
    "Для постов нужны логин и пароль, почту и телефон я не спрашиваю. Пароль хранится только в виде хеша. Логин, посты, ответы, отметки «нравится» и избранное хранятся в базе Cloudflare D1, фото и видео — в хранилище Cloudflare KV. Посты, файлы и логин видны всем, поэтому не загружайте личные документы и чужие фото без согласия. Фото профиля, имя, описание и ссылка, если вы их добавите, тоже видны всем. Черновик и список скрытых постов остаются только в вашем браузере. Для защиты от спама на время сохраняется хеш IP-адреса. Вход запоминается в браузере на 30 дней. Свой пост или весь аккаунт можно удалить на странице комьюнити.": ["Жазба қалдыру үшін логин мен құпиясөз керек, пошта мен телефон сұралмайды. Құпиясөз тек хеш түрінде сақталады. Логин, жазбалар, жауаптар, «ұнайды» белгілері мен таңдаулылар Cloudflare D1 базасында, фото мен видео Cloudflare KV қоймасында сақталады. Жазбалар, файлдар мен логин бәріне көрінеді, сондықтан жеке құжаттарды және келісімсіз өзгелердің фотосын жүктемеңіз. Профиль фотосы, аты, сипаттамасы мен сілтемесі де (қоссаңыз) бәріне көрінеді. Черновик пен жасырылған жазбалар тізімі тек браузеріңізде қалады. Спамнан қорғау үшін IP-мекенжайдың хеші уақытша сақталады. Кіру браузерде 30 күн есте сақталады. Өз жазбаңызды немесе бүкіл аккаунтты қауымдастық бетінде жоюға болады.", "Posting requires a login and password; I do not ask for email or phone. The password is stored only as a hash. Login, posts, replies, likes and saved posts are stored in a Cloudflare D1 database, photos and videos in Cloudflare KV. Posts, files and logins are public, so do not upload personal documents or other people's photos without consent. Your profile photo, name, bio and link, if you add them, are public too. Drafts and your hidden list stay in your browser only. To prevent spam a hash of your IP address is kept temporarily. Sign-in is remembered in the browser for 30 days. You can delete your post or whole account on the community page."],
    "Логин": ["Логин", "Login"],
    "Пароль": ["Құпиясөз", "Password"],
    "Войти": ["Кіру", "Sign in"],
    "Регистрация": ["Тіркелу", "Sign up"],
    "Создать аккаунт": ["Аккаунт ашу", "Create account"],
    "У меня уже есть аккаунт": ["Менде аккаунт бар", "I already have an account"],
    "Чтобы писать посты, войдите по логину и паролю.": ["Жазба қалдыру үшін логин мен құпиясөзбен кіріңіз.", "Sign in with a login and password to post."],
    "Восстановить пароль нельзя, сохраните его. Регистрируясь, вы соглашаетесь с политикой конфиденциальности.": ["Құпиясөзді қалпына келтіру мүмкін емес, сақтап қойыңыз. Тіркелу арқылы құпиялылық саясатымен келісесіз.", "Passwords cannot be recovered, so save it. By signing up you agree to the privacy policy."],
    "Посты ещё не подключены: аккаунты заработают после запуска сервера.": ["Жазбалар әлі қосылмаған: аккаунттар сервер іске қосылғаннан кейін жұмыс істейді.", "Posts are not connected yet: accounts will work once the server is running."],
    "Здесь будут посты участников.": ["Мұнда қатысушылардың жазбалары болады.", "Members' posts will appear here."],
    "Что нового?": ["Не жаңалық?", "What's new?"],
    "Опубликовать": ["Жариялау", "Post"],
    "Выйти": ["Шығу", "Sign out"],
    "Удалить аккаунт": ["Аккаунтты жою", "Delete account"],
    "Нажмите ещё раз: аккаунт и посты удалятся": ["Тағы басыңыз: аккаунт пен жазбалар жойылады", "Press again: account and posts will be deleted"],
    "только что": ["жаңа ғана", "just now"],
    "Нравится": ["Ұнайды", "Like"],
    "Ответы": ["Жауаптар", "Replies"],
    "Ваш ответ": ["Жауабыңыз", "Your reply"],
    "Ответить": ["Жауап беру", "Reply"],
    "Удалить": ["Жою", "Delete"],
    "Точно удалить?": ["Расымен жою керек пе?", "Delete for sure?"],
    "Пожаловаться": ["Шағымдану", "Report"],
    "Пока нет постов. Напишите первым.": ["Әзірге жазба жоқ. Бірінші болып жазыңыз.", "No posts yet. Be the first."],
    "Показать ещё": ["Тағы көрсету", "Show more"],
    "Не получилось загрузить посты.": ["Жазбаларды жүктеу мүмкін болмады.", "Could not load posts."],
    "Не получилось. Проверьте интернет и попробуйте ещё раз": ["Болмады. Интернетті тексеріп, қайталап көріңіз", "Something went wrong. Check your connection and try again"],
    "Логин: 3–20 символов, латинские буквы, цифры и _": ["Логин: 3–20 таңба, латын әріптері, сандар және _", "Login: 3–20 characters, Latin letters, digits and _"],
    "Пароль: от 8 до 72 символов": ["Құпиясөз: 8-ден 72 таңбаға дейін", "Password: 8 to 72 characters"],
    "Такой логин уже занят": ["Бұл логин бос емес", "This login is taken"],
    "Неверный логин или пароль": ["Логин немесе құпиясөз қате", "Wrong login or password"],
    "Слишком часто. Попробуйте чуть позже": ["Тым жиі. Сәл кейінірек көріңіз", "Too often. Try a bit later"],
    "Войдите ещё раз": ["Қайта кіріңіз", "Sign in again"],
    "Напишите текст поста": ["Жазба мәтінін жазыңыз", "Write your post"],
    "Сменить тему": ["Тақырыпты ауыстыру", "Switch theme"],
    "gDi печатает": ["gDi жазып жатыр", "gDi is typing"],
    "Комьюнити": ["Қауымдастық", "Community"],
    "Новости gDev": ["gDev жаңалықтары", "gDev news"],
    "Мероприятия": ["Іс-шаралар", "Events"],
    "AI-агент": ["AI-агент", "AI agent"],
    "Здесь новости gDev, мероприятия и способы быть на связи.": ["Мұнда gDev жаңалықтары, іс-шаралар және байланыста болу жолдары.", "gDev news, events and ways to stay in touch."],
    "Что нового на сайте и в портфолио": ["Сайт пен портфолиодағы жаңалықтар", "What's new on the site and in the portfolio"],
    "Встречи и события gDev": ["gDev кездесулері мен оқиғалары", "gDev meetups and events"],
    "Задать вопрос или предложить идею": ["Сұрақ қою немесе идея ұсыну", "Ask a question or suggest an idea"],
    "Следить за работами": ["Жұмыстарды қадағалау", "Follow the work"],
    "Что говорят заказчики": ["Тапсырыс берушілер не дейді", "What clients say"],
    "Обновления сайта и новые работы.": ["Сайт жаңартулары мен жаңа жұмыстар.", "Site updates and new work."],
    "Встречи, разборы и события gDev.": ["gDev кездесулері, талдаулары мен оқиғалары.", "gDev meetups, reviews and events."],
    "Пока нет запланированных мероприятий": ["Әзірге жоспарланған іс-шара жоқ", "No events planned yet"],
    "Когда появится дата, она будет здесь. Хотите предложить тему — напишите.": ["Күні белгілі болғанда осында шығады. Тақырып ұсынғыңыз келсе, жазыңыз.", "Dates will appear here. If you want to suggest a topic, send a message."],
    "Сайт gDev в новом формате": ["gDev сайты жаңа форматта", "The gDev site has a new format"],
    "Новые страницы кейсов, комьюнити и чат gDi.": ["Кейстердің жаңа беттері, қауымдастық және gDi чаты.", "New case pages, community and the gDi chat."],
    "Условия работы на сайте": ["Жұмыс шарттары сайтта", "Terms of work are on the site"],
    "Добавили страницу с общими правилами работы над проектом.": ["Жобамен жұмыс істеудің жалпы ережелері бар бет қосылды.", "Added a page with the general rules of working on a project."],
    "tapty. в портфолио": ["tapty. портфолиода", "tapty. added to the portfolio"],
    "Маркет объявлений по Казахстану: сайт и приложение для телефона.": ["Қазақстан бойынша хабарландыру маркеті: сайт және телефонға арналған қосымша.", "A classifieds market for Kazakhstan: website and phone app."],
    "Чат с gDi": ["gDi чаты", "Chat with gDi"],
    "Спросите про сайт, цену или срок": ["Сайт, баға немесе мерзім туралы сұраңыз", "Ask about a website, price or timeline"],
    "Сообщение": ["Хабарлама", "Message"],
    "PWA — это сайт, который ставится на экран телефона и работает как приложение. Цена от $345, срок от 7 дней.": ["PWA — телефон экранына орнатылып, қосымша сияқты жұмыс істейтін сайт. Бағасы $345 бастап, мерзімі 7 күннен бастап.", "A PWA is a website that installs to the phone screen and works like an app. From $345, from 7 days."],
    "Ориентиры по цене и сроку:": ["Баға мен мерзім бағдары:", "Starting prices and timelines:"],
    "Точную сумму назову после обсуждения.": ["Нақты соманы талқылағаннан кейін айтамын.", "The exact figure comes after we discuss."],
    "Что есть в портфолио:": ["Портфолиода не бар:", "What's in the portfolio:"],
    "Делаю на чистом HTML, CSS и JavaScript, без конструкторов. Размещаю на GitHub Pages или Cloudflare.": ["Конструкторсыз, таза HTML, CSS және JavaScript-пен жасаймын. GitHub Pages немесе Cloudflare-ге орналастырамын.", "I build with plain HTML, CSS and JavaScript, no site builders. Hosting on GitHub Pages or Cloudflare."],
    "Здравствуйте! Спросите про услуги, цены, сроки или проекты.": ["Сәлеметсіз бе! Қызметтер, бағалар, мерзімдер немесе жобалар туралы сұраңыз.", "Hello! Ask about services, prices, timelines or projects."],
    "На это у меня нет готового ответа. Напишите Ғалыму в Telegram, он ответит.": ["Бұған дайын жауабым жоқ. Ғалымға Telegram-ға жазыңыз, ол жауап береді.", "I have no ready answer to that. Message Ghalym on Telegram."],
    "Нейросеть сейчас недоступна, отвечаю по готовой базе.": ["Нейрожелі қазір қолжетімсіз, дайын база бойынша жауап беремін.", "The AI is unavailable right now, answering from the prepared base."],
    "Нейросеть может ошибаться, цену и срок уточняйте у Ғалыма.": ["Нейрожелі қателесуі мүмкін, баға мен мерзімді Ғалымнан нақтылаңыз.", "AI can make mistakes; confirm price and timeline with Ghalym."],
    "Отвечает по готовой базе о gDev: услуги, цены, сроки, проекты.": ["gDev туралы дайын база бойынша жауап береді: қызметтер, бағалар, мерзімдер, жобалар.", "Answers from a prepared gDev base: services, prices, timelines, projects."],
    "Какие у вас проекты?": ["Қандай жобаларыңыз бар?", "What projects do you have?"],
    "Что такое PWA?": ["PWA деген не?", "What is a PWA?"],
    "Как связаться?": ["Қалай байланысуға болады?", "How to contact?"],
    "Здравствуйте! Я gDi. Спросите про услуги, цены, сроки или проекты.": ["Сәлеметсіз бе! Мен gDi. Қызметтер, бағалар, мерзімдер немесе жобалар туралы сұраңыз.", "Hello! I'm gDi. Ask about services, prices, timelines or projects."],
    "Ғалым — дизайнер и разработчик из Астаны. Один исполнитель на весь проект.": ["Ғалым — Астанадан келген дизайнер және әзірлеуші. Бүкіл жобаға бір орындаушы.", "Ghalym is a designer and developer from Astana. One person for the whole project."],
    "Ғалым, gDev": ["Ғалым, gDev", "Ghalym, gDev"],
    "Подробнее обо мне": ["Мен туралы толығырақ", "More about me"],
    "Обсудим ваш проект?": ["Жобаңызды талқылаймыз ба?", "Shall we discuss your project?"],
    "Срок и цену назову заранее.": ["Мерзімі мен бағасын алдын ала айтамын.", "Timeline and price are agreed upfront."],
    "Опишите вашу задачу": ["Тапсырмаңызды сипаттаңыз", "Describe your task"],
    "Сколько стоит ваш сайт?": ["Сайтыңыз қанша тұрады?", "How much is your website?"],
    "Посчитать": ["Есептеу", "Calculate"],
    "Коротко": ["Қысқаша", "In short"],
    "Запущен": ["Іске қосылған", "Launched"],
    "Как выглядит": ["Көрінісі", "How it looks"],
    "Зависит от типа сайта и задачи. Ориентиры «от» указаны в списке услуг: например, сайт-визитка — от $70, лендинг — от $80, PWA-приложение — от $150. Точную стоимость называю после того, как обсудим проект. Быструю прикидку даёт блок оценки на этой странице.": ["Сайт түрі мен тапсырмаға байланысты. «Бастап» бағалары қызметтер тізімінде көрсетілген: мысалы, визитка сайт — $70 бастап, лендинг — $80 бастап, PWA-қосымша — $150 бастап. Нақты бағаны жобаны талқылағаннан кейін айтамын. Жылдам есепті осы беттегі бағалау блогы береді.", "It depends on the type of site and the task. Starting prices are in the services list: for example, a business card site from $70, a landing page from $80, a PWA app from $150. I give the exact price after we discuss the project. The estimate block on this page gives a quick figure."],
    /* ---------- навигация и общие элементы ---------- */
    "Главная": ["Басты бет", "Home"],
    "Услуги": ["Қызметтер", "Services"],
    "Портфолио": ["Портфолио", "Portfolio"],
    "Обо мне": ["Мен туралы", "About"],
    "Контакты": ["Байланыс", "Contacts"],
    "Обсудить проект": ["Жобаны талқылау", "Discuss a project"],
    "Обсудить проект →": ["Жобаны талқылау →", "Discuss a project →"],
    "Меню": ["Мәзір", "Menu"],
    "Закрыть": ["Жабу", "Close"],
    "Открыть меню": ["Мәзірді ашу", "Open menu"],
    "Закрыть меню": ["Мәзірді жабу", "Close menu"],
    "Основное меню": ["Негізгі мәзір", "Main menu"],
    "Разделы": ["Бөлімдер", "Sections"],
    "Язык": ["Тіл", "Language"],
    "на главную": ["басты бетке", "home"],
    "Создано": ["Жасаған", "Created by"],
    "Политика конфиденциальности": ["Құпиялылық саясаты", "Privacy policy"],
    "Делаю современные сайты для бизнеса в Казахстане и России: от первой идеи до результата, который приводит клиентов и заявки.": [
      "Қазақстан мен Ресейдегі бизнеске арналған заманауи сайттар жасаймын: алғашқы идеядан клиенттер мен өтінімдер әкелетін нәтижеге дейін.",
      "I build modern websites for businesses in Kazakhstan and Russia: from the first idea to a result that brings in clients and leads."
    ],

    /* ---------- слова на фоне заголовков ---------- */
    "Работы": ["Жұмыстар", "Work"],
    "Вопросы": ["Сұрақтар", "FAQ"],
    "Навыки": ["Дағдылар", "Skills"],
    "Этапы": ["Кезеңдер", "Steps"],
    "Квиз": ["Квиз", "Quiz"],
    "Ошибка": ["Қате", "Error"],
    "Кейс": ["Кейс", "Case"],
    "Политика": ["Саясат", "Policy"],

    /* ---------- заголовки и описания страниц ---------- */
    "gDev — сайты и игры для Telegram Mini App": ["gDev — сайттар мен Telegram Mini App ойындары", "gDev — websites and Telegram Mini App games"],
    "Дизайнер и разработчик из Астаны. Делаю сайты на чистом коде, игры для Telegram Mini App и плагины для Minecraft.": [
      "Астанадан келген дизайнер және әзірлеуші. Таза кодпен сайттар, Telegram Mini App ойындарын және Minecraft плагиндерін жасаймын.",
      "Designer and developer from Astana. I build hand-coded websites, Telegram Mini App games and Minecraft plugins."
    ],
    "Услуги — gDev": ["Қызметтер — gDev", "Services — gDev"],
    "Услуги: лендинг от $80, многостраничный сайт от $160, визитка от $60, корпоративный сайт от $160, Telegram Mini App от $150, плагин для Minecraft от $12, доработка проекта от $35.": [
      "Қызметтер: лендинг $80 бастап, көпбетті сайт $160 бастап, визитка $60 бастап, корпоративтік сайт $160 бастап, Telegram Mini App $150 бастап, Minecraft плагині $12 бастап, жобаны жетілдіру $35 бастап.",
      "Services: landing page from $80, multi-page website from $160, business card site from $60, corporate website from $160, Telegram Mini App from $150, Minecraft plugin from $12, project rework from $35."
    ],
    "Портфолио — gDev": ["Портфолио — gDev", "Portfolio — gDev"],
    "Работы gDev: сайты для бизнеса, игры для Telegram Mini App, боты и плагины для Minecraft.": [
      "gDev жұмыстары: бизнеске арналған сайттар, Telegram Mini App ойындары, боттар және Minecraft плагиндері.",
      "gDev work: business websites, Telegram Mini App games, bots and Minecraft plugins."
    ],
    "Обо мне — gDev": ["Мен туралы — gDev", "About — gDev"],
    "gDev: дизайнер и разработчик из Астаны. Делаю сайты, игры для Telegram Mini App, боты и плагины.": [
      "gDev: Астанадан келген дизайнер және әзірлеуші. Сайттар, Telegram Mini App ойындары, боттар және плагиндер жасаймын.",
      "gDev: designer and developer from Astana. I make websites, Telegram Mini App games, bots and plugins."
    ],
    "Контакты — gDev": ["Байланыс — gDev", "Contacts — gDev"],
    "Связаться с gDev: Telegram, WhatsApp, Instagram и квиз для обсуждения проекта.": [
      "gDev-мен байланысу: Telegram, WhatsApp, Instagram және жобаны талқылауға арналған квиз.",
      "Contact gDev: Telegram, WhatsApp, Instagram and a quiz to discuss your project."
    ],
    "Обсудить проект — gDev": ["Жобаны талқылау — gDev", "Discuss a project — gDev"],
    "Ответьте на несколько вопросов, и я пойму, какой сайт, приложение или плагин вам нужен.": [
      "Бірнеше сұраққа жауап беріңіз, мен сізге қандай сайт, қосымша немесе плагин керек екенін түсінемін.",
      "Answer a few questions and I will understand what kind of website, app or plugin you need."
    ],
    "Страница не найдена — gDev": ["Бет табылмады — gDev", "Page not found — gDev"],
    "Политика конфиденциальности — gDev": ["Құпиялылық саясаты — gDev", "Privacy policy — gDev"],
    "Какие данные использует сайт gDev и как они хранятся.": [
      "gDev сайты қандай деректерді пайдаланады және олар қалай сақталады.",
      "What data the gDev website uses and how it is stored."
    ],

    /* ---------- главная ---------- */
    "Веб-студия из Астаны": ["Астанадағы веб-студия", "Web studio from Astana"],
    "Разработка сайтов, которые приводят клиентов": ["Клиент әкелетін сайттарды әзірлеу", "Websites that bring in clients"],
    "приводят клиентов": ["клиент әкелетін", "bring in clients"],
    "Дизайн и разработка · Астана": ["Дизайн және әзірлеу · Астана", "Design and development · Astana"],
    "Сайты и Telegram-игры, в которые хочется возвращаться": ["Қайта оралғың келетін сайттар мен Telegram ойындары", "Websites and Telegram games you want to come back to"],
    "Делаю сайты для бизнеса в Казахстане и России. Они не только хорошо выглядят, но и работают на результат: показывают, чем вы полезны, вызывают доверие и превращают посетителей в заявки.": [
      "Қазақстан мен Ресейдегі бизнеске сайттар жасаймын. Олар тек әдемі көрінбейді, нәтиже береді: сізге не үшін керек екенін көрсетеді, сенім тудырады және келушілерді өтінімге айналдырады.",
      "I build websites for businesses in Kazakhstan and Russia. They do not just look good, they deliver results: they show how you are useful, build trust and turn visitors into leads."
    ],
    "Смотреть работы": ["Жұмыстарды көру", "View work"],
    "Написать в Telegram": ["Telegram-ға жазу", "Message on Telegram"],
    "Принимаю проекты": ["Жобаларды қабылдаймын", "Open for projects"],
    "Астана, Казахстан": ["Астана, Қазақстан", "Astana, Kazakhstan"],
    "Избранные работы": ["Таңдаулы жұмыстар", "Selected work"],
    "Сайты, игры и плагины. Нажмите на проект, чтобы открыть подробный кейс.": [
      "Сайттар, ойындар және плагиндер. Толық кейсті ашу үшін жобаны басыңыз.",
      "Websites, games and plugins. Click a project to open the full case."
    ],
    "Всё портфолио": ["Барлық портфолио", "Full portfolio"],
    "Что вам нужно сделать?": ["Сізге не жасау керек?", "What do you need built?"],
    "Выберите формат под задачу: в карточке указаны цена и сроки. Если сомневаетесь, квиз поможет определиться.": [
      "Міндетке сай формат таңдаңыз: карточкада баға мен мерзім көрсетілген. Күмәндансаңыз, квиз таңдауға көмектеседі.",
      "Pick a format for your task: each card shows the price and timing. If you are unsure, the quiz will help you decide."
    ],
    "Все услуги": ["Барлық қызметтер", "All services"],
    "Частые вопросы": ["Жиі қойылатын сұрақтар", "Frequently asked questions"],
    "Не нашли ответа? Заполните квиз или напишите в Telegram.": [
      "Жауап таппадыңыз ба? Квизді толтырыңыз немесе Telegram-ға жазыңыз.",
      "Did not find an answer? Fill in the quiz or message me on Telegram."
    ],
    "Сколько стоит сайт?": ["Сайт қанша тұрады?", "How much does a website cost?"],
    "Зависит от типа сайта и задачи. Ориентиры «от» указаны в карточках услуг: например, сайт-визитка — от $60, лендинг — от $80. Точную стоимость называю после того, как обсудим проект.": [
      "Сайт түріне және міндетке байланысты. «Бастап» бағасы қызмет карточкаларында көрсетілген: мысалы, визитка-сайт — $60 бастап, лендинг — $80 бастап. Нақты құнын жобаны талқылағаннан кейін айтамын.",
      "It depends on the type of site and the task. Starting prices are shown on the service cards: for example, a business card site from $60, a landing page from $80. I give the exact price after we discuss the project."
    ],
    "Сколько времени занимает разработка?": ["Әзірлеу қанша уақыт алады?", "How long does development take?"],
    "Сайт-визитка — от 3 дней, лендинг и Telegram Mini App — от 5, многостраничный и корпоративный сайт — от 7. Точный срок называю после обсуждения задачи.": [
      "Визитка-сайт — 3 күннен бастап, лендинг және Telegram Mini App — 5 күннен, көпбетті және корпоративтік сайт — 7 күннен. Нақты мерзімді міндетті талқылағаннан кейін айтамын.",
      "A business card site takes from 3 days, a landing page and a Telegram Mini App from 5, a multi-page or corporate site from 7. I give the exact timing after we discuss the task."
    ],
    "На чём вы делаете сайты?": ["Сайттарды немен жасайсыз?", "What do you build websites with?"],
    "На чистом HTML, CSS и JavaScript, без конструкторов. Так сайт быстро открывается и его легко менять. Размещаю на GitHub Pages или Cloudflare.": [
      "Таза HTML, CSS және JavaScript-пен, конструкторларсыз. Сайт тез ашылады және оны өзгерту оңай. GitHub Pages немесе Cloudflare-де орналастырамын.",
      "With plain HTML, CSS and JavaScript, no site builders. This way the site opens fast and is easy to change. I host it on GitHub Pages or Cloudflare."
    ],
    "Смогу ли я вносить правки по ходу работы?": ["Жұмыс барысында түзетулер енгізе аламын ба?", "Can I request changes along the way?"],
    "Да. Сначала согласуем структуру, потом внешний вид, и вы видите результат на каждом шаге.": [
      "Иә. Алдымен құрылымды, содан кейін сыртқы түрін келісеміз, сіз нәтижені әр қадамда көресіз.",
      "Yes. First we agree on the structure, then on the look, and you see the result at every step."
    ],
    "Делаете ли вы игры для Telegram?": ["Telegram үшін ойындар жасайсыз ба?", "Do you make games for Telegram?"],
    "Да, это одно из моих основных направлений. Например, Нейм-рулетка: игра внутри Telegram с рейтингом, рефералами и покупками за Stars.": [
      "Иә, бұл менің негізгі бағыттарымның бірі. Мысалы, Нейм-рулетка: рейтингі, рефералдары және Stars арқылы сатып алулары бар Telegram ішіндегі ойын.",
      "Yes, it is one of my main directions. For example, Name Roulette: a game inside Telegram with a leaderboard, referrals and purchases with Stars."
    ],
    "Как с вами связаться?": ["Сізбен қалай байланысуға болады?", "How can I contact you?"],
    "Проще всего написать в Telegram: @ddwwks или в WhatsApp: +7 775 121 32 71. Можно также пройти квиз, и я получу готовое описание вашей задачи.": [
      "Ең оңайы Telegram-ға жазу: @ddwwks немесе WhatsApp-қа: +7 775 121 32 71. Сондай-ақ квизден өтуге болады, сонда мен тапсырманың дайын сипаттамасын аламын.",
      "The easiest way is Telegram: @ddwwks or WhatsApp: +7 775 121 32 71. You can also take the quiz and I will get a ready description of your task."
    ],

    /* ---------- услуги ---------- */
    "Что я могу сделать для вас": ["Мен сіз үшін не істей аламын", "What I can do for you"],
    "Беру проект целиком: придумываю структуру, рисую дизайн, пишу код и запускаю. В карточках указаны минимальная цена и срок, точную стоимость называю после обсуждения.": [
      "Жобаны толық алам: құрылымын ойлап табамын, дизайнын салам, код жазамын және іске қосамын. Карточкаларда ең төменгі баға мен мерзім көрсетілген, нақты құнын талқылағаннан кейін айтамын.",
      "I take the project end to end: I plan the structure, design it, write the code and launch it. Cards show the minimum price and timing; I give the exact cost after we talk."
    ],
    "Как проходит работа": ["Жұмыс қалай жүреді", "How the work goes"],
    "Пять шагов от первого сообщения до запуска.": ["Алғашқы хабарламадан іске қосуға дейінгі бес қадам.", "Five steps from the first message to launch."],
    "Бриф": ["Бриф", "Brief"],
    "Вы описываете задачу, я задаю уточняющие вопросы.": ["Сіз міндетті сипаттайсыз, мен нақтылайтын сұрақтар қоям.", "You describe the task, I ask clarifying questions."],
    "Структура": ["Құрылым", "Structure"],
    "Согласуем, какие страницы и блоки нужны.": ["Қандай беттер мен блоктар керек екенін келісеміз.", "We agree on which pages and blocks are needed."],
    "Дизайн": ["Дизайн", "Design"],
    "Показываю стиль и анимации, вносим правки.": ["Стиль мен анимацияларды көрсетемін, түзетулер енгіземіз.", "I show the style and animations, we make edits."],
    "Разработка": ["Әзірлеу", "Development"],
    "Пишу код и проверяю сайт на телефоне и компьютере.": ["Код жазамын және сайтты телефон мен компьютерде тексеремін.", "I write the code and test the site on phone and desktop."],
    "Запуск": ["Іске қосу", "Launch"],
    "Размещаю сайт, подключаю домен и передаю вам доступ.": ["Сайтты орналастырамын, доменді қосамын және қолжетімділікті тапсырамын.", "I publish the site, connect the domain and hand over access."],

    "Одностраничный лендинг": ["Бір беттік лендинг", "One-page landing"],
    "Для запуска услуги, акции или продукта. Ведёт посетителя к заявке.": ["Қызметті, акцияны немесе өнімді іске қосуға арналған. Келушіні өтінімге жетелейді.", "For launching a service, promotion or product. Leads the visitor to a request."],
    "Многостраничный сайт": ["Көпбетті сайт", "Multi-page website"],
    "Полноценный сайт компании с несколькими разделами. Вызывает доверие у клиентов.": ["Бірнеше бөлімі бар компанияның толыққанды сайты. Клиенттерде сенім тудырады.", "A full company website with several sections. Builds trust with clients."],
    "Сайт-визитка": ["Визитка-сайт", "Business card site"],
    "Компактное онлайн-представительство для специалиста или малого бизнеса.": ["Маманға немесе шағын бизнеске арналған шағын онлайн-өкілдік.", "A compact online presence for a specialist or small business."],
    "Корпоративный сайт": ["Корпоративтік сайт", "Corporate website"],
    "Представительный сайт компании: услуги, команда, проекты и контакты в одной системе.": ["Компанияның көрнекті сайты: қызметтер, команда, жобалар және байланыстар бір жүйеде.", "A representative company site: services, team, projects and contacts in one system."],
    "Telegram Mini App": ["Telegram Mini App", "Telegram Mini App"],
    "Игра или приложение, которое открывается прямо в Telegram, с рейтингом и оплатой через Stars.": ["Telegram ішінде тікелей ашылатын ойын немесе қосымша, рейтингпен және Stars арқылы төлеммен.", "A game or app that opens right inside Telegram, with a leaderboard and payments via Stars."],
    "Плагин для Minecraft": ["Minecraft плагині", "Minecraft plugin"],
    "Плагин под ваш сервер на Paper: вход, модерация, проверки и другие механики.": ["Paper-дегі сервериңізге арналған плагин: кіру, модерация, тексерулер және басқа механикалар.", "A plugin for your Paper server: login, moderation, checks and other mechanics."],
    "Доработка проекта": ["Жобаны жетілдіру", "Project rework"],
    "Исправлю ошибки, обновлю дизайн или добавлю новые функции в готовый сайт, приложение или бота.": ["Қателерді түзетемін, дизайнды жаңартамын немесе дайын сайтқа, қосымшаға не ботқа жаңа функциялар қосамын.", "I fix bugs, refresh the design or add new features to an existing site, app or bot."],
    "срок обсуждается": ["мерзімі талқыланады", "timing to be discussed"],
    "Не знаете, что выбрать?": ["Нені таңдарыңызды білмейсіз бе?", "Not sure what to choose?"],
    "Ответьте на несколько вопросов, и по ответам я подскажу подходящий формат.": ["Бірнеше сұраққа жауап беріңіз, жауаптарыңыз бойынша қолайлы форматты ұсынамын.", "Answer a few questions and I will suggest a suitable format."],
    "Пройти квиз": ["Квизден өту", "Take the quiz"],

    /* ---------- портфолио и кейсы ---------- */
    "Сайты, игры, боты и плагины. Нажмите на любую работу, чтобы открыть кейс с описанием, технологиями и ссылками.": [
      "Сайттар, ойындар, боттар және плагиндер. Сипаттамасы, технологиялары және сілтемелері бар кейсті ашу үшін кез келген жұмысты басыңыз.",
      "Websites, games, bots and plugins. Click any project to open the case with a description, technologies and links."
    ],
    "Все": ["Барлығы", "All"],
    "Сайты": ["Сайттар", "Websites"],
    "Telegram": ["Telegram", "Telegram"],
    "Minecraft": ["Minecraft", "Minecraft"],
    "Нейм-рулетка": ["Нейм-рулетка", "Name Roulette"],
    "Telegram Mini App · игра": ["Telegram Mini App · ойын", "Telegram Mini App · game"],
    "Игра в Telegram: крутишь рулетку и собираешь юзернеймы.": ["Telegram-дағы ойын: рулетканы айналдырып, юзернеймдер жинайсың.", "A Telegram game: spin the roulette and collect usernames."],
    "Telegram Mini App с рулеткой юзернеймов. В игре есть рейтинг игроков, реферальная система, мини-игра «Минное поле» и покупки за Telegram Stars. Прогресс сохраняется, серверная часть работает на Cloudflare Workers и D1.": [
      "Юзернейм рулеткасы бар Telegram Mini App. Ойында ойыншылар рейтингі, реферал жүйесі, «Минное поле» шағын ойыны және Telegram Stars арқылы сатып алулар бар. Прогресс сақталады, сервер бөлігі Cloudflare Workers және D1 негізінде жұмыс істейді.",
      "A Telegram Mini App with a username roulette. The game has a player leaderboard, a referral system, a Minesweeper mini-game and purchases with Telegram Stars. Progress is saved, and the server side runs on Cloudflare Workers and D1."
    ],
    "Рейтинг игроков": ["Ойыншылар рейтингі", "Player leaderboard"],
    "Реферальная система": ["Реферал жүйесі", "Referral system"],
    "Мини-игра «Минное поле»": ["«Минное поле» шағын ойыны", "“Minefield” mini-game"],
    "Покупки за Telegram Stars": ["Telegram Stars арқылы сатып алулар", "Purchases with Telegram Stars"],
    "Сохранение прогресса на Cloudflare Workers и D1": ["Cloudflare Workers және D1 арқылы прогресті сақтау", "Progress saved with Cloudflare Workers and D1"],
    "Открыть игру": ["Ойынды ашу", "Open the game"],
    "Бот в Telegram": ["Telegram-дағы бот", "Telegram bot"],
    "Канал игры": ["Ойын арнасы", "Game channel"],

    "WardenSMP": ["WardenSMP", "WardenSMP"],
    "Сайт и магазин сервера": ["Сервердің сайты мен дүкені", "Server website and store"],
    "Сайт Minecraft-сервера с магазином, мониторингом и паспортом игрока.": ["Дүкені, мониторингі және ойыншы паспорты бар Minecraft-сервер сайты.", "A Minecraft server website with a store, monitoring and a player passport."],
    "Сайт сервера WardenSMP: каталог привилегий с корзиной и пересчётом валют, страница мониторинга онлайна, правила, программа для медиа и паспорт игрока с рейтингом по времени игры и балансу. Дизайн в фирменном синем цвете сервера, страницы переходят друг в друга плавно.": [
      "WardenSMP сервері сайты: себеті мен валюта қайта есептеуі бар привилегиялар каталогы, онлайн мониторинг беті, ережелер, медиа бағдарламасы және ойын уақыты мен баланс бойынша рейтингі бар ойыншы паспорты. Дизайн сервердің фирмалық көк түсінде, беттер бір-біріне баяу ауысады.",
      "The WardenSMP server website: a privilege catalog with a cart and currency conversion, an online monitoring page, rules, a media program and a player passport with rankings by playtime and balance. The design uses the server's signature blue, and pages transition smoothly."
    ],
    "Каталог привилегий с корзиной и пересчётом валют": ["Себеті мен валюта қайта есептеуі бар привилегиялар каталогы", "Privilege catalog with a cart and currency conversion"],
    "Страница мониторинга онлайна": ["Онлайн мониторинг беті", "Online monitoring page"],
    "Правила и программа для медиа": ["Ережелер және медиа бағдарламасы", "Rules and a media program"],
    "Паспорт игрока с рейтингом по времени игры и балансу": ["Ойын уақыты мен баланс бойынша рейтингі бар ойыншы паспорты", "Player passport with rankings by playtime and balance"],
    "Открыть сайт": ["Сайтты ашу", "Open the site"],
    "Код на GitHub": ["GitHub-тағы код", "Code on GitHub"],
    "Telegram сервера": ["Сервер Telegram-ы", "Server Telegram"],

    "Study On": ["Study On", "Study On"],
    "Сайт языковой школы": ["Тіл мектебінің сайты", "Language school website"],
    "Сайт школы английского в Астане, заявки уходят в WhatsApp.": ["Астанадағы ағылшын тілі мектебінің сайты, өтінімдер WhatsApp-қа түседі.", "Website of an English school in Astana, requests go to WhatsApp."],
    "Сайт школы английского языка в Астане на чистых HTML, CSS и JavaScript. Данные взяты из карточки школы в 2ГИС, оформление повторяет стиль школы, заявки с сайта отправляются прямо в WhatsApp.": [
      "Астанадағы ағылшын тілі мектебінің таза HTML, CSS және JavaScript-те жасалған сайты. Деректер 2ГИС-тегі мектеп карточкасынан алынған, безендіру мектеп стилін қайталайды, сайттан өтінімдер тікелей WhatsApp-қа жіберіледі.",
      "A website for an English language school in Astana in plain HTML, CSS and JavaScript. The data comes from the school's 2GIS listing, the design follows the school's style, and requests from the site go straight to WhatsApp."
    ],
    "Данные из карточки школы в 2ГИС": ["Деректер 2ГИС-тегі мектеп карточкасынан", "Data from the school's 2GIS listing"],
    "Оформление в стиле школы": ["Мектеп стиліндегі безендіру", "Design in the school's style"],
    "Заявки с сайта уходят прямо в WhatsApp": ["Сайттан өтінімдер тікелей WhatsApp-қа түседі", "Requests from the site go straight to WhatsApp"],

    "Kotiko": ["Kotiko", "Kotiko"],
    "DDX Planner": ["DDX Planner", "DDX Planner"],
    "DDX AI": ["DDX AI", "DDX AI"],
    "Приложение для iPhone": ["iPhone қолданбасы", "iPhone app"],
    "ИИ-чат": ["ЖИ-чат", "AI chat"],
    "Приложения": ["Қолданбалар", "Apps"],
    "Тёмный планировщик для iPhone: задачи, заметки, привычки и ИИ-помощник.": ["iPhone-ға арналған қараңғы жоспарлаушы: тапсырмалар, жазбалар, әдеттер және ЖИ-көмекші.", "A dark planner for iPhone: tasks, notes, habits and an AI assistant."],
    "Личный ИИ-помощник: чат с историей, проектами, фото и голосом.": ["Жеке ЖИ-көмекші: тарихы, жобалары, фотосы және дауысы бар чат.", "A personal AI assistant: a chat with history, projects, photos and voice."],
    "DDX Planner — приложение-планировщик для iPhone, которое ставится на экран «Домой» без App Store. Задачи с датами и напоминаниями, заметки, привычки, финансы и фокус-режим, голосовой ввод и ИИ-помощник, который отвечает на вопросы и узнаёт еду по фото. Есть аккаунты, тарифы Pro, Max и Ultra и работа без интернета.": ["DDX Planner — «Үй» экранына App Store-сыз орнатылатын iPhone жоспарлау қолданбасы. Күндері мен ескертулері бар тапсырмалар, жазбалар, әдеттер, қаржы және фокус-режим, дауыспен енгізу және сұрақтарға жауап беріп, тамақты фото бойынша танитын ЖИ-көмекші. Аккаунттар, Pro, Max және Ultra тарифтері мен интернетсіз жұмыс бар.", "DDX Planner is a planner app for iPhone that is added to the Home Screen without the App Store. It has tasks with dates and reminders, notes, habits, finances and a focus mode, voice input and an AI assistant that answers questions and recognizes food from photos. It has accounts, Pro, Max and Ultra plans and works offline."],
    "DDX AI — личный ИИ-ассистент в виде приложения и Telegram Mini App. Чат на любые вопросы с форматированием ответов, фото и файлами, голосовым вводом и поиском. Есть история чатов, проекты-папки, персонализация, несколько моделей, тарифы и версия для компьютера.": ["DDX AI — қолданба және Telegram Mini App түріндегі жеке ЖИ-көмекші. Кез келген сұраққа арналған чат: жауаптарды пішімдеу, фото мен файлдар, дауыспен енгізу және іздеу. Чат тарихы, жоба-қалталар, жекелендіру, бірнеше модель, тарифтер және компьютер нұсқасы бар.", "DDX AI is a personal AI assistant as an app and a Telegram Mini App. A chat for any question with formatted answers, photos and files, voice input and search. It has chat history, project folders, personalization, several models, plans and a desktop version."],
    "Задачи, заметки, привычки, финансы и фокус-режим в одном приложении": ["Тапсырмалар, жазбалар, әдеттер, қаржы және фокус-режим бір қолданбада", "Tasks, notes, habits, finances and a focus mode in one app"],
    "Голосовой ввод, напоминания и ИИ-помощник DDX AI": ["Дауыспен енгізу, ескертулер және DDX AI көмекшісі", "Voice input, reminders and the DDX AI assistant"],
    "Аккаунты, тарифы Pro, Max и Ultra, работа без интернета": ["Аккаунттар, Pro, Max және Ultra тарифтері, интернетсіз жұмыс", "Accounts, Pro, Max and Ultra plans, offline use"],
    "Чат с фото, файлами, голосом и поиском по интернету": ["Фото, файлдар, дауыс және интернеттен іздеуі бар чат", "A chat with photos, files, voice and web search"],
    "История чатов, проекты-папки, закрепление и персонализация": ["Чат тарихы, жоба-қалталар, бекіту және жекелендіру", "Chat history, project folders, pinning and personalization"],
    "Три модели на выбор, тарифы, версия для телефона и компьютера": ["Таңдауға үш модель, тарифтер, телефон және компьютер нұсқасы", "Three models to choose from, plans, a phone and desktop version"],
    "Шаурма Ашота": ["Шаурма Ашота", "Shawarma Ashota"],
    "Сайт доставки еды": ["Тамақ жеткізу сайты", "Food delivery website"],
    "Сайт шаурмечной в Астане: меню, конструктор шаурмы и заказ через WhatsApp.": ["Астанадағы шаурмахана сайты: мәзір, шаурма конструкторы және WhatsApp арқылы тапсырыс.", "A shawarma shop website in Astana: menu, a build-your-own constructor and ordering via WhatsApp."],
    "Сайт шаурмечной «Шаурма Ашота» в Астане на чистых HTML, CSS и JavaScript. Яркий главный экран, меню с фильтрами, конструктор, где гость собирает шаурму сам, корзина и оформление заказа в WhatsApp, условия доставки и контакты. Статус «открыто / закрыто» считается автоматически по часам работы.": ["Астанадағы «Шаурма Ашота» шаурмаханасының таза HTML, CSS және JavaScript-те жасалған сайты. Жарқын басты экран, сүзгілері бар мәзір, қонақ шаурманы өзі құрастыратын конструктор, себет және WhatsApp-қа тапсырыс беру, жеткізу шарттары мен байланыстар. «Ашық / жабық» күйі жұмыс уақытына қарай автоматты түрде есептеледі.", "Website of the Shawarma Ashota shop in Astana, built with plain HTML, CSS and JavaScript. It has a bright main screen, a menu with filters, a constructor where guests build their own shawarma, a cart and ordering via WhatsApp, delivery terms and contacts. The open / closed status is calculated automatically from the opening hours."],
    "Меню с фильтрами и конструктор «Собери свою» с подсчётом цены": ["Сүзгілері бар мәзір және баға есептелетін «Собери свою» конструкторы", "A menu with filters and a build-your-own constructor that calculates the price"],
    "Корзина и оформление заказа через WhatsApp": ["Себет және WhatsApp арқылы тапсырыс беру", "A cart and checkout via WhatsApp"],
    "Статус «открыто / закрыто», условия доставки и контакты": ["«Ашық / жабық» күйі, жеткізу шарттары және байланыстар", "Open / closed status, delivery terms and contacts"],
    "Dinastiya Stom Clinic": ["Dinastiya Stom Clinic", "Dinastiya Stom Clinic"],
    "Сайт стоматологии": ["Стоматология сайты", "Dental clinic website"],
    "Сайт стоматологии в Астане: услуги, цены, рассрочка и запись на приём.": ["Астанадағы стоматология сайты: қызметтер, бағалар, бөліп төлеу және қабылдауға жазылу.", "A dental clinic website in Astana: services, prices, installments and booking."],
    "Сайт стоматологической клиники Dinastiya Stom Clinic в Астане на чистых HTML, CSS и JavaScript. Отдельные страницы для имплантации, брекетов, лечения, ортопедии и детской стоматологии, блок с ценами и рассрочкой, команда врачей, отзывы и быстрая запись на приём. Оформление выдержано в золотых тонах логотипа клиники.": ["Астанадағы Dinastiya Stom Clinic стоматологиялық клиникасының таза HTML, CSS және JavaScript-те жасалған сайты. Имплантация, брекеттер, емдеу, ортопедия және балалар стоматологиясына арналған бөлек беттер, бағалар мен бөліп төлеу блогы, дәрігерлер командасы, пікірлер және қабылдауға жылдам жазылу. Дизайн клиника логотипінің алтын түстерінде жасалған.", "Website of the Dinastiya Stom Clinic dental clinic in Astana, built with plain HTML, CSS and JavaScript. It has separate pages for implants, braces, treatment, prosthetics and children's dentistry, a block with prices and installments, the team of doctors, reviews and quick booking. The design follows the golden tones of the clinic logo."],
    "Страницы услуг: имплантация, брекеты, лечение, ортопедия, детская стоматология": ["Қызмет беттері: имплантация, брекеттер, емдеу, ортопедия, балалар стоматологиясы", "Service pages: implants, braces, treatment, prosthetics, children's dentistry"],
    "Цены, рассрочка 0-0-24, команда и отзывы с оценками из 2ГИС": ["Бағалар, 0-0-24 бөліп төлеу, команда және 2ГИС бағалары бар пікірлер", "Prices, 0-0-24 installments, the team and reviews with 2GIS ratings"],
    "Запись на приём и быстрая связь через WhatsApp": ["Қабылдауға жазылу және WhatsApp арқылы жылдам байланыс", "Booking an appointment and quick contact via WhatsApp"],
    "Сайт котокафе": ["Котокафе сайты", "Cat cafe website"],
    "Сайт котокафе в Астане.": ["Астанадағы котокафе сайты.", "A website for a cat cafe in Astana."],
    "Сайт котокафе Kotiko в Астане на чистых HTML, CSS и JavaScript.": ["Астанадағы Kotiko котокафесінің таза HTML, CSS және JavaScript-те жасалған сайты.", "A website for the Kotiko cat cafe in Astana in plain HTML, CSS and JavaScript."],
    "Сайт на чистых HTML, CSS и JavaScript": ["Таза HTML, CSS және JavaScript-те жасалған сайт", "A site in plain HTML, CSS and JavaScript"],
    "Работает на собственном домене": ["Өз доменінде жұмыс істейді", "Runs on its own domain"],

    "W-плагины": ["W-плагиндер", "W-plugins"],
    "Плагины для Minecraft": ["Minecraft плагиндері", "Minecraft plugins"],
    "Набор плагинов для Paper: вход, модерация, проверка на читы.": ["Paper-ге арналған плагиндер жиынтығы: кіру, модерация, чит тексеруі.", "A set of plugins for Paper: login, moderation, cheat checks."],
    "Свои плагины для Paper в едином стиле сообщений. W-Auth отвечает за регистрацию и вход, W-ModerCommands даёт ban, mute и warn с историей наказаний в SQLite, W-Check запускает ручную проверку игрока на читы с таймером до автобана.": [
      "Хабарламалардың бірыңғай стиліндегі Paper-ге арналған өз плагиндерім. W-Auth тіркелу мен кіруге жауап береді, W-ModerCommands SQLite-тағы жаза тарихымен ban, mute және warn береді, W-Check ойыншыны чит бойынша қолмен тексеруді автобанға дейінгі таймермен іске қосады.",
      "My own plugins for Paper with a consistent message style. W-Auth handles registration and login, W-ModerCommands provides ban, mute and warn with a punishment history in SQLite, W-Check starts a manual cheat check on a player with a timer before an automatic ban."
    ],
    "W-Auth: регистрация и вход": ["W-Auth: тіркелу және кіру", "W-Auth: registration and login"],
    "W-ModerCommands: ban, mute и warn с историей в SQLite": ["W-ModerCommands: SQLite-тағы тарихы бар ban, mute және warn", "W-ModerCommands: ban, mute and warn with a history in SQLite"],
    "W-Check: ручная проверка на читы с таймером до автобана": ["W-Check: автобанға дейінгі таймері бар чит бойынша қолмен тексеру", "W-Check: manual cheat check with a timer before an automatic ban"],

    "Что внутри": ["Ішінде не бар", "What is inside"],
    "Технологии": ["Технологиялар", "Technologies"],
    "Год": ["Жыл", "Year"],
    "Предыдущий проект": ["Алдыңғы жоба", "Previous project"],
    "Нужен похожий проект?": ["Осыған ұқсас жоба керек пе?", "Need a similar project?"],
    "Расскажите о задаче, и я предложу подходящий формат и следующий шаг.": ["Міндет туралы айтыңыз, мен қолайлы формат пен келесі қадамды ұсынамын.", "Tell me about your task and I will suggest a suitable format and the next step."],
    "Тип проекта": ["Жоба түрі", "Project type"],
    "Ссылки": ["Сілтемелер", "Links"],
    "Публичной ссылки пока нет.": ["Ашық сілтеме әзірге жоқ.", "There is no public link yet."],
    "Следующий проект": ["Келесі жоба", "Next project"],
    "Открыть проект": ["Жобаны ашу", "Open project"],
    "Потрогать сайт": ["Сайтты қолмен көру", "Try the site"],
    "Это живой сайт: листай и нажимай": ["Бұл тірі сайт: айналдырып, басып көр", "This is the live site: scroll and tap"],
    "Закрыть": ["Жабу", "Close"],
    "Загрузка…": ["Жүктелуде…", "Loading…"],
    "Идеален для запуска продукта, акции или услуги. Конвертирует трафик в заявки.": ["Өнімді, акцияны немесе қызметті іске қосуға өте қолайлы. Трафикті өтінімдерге айналдырады.", "Perfect for launching a product, a promotion or a service. Turns traffic into leads."],
    "Компактное онлайн-представительство. Подходит для специалистов и малого бизнеса.": ["Ықшам онлайн-өкілдік. Мамандар мен шағын бизнеске жарайды.", "A compact online presence. Suits specialists and small businesses."],
    "Интернет-магазин": ["Интернет-дүкен", "Online store"],
    "Полноценный магазин с корзиной, оплатой и каталогом. Продажи онлайн 24/7.": ["Себеті, төлемі және каталогы бар толыққанды дүкен. Онлайн сату 24/7.", "A full store with a cart, payments and a catalog. Online sales 24/7."],
    "Представительный сайт компании: услуги, команда, кейсы и контакты в одной системе.": ["Компанияның көрнекті сайты: қызметтер, команда, кейстер және байланыстар бір жүйеде.", "A company's showcase site: services, team, cases and contacts in one system."],
    "Tasqly": ["Tasqly", "Tasqly"],
    "Рабочее пространство": ["Жұмыс кеңістігі", "Workspace"],
    "Рабочее пространство для команд: задачи, заметки, чат, диск и ИИ.": ["Командаға арналған жұмыс кеңістігі: тапсырмалар, жазбалар, чат, диск және ЖИ.", "A workspace for teams: tasks, notes, chat, disk and AI."],
    "Tasqly — рабочее пространство для команд в духе ClickUp: проекты трёх типов, задачи, заметки, чат, диск, трекер времени, календарь и ИИ-помощник в боковой панели. Строгий монохромный дизайн с одним лаймовым акцентом, лендинг с тарифами и личный кабинет.": ["Tasqly — ClickUp рухындағы командаға арналған жұмыс кеңістігі: үш түрлі жоба, тапсырмалар, жазбалар, чат, диск, уақыт трекері, күнтізбе және бүйір панельдегі ЖИ-көмекші. Бір лайм акцентті қатаң монохром дизайн, тарифтері бар лендинг және жеке кабинет.", "Tasqly is a ClickUp-style workspace for teams: three project types, tasks, notes, chat, disk, a time tracker, a calendar and an AI assistant in a side panel. A strict monochrome design with a single lime accent, a landing page with pricing and a personal dashboard."],
    "Задачи, проекты, заметки, чат и диск в одном месте": ["Тапсырмалар, жобалар, жазбалар, чат және диск бір жерде", "Tasks, projects, notes, chat and disk in one place"],
    "Трекер времени, календарь и ИИ-помощник сбоку": ["Уақыт трекері, күнтізбе және бүйірдегі ЖИ-көмекші", "Time tracker, calendar and an AI assistant on the side"],
    "Строгий монохром с одним лаймовым акцентом": ["Бір лайм акцентті қатаң монохром", "Strict monochrome with a single lime accent"],
    "Поддержка после сдачи": ["Тапсырудан кейінгі қолдау", "Support after handover"],
    "Сроки — это обещание": ["Мерзім — бұл уәде", "Deadlines are a promise"],
    "Результат, не процесс": ["Нәтиже, процесс емес", "Results, not process"],
    "Честность в деталях": ["Әр детальда адалдық", "Honesty in the details"],
    "Сайт, который продаёт": ["Сатып беретін сайт", "A site that sells"],
    "Без шаблонов": ["Шаблонсыз", "No templates"],
    "Удобно на телефоне": ["Телефонда ыңғайлы", "Easy on a phone"],
    "Анимации без лишнего": ["Артық нәрсесіз анимация", "Animations without excess"],
    "Преимущества": ["Артықшылықтар", "Advantages"],
    "Мои принципы": ["Менің қағидаларым", "My principles"],
    "Плюсы": ["Плюстер", "Pros"],
    "Принципы": ["Қағидалар", "Principles"],
    "Быстрая разработка": ["Жылдам әзірлеу", "Fast development"],
    "Лендинг от 5 дней, многостраничный — от 7. Без затяжных сроков.": ["Лендинг 5 күннен, көпбетті сайт 7 күннен. Созбай.", "A landing page from 5 days, a multi-page site from 7. No dragging on."],
    "Фокус на конверсию": ["Конверсияға бағытталған", "Focus on conversion"],
    "Каждый элемент работает на то, чтобы посетитель стал клиентом.": ["Әрбір элемент келушінің клиентке айналуына жұмыс істейді.", "Every element works to turn a visitor into a client."],
    "100% адаптив": ["100% адаптив", "100% responsive"],
    "Все сайты идеально выглядят на телефоне, планшете и компьютере.": ["Барлық сайттар телефонда, планшетте және компьютерде тамаша көрінеді.", "All sites look right on a phone, a tablet and a computer."],
    "Сроки — это обещание": ["Мерзім — бұл уәде", "Deadlines are a promise"],
    "Если договорились на дату — сдам в срок. Никаких «ещё пару дней».": ["Күнге келіссек — уақытында тапсырамын. «Тағы бір-екі күн» болмайды.", "If we agree on a date, I deliver on it. No “just a couple more days”."],
    "Результат, не процесс": ["Нәтиже, процесс емес", "Results, not process"],
    "Сайт должен приносить заявки, а не просто красиво выглядеть.": ["Сайт тек әдемі көрінбей, өтінім әкелуі керек.", "A site should bring in leads, not just look good."],
    "Честность в деталях": ["Әр детальда адалдық", "Honesty in the details"],
    "Говорю о рисках заранее. Цена не растёт в процессе без причины.": ["Тәуекелдер туралы алдын ала айтамын. Баға себепсіз өспейді.", "I talk about risks up front. The price doesn't grow without a reason."],
    "Поддержка после сдачи": ["Тапсырудан кейінгі қолдау", "Support after handover"],
    "Помогаю разобраться с сайтом. Не исчезаю после оплаты.": ["Сайтты түсінуге көмектесемін. Төлемнен кейін жоғалмаймын.", "I help you get to grips with the site. I don't vanish after payment."],
    "Вы описываете задачу, я задаю уточняющие вопросы. Разбираем цели сайта, аудиторию и примеры, которые вам нравятся. Обычно хватает одного созвона или переписки в Telegram.": ["Тапсырманы сіз сипаттайсыз, мен нақтылау сұрақтарын қоямын. Сайттың мақсатын, аудиторияны және ұнайтын мысалдарды талқылаймыз. Әдетте бір қоңырау немесе Telegram-дағы жазысу жеткілікті.", "You describe the task and I ask follow-up questions. We go over the goals of the site, the audience and examples you like. One call or a chat in Telegram is usually enough."],
    "Согласуем, какие страницы и блоки нужны. Собираю схему сайта и текстовый каркас: вы видите скелет заранее и говорите, что добавить или убрать.": ["Қандай беттер мен блоктар керек екенін келісеміз. Сайт сызбасы мен мәтін қаңқасын жинаймын: сіз қаңқаны алдын ала көріп, нені қосу немесе алып тастауды айтасыз.", "We agree on which pages and blocks are needed. I build a site map and a text outline: you see the skeleton in advance and tell me what to add or remove."],
    "Показываю стиль и анимации, вносим правки. Вы смотрите живой макет на телефоне и компьютере, и мы дорабатываем детали, пока результат не понравится.": ["Стиль мен анимацияны көрсетемін, түзетулер енгіземіз. Сіз тірі макетті телефонда және компьютерде қарайсыз, нәтиже ұнағанша детальдарды жетілдіреміз.", "I show the style and animations and we make edits. You look at a live mockup on a phone and a computer, and we refine the details until you like the result."],
    "Пишу код и проверяю сайт на телефоне и компьютере. Подключаю формы, заявки в Telegram или WhatsApp, ускоряю загрузку и настраиваю основы для поиска.": ["Код жазамын және сайтты телефонда мен компьютерде тексеремін. Формаларды, Telegram немесе WhatsApp-қа өтінімдерді қосамын, жүктелуді жылдамдатамын және іздеуге арналған негіздерді баптаймын.", "I write the code and test the site on a phone and a computer. I connect forms and leads to Telegram or WhatsApp, speed up loading and set up the search basics."],
    "Размещаю сайт, подключаю домен и передаю вам доступ. Объясняю, как всё устроено, и остаюсь на связи, если понадобится правка или помощь после сдачи.": ["Сайтты орналастырамын, доменді қосамын және сізге қолжетімділік беремін. Бәрі қалай жұмыс істейтінін түсіндіремін және түзету немесе тапсырудан кейінгі көмек керек болса, байланыста боламын.", "I publish the site, connect the domain and give you access. I explain how everything works and stay in touch in case you need a fix or help after handover."],
    "Есть задача? Давайте обсудим": ["Тапсырма бар ма? Талқылайық", "Got a task? Let's talk"],
    "Связаться": ["Байланысу", "Get in touch"],
    "Сайты, которые приводят клиентов": ["Клиент әкелетін сайттар", "Websites that bring in clients"],
    "Каждый проект открывается в живом окне. У каждого указан вес первой загрузки.": ["Әр жоба тірі терезеде ашылады. Әрқайсысында алғашқы жүктеу салмағы көрсетілген.", "Every project opens in a live window. Each one lists its first-load weight."],
    "Выберите формат под задачу: в строке указаны цена и сроки. Если сомневаетесь, квиз поможет определиться.": ["Тапсырмаға формат таңдаңыз: жолда баға мен мерзім көрсетілген. Күмәніңіз болса, квиз таңдауға көмектеседі.", "Pick a format for your task: each row shows the price and timeline. If you are unsure, the quiz will help."],
    "Беру проект целиком: придумываю структуру, рисую дизайн, пишу код и запускаю. В строках указаны минимальная цена и срок, точную стоимость называю после обсуждения.": ["Жобаны толық аламын: құрылымын ойлап табамын, дизайнын сызамын, код жазамын және іске қосамын. Жолдарда ең төмен баға мен мерзім көрсетілген, нақты құнын талқылаудан кейін айтамын.", "I take the project end to end: I plan the structure, design it, write the code and launch it. Rows show the minimum price and timeline; I quote the exact cost after we talk."],
    "Напишите в Telegram или WhatsApp либо ответьте на несколько вопросов в квизе. Я получу готовое описание проекта и отвечу по делу.": ["Telegram немесе WhatsApp-қа жазыңыз не квизде бірнеше сұраққа жауап беріңіз. Мен дайын жоба сипаттамасын алып, нақты жауап беремін.", "Message me on Telegram or WhatsApp, or answer a few questions in the quiz. I will get a ready project brief and reply to the point."],
    "Сайты, Telegram Mini App, боты": ["Сайттар, Telegram Mini App, боттар", "Websites, Telegram Mini Apps, bots"],
    "КБ": ["КБ", "KB"],
    "Проекты": ["Жобалар", "Projects"],
    "Экран живой: листайте и нажимайте. Рамку можно потянуть.": ["Экран тірі: айналдырып, басып көріңіз. Жақтауды тартуға болады.", "The screen is live: scroll and click. You can drag the frame."],
    "Вес первой загрузки": ["Алғашқы жүктеу салмағы", "First-load weight"],
    "Запросов": ["Сұраныстар", "Requests"],
    "Стек": ["Стек", "Stack"],
    "Открыть кейс": ["Кейсті ашу", "Open case"],
    "проектов": ["жоба", "projects"],
    "Паспорт проекта": ["Жоба паспорты", "Project passport"],
    "Тип": ["Түрі", "Type"],
    "Адаптив": ["Адаптив", "Responsive"],
    "Телефон, планшет, компьютер": ["Телефон, планшет, компьютер", "Phone, tablet, computer"],
    "Другие проекты": ["Басқа жобалар", "Other projects"],
    "Нажмите на любую работу, чтобы открыть кейс: описание, стек и живой сайт.": ["Кейсті ашу үшін кез келген жұмысты басыңыз: сипаттама, стек және тірі сайт.", "Click any project to open the case: description, stack and the live site."],
    "Два формата работы": ["Жұмыстың екі форматы", "Two ways to work"],
    "Сайт приводит клиентов, приложение удерживает их. Можно взять что-то одно или оба сразу.": ["Сайт клиент әкеледі, қосымша оларды ұстап тұрады. Біреуін немесе екеуін бірден алуға болады.", "A website brings clients, an app keeps them. Take one or both."],
    "Сайты и PWA-приложения": ["Сайттар мен PWA-қосымшалар", "Websites and PWA apps"],
    "Сайты и PWA-приложения на чистом коде": ["Таза кодта жазылған сайттар мен PWA-қосымшалар", "Websites and PWA apps in clean code"],
    "Делаю сайты для бизнеса и приложения, которые ставятся на экран телефона и открываются как обычные. Дизайн и разработка у одного человека, без конструкторов и шаблонов.": ["Бизнеске арналған сайттар мен телефон экранына орнатылатын, әдеттегідей ашылатын қосымшалар жасаймын. Дизайн мен әзірлеу бір адамда, конструкторларсыз және үлгілерсіз.", "I build websites for businesses and apps that install on the phone screen and open like regular ones. Design and development by one person, no builders or templates."],
    "Визитки, лендинги, многостраничные и корпоративные сайты, интернет-магазины. Быстро открываются, хорошо выглядят на телефоне и собирают заявки.": ["Визиткалар, лендингтер, көп беттік және корпоративтік сайттар, интернет-дүкендер. Тез ашылады, телефонда жақсы көрінеді және өтінімдер жинайды.", "Business cards, landing pages, multi-page and corporate sites, online stores. They load fast, look good on a phone and collect leads."],
    "Приложение, которое ставится на главный экран и открывается как обычное: без магазина приложений, с офлайн-режимом и уведомлениями.": ["Басты экранға орнатылатын және әдеттегідей ашылатын қосымша: қосымшалар дүкенінсіз, офлайн режимімен және хабарландырулармен.", "An app that installs on the home screen and opens like a regular one: no app store, with offline mode and notifications."],
    "PWA-приложения": ["PWA-қосымшалар", "PWA apps"],
    "Заявки в Telegram и WhatsApp": ["Telegram және WhatsApp-қа өтінімдер", "Leads to Telegram and WhatsApp"],
    "Основы для поиска": ["Іздеу жүйесіне арналған негіздер", "Search basics"],
    "Размещение и домен": ["Орналастыру және домен", "Hosting and domain"],
    "Установка на экран": ["Экранға орнату", "Install on the screen"],
    "Работает без сети": ["Желісіз жұмыс істейді", "Works offline"],
    "Уведомления": ["Хабарландырулар", "Notifications"],
    "Один код для iPhone, Android и компьютера": ["iPhone, Android және компьютерге арналған бір код", "One codebase for iPhone, Android and desktop"],
    "Все варианты": ["Барлық нұсқалар", "All options"],
    "Что даёт PWA": ["PWA не береді", "What PWA gives you"],
    "Один код вместо трёх приложений: сайт, который ведёт себя как приложение.": ["Үш қосымша орнына бір код: қосымшадай әрекет ететін сайт.", "One codebase instead of three apps: a website that behaves like an app."],
    "Устанавливается": ["Орнатылады", "Installs"],
    "Иконка на главном экране, без App Store и Google Play.": ["Басты экрандағы белгіше, App Store және Google Play-сіз.", "An icon on the home screen, no App Store or Google Play."],
    "Нужные данные хранятся на телефоне, интерфейс открывается даже без интернета.": ["Қажетті деректер телефонда сақталады, интерфейс интернетсіз де ашылады.", "Needed data is stored on the phone, the interface opens even without internet."],
    "Присылает уведомления": ["Хабарландыру жібереді", "Sends notifications"],
    "Напоминания и новости клиентам. На iPhone работают после установки на экран.": ["Клиенттерге еске салулар мен жаңалықтар. iPhone-да экранға орнатқаннан кейін жұмыс істейді.", "Reminders and news for clients. On iPhone they work after installing to the home screen."],
    "Обновляется сразу": ["Бірден жаңарады", "Updates instantly"],
    "Правки появляются у всех без ожидания проверки в магазине.": ["Өзгерістер дүкеннің тексеруін күтпей, бәрінде бірден шығады.", "Changes reach everyone without waiting for store review."],
    "Примерная стоимость за минуту": ["Шамамен құны бір минутта", "A rough price in a minute"],
    "Что нужно сделать": ["Не істеу керек", "What do you need"],
    "Например: сайт для барбершопа с онлайн-записью и заявками в WhatsApp": ["Мысалы: онлайн-жазылуы және WhatsApp-қа өтінімдері бар барбершоп сайты", "For example: a barbershop site with online booking and WhatsApp requests"],
    "Лендинг для барбершопа с онлайн-записью": ["Онлайн-жазылуы бар барбершопқа лендинг", "Barbershop landing page with online booking"],
    "PWA-приложение для записи клиентов с уведомлениями": ["Хабарландыруы бар клиенттерді жазуға арналған PWA-қосымша", "PWA app for booking clients with notifications"],
    "Интернет-магазин с онлайн-оплатой": ["Онлайн-төлемі бар интернет-дүкен", "Online store with online payment"],
    "Оценить стоимость": ["Құнын бағалау", "Estimate the price"],
    "Опишите проект слева, и здесь появится ориентир по цене и срокам.": ["Жобаны сол жақта сипаттаңыз, мұнда баға мен мерзім бағдары шығады.", "Describe the project on the left and a price and time estimate will appear here."],
    "Опишите проект хотя бы в нескольких словах.": ["Жобаны кем дегенде бірнеше сөзбен сипаттаңыз.", "Describe the project in at least a few words."],
    "Я оцениваю только сайты и PWA-приложения. Опишите, что нужно сделать на сайте или в приложении.": ["Мен тек сайттар мен PWA-қосымшаларды бағалаймын. Сайтта немесе қосымшада не істеу керегін сипаттаңыз.", "I only estimate websites and PWA apps. Describe what you need on a site or in an app."],
    "Считаю…": ["Есептеп жатырмын…", "Calculating…"],
    "Ориентир": ["Бағдар", "Estimate"],
    "ориентир": ["бағдар", "estimate"],
    "Расчёт по прайсу": ["Прайс бойынша есеп", "Price list estimate"],
    "Срок": ["Мерзімі", "Time"],
    "Обсудить в Telegram": ["Telegram-да талқылау", "Discuss in Telegram"],
    "Здравствуйте! Хочу заказать:": ["Сәлеметсіз бе! Тапсырыс бергім келеді:", "Hello! I want to order:"],
    "Это ориентир, не оферта. Точную цену назову после обсуждения.": ["Бұл бағдар, оферта емес. Нақты бағаны талқылаудан кейін айтамын.", "This is an estimate, not an offer. I'll give the exact price after we talk."],
    "Цена зависит от объёма текстов, дизайна и числа страниц.": ["Баға мәтін көлеміне, дизайнға және беттер санына байланысты.", "The price depends on the amount of text, design and number of pages."],
    "Админ-панель": ["Админ-панель", "Admin panel"],
    "Анимации": ["Анимациялар", "Animations"],
    "Дополнительный язык": ["Қосымша тіл", "Extra language"],
    "ИИ-помощник": ["ЖИ-көмекші", "AI assistant"],
    "Личный кабинет и вход": ["Жеке кабинет және кіру", "Account and sign-in"],
    "Онлайн-запись": ["Онлайн-жазылу", "Online booking"],
    "Онлайн-оплата": ["Онлайн-төлем", "Online payment"],
    "Сложный дизайн и анимации": ["Күрделі дизайн және анимациялар", "Complex design and animations"],
    "SEO-основы": ["SEO негіздері", "SEO basics"],
    "Push-уведомления": ["Push-хабарландырулар", "Push notifications"],
    "PWA-приложение": ["PWA-қосымша", "PWA app"],
    "Интерфейс": ["Интерфейс", "Interface"],
    "Манифест и установка": ["Манифест және орнату", "Manifest and install"],
    "Офлайн-режим": ["Офлайн режим", "Offline mode"],
    "Домен и SSL": ["Домен және SSL", "Domain and SSL"],
    "Сервер и запуск": ["Сервер және іске қосу", "Server and launch"],
    "Варианты сайтов": ["Сайт нұсқалары", "Website options"],
    "Двенадцать форматов, из них собирается почти любой проект.": ["Он екі формат, олардан кез келген жоба құралады.", "Twelve formats that cover almost any project."],
    "Варианты PWA-приложений": ["PWA-қосымша нұсқалары", "PWA app options"],
    "Одиннадцать форматов. Всё работает на iPhone, Android и компьютере.": ["Он бір формат. Бәрі iPhone, Android және компьютерде жұмыс істейді.", "Eleven formats. All work on iPhone, Android and desktop."],
    "Не нашли свой формат? Опишите задачу, подберём или соберём из этих частей.": ["Өз форматыңызды таппадыңыз ба? Тапсырманы сипаттаңыз, таңдаймыз немесе осы бөліктерден құраймыз.", "Didn't find your format? Describe the task and we'll pick one or combine these parts."],
    "Лендинг": ["Лендинг", "Landing page"],
    "Сайт услуг": ["Қызметтер сайты", "Services site"],
    "Сайт-портфолио": ["Портфолио-сайт", "Portfolio site"],
    "Каталог или меню": ["Каталог немесе мәзір", "Catalog or menu"],
    "Сайт с онлайн-записью": ["Онлайн-жазылуы бар сайт", "Site with online booking"],
    "Сайт мероприятия или курса": ["Іс-шара немесе курс сайты", "Event or course site"],
    "Блог или база знаний": ["Блог немесе білім базасы", "Blog or knowledge base"],
    "Сайт школы или клуба": ["Мектеп немесе клуб сайты", "School or club site"],
    "Один экран о вас: услуги, контакты, карта": ["Сіз туралы бір экран: қызметтер, байланыс, карта", "One screen about you: services, contacts, map"],
    "Одна страница под услугу или акцию с формой заявки": ["Қызмет немесе акцияға арналған өтінім формасы бар бір бет", "One page for a service or promo with a request form"],
    "Страница на каждую услугу: клиника, салон, мастерская": ["Әр қызметке бір бет: клиника, салон, шеберхана", "A page for each service: clinic, salon, workshop"],
    "О компании, команда, кейсы, новости": ["Компания туралы, команда, кейстер, жаңалықтар", "About the company, team, cases, news"],
    "Несколько разделов с общей навигацией": ["Ортақ навигациясы бар бірнеше бөлім", "Several sections with shared navigation"],
    "Работы, процесс и отзывы для студий и фрилансеров": ["Студиялар мен фрилансерлерге арналған жұмыстар, процесс және пікірлер", "Work, process and reviews for studios and freelancers"],
    "Позиции с фильтрами и заказом в WhatsApp": ["Сүзгілері бар және WhatsApp-қа тапсырыс беретін позициялар", "Items with filters and ordering via WhatsApp"],
    "Корзина, оплата и личный кабинет покупателя": ["Себет, төлем және сатып алушының жеке кабинеті", "Cart, payment and a customer account"],
    "Выбор времени, подтверждение и напоминание": ["Уақытты таңдау, растау және еске салу", "Time selection, confirmation and a reminder"],
    "Программа, спикеры и регистрация": ["Бағдарлама, спикерлер және тіркеу", "Program, speakers and registration"],
    "Статьи, рубрики и поиск": ["Мақалалар, айдарлар және іздеу", "Articles, categories and search"],
    "Расписание, преподаватели и заявки": ["Кесте, оқытушылар және өтінімдер", "Schedule, teachers and requests"],
    "PWA-версия вашего сайта": ["Сайтыңыздың PWA-нұсқасы", "PWA version of your site"],
    "Установка на экран и офлайн-режим для готового сайта": ["Дайын сайтқа арналған экранға орнату және офлайн режим", "Install to screen and offline mode for an existing site"],
    "Приложение для записи": ["Жазылуға арналған қосымша", "Booking app"],
    "Клиенты записываются и получают напоминания": ["Клиенттер жазылады және еске салу алады", "Clients book and get reminders"],
    "Каталог и заказы": ["Каталог және тапсырыстар", "Catalog and orders"],
    "Меню, корзина и статус заказа": ["Мәзір, себет және тапсырыс күйі", "Menu, cart and order status"],
    "Личный кабинет": ["Жеке кабинет", "Account area"],
    "Вход, профиль и история": ["Кіру, профиль және тарих", "Sign-in, profile and history"],
    "Задачи, заметки и чат, как в Tasqly": ["Tasqly сияқты тапсырмалар, жазбалар және чат", "Tasks, notes and chat, like in Tasqly"],
    "ИИ-ассистент": ["ЖИ-ассистент", "AI assistant"],
    "Чат с историей и голосовым вводом, как в DDX AI": ["DDX AI сияқты тарихы және дауыспен енгізуі бар чат", "Chat with history and voice input, like in DDX AI"],
    "Приложение для сотрудников": ["Қызметкерлерге арналған қосымша", "App for employees"],
    "График, чек-листы и отчёты, работает без сети": ["График, чек-парақтар және есептер, желісіз жұмыс істейді", "Schedule, checklists and reports, works offline"],
    "Трекер или дневник": ["Трекер немесе күнделік", "Tracker or journal"],
    "Привычки, расходы и заметки, данные хранятся в телефоне": ["Әдеттер, шығындар және жазбалар, деректер телефонда сақталады", "Habits, expenses and notes, data stays on the phone"],
    "Образовательное приложение": ["Білім беру қосымшасы", "Learning app"],
    "Уроки, тесты и прогресс, доступны офлайн": ["Сабақтар, тесттер және прогресс, офлайн қолжетімді", "Lessons, tests and progress, available offline"],
    "Приложение клуба или сообщества": ["Клуб немесе қауымдастық қосымшасы", "Club or community app"],
    "События, участники и уведомления": ["Оқиғалар, қатысушылар және хабарландырулар", "Events, members and notifications"],
    "Меню и бонусы по QR": ["QR бойынша мәзір және бонустар", "Menu and bonuses via QR"],
    "Гость сканирует код и получает меню, купоны и бонусы": ["Қонақ кодты сканерлеп, мәзір, купондар және бонустар алады", "The guest scans a code and gets the menu, coupons and bonuses"],
    "Приложение, которое ставится на экран телефона, работает без сети и открывается как обычное.": ["Телефон экранына орнатылатын, желісіз жұмыс істейтін және әдеттегідей ашылатын қосымша.", "An app that installs on the phone screen, works offline and opens like a regular one."],
    "Приложение, которое ставится на экран телефона": ["Телефон экранына орнатылатын қосымша", "An app that installs on the phone screen"],
    "Личный кабинет или сервис": ["Жеке кабинет немесе сервис", "Account area or service"],
    "Вход, данные пользователя, от $345": ["Кіру, пайдаланушы деректері, $345 бастап", "Sign-in, user data, from $345"],
    "Каталог или заказы": ["Каталог немесе тапсырыстар", "Catalog or orders"],
    "Меню, корзина, оформление, от $345": ["Мәзір, себет, рәсімдеу, $345 бастап", "Menu, cart, checkout, from $345"],
    "Инструмент или чат": ["Құрал немесе чат", "Tool or chat"],
    "Рабочий помощник с историей, от $345": ["Тарихы бар жұмыс көмекшісі, $345 бастап", "A work assistant with history, from $345"],
    "Продумаем экраны и логику вместе": ["Экрандар мен логиканы бірге ойластырамыз", "We'll plan screens and logic together"],
    "Есть описание функций": ["Функциялар сипаттамасы бар", "I have a feature description"],
    "Есть сайт, нужно превратить в приложение": ["Сайт бар, қосымшаға айналдыру керек", "I have a site to turn into an app"],
    "Добавлю установку и офлайн-режим": ["Орнату мен офлайн режимді қосамын", "I'll add install and offline mode"],
    "Простое приложение или сервис": ["Қарапайым қосымша немесе сервис", "A simple app or service"],
    "Вход, база данных, уведомления": ["Кіру, дерекқор, хабарландырулар", "Sign-in, database, notifications"],
    "Сложная логика и крупный проект": ["Күрделі логика және ірі жоба", "Complex logic and a large project"],
    "От $500": ["$575 бастап", "From $575"],
    "Например: приложение для записи клиентов с уведомлениями и работой без сети": ["Мысалы: хабарландыруы бар және желісіз жұмыс істейтін клиенттерді жазуға арналған қосымша", "For example: a client booking app with notifications that works offline"],
    "Что такое PWA и чем оно лучше обычного приложения?": ["PWA деген не және ол әдеттегі қосымшадан несімен жақсы?", "What is a PWA and how is it better than a regular app?"],
    "PWA — это сайт, который ставится на экран телефона и работает как приложение: открывается без адресной строки, хранит данные без сети и присылает уведомления. Не нужно проходить проверку в App Store и Google Play, а один код работает на iPhone, Android и компьютере. Из ограничений: в магазинах приложений такое приложение не появится, а часть возможностей iPhone, например фоновые задачи, урезана.": ["PWA — телефон экранына орнатылатын және қосымша сияқты жұмыс істейтін сайт: мекенжай жолынсыз ашылады, деректерді желісіз сақтайды және хабарландыру жібереді. App Store мен Google Play тексеруінен өтудің қажеті жоқ, ал бір код iPhone, Android және компьютерде жұмыс істейді. Шектеулері: мұндай қосымша қосымшалар дүкенінде шықпайды, ал iPhone-ның кейбір мүмкіндіктері, мысалы фондық тапсырмалар, шектелген.", "A PWA is a website that installs on the phone screen and works like an app: it opens without an address bar, stores data offline and sends notifications. There's no App Store or Google Play review, and one codebase works on iPhone, Android and desktop. Limits: it won't appear in app stores, and some iPhone features, such as background tasks, are restricted."],
    "Зависит от типа сайта и задачи. Ориентиры «от» указаны в карточках услуг: например, сайт-визитка — от $105, лендинг — от $175, PWA-приложение — от $345. Точную стоимость называю после того, как обсудим проект. Быструю прикидку даёт блок оценки выше.": ["Сайт түріне және тапсырмаға байланысты. «Бастап» бағдарлары қызмет карточкаларында көрсетілген: мысалы, визитка сайт — $105 бастап, лендинг — $175 бастап, PWA-қосымша — $345 бастап. Нақты құнын жобаны талқылағаннан кейін айтамын. Жылдам болжамды жоғарыдағы бағалау блогы береді.", "It depends on the site type and task. 'From' prices are on the service cards: for example, a business card site from $105, a landing page from $175, a PWA app from $345. I give the exact price after we discuss the project. The estimate block above gives a quick figure."],
    "Сайт-визитка — от 4 дней, лендинг — от 5, PWA-приложение, многостраничный и корпоративный сайт — от 7, интернет-магазин — от 14. Точный срок называю после обсуждения задачи.": ["Визитка сайт — 4 күннен, лендинг — 5-тен, PWA-қосымша, көп беттік және корпоративтік сайт — 7-ден, интернет-дүкен — 14-тен. Нақты мерзімді тапсырманы талқылағаннан кейін айтамын.", "A business card site takes from 4 days, a landing page from 5, a PWA app, multi-page and corporate site from 7, an online store from 14. I give the exact time after we discuss the task."],
    "Я Ғалым, мне 14 лет. Дизайнер и разработчик из Астаны, делаю сайты и PWA-приложения. Мне нравится, когда у проекта есть свой характер, поэтому я не беру готовые шаблоны: сам подбираю цвета, шрифты и анимации под каждую тему.": ["Мен Ғалымын, 14 жастамын. Астанадан келген дизайнер және әзірлеушімін, сайттар мен PWA-қосымшалар жасаймын. Жобаның өз мінезі болғанын ұнатамын, сондықтан дайын үлгілерді алмаймын: әр тақырыпқа түстерді, қаріптерді және анимацияларды өзім таңдаймын.", "I'm Galym, I'm 14. A designer and developer from Astana, I build websites and PWA apps. I like a project to have its own character, so I don't use ready-made templates: I pick colors, fonts and animations for each topic myself."],
    "DDX AI — личный ИИ-ассистент в виде PWA-приложения, которое устанавливается на экран телефона. Чат на любые вопросы с форматированием ответов, фото и файлами, голосовым вводом и поиском. Есть история чатов, проекты-папки, персонализация, несколько моделей, тарифы и версия для компьютера.": ["DDX AI — телефон экранына орнатылатын PWA-қосымша түріндегі жеке ЖИ-ассистент. Жауаптарды пішімдейтін, фото мен файлдарды, дауыспен енгізуді және іздеуді қолдайтын кез келген сұраққа арналған чат. Чат тарихы, жоба-папкалар, жекелендіру, бірнеше модель, тарифтер және компьютерге арналған нұсқа бар.", "DDX AI is a personal AI assistant as a PWA app that installs on the phone screen. A chat for any question with formatted answers, photos and files, voice input and search. It has chat history, project folders, personalization, several models, plans and a desktop version."],
    "Варианты": ["Нұсқалар", "Options"],
    "Оценка": ["Бағалау", "Estimate"],
    "Делаю сайты и PWA-приложения для бизнеса в Казахстане и России. Они не только хорошо выглядят, но и работают на результат: показывают, чем вы полезны, вызывают доверие и превращают посетителей в заявки.": ["Қазақстан мен Ресейдегі бизнеске сайттар мен PWA-қосымшалар жасаймын. Олар тек әдемі көрінбейді, нәтиже береді: сізге не үшін керек екенін көрсетеді, сенім тудырады және келушілерді өтінімге айналдырады.", "I build websites and PWA apps for businesses in Kazakhstan and Russia. They do not just look good, they deliver results: they show how you are useful, build trust and turn visitors into leads."],
    "Сайты и PWA-приложения. Нажмите на проект, чтобы открыть подробный кейс.": ["Сайттар мен PWA-қосымшалар. Толық кейсті ашу үшін жобаны басыңыз.", "Websites and PWA apps. Click a project to open the full case."],
    "Сайты и PWA-приложения. Нажмите на любую работу, чтобы открыть кейс с описанием, технологиями и ссылками.": ["Сайттар мен PWA-қосымшалар. Сипаттамасы, технологиялары және сілтемелері бар кейсті ашу үшін кез келген жұмысты басыңыз.", "Websites and PWA apps. Click any work to open a case with a description, technologies and links."],
    "Для чего сайт или приложение": ["Сайт немесе қосымша не үшін", "What is the site or app for"],
    "Например: барбершоп, нужна запись клиентов и заявки в WhatsApp": ["Мысалы: барбершоп, клиенттерді жазу және WhatsApp-қа өтінімдер керек", "For example: a barbershop, needs client booking and WhatsApp requests"],
    "Что добавить": ["Не қосу керек", "What to add"],
    "Выберите тип и дополнения, и здесь появится ориентир по цене и срокам.": ["Түрін және қосымшаларды таңдаңыз, мұнда баға мен мерзім бағдары шығады.", "Pick a type and extras and a price and time estimate will appear here."],
    "PWA-версия сайта": ["Сайттың PWA-нұсқасы", "PWA version of the site"],
    "Нужно PWA-приложение": ["PWA-қосымша керек", "Needs the PWA app"],
    "Недоступно для сайта-визитки": ["Визитка сайт үшін қолжетімсіз", "Not available for a business card site"],
    "Недоступно для лендинга": ["Лендинг үшін қолжетімсіз", "Not available for a landing page"],
    "Манифест, иконки, офлайн-режим через Service Worker и установка на экран телефона": ["Манифест, белгішелер, Service Worker арқылы офлайн-режим және телефон экранына орнату", "Manifest, icons, offline mode via a Service Worker and installing to the phone home screen"],
    "Если договорились на дату — сдам в срок. Лендинг от 5 дней, многостраничный от 7.": ["Күнге келіссек — уақытында тапсырамын. Лендинг 5 күннен, көпбетті сайт 7 күннен.", "If we agree on a date, I deliver on time. A landing page from 5 days, a multi-page site from 7."],
    "Разработано": ["Әзірлеген", "Developed by"],
    "Открыть приложение": ["Қосымшаны ашу", "Open the app"],
    "Чат с историей и голосовым вводом": ["Тарихы және дауыспен енгізуі бар чат", "Chat with history and voice input"],
    "Мои проекты: сайты для школы английского, стоматологии и шаурмечной, маркет объявлений tapty. и рабочее пространство Tasqly.": [
      "Менің жобаларым: ағылшын тілі мектебіне, стоматологияға және шаурма дүкеніне арналған сайттар, tapty. хабарландыру маркеті және Tasqly жұмыс кеңістігі.",
      "My projects: websites for an English school, a dental clinic and a shawarma shop, the tapty. classifieds marketplace and the Tasqly workspace."
    ],
    "Только реальные": ["Тек нақты жобалар", "Real projects only"],
    "Выберите тип сайта или приложения": ["Сайт немесе қосымша түрін таңдаңыз", "Pick the type of site or app"],
    "Отметьте, что нужно добавить": ["Не қосу керегін белгілеңіз", "Mark what you want to add"],
    "Опишите проект словами, оно попадёт в вашу заявку": ["Жобаны сөзбен сипаттаңыз, ол өтінішіңізге түседі", "Describe the project in words, it goes into your request"],
    "Выберите тип и дополнения, цена посчитается сразу. Точную цену назову после обсуждения.": ["Түрі мен қосымшаларды таңдаңыз, баға бірден есептеледі. Нақты бағаны талқылаудан кейін айтамын.", "Pick the type and extras and the price is calculated right away. I'll name the exact price after we talk."],
    "Где работаю": ["Қайда жұмыс істеймін", "Based in"],
    "Астана, удалённо по СНГ": ["Астана, ТМД бойынша қашықтан", "Astana, remote across CIS"],
    "Что делаю": ["Не істеймін", "What I do"],
    "от 4 дней": ["4 күннен", "from 4 days"],
    "Обзор": ["Шолу", "Overview"],
    "Ғалым — дизайнер и разработчик из Астаны": ["Ғалым — Астанадан келген дизайнер және әзірлеуші", "Galym, a designer and developer from Astana"],
    "Выбор стиля": ["Стиль таңдау", "Style"],
    "Тёмный": ["Қараңғы", "Dark"],
    "Светлый": ["Жарық", "Light"],
    "Сайт, который приносит заявки вашему бизнесу": ["Бизнесіңізге өтінім әкелетін сайт", "A website that brings leads to your business"],
    "приносит заявки": ["өтінім әкелетін", "brings leads"],
    "Проектирую, рисую и запускаю сайты и PWA-приложения для бизнеса в Казахстане и России. Один исполнитель на весь проект: без посредников, с понятными сроком и ценой заранее.": ["Қазақстан мен Ресейдегі бизнес үшін сайттар мен PWA-қосымшаларды жобалаймын, сызамын және іске қосамын. Бүкіл жобаға бір орындаушы: делдалсыз, мерзімі мен бағасы алдын ала белгілі.", "I plan, design and launch websites and PWA apps for businesses in Kazakhstan and Russia. One person for the whole project: no middlemen, with the timeline and price clear upfront."],
    "Что получаете": ["Не аласыз", "What you get"],
    "Сайт под ключ: дизайн, код, запуск": ["Кілтке дейін сайт: дизайн, код, іске қосу", "A turnkey site: design, code, launch"],
    "Первая версия": ["Бірінші нұсқа", "First version"],
    "Выполненные проекты": ["Орындалған жобалар", "Completed projects"],
    "Проекты для клиники, школы и шаурмечной, а также свои продукты. Откройте кейс: задача, решение и ссылки.": [
      "Клиникаға, мектепке және шаурма дүкеніне арналған жобалар, сондай-ақ өз өнімдерім. Кейсті ашыңыз: міндет, шешім және сілтемелер.",
      "Projects for a clinic, a school and a shawarma shop, plus my own products. Open a case study: the task, the solution and links."
    ],
    "Все проекты": ["Барлық жобалар", "All projects"],
    "С чего начнём?": ["Неден бастаймыз?", "Where do we start?"],
    "Выберите формат под задачу: в карточке сразу цена и срок. Не уверены — пройдите короткий квиз.": ["Міндетке сай форматты таңдаңыз: карточкада баға мен мерзім бірден көрсетілген. Сенімсіз болсаңыз — қысқа квизден өтіңіз.", "Pick a format for your task: each card shows the price and timeline. Not sure? Take the short quiz."],
    "Все форматы": ["Барлық форматтар", "All formats"],
    "Вопросы перед стартом": ["Бастамас бұрын сұрақтар", "Questions before we start"],
    "Нет вашего вопроса? Напишите в Telegram или пройдите квиз.": ["Сұрағыңыз жоқ па? Telegram-ға жазыңыз немесе квизден өтіңіз.", "Your question is not here? Write on Telegram or take the quiz."],
    "Что вы получите на выходе": ["Нәтижесінде не аласыз", "What you get in the end"],
    "Беру проект целиком: структура, дизайн, код и запуск. Цена и срок указаны в карточках, точную сумму называю после короткого разговора.": ["Жобаны толық аламын: құрылым, дизайн, код және іске қосу. Баға мен мерзім карточкаларда көрсетілген, нақты соманы қысқа әңгімеден кейін айтамын.", "I take the whole project: structure, design, code and launch. The price and timeline are on the cards; I name the exact amount after a short conversation."],
    "Из чего собирается проект": ["Жоба неден құралады", "What a project is made of"],
    "Нужного формата нет? Опишите задачу, соберём её из этих частей.": ["Қажетті формат жоқ па? Міндетті сипаттаңыз, оны осы бөліктерден құрастырамыз.", "Your format is not here? Describe the task and we will assemble it from these parts."],
    "Путь от сообщения до запуска": ["Хабарламадан іске қосуға дейінгі жол", "From the first message to launch"],
    "Пять шагов. На каждом вы видите результат и можете вносить правки.": ["Бес қадам. Әр қадамда нәтижені көресіз және түзетулер енгізе аласыз.", "Five steps. At each one you see the result and can ask for changes."],
    "Как я работаю с клиентами": ["Клиенттермен қалай жұмыс істеймін", "How I work with clients"],
    "Меня зовут Ғалым. Я разрабатываю сайты и др.": ["Менің атым Ғалым. Мен сайттар және басқаларды әзірлеймін.", "My name is Ғалым. I build websites and more."],
    "Из чего я собираю ваш сайт": ["Сайтыңызды неден құрастырамын", "What I build your site from"],
    "Технологии, на которых сделаны проекты из портфолио.": ["Портфолиодағы жобалар жасалған технологиялар.", "The technologies behind the projects in the portfolio."],
    "Я Ғалым, дизайнер и разработчик из Астаны. Делаю сайты и PWA-приложения для бизнеса. Готовые шаблоны не беру: стиль, структуру и анимации подбираю под ваш проект.": ["Мен Ғалыммын, Астанадан дизайнер және әзірлеушімін. Бизнес үшін сайттар мен PWA-қосымшалар жасаймын. Дайын үлгілерді алмаймын: стильді, құрылымды және анимацияны жобаңызға қарай таңдаймын.", "I am Ғalym, a designer and developer from Astana. I build websites and PWA apps for business. I do not use ready-made templates: I choose the style, structure and animation for your project."],
    "Работы для бизнеса": ["Бизнеске арналған жұмыстар", "Work for businesses"],
    "Клиника, школа, шаурмечная и свои продукты. Откройте кейс: описание, технологии и ссылки.": [
      "Клиника, мектеп, шаурма дүкені және өз өнімдерім. Кейсті ашыңыз: сипаттама, технологиялар және сілтемелер.",
      "A clinic, a school, a shawarma shop and my own products. Open a case study: description, technologies and links."
    ],
    "Расскажите о задаче": ["Міндетіңіз туралы айтыңыз", "Tell me about your task"],
    "Напишите в Telegram или WhatsApp либо пройдите квиз: я получу готовое описание задачи и вернусь с ценой и сроком.": ["Telegram немесе WhatsApp-қа жазыңыз немесе квизден өтіңіз: мен міндеттің дайын сипаттамасын аламын және баға мен мерзіммен қайтып келемін.", "Write on Telegram or WhatsApp, or take the quiz: I will get a ready description of your task and come back with a price and timeline."],
    "Нужен сайт для бизнеса?": ["Бизнеске сайт керек пе?", "Need a website for your business?"],
    "Отзывы клиентов": ["Клиенттер пікірлері", "Client reviews"],
    "Отзыв клиента": ["Клиент пікірі", "Client review"],
    "Отзывы скоро появятся": ["Пікірлер жақында шығады", "Reviews are coming soon"],
    "Мы собираем отзывы клиентов о моих работах. Загляните сюда позже.": ["Менің жұмыстарым туралы клиенттер пікірлерін жинап жатырмыз. Кейінірек қайта кіріңіз.", "We are collecting client reviews of my work. Please check back later."],
    "К кейсу": ["Кейске", "To the case"],
    "Что говорят заказчики о работе со мной.": ["Тапсырыс берушілер менімен жұмыс туралы не дейді.", "What clients say about working with me."],
    "Отзывы": ["Пікірлер", "Reviews"],
    "Все работы": ["Барлық жұмыстар", "All work"],

    /* ---------- обо мне ---------- */
    "Я дизайнер и разработчик": ["Мен дизайнер және әзірлеушімін", "I am a designer and developer"],
    "Астана": ["Астана", "Astana"],
    "Я Ғалым, мне 14 лет. Дизайнер и разработчик из Астаны, делаю сайты и игры для Telegram. Мне нравится, когда у проекта есть свой характер, поэтому я не беру готовые шаблоны: сам подбираю цвета, шрифты и анимации под каждую тему.": [
      "Мен Ғалыммын, 14 жастамын. Астанадан келген дизайнер және әзірлеушімін, сайттар мен Telegram ойындарын жасаймын. Жобаның өз мінезі болғаны ұнайды, сондықтан дайын шаблондарды алмаймын: түстерді, қаріптерді және анимацияларды әр тақырыпқа өзім таңдаймын.",
      "I am Galym, I am 14. A designer and developer from Astana, making websites and Telegram games. I like a project to have its own character, so I do not use ready-made templates: I choose colors, fonts and animations for each topic myself."
    ],
    "Работаю и в дизайне, и в разработке, поэтому не теряю время на передачу задачи между людьми. Вы общаетесь с одним человеком, который отвечает за результат целиком.": [
      "Дизайнда да, әзірлеуде де жұмыс істеймін, сондықтан міндетті адамдар арасында беруге уақыт жоғалтпаймын. Сіз нәтижеге толық жауап беретін бір адаммен сөйлесесіз.",
      "I work in both design and development, so no time is lost handing the task between people. You talk to one person who is responsible for the whole result."
    ],
    "Мои проекты: сайты для школы английского и стоматологии, ИИ-чат DDX AI и рабочее пространство Tasqly.": [
      "Менің жобаларым: ағылшын тілі мектебі мен стоматологияға арналған сайттар, DDX AI ЖИ-чаты және Tasqly жұмыс кеңістігі.",
      "My projects: websites for an English school and a dental clinic, the DDX AI chat and the Tasqly workspace."
    ],
    "Роль": ["Рөлі", "Role"],
    "Дизайнер и разработчик": ["Дизайнер және әзірлеуші", "Designer and developer"],
    "Город": ["Қала", "City"],
    "Направления": ["Бағыттар", "Focus"],
    "Сайты, Telegram Mini App, боты, плагины": ["Сайттар, Telegram Mini App, боттар, плагиндер", "Websites, Telegram Mini App, bots, plugins"],
    "Чем я работаю": ["Мен немен жұмыс істеймін", "What I work with"],
    "Инструменты, которыми собраны проекты из портфолио.": ["Портфолиодағы жобалар құрастырылған құралдар.", "The tools behind the projects in the portfolio."],
    "HTML и CSS": ["HTML және CSS", "HTML and CSS"],
    "JavaScript": ["JavaScript", "JavaScript"],
    "Адаптивная вёрстка": ["Адаптивті верстка", "Responsive layout"],
    "GitHub Pages": ["GitHub Pages", "GitHub Pages"],
    "Telegram и серверы": ["Telegram және серверлер", "Telegram and servers"],
    "Telegram-боты": ["Telegram-боттар", "Telegram bots"],
    "Ссылка": ["Сілтеме", "Link"],
    "Telegram-боты и Stars": ["Telegram-боттар және Stars", "Telegram bots and Stars"],
    "Cloudflare Workers": ["Cloudflare Workers", "Cloudflare Workers"],
    "Базы D1": ["D1 базалары", "D1 databases"],
    "Java": ["Java", "Java"],
    "Paper и Maven": ["Paper және Maven", "Paper and Maven"],
    "SQLite": ["SQLite", "SQLite"],
    "Сайты для серверов": ["Серверлерге арналған сайттар", "Websites for servers"],

    /* ---------- контакты ---------- */
    "Давайте обсудим ваш проект": ["Жобаңызды талқылайық", "Let us discuss your project"],
    "Напишите мне в Telegram или WhatsApp, либо ответьте на несколько вопросов в квизе, и я получу готовое описание задачи.": [
      "Маған Telegram немесе WhatsApp-қа жазыңыз, не болмаса квизде бірнеше сұраққа жауап беріңіз, сонда мен міндеттің дайын сипаттамасын аламын.",
      "Message me on Telegram or WhatsApp, or answer a few questions in the quiz, and I will get a ready description of your task."
    ],
    "Семь коротких вопросов о вашем проекте": ["Жобаңыз туралы жеті қысқа сұрақ", "Seven short questions about your project"],

    /* ---------- 404 ---------- */
    "Такой страницы нет. Возможно, ссылка устарела.": ["Мұндай бет жоқ. Мүмкін, сілтеме ескірген.", "This page does not exist. The link may be out of date."],
    "На главную": ["Басты бетке", "Back to home"],

    /* ---------- заголовки вкладок, описания, подписи отзывов ---------- */
    "gDev — разработка сайтов и PWA-приложений": [
      "gDev — сайттар мен PWA қосымшаларын әзірлеу",
      "gDev — website and PWA app development"
    ],
    "Дизайнер и разработчик из Астаны. Делаю сайты и PWA-приложения на чистом коде: быстро, адаптивно, с заявками в Telegram и WhatsApp.": [
      "Астаналық дизайнер және әзірлеуші. Таза кодпен сайттар мен PWA қосымшаларын жасаймын: жылдам, бейімделгіш, өтінімдер Telegram мен WhatsApp-қа келеді.",
      "Designer and developer from Astana. I build hand-coded websites and PWA apps: fast, responsive, with leads going to Telegram and WhatsApp."
    ],
    "gDev: дизайнер и разработчик из Астаны. Делаю сайты и PWA-приложения на чистом коде.": [
      "gDev: астаналық дизайнер және әзірлеуші. Таза кодпен сайттар мен PWA қосымшаларын жасаймын.",
      "gDev: designer and developer from Astana. I build hand-coded websites and PWA apps."
    ],
    "Работы gDev: сайты для бизнеса и PWA-приложения.": [
      "gDev жұмыстары: бизнеске арналған сайттар мен PWA қосымшалары.",
      "gDev work: business websites and PWA apps."
    ],
    "Ответьте на несколько вопросов, и я пойму, какой сайт или PWA-приложение вам нужно, и подскажу цену.": [
      "Бірнеше сұраққа жауап беріңіз, мен сізге қандай сайт немесе PWA қосымшасы керегін түсініп, бағасын айтамын.",
      "Answer a few questions and I will understand which website or PWA app you need and suggest a price."
    ],
    "Отзывы клиентов — gDev": [
      "Клиенттер пікірлері — gDev",
      "Client reviews — gDev"
    ],
    "Отзывы клиентов о сайтах и приложениях gDev.": [
      "gDev сайттары мен қосымшалары туралы клиенттер пікірлері.",
      "Client reviews of gDev websites and apps."
    ],
    "Услуги: сайт-визитка от $105, лендинг от $175, многостраничный сайт от $290, PWA-приложение от $345, корпоративный сайт от $405, интернет-магазин от $575. Цена и срок указаны в каждой карточке.": [
      "Қызметтер: визитка-сайт $105 бастап, лендинг $175 бастап, көпбетті сайт $290 бастап, PWA қосымшасы $345 бастап, корпоративтік сайт $405 бастап, интернет-дүкен $575 бастап. Бағасы мен мерзімі әр карточкада көрсетілген.",
      "Services: business card site from $105, landing page from $175, multi-page website from $290, PWA app from $345, corporate website from $405, online store from $575. Price and timeline are shown on each card."
    ],
    "Dinastiya Stom Clinic — кейс — gDev": [
      "Dinastiya Stom Clinic — кейс — gDev",
      "Dinastiya Stom Clinic — case study — gDev"
    ],
    "Шаурма Ашота — кейс — gDev": [
      "Шаурма Ашота — кейс — gDev",
      "Shaurma Ashota — case study — gDev"
    ],
    "Study On — кейс — gDev": [
      "Study On — кейс — gDev",
      "Study On — case study — gDev"
    ],
    "Tasqly — кейс — gDev": [
      "Tasqly — кейс — gDev",
      "Tasqly — case study — gDev"
    ],
    "Клиент": [
      "Тапсырыс беруші",
      "Client"
    ],
    "Сайт Dinastiya Stom Clinic": [
      "Dinastiya Stom Clinic сайты",
      "Dinastiya Stom Clinic website"
    ],

    "tapty.": [
      "tapty.",
      "tapty."
    ],
    "Tapty — кейс — gDev": [
      "Tapty — кейс — gDev",
      "Tapty — case study — gDev"
    ],
    "Маркет объявлений": [
      "Хабарландыру маркеті",
      "Classifieds marketplace"
    ],
    "Объявления по Казахстану: сайт и приложение для телефона.": [
      "Қазақстан бойынша хабарландырулар: сайт және телефонға арналған қосымша.",
      "Classifieds across Kazakhstan: a website and a phone app."
    ],
    "tapty. — объявления по Казахстану: сайт и PWA-приложение на чистых HTML, CSS и JavaScript с сервером на Cloudflare Workers и базой D1. Объявления можно искать и фильтровать по городам и районам, а своё подать с фото: нейросеть подскажет категорию, заголовок и описание. Внутри есть чат с продавцом, отзывы, избранное, русский и казахский языки.": [
      "tapty. — Қазақстан бойынша хабарландырулар: таза HTML, CSS және JavaScript-пен жасалған сайт пен PWA қосымшасы, сервері Cloudflare Workers-те, деректер базасы D1. Хабарландыруларды қала мен аудан бойынша іздеуге және сүзуге болады, ал өзіңіздікін фотомен беруге болады: нейрожелі санатты, тақырыпты және сипаттаманы ұсынады. Ішінде сатушымен чат, пікірлер, таңдаулылар, орыс және қазақ тілдері бар.",
      "tapty. is a classifieds service for Kazakhstan: a website and PWA app built with plain HTML, CSS and JavaScript, with a Cloudflare Workers backend and a D1 database. You can search and filter listings by city and district, and post your own with photos: AI suggests the category, title and description. It includes chat with sellers, reviews, favourites, and Russian and Kazakh languages."
    ],
    "Подача объявления с фото и кнопка «Заполнить по фото»": [
      "Фотомен хабарландыру беру және «Фото бойынша толтыру» түймесі",
      "Posting with photos and a “Fill from photo” button"
    ],
    "Чат с продавцом, отзывы и избранное": [
      "Сатушымен чат, пікірлер және таңдаулылар",
      "Chat with sellers, reviews and favourites"
    ],
    "Поиск по городам и районам, русский и казахский языки": [
      "Қалалар мен аудандар бойынша іздеу, орыс және қазақ тілдері",
      "Search by city and district, Russian and Kazakh languages"
    ],

    "Условия работы — gDev": [
      "Жұмыс шарттары — gDev",
      "Terms of work — gDev"
    ],
    "Как проходит работа с gDev: оплата, сроки, правки, права на сайт и поддержка.": [
      "gDev-пен жұмыс қалай өтеді: төлем, мерзім, түзетулер, сайтқа құқықтар және қолдау.",
      "How working with gDev goes: payment, timelines, revisions, site rights and support."
    ],
    "Условия работы": [
      "Жұмыс шарттары",
      "Terms of work"
    ],
    "Условия": [
      "Шарттар",
      "Terms"
    ],
    "Как проходит работа над сайтом: оплата, сроки, правки и права. Обновлено 2 декабря 2026.": [
      "Сайт жасау жұмысы қалай өтеді: төлем, мерзім, түзетулер және құқықтар. 2026 жылғы 2 желтоқсанда жаңартылды.",
      "How a website project works: payment, timelines, revisions and rights. Updated December 2, 2026."
    ],
    "Как начинаем работу": [
      "Қалай бастаймыз",
      "How we start"
    ],
    "Цена и оплата": [
      "Баға және төлем",
      "Price and payment"
    ],
    "Правки": [
      "Түзетулер",
      "Revisions"
    ],
    "Что нужно от вас": [
      "Сізден не қажет",
      "What I need from you"
    ],
    "Домен и хостинг": [
      "Домен және хостинг",
      "Domain and hosting"
    ],
    "Права на сайт": [
      "Сайтқа құқықтар",
      "Rights to the site"
    ],
    "Гарантия и поддержка": [
      "Кепілдік және қолдау",
      "Warranty and support"
    ],
    "Отказ и возврат": [
      "Бас тарту және қайтару",
      "Cancellation and refunds"
    ],
    "Ответственность": [
      "Жауапкершілік",
      "Liability"
    ],
    "Конфиденциальность": [
      "Құпиялылық",
      "Confidentiality"
    ],
    "Договор": [
      "Шарт",
      "Contract"
    ],
    "Вы описываете задачу в квизе или в мессенджере, а я возвращаюсь с ценой, сроком и составом работ. Работа начинается после того, как мы согласовали эти условия в переписке или в договоре и вы внесли предоплату.": [
      "Сіз тапсырманы квизде немесе мессенджерде сипаттайсыз, ал мен бағасымен, мерзімімен және жұмыс құрамымен қайта жауап беремін. Жұмыс біз бұл шарттарды хат алмасуда немесе шартта келісіп, сіз алдын ала төлем жасағаннан кейін басталады.",
      "You describe the task in the quiz or a messenger, and I come back with a price, a timeline and the scope of work. Work starts once we agree on these terms in the chat or in a contract and you pay the advance."
    ],
    "Цены на странице услуг ориентировочные, итоговая сумма фиксируется до начала работ. Предоплата составляет 50%, остаток оплачивается после принятия работы и до передачи доступов. Работы вне согласованного состава оплачиваются отдельно.": [
      "Қызметтер бетіндегі бағалар болжамды, түпкілікті сома жұмыс басталғанға дейін бекітіледі. Алдын ала төлем 50% құрайды, қалғаны жұмыс қабылданғаннан кейін және қолжетімділік берілгенге дейін төленеді. Келісілген құрамнан тыс жұмыстар бөлек төленеді.",
      "Prices on the services page are approximate; the final amount is fixed before work begins. The advance is 50%, and the rest is paid after you accept the work and before access is handed over. Work outside the agreed scope is paid separately."
    ],
    "Срок согласуется для каждого проекта и зависит от объёма работ и от того, как быстро вы присылаете материалы и ответы. Если материалы задерживаются, срок сдвигается на столько же.": [
      "Мерзім әр жоба үшін келісіледі және жұмыс көлеміне, сондай-ақ материалдар мен жауаптарды қаншалықты тез жіберуіңізге байланысты. Материалдар кешіксе, мерзім сонша уақытқа ауысады.",
      "The timeline is agreed for each project and depends on the scope and on how quickly you send materials and answers. If materials are late, the deadline moves by the same amount."
    ],
    "В стоимость входят два круга правок по согласованному макету и тексту. Новые разделы, смена концепции и переделка уже принятых частей считаются дополнительной работой.": [
      "Құнына келісілген макет пен мәтін бойынша екі айналым түзету кіреді. Жаңа бөлімдер, тұжырымдаманы ауыстыру және қабылданған бөліктерді қайта жасау қосымша жұмыс болып саналады.",
      "Two rounds of revisions to the agreed design and text are included. New sections, a change of concept and reworking parts you have already accepted count as extra work."
    ],
    "Тексты, фотографии, логотип и другие данные для сайта. Вы отвечаете за то, что у вас есть права на материалы, которые вы передаёте.": [
      "Сайтқа арналған мәтіндер, фотолар, логотип және басқа деректер. Сіз беретін материалдарға құқығыңыз бар екеніне өзіңіз жауап бересіз.",
      "Texts, photos, a logo and other content for the site. You are responsible for having the rights to the materials you provide."
    ],
    "Домен, хостинг и сторонние сервисы оформляются на вас и оплачиваются вами по тарифам их владельцев. Помогу с настройкой.": [
      "Домен, хостинг және үшінші тарап сервистері өзіңізге ресімделеді және иелерінің тарифтері бойынша өзіңіз төлейсіз. Баптауға көмектесемін.",
      "The domain, hosting and third-party services are registered to you and paid by you at their owners' rates. I will help with the setup."
    ],
    "После полной оплаты вы получаете права на сайт и исходный код, созданные для вас. Сторонние шрифты, библиотеки и изображения остаются под своими лицензиями. Я оставляю за собой право показывать работу в портфолио, если вы не попросили этого не делать.": [
      "Толық төлемнен кейін сіз өзіңіз үшін жасалған сайтқа және бастапқы кодқа құқық аласыз. Үшінші тарап қаріптері, кітапханалары мен суреттері өз лицензиялары бойынша қалады. Сіз қарсы болмасаңыз, жұмысты портфолиода көрсету құқығын өзімде қалдырамын.",
      "After full payment you receive the rights to the site and the source code created for you. Third-party fonts, libraries and images stay under their own licences. I keep the right to show the work in my portfolio unless you ask me not to."
    ],
    "После сдачи проекта 14 дней бесплатно исправляю ошибки в согласованном функционале. Дальнейшие изменения и поддержка обсуждаются отдельно.": [
      "Жоба тапсырылғаннан кейін 14 күн бойы келісілген функционалдағы қателерді тегін түзетемін. Одан кейінгі өзгерістер мен қолдау бөлек талқыланады.",
      "For 14 days after delivery I fix bugs in the agreed functionality for free. Further changes and support are discussed separately."
    ],
    "Если вы отказались от проекта после начала работ, предоплата засчитывается за уже выполненную часть. Если я не смог выполнить работу, верну оплату за невыполненную часть.": [
      "Жұмыс басталғаннан кейін жобадан бас тартсаңыз, алдын ала төлем орындалған бөлікке есептеледі. Жұмысты орындай алмасам, орындалмаған бөлік үшін төлемді қайтарамын.",
      "If you cancel the project after work has started, the advance is applied to the part already done. If I cannot complete the work, I will refund the payment for the part not done."
    ],
    "Я не отвечаю за недоступность сторонних сервисов (хостинг, домен, мессенджеры) и за результаты, которые зависят от рекламы, рынка и действий третьих лиц, например за количество заявок.": [
      "Үшінші тарап сервистерінің (хостинг, домен, мессенджерлер) қолжетімсіздігі үшін, сондай-ақ жарнамаға, нарыққа және үшінші тұлғалардың әрекеттеріне байланысты нәтижелер, мысалы өтінімдер саны үшін жауап бермеймін.",
      "I am not responsible for the unavailability of third-party services (hosting, domain, messengers) or for results that depend on advertising, the market and the actions of third parties, such as the number of leads."
    ],
    "Данные и материалы клиента не передаю третьим лицам без вашего согласия. Подробности о данных на сайте есть в политике конфиденциальности.": [
      "Клиенттің деректері мен материалдарын сіздің келісіміңізсіз үшінші тұлғаларға бермеймін. Сайттағы деректер туралы толығырақ құпиялылық саясатында.",
      "I do not pass client data and materials to third parties without your consent. Details about data on this site are in the privacy policy."
    ],
    "Эта страница описывает общие условия и не заменяет договор. Для каждого проекта условия фиксируются письменно, и при расхождении действует договор проекта.": [
      "Бұл бет жалпы шарттарды сипаттайды және шартты алмастырмайды. Әр жоба үшін шарттар жазбаша бекітіледі, сәйкессіздік болса, жоба шарты қолданылады.",
      "This page describes the general terms and does not replace a contract. For each project the terms are set in writing, and if they differ, the project contract applies."
    ],

    "Исполнитель": [
      "Орындаушы",
      "Contractor"
    ],
    "gDev, Астана, Казахстан. Работаю по письменному договору или по согласованию в переписке. Общие правила описаны на странице «Условия работы», данные на сайте — в политике конфиденциальности.": [
      "gDev, Астана, Қазақстан. Жазбаша шарт бойынша немесе хат алмасуда келісім бойынша жұмыс істеймін. Жалпы ережелер «Жұмыс шарттары» бетінде, сайттағы деректер құпиялылық саясатында сипатталған.",
      "gDev, Astana, Kazakhstan. I work under a written contract or by agreement in the chat. The general rules are on the “Terms of work” page, and data on the site is covered in the privacy policy."
    ],

    "Документы": ["Құжаттар", "Documents"],

    "Нашли ошибку на сайте? Выделите текст с ошибкой, нажмите Ctrl+Enter и напишите нам": [
      "Сайттан қате таптыңыз ба? Қате мәтінді белгілеп, Ctrl+Enter басыңыз да, бізге жазыңыз",
      "Found a mistake on the site? Select the text with the error, press Ctrl+Enter and write to us"
    ],
    "Сообщить об ошибке": [
      "Қате туралы хабарлау",
      "Report a mistake"
    ],
    "Сообщить об ошибке на странице": [
      "Беттегі қате туралы хабарлау",
      "Report a mistake on this page"
    ],
    "Текст сообщения": [
      "Хабарлама мәтіні",
      "Message text"
    ],
    "Опишите, в чём ошибка": [
      "Қатенің неде екенін жазыңыз",
      "Describe the mistake"
    ],
    "Сообщение откроется в Telegram, отправьте его там.": [
      "Хабарлама Telegram-да ашылады, сол жерде жіберіңіз.",
      "The message opens in Telegram; send it there."
    ],

    /* ---------- политика конфиденциальности ---------- */
    "Эта страница объясняет, какие данные использует сайт gDev и как они хранятся. Обновлено 5 декабря 2026.": [
      "Бұл бет gDev сайты қандай деректерді пайдаланатынын және олардың қалай сақталатынын түсіндіреді. 2026 жылғы 5 желтоқсанда жаңартылды.",
      "This page explains what data the gDev website uses and how it is stored. Updated December 5, 2026."
    ],
    "Кто отвечает за сайт": ["Сайт үшін кім жауап береді", "Who runs the site"],
    "Сайт ведёт gDev (Астана, Казахстан). По вопросам о данных пишите в Telegram @ddwwks или в WhatsApp +7 775 121 32 71.": [
      "Сайтты gDev жүргізеді (Астана, Қазақстан). Деректер туралы сұрақтар бойынша Telegram @ddwwks немесе WhatsApp +7 775 121 32 71 нөміріне жазыңыз.",
      "The site is run by gDev (Astana, Kazakhstan). For questions about data, write on Telegram @ddwwks or WhatsApp +7 775 121 32 71."
    ],
    "Какие данные есть на сайте": ["Сайтта қандай деректер бар", "What data the site has"],
    "На сайте нет аккаунтов, форм с отправкой на сервер, рекламных трекеров и аналитики. Сайт не сохраняет ваши данные на своих серверах.": [
      "Сайтта аккаунттар, серверге жіберілетін формалар, жарнамалық трекерлер және аналитика жоқ. Сайт сіздің деректеріңізді өз серверлерінде сақтамайды.",
      "The site has no accounts, no forms that send data to a server, no advertising trackers and no analytics. The site does not store your data on its own servers."
    ],
    "Квиз и заявка": ["Квиз және өтінім", "Quiz and request"],
    "В квизе вы вводите имя, контакт и описание проекта, а в блоке расчёта стоимости выбираете тип сайта и можете описать задачу. Сайт никуда не отправляет эти данные сам. Когда вы нажимаете «Отправить» в квизе или «Обсудить в Telegram» в расчёте, сайт собирает текст сообщения и открывает Telegram с этим текстом (в квизе текст также копируется в буфер обмена). Сообщение попадает ко мне, только если вы сами отправите его в Telegram или WhatsApp. То же самое происходит в окне «Сообщить об ошибке», которое открывается по Ctrl+Enter или по ссылке в подвале: текст сообщения и адрес страницы попадают в Telegram, только если вы сами отправите их.": [
      "Квизде сіз атыңызды, байланысты және жоба сипаттамасын енгізесіз, ал құнын есептеу блогында сайт түрін таңдап, міндетті сипаттай аласыз. Сайт бұл деректерді өздігінен ешқайда жібермейді. Квизде «Жіберу» немесе есептеуде «Telegram-да талқылау» түймесін басқанда, сайт хабарлама мәтінін жинап, Telegram-ды осы мәтінмен ашады (квизде мәтін алмасу буферіне де көшіріледі). Хабарлама маған тек сіз оны Telegram немесе WhatsApp-қа өзіңіз жіберсеңіз ғана түседі. Дәл осылай «Қате туралы хабарлау» терезесі жұмыс істейді, ол Ctrl+Enter арқылы немесе төмендегі сілтеме арқылы ашылады: хабарлама мәтіні мен бет мекенжайы Telegram-ға тек сіз өзіңіз жіберсеңіз ғана түседі.",
      "In the quiz you enter your name, contact and a project description, and in the cost estimate block you choose a site type and can describe the task. The site does not send this data anywhere by itself. When you press “Send” in the quiz or “Discuss in Telegram” in the estimate, the site assembles the message text and opens Telegram with it (in the quiz the text is also copied to the clipboard). The message reaches me only if you send it yourself in Telegram or WhatsApp. The “Report a mistake” window works the same way; it opens with Ctrl+Enter or from the link in the footer: the message text and the page address reach Telegram only if you send them yourself."
    ],
    "Что сохраняется в браузере": ["Браузерде не сақталады", "What is saved in your browser"],
    "Для работы сайта используется память браузера: выбранный язык интерфейса, выбранная тема и отметка о том, что вы уже видели заставку при первом заходе. Это не персональные данные, их можно удалить в настройках браузера.": [
      "Сайт жұмысы үшін браузер жады қолданылады: таңдалған интерфейс тілі, таңдалған тема және алғашқы кіргенде кіріспе экранын көргеніңіз туралы белгі. Бұл жеке деректер емес, оларды браузер баптауларында жоюға болады.",
      "The site uses browser storage for the interface language and theme you chose and a mark that you have already seen the intro screen on your first visit. This is not personal data and you can delete it in your browser settings."
    ],
    "Сторонние сервисы": ["Үшінші тарап сервистері", "Third-party services"],
    "Шрифты загружаются с Google Fonts, поэтому браузер обращается к серверам Google. Сайт размещён на GitHub Pages, и хостинг может записывать технические данные запросов, например IP-адрес. На страницах кейсов сайты проектов открываются во встроенном окне, поэтому браузер обращается и к их серверам. Эти сайты, а также Telegram, WhatsApp и Instagram, работают по своим правилам.": [
      "Қаріптер Google Fonts-тан жүктеледі, сондықтан браузер Google серверлеріне жүгінеді. Сайт GitHub Pages-те орналасқан, хостинг сұраулардың техникалық деректерін, мысалы IP-мекенжайды жазуы мүмкін. Кейс беттерінде жобалардың сайттары кіріктірілген терезеде ашылады, сондықтан браузер олардың серверлеріне де жүгінеді. Бұл сайттар, сондай-ақ Telegram, WhatsApp және Instagram өз ережелері бойынша жұмыс істейді.",
      "Fonts are loaded from Google Fonts, so your browser contacts Google servers. The site is hosted on GitHub Pages, and the host may record technical request data such as the IP address. Case pages open the project websites in an embedded window, so your browser also contacts their servers. Those sites, as well as Telegram, WhatsApp and Instagram, follow their own rules."
    ],
    "Как использую данные из заявки": ["Өтінімдегі деректерді қалай қолданамын", "How I use request data"],
    "Информацию из сообщения использую только для того, чтобы ответить вам и обсудить проект. Не передаю её третьим лицам и не использую для рассылок.": [
      "Хабарламадағы ақпаратты тек сізге жауап беру және жобаны талқылау үшін қолданамын. Оны үшінші тұлғаларға бермеймін және тарату үшін пайдаланбаймын.",
      "I use the information from your message only to reply and discuss the project. I do not share it with third parties or use it for mailings."
    ],
    "Ваши права": ["Сіздің құқықтарыңыз", "Your rights"],
    "Вы можете попросить удалить переписку или уточнить, какие данные у меня есть: напишите в Telegram или WhatsApp. Если на сайте появится аналитика, эта страница будет обновлена.": [
      "Сіз жазбаны жоюды немесе менде қандай деректер бар екенін нақтылауды сұрай аласыз: Telegram немесе WhatsApp-қа жазыңыз. Сайтта аналитика пайда болса, бұл бет жаңартылады.",
      "You can ask me to delete our conversation or tell you what data I have: write on Telegram or WhatsApp. If analytics appears on the site, this page will be updated."
    ],

    /* ---------- квиз ---------- */
    "Несколько вопросов, и я пойму, что вам нужно": ["Бірнеше сұрақ, сонда сізге не керек екенін түсінемін", "A few questions and I will understand what you need"],
    "Шаг": ["Қадам", "Step"],
    "Направление": ["Бағыт", "Direction"],
    "Формат": ["Формат", "Format"],
    "Что уже есть": ["Не дайын", "What you have"],
    "Сроки": ["Мерзім", "Timing"],
    "Бюджет": ["Бюджет", "Budget"],
    "О проекте": ["Жоба туралы", "About the project"],
    "Что вам нужно?": ["Сізге не керек?", "What do you need?"],
    "Выберите направление, его можно поменять в любой момент.": ["Бағытты таңдаңыз, оны кез келген сәтте өзгертуге болады.", "Choose a direction; you can change it at any time."],
    "Какой формат подойдёт?": ["Қандай формат сәйкес келеді?", "Which format fits?"],
    "Если не уверены, выберите «Пока не знаю».": ["Сенімді болмасаңыз, «Әзірге білмеймін» дегенді таңдаңыз.", "If you are not sure, choose “Not sure yet”."],
    "Что у вас уже готово?": ["Сізде не дайын?", "What do you already have?"],
    "Так проще понять, с чего начинать.": ["Осылай неден бастау керегін түсіну оңай.", "This makes it easier to see where to start."],
    "Когда нужен результат?": ["Нәтиже қашан керек?", "When do you need the result?"],
    "Минимальные сроки указаны в карточках услуг.": ["Ең аз мерзімдер қызмет карточкаларында көрсетілген.", "Minimum timing is shown on the service cards."],
    "На какой бюджет рассчитываете?": ["Қандай бюджетке сүйенесіз?", "What budget do you have in mind?"],
    "Это ориентир, итоговую стоимость назову после обсуждения.": ["Бұл бағдар, соңғы құнды талқылағаннан кейін айтамын.", "This is a guide; I will give the final price after we talk."],
    "Расскажите о проекте": ["Жоба туралы айтыңыз", "Tell me about the project"],
    "Пара предложений: чем занимаетесь и чего хотите добиться. Этот шаг можно пропустить.": ["Екі-үш сөйлем: немен айналысасыз және неге жеткіңіз келеді. Бұл қадамды өткізіп жіберуге болады.", "A couple of sentences: what you do and what you want to achieve. You can skip this step."],
    "Отвечу в том мессенджере, который вы укажете.": ["Сіз көрсеткен мессенджерде жауап беремін.", "I will reply in the messenger you specify."],

    "Сайт": ["Сайт", "Website"],
    "Лендинг, многостраничный сайт, визитка, корпоративный сайт": ["Лендинг, көпбетті сайт, визитка, корпоративтік сайт", "Landing page, multi-page site, business card, corporate site"],
    "Игра или приложение внутри Telegram": ["Telegram ішіндегі ойын немесе қосымша", "A game or app inside Telegram"],
    "Плагин под ваш сервер на Paper": ["Paper-дегі сервериңізге арналған плагин", "A plugin for your Paper server"],
    "Доработка существующего проекта": ["Бар жобаны жетілдіру", "Rework of an existing project"],
    "Правки и улучшения готового сайта или приложения": ["Дайын сайтқа немесе қосымшаға түзетулер мен жақсартулар", "Edits and improvements to a finished site or app"],
    "Другое / не определился": ["Басқа / әлі шешпедім", "Other / undecided"],
    "Помогу выбрать формат": ["Форматты таңдауға көмектесемін", "I will help you pick a format"],

    "Запуск услуги, акции или продукта, от $175": ["Қызметті, акцияны немесе өнімді іске қосу, $175 бастап", "Launching a service, promotion or product, from $175"],
    "Несколько разделов, от $290": ["Бірнеше бөлім, $290 бастап", "Several sections, from $290"],
    "Компактное представительство, от $105": ["Шағын өкілдік, $105 бастап", "A compact presence, from $105"],
    "Услуги, команда, проекты и контакты, от $405": ["Қызметтер, команда, жобалар және байланыстар, $405 бастап", "Services, team, projects and contacts, from $405"],
    "Пока не знаю": ["Әзірге білмеймін", "Not sure yet"],
    "Подскажу подходящий вариант": ["Қолайлы нұсқаны ұсынамын", "I will suggest a suitable option"],
    "Игра": ["Ойын", "Game"],
    "Рейтинг, награды, оплата через Stars, от $150": ["Рейтинг, сыйлықтар, Stars арқылы төлем, $150 бастап", "Leaderboard, rewards, payment via Stars, from $150"],
    "Приложение или сервис": ["Қосымша немесе сервис", "App or service"],
    "Полезный инструмент внутри Telegram, от $150": ["Telegram ішіндегі пайдалы құрал, $150 бастап", "A useful tool inside Telegram, from $150"],
    "Новый плагин": ["Жаңа плагин", "New plugin"],
    "Под ваш сервер на Paper, от $12": ["Paper-дегі сервериңізге арналған, $12 бастап", "For your Paper server, from $12"],
    "Доработка существующего плагина": ["Бар плагинді жетілдіру", "Rework of an existing plugin"],
    "Исправить или добавить функции": ["Түзету немесе функция қосу", "Fix or add features"],
    "Исправить ошибки": ["Қателерді түзету", "Fix bugs"],
    "Что-то работает не так, от $35": ["Бір нәрсе дұрыс жұмыс істемейді, $35 бастап", "Something is not working right, from $35"],
    "Обновить дизайн": ["Дизайнды жаңарту", "Refresh the design"],
    "Новый стиль и анимации": ["Жаңа стиль және анимациялар", "New style and animations"],
    "Добавить функции": ["Функциялар қосу", "Add features"],
    "Новые разделы, формы, оплата": ["Жаңа бөлімдер, формалар, төлем", "New sections, forms, payment"],
    "Разберёмся вместе": ["Бірге түсінеміз", "We will figure it out together"],
    "Нужна консультация": ["Кеңес керек", "I need a consultation"],
    "Расскажу, что подойдёт под вашу задачу": ["Міндетіңізге не сәйкес келетінін айтамын", "I will tell you what suits your task"],
    "Опишу задачу на одном из следующих шагов": ["Міндетті келесі қадамдардың бірінде сипаттаймын", "I will describe the task in one of the next steps"],

    "Ничего нет": ["Ештеңе жоқ", "Nothing yet"],
    "Начинаем с нуля": ["Нөлден бастаймыз", "We start from scratch"],
    "Есть тексты и фото": ["Мәтіндер мен фото бар", "I have texts and photos"],
    "Нужно собрать их в готовый вид": ["Оларды дайын түрге келтіру керек", "They need to be put together into a finished site"],
    "Есть логотип и фирменный стиль": ["Логотип және фирмалық стиль бар", "I have a logo and brand style"],
    "Дизайн сделаю в вашем стиле": ["Дизайнды сіздің стильде жасаймын", "I will design it in your style"],
    "Есть макет или пример сайта": ["Макет немесе сайт үлгісі бар", "I have a mockup or an example site"],
    "Сделаю по образцу": ["Үлгі бойынша жасаймын", "I will build it from the example"],
    "Только идея": ["Тек идея", "Just an idea"],
    "Продумаем механику вместе": ["Механиканы бірге ойластырамыз", "We will work out the mechanics together"],
    "Есть описание и правила": ["Сипаттама мен ережелер бар", "I have a description and rules"],
    "Опишу, как это будет работать": ["Бұл қалай жұмыс істейтінін сипаттаймын", "I will describe how it will work"],
    "Есть дизайн или референсы": ["Дизайн немесе референстер бар", "I have a design or references"],
    "Сделаю в нужном стиле": ["Қажетті стильде жасаймын", "I will build it in the needed style"],
    "Есть бот или часть кода": ["Бот немесе код бөлігі бар", "I have a bot or part of the code"],
    "Доработаю и подключу Mini App": ["Жетілдіріп, Mini App қосамын", "I will finish it and connect the Mini App"],
    "Продумаем команды и механику вместе": ["Командалар мен механиканы бірге ойластырамыз", "We will work out commands and mechanics together"],
    "Есть список функций и команд": ["Функциялар мен командалар тізімі бар", "I have a list of features and commands"],
    "Сделаю по вашему описанию": ["Сіздің сипаттамаңыз бойынша жасаймын", "I will build it from your description"],
    "Есть сервер, нужна версия ядра": ["Сервер бар, ядро нұсқасы керек", "I have a server, need a core version"],
    "Укажите ядро и версию в описании": ["Сипаттамада ядро мен нұсқаны көрсетіңіз", "Specify the core and version in the description"],
    "Есть готовый плагин или исходники": ["Дайын плагин немесе бастапқы код бар", "I have a ready plugin or source code"],
    "Доработаю существующий код": ["Бар кодты жетілдіремін", "I will improve the existing code"],
    "Есть исходники и доступ": ["Бастапқы код пен қолжетімділік бар", "I have the source code and access"],
    "Можно сразу приступать": ["Бірден бастауға болады", "We can start right away"],
    "Есть список правок": ["Түзетулер тізімі бар", "I have a list of changes"],
    "Оценю объём и сроки": ["Көлемі мен мерзімін бағалаймын", "I will estimate the scope and timing"],
    "Есть только готовый сайт или приложение": ["Тек дайын сайт немесе қосымша бар", "I only have a finished site or app"],
    "Разберусь в коде сам": ["Кодты өзім түсінемін", "I will figure out the code myself"],
    "Не знаю, что именно улучшить": ["Нені жақсарту керегін білмеймін", "I do not know what exactly to improve"],
    "Проведу короткий разбор": ["Қысқа талдау жасаймын", "I will run a short review"],
    "Начинаем с обсуждения": ["Талқылаудан бастаймыз", "We start with a discussion"],
    "Есть описание задачи": ["Міндет сипаттамасы бар", "I have a task description"],
    "Расскажите на следующем шаге": ["Келесі қадамда айтып беріңіз", "Tell me in the next step"],
    "Есть примеры или референсы": ["Мысалдар немесе референстер бар", "I have examples or references"],
    "Покажите, что нравится": ["Не ұнайтынын көрсетіңіз", "Show me what you like"],

    "Срочно, в течение недели": ["Шұғыл, бір апта ішінде", "Urgent, within a week"],
    "Подберём самый быстрый вариант": ["Ең жылдам нұсқаны таңдаймыз", "We will pick the fastest option"],
    "В течение месяца": ["Бір ай ішінде", "Within a month"],
    "Спокойный темп без спешки": ["Асықпай, сабырлы қарқын", "A calm pace without rushing"],
    "Не горит": ["Асықпаймын", "No rush"],
    "Важнее качество, чем скорость": ["Сапа жылдамдықтан маңыздырақ", "Quality matters more than speed"],
    "Назовите ориентир, когда обсудим задачу": ["Міндетті талқылағанда бағдарды айтыңыз", "Give me a rough guide once we discuss the task"],

    "До $100": ["$100 дейін", "Up to $100"],
    "Визитка или небольшой лендинг": ["Визитка немесе шағын лендинг", "A business card site or small landing page"],
    "$100 – $200": ["$100 – $200", "$100 – $200"],
    "Лендинг или многостраничный сайт": ["Лендинг немесе көпбетті сайт", "A landing page or multi-page site"],
    "$200 – $400": ["$200 – $400", "$200 – $400"],
    "Сайт с дополнительными функциями": ["Қосымша функциялары бар сайт", "A site with extra features"],
    "От $400": ["$400 бастап", "From $400"],
    "Крупный проект": ["Ірі жоба", "A large project"],
    "Подскажу, во что вложиться в первую очередь": ["Алдымен неге салым салу керегін ұсынамын", "I will suggest what to invest in first"],
    "$130 – $200": ["$130 – $200", "$130 – $200"],
    "Простая игра или сервис": ["Қарапайым ойын немесе сервис", "A simple game or service"],
    "Рейтинг, награды, оплата через Stars": ["Рейтинг, сыйлықтар, Stars арқылы төлем", "Leaderboard, rewards, payment via Stars"],
    "Сложная механика и крупный проект": ["Күрделі механика және ірі жоба", "Complex mechanics and a large project"],
    "Оценю после обсуждения": ["Талқылағаннан кейін бағалаймын", "I will estimate after we talk"],
    "$12 – $30": ["$12 – $30", "$12 – $30"],
    "Простая команда или механика": ["Қарапайым команда немесе механика", "A simple command or mechanic"],
    "$30 – $60": ["$30 – $60", "$30 – $60"],
    "Несколько функций и база данных": ["Бірнеше функция және дерекқор", "Several features and a database"],
    "От $60": ["$60 бастап", "From $60"],
    "Большой плагин со сложной логикой": ["Күрделі логикасы бар үлкен плагин", "A large plugin with complex logic"],
    "Небольшие правки": ["Шағын түзетулер", "Small edits"],
    "$60 – $120": ["$60 – $120", "$60 – $120"],
    "Несколько изменений или новый раздел": ["Бірнеше өзгеріс немесе жаңа бөлім", "Several changes or a new section"],
    "От $120": ["$120 бастап", "From $120"],
    "Крупная переработка": ["Ірі қайта өңдеу", "A major rework"],
    "Оценю после разбора": ["Талдаудан кейін бағалаймын", "I will estimate after the review"],
    "$100 – $300": ["$100 – $300", "$100 – $300"],
    "Небольшая задача": ["Шағын міндет", "A small task"],
    "Задача средней сложности": ["Орташа күрделі міндет", "A task of medium complexity"],
    "От $300": ["$345 бастап", "From $345"],

    "Например: сайт для кофейни, нужны меню, карта и заявки в WhatsApp": ["Мысалы: кофеханаға арналған сайт, мәзір, карта және WhatsApp-қа өтінімдер керек", "For example: a website for a coffee shop with a menu, a map and requests to WhatsApp"],
    "Например: игра-рулетка с рейтингом и наградами за приглашённых друзей": ["Мысалы: рейтингі және шақырылған достар үшін сыйлықтары бар рулетка-ойын", "For example: a roulette game with a leaderboard and rewards for invited friends"],
    "Например: плагин авторизации для Paper 1.21 с командами /register и /login": ["Мысалы: /register және /login командалары бар Paper 1.21 авторизация плагині", "For example: an authorization plugin for Paper 1.21 with /register and /login commands"],
    "Например: на сайте не отправляется форма, нужно починить и обновить дизайн": ["Мысалы: сайтта форма жіберілмейді, түзету және дизайнды жаңарту керек", "For example: the form on the site does not submit, it needs a fix and a design refresh"],
    "Расскажите, что нужно сделать и какого результата хотите": ["Не істеу керегін және қандай нәтиже қалайтыныңызды айтыңыз", "Describe what needs to be done and the result you want"],
    "Как вас зовут": ["Атыңыз кім", "Your name"],
    "Telegram, WhatsApp или телефон": ["Telegram, WhatsApp немесе телефон", "Telegram, WhatsApp or phone"],
    "@username или номер": ["@username немесе нөмір", "@username or number"],
    "Ваша заявка": ["Сіздің өтініміңіз", "Your request"],
    "Обновляется по мере ответов. Любой пункт можно изменить: нажмите на него.": ["Жауап берген сайын жаңарады. Кез келген тармақты өзгертуге болады: оны басыңыз.", "Updates as you answer. You can change any item: just click it."],
    "Удобнее написать сразу?": ["Бірден жазған ыңғайлы ма?", "Prefer to write right away?"],
    "Назад": ["Артқа", "Back"],
    "Далее": ["Әрі қарай", "Next"],
    "Отправить": ["Жіберу", "Send"],
    "Заявка собрана": ["Өтінім жиналды", "Your request is ready"],
    "В Telegram открылся чат со мной с готовым сообщением. Нажмите «Отправить» в чате. Если текст не подставился, он уже скопирован: просто вставьте его. Удобнее WhatsApp? Нажмите кнопку ниже.": [
      "Telegram-да менімен чат дайын хабарламамен ашылды. Чатта «Жіберу» түймесін басыңыз. Мәтін қойылмаса, ол көшірілген: жай ғана қойыңыз. WhatsApp ыңғайлы ма? Төмендегі түймені басыңыз.",
      "A chat with me has opened in Telegram with a ready message. Press “Send” in the chat. If the text did not appear, it is already copied: just paste it. Prefer WhatsApp? Use the button below."
    ],
    "Заполнить заново": ["Қайта толтыру", "Start over"],
    "Открыть Telegram": ["Telegram-ды ашу", "Open Telegram"],
    "Открыть WhatsApp": ["WhatsApp-ты ашу", "Open WhatsApp"]
  };

  var LANGS = ["ru", "kk", "en"];
  var lang = "ru";
  try {
    var q = (location.search.match(/[?&]lang=(ru|kk|en)\b/) || [])[1];
    if (q) localStorage.setItem("gws-lang", q);
    var saved = localStorage.getItem("gws-lang");
    if (LANGS.indexOf(saved) > -1) lang = saved;
  } catch (e) {}
  var idx = LANGS.indexOf(lang) - 1; // 0 = kk, 1 = en

  function norm(s) { return String(s).replace(/\s+/g, " ").trim(); }

  // t("русский текст") -> перевод на выбранный язык (или тот же текст, если перевода нет)
  function t(s) {
    if (idx < 0 || s == null) return s;
    var k = norm(s);
    var v = T[k];
    return v && v[idx] ? v[idx] : s;
  }

  // «от $80» и «от 5 дней»
  function priceFrom(n) { return lang === "ru" ? "от $" + n : lang === "kk" ? "$" + n + " бастап" : "from $" + n; }
  function daysFrom(n) { return lang === "ru" ? "от " + n + " дней" : lang === "kk" ? n + " күннен бастап" : "from " + n + " days"; }

  window.I18N = { lang: lang, t: t, priceFrom: priceFrom, daysFrom: daysFrom, dict: T };
  window.t = t;
  document.documentElement.lang = lang === "kk" ? "kk" : lang;

  window.setLang = function (l) {
    try { localStorage.setItem("gws-lang", l); } catch (e) {}
    document.body.classList.add("leaving");
    setTimeout(function () { location.reload(); }, 240);
  };

  if (idx < 0) return;

  // перевод статичной разметки: текстовые узлы и несколько атрибутов
  var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
  var nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(function (n) {
    var p = n.parentNode;
    if (!p || /^(SCRIPT|STYLE|NOSCRIPT)$/.test(p.nodeName)) return;
    var raw = n.nodeValue;
    if (!/[А-Яа-яЁё]/.test(raw)) return;
    var k = norm(raw);
    var v = T[k];
    if (!v || !v[idx]) return;
    n.nodeValue = raw.match(/^\s*/)[0] + v[idx] + raw.match(/\s*$/)[0];
  });
  document.querySelectorAll("[data-bg],[data-accent],[placeholder],[aria-label]").forEach(function (el) {
    ["data-bg", "data-accent", "placeholder", "aria-label"].forEach(function (a) {
      if (el.hasAttribute(a)) el.setAttribute(a, t(el.getAttribute(a)));
    });
  });
  var meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", t(meta.getAttribute("content")));
  document.title = t(document.title);
})();
