const BOOKON_URL = 'https://bookon.ua/s/sens_studio.krop';
const INSTAGRAM_URL = 'https://www.instagram.com/sens_studio.krop/';

const SERVICES = {
  'lash-extensions': {
    eyebrow: 'BEAUTY / ВІЇ ТА БРОВИ',
    title: 'Нарощення <em>вій</em>',
    intro: 'Індивідуальний підбір довжини, вигину та густоти з урахуванням форми очей і ваших побажань.',
    items: [
      ['Класика', '600 грн'],
      ['2D', '650 грн'],
      ['3D', '700 грн'],
      ['4D', '750 грн'],
      ['5D', '800 грн'],
      ['Ефект «Аніме»', '750 грн'],
      ['Кутики', '500 грн'],
      ['Нижні вії', '200 грн'],
      ['Зняття вій іншого майстра / без подальшого нарощування', '100 грн']
    ],
    note: 'Мокрий ефект, вигин M/L, кольорові вії та промінчики — без доплат.'
  },
  'lash-brows': {
    eyebrow: 'BEAUTY / ВІЇ ТА БРОВИ',
    title: 'Ламінування вій та <em>брови</em>',
    intro: 'Природний вигин, доглянутий вигляд і чітка форма брів із делікатними складами.',
    items: [
      ['Ламінування вій', '500 грн'],
      ['Ламінування + фарбування вій', '650 грн'],
      ['Фарбування вій', '200 грн'],
      ['Корекція брів (пінцет / віск)', '200 грн'],
      ['Корекція + фарбування брів', '400 грн'],
      ['Ламінування + корекція брів', '500 грн'],
      ['Ламінування + корекція + фарбування брів', '650 грн']
    ],
    note: 'Майстер допоможе підібрати відтінок і форму під риси вашого обличчя.'
  },
  'face-depilation': {
    eyebrow: 'BEAUTY / ВІЇ ТА БРОВИ',
    title: 'Депіляція <em>зон обличчя</em>',
    intro: 'Делікатне та швидке видалення небажаних волосків на чутливих зонах обличчя.',
    items: [
      ['Над губою', '100 грн'],
      ['Ніс', '100 грн'],
      ['Підборіддя', '100 грн']
    ],
    note: 'Процедура проводиться з використанням професійних засобів до та після депіляції.'
  },
  'massage-full': {
    eyebrow: 'MASSAGE / РОЗСЛАБЛЕННЯ ТА SPA',
    title: 'Повний <em>масаж тіла</em>',
    intro: 'Глибоке відновлення, зняття м’язової напруги та перезавантаження для тіла й думок.',
    items: [
      ['Класичний масаж', '900 грн'],
      ['Релакс-масаж', '850 грн'],
      ['Лімфодренажний масаж', '850 грн'],
      ['Оздоровчий масаж', '1 000 грн'],
      ['Антицелюлітний масаж', '900 грн'],
      ['Медовий масаж', '900 грн'],
      ['Вогняний масаж', '1 200 грн']
    ],
    note: 'Для вогняного масажу обов’язкова попередня консультація з майстром та врахування протипоказань.'
  },
  'massage-zone': {
    eyebrow: 'MASSAGE / РОЗСЛАБЛЕННЯ ТА SPA',
    title: 'Зональний масаж та <em>обгортання</em>',
    intro: 'Локальна робота з зонами напруги та доглядові SPA-обгортання для тонусу й зволоження шкіри.',
    items: [
      ['Масаж спини', '700 грн'],
      ['Масаж обличчя + зона декольте', '500 грн'],
      ['Букальний масаж, 30 хвилин', '600 грн'],
      ['М’ятне обгортання', '850 грн'],
      ['Медове обгортання', '850 грн']
    ],
    note: 'Можна поєднати зональний масаж із доглядовим обгортанням під час одного візиту.'
  },
  'massage-couples': {
    eyebrow: 'MASSAGE / SPA FOR TWO',
    title: 'Парний масаж та <em>масаж у 4 руки</em>',
    intro: 'Особливий формат відпочинку удвох або синхронна робота двох спеціалістів одночасно.',
    items: [
      ['Парний масаж для двох', '2 000 грн'],
      ['Масаж у 4 руки', '2 500 грн']
    ],
    note: 'Запис потребує попереднього уточнення доступності двох майстрів на потрібний час.'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('motion-ready');

  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Мобільне меню
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  function setMenuOpen(isOpen) {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    mobileNav.hidden = !isOpen;
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
    });
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });
  }

  // Плавна поява блоків
  const reveals = document.querySelectorAll('.motion-reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('motion-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('motion-visible'));
  }

  // Модальне вікно
  const overlay = document.getElementById('modal-overlay');
  const panel = document.getElementById('modal-panel');
  const modalEyebrow = document.getElementById('modal-eyebrow');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');
  let lastFocus = null;

  function esc(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function openModal(eyebrow, html) {
    lastFocus = document.activeElement;
    modalEyebrow.textContent = eyebrow;
    modalBody.innerHTML = html;
    overlay.hidden = false;
    document.body.classList.add('modal-open');
    panel.focus();
  }

  function closeModal() {
    overlay.hidden = true;
    modalBody.innerHTML = '';
    document.body.classList.remove('modal-open');
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  modalClose.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !overlay.hidden) closeModal();
  });

  // Прайс
  function openServiceModal(key) {
    const data = SERVICES[key];
    if (!data) return;

    const rows = data.items
      .map(([name, price]) => `<div class="price-row"><span>${esc(name)}</span><strong>${esc(price)}</strong></div>`)
      .join('');

    openModal(data.eyebrow, `
      <h2 class="modal-title" id="modal-title">${data.title}</h2>
      <p class="modal-intro">${esc(data.intro)}</p>
      <div class="price-list">${rows}</div>
      <div class="price-note">${esc(data.note)}</div>
      <div class="modal-action-row">
        <a class="button button-dark" href="${BOOKON_URL}" target="_blank" rel="noopener noreferrer">
          <span>Записатися через Bookon</span>
          <svg><use href="#ico-arrow-ur"/></svg>
        </a>
        <button type="button" class="modal-back" id="modal-back-btn">Повернутися до послуг</button>
      </div>
    `);

    document.getElementById('modal-back-btn').addEventListener('click', closeModal);
  }

  // Вікно запису Bookon
  function openBookingModal() {
    openModal('SENS STUDIO / BOOKON', `
      <h2 class="modal-title" id="modal-title">Час <em>для себе.</em></h2>
      <p class="modal-intro">Оберіть напрям, а далі — зручну процедуру та вільний час на сторінці Bookon.</p>
      <div class="booking-visual">
        <img src="assets/booking-spa-tray.png" alt="SPA-таця студії SENS studio">
      </div>
      <div class="booking-options">
        <button type="button" class="booking-option active" data-dir="beauty">
          <strong>Вії та брови <svg class="inline-arrow"><use href="#ico-arrow-ur"/></svg></strong>
          <span>Нарощення, ламінування, депіляція</span>
        </button>
        <button type="button" class="booking-option" data-dir="massage">
          <strong>Масаж та SPA <svg class="inline-arrow"><use href="#ico-arrow-ur"/></svg></strong>
          <span>Тіло, обличчя, ритуали для двох</span>
        </button>
      </div>
      <p class="booking-selected" id="booking-selected">Обраний напрям: Вії та брови. На сторінці Bookon ви зможете обрати майстра, процедуру та вільний час.</p>
      <a class="button button-dark booking-action" href="${BOOKON_URL}" target="_blank" rel="noopener noreferrer">
        <span>Перейти до Bookon</span>
        <svg><use href="#ico-arrow-ur"/></svg>
      </a>
      <p class="booking-small">Онлайн-запис відкриється на офіційній сторінці SENS studio у сервісі Bookon.</p>
    `);

    const noteEl = document.getElementById('booking-selected');
    const btns = modalBody.querySelectorAll('.booking-option');
    const notes = {
      beauty: 'Обраний напрям: Вії та брови. На сторінці Bookon ви зможете обрати майстра, процедуру та вільний час.',
      massage: 'Обраний напрям: Масаж та SPA. На сторінці Bookon ви зможете обрати вид масажу, тривалість та вільний час.'
    };

    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        btns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        noteEl.textContent = notes[btn.dataset.dir] || notes.beauty;
      });
    });
  }

  // Анкета вакансій (Telegram /api/vacancy)
  function openJobModal(selectedJob) {
    const isMassage = selectedJob && selectedJob.toLowerCase().includes('масаж');

    openModal('SENS STUDIO / ВАКАНСІЇ', `
      <h2 class="modal-title" id="modal-title">Ставай частиною <em>SENS.</em></h2>
      <p class="modal-intro">Заповніть анкету — ми автоматично отримаємо вашу заявку та зв’яжемося з вами після розгляду.</p>
      <form class="modal-form" id="vacancy-form">
        <label>Ім’я та прізвище *
          <input type="text" name="fullName" minlength="2" maxlength="100" placeholder="Наприклад: Анна Коваленко" required>
        </label>
        <label>Номер телефону *
          <input type="tel" name="phone" pattern="^[+\\d\\s\\-()]{9,25}$" maxlength="25" placeholder="+380 XX XXX XX XX" required>
        </label>
        <label>Бажана вакансія *
          <select name="vacancy" required>
            <option value="Лашмейкер / Бровіст" ${!isMassage ? 'selected' : ''}>Лашмейкер / Бровіст</option>
            <option value="Майстер масажу" ${isMassage ? 'selected' : ''}>Майстер масажу</option>
          </select>
        </label>
        <label>Досвід роботи *
          <input type="text" name="experience" maxlength="200" placeholder="Наприклад: 2 роки або без досвіду" required>
        </label>
        <label>Коротка інформація про себе
          <textarea name="about" maxlength="1000" placeholder="Розкажіть коротко про ваші навички, техніки або побажання..."></textarea>
        </label>
        <label>Посилання на портфоліо або Instagram (необов’язкове)
          <input type="text" name="social" maxlength="150" placeholder="@username або посилання на профіль">
        </label>
        <input type="text" name="website" class="hp-field" tabindex="-1" autocomplete="off" aria-hidden="true">
        <label class="consent-label">
          <input type="checkbox" name="consent" required>
          <span>Я даю згоду на обробку моїх персональних даних виключно для розгляду кандидатури на вакансію в SENS studio. *</span>
        </label>
        <div class="vacancy-status" id="vacancy-status" role="status" aria-live="polite"></div>
        <button type="submit" class="button button-dark">
          <span>Надіслати заявку</span>
          <svg><use href="#ico-arrow-ur"/></svg>
        </button>
      </form>
    `);

    const form = document.getElementById('vacancy-form');
    const submitBtn = form.querySelector('button[type="submit"]');
    const statusBox = document.getElementById('vacancy-status');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (submitBtn.disabled) return;

      if (window.location.protocol === 'file:') {
        statusBox.textContent = 'Локальний режим (file://). Завантажте проєкт на Vercel, щоб запрацювала відправка в Telegram.';
        statusBox.className = 'vacancy-status is-error';
        return;
      }

      const fd = new FormData(form);
      const payload = {
        fullName: String(fd.get('fullName') || '').trim(),
        phone: String(fd.get('phone') || '').trim(),
        vacancy: String(fd.get('vacancy') || '').trim(),
        experience: String(fd.get('experience') || '').trim(),
        about: String(fd.get('about') || '').trim(),
        social: String(fd.get('social') || '').trim(),
        consent: form.querySelector('input[name="consent"]').checked === true,
        website: String(fd.get('website') || '')
      };

      const prevHtml = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Надсилаємо...';
      statusBox.textContent = '';
      statusBox.className = 'vacancy-status';

      try {
        const res = await fetch('/api/vacancy', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json().catch(() => ({}));

        if (res.ok && data.ok) {
          modalBody.innerHTML = `
            <h2 class="modal-title" id="modal-title">Заявку <em>надіслано.</em></h2>
            <p class="modal-intro">Дякуємо! Вашу заявку успішно надіслано. Ми зв’яжемося з вами після її розгляду.</p>
            <button type="button" class="button button-dark" id="vacancy-done-btn">
              <span>Повернутися на сайт</span>
              <svg><use href="#ico-arrow-ur"/></svg>
            </button>
          `;
          document.getElementById('vacancy-done-btn').addEventListener('click', closeModal);
        } else {
          throw new Error(data.error || 'Failed');
        }
      } catch (_) {
        statusBox.innerHTML = `Не вдалося надіслати заявку. Спробуйте ще раз або зв’яжіться з нами через <a href="${INSTAGRAM_URL}" target="_blank" rel="noopener noreferrer">Instagram</a>.`;
        statusBox.className = 'vacancy-status is-error';
        submitBtn.disabled = false;
        submitBtn.innerHTML = prevHtml;
      }
    });
  }

  document.addEventListener('click', (e) => {
    const serviceBtn = e.target.closest('[data-service]');
    if (serviceBtn) {
      e.preventDefault();
      openServiceModal(serviceBtn.dataset.service);
      return;
    }

    const bookingBtn = e.target.closest('[data-open-booking]');
    if (bookingBtn) {
      e.preventDefault();
      openBookingModal();
      return;
    }

    const jobBtn = e.target.closest('[data-job]');
    if (jobBtn) {
      e.preventDefault();
      openJobModal(jobBtn.dataset.job);
    }
  });
});
/* ===== ПАДАЮЩИЙ СНЕГ ===== */
(() => {
  const canvas = document.getElementById('snow-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const isMobile = width < 780;
  const flakeCount = isMobile ? 45 : 90;

  const flakes = Array.from({ length: flakeCount }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 2.6 + 1.2,
    speedY: Math.random() * 1.1 + 0.5,
    speedX: Math.random() * 0.6 - 0.3,
    drift: Math.random() * Math.PI * 2,
    opacity: Math.random() * 0.45 + 0.45
  }));

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  function renderSnow() {
    ctx.clearRect(0, 0, width, height);

    for (const f of flakes) {
      f.drift += 0.015;
      f.y += f.speedY;
      f.x += f.speedX + Math.sin(f.drift) * 0.35;

      if (f.y > height + 10) {
        f.y = -10;
        f.x = Math.random() * width;
      }
      if (f.x > width + 10) f.x = -10;
      if (f.x < -10) f.x = width + 10;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(185, 205, 225, ${f.opacity})`;
      ctx.shadowColor = 'rgba(90, 110, 135, 0.25)';
      ctx.shadowBlur = 2;
      ctx.fill();
    }

    requestAnimationFrame(renderSnow);
  }

  renderSnow();
})();
/* ===== АВТОНОМНЫЙ СНЕГОПАД ===== */
(() => {
  function initSnow() {
    if (window.__sensSnowStarted) return;
    window.__sensSnowStarted = true;

    let canvas = document.getElementById('snow-canvas');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'snow-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      document.body.appendChild(canvas);
    }

    Object.assign(canvas.style, {
      position: 'fixed',
      top: '0',
      left: '0',
      width: '100vw',
      height: '100vh',
      pointerEvents: 'none',
      zIndex: '900'
    });

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const flakeCount = width < 780 ? 45 : 90;
    const flakes = Array.from({ length: flakeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.6 + 1.2,
      speedY: Math.random() * 1.1 + 0.5,
      speedX: Math.random() * 0.6 - 0.3,
      drift: Math.random() * Math.PI * 2,
      opacity: Math.random() * 0.45 + 0.45
    }));

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    function render() {
      ctx.clearRect(0, 0, width, height);

      for (const f of flakes) {
        f.drift += 0.015;
        f.y += f.speedY;
        f.x += f.speedX + Math.sin(f.drift) * 0.35;

        if (f.y > height + 10) {
          f.y = -10;
          f.x = Math.random() * width;
        }
        if (f.x > width + 10) f.x = -10;
        if (f.x < -10) f.x = width + 10;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(185, 205, 225, ${f.opacity})`;
        ctx.shadowColor = 'rgba(90, 110, 135, 0.25)';
        ctx.shadowBlur = 2;
        ctx.fill();
      }

      requestAnimationFrame(render);
    }

    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSnow);
  } else {
    initSnow();
  }
})();