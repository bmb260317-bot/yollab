// Yolly landing: language switch (RU/UZ), theme switch, small effects.
(function () {
  'use strict';

  // Store links: fill each one in once it is live. An empty link shows "soon".
  var STORE_URL = { play: '', apple: '', tg: '' };

  var UZ = {
    skip: 'Asosiy qismga',
    navLabel: 'Boʻlimlar',
    navFeatures: 'Imkoniyatlar',
    navHow: 'Qanday ishlaydi',
    navFaq: 'Savol-javob',
    navPrivacy: 'Maxfiylik',
    theme: 'Mavzuni almashtirish',
    badge: 'B',
    eyebrow: 'Oʻzbekiston Respublikasi YHQ · B toifasi',
    heroTitle: 'YHQ — <em>kuniga&nbsp;5&nbsp;daqiqa</em>',
    heroLead: 'Chizmali darslar, xatolar tahlili va sinov imtihoni — internetsiz.',
    startFree: 'Bepul boshlash',
    storeSoon: 'Tez orada',
    storeLive_play: 'Yuklab oling',
    storeLive_apple: 'Yuklab oling',
    storeLive_tg: 'Orqali ochish',
    heroMore: 'Batafsil koʻrish',
    fact1: 'Internetsiz',
    fact2: 'Roʻyxatdan oʻtmasdan',
    fact3: 'Reklamasiz',
    cardOfflineB: 'Oflayn',
    cardOffline: 'internet kerak emas',
    cardExamB: '20 ta savol',
    cardExam: '25 daqiqada',
    featKicker: 'Imkoniyatlar',
    featTitle: 'Butun nazariya telefoningizda',
    featLead: 'Birinchi darsdan sinov imtihonigacha — qisqa mashgʻulot va aniq tahlil.',
    f1t: '5 daqiqalik dars',
    f1d: 'Har bir savol chizmada: chorraha, quvib oʻtish, toʻxtash.',
    chip1: 'Chorrahalar',
    chip2: 'Quvib oʻtish',
    chip3: 'Toʻxtash',
    f2t: 'Sinov imtihoni',
    f2d: '25 daqiqada 20 ta savol, har birida bitta toʻgʻri javob.',
    min: 'daqiqa',
    statQ: 'ta savol',
    statA: 'har birida toʻgʻri javob',
    f3t: 'Xatolar tahlili',
    f3d: 'Xatolar 1, 3, 7 va 14 kundan keyin qaytadi — qoida esda qolguncha.',
    d1: 'kun',
    d3: 'kun',
    d7: 'kun',
    d14: 'kun',
    f4t: 'Imtihonga tayyorlik',
    f4d: 'Tayyorlik foizi, mashgʻulot grafigi va koʻp xato qilinadigan mavzular.',
    topic1: 'Chorrahalarda harakatlanish',
    topic2: 'Yoʻl belgilari',
    topic3: 'Quvib oʻtish',
    example: 'Raqamlar namuna uchun',
    f5t: 'Belgini top',
    f5d: 'Bir daqiqada 10 ta belgi — yoʻlda boʻsh vaqt boʻlsa qulay.',
    f6t: 'Maʼlumotnoma',
    f6d: 'Lex.uz dagi YHQ matni va raqam boʻyicha qidiruvli 290 dan ortiq belgi.',
    chip290: '290+ belgi',
    chipSearch: 'Raqam boʻyicha qidiruv',
    f7t: 'Eslatma va vidjet',
    f7d: 'Kunlik maqsad, ketma-ket kunlar va ish stolidagi vidjet.',
    wStreak: 'kun ketma-ket',
    wToday: 'bugungi javob',
    wReady: 'tayyorlik',
    f8t: 'Internetsiz ishlaydi',
    f8d: 'Savollar, qoidalar va belgilar telefonda, roʻyxatdan oʻtish shart emas.',
    chipNoNet: 'Tarmoqsiz',
    chipNoAcc: 'Akkauntsiz',
    chipDark: 'Qorongʻi mavzu',
    chipVoice: 'Ovozli oʻqish',
    chipBig: 'Yirik matn',
    altExplain: 'Dars ekrani: toʻxtash chizigʻi boʻyicha javob tahlili',
    altSign: 'Maʼlumotnoma: raqami va nomi bilan taqiqlovchi belgilar',
    altScheme: 'Chizmali bilet: avtobus bekati yonida qayerda toʻxtash taqiqlanadi',
    altProgress: 'Natijalar ekrani: imtihonga tayyorlik, oʻtilgan darslar va faollik grafigi',
    s0k: 'Chizmalar',
    s0t: 'Vaziyat darhol koʻrinadi',
    s0d: 'Har bir vaziyat chizilgan: chorraha, transport vositalari, chiziqlar va belgilar. Savol nima haqida ekani darhol koʻrinadi.',
    s0a: 'Belgilar — yoʻldagidek',
    s0b: 'Chizmani kattalashtirish mumkin',
    s0c: 'Sinov imtihoni: 20 ta savol',
    s3k: 'Natijalar',
    s3t: 'Tayyorligingiz koʻrinadi',
    s3d: 'Tayyorlik mavzular, xatolar va oxirgi sinov imtihonlari boʻyicha hisoblanadi. Grafik qanchalik muntazam shugʻullanayotganingizni koʻrsatadi.',
    s3a: 'Tayyorlik foizda',
    s3b: '7 va 30 kunlik faollik',
    s3c: 'Kunlik maqsad va ketma-ket kunlar',
    s1k: 'Tahlil',
    s1t: 'Nega shundayligi aniq',
    s1d: 'Javobdan keyin variant nega toʻgʻri va boshqalari nega xato ekanini koʻrasiz. Tahlilni tinglash, YHQ bandini esa bir bosishda ochish mumkin.',
    s1a: 'YHQ bandiga havola',
    s1b: 'Tahlilni ovozli oʻqish',
    s1c: 'Qiyin savollar uchun xatchoʻp',
    s2k: 'Maʼlumotnoma',
    s2t: 'Qoidalar doim yoningizda',
    s2d: 'Rasmiy Lex.uz portalidagi YHQ toʻliq matni va toifalar boʻyicha barcha belgilar. Raqam yoki nom boʻyicha qidiring — tarmoqsiz ham.',
    s2a: 'Rasmli 290 dan ortiq belgi',
    s2b: 'Lex.uz bilan solishtirilgan sana',
    s2c: 'RU va UZ bir bosishda',
    howK: 'Qanday ishlaydi',
    howT: 'Imtihongacha uch qadam',
    st1t: 'Til va maqsadni tanlang',
    st1d: 'Rus yoki oʻzbek tili, kuniga nechta savol — roʻyxatdan oʻtmasdan.',
    st2t: 'Kuniga 5 daqiqa shugʻullaning',
    st2d: 'Qisqa dars va har bir javob tahlili, xatolar oʻzi qaytadi.',
    st3t: 'Sinov imtihonini topshiring',
    st3d: '25 daqiqada 20 ta savol, tayyorlik esa nimani kuchaytirishni koʻrsatadi.',
    honT: 'Savollar haqida halol',
    hon1: '<strong>Savollar mualliflik savollari.</strong> Hozir ular qoralama, ularni avtomaktab instruktori tekshirmoqda. Bu rasmiy imtihon savollari emas.',
    hon2: '<strong>Qoidalar matni</strong> rasmiy Lex.uz portalidan olingan.',
    hon3: '<strong>Mustaqil loyiha.</strong> Yolly IIV YHXBB bilan bogʻliq emas va avtomaktabdagi taʼlim oʻrnini bosmaydi.',
    privK: 'Maxfiylik',
    privT: 'Maʼlumotlar sizda qoladi',
    privD: 'Reklama, analitika va kuzatuvchilar yoʻq. Reliz versiyasida ilovada hatto internetga kirish ruxsati ham yoʻq.',
    privBtn: 'Siyosatni oʻqish',
    zero: 'maʼlumot yigʻiladi',
    faqK: 'Savol-javob',
    faqT: 'Koʻp beriladigan savollar',
    q1: 'Internet kerakmi?',
    a1: 'Yoʻq. Savollar, qoidalar va belgilar ilova ichida. Internet faqat oʻrnatish uchun kerak.',
    q2: 'Roʻyxatdan oʻtish kerakmi?',
    a2: 'Yoʻq. Profilda ismni xohlasangiz kiritasiz, u faqat telefonda saqlanadi.',
    q3: 'Qaysi toifa uchun?',
    a3: 'B toifasi uchun: Oʻzbekiston Respublikasi YHQ boʻyicha imtihonning nazariy qismi.',
    q4: 'Bu rasmiy savollarmi?',
    a4: 'Yoʻq. Savollar mualliflik savollari va hozir instruktor tekshiruvida. Qoidalar matni — rasmiy Lex.uz portalidan.',
    q5: 'Natijalarni qanday koʻchiraman?',
    a5: 'Sozlamalarda zaxira nusxa oling: ilova natijalarni almashish buferiga nusxalaydi. Bu matnni saqlang va yangi telefonda tiklang.',
    q6: 'Tilni almashtirsa boʻladimi?',
    a6: 'Ha. Oʻzbek (lotin) va rus tillari bir bosishda almashadi, natijalar saqlanadi.',
    q7: 'Maʼlumotlarimni qanday oʻchiraman?',
    a7: '«Sozlamalar → Natijani oʻchirish»ni oching yoki ilovani oʻchiring. Serverlarda hech narsa yoʻq: biz hech narsa yigʻmaymiz.',
    ctaT: 'Birinchi darsdan boshlang',
    ctaD: 'Bugun besh daqiqa — ertaga qoida mustahkamlanish uchun qaytadi.',
    footNav: 'Havolalar',
    legal: 'Yolly — mustaqil oʻquv trenajyori. IIV YHXBB bilan bogʻliq emas va avtomaktab oʻrnini bosmaydi. Qoidalar matni — Lex.uz dan, belgilar tasvirlari — jamoat mulki.',
    // policy page
    polTitle: 'Maxfiylik siyosati',
    polLead: 'Ilova shaxsiy maʼlumotlarni yigʻmaydi. Batafsil quyida.',
    back: 'Bosh sahifaga'
  };

  var META = {
    ru: { title: null, desc: null },
    uz: {
      title: 'Yolly — Oʻzbekiston YHQ trenajyori, B toifasi',
      desc: 'B toifasi uchun Oʻzbekiston YHQ oflayn trenajyori: 5 daqiqalik darslar, sinov imtihoni, xatolar tahlili, belgilar maʼlumotnomasi. Oʻzbek va rus tillarida.'
    },
    uzPolicy: 'Maxfiylik siyosati — Yolly'
  };

  var RU_LIVE = { storeLive_play: 'Скачайте в', storeLive_apple: 'Загрузите в', storeLive_tg: 'Открыть в' };

  var doc = document.documentElement;
  var nodes = Array.prototype.slice.call(document.querySelectorAll('[data-i18n]'));
  var ariaNodes = Array.prototype.slice.call(document.querySelectorAll('[data-i18n-aria]'));
  var altNodes = Array.prototype.slice.call(document.querySelectorAll('[data-i18n-alt]'));
  var descTag = document.querySelector('meta[name="description"]');

  // Russian is the markup itself; remember it so we can switch back.
  nodes.forEach(function (n) { n._ru = n.innerHTML; });
  ariaNodes.forEach(function (n) { n._ru = n.getAttribute('aria-label'); });
  altNodes.forEach(function (n) { n._ru = n.getAttribute('alt'); });
  META.ru.title = document.title;
  META.ru.desc = descTag ? descTag.content : '';
  var isPolicy = document.body.hasAttribute('data-policy');

  function setLang(lang, save) {
    lang = lang === 'uz' ? 'uz' : 'ru';
    doc.lang = lang;
    nodes.forEach(function (n) {
      var k = n.getAttribute('data-i18n');
      var store = k === 'storeSoon' && n.closest('[data-store]');
      if (store && STORE_URL[store.getAttribute('data-store')]) k = 'storeLive_' + store.getAttribute('data-store');
      n.innerHTML = lang === 'uz' && UZ[k] != null ? UZ[k] : (RU_LIVE[k] || n._ru);
    });
    ariaNodes.forEach(function (n) {
      var k = n.getAttribute('data-i18n-aria');
      n.setAttribute('aria-label', lang === 'uz' && UZ[k] ? UZ[k] : n._ru);
    });
    altNodes.forEach(function (n) {
      var k = n.getAttribute('data-i18n-alt');
      n.setAttribute('alt', lang === 'uz' && UZ[k] ? UZ[k] : n._ru);
    });
    if (isPolicy) {
      document.title = lang === 'uz' ? META.uzPolicy : META.ru.title;
      document.querySelectorAll('[data-pol]').forEach(function (s) {
        // Show the chosen language first; others stay below.
        if (s.getAttribute('data-pol') === lang) s.parentNode.insertBefore(s, s.parentNode.firstElementChild.nextElementSibling);
      });
    } else {
      document.title = META[lang].title;
      if (descTag) descTag.content = META[lang].desc;
    }
    document.querySelectorAll('img[data-shot]').forEach(function (img) {
      img.src = 'assets/img/screens/' + lang + '/' + img.getAttribute('data-shot') + '.webp';
    });
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang));
    });
    document.querySelectorAll('a[data-keep-lang]').forEach(function (a) {
      var base = a.getAttribute('href').split('?')[0];
      a.setAttribute('href', base + '?lang=' + lang);
    });
    if (save) {
      try { localStorage.setItem('lang', lang); } catch (e) {}
      if (/[?&]lang=/.test(location.search) && history.replaceState) {
        history.replaceState(null, '', location.pathname + '?lang=' + lang + location.hash);
      }
    }
  }

  document.querySelectorAll('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang'), true); });
  });
  setLang(doc.lang, false);

  // Theme
  var toggle = document.querySelector('[data-theme-toggle]');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = doc.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      doc.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  // Store badges: a placeholder until each link is live.
  document.querySelectorAll('[data-store]').forEach(function (a) {
    var url = STORE_URL[a.getAttribute('data-store')];
    if (url) {
      a.href = url;
      a.removeAttribute('aria-disabled');
      a.target = '_blank';
      a.rel = 'noopener';
    } else {
      a.addEventListener('click', function (e) { e.preventDefault(); });
    }
  });
  // "Start free" opens Google Play once it is live, the features until then.
  if (STORE_URL.play) {
    document.querySelectorAll('[data-start]').forEach(function (a) {
      a.href = STORE_URL.play;
      a.target = '_blank';
      a.rel = 'noopener';
    });
  }

  // Header background once the page scrolls.
  var header = document.querySelector('.header');
  function onScroll() { if (header) header.classList.toggle('is-stuck', window.scrollY > 24); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal on scroll.
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el, i) {
      el.style.transitionDelay = (i % 3) * 70 + 'ms';
      io.observe(el);
    });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }
})();
