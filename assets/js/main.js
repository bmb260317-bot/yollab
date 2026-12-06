// Yoʻl Lab landing: language switch (RU/UZ), theme switch, small effects.
(function () {
  'use strict';

  // Set this to the Google Play link once the app is published.
  var PLAY_URL = '';

  var UZ = {
    skip: 'Asosiy qismga',
    navLabel: 'Boʻlimlar',
    navFeatures: 'Imkoniyatlar',
    navHow: 'Qanday ishlaydi',
    navFaq: 'Savollar',
    navPrivacy: 'Maxfiylik',
    theme: 'Mavzuni almashtirish',
    badge: 'B',
    eyebrow: 'Oʻzbekiston Respublikasi YHQ · B toifasi',
    heroTitle: 'YHQ nazariyasi — <em>kuniga&nbsp;5&nbsp;daqiqa</em>',
    heroLead: 'Chizmalardagi darslar, har bir xatoning tahlili va haqiqiy imtihon shaklidagi sinov. Internetsiz ishlaydi, oʻzbek va rus tillarida.',
    playSmall: 'Tez orada',
    playSmallLive: 'Yuklab oling',
    heroMore: 'Ichida nima bor',
    fact1: 'Internetsiz',
    fact2: 'Roʻyxatdan oʻtmasdan',
    fact3: 'Reklamasiz',
    cardOfflineB: 'Oflayn',
    cardOffline: 'internet kerak emas',
    cardExamB: '20 ta savol',
    cardExam: '25 daqiqada',
    featKicker: 'Imkoniyatlar',
    featTitle: 'Nazariya uchun hammasi — bitta ilovada',
    featLead: 'Birinchi darsdan sinov imtihonigacha. Qisqa mashgʻulotlar, tushunarli izohlar va aynan xato qilayotgan joylaringizni takrorlash.',
    f1t: '5 daqiqalik dars',
    f1d: 'Har bir savol chizmada koʻrsatilgan: chorrahalar, qayta tizilish, quvib oʻtish, toʻxtash. Javobdan keyin darhol tahlil — YHQ bandiga havola bilan.',
    chip1: 'Chorrahalar',
    chip2: 'Quvib oʻtish',
    chip3: 'Toʻxtash',
    f2t: 'Sinov imtihoni',
    f2d: '25 daqiqada 20 ta savol, haqiqiy imtihondagidek: har bir savolda bitta toʻgʻri javob. Keyin har bir xato tahlil qilinadi.',
    min: 'daqiqa',
    statQ: 'ta savol',
    statA: 'har birida toʻgʻri javob',
    f3t: 'Xatolar tahlili',
    f3d: 'Xatolar va qiyin mavzular qoida esda qolguncha oraliqlar bilan qaytadi.',
    d1: 'kun',
    d3: 'kun',
    d7: 'kun',
    d14: 'kun',
    f4t: 'Natijalar va tayyorlik',
    f4d: 'Imtihonga tayyorlik foizda, mashgʻulotlar grafigi va eng koʻp xato qilinadigan mavzular xaritasi.',
    topic1: 'Chorrahalar',
    topic2: 'Yoʻl belgilari',
    topic3: 'Quvib oʻtish va qarama-qarshi harakat',
    example: 'Raqamlar namuna uchun',
    f5t: '«Belgini top» oʻyini',
    f5d: 'Bir daqiqada 10 ta belgi. Boʻsh daqiqangiz boʻlganda tezkor mashq.',
    f6t: 'Maʼlumotnoma',
    f6d: 'Rasmiy Lex.uz portalidan YHQ toʻliq matni va rasmlari bilan 290 dan ortiq yoʻl belgisi. Raqam yoki nom boʻyicha qidiruv.',
    chip290: '290+ belgi',
    chipSearch: 'Raqam boʻyicha qidiruv',
    f7t: 'Eslatmalar va vidjet',
    f7d: 'Kunlik maqsad, ketma-ket kunlar, qulay vaqtda eslatma va ish stoli vidjeti.',
    wStreak: 'kun ketma-ket',
    wToday: 'bugungi javob',
    wReady: 'tayyorlik',
    f8t: 'Internetsiz ishlaydi',
    f8d: 'Hammasi ilova ichida: savollar, qoidalar va belgilar. Roʻyxatdan oʻtish shart emas, natijalar faqat telefonda saqlanadi.',
    chipNoNet: 'Tarmoqsiz',
    chipNoAcc: 'Akkauntsiz',
    chipDark: 'Qorongʻi mavzu',
    chipVoice: 'Ovozli oʻqish',
    chipBig: 'Yirik matn',
    altExplain: 'Dars ekrani: toʻxtash chizigʻi boʻyicha javob tahlili',
    altSign: 'Maʼlumotnoma: raqami va nomi bilan taqiqlovchi belgilar',
    altScheme: 'Chizmali bilet: avtobus bekati yonida qayerda toʻxtash taqiqlanadi',
    altProgress: 'Natijalar ekrani: imtihonga tayyorlik, oʻtilgan darslar va faollik grafigi',
    s0k: 'Biletlar',
    s0t: 'Chizma va belgilardagi savollar',
    s0d: 'Har bir vaziyat chizilgan: chorraha, avtomobillar, chiziqlar, belgilar. Savol nima haqida ekani birinchi qarashdayoq tushunarli.',
    s0a: 'Chizmalarni kattalashtirish mumkin',
    s0b: 'Savollardagi belgilar — yoʻldagidek',
    s0c: 'Sinov imtihoni: 25 daqiqada 20 ta bilet',
    s3k: 'Natijalar',
    s3t: 'Imtihonga qachon tayyor ekaningiz koʻrinadi',
    s3d: 'Tayyorlik mavzular, xatolar va oxirgi sinov imtihonlari boʻyicha hisoblanadi. Grafik qanchalik tez-tez shugʻullanayotganingizni koʻrsatadi.',
    s3a: 'Tayyorlik foizda',
    s3b: '7 va 30 kunlik faollik',
    s3c: 'Kunlik maqsad va ketma-ket kunlar',
    s1k: 'Tahlil',
    s1t: 'Shunchaki «toʻgʻri» yoki «notoʻgʻri» emas',
    s1d: 'Har bir javobdan keyin izoh: nega bu variant toʻgʻri va nega boshqalari notoʻgʻri. Manba kerak boʻlsa — qoida bir bosishda ochiladi.',
    s1a: 'YHQ bandiga havola',
    s1b: 'Tahlilni ovozli oʻqish',
    s1c: 'Qiyin savollarni xatchoʻplarga saqlash mumkin',
    s2k: 'Maʼlumotnoma',
    s2t: 'Qoidalar va belgilar doim yoningizda',
    s2d: 'Lex.uz dan YHQ toʻliq matni va toifalar boʻyicha barcha belgilar, raqami va izohi bilan. Keraklisini raqam yoki nom boʻyicha toping — tarmoqsiz ham.',
    s2a: 'Rasmlari bilan 290 dan ortiq belgi',
    s2b: 'Lex.uz bilan solishtirilgan sana ilovaning oʻzida',
    s2c: 'Oʻzbek va rus tillari — bir bosishda almashtirish',
    howK: 'Qanday ishlaydi',
    howT: 'Ishonchgacha uch qadam',
    st1t: 'Til va maqsadni tanlang',
    st1d: 'Oʻzbek yoki rus tili, kuniga nechta savol. Roʻyxatdan oʻtmasdan — darhol ishga.',
    st2t: '5 daqiqadan shugʻullaning',
    st2d: 'Qisqa dars, har bir javob tahlili. Xatolar 1, 3, 7 va 14 kundan keyin qaytadi.',
    st3t: 'Imtihonda oʻzingizni sinang',
    st3d: '25 daqiqada 20 ta savol. Tayyorlik foizi qachon tayyor ekaningizni koʻrsatadi.',
    honT: 'Ichida nima borligi haqida halol',
    hon1: '<strong>Savollar — mualliflik savollari.</strong> Hozir ular qoralama, ularni avtomaktab instruktori tekshirmoqda. Biz ularni rasmiy imtihon biletlari deb koʻrsatmaymiz.',
    hon2: '<strong>Qoidalar matni</strong> rasmiy Lex.uz portalidan olingan.',
    hon3: '<strong>Mustaqil loyiha.</strong> Yoʻl Lab IIV YHXBB bilan bogʻliq emas va avtomaktabdagi taʼlim oʻrnini bosmaydi.',
    privK: 'Maxfiylik',
    privT: 'Maʼlumotlaringiz telefonda qoladi',
    privD: 'Reklama ham, analitika ham, kuzatuvchilar ham yoʻq. Reliz versiyasida ilovada hatto internetga kirish ruxsati yoʻq.',
    privBtn: 'Maxfiylik siyosati',
    zero: 'maʼlumot yigʻiladi',
    faqK: 'Savollar',
    faqT: 'Koʻp beriladigan savollar',
    q1: 'Internet kerakmi?',
    a1: 'Yoʻq. Savollar, qoidalar va belgilar ilova ichida. Internet faqat uni Google Playʼdan oʻrnatish uchun kerak.',
    q2: 'Roʻyxatdan oʻtish kerakmi?',
    a2: 'Yoʻq. Profilda ism yoki taxallus koʻrsatish mumkin, lekin bu majburiy emas va faqat telefonda saqlanadi.',
    q3: 'Qaysi toifa uchun?',
    a3: 'B toifasi uchun — Oʻzbekiston Respublikasi Yoʻl harakati qoidalari boʻyicha imtihonning nazariy qismi.',
    q4: 'Bu rasmiy imtihon savollarimi?',
    a4: 'Yoʻq. Savollar mualliflik savollari va hozir instruktor tomonidan tekshirilmoqda. Qoidalar matni — rasmiy Lex.uz portalidan. Ilova IIV YHXBB bilan bogʻliq emas.',
    q5: 'Natijalarni boshqa telefonga qanday oʻtkazaman?',
    a5: 'Sozlamalarda zaxira nusxa bor: ilova natijalarni almashish buferiga nusxalaydi, qayerga saqlashni oʻzingiz hal qilasiz. Yangi telefonda ularni tiklash mumkin.',
    q6: 'Tilni almashtirsa boʻladimi?',
    a6: 'Ha, oʻzbek (lotin) va rus tillari bir bosishda almashtiriladi, natijalar saqlanib qoladi.',
    q7: 'Maʼlumotlarimni qanday oʻchiraman?',
    a7: '«Sozlamalar → Natijalarni oʻchirish» yoki ilovani oʻchirish hammasini oʻchiradi. Serverlarda hech narsa yoʻq — biz hech narsa yigʻmaymiz.',
    ctaT: 'Birinchi darsdan boshlang',
    ctaD: 'Bugun besh daqiqa — ertaga qoida mustahkamlanishi uchun yana qaytadi.',
    footNav: 'Havolalar',
    legal: 'Yoʻl Lab — mustaqil oʻquv trenajyori. Oʻzbekiston Respublikasi IIV YHXBB bilan bogʻliq emas va avtomaktabdagi taʼlim oʻrnini bosmaydi. Qoidalar matni — rasmiy Lex.uz portalidan; belgilar tasvirlari — jamoat mulki (Wikimedia Commons).',
    // policy page
    polTitle: 'Maxfiylik siyosati',
    polLead: 'Ilova hech qanday shaxsiy maʼlumot yigʻmaydi. Quyida batafsil.',
    back: '← Bosh sahifa'
  };

  var META = {
    ru: { title: null, desc: null },
    uz: {
      title: 'Yoʻl Lab — Oʻzbekiston YHQ trenajyori, B toifasi',
      desc: 'B toifasi uchun Oʻzbekiston YHQ oflayn trenajyori: 5 daqiqalik darslar, sinov imtihoni, xatolar tahlili, belgilar maʼlumotnomasi. Oʻzbek va rus tillarida.'
    },
    uzPolicy: 'Maxfiylik siyosati — Yoʻl Lab'
  };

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
      if (k === 'playSmall' && PLAY_URL) k = 'playSmallLive';
      n.innerHTML = lang === 'uz' && UZ[k] != null ? UZ[k] : (k === 'playSmallLive' ? 'Скачайте в' : n._ru);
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

  // Store buttons: a placeholder until the app is live.
  document.querySelectorAll('[data-play]').forEach(function (a) {
    if (PLAY_URL) {
      a.href = PLAY_URL;
      a.removeAttribute('aria-disabled');
      a.target = '_blank';
      a.rel = 'noopener';
    } else {
      a.addEventListener('click', function (e) { e.preventDefault(); });
    }
  });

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
