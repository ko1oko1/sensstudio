const rateLimitMap = new Map();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 3;

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function getKyivDateTime() {
  const parts = new Intl.DateTimeFormat('uk-UA', {
    timeZone: 'Europe/Kyiv',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(new Date());

  const get = (type) => parts.find((p) => p.type === type)?.value || '';
  return `${get('day')}.${get('month')}.${get('year')}, ${get('hour')}:${get('minute')}`;
}

function isRateLimited(ip) {
  const now = Date.now();
  const record = rateLimitMap.get(ip);
  if (!record || now - record.start > RATE_LIMIT_WINDOW_MS) {
    rateLimitMap.set(ip, { count: 1, start: now });
    return false;
  }
  if (record.count >= RATE_LIMIT_MAX) return true;
  record.count += 1;
  return false;
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method Not Allowed' });
  }

  const allowedOrigin = (process.env.ALLOWED_ORIGIN || '').replace(/\/+$/, '');
  const origin = (req.headers.origin || '').replace(/\/+$/, '');
  if (allowedOrigin && origin && origin !== allowedOrigin) {
    return res.status(403).json({ ok: false, error: 'Forbidden origin' });
  }

  const clientIp =
    (req.headers['x-forwarded-for'] || '').split(',')[0].trim() ||
    req.socket?.remoteAddress ||
    'unknown';

  if (isRateLimited(clientIp)) {
    return res.status(429).json({ ok: false, error: 'Too many requests' });
  }

  let body = req.body || {};
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch (_) {
      return res.status(400).json({ ok: false, error: 'Invalid JSON' });
    }
  }

  const {
    fullName = '',
    phone = '',
    vacancy = '',
    experience = '',
    about = '',
    social = '',
    consent = false,
    website = '',
  } = body;

  if (String(website).trim() !== '') {
    return res.status(200).json({ ok: true });
  }

  const cleanName = String(fullName).trim().slice(0, 100);
  const cleanPhone = String(phone).trim().slice(0, 25);
  const cleanVacancy = String(vacancy).trim().slice(0, 100);
  const cleanExperience = String(experience).trim().slice(0, 200);
  const cleanAbout = String(about).trim().slice(0, 1000);
  const cleanSocial = String(social).trim().slice(0, 150);

  if (
    cleanName.length < 2 ||
    !/^[+\d\s\-()]{9,25}$/.test(cleanPhone) ||
    cleanVacancy.length < 2 ||
    cleanExperience.length < 1 ||
    consent !== true
  ) {
    return res.status(400).json({ ok: false, error: 'Validation failed' });
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    console.error('Missing Telegram credentials');
    return res.status(500).json({ ok: false, error: 'Server configuration error' });
  }

  const messageText = [
    '🔔 <b>НОВА ЗАЯВКА НА ВАКАНСІЮ — SENS STUDIO</b>',
    `👤 <b>Кандидат:</b> ${escapeHtml(cleanName)}`,
    `📞 <b>Телефон:</b> <code>${escapeHtml(cleanPhone)}</code>`,
    `💼 <b>Вакансія:</b> ${escapeHtml(cleanVacancy)}`,
    `📋 <b>Досвід роботи:</b> ${escapeHtml(cleanExperience)}`,
    `📝 <b>Про себе:</b> ${cleanAbout ? escapeHtml(cleanAbout) : 'Не вказано'}`,
    `📱 <b>Портфоліо / Instagram:</b> ${cleanSocial ? escapeHtml(cleanSocial) : 'Не вказано'}`,
    `📅 <b>Дата та час заявки:</b> ${getKyivDateTime()}`,
    '🌐 <b>Джерело:</b> Сайт SENS studio',
  ].join('\n');

  try {
    const tgResponse = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: messageText,
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
    });

    const tgData = await tgResponse.json();
    if (!tgResponse.ok || !tgData.ok) {
      console.error('Telegram API error:', tgData.error_code, tgData.description);
      return res.status(502).json({ ok: false, error: 'Telegram delivery failed' });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Telegram network error:', err.name);
    return res.status(500).json({ ok: false, error: 'Internal server error' });
  }
};