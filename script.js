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

    const SERVICE_ALIASES = {
    lashes: 'lash-extensions',
    lamination: 'lash-brows',
    depilation: 'face-depilation',
    'full-massage': 'massage-full',
    'zone-massage': 'massage-zone',
    'couples-massage': 'massage-couples'
  };

  document.addEventListener('click', (e) => {
    const serviceBtn = e.target.closest('[data-service]');
    if (serviceBtn) {
      e.preventDefault();
      const rawKey = serviceBtn.dataset.service;
      openServiceModal(SERVICE_ALIASES[rawKey] || rawKey);
      return;
    }

    const bookingBtn = e.target.closest('[data-open-booking], [data-open="booking"]');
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

// Візуальні покращення: активне меню, акордеон FAQ, фокус у модалці та плавна поява блоків
(() => {
  const currentFile = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.desktop-nav a, .mobile-nav a, .footer-menu a').forEach((link) => {
    const href = (link.getAttribute('href') || '').split('#')[0];
    if (href && href === currentFile) {
      link.setAttribute('aria-current', 'page');
    }
  });

  const faqItems = document.querySelectorAll('.faq-list details');
  faqItems.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (!item.open) return;
      faqItems.forEach((other) => {
        if (other !== item) other.open = false;
      });
    });
  });

  const overlayEl = document.querySelector('#modal-overlay');
  const modalEl = document.querySelector('#modal-panel');
  const modalCloseEl = document.querySelector('#modal-close');
  const menuBtn = document.querySelector('#menu-toggle');
  const mobileNav = document.querySelector('#mobile-nav, #mobile-menu');

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1300 && menuBtn && mobileNav) {
      menuBtn.setAttribute('aria-expanded', 'false');
      mobileNav.hidden = true;
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (overlayEl && !overlayEl.hidden && modalCloseEl) {
        modalCloseEl.click();
      } else if (menuBtn && mobileNav && menuBtn.getAttribute('aria-expanded') === 'true') {
        menuBtn.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      }
      return;
    }

    if (event.key !== 'Tab' || !overlayEl || overlayEl.hidden || !modalEl) return;
    const focusable = [
      ...modalEl.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])'
      )
    ].filter((el) => el.getClientRects().length > 0);
    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  if (!('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  const hero = document.querySelector('.hero');
  if (hero) {
    [
      '.hero-eyebrow', 'h1', '.hero-description',
      '.hero-main-actions', '.hero-mini-caption', '.hero-mini-grid',
      '.hero-visual'
    ].forEach((selector, index) => {
      const item = hero.querySelector(selector);
      if (!item) return;
      item.classList.add('motion-intro');
      item.style.setProperty('--motion-delay', `${Math.min(index * 95, 560)}ms`);
    });
  }

  const targets = document.querySelectorAll(
    '.section-heading, .benefit-card, .about-special__intro, ' +
    '.about-special__card, .service-divider, .service-tile, ' +
    '.gift-inner, .editorial, .faq-intro, .faq-list, ' +
    '.review-card, .career-card, .contact-copy'
  );

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('motion-visible');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.01, rootMargin: '0px 0px 80px 0px' });

  targets.forEach((element) => {
    element.classList.add('motion-reveal');
    const parent = element.parentElement;
    const siblings = parent
      ? [...parent.children].filter((el) =>
          el.matches('.benefit-card, .about-special__card, .service-tile, .review-card, .career-card')
        )
      : [];
    const position = siblings.indexOf(element);
    if (position >= 0) {
      element.style.setProperty('--motion-delay', `${Math.min(position * 75, 225)}ms`);
    }
    observer.observe(element);
  });
})();

// Автододавання Санти з оленем на всі сторінки поруч зі снігом
(() => {
  const addSanta = () => {
    if (document.querySelector('.santa-fly')) return;
    const el = document.createElement('div');
    el.className = 'santa-fly';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = `<svg viewBox="0 0 230 74" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="34" r="10" fill="#2d6a4f"/><path d="M20 25l4 3 4-3" stroke="#e09f3e" stroke-width="2" stroke-linecap="round"/><path d="M33 42c0-7 5-11 11-11s11 4 11 11H33Z" fill="#c9382b"/><circle cx="44" cy="24" r="6.5" fill="#fbd3b8"/><path d="M39 25c0 5 3 9 6.5 9s6.5-4 6.5-9c-2 2-4 2.5-6.5 2.5S41 27 39 25Z" fill="#ffffff"/><path d="M37 20c2-7 11-8 14-2l-14 2Z" fill="#c9382b"/><rect x="36.5" y="19" width="15" height="3.2" rx="1.6" fill="#ffffff"/><circle cx="35.5" cy="19.5" r="2.3" fill="#ffffff"/><path d="M14 40h14l6 8h28c6 0 11-4 12-10h6v6c0 7-6 12-14 12H22c-5 0-8-4-8-9v-7Z" fill="#9e2a2b"/><path d="M14 40h14l6 8h28c6 0 11-4 12-10h6" stroke="#e09f3e" stroke-width="2" stroke-linecap="round"/><path d="M10 61h62c6 0 10-3 12-8" stroke="#e09f3e" stroke-width="2.6" stroke-linecap="round"/><path d="M26 56v5M56 56v5" stroke="#e09f3e" stroke-width="2.2"/><path d="M53 36Q112 47 178 31" stroke="#d4a359" stroke-width="1.4" stroke-dasharray="3 2"/><g class="reindeer"><path class="deer-leg leg-alt" d="M150 45l-5 15" stroke="#6b4226" stroke-width="3.2" stroke-linecap="round"/><path class="deer-leg leg-main" d="M180 45l-3 15" stroke="#6b4226" stroke-width="3.2" stroke-linecap="round"/><path d="M141 37l-5-3" stroke="#f5ebe0" stroke-width="3" stroke-linecap="round"/><ellipse cx="165" cy="40" rx="22" ry="9.5" fill="#8b5a2b"/><path d="M178 36l8-13 8 4-7 14Z" fill="#8b5a2b"/><ellipse cx="195" cy="23" rx="8.5" ry="6" transform="rotate(-10 195 23)" fill="#8b5a2b"/><ellipse cx="187" cy="18" rx="3.5" ry="2" transform="rotate(-35 187 18)" fill="#6b4226"/><circle cx="195" cy="21.5" r="1.2" fill="#1d1d1d"/><circle cx="204" cy="23" r="2.8" fill="#e63946"/><path d="M190 17l-3-9m2 4l-4-2m7 6l2-9m-1 4l4-2" stroke="#5c3a1b" stroke-width="1.8" stroke-linecap="round"/><path class="deer-leg leg-main" d="M154 45l5 15" stroke="#8b5a2b" stroke-width="3.4" stroke-linecap="round"/><path class="deer-leg leg-alt" d="M184 45l6 15" stroke="#8b5a2b" stroke-width="3.4" stroke-linecap="round"/></g></svg>`;
    (document.getElementById('snow-canvas')?.parentNode || document.body).appendChild(el);
  };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', addSanta) : addSanta();
})();

// Автозаміна <span class="top-note__star"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5L4.2 16.5"/></svg></span> на векторний SVG на всіх сторінках
(() => {
  const replaceAsterisks = () => {
    const svgNS = 'http://www.w3.org/2000/svg';
    const makeStarSvg = (className, width, height, color) => {
      const svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '1.6');
      svg.setAttribute('stroke-linecap', 'round');
      svg.setAttribute('aria-hidden', 'true');
      svg.className.baseVal = className;
      svg.style.cssText = `width:${width}px;height:${height}px;flex:none;color:${color};display:inline-block;vertical-align:middle`;
      const path = document.createElementNS(svgNS, 'path');
      path.setAttribute('d', 'M12 3v18M4.2 7.5l15.6 9M19.8 7.5L4.2 16.5');
      svg.appendChild(path);
      return svg;
    };

    document.querySelectorAll('.top-note__star, .benefit-icon, .editorial-star').forEach((el) => {
      if (!el.textContent.includes('<span class="top-note__star"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5L4.2 16.5"/></svg></span>')) return;
      const isTop = el.classList.contains('top-note__star');
      const isEditorial = el.classList.contains('editorial-star');
      const size = isTop ? 12 : isEditorial ? 32 : 22;
      const color = isTop ? '#e7e7e7' : '#1a1a1a';
      el.replaceChildren(makeStarSvg('', size, size, color));
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', replaceAsterisks);
  } else {
    replaceAsterisks();
  }
})();