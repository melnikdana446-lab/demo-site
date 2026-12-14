/* ==========================================================================
   ALMAZ DENTAL — Application Logic, i18n (RU/KG), Before-After Slider & Admin CRUD
   ========================================================================== */

const STORAGE_KEY = 'almaz_dental_state_v1';
const LANG_KEY = 'almaz_dental_lang';

/* --------------------------------------------------------------------------
   1. DEFAULT DATA (Демонстрационные данные на основе @almaz_stomatolog)
   -------------------------------------------------------------------------- */
const DEFAULT_DATA = {
  settings: {
    phone: '+996 707 433 226',
    whatsapp: '996707433226',
    address: 'г. Бишкек, пр. Чингиза Айтматова, 154 (ориентир: пересечение с ул. Токомбаева)',
    instagram: 'almaz_stomatolog'
  },
  services: [
    {
      id: 'braces',
      icon: '🦷',
      category: 'ortho',
      duration: '40–60 мин',
      price: 'от 45 000 сом',
      title_ru: 'Брекеты и Ортодонтия',
      title_kg: 'Брекеттер жана Ортодонтия',
      desc_ru: 'Исправление прикуса у подростков и взрослых. Надежные брекет-системы (металл, керамика, сапфир) и элайнеры под контролем ортодонта со стажем 8+ лет.',
      desc_kg: 'Тишти тууралоо жана тиш катарларын оңдоо. Ишенимдүү брекет-системалар жана элайнерлер.',
      features_ru: ['3D-диагностика прикуса', 'Металлические и эстетические системы', 'Рассрочка 0% до 12 мес.'],
      features_kg: ['3D-диагностика', 'Металл жана эстетикалык системалар', '12 айга чейин 0% бөлүп төлөө']
    },
    {
      id: 'implant',
      icon: '🔩',
      category: 'surgery',
      duration: '30–90 мин',
      price: 'от 35 000 сом',
      title_ru: 'Имплантация зубов',
      title_kg: 'Тиш имплантациялоо',
      desc_ru: 'Восстановление утраченных зубов имплантами премиум-класса (Straumann, Osstem, Nobel). Одномоментная имплантация и протокол All-on-4/6.',
      desc_kg: 'Жоголгон тиштерди премиум импланттар менен калыбына келтирүү. Бир жолку имплантация.',
      features_ru: ['Пожизненная гарантия на имплант', 'Цифровая навигация', 'Минимальный период реабилитации'],
      features_kg: ['Имплантка өмүр бою кепилдик', 'Цифралык навигация', 'Тез айыгуу']
    },
    {
      id: 'therapy',
      icon: '🛡️',
      category: 'therapy',
      duration: '30–60 мин',
      price: 'от 1 500 сом',
      title_ru: 'Лечение зубов (Терапия)',
      title_kg: 'Тиштерди дарылоо (Терапия)',
      desc_ru: 'Лечение кариеса, пульпита и каналов под микроскопом. Художественная реставрация светокомпозитами с идеальным подбором оттенка.',
      desc_kg: 'Кариес, пульпит жана тамыр каналдарын микроскоп астында дарылоо. Эстетикалык реставрация.',
      features_ru: ['Анестезия последнего поколения', 'Лечение каналов без боли', 'Гарантия на пломбы'],
      features_kg: ['Заманбап анестезия', 'Ооруусуз дарылоо', 'Пломбага кепилдик']
    },
    {
      id: 'whitening',
      icon: '✨',
      category: 'esthetic',
      duration: '45–60 мин',
      price: 'от 12 000 сом',
      title_ru: 'Отбеливание и Гигиена',
      title_kg: 'Тиштерди агартуу жана Гигиена',
      desc_ru: 'Профессиональная чистка AirFlow, снятие налета и камня, безопасное кабинетное отбеливание Philips ZOOM 4.',
      desc_kg: 'AirFlow профессионалдык тазалоо жана коопсуз Phillips ZOOM 4 агартуу.',
      features_ru: ['Осветление до 6–8 тонов', 'Бережно для эмали', 'Видимый результат за 1 визит'],
      features_kg: ['6–8 тонго чейин агартуу', 'Эмалга коопсуз', '1 визитте натыйжа']
    },
    {
      id: 'prosthetics',
      icon: '👑',
      category: 'esthetic',
      duration: '40–60 мин',
      price: 'от 18 000 сом',
      title_ru: 'Протезирование',
      title_kg: 'Протездөө',
      desc_ru: 'Коронки из диоксида циркония, керамические виниры E.max, мостовидные и съемные протезы. Точность по 3D-слепку.',
      desc_kg: 'Цирконий коронкалар, E.max винирлер, көпүрө жана алынуучу протездер.',
      features_ru: ['Цифровой 3D-сканер вместо слепков', 'Естественная эстетика', 'Срок службы 10+ лет'],
      features_kg: ['3D-сканер', 'Табигый эстетика', '10+ жыл кызмат']
    },
    {
      id: 'removal',
      icon: '🩺',
      category: 'surgery',
      duration: '20–45 мин',
      price: 'от 3 500 сом',
      title_ru: 'Удаление зубов',
      title_kg: 'Тиштерди жулуу',
      desc_ru: 'Атравматичное удаление зубов и сложных зубов мудрости («восьмерок»). Быстрое заживление и четкие рекомендации.',
      desc_kg: 'Тиштерди жана акыл тиштерди («сегизинчилерди») ооруусуз жана травмасыз жулуу.',
      features_ru: ['Удаление зубов мудрости', 'Минимум отечности', 'Поддержка после процедуры'],
      features_kg: ['Акыл тиштерин жулуу', 'Аз шишик', 'Процедурадан кийин колдоо']
    },
    {
      id: 'kids',
      icon: '🧸',
      category: 'kids',
      duration: '20–40 мин',
      price: 'от 1 200 сом',
      title_ru: 'Детская стоматология',
      title_kg: 'Балдар стоматологиясы',
      desc_ru: 'Лечение молочных зубов в игровой форме, герметизация фиссур, фторирование и бережная адаптация ребенка к врачу.',
      desc_kg: 'Сүт тиштерин оюн түрүндө дарылоо, фторирование жана баланы стоматологго көнүктүрүү.',
      features_ru: ['Без стресса и страха', 'Безопасные материалы', 'Опытный детский врач'],
      features_kg: ['Стрессиз жана коркуусуз', 'Коопсуз материалдар', 'Тажрыйбалуу балдар врачы']
    }
  ],
  doctors: [
    {
      id: 'almaz',
      name: 'Алмаз Асанов',
      spec_ru: 'Главный врач • Врач-ортодонт',
      spec_kg: 'Башкы дарыгер • Ортодонт',
      exp: '8+ лет стажа',
      education_ru: 'КГМА им. И.К. Ахунбаева, ординатура по специальности «Ортодонтия». Сертифицированный специалист по брекет-системам и элайнерам.',
      education_kg: 'И.К. Ахунбаев атындагы КММА, «Ортодонтия» боюнча ординатура. Брекет-системалар боюнча сертификатталган адис.',
      photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
      patients: '8000+ пациентов'
    },
    {
      id: 'aidana',
      name: 'Айдана Бекова',
      spec_ru: 'Стоматолог-терапевт, эндодонтист',
      spec_kg: 'Стоматолог-терапевт, эндодонтист',
      exp: '7 лет стажа',
      education_ru: 'КРСУ, специализация по эндодонтическому лечению под микроскопом и эстетической реставрации зубов.',
      education_kg: 'КРСУ, микроскоп астында эндодонтиялык дарылоо жана эстетикалык реставрация боюнча адистик.',
      photo: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=600&q=80',
      patients: '3500+ пациентов'
    },
    {
      id: 'timur',
      name: 'Тимур Осмонов',
      spec_ru: 'Хирург-имплантолог',
      spec_kg: 'Хирург-имплантолог',
      exp: '10 лет стажа',
      education_ru: 'КГМА, курсы имплантологии Straumann & Nobel Biocare, костная пластика и All-on-4/6.',
      education_kg: 'КГМА, Straumann & Nobel Biocare имплантология курстары, сөөк пластикасы жана All-on-4/6.',
      photo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80',
      patients: '4000+ операций'
    },
    {
      id: 'aliya',
      name: 'Алия Садыкова',
      spec_ru: 'Детский стоматолог',
      spec_kg: 'Балдар стоматологу',
      exp: '6 лет стажа',
      education_ru: 'КГМА, детская стоматология, адаптационные протоколы и профилактика кариеса у детей.',
      education_kg: 'КГМА, балдар стоматологиясы, балдарда кариести алдын алуу жана адаптация.',
      photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
      patients: '2800+ детей'
    }
  ],
  gallery: [
    {
      id: 'g1',
      category: 'braces',
      title_ru: 'Исправление скученности зубов (брекеты)',
      title_kg: 'Тиштердин тыгыздыгын брекет менен оңдоо',
      period: '14 месяцев',
      before: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80',
      after: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'g2',
      category: 'braces',
      title_ru: 'Керамические брекеты и коррекция прикуса',
      title_kg: 'Керамикалык брекеттер жана тишти түзөтүү',
      period: '18 месяцев',
      before: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=800&q=80',
      after: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'g3',
      category: 'implant',
      title_ru: 'Имплантация переднего зуба под ключ',
      title_kg: 'Алдыңкы тишти имплантациялоо',
      period: '4 месяца',
      before: 'https://images.unsplash.com/photo-1595003500447-804d5e5e0d3b?auto=format&fit=crop&w=800&q=80',
      after: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'g4',
      category: 'esthetic',
      title_ru: 'Отбеливание ZOOM 4 + реставрация',
      title_kg: 'ZOOM 4 агартуу жана реставрация',
      period: '1 визит',
      before: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=800&q=80',
      after: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80'
    }
  ],
  reviews: [
    {
      id: 'r1',
      name: 'Айбек К.',
      service_ru: 'Брекеты, 14 месяцев',
      service_kg: 'Брекеттер, 14 ай',
      rating: 5,
      text_ru: 'Отличная клиника! Доктор Алмаз подробно объяснил план лечения, поставил надежные брекеты. За год улыбка полностью преобразилась, прикус идеальный.',
      text_kg: 'Мыкты клиника! Дарыгер Алмаз планды түшүндүрүп, брекеттерди койду. Бир жылда жылмаюум таптакыр өзгөрдү.'
    },
    {
      id: 'r2',
      name: 'Нурзат С.',
      service_ru: 'Имплантация Osstem',
      service_kg: 'Osstem имплантация',
      rating: 5,
      text_ru: 'Поставили имплант на нижнюю челюсть. Прошло без боли, все стерильно, врач на связи даже после процедуры. Рекомендую в Бишкеке!',
      text_kg: 'Төмөнкү жаакка имплант коюлду. Ооруусуз өттү, бардыгы стерилдүү. Бишкекте сунуштайм!'
    },
    {
      id: 'r3',
      name: 'Елена В.',
      service_ru: 'Отбеливание + гигиена',
      service_kg: 'Агартуу + гигиена',
      rating: 5,
      text_ru: 'Делала AirFlow и отбеливание перед свадьбой. Результат потрясающий, зубы посветлели на несколько тонов без чувствительности.',
      text_kg: 'Той алдында AirFlow жана агартуу жасаттым. Натыйжа укмуш, тиштер бир нече тонго ак болду.'
    },
    {
      id: 'r4',
      name: 'Бакыт О.',
      service_ru: 'Лечение зуба мудрости',
      service_kg: 'Акыл тишин дарылоо',
      rating: 5,
      text_ru: 'Долго боялся удалять «восьмерку», но здесь все сделали максимально аккуратно и быстро. Отека почти не было.',
      text_kg: '«Сегизинчи» тишти жулуудан коркчум, биринчи жолу абдан тез жана оңой өттү.'
    }
  ],
  bookings: [
    {
      id: 'B-1001',
      name: 'Айпери М.',
      phone: '+996 555 123 456',
      service: 'Брекеты и Ортодонтия',
      doctor: 'Алмаз Асанов',
      date: '2025-05-20',
      time: '10:30',
      comment: 'Хочу консультацию по керамическим брекетам',
      status: 'new',
      createdAt: '2025-05-15 14:22'
    }
  ]
};

/* --------------------------------------------------------------------------
   2. I18N DICTIONARY (RU & KG)
   -------------------------------------------------------------------------- */
const I18N = {
  ru: {
    topbar_status: 'Принимаем пациентов в Бишкеке • Предварительная запись открыта',
    logo_sub: 'Стоматология & Ортодонтия',
    nav_home: 'Главная',
    nav_services: 'Услуги',
    nav_doctors: 'Специалисты',
    nav_gallery: 'До / После',
    nav_promos: 'Акции',
    nav_reviews: 'Отзывы',
    nav_booking: 'Онлайн-запись',
    nav_contacts: 'Контакты',
    btn_book: 'Записаться',
    hero_badge: 'Ортодонт с 8-летним стажем • 8000+ пациентов',
    hero_title_1: 'Здоровая и уверенная улыбка',
    hero_title_2: 'без компромиссов',
    hero_desc: 'Премиальная стоматология в Бишкеке. Надежные брекет-системы, цифровая диагностика, имплантация и лечение без боли. Индивидуальный план для каждого пациента.',
    hero_cta_primary: 'Записаться на консультацию',
    hero_cta_secondary: 'Наши специалисты',
    hero_trust_text: 'Более 8000 довольных пациентов в Бишкеке и регионах',
    fc1_title: '8+ лет практики',
    fc1_sub: 'Врач-ортодонт Алмаз',
    fc2_title: 'Стерильность 100%',
    fc2_sub: 'Европейский протокол',
    stat_1: 'Лет стажа ортодонта',
    stat_2: 'Довольных пациентов',
    stat_3: 'Направлений лечения',
    stat_4: 'Рекомендуют друзьям',
    adv_tag: 'Почему выбирают нас',
    adv_title: 'Стандарты премиальной стоматологии',
    adv_subtitle: 'Мы объединили современные технологии, доказательную медицину и внимательное отношение к каждому пациенту.',
    adv_1_title: 'Надежные брекет-системы и ортодонтия',
    adv_1_desc: 'Используем только сертифицированные брекет-системы и прозрачные элайнеры. Точная цифровая диагностика прикуса и 3D-моделирование результата до начала лечения.',
    adv_1_hl: '8+ лет специализированного стажа у главврача',
    adv_2_title: 'Лечение без боли и стресса',
    adv_2_desc: 'Современная анестезия, компьютерная диагностика и бережный подход даже в сложных клинических случаях.',
    adv_3_title: 'Гарантия и стерильность',
    adv_3_desc: 'Автоклавы класса B, одноразовые расходники и официальная гарантия на все виды работ.',
    adv_4_title: 'Команда врачей и доступные цены',
    adv_4_desc: 'Все виды стоматологических услуг в одном месте: терапия, хирургия, имплантация, протезирование, детский прием и ортодонтия. Прозрачный план лечения с фиксированной сметой.',
    serv_tag: 'Направления клиники',
    serv_title: 'Все виды стоматологических услуг',
    serv_subtitle: 'Подробные условия, состав лечения и актуальные цены. Нажмите «Записаться», чтобы выбрать услугу в форме.',
    serv_book_btn: 'Записаться',
    promo_tag: 'Специальные предложения',
    promo_title: 'Акции и выгодные пакеты',
    promo_1_badge: 'Хит сезона',
    promo_1_title: 'Бесплатная консультация ортодонта + план лечения',
    promo_1_desc: 'При записи через сайт: осмотр, оценка прикуса и составление пошагового плана исправления на брекетах или элайнерах — 0 сом.',
    promo_2_badge: 'Комплекс',
    promo_2_title: 'Профессиональная гигиена + AirFlow + отбеливание',
    promo_2_desc: 'Комплексный уход за полостью рта перед установкой брекетов или после снятия системы. Скидка 20% на пакет.',
    promo_3_badge: 'Рассрочка 0%',
    promo_3_title: 'Лечение на брекетах в рассрочку до 12 месяцев',
    promo_3_desc: 'Начните исправление прикуса сегодня с комфортными платежами без переплаты и банковских процентов.',
    promo_3_price: 'от 4 500 сом/мес',
    promo_btn: 'Получить предложение',
    promo_disclaimer: '*Демонстрационные условия акций для презентации сайта. Точные условия уточняйте у администратора.',
    doc_tag: 'Наша команда',
    doc_title: 'Опытные специалисты клиники',
    doc_subtitle: 'Врачи с профильным образованием, регулярным повышением квалификации и тысячами успешных случаев.',
    doc_more: 'Подробнее',
    doc_book: 'Запись',
    gal_tag: 'Результаты работ',
    gal_title: 'Галерея: До и После',
    gal_subtitle: 'Потяните ползунок, чтобы сравнить результат, или нажмите на карточку для увеличения.',
    filter_all: 'Все работы',
    filter_braces: 'Брекеты и прикус',
    filter_implant: 'Имплантация',
    filter_esthetic: 'Эстетика и отбеливание',
    gal_zoom: 'Увеличить',
    rev_tag: 'Мнения пациентов',
    rev_title: 'Отзывы о лечении в ALMAZ DENTAL',
    rev_subtitle: 'Ниже представлены демонстрационные примеры отзывов для презентации интерфейса.',
    rev_based_on: 'На основе 8000+ визитов и отзывов',
    demo_review_badge: 'Демо-пример отзыва',
    book_tag: 'Онлайн-запись',
    book_title: 'Запишитесь на удобное время',
    book_desc: 'Оставьте заявку на сайте — администратор свяжется с вами в WhatsApp или по телефону для подтверждения даты и времени визита.',
    book_perk_1: 'Бесплатная первичная консультация по акции',
    book_perk_2: 'Подбор удобного времени с 09:00 до 19:00',
    book_perk_3: 'Индивидуальный план и фиксированная смета',
    book_fast_contact: 'Нужна быстрая запись?',
    form_name: 'Ваше имя *',
    form_phone: 'Телефон / WhatsApp *',
    form_service: 'Услуга *',
    form_doctor: 'Специалист',
    form_doctor_any: 'Любой свободный врач',
    form_date: 'Желаемая дата *',
    form_time: 'Удобное время *',
    form_comment: 'Комментарий (необязательно)',
    form_submit: 'Подтвердить заявку',
    form_privacy: 'Нажимая кнопку, вы соглашаетесь на обработку контактных данных для записи на прием.',
    err_name: 'Укажите имя (минимум 2 символа)',
    err_phone: 'Введите корректный номер телефона',
    cont_tag: 'Контакты',
    cont_title: 'Как нас найти в Бишкеке',
    cont_address_label: 'Адрес клиники',
    cont_phone_label: 'Телефон и WhatsApp',
    cont_hours_label: 'График работы',
    cont_hours_val: 'Пн – Сб: 09:00 – 19:00 • Вс: по предварительной записи',
    btn_route_google: 'Маршрут в Google Maps',
    btn_route_2gis: 'Открыть в 2GIS',
    footer_desc: 'Современная стоматология и ортодонтия в Бишкеке. Здоровые улыбки для всей семьи.',
    footer_nav: 'Навигация',
    footer_contacts: 'Контакты',
    footer_demo: 'Демо-доступ',
    footer_demo_desc: 'Панель управления контентом (демо-режим на базе браузера)',
    btn_admin: 'Открыть админ-панель',
    footer_rights: 'Демонстрационный сайт для презентации клиенту.',
    modal_conf_title: 'Заявка успешно отправлена!',
    modal_conf_note: 'Администратор свяжется с вами в ближайшее время. Вы также можете продублировать запись в WhatsApp.',
    modal_wa_btn: 'Продублировать в WhatsApp',
    modal_ok: 'Понятно',
    admin_title: 'Панель управления сайтом (Демо)',
    admin_sub: 'Изменения сохраняются в localStorage браузера и сразу обновляют сайт.',
    admin_tab_bookings: 'Заявки',
    admin_tab_services: 'Услуги и цены',
    admin_tab_doctors: 'Врачи',
    admin_tab_gallery: 'Галерея',
    admin_tab_reviews: 'Отзывы',
    admin_tab_settings: 'Настройки / Бэкап'
  },
  kg: {
    topbar_status: 'Бишкекте бейтаптарды кабыл алабыз • Алдын ала жазылуу ачык',
    logo_sub: 'Стоматология & Ортодонтия',
    nav_home: 'Башкы бет',
    nav_services: 'Кызматтар',
    nav_doctors: 'Адистер',
    nav_gallery: 'Мурун / Кийин',
    nav_promos: 'Акциялар',
    nav_reviews: 'Пикирлер',
    nav_booking: 'Онлайн-жазылуу',
    nav_contacts: 'Байланыш',
    btn_book: 'Жазылуу',
    hero_badge: '8 жылдык стажы бар ортодонт • 8000+ бейтап',
    hero_title_1: 'Дени сак жана ишенимдүү жылмаюу',
    hero_title_2: 'компромисссиз',
    hero_desc: 'Бишкектеги премиум стоматология. Ишенимдүү брекет-системалар, цифралык диагностика, имплантация жана ооруусуз дарылоо.',
    hero_cta_primary: 'Консультацияга жазылуу',
    hero_cta_secondary: 'Биздин адистер',
    hero_trust_text: 'Бишкек жана аймактар боюнча 8000ден ашык ыраазы бейтаптар',
    fc1_title: '8+ жыл тажрыйба',
    fc1_sub: 'Ортодонт дарыгер Алмаз',
    fc2_title: '100% стерилдүүлүк',
    fc2_sub: 'Европалык протокол',
    stat_1: 'Ортодонттун стажы',
    stat_2: 'Ыраазы бейтаптар',
    stat_3: 'Дарылоо багыттары',
    stat_4: 'Досторуна сунуштайт',
    adv_tag: 'Эмнеге бизди тандашат',
    adv_title: 'Премиум стоматология стандарттары',
    adv_subtitle: 'Заманбап технологияларды, далилдүү медицинаны жана ар бир бейтапка көңүл бурууну айкалыштырдык.',
    adv_1_title: 'Ишенимдүү брекет-системалар жана ортодонтия',
    adv_1_desc: 'Сертификатталган брекет-системалар жана элайнерлер. Тишти тууралоонун 3D-диагностикасы.',
    adv_1_hl: 'Башкы дарыгердин 8+ жылдык адистик стажы',
    adv_2_title: 'Ооруусуз жана стрессиз дарылоо',
    adv_2_desc: 'Заманбап анестезия, компьютердик диагностика жана аяр мамиле.',
    adv_3_title: 'Кепилдик жана стерилдүүлүк',
    adv_3_desc: 'B классындагы автоклавдар, бир жолку колдонулуучу материалдар жана расмий кепилдик.',
    adv_4_title: 'Дарыгерлер командасы жана ыңгайлуу баа',
    adv_4_desc: 'Бардык стоматологиялык кызматтар бир жерде: терапия, хирургия, имплантация, протездөө, балдар жана ортодонтия.',
    serv_tag: 'Клиника багыттары',
    serv_title: 'Стоматологиялык кызматтардын бардык түрлөрү',
    serv_subtitle: 'Толук шарттар, дарылоо курамы жана баалар. Формага тандоо үчүн «Жазылуу» баскычын басыңыз.',
    serv_book_btn: 'Жазылуу',
    promo_tag: 'Атайын сунуштар',
    promo_title: 'Акциялар жана пайдалуу пакеттер',
    promo_1_badge: 'Сезондун хити',
    promo_1_title: 'Ортодонттун акысыз консультациясы + дарылоо планы',
    promo_1_desc: 'Сайт аркылуу жазылганда: кароо, тиштин абалын баалоо жана брекет/элайнер планы — 0 сом.',
    promo_2_badge: 'Комплекс',
    promo_2_title: 'Кесиптик гигиена + AirFlow + агартуу',
    promo_2_desc: 'Брекет коюудан мурун же кийин ооз көңдөйүн комплекстик тазалоо. 20% арзандатуу.',
    promo_3_badge: '0% бөлүп төлөө',
    promo_3_title: 'Брекет менен дарылоону 12 айга бөлүп төлөө',
    promo_3_desc: 'Бүгүн эле баштаңыз, пайызсыз ыңгайлуу төлөмдөр менен.',
    promo_3_price: 'айына 4 500 сомдон',
    promo_btn: 'Сунушту алуу',
    promo_disclaimer: '*Демонстрациялык акция шарттары. Так маалыматты администратордон билиңиз.',
    doc_tag: 'Биздин команда',
    doc_title: 'Клиниканын тажрыйбалуу адистери',
    doc_subtitle: 'Профилдик билимге ээ, дайыма квалификациясын жогорулатып турган дарыгерлер.',
    doc_more: 'Кененирээк',
    doc_book: 'Жазылуу',
    gal_tag: 'Иштин натыйжалары',
    gal_title: 'Галерея: Мурун жана Кийин',
    gal_subtitle: 'Натыйжаны салыштыруу үчүн сыдыргычты жылдырыңыз же чоңойтуу үчүн басыңыз.',
    filter_all: 'Бардык иштер',
    filter_braces: 'Брекеттер жана тиш',
    filter_implant: 'Имплантация',
    filter_esthetic: 'Эстетика жана агартуу',
    gal_zoom: 'Чоңойтуу',
    rev_tag: 'Бейтаптардын пикирлери',
    rev_title: 'ALMAZ DENTAL жөнүндө пикирлер',
    rev_subtitle: 'Төмөндө интерфейсти көрсөтүү үчүн демонстрациялык пикирлер берилген.',
    rev_based_on: '8000+ кабыл алуу жана пикирдин негизинде',
    demo_review_badge: 'Демо-пикир үлгүсү',
    book_tag: 'Онлайн-жазылуу',
    book_title: 'Ыңгайлуу убакытка жазылыңыз',
    book_desc: 'Сайтка арыз калтырыңыз — администратор WhatsApp же телефон аркылуу байланышып, убакытты тактайт.',
    book_perk_1: 'Акция боюнча акысыз алгачкы консультация',
    book_perk_2: '09:00дөн 19:00гө чейин ыңгайлуу убакыт тандоо',
    book_perk_3: 'Жеке план жана так смета',
    book_fast_contact: 'Тез жазылуу керекпи?',
    form_name: 'Сиздин атыңыз *',
    form_phone: 'Телефон / WhatsApp *',
    form_service: 'Кызмат *',
    form_doctor: 'Адис',
    form_doctor_any: 'Каалаган бош дарыгер',
    form_date: 'Каалаган күн *',
    form_time: 'Ыңгайлуу убакыт *',
    form_comment: 'Комментарий (милдеттүү эмес)',
    form_submit: 'Арызды ырастоо',
    form_privacy: 'Баскычты басуу менен байланыш маалыматтарын иштетүүгө макул болосуз.',
    err_name: 'Атыңызды жазыңыз (кеминде 2 тамга)',
    err_phone: 'Туура телефон номерин киргизиңиз',
    cont_tag: 'Байланыш',
    cont_title: 'Бишкектен бизди кантип табууга болот',
    cont_address_label: 'Клиниканын дареги',
    cont_phone_label: 'Телефон жана WhatsApp',
    cont_hours_label: 'Иш убактысы',
    cont_hours_val: 'Дүй – Ишм: 09:00 – 19:00 • Жек: алдын ала жазылуу боюнча',
    btn_route_google: 'Google Maps маршруту',
    btn_route_2gis: '2GIS ачуу',
    footer_desc: 'Бишкектеги заманбап стоматология жана ортодонтия. Үй-бүлөңүз үчүн дени сак жылмаюу.',
    footer_nav: 'Навигация',
    footer_contacts: 'Байланыш',
    footer_demo: 'Демо-кирүү',
    footer_demo_desc: 'Контентти башкаруу панели (браузердеги демо-режим)',
    btn_admin: 'Админ-панелди ачуу',
    footer_rights: 'Кардарга көрсөтүү үчүн демонстрациялык сайт.',
    modal_conf_title: 'Арыз ийгиликтүү жөнөтүлдү!',
    modal_conf_note: 'Администратор жакын арада сиз менен байланышат. WhatsApp аркылуу да кайталап жаза аласыз.',
    modal_wa_btn: 'WhatsApp аркылуу кайталоо',
    modal_ok: 'Түшүнүктүү',
    admin_title: 'Сайтты башкаруу панели (Демо)',
    admin_sub: 'Өзгөртүүлөр браузердин localStorage сакталып, сайтта дароо жаңыланат.',
    admin_tab_bookings: 'Арыздар',
    admin_tab_services: 'Кызматтар жана баалар',
    admin_tab_doctors: 'Дарыгерлер',
    admin_tab_gallery: 'Галерея',
    admin_tab_reviews: 'Пикирлер',
    admin_tab_settings: 'Жөндөөлөр / Бэкап'
  }
};

/* --------------------------------------------------------------------------
   3. STATE MANAGEMENT
   -------------------------------------------------------------------------- */
let state = loadState();
let currentLang = localStorage.getItem(LANG_KEY) || 'ru';
let activeGalleryFilter = 'all';

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && parsed.services && parsed.doctors) return parsed;
    }
  } catch (e) {
    console.warn('State parse error:', e);
  }
  return JSON.parse(JSON.stringify(DEFAULT_DATA));
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || I18N.ru[key] || key;
}

/* --------------------------------------------------------------------------
   4. RENDER FUNCTIONS
   -------------------------------------------------------------------------- */
function renderAll() {
  applyTranslations();
  renderServices();
  renderDoctors();
  renderGallery();
  renderReviews();
  populateSelects();
  updateContactInfo();
}

function applyTranslations() {
  document.documentElement.lang = currentLang === 'kg' ? 'ky' : 'ru';
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (I18N[currentLang] && I18N[currentLang][key]) {
      el.textContent = I18N[currentLang][key];
    }
  });
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === currentLang);
  });
  // Update select options placeholder
  const docSelect = document.getElementById('bookDoctor');
  if (docSelect && docSelect.options[0]) {
    docSelect.options[0].textContent = t('form_doctor_any');
  }
}

function renderServices() {
  const grid = document.getElementById('servicesGrid');
  if (!grid) return;
  grid.innerHTML = state.services.map((s, idx) => {
    const title = currentLang === 'kg' && s.title_kg ? s.title_kg : s.title_ru;
    const desc = currentLang === 'kg' && s.desc_kg ? s.desc_kg : s.desc_ru;
    const features = (currentLang === 'kg' && s.features_kg ? s.features_kg : s.features_ru) || [];
    return `
      <article class="service-card reveal visible" style="transition-delay:${(idx % 3) * 0.08}s">
        <div>
          <div class="service-top">
            <div class="service-icon">${s.icon || '🦷'}</div>
            <span class="service-duration">${s.duration || '30–60 мин'}</span>
          </div>
          <h3>${title}</h3>
          <p>${desc}</p>
          <ul class="service-features">
            ${features.map(f => `<li>${f}</li>`).join('')}
          </ul>
        </div>
        <div class="service-footer">
          <div class="service-price">
            <small>Стоимость</small>
            <strong>${s.price}</strong>
          </div>
          <button class="btn btn-primary btn-sm open-booking-btn" data-service="${s.id}">${t('serv_book_btn')}</button>
        </div>
      </article>
    `;
  }).join('');
}

function renderDoctors() {
  const grid = document.getElementById('doctorsGrid');
  if (!grid) return;
  grid.innerHTML = state.doctors.map((d, idx) => {
    const spec = currentLang === 'kg' && d.spec_kg ? d.spec_kg : d.spec_ru;
    const edu = currentLang === 'kg' && d.education_kg ? d.education_kg : d.education_ru;
    return `
      <article class="doctor-card reveal visible" style="transition-delay:${(idx % 4) * 0.08}s">
        <div class="doctor-photo">
          <img src="${d.photo}" alt="${d.name}" loading="lazy">
          <span class="doctor-exp-badge">${d.exp}</span>
        </div>
        <div class="doctor-body">
          <h3>${d.name}</h3>
          <div class="doctor-spec">${spec}</div>
          <p class="doctor-edu">${edu}</p>
          <div class="doctor-actions">
            <button class="btn btn-outline btn-sm" onclick="openDoctorModal('${d.id}')">${t('doc_more')}</button>
            <button class="btn btn-primary btn-sm open-booking-btn" data-doctor="${d.id}">${t('doc_book')}</button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function renderGallery() {
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;
  const items = state.gallery.filter(g => activeGalleryFilter === 'all' || g.category === activeGalleryFilter);
  grid.innerHTML = items.map((g, idx) => {
    const title = currentLang === 'kg' && g.title_kg ? g.title_kg : g.title_ru;
    return `
      <article class="gallery-card reveal visible" style="transition-delay:${(idx % 3) * 0.08}s">
        <div class="ba-slider" data-id="${g.id}">
          <div class="ba-after">
            <img src="${g.after}" alt="${title} — после" loading="lazy">
          </div>
          <div class="ba-before">
            <img src="${g.before}" alt="${title} — до" loading="lazy">
          </div>
          <span class="ba-label ba-label-before">До / Мурун</span>
          <span class="ba-label ba-label-after">После / Кийин</span>
          <div class="ba-handle">↔</div>
        </div>
        <div class="gallery-info">
          <div>
            <h4>${title}</h4>
            <span>${g.period || ''}</span>
          </div>
          <button class="zoom-btn" onclick="openLightbox('${g.id}')">${t('gal_zoom')}</button>
        </div>
      </article>
    `;
  }).join('');
  initBeforeAfterSliders();
}

function renderReviews() {
  const grid = document.getElementById('reviewsGrid');
  if (!grid) return;
  grid.innerHTML = state.reviews.map((r, idx) => {
    const service = currentLang === 'kg' && r.service_kg ? r.service_kg : r.service_ru;
    const text = currentLang === 'kg' && r.text_kg ? r.text_kg : r.text_ru;
    const stars = '★'.repeat(r.rating || 5) + '☆'.repeat(5 - (r.rating || 5));
    return `
      <article class="review-card reveal visible" style="transition-delay:${(idx % 3) * 0.08}s">
        <div class="review-top">
          <span class="review-stars">${stars}</span>
          <span class="demo-tag">${t('demo_review_badge')}</span>
        </div>
        <p class="review-text">«${text}»</p>
        <div class="review-author">
          <div class="review-avatar">${(r.name || 'П').charAt(0)}</div>
          <div>
            <strong>${r.name}</strong>
            <span>${service}</span>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function populateSelects() {
  const serviceSelect = document.getElementById('bookService');
  const doctorSelect = document.getElementById('bookDoctor');
  if (serviceSelect) {
    const prev = serviceSelect.value;
    serviceSelect.innerHTML = state.services.map(s => {
      const title = currentLang === 'kg' && s.title_kg ? s.title_kg : s.title_ru;
      return `<option value="${s.id}">${title} (${s.price})</option>`;
    }).join('');
    if (prev) serviceSelect.value = prev;
  }
  if (doctorSelect) {
    const prev = doctorSelect.value;
    doctorSelect.innerHTML = `<option value="any">${t('form_doctor_any')}</option>` +
      state.doctors.map(d => `<option value="${d.id}">${d.name}</option>`).join('');
    if (prev) doctorSelect.value = prev;
  }
}

function updateContactInfo() {
  const addrEl = document.getElementById('contactAddress');
  if (addrEl && state.settings && state.settings.address) {
    addrEl.textContent = state.settings.address;
  }
}

/* --------------------------------------------------------------------------
   5. BEFORE/AFTER INTERACTIVE SLIDERS
   -------------------------------------------------------------------------- */
function initBeforeAfterSliders() {
  document.querySelectorAll('.ba-slider').forEach(slider => {
    const before = slider.querySelector('.ba-before');
    const beforeImg = slider.querySelector('.ba-before img');
    const handle = slider.querySelector('.ba-handle');

    function syncWidth() {
      if (beforeImg) {
        beforeImg.style.width = slider.offsetWidth + 'px';
      }
    }
    syncWidth();
    window.addEventListener('resize', syncWidth);

    let dragging = false;

    function setPosition(clientX) {
      const rect = slider.getBoundingClientRect();
      let percent = ((clientX - rect.left) / rect.width) * 100;
      percent = Math.max(5, Math.min(95, percent));
      before.style.width = percent + '%';
      if (handle) handle.style.left = percent + '%';
    }

    slider.addEventListener('mousedown', e => { dragging = true; setPosition(e.clientX); });
    window.addEventListener('mouseup', () => dragging = false);
    window.addEventListener('mousemove', e => { if (dragging) setPosition(e.clientX); });

    slider.addEventListener('touchstart', e => {
      dragging = true;
      if (e.touches[0]) setPosition(e.touches[0].clientX);
    }, { passive: true });
    window.addEventListener('touchend', () => dragging = false);
    window.addEventListener('touchmove', e => {
      if (dragging && e.touches[0]) setPosition(e.touches[0].clientX);
    }, { passive: true });
  });
}

/* --------------------------------------------------------------------------
   6. MODALS: LIGHTBOX, DOCTOR DETAIL, BOOKING CONFIRM
   -------------------------------------------------------------------------- */
function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  if (!document.querySelector('.modal.open')) {
    document.body.style.overflow = '';
  }
}

window.openLightbox = function(galleryId) {
  const item = state.gallery.find(g => g.id === galleryId);
  if (!item) return;
  const title = currentLang === 'kg' && item.title_kg ? item.title_kg : item.title_ru;
  const body = document.getElementById('lightboxBody');
  const caption = document.getElementById('lightboxCaption');
  body.innerHTML = `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
      <div style="position:relative">
        <span class="ba-label ba-label-before">До / Мурун</span>
        <img src="${item.before}" alt="До">
      </div>
      <div style="position:relative">
        <span class="ba-label ba-label-after">После / Кийин</span>
        <img src="${item.after}" alt="После">
      </div>
    </div>
  `;
  caption.textContent = `${title} • ${item.period || ''}`;
  openModal('lightboxModal');
};

window.openDoctorModal = function(doctorId) {
  const doc = state.doctors.find(d => d.id === doctorId);
  if (!doc) return;
  const spec = currentLang === 'kg' && doc.spec_kg ? doc.spec_kg : doc.spec_ru;
  const edu = currentLang === 'kg' && doc.education_kg ? doc.education_kg : doc.education_ru;
  const body = document.getElementById('doctorModalBody');
  body.innerHTML = `
    <div class="doc-modal-grid">
      <img src="${doc.photo}" alt="${doc.name}">
      <div class="doc-modal-info">
        <h3>${doc.name}</h3>
        <div class="spec">${spec}</div>
        <p><strong>Стаж:</strong> ${doc.exp} • ${doc.patients || '1000+ пациентов'}</p>
        <p>${edu}</p>
        <div style="margin-top:18px">
          <button class="btn btn-primary open-booking-btn" data-doctor="${doc.id}" onclick="document.getElementById('doctorModal').classList.remove('open')">${t('doc_book')}</button>
        </div>
      </div>
    </div>
  `;
  openModal('doctorModal');
};

/* --------------------------------------------------------------------------
   7. BOOKING FORM LOGIC
   -------------------------------------------------------------------------- */
function setupBookingForm() {
  const form = document.getElementById('bookingForm');
  const dateInput = document.getElementById('bookDate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    if (!dateInput.value) dateInput.value = today;
  }

  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const nameInput = document.getElementById('bookName');
    const phoneInput = document.getElementById('bookPhone');
    const serviceInput = document.getElementById('bookService');
    const doctorInput = document.getElementById('bookDoctor');
    const timeInput = document.getElementById('bookTime');
    const commentInput = document.getElementById('bookComment');

    let valid = true;

    const nameVal = nameInput.value.trim();
    if (nameVal.length < 2) {
      nameInput.closest('.form-group').classList.add('invalid');
      valid = false;
    } else {
      nameInput.closest('.form-group').classList.remove('invalid');
    }

    const phoneVal = phoneInput.value.trim();
    if (phoneVal.replace(/\D/g, '').length < 7) {
      phoneInput.closest('.form-group').classList.add('invalid');
      valid = false;
    } else {
      phoneInput.closest('.form-group').classList.remove('invalid');
    }

    if (!valid) return;

    const selectedServiceObj = state.services.find(s => s.id === serviceInput.value) || state.services[0];
    const serviceTitle = currentLang === 'kg' && selectedServiceObj.title_kg ? selectedServiceObj.title_kg : selectedServiceObj.title_ru;

    const selectedDoctorObj = state.doctors.find(d => d.id === doctorInput.value);
    const doctorName = selectedDoctorObj ? selectedDoctorObj.name : t('form_doctor_any');

    const newBooking = {
      id: 'B-' + Math.floor(1000 + Math.random() * 9000),
      name: nameVal,
      phone: phoneVal,
      service: serviceTitle,
      serviceId: serviceInput.value,
      doctor: doctorName,
      date: dateInput.value,
      time: timeInput.value,
      comment: commentInput.value.trim(),
      status: 'new',
      createdAt: new Date().toLocaleString('ru-RU')
    };

    state.bookings.unshift(newBooking);
    saveState();

    // Show confirmation modal
    const details = document.getElementById('confirmDetails');
    details.innerHTML = `
      <strong>Номер заявки:</strong> ${newBooking.id}<br>
      <strong>Пациент:</strong> ${newBooking.name} (${newBooking.phone})<br>
      <strong>Услуга:</strong> ${newBooking.service}<br>
      <strong>Врач:</strong> ${newBooking.doctor}<br>
      <strong>Дата и время:</strong> ${newBooking.date} в ${newBooking.time}
    `;

    const waText = encodeURIComponent(
      `Здравствуйте! Я оставил(а) заявку №${newBooking.id} на сайте ALMAZ DENTAL.%0A` +
      `Имя: ${newBooking.name}%0AУслуга: ${newBooking.service}%0AВрач: ${newBooking.doctor}%0A` +
      `Дата: ${newBooking.date} в ${newBooking.time}`
    );
    const waLink = document.getElementById('confirmWaLink');
    if (waLink) waLink.href = `https://wa.me/996707433226?text=${waText}`;

    openModal('confirmModal');
    form.reset();
    if (dateInput) dateInput.value = new Date().toISOString().split('T')[0];
    showToast('Заявка создана и сохранена в админ-панели');
  });
}

/* Prefill service/doctor on clicking any "Записаться" button */
document.addEventListener('click', e => {
  const btn = e.target.closest('.open-booking-btn');
  if (!btn) return;
  const serviceId = btn.getAttribute('data-service');
  const doctorId = btn.getAttribute('data-doctor');

  if (serviceId) {
    const sel = document.getElementById('bookService');
    if (sel) sel.value = serviceId;
  }
  if (doctorId) {
    const docSel = document.getElementById('bookDoctor');
    if (docSel) docSel.value = doctorId;
  }

  // Close mobile drawer if open
  closeMobileDrawer();

  // Smooth scroll to booking section
  const bookingSection = document.getElementById('booking');
  if (bookingSection) {
    bookingSection.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      const nameInput = document.getElementById('bookName');
      if (nameInput) nameInput.focus({ preventScroll: true });
    }, 600);
  }
});

/* --------------------------------------------------------------------------
   8. TOAST NOTIFICATION
   -------------------------------------------------------------------------- */
function showToast(message) {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

/* --------------------------------------------------------------------------
   9. ADMIN PANEL (CRUD + BACKUP)
   -------------------------------------------------------------------------- */
let activeAdminTab = 'bookings';

window.openAdminPanel = function() {
  renderAdminPanel();
  openModal('adminModal');
};

function renderAdminPanel() {
  const body = document.getElementById('adminBody');
  if (!body) return;

  if (activeAdminTab === 'bookings') {
    body.innerHTML = `
      <div class="admin-actions-bar">
        <span style="font-size:13px;color:#5c727f">Всего заявок: <strong>${state.bookings.length}</strong>. Для боевого режима подключите сервер (см. инструкцию).</span>
      </div>
      <table class="admin-table">
        <thead>
          <tr><th>ID</th><th>Пациент</th><th>Услуга / Врач</th><th>Дата</th><th>Статус</th><th></th></tr>
        </thead>
        <tbody>
          ${state.bookings.map(b => `
            <tr>
              <td><strong>${b.id}</strong></td>
              <td>${b.name}<br><small style="color:#5c727f">${b.phone}</small></td>
              <td>${b.service}<br><small style="color:#5c727f">${b.doctor}</small></td>
              <td>${b.date}<br><small>${b.time}</small></td>
              <td><span class="status-pill ${b.status === 'done' ? 'status-done' : 'status-new'}">${b.status === 'done' ? 'Завершена' : 'Новая'}</span></td>
              <td>
                <button class="btn btn-outline btn-sm" onclick="toggleBookingStatus('${b.id}')">${b.status === 'done' ? 'Открыть' : 'Готово'}</button>
                <button class="btn btn-danger btn-sm" onclick="deleteBooking('${b.id}')">✕</button>
              </td>
            </tr>
          `).join('') || '<tr><td colspan="6">Заявок пока нет</td></tr>'}
        </tbody>
      </table>
    `;
  } else if (activeAdminTab === 'services') {
    body.innerHTML = `
      <div class="admin-form-grid">
        <input id="asTitle" placeholder="Название услуги (RU)">
        <input id="asPrice" placeholder="Цена (например: от 15 000 сом)">
        <input id="asDuration" placeholder="Длительность (40 мин)">
        <input id="asIcon" placeholder="Иконка (эмодзи)">
        <textarea id="asDesc" class="full" placeholder="Описание услуги"></textarea>
        <button class="btn btn-primary btn-sm" onclick="addService()">+ Добавить услугу</button>
      </div>
      <table class="admin-table">
        <thead><tr><th>Название</th><th>Цена</th><th>Описание</th><th></th></tr></thead>
        <tbody>
          ${state.services.map(s => `
            <tr>
              <td><strong>${s.icon} ${s.title_ru}</strong></td>
              <td><input type="text" value="${s.price}" onchange="updateServicePrice('${s.id}', this.value)" style="width:130px;padding:5px;border:1px solid #ccc;border-radius:6px"></td>
              <td><small>${s.desc_ru.slice(0, 70)}...</small></td>
              <td><button class="btn btn-danger btn-sm" onclick="deleteService('${s.id}')">Удалить</button></td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  } else if (activeAdminTab === 'doctors') {
    body.innerHTML = `
      <div class="admin-form-grid">
        <input id="adName" placeholder="ФИО врача">
        <input id="adSpec" placeholder="Специализация">
        <input id="adExp" placeholder="Стаж (например: 8 лет)">
        <input id="adPhoto" placeholder="URL фото">
        <textarea id="adEdu" class="full" placeholder="Образование и регалии"></textarea>
        <button class="btn btn-primary btn-sm" onclick="addDoctor()">+ Добавить врача</button>
      </div>
      <table class="admin-table">
        <thead><tr><th>Врач</th><th>Специализация</th><th>Стаж</th><th></th></tr></thead>
        <tbody>
          ${state.doctors.map(d => `
            <tr>
              <td><strong>${d.name}</strong></td>
              <td>${d.spec_ru}</td>
              <td>${d.exp}</td>
              <td><button class="btn btn-danger btn-sm" onclick="deleteDoctor('${d.id}')">Удалить</button></td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  } else if (activeAdminTab === 'gallery') {
    body.innerHTML = `
      <div class="admin-form-grid">
        <input id="agTitle" placeholder="Название кейса">
        <select id="agCat">
          <option value="braces">Брекеты и прикус</option>
          <option value="implant">Имплантация</option>
          <option value="esthetic">Эстетика и отбеливание</option>
        </select>
        <input id="agBefore" placeholder="URL фото ДО">
        <input id="agAfter" placeholder="URL фото ПОСЛЕ">
        <input id="agPeriod" class="full" placeholder="Срок лечения (например: 14 месяцев)">
        <button class="btn btn-primary btn-sm" onclick="addGallery()">+ Добавить работу</button>
      </div>
      <table class="admin-table">
        <thead><tr><th>Кейс</th><th>Категория</th><th>Срок</th><th></th></tr></thead>
        <tbody>
          ${state.gallery.map(g => `
            <tr>
              <td><strong>${g.title_ru}</strong></td>
              <td>${g.category}</td>
              <td>${g.period}</td>
              <td><button class="btn btn-danger btn-sm" onclick="deleteGallery('${g.id}')">Удалить</button></td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  } else if (activeAdminTab === 'reviews') {
    body.innerHTML = `
      <div class="admin-form-grid">
        <input id="arName" placeholder="Имя пациента">
        <input id="arService" placeholder="Услуга">
        <textarea id="arText" class="full" placeholder="Текст отзыва"></textarea>
        <button class="btn btn-primary btn-sm" onclick="addReview()">+ Добавить отзыв</button>
      </div>
      <table class="admin-table">
        <thead><tr><th>Пациент</th><th>Услуга</th><th>Текст</th><th></th></tr></thead>
        <tbody>
          ${state.reviews.map(r => `
            <tr>
              <td><strong>${r.name}</strong></td>
              <td>${r.service_ru}</td>
              <td><small>${r.text_ru.slice(0, 70)}...</small></td>
              <td><button class="btn btn-danger btn-sm" onclick="deleteReview('${r.id}')">Удалить</button></td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  } else if (activeAdminTab === 'settings') {
    body.innerHTML = `
      <div class="admin-form-grid">
        <input id="setPhone" value="${state.settings.phone}" placeholder="Телефон">
        <input id="setWa" value="${state.settings.whatsapp}" placeholder="WhatsApp номер">
        <input id="setInsta" value="${state.settings.instagram}" placeholder="Instagram">
        <input id="setAddress" class="full" value="${state.settings.address}" placeholder="Адрес">
        <button class="btn btn-primary btn-sm" onclick="saveSettings()">Сохранить настройки</button>
      </div>
      <div class="admin-actions-bar" style="margin-top:20px">
        <button class="btn btn-outline btn-sm" onclick="exportJSON()">Скачать бэкап JSON</button>
        <button class="btn btn-danger btn-sm" onclick="resetDemoData()">Сбросить к демо-данным</button>
      </div>
    `;
  }
}

/* Admin CRUD helpers exposed to window */
window.toggleBookingStatus = id => {
  const b = state.bookings.find(x => x.id === id);
  if (b) { b.status = b.status === 'done' ? 'new' : 'done'; saveState(); renderAdminPanel(); }
};
window.deleteBooking = id => {
  state.bookings = state.bookings.filter(x => x.id !== id);
  saveState(); renderAdminPanel(); showToast('Заявка удалена');
};
window.updateServicePrice = (id, val) => {
  const s = state.services.find(x => x.id === id);
  if (s) { s.price = val; saveState(); renderServices(); showToast('Цена обновлена'); }
};
window.addService = () => {
  const title = document.getElementById('asTitle').value.trim();
  const price = document.getElementById('asPrice').value.trim();
  if (!title || !price) return showToast('Заполните название и цену');
  state.services.push({
    id: 's_' + Date.now(),
    icon: document.getElementById('asIcon').value.trim() || '🦷',
    category: 'therapy',
    duration: document.getElementById('asDuration').value.trim() || '30–60 мин',
    price,
    title_ru: title,
    title_kg: title,
    desc_ru: document.getElementById('asDesc').value.trim() || 'Современное стоматологическое лечение.',
    desc_kg: document.getElementById('asDesc').value.trim() || 'Заманбап стоматологиялык дарылоо.',
    features_ru: ['Высокое качество', 'Гарантия клиники'],
    features_kg: ['Жогорку сапат', 'Клиника кепилдиги']
  });
  saveState(); renderServices(); populateSelects(); renderAdminPanel(); showToast('Услуга добавлена');
};
window.deleteService = id => {
  state.services = state.services.filter(x => x.id !== id);
  saveState(); renderServices(); populateSelects(); renderAdminPanel(); showToast('Услуга удалена');
};
window.addDoctor = () => {
  const name = document.getElementById('adName').value.trim();
  const spec = document.getElementById('adSpec').value.trim();
  if (!name || !spec) return showToast('Заполните имя и специализацию');
  state.doctors.push({
    id: 'd_' + Date.now(),
    name,
    spec_ru: spec,
    spec_kg: spec,
    exp: document.getElementById('adExp').value.trim() || '5 лет стажа',
    education_ru: document.getElementById('adEdu').value.trim() || 'Профильное медицинское образование.',
    education_kg: document.getElementById('adEdu').value.trim() || 'Профилдик медициналык билим.',
    photo: document.getElementById('adPhoto').value.trim() || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
    patients: '1000+ пациентов'
  });
  saveState(); renderDoctors(); populateSelects(); renderAdminPanel(); showToast('Врач добавлен');
};
window.deleteDoctor = id => {
  state.doctors = state.doctors.filter(x => x.id !== id);
  saveState(); renderDoctors(); populateSelects(); renderAdminPanel(); showToast('Врач удален');
};
window.addGallery = () => {
  const title = document.getElementById('agTitle').value.trim();
  if (!title) return showToast('Укажите название кейса');
  state.gallery.unshift({
    id: 'g_' + Date.now(),
    category: document.getElementById('agCat').value,
    title_ru: title,
    title_kg: title,
    period: document.getElementById('agPeriod').value.trim() || '12 месяцев',
    before: document.getElementById('agBefore').value.trim() || 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80',
    after: document.getElementById('agAfter').value.trim() || 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80'
  });
  saveState(); renderGallery(); renderAdminPanel(); showToast('Работа добавлена в галерею');
};
window.deleteGallery = id => {
  state.gallery = state.gallery.filter(x => x.id !== id);
  saveState(); renderGallery(); renderAdminPanel(); showToast('Кейс удален');
};
window.addReview = () => {
  const name = document.getElementById('arName').value.trim();
  const text = document.getElementById('arText').value.trim();
  if (!name || !text) return showToast('Заполните имя и текст отзыва');
  state.reviews.unshift({
    id: 'r_' + Date.now(),
    name,
    service_ru: document.getElementById('arService').value.trim() || 'Консультация',
    service_kg: document.getElementById('arService').value.trim() || 'Консультация',
    rating: 5,
    text_ru: text,
    text_kg: text
  });
  saveState(); renderReviews(); renderAdminPanel(); showToast('Отзыв добавлен');
};
window.deleteReview = id => {
  state.reviews = state.reviews.filter(x => x.id !== id);
  saveState(); renderReviews(); renderAdminPanel(); showToast('Отзыв удален');
};
window.saveSettings = () => {
  state.settings.phone = document.getElementById('setPhone').value.trim();
  state.settings.whatsapp = document.getElementById('setWa').value.trim();
  state.settings.instagram = document.getElementById('setInsta').value.trim();
  state.settings.address = document.getElementById('setAddress').value.trim();
  saveState(); updateContactInfo(); showToast('Настройки сохранены');
};
window.exportJSON = () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'almaz_dental_backup.json';
  a.click();
  URL.revokeObjectURL(url);
};
window.resetDemoData = () => {
  if (confirm('Сбросить все изменения и вернуть демо-данные?')) {
    state = JSON.parse(JSON.stringify(DEFAULT_DATA));
    saveState();
    renderAll();
    renderAdminPanel();
    showToast('Демо-данные восстановлены');
  }
};

/* --------------------------------------------------------------------------
   10. UI INTERACTIONS, SCROLL & INIT
   -------------------------------------------------------------------------- */
function openMobileDrawer() {
  document.getElementById('mobileDrawer').classList.add('open');
  document.getElementById('mobileOverlay').classList.add('active');
}
function closeMobileDrawer() {
  document.getElementById('mobileDrawer').classList.remove('open');
  document.getElementById('mobileOverlay').classList.remove('active');
}

function initAnimationsAndCounters() {
  // Scroll reveal
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // Counter animation
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-count'), 10);
      if (!target) return;
      let start = 0;
      const duration = 1400;
      const startTime = performance.now();

      function step(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target).toLocaleString('ru-RU');
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));
}

function initEventListeners() {
  // Header scroll effect
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  });

  // Mobile drawer
  document.getElementById('burger').addEventListener('click', openMobileDrawer);
  document.getElementById('drawerClose').addEventListener('click', closeMobileDrawer);
  document.getElementById('mobileOverlay').addEventListener('click', closeMobileDrawer);
  document.querySelectorAll('.drawer-link').forEach(link => {
    link.addEventListener('click', closeMobileDrawer);
  });

  // Language switcher
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentLang = btn.dataset.lang;
      localStorage.setItem(LANG_KEY, currentLang);
      renderAll();
    });
  });

  // Gallery filters
  document.querySelectorAll('#galleryFilters .filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#galleryFilters .filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeGalleryFilter = btn.dataset.filter;
      renderGallery();
    });
  });

  // Admin panel open & tabs
  const openAdminBtn = document.getElementById('openAdminBtn');
  if (openAdminBtn) openAdminBtn.addEventListener('click', window.openAdminPanel);

  document.querySelectorAll('.admin-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeAdminTab = tab.dataset.tab;
      renderAdminPanel();
    });
  });

  // Modal close handlers
  document.querySelectorAll('[data-close-modal]').forEach(el => {
    el.addEventListener('click', () => {
      const modal = el.closest('.modal');
      closeModal(modal);
    });
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal.open').forEach(closeModal);
      closeMobileDrawer();
    }
  });

  // Active nav link highlight on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) current = sec.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  });
}

// Initialization
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = new Date().getFullYear();
  renderAll();
  setupBookingForm();
  initAnimationsAndCounters();
  initEventListeners();
});