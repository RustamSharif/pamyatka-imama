/* ===== Язык ===== */
let currentLang = localStorage.getItem('imamLang') || 'ru';

function setLang(lang) {
  currentLang = lang;
  document.body.classList.remove('lang-ru', 'lang-tt');
  document.body.classList.add('lang-' + lang);
  document.documentElement.lang = (lang === 'tt') ? 'tt' : 'ru';
  localStorage.setItem('imamLang', lang);
  updateLangButtons();
  updateDataAttrs();
  renderChecklist();
  calcFaraid();
}

function updateLangButtons() {
  document.getElementById('lang-ru-btn').classList.toggle('active-lang', currentLang === 'ru');
  document.getElementById('lang-tt-btn').classList.toggle('active-lang', currentLang === 'tt');
}

function updateDataAttrs() {
  document.querySelectorAll('[data-ru][data-tt]').forEach(function (el) {
    el.innerHTML = el.getAttribute('data-' + currentLang);
  });
}

/* ===== Чек-лист никаха ===== */
const nikahItems = [
  {
    ru: '<strong>Вероисповедание:</strong> Жених — мусульманин. Невеста — мусульманка (или целомудренная христианка/иудейка, но предпочтительно оба мусульманина).',
    tt: '<strong>Дин тоту:</strong> Кияү — мөселман. Кәләш — мөселман (яки гыйффәтле христиан/яһүди, ләкин икесенең дә мөселман булуы хәерлерәк).'
  },
  {
    ru: '<strong>Отсутствие препятствий:</strong> Нет близкого или молочного родства; невеста не замужем и не в периоде идда.',
    tt: '<strong>Каршылыклар булмау:</strong> Якын яки сөт туганлыгы юк; кәләш кияүдә түгел һәм гыйддә (аерылышу/толлык) вакытында түгел.'
  },
  {
    ru: '<strong>Согласие невесты:</strong> Девушка/женщина дает ясное добровольное согласие на брак.',
    tt: '<strong>Кәләшнең ризалыгы:</strong> Кыз/хатын никахка үз ирке белән ачык ризалык бирә.'
  },
  {
    ru: '<strong>Свидетели (Шухуд):</strong> Присутствуют минимум <strong>2 совершеннолетних мужчины-мусульманина</strong> (или 1 мужчина и 2 женщины), слышащие согласие.',
    tt: '<strong>Шаһитлар:</strong> Кимендә <strong>2 балигъ булган мөселман ир-ат</strong> (яки 1 ир һәм 2 хатын-кыз) бар һәм алар ризалык сүзләрен ишетә.'
  },
  {
    ru: '<strong>Махр (Свадебный дар):</strong> Размер согласован (минимум — 10 дирхамов, ~30 г серебра). Уточнено, что отдано сразу, а что в долг.',
    tt: '<strong>Мәһәр:</strong> Күләме килешенгән (иң азы — 10 дирһәм, ~30 г көмеш). Күпмесе хәзер бирелгәне, күпмесе бурычка калганы ачыкланган.'
  },
  {
    ru: '<strong>Вали (Опекун):</strong> Отец или ближайший родственник-мужчина присутствует и одобряет брак (важная сунна и гарантия мира в семье).',
    tt: '<strong>Вәли (Опекун):</strong> Әтисе яки якын ир туганы катнаша һәм никахны хуплый (мөһим сөннәт һәм гаилә тынычлыгы нигезе).'
  }
];

function renderChecklist() {
  const container = document.getElementById('nikah-checklist');
  if (!container) return;
  const saved = JSON.parse(localStorage.getItem('nikahChecklist') || '[]');
  container.innerHTML = '';
  nikahItems.forEach(function (item, i) {
    const label = document.createElement('label');
    label.className = 'checklist-item';
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = !!saved[i];
    cb.addEventListener('change', function () {
      const arr = JSON.parse(localStorage.getItem('nikahChecklist') || '[]');
      arr[i] = cb.checked;
      localStorage.setItem('nikahChecklist', JSON.stringify(arr));
    });
    const span = document.createElement('span');
    span.innerHTML = item[currentLang];
    label.appendChild(cb);
    label.appendChild(span);
    container.appendChild(label);
  });
}

function resetChecklist() {
  localStorage.removeItem('nikahChecklist');
  renderChecklist();
}

/* ===== Навигация, шрифт и тема ===== */
function showMenu() {
  document.querySelectorAll('.section-view').forEach(function (el) {
    el.classList.remove('active');
    el.style.display = 'none';
    Array.from(el.children).forEach(function (child) {
      child.style.display = '';
    });
  });
  document.getElementById('menu-view').style.display = 'block';
  window.scrollTo(0, 0);
}

function openSection(id) {
  const target = document.getElementById('sec-' + id);
  if (!target) return;
  document.getElementById('menu-view').style.display = 'none';
  document.querySelectorAll('.section-view').forEach(function (el) {
    el.classList.remove('active');
    el.style.display = 'none';
  });
  let parent = target.parentElement;
  while (parent && parent.classList && !parent.classList.contains('container')) {
    if (parent.classList.contains('section-view')) {
      parent.style.display = 'block';
      Array.from(parent.children).forEach(function (child) {
        if (child !== target && !child.contains(target)) {
          child.style.display = 'none';
        }
      });
    }
    parent = parent.parentElement;
  }
  Array.from(target.children).forEach(function (child) {
    child.style.display = '';
  });
  target.style.display = 'block';
  target.classList.add('active');
  window.scrollTo(0, 0);
}

let currentFont = parseInt(localStorage.getItem('imamFont') || '18', 10);

function changeFont(delta) {
  currentFont = Math.min(28, Math.max(14, currentFont + delta));
  document.documentElement.style.setProperty('--base-font', currentFont + 'px');
  localStorage.setItem('imamFont', currentFont);
}

function toggleDark() {
  document.body.classList.toggle('dark-mode');
  localStorage.setItem('imamDark', document.body.classList.contains('dark-mode') ? '1' : '0');
}
/* ===== Калькулятор Фараида (Ханафи) ===== */
function toggleSpouseLabel() {
  const dec = document.getElementById('f-deceased').value;
  const lbl = document.getElementById('f-spouse-label');
  const wivesWrap = document.getElementById('f-wives-wrap');
  if (dec === 'm') {
    lbl.setAttribute('data-ru', 'Есть жена');
    lbl.setAttribute('data-tt', 'Хатыны бар');
    wivesWrap.style.display = 'flex';
  } else {
    lbl.setAttribute('data-ru', 'Есть муж');
    lbl.setAttribute('data-tt', 'Ире бар');
    wivesWrap.style.display = 'none';
  }
  lbl.innerHTML = lbl.getAttribute('data-' + currentLang);
}

function resetFaraid() {
  document.getElementById('f-deceased').value = 'm';
  document.getElementById('f-spouse').checked = false;
  document.getElementById('f-wives').value = 1;
  document.getElementById('f-father').checked = false;
  document.getElementById('f-mother').checked = false;
  document.getElementById('f-sons').value = 0;
  document.getElementById('f-daughters').value = 0;
  document.getElementById('f-amount').value = '';
  toggleSpouseLabel();
  document.getElementById('faraid-result').innerHTML = '';
}

function calcFaraid() {
  const resBox = document.getElementById('faraid-result');
  if (!resBox) return;

  const dec = document.getElementById('f-deceased').value;
  const hasSpouse = document.getElementById('f-spouse').checked;
  const wives = Math.min(4, Math.max(1, parseInt(document.getElementById('f-wives').value || '1', 10)));
  const hasFather = document.getElementById('f-father').checked;
  const hasMother = document.getElementById('f-mother').checked;
  const sons = Math.max(0, parseInt(document.getElementById('f-sons').value || '0', 10));
  const daughters = Math.max(0, parseInt(document.getElementById('f-daughters').value || '0', 10));
  const amount = Math.max(0, parseFloat(document.getElementById('f-amount').value || '0'));

  const hasChildren = (sons + daughters) > 0;
  let shares = [];

  if (!hasSpouse && !hasFather && !hasMother && !hasChildren) {
    resBox.innerHTML = '';
    return;
  }

  let spouseShare = 0;
  if (hasSpouse) {
    if (dec === 'm') {
      spouseShare = hasChildren ? (1 / 8) : (1 / 4);
      shares.push({
        nameRu: wives > 1 ? 'Жёны (' + wives + ' чел., на всех)' : 'Жена',
        nameTt: wives > 1 ? 'Хатыннар (' + wives + ' кеше, барысына)' : 'Хатын',
        fixed: spouseShare, asabaWeight: 0, isSpouse: true,
        noteRu: hasChildren ? '1/8 (есть дети)' : '1/4 (нет детей)',
        noteTt: hasChildren ? '1/8 (балалар бар)' : '1/4 (балалар юк)'
      });
    } else {
      spouseShare = hasChildren ? (1 / 4) : (1 / 2);
      shares.push({
        nameRu: 'Муж', nameTt: 'Ир',
        fixed: spouseShare, asabaWeight: 0, isSpouse: true,
        noteRu: hasChildren ? '1/4 (есть дети)' : '1/2 (нет детей)',
        noteTt: hasChildren ? '1/4 (балалар бар)' : '1/2 (балалар юк)'
      });
    }
  }

  if (hasMother) {
    const isUmariyyatayn = hasSpouse && hasFather && !hasChildren;
    let mShare = isUmariyyatayn ? ((1 - spouseShare) / 3) : (hasChildren ? (1 / 6) : (1 / 3));
    shares.push({
      nameRu: 'Мать', nameTt: 'Әни',
      fixed: mShare, asabaWeight: 0, isSpouse: false,
      noteRu: isUmariyyatayn ? '1/3 от остатка после супруга' : (hasChildren ? '1/6 (есть дети)' : '1/3 (нет детей)'),
      noteTt: isUmariyyatayn ? 'Ир/хатын өлешеннән калганның 1/3 өлеше' : (hasChildren ? '1/6 (балалар бар)' : '1/3 (балалар юк)')
    });
  }

  if (hasFather) {
    if (sons > 0) {
      shares.push({ nameRu: 'Отец', nameTt: 'Әти', fixed: 1 / 6, asabaWeight: 0, isSpouse: false, noteRu: '1/6 (при наличии сына)', noteTt: '1/6 (ул булганда)' });
    } else if (daughters > 0) {
      shares.push({ nameRu: 'Отец', nameTt: 'Әти', fixed: 1 / 6, asabaWeight: 1, isSpouse: false, noteRu: '1/6 + остаток (асаба)', noteTt: '1/6 + калдык (гасыйб)' });
    } else {
      shares.push({ nameRu: 'Отец', nameTt: 'Әти', fixed: 0, asabaWeight: 1, isSpouse: false, noteRu: 'Весь остаток (асаба)', noteTt: 'Бөтен калдык (гасыйб)' });
    }
  }

  if (sons > 0) {
    shares.push({ nameRu: 'Сыновья (' + sons + ' чел.)', nameTt: 'Уллар (' + sons + ' кеше)', fixed: 0, asabaWeight: sons * 2, isSpouse: false, noteRu: 'Остаток (асаба, 2 доли на сына)', noteTt: 'Калдык (гасыйб, һәр улга 2 өлеш)' });
    if (daughters > 0) {
      shares.push({ nameRu: 'Дочери (' + daughters + ' чел.)', nameTt: 'Кызлар (' + daughters + ' кеше)', fixed: 0, asabaWeight: daughters * 1, isSpouse: false, noteRu: 'Остаток (асаба, 1 доля на дочь)', noteTt: 'Калдык (гасыйб, һәр кызга 1 өлеш)' });
    }
  } else if (daughters > 0) {
    shares.push({
      nameRu: daughters === 1 ? 'Дочь (1 чел.)' : 'Дочери (' + daughters + ' чел., на всех)',
      nameTt: daughters === 1 ? 'Кыз (1 кеше)' : 'Кызлар (' + daughters + ' кеше, барысына)',
      fixed: daughters === 1 ? (1 / 2) : (2 / 3), asabaWeight: 0, isSpouse: false,
      noteRu: daughters === 1 ? '1/2 (одна дочь без сыновей)' : '2/3 (2 и более дочери без сыновей)',
      noteTt: daughters === 1 ? '1/2 (бер кыз, уллар юк)' : '2/3 (2 һәм күбрәк кыз, уллар юк)'
    });
  }

  const totalFixed = shares.reduce(function (acc, s) { return acc + s.fixed; }, 0);
  const totalAsabaWeight = shares.reduce(function (acc, s) { return acc + s.asabaWeight; }, 0);

  if (totalFixed > 1.0001) {
    shares.forEach(function (s) { s.final = s.fixed / totalFixed; });
  } else {
    const residue = Math.max(0, 1 - totalFixed);
    if (totalAsabaWeight > 0) {
      shares.forEach(function (s) { s.final = s.fixed + (residue * (s.asabaWeight / totalAsabaWeight)); });
    } else if (residue > 0.0001) {
      const bloodFixedSum = shares.filter(function (s) { return !s.isSpouse; }).reduce(function (acc, s) { return acc + s.fixed; }, 0);
      shares.forEach(function (s) {
        s.final = (!s.isSpouse && bloodFixedSum > 0) ? (s.fixed + residue * (s.fixed / bloodFixedSum)) : s.fixed;
      });
    } else {
      shares.forEach(function (s) { s.final = s.fixed; });
    }
  }

  const totalDistributed = shares.reduce(function (acc, s) { return acc + s.final; }, 0);
  let html = '<table class="info-table"><tr><th>' + (currentLang === 'ru' ? 'Наследник' : 'Мирасчы') + '</th><th>' + (currentLang === 'ru' ? 'Правило' : 'Кагыйдә') + '</th><th>' + (currentLang === 'ru' ? 'Доля (%)' : 'Өлеш (%)') + '</th>' + (amount > 0 ? '<th>' + (currentLang === 'ru' ? 'Сумма' : 'Сумма') + '</th>' : '') + '</tr>';

  shares.forEach(function (s) {
    const pct = (s.final * 100).toFixed(2).replace(/\.00$/, '');
    const sumStr = amount > 0 ? Math.round(amount * s.final).toLocaleString('ru-RU') : '';
    html += '<tr><td><strong>' + (currentLang === 'ru' ? s.nameRu : s.nameTt) + '</strong></td><td>' + (currentLang === 'ru' ? s.noteRu : s.noteTt) + '</td><td><strong>' + pct + '%</strong></td>' + (amount > 0 ? '<td><strong>' + sumStr + '</strong></td>' : '') + '</tr>';
  });
  html += '</table>';

  if (totalDistributed < 0.999) {
    const remPct = ((1 - totalDistributed) * 100).toFixed(2).replace(/\.00$/, '');
    const warnText = currentLang === 'ru'
      ? '<strong>Остаток (' + remPct + '%):</strong> Переходит к другим родственникам (братьям, сёстрам, дедушке и т.д.). Обратитесь к специалисту ДУМ.'
      : '<strong>Калдык (' + remPct + '%):</strong> Башка туганнарга (абый-энеләргә, бабайга һ.б.) күчә. ДУМ белгеченә мөрәҗәгать итегез.';
    html += '<div class="warn-box" style="margin-top: 10px;">' + warnText + '</div>';
  }
  resBox.innerHTML = html;
}

/* ===== Кнопка наверх и запуск ===== */
window.addEventListener('scroll', function () {
  document.getElementById('btn-top').classList.toggle('show', window.scrollY > 300);
});

document.addEventListener('DOMContentLoaded', function () {
  document.documentElement.style.setProperty('--base-font', currentFont + 'px');
  if (localStorage.getItem('imamDark') === '1') {
    document.body.classList.add('dark-mode');
  }
  setLang(currentLang);
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('./sw.js').catch(function () { });
  });
}
// Синхронизация активного раздела перед вызовом печати
window.addEventListener('beforeprint', function () {
  document.querySelectorAll('.section-view').forEach(function (sec) {
    const isVisible = window.getComputedStyle(sec).display !== 'none';
    if (isVisible) {
      sec.classList.add('active');
    } else {
      sec.classList.remove('active');
    }
  });
});
