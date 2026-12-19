# SENS studio — Commercial Website & Telegram API Integration

Live production website for **SENS studio** (beauty & massage studio in Kropyvnytskyi, Ukraine): [sensstudio.com.ua](https://sensstudio.com.ua/)

Built with vanilla **JavaScript (ES6+)**, semantic **HTML5**, and **CSS3**, deployed via **GitHub → Vercel** with a custom serverless API endpoint for automated application handling.

## Key Features

- **Interactive Service Catalog & Modals (`script.js`):** Dynamic category-based service tiles, full pricing modals, and pre-visit client disclosures/contraindications.
- **Online Booking Integration:** Streamlined booking modal connected to the studio's external scheduling system (`Bookon`).
- **Job Application Form with Privacy Compliance:** Interactive career modal featuring client-side validation, honeypot anti-spam protection, and mandatory explicit consent for personal data processing.
- **Serverless Telegram Notification API (`api/vacancy.js`):** Vercel Serverless Function that validates incoming payloads, enforces IP-based rate limiting and origin checks, sanitizes HTML output, and dispatches formatted candidate applications directly to a Telegram Bot in real time.
- **Responsive UI & Performance (`styles.css`):** Mobile-first adaptive layout, accessible keyboard navigation (`Escape` / focus management), and custom Canvas/CSS animations.

## Tech Stack

- **Frontend:** HTML5, CSS3 (Custom Properties, Grid/Flexbox), Vanilla JavaScript
- **Backend / Serverless:** Node.js (Vercel Serverless Functions), Telegram Bot API
- **Hosting & CI/CD:** GitHub, Vercel (Custom Domain + SSL)

## Project Structure

```text
├── index.html          # Semantic page structure, SEO/OpenGraph meta tags, modal containers
├── styles.css          # Responsive layout, component styling, and keyframe animations
├── script.js           # Modal state management, service data rendering, async form submission
├── api/
│   └── vacancy.js      # Serverless POST handler with rate limiting, validation & Telegram API delivery
├── robots.txt          # Search engine crawling rules (disallows /api/)
└── sitemap.xml         # XML sitemap for search indexing# SENS studio — Commercial Website & Telegram API Integration

Live production website for **SENS studio** (beauty & massage studio in Kropyvnytskyi, Ukraine): [sensstudio.com.ua](https://sensstudio.com.ua/)

Built with vanilla **JavaScript (ES6+)**, semantic **HTML5**, and **CSS3**, deployed via **GitHub → Vercel** with a custom serverless API endpoint for automated application handling.

## Key Features

- **Interactive Service Catalog & Modals (`script.js`):** Dynamic category-based service tiles, full pricing modals, and pre-visit client disclosures/contraindications.
- **Online Booking Integration:** Streamlined booking modal connected to the studio's external scheduling system (`Bookon`).
- **Job Application Form with Privacy Compliance:** Interactive career modal featuring client-side validation, honeypot anti-spam protection, and mandatory explicit consent for personal data processing.
- **Serverless Telegram Notification API (`api/vacancy.js`):** Vercel Serverless Function that validates incoming payloads, enforces IP-based rate limiting and origin checks, sanitizes HTML output, and dispatches formatted candidate applications directly to a Telegram Bot in real time.
- **Responsive UI & Performance (`styles.css`):** Mobile-first adaptive layout, accessible keyboard navigation (`Escape` / focus management), and custom Canvas/CSS animations.

## Tech Stack

- **Frontend:** HTML5, CSS3 (Custom Properties, Grid/Flexbox), Vanilla JavaScript
- **Backend / Serverless:** Node.js (Vercel Serverless Functions), Telegram Bot API
- **Hosting & CI/CD:** GitHub, Vercel (Custom Domain + SSL)

## Project Structure

```text
├── index.html          # Semantic page structure, SEO/OpenGraph meta tags, modal containers
├── styles.css          # Responsive layout, component styling, and keyframe animations
├── script.js           # Modal state management, service data rendering, async form submission
├── api/
│   └── vacancy.js      # Serverless POST handler with rate limiting, validation & Telegram API delivery
├── robots.txt          # Search engine crawling rules (disallows /api/)
└── sitemap.xml         # XML sitemap for search indexing
