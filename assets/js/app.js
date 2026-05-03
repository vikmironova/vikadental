(function () {
  'use strict';

  // ---------- i18n ----------
  const translations = {
    en: {
      hero_kicker: 'For Kazakhstan and Central Asia',
      hero_title: 'A healthy smile starts with a habit',
      hero_lede: 'Simple reminders to take care of your teeth. Download a calendar — and your phone will gently remind you to brush, replace your toothbrush, and visit the dentist.',
      hero_cta: 'Create reminders',
      hero_secondary: 'Helpful tips',
      why_title: 'Why this matters here',
      why_body: 'Tea with and without milk, sweet chak-chak and baursaki, beshbarmak and rich plov — these are part of life, but they put teeth to the test. In many regions of Central Asia drinking water is low in fluoride, and dental access can be limited. Steady habits solve most of the problem — you just need to remember.',
      rem_title: 'Build your reminder calendar',
      rem_sub: 'Pick the reminders you need, choose your times, and download the file. Import it into Google Calendar, Apple Calendar, Outlook or Yandex Calendar — notifications will arrive automatically.',
      rem_legend: 'Reminders',
      rem_brush_am: 'Brush teeth — morning',
      rem_brush_am_meta: 'Every day, at least 2 minutes',
      rem_brush_pm: 'Brush teeth — evening',
      rem_brush_pm_meta: 'Before bed, after the last meal',
      rem_floss: 'Floss',
      rem_floss_meta: 'Once a day — especially after meat dishes',
      rem_replace: 'Replace toothbrush',
      rem_replace_meta: 'Every 3 months, or sooner if bristles splay',
      rem_every_3m: 'every 3 months',
      rem_checkup: 'Dental check-up',
      rem_checkup_meta: 'Prevention is cheaper than treatment. Every six months, even if nothing hurts.',
      rem_every_6m: 'every 6 months',
      rem_download: 'Download reminder calendar',
      rem_privacy: 'Everything is calculated in your browser. Nothing is saved or sent.',
      howto_title: 'How to import the file into your calendar',
      howto_google: 'Settings → Import & export → choose the .ics file → Import.',
      howto_apple: 'Open the .ics file — your device will offer to add the events.',
      howto_outlook: 'File → Open & Export → Import/Export → .ics file.',
      howto_yandex: 'Settings → Import calendar → choose the .ics file.',
      tips_title: 'Tips for our cuisine and climate',
      tips_sub: 'Small habits that help your teeth a lot.',
      tip_chai_title: 'Tea — our ritual',
      tip_chai_body: 'Black tea leaves a film and gradually darkens enamel. After a cup, rinse with water. Don\'t brush right away — wait 30 minutes so enamel can recover.',
      tip_sweets_title: 'Sweets: chak-chak, baursaki, halva',
      tip_sweets_body: 'Sticky sweets cling between teeth and feed bacteria for hours. After sweets — a glass of water, and floss in the evening.',
      tip_meat_title: 'Meat dishes',
      tip_meat_body: 'Beshbarmak, plov, kuyrdak — meat fibres love to lodge between teeth. Floss works better than any toothpick and won\'t hurt your gums.',
      tip_fluoride_title: 'Water and fluoride',
      tip_fluoride_body: 'In many regions tap water is low in fluoride. Choose toothpaste with fluoride (1450 ppm for adults), and an age-appropriate paste for children.',
      tip_nasvai_title: 'Nasvai and tobacco',
      tip_nasvai_body: 'Nasvai destroys gums and oral tissue and raises the risk of mouth cancer. Smoking accelerates tooth loss. Quitting is the single biggest step you can take for your smile.',
      tip_kids_title: 'Children',
      tip_kids_body: 'Baby teeth matter — they hold space for permanent ones. First dentist visit around age 1, then every six months.',
      email_title: 'Want tips by email too?',
      email_sub: 'Once a month — a short, useful note about caring for your teeth. No ads, unsubscribe in one click.',
      email_label: 'Email',
      email_placeholder: 'you@example.com',
      email_submit: 'Subscribe',
      email_note: 'Subscribe only if it\'s actually useful to you. No spam.',
      faq_title: 'Frequent questions',
      faq_q1: 'Is it free?',
      faq_a1: 'Yes, completely. The site doesn\'t make money from users.',
      faq_q2: 'Where is my data stored?',
      faq_a2: 'Nowhere. The calendar is created right in your browser and downloaded immediately. Email is only sent if you actively subscribe.',
      faq_q3: 'Does this replace going to the dentist?',
      faq_a3: 'No. This is an educational resource. Any pain, sensitivity, or bleeding gums should be checked by a dentist — the sooner the cheaper and easier.',
      faq_q4: 'Does it work without internet?',
      faq_a4: 'Once the file is downloaded, yes. Your calendar will show notifications even offline.',
      footer_made: 'Made with care for Kazakhstan and Central Asia.',
      footer_disclaimer: 'This is an educational resource, not medical advice. For health concerns, see a dentist.',
      ev_brush_am: 'Brush teeth (morning)',
      ev_brush_am_desc: 'At least 2 minutes. Soft brush, fluoride toothpaste.',
      ev_brush_pm: 'Brush teeth (evening)',
      ev_brush_pm_desc: 'Before bed, after the last meal.',
      ev_floss: 'Floss your teeth',
      ev_floss_desc: 'Take a moment for every gap. Especially helpful after meat dishes.',
      ev_replace: 'Replace your toothbrush',
      ev_replace_desc: 'Every 3 months, or sooner if bristles splay.',
      ev_checkup: 'Dental check-up',
      ev_checkup_desc: 'Twice a year prevents most problems. Book it now.',
      toast_ok: 'Calendar downloaded. Import the file into your calendar app.',
      toast_none: 'Pick at least one reminder.',
    },
    kk: {
      hero_kicker: 'Қазақстан мен Орталық Азия үшін',
      hero_title: 'Дені сау күлкі — әдеттен басталады',
      hero_lede: 'Тіс күтімі үшін қарапайым еске салғыштар. Күнтізбені жүктеп алыңыз — құрылғыңыз тіс тазалауды, щётка ауыстыруды және стоматологқа баруды өзі есіңізге салады.',
      hero_cta: 'Еске салғыштарды жасау',
      hero_secondary: 'Пайдалы кеңестер',
      why_title: 'Бұл бізде неге маңызды',
      why_body: 'Қою және сүтті шай, тәтті шек-шек пен бауырсақ, бесбармақ пен бай майлы палау — мұның бәрі өміріміздің бөлігі, бірақ тістерге сын. Орталық Азияның көп аймағында ауыз су құрамында фтор аз, ал стоматологиялық көмекке қол жеткізу шектеулі. Тұрақты әдеттер мәселенің көбін шешеді — тек ұмытпау керек.',
      rem_title: 'Өзіңіздің еске салғыш күнтізбеңізді құрыңыз',
      rem_sub: 'Қандай еске салғыштар керек екенін белгілеңіз, ыңғайлы уақыт таңдаңыз және файлды жүктеп алыңыз. Оны Google Күнтізбе, Apple Calendar, Outlook немесе Яндекс Күнтізбеге импорттаңыз — ескертулер автоматты түрде келеді.',
      rem_legend: 'Еске салғыштар',
      rem_brush_am: 'Тіс тазалау — таңертең',
      rem_brush_am_meta: 'Күнде, кемінде 2 минут',
      rem_brush_pm: 'Тіс тазалау — кешке',
      rem_brush_pm_meta: 'Ұйықтар алдында, соңғы тамақтан кейін',
      rem_floss: 'Тіс жібі',
      rem_floss_meta: 'Күніне бір рет — әсіресе ет тағамдарынан кейін',
      rem_replace: 'Тіс щёткасын ауыстыру',
      rem_replace_meta: 'Әр 3 ай сайын немесе түктері ыдырай бастаса ертерек',
      rem_every_3m: '3 айда бір рет',
      rem_checkup: 'Стоматологқа тексеру',
      rem_checkup_meta: 'Профилактика емдеуден арзан. Жарты жылда бір рет — ауырмаса да.',
      rem_every_6m: '6 айда бір рет',
      rem_download: 'Еске салғыштар күнтізбесін жүктеу',
      rem_privacy: 'Барлығы браузеріңізде есептеледі. Ешнәрсе сақталмайды және жіберілмейді.',
      howto_title: 'Файлды күнтізбеге қалай импорттау керек',
      howto_google: 'Параметрлер → Импорт және экспорт → .ics файлын таңдаңыз → Импорттау.',
      howto_apple: '.ics файлын ашыңыз — жүйе оқиғаларды қосуды ұсынады.',
      howto_outlook: 'Файл → Ашу мен Экспорт → Импорт/Экспорт → .ics файлы.',
      howto_yandex: 'Параметрлер → Күнтізбе импорты → .ics файлын таңдаңыз.',
      tips_title: 'Біздің асханаға және климатқа арналған кеңестер',
      tips_sub: 'Тістерге үлкен көмек беретін кішкентай әдеттер.',
      tip_chai_title: 'Шай — біздің салт',
      tip_chai_body: 'Қара шай қабат қалдырып, эмальды біртіндеп қарайтады. Кесе шайдан кейін сумен ауыз шайыңыз. Бірден тазаламаңыз — эмаль қалпына келуі үшін 30 минут күтіңіз.',
      tip_sweets_title: 'Тәттілер: шек-шек, бауырсақ, халуа',
      tip_sweets_body: 'Жабысқақ тәттілер тістер арасында ұзақ тұрып, бактерияларды сағаттап тамақтандырады. Тәттіден кейін — бір стақан су, ал кешке міндетті түрде тіс жібі.',
      tip_meat_title: 'Ет тағамдары',
      tip_meat_body: 'Бесбармақ, палау, қуырдақ — ет талшықтары тіс арасына түсіп қалғанды жақсы көреді. Тіс жібі кез келген тіс шұқудан жақсы жұмыс істейді әрі қызыл иекті жараламайды.',
      tip_fluoride_title: 'Су және фтор',
      tip_fluoride_body: 'Көп аймақтарда ауыз су құрамында фтор аз. Фторы бар тіс пастасын таңдаңыз (ересектерге 1450 ppm), балаларға — жасына сай паста.',
      tip_nasvai_title: 'Насыбай мен темекі',
      tip_nasvai_body: 'Насыбай қызыл иекті бұзады, ауыз қуысының рак қаупін арттырады. Темекі тіс жоғалтуды жылдамдатады. Тастау — күлкіңіз үшін ең күшті қадам.',
      tip_kids_title: 'Балалар',
      tip_kids_body: 'Сүт тістер де маңызды — олар тұрақты тістерге орын ұстайды. Стоматологқа алғаш сапар — шамамен 1 жаста, одан әрі — жарты жылда бір рет.',
      email_title: 'Кеңестерді поштаға да алғыңыз келе ме?',
      email_sub: 'Айына бір рет — қысқа, пайдалы хат. Жарнамасыз, бір клик пен бас тартуға болады.',
      email_label: 'Email',
      email_placeholder: 'сіздің@email.kz',
      email_submit: 'Жазылу',
      email_note: 'Шынымен пайдалы болса ғана жазылыңыз. Спам жоқ.',
      faq_title: 'Жиі қойылатын сұрақтар',
      faq_q1: 'Тегін бе?',
      faq_a1: 'Иә, толығымен. Сайт пайдаланушылардан ақша таппайды.',
      faq_q2: 'Менің деректерім қайда сақталады?',
      faq_a2: 'Еш жерде. Күнтізбе тікелей браузеріңізде жасалып, бірден жүктеледі. Email тек өзіңіз жазылсаңыз ғана жіберіледі.',
      faq_q3: 'Бұл стоматологқа барудың орнын баса ма?',
      faq_a3: 'Жоқ. Бұл — білім беру ресурсы. Кез келген ауырсыну, сезімталдық, қызыл иек қанауы — дәрігерге көрсету керек.',
      faq_q4: 'Интернетсіз жұмыс істей ме?',
      faq_a4: 'Файл жүктелгеннен кейін — иә. Күнтізбе желісіз де ескертулерді көрсетеді.',
      footer_made: 'Қазақстан мен Орталық Азия үшін мейіріммен жасалған.',
      footer_disclaimer: 'Бұл — білім беру ресурсы, медициналық кеңес емес. Денсаулық мәселелерінде стоматологқа жүгініңіз.',
      ev_brush_am: 'Тіс тазалау (таңертең)',
      ev_brush_am_desc: 'Кемінде 2 минут. Жұмсақ щётка, фторы бар паста.',
      ev_brush_pm: 'Тіс тазалау (кешке)',
      ev_brush_pm_desc: 'Ұйықтар алдында, соңғы тамақтан кейін.',
      ev_floss: 'Тіс жібін қолдану',
      ev_floss_desc: 'Әр аралыққа уақыт бөліңіз. Әсіресе ет тағамдарынан кейін пайдалы.',
      ev_replace: 'Тіс щёткасын ауыстыру',
      ev_replace_desc: 'Әр 3 айда немесе түктері ыдырай бастаса ертерек.',
      ev_checkup: 'Стоматологқа тексеруге бару',
      ev_checkup_desc: 'Жылына екі рет көп мәселенің алдын алады. Қазір жазылыңыз.',
      toast_ok: 'Күнтізбе жүктелді. Файлды күнтізбе қолданбасына импорттаңыз.',
      toast_none: 'Кемінде бір еске салғышты таңдаңыз.',
    },
    ru: {
      ev_brush_am: 'Чистка зубов (утром)',
      ev_brush_am_desc: 'Минимум 2 минуты. Мягкая щётка, паста с фтором.',
      ev_brush_pm: 'Чистка зубов (вечером)',
      ev_brush_pm_desc: 'Перед сном, после последнего приёма пищи.',
      ev_floss: 'Зубная нить',
      ev_floss_desc: 'Уделите время каждому промежутку. Особенно полезно после мясных блюд.',
      ev_replace: 'Заменить зубную щётку',
      ev_replace_desc: 'Каждые 3 месяца или раньше, если щетина расходится.',
      ev_checkup: 'Профосмотр у стоматолога',
      ev_checkup_desc: 'Два раза в год — лучшая профилактика. Запишитесь сегодня.',
      toast_ok: 'Календарь скачан. Импортируйте файл в приложение календаря.',
      toast_none: 'Выберите хотя бы одно напоминание.',
    },
  };

  // Snapshot of original (Russian) text content for restoration when switching back to RU.
  const originalText = new Map();
  const originalAttrs = new Map();

  document.querySelectorAll('[data-i18n]').forEach(el => {
    originalText.set(el, el.textContent);
  });
  document.querySelectorAll('[data-i18n-attr]').forEach(el => {
    const spec = el.getAttribute('data-i18n-attr'); // e.g. "placeholder:email_placeholder"
    const [attr] = spec.split(':');
    originalAttrs.set(el, { attr, value: el.getAttribute(attr) || '' });
  });

  function setLang(lang) {
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (lang === 'ru') {
        const orig = originalText.get(el);
        if (orig != null) el.textContent = orig;
      } else {
        const dict = translations[lang];
        if (dict && dict[key] != null) el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-attr]').forEach(el => {
      const spec = el.getAttribute('data-i18n-attr');
      const [attr, key] = spec.split(':');
      if (lang === 'ru') {
        const orig = originalAttrs.get(el);
        if (orig) el.setAttribute(orig.attr, orig.value);
      } else {
        const dict = translations[lang];
        if (dict && dict[key] != null) el.setAttribute(attr, dict[key]);
      }
    });

    document.querySelectorAll('.lang-btn').forEach(btn => {
      const isActive = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    try { localStorage.setItem('vd_lang', lang); } catch (_) { /* ignore */ }
  }

  function tr(key, lang) {
    if (lang === 'ru' || !translations[lang] || translations[lang][key] == null) {
      const ru = translations.ru;
      return (ru && ru[key]) || key;
    }
    return translations[lang][key];
  }

  // ---------- ICS generation ----------

  function pad(n) { return String(n).padStart(2, '0'); }

  // Floating local time (no Z, no TZID) — fires at the user's wall-clock time wherever they are.
  function fmtLocal(d) {
    return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
  }

  function fmtUTC(d) {
    return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`;
  }

  function escapeICS(text) {
    return String(text)
      .replace(/\\/g, '\\\\')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,')
      .replace(/\r?\n/g, '\\n');
  }

  function foldLine(line) {
    if (line.length <= 75) return line;
    const out = [];
    let i = 0;
    out.push(line.slice(0, 75));
    i = 75;
    while (i < line.length) {
      out.push(' ' + line.slice(i, i + 74));
      i += 74;
    }
    return out.join('\r\n');
  }

  function nextOccurrenceAt(hours, minutes) {
    const now = new Date();
    const next = new Date(now);
    next.setHours(hours, minutes, 0, 0);
    if (next <= now) next.setDate(next.getDate() + 1);
    return next;
  }

  function tomorrowAt(hours, minutes) {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    d.setHours(hours, minutes, 0, 0);
    return d;
  }

  function buildEvent({ uid, start, durationMin, summary, description, rrule, alarmMin }) {
    const end = new Date(start.getTime() + durationMin * 60000);
    const lines = [
      'BEGIN:VEVENT',
      `UID:${uid}`,
      `DTSTAMP:${fmtUTC(new Date())}`,
      `DTSTART:${fmtLocal(start)}`,
      `DTEND:${fmtLocal(end)}`,
    ];
    if (rrule) lines.push(`RRULE:${rrule}`);
    lines.push(`SUMMARY:${escapeICS(summary)}`);
    if (description) lines.push(`DESCRIPTION:${escapeICS(description)}`);
    lines.push('BEGIN:VALARM');
    lines.push('ACTION:DISPLAY');
    lines.push(`DESCRIPTION:${escapeICS(summary)}`);
    lines.push(`TRIGGER:-PT${alarmMin || 0}M`);
    lines.push('END:VALARM');
    lines.push('END:VEVENT');
    return lines.map(foldLine).join('\r\n');
  }

  function buildCalendar(events) {
    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//VikaDental//Dental Reminders//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'X-WR-CALNAME:VikaDental',
    ];
    return lines.concat(events).concat(['END:VCALENDAR']).join('\r\n');
  }

  function newUID() {
    const rand = (typeof crypto !== 'undefined' && crypto.randomUUID)
      ? crypto.randomUUID()
      : Date.now() + '-' + Math.random().toString(36).slice(2);
    return `${rand}@vikadental`;
  }

  function parseHM(str) {
    const [h, m] = (str || '08:00').split(':').map(Number);
    return [Number.isFinite(h) ? h : 8, Number.isFinite(m) ? m : 0];
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime + ';charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function showToast(message) {
    let toast = document.getElementById('vd-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'vd-toast';
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove('is-visible'), 3500);
  }

  // ---------- form submit ----------

  function handleReminderSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const lang = document.documentElement.lang || 'ru';
    const events = [];

    if (data.get('brushAm')) {
      const [h, m] = parseHM(data.get('brushAmTime'));
      events.push(buildEvent({
        uid: newUID(),
        start: nextOccurrenceAt(h, m),
        durationMin: 5,
        summary: tr('ev_brush_am', lang),
        description: tr('ev_brush_am_desc', lang),
        rrule: 'FREQ=DAILY',
        alarmMin: 0,
      }));
    }

    if (data.get('brushPm')) {
      const [h, m] = parseHM(data.get('brushPmTime'));
      events.push(buildEvent({
        uid: newUID(),
        start: nextOccurrenceAt(h, m),
        durationMin: 5,
        summary: tr('ev_brush_pm', lang),
        description: tr('ev_brush_pm_desc', lang),
        rrule: 'FREQ=DAILY',
        alarmMin: 0,
      }));
    }

    if (data.get('floss')) {
      const [h, m] = parseHM(data.get('flossTime'));
      events.push(buildEvent({
        uid: newUID(),
        start: nextOccurrenceAt(h, m),
        durationMin: 5,
        summary: tr('ev_floss', lang),
        description: tr('ev_floss_desc', lang),
        rrule: 'FREQ=DAILY',
        alarmMin: 0,
      }));
    }

    if (data.get('brushReplace')) {
      const start = tomorrowAt(9, 0);
      // Push 3 months out for first occurrence — assume user has a fresh enough brush today.
      start.setMonth(start.getMonth() + 3);
      events.push(buildEvent({
        uid: newUID(),
        start,
        durationMin: 15,
        summary: tr('ev_replace', lang),
        description: tr('ev_replace_desc', lang),
        rrule: 'FREQ=MONTHLY;INTERVAL=3',
        alarmMin: 0,
      }));
    }

    if (data.get('checkup')) {
      const start = tomorrowAt(9, 0);
      start.setMonth(start.getMonth() + 6);
      events.push(buildEvent({
        uid: newUID(),
        start,
        durationMin: 30,
        summary: tr('ev_checkup', lang),
        description: tr('ev_checkup_desc', lang),
        rrule: 'FREQ=MONTHLY;INTERVAL=6',
        alarmMin: 0,
      }));
    }

    if (events.length === 0) {
      showToast(tr('toast_none', lang));
      return;
    }

    const ics = buildCalendar(events);
    downloadFile('vikadental-reminders.ics', ics, 'text/calendar');
    showToast(tr('toast_ok', lang));
  }

  // ---------- init ----------

  document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('reminder-form');
    if (form) form.addEventListener('submit', handleReminderSubmit);

    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => setLang(btn.getAttribute('data-lang')));
    });

    let saved = null;
    try { saved = localStorage.getItem('vd_lang'); } catch (_) { /* ignore */ }
    if (saved && translations[saved] && saved !== 'ru') setLang(saved);
    else if (saved === 'ru') setLang('ru');
  });
})();
