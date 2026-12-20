/* =====================================================================
   KOVRA STUDIO — MULTI-LANGUAGE SWITCHER (EN / RU / UZ)
   Persists selected language in localStorage.
   ===================================================================== */

const I18N = {
    en: {
        nav: ['Work', 'Capabilities', 'Process', 'Investment', 'Contact'],
        avail: 'Open for Q1',
        headerCta: 'Message on Telegram',
        kickerLeft: '00 — INDEPENDENT WEB STUDIO',
        kickerRight: 'DESIGN · ENGINEERING · MOTION',
        heroTitle: 'We craft flagship websites<br>that feel <em>effortless</em> and drive revenue.',
        heroLede: 'Kovra partners with founders, brands, and modern businesses to design and engineer bespoke, lightning-fast websites—built with precision craft, not generic templates.',
        heroPrimary: 'Start a conversation',
        heroSecondary: 'Selected work',
        stageLabel: 'INTERACTIVE STUDIO PREVIEW',
        stageHint: 'Hover an icon or drag the toolbar',
        stageMetrics: [
            ['99 / 100', 'Lighthouse performance'],
            ['0.8s', 'Median first paint'],
            ['+164%', 'Avg. client inquiry lift'],
            ['100%', 'Custom-built code'],
        ],
        secWork: 'Selected Work',
        filters: ['All', 'Brand', 'Commerce', 'Web App'],
        secCap: 'Capabilities & Craft',
        secProcess: 'How We Work',
        secPricing: 'Investment',
        pricingIntro: 'Every build receives senior-level design direction, clean custom code, and direct 1-on-1 collaboration.',
        secTelegram: 'Direct on Telegram',
        tgPill: 'Telegram Direct',
        tgTitle: 'Let’s build your next <em>signature</em> website.',
        tgDesc: 'Skip slow email chains. Message me directly on Telegram to share what kind of website you need, your timeline, and your goals—I personally reply to every inquiry.',
        tgOpen: 'Open Telegram ↗',
        tgCopyHandle: 'Copy @handle',
        tgMeta1: 'Active daily after 14:00–15:00',
        tgMeta2: '• Direct 1-on-1 response',
        composerHead: 'QUICK PROJECT BRIEF',
        composerSub: 'Opens in Telegram',
        composerNeed: 'What do you need built?',
        composerName: 'Your name',
        composerNamePh: 'e.g. Alex',
        composerDetails: 'Tell me about your website',
        composerDetailsPh: 'What does your business do, and what should the website accomplish?',
        previewLabel: 'Message preview',
        tgSend: 'Send Message on Telegram',
        tgCopyBrief: 'Copy message text',
        faqInline: '06 — FAQ',
        faqTitle: 'Questions, answered cleanly.',
        faqDesc: 'Anything else on your mind? Send a quick note on Telegram and I’ll reply directly.',
        faqs: [
            ['How do we get started?', 'Message me on Telegram using the section above with a short description of your business and website goals. I review and reply to messages daily starting around 14:00–15:00 with a clear scope, timeline, and fixed quote.'],
            ['How long does a typical project take?', 'Launch pages typically ship in 5–7 days. Full business flagship websites take 2–3 weeks, while custom e-commerce stores and web apps take 3–5 weeks.'],
            ['Will the website be fast and mobile-friendly?', 'Yes. Every layout is engineered mobile-first, tested across real viewport sizes, and optimized for Core Web Vitals and crisp retina typography.'],
            ['Can you upgrade or redesign my current site?', 'Yes—redesigns are one of our most popular engagements. We elevate your visual identity, improve message clarity, and make the site noticeably faster.'],
        ],
        footerDesc: 'Independent web design & engineering studio. Clean architecture, thoughtful motion, measurable results.',
        tierBtns: ['Discuss on Telegram', 'Start Flagship Project', 'Request Custom Scope'],
        tierStarting: 'starting',
        recommended: 'RECOMMENDED',
        processSteps: [
            ['Brief on Telegram', 'Tell me what kind of website you need, your goals, and any references you admire. I respond quickly with clear recommendations and a fixed quote.', 'Day 1'],
            ['Direction & Design', 'We align on typography, layout hierarchy, and visual mood. You preview the design direction before full production begins.', 'Days 2–5'],
            ['Engineering & Motion', 'Hand-coded responsive layout, thoughtful micro-interactions, SEO structure, and rigorous speed optimization across every screen size.', 'Week 2'],
            ['Launch & Ongoing Care', 'Domain connection, SSL, analytics, final QA, and post-launch support so your new website runs flawlessly from day one.', 'Launch'],
        ],
    },
    ru: {
        nav: ['Работы', 'Услуги', 'Процесс', 'Цены', 'Контакты'],
        avail: 'Открыт для заказов',
        headerCta: 'Написать в Telegram',
        kickerLeft: '00 — НЕЗАВИСИМАЯ ВЕБ-СТУДИЯ',
        kickerRight: 'ДИЗАЙН · РАЗРАБОТКА · АНИМАЦИЯ',
        heroTitle: 'Создаём флагманские сайты,<br>которые выглядят <em>безупречно</em> и приносят клиентов.',
        heroLede: 'Kovra помогает брендам и бизнесу запускать современные, сверхбыстрые сайты на заказ — без шаблонов, с упором на дизайн и конверсию.',
        heroPrimary: 'Обсудить проект',
        heroSecondary: 'Избранные работы',
        stageLabel: 'ИНТЕРАКТИВНЫЙ ПРЕВЬЮ СТУДИИ',
        stageHint: 'Наведите на иконку или перетащите панель',
        stageMetrics: [
            ['99 / 100', 'Производительность Lighthouse'],
            ['0.8с', 'Средняя загрузка (LCP)'],
            ['+164%', 'Рост обращений клиентов'],
            ['100%', 'Индивидуальный код'],
        ],
        secWork: 'Избранные работы',
        filters: ['Все', 'Бренды', 'Магазины', 'Веб-сервисы'],
        secCap: 'Услуги и технологии',
        secProcess: 'Как мы работаем',
        secPricing: 'Стоимость',
        pricingIntro: 'Каждый проект получает продуманный дизайн, чистый код и прямое общение 1-на-1.',
        secTelegram: 'Прямая связь в Telegram',
        tgPill: 'Telegram Direct',
        tgTitle: 'Давайте создадим ваш <em>лучший</em> сайт.',
        tgDesc: 'Без долгих переписок по почте. Напишите мне напрямую в Telegram, расскажите о задаче и сроках — я лично отвечаю на каждое сообщение.',
        tgOpen: 'Открыть Telegram ↗',
        tgCopyHandle: 'Копировать @ник',
        tgMeta1: 'На связи ежедневно после 14:00–15:00',
        tgMeta2: '• Личный ответ 1-на-1',
        composerHead: 'БЫСТРЫЙ БРИФ ПРОЕКТА',
        composerSub: 'Откроется в Telegram',
        composerNeed: 'Какой сайт вам нужен?',
        composerName: 'Ваше имя',
        composerNamePh: 'например, Алексей',
        composerDetails: 'Расскажите о вашем сайте',
        composerDetailsPh: 'Чем занимается ваш бизнес и какие задачи должен решать сайт?',
        previewLabel: 'Предпросмотр сообщения',
        tgSend: 'Отправить в Telegram',
        tgCopyBrief: 'Копировать текст',
        faqInline: '06 — ВОПРОСЫ',
        faqTitle: 'Ответы на частые вопросы.',
        faqDesc: 'Остались вопросы? Напишите в Telegram — я отвечу лично.',
        faqs: [
            ['Как начать работу?', 'Напишите мне в Telegram через форму выше и кратко опишите ваш бизнес и цели. Я просматриваю и отвечаю ежедневно примерно с 14:00–15:00 с планом работы, сроками и точной ценой.'],
            ['Сколько времени занимает разработка?', 'Лендинг обычно готов за 5–7 дней. Полноценный сайт для бизнеса — за 2–3 недели, интернет-магазин или веб-приложение — за 3–5 недель.'],
            ['Будет ли сайт быстрым и удобным на телефонах?', 'Да. Каждый сайт создаётся с приоритетом на мобильные устройства, тестируется на разных экранах и оптимизируется по скорости.'],
            ['Можно ли обновить или переделать мой текущий сайт?', 'Конечно. Редизайн — одна из самых популярных услуг: мы улучшаем внешний вид, структуру текста и значительно ускоряем работу сайта.'],
        ],
        footerDesc: 'Независимая студия веб-дизайна и разработки. Чистый код, плавная анимация, реальный результат.',
        tierBtns: ['Обсудить в Telegram', 'Заказать флагман', 'Запросить расчёт'],
        tierStarting: 'от',
        recommended: 'ПОПУЛЯРНЫЙ',
        processSteps: [
            ['Бриф в Telegram', 'Расскажите, какой сайт нужен, ваши цели и примеры, которые нравятся. Я быстро отвечу с рекомендациями и фиксированной ценой.', 'День 1'],
            ['Дизайн и концепция', 'Согласовываем типографику, структуру и стиль. Вы видите визуальное направление до начала основной разработки.', 'Дни 2–5'],
            ['Разработка и анимация', 'Адаптивная вёрстка, плавные микровзаимодействия, SEO-основа и оптимизация скорости на всех устройствах.', 'Неделя 2'],
            ['Запуск и поддержка', 'Подключение домена, SSL, аналитика, финальное тестирование и поддержка после запуска.', 'Запуск'],
        ],
    },
    uz: {
        nav: ['Ishlar', 'Xizmatlar', 'Jarayon', 'Narxlar', 'Aloqa'],
        avail: 'Buyurtmalar ochiq',
        headerCta: 'Telegramda yozish',
        kickerLeft: '00 — MUSTAQIL WEB STUDIYA',
        kickerRight: 'DIZAYN · DASTURLASH · ANIMATSIYA',
        heroTitle: 'Biznesingizga mijoz olib keladigan <em>zamonaviy</em> va tezkor saytlar.',
        heroLede: 'Kovra brendlar va bizneslar uchun tayyor shablonlarsiz, noldan yaratilgan, tez ishlaydigan va ishonchli veb-saytlarni loyihalaydi hamda ishlab chiqadi.',
        heroPrimary: 'Suhbatni boshlash',
        heroSecondary: 'Tanlangan ishlar',
        stageLabel: 'INTERAKTIV STUDIYA KO‘RINISHI',
        stageHint: 'Ikonkaga olib boring yoki panelni suring',
        stageMetrics: [
            ['99 / 100', 'Lighthouse tezlik bahosi'],
            ['0.8s', 'O‘rtacha ochilish vaqti'],
            ['+164%', 'Murojaatlar o‘sishi'],
            ['100%', 'Maxsus yozilgan kod'],
        ],
        secWork: 'Tanlangan ishlar',
        filters: ['Barchasi', 'Brend', 'Do‘kon', 'Web ilova'],
        secCap: 'Xizmatlar va sifat',
        secProcess: 'Ishlash jarayoni',
        secPricing: 'Narxlar',
        pricingIntro: 'Har bir loyiha sifatli dizayn, toza kod va to‘g‘ridan-to‘g‘ri 1-ga-1 hamkorlik bilan bajariladi.',
        secTelegram: 'Telegram orqali aloqa',
        tgPill: 'Telegram Direct',
        tgTitle: 'Keyingi <em>ajoyib</em> saytingizni birga yaratamiz.',
        tgDesc: 'Uzoq xat yozishmalarsiz. Qanday sayt kerakligi, muddati va maqsadingizni Telegramda to‘g‘ridan-to‘g‘ri yozing — har bir murojaatga o‘zim javob beraman.',
        tgOpen: 'Telegramni ochish ↗',
        tgCopyHandle: '@nikni nusxalash',
        tgMeta1: 'Har kuni 14:00–15:00 dan keyin faolman',
        tgMeta2: '• To‘g‘ridan-to‘g‘ri javob',
        composerHead: 'TEZKOR LOYIHA MA’LUMOTI',
        composerSub: 'Telegramda ochiladi',
        composerNeed: 'Sizga qanday sayt kerak?',
        composerName: 'Ismingiz',
        composerNamePh: 'masalan, Sardor',
        composerDetails: 'Saytingiz haqida qisqacha yozing',
        composerDetailsPh: 'Biznesingiz nima bilan shug‘ullanadi va sayt qanday vazifani bajarishi kerak?',
        previewLabel: 'Xabar ko‘rinishi',
        tgSend: 'Telegramda xabar yuborish',
        tgCopyBrief: 'Xabarni nusxalash',
        faqInline: '06 — SAVOLLAR',
        faqTitle: 'Ko‘p beriladigan savollar.',
        faqDesc: 'Yana savollaringiz bormi? Telegramda yozing — shaxsan javob beraman.',
        faqs: [
            ['Ishni qanday boshlaymiz?', 'Yuqoridagi bo‘lim orqali Telegramga biznesingiz va sayt maqsadingiz haqida qisqacha yozing. Men har kuni taxminan 14:00–15:00 dan keyin xabarlarni ko‘rib, aniq reja, muddat va narx bilan javob beraman.'],
            ['Sayt tayyorlash qancha vaqt oladi?', 'Landing page odatda 5–7 kunda tayyor bo‘ladi. Ko‘p sahifali biznes saytlar 2–3 hafta, internet-do‘kon yoki web ilovalar esa 3–5 hafta davom etadi.'],
            ['Sayt telefonlarda ham tez va chiroyli ishlaydimi?', 'Ha. Har bir sayt birinchi navbatda telefonlar uchun moslashtiriladi, turli ekran o‘lchamlarida sinovdan o‘tkaziladi va maksimal tezlikka sozlanadi.'],
            ['Mavjud saytimni yangilab bera olasizmi?', 'Albatta. Dizaynni yangilash, matn tuzilishini yaxshilash va sayt tezligini oshirish — eng ko‘p so‘raladigan xizmatlarimizdan biri.'],
        ],
        footerDesc: 'Mustaqil web dizayn va dasturlash studiyasi. Toza arxitektura, silliq animatsiya, aniq natija.',
        tierBtns: ['Telegramda muhokama qilish', 'Flagman loyihani boshlash', 'Maxsus narx so‘rash'],
        tierStarting: 'dan boshlab',
        recommended: 'TAVSIYA ETILADI',
        processSteps: [
            ['Telegramda brif', 'Qanday sayt kerakligi, maqsadingiz va yoqqan namunalarni yuboring. Tez orada aniq taklif va narx bilan javob beraman.', '1-kun'],
            ['Dizayn va yo‘nalish', 'Shrift, rang va joylashuv bo‘yicha kelishib olamiz. Yakuniy koddan oldin dizayn ko‘rinishini tasdiqlaysiz.', '2–5 kun'],
            ['Dasturlash va animatsiya', 'Moslashuvchan kod, silliq animatsiyalar, SEO asoslari va barcha qurilmalarda yuqori tezlik.', '2-hafta'],
            ['Ishga tushirish va qo‘llab-quvvatlash', 'Domen, SSL, analitika, yakuniy tekshiruv va sayt ishga tushgandan keyingi yordam.', 'Ishga tushish'],
        ],
    },
};

function setText(el, val) {
    if (el && val !== undefined) el.textContent = val;
}
function setHTML(el, val) {
    if (el && val !== undefined) el.innerHTML = val;
}

function applyLanguage(lang) {
    const t = I18N[lang] || I18N.en;
    document.documentElement.lang = lang;

    // Switcher button state
    document.querySelectorAll('.lang-btn').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    // Header nav
    document.querySelectorAll('#mainNav a').forEach((a, i) => setText(a, t.nav[i]));
    const availEl = document.querySelector('.avail-badge');
    if (availEl) availEl.innerHTML = `<span class="avail-dot"></span> ${t.avail}`;
    const headerCta = document.querySelector('.header-cta .btn');
    if (headerCta) {
        const svg = headerCta.querySelector('svg');
        headerCta.innerHTML = '';
        if (svg) headerCta.appendChild(svg);
        headerCta.appendChild(document.createTextNode(' ' + t.headerCta));
    }

    // Hero
    const kickerSpans = document.querySelectorAll('.hero-kicker .mono');
    setText(kickerSpans[0], t.kickerLeft);
    setText(kickerSpans[1], t.kickerRight);
    setHTML(document.querySelector('.hero-title'), t.heroTitle);
    setText(document.querySelector('.hero-lede'), t.heroLede);

    const heroBtns = document.querySelectorAll('.hero-actions .btn');
    if (heroBtns[0]) {
        const svg = heroBtns[0].querySelector('svg');
        heroBtns[0].innerHTML = '';
        heroBtns[0].appendChild(document.createTextNode(t.heroPrimary + ' '));
        if (svg) heroBtns[0].appendChild(svg);
    }
    setText(heroBtns[1], t.heroSecondary);

    setText(document.querySelector('.stage-label'), t.stageLabel);
    setText(document.querySelector('.stage-hint'), t.stageHint);
    document.querySelectorAll('.stage-metrics div').forEach((d, i) => {
        if (!t.stageMetrics[i]) return;
        setText(d.querySelector('strong'), t.stageMetrics[i][0]);
        setText(d.querySelector('span'), t.stageMetrics[i][1]);
    });

    // Section headings
    setText(document.querySelector('#work .section-head h2'), t.secWork);
    document.querySelectorAll('.filter-pills .fp').forEach((b, i) => setText(b, t.filters[i]));
    setText(document.querySelector('#capabilities .section-head h2'), t.secCap);
    setText(document.querySelector('#process .section-head h2'), t.secProcess);
    setText(document.querySelector('#pricing .section-head h2'), t.secPricing);
    setText(document.querySelector('#pricing .section-intro'), t.pricingIntro);
    setText(document.querySelector('#telegram .section-head h2'), t.secTelegram);

    // Process steps
    document.querySelectorAll('.process-rows li').forEach((li, i) => {
        if (!t.processSteps[i]) return;
        setText(li.querySelector('h3'), t.processSteps[i][0]);
        setText(li.querySelector('p'), t.processSteps[i][1]);
        setText(li.querySelector('.p-time'), t.processSteps[i][2]);
    });

    // Pricing labels & buttons
    document.querySelectorAll('.tier-price span').forEach((s) => setText(s, t.tierStarting));
    setText(document.querySelector('.tier-badge'), t.recommended);
    document.querySelectorAll('.pick-tier').forEach((b, i) => setText(b, t.tierBtns[i]));

    // Telegram section
    setText(document.querySelector('.tg-pill span'), t.tgPill);
    setHTML(document.querySelector('.tg-title'), t.tgTitle);
    setText(document.querySelector('.tg-desc'), t.tgDesc);
    setText(document.querySelector('.tg-open'), t.tgOpen);
    setText(document.getElementById('copyTgBtn'), t.tgCopyHandle);

    const tgMetaSpans = document.querySelectorAll('.tg-meta span');
    if (tgMetaSpans[0]) tgMetaSpans[0].innerHTML = `<i class="avail-dot"></i> ${t.tgMeta1}`;
    setText(tgMetaSpans[1], t.tgMeta2);

    const compHead = document.querySelectorAll('.composer-head span');
    setText(compHead[0], t.composerHead);
    setText(compHead[1], t.composerSub);
    const fieldLabels = document.querySelectorAll('.tg-composer .field-label');
    setText(fieldLabels[0], t.composerNeed);
    setText(fieldLabels[1], t.composerName);
    setText(fieldLabels[2], t.composerDetails);

    const nameInput = document.getElementById('tgName');
    const briefInput = document.getElementById('tgBrief');
    if (nameInput) nameInput.placeholder = t.composerNamePh;
    if (briefInput) briefInput.placeholder = t.composerDetailsPh;

    setText(document.querySelector('.preview-label'), t.previewLabel);
    const sendBtn = document.getElementById('tgSendBtn');
    if (sendBtn) {
        const svg = sendBtn.querySelector('svg');
        sendBtn.innerHTML = '';
        if (svg) sendBtn.appendChild(svg);
        sendBtn.appendChild(document.createTextNode(' ' + t.tgSend));
    }
    setText(document.getElementById('copyBriefBtn'), t.tgCopyBrief);

    // FAQ
    setText(document.querySelector('.section-num-inline'), t.faqInline);
    setText(document.querySelector('.faq-title'), t.faqTitle);
    setText(document.querySelector('.faq-desc'), t.faqDesc);
    document.querySelectorAll('.faq-item').forEach((item, i) => {
        if (!t.faqs[i]) return;
        setText(item.querySelector('.faq-q span'), t.faqs[i][0]);
        setText(item.querySelector('.faq-a p'), t.faqs[i][1]);
    });

    // Footer
    setText(document.querySelector('.footer-left p'), t.footerDesc);
    document.querySelectorAll('.footer-links a').forEach((a, i) => setText(a, t.nav[i]));

    try {
        localStorage.setItem('kovra_lang', lang);
    } catch {
        // Ignore storage errors in private mode
    }
}

document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
});

// Restore saved language if available
try {
    const saved = localStorage.getItem('kovra_lang');
    if (saved && I18N[saved] && saved !== 'en') {
        applyLanguage(saved);
    }
} catch {
    // Ignore storage errors
}
