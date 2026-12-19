# Hafiz Asadullah Khan — Personal Portfolio

Production-ready, high-security personal portfolio for **Hafiz Asadullah Khan**, Full-Stack Web Developer. Built with semantic HTML5, modern CSS3, Vanilla JavaScript (ES6+), and a Vercel Serverless Function for secure email delivery.

## Live Highlights

- **Modern Eye-Catchy UI/UX:** Dark/Light theme with zero-flash initialization (`theme-init.js`), glassmorphism cards, scroll progress bar, animated counters, typing effect, filterable projects, floating badges, and scroll reveal.
- **Real Production Projects:** TaskMaster Pro (Live), Smart AI Article Summarizer, Sweet Crumbs Bakery, and this Portfolio.
- **Secure Contact API:** Vercel Serverless Function (`/api/contact`) with Nodemailer, Gmail App Password auth, Origin validation, Content-Type enforcement, 12KB payload limit, CRLF injection protection, XSS sanitization, honeypot + minimum fill-time anti-bot, per-IP rate limiting, and SMTP timeouts.
- **Strict Security Headers:** CSP, HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy via `<meta>` and `vercel.json`.
- **Accessibility & SEO:** Semantic HTML5, ARIA labels, skip link, focus-visible outlines, `prefers-reduced-motion`, `<noscript>` fallback, JSON-LD Person schema, Open Graph, Twitter Cards, canonical URL, `robots.txt`, `sitemap.xml`, PWA `site.webmanifest`.
- **Human-Friendly:** Clear copy, mobile-first layout, copy-to-clipboard contact info, WhatsApp direct CTA, and easy-to-read resume page.

## Tech Stack

- **Frontend:** HTML5, CSS3 (CSS Variables, Grid, Flexbox), Vanilla JavaScript (ES6+)
- **Backend / API:** Vercel Serverless Functions (Node.js ESM)
- **Email:** Nodemailer (SMTP via Gmail App Password)
- **Typography:** Google Fonts (`Plus Jakarta Sans`, `JetBrains Mono`)
- **Deployment:** Vercel

## Project Structure

~~~text
My-Portfolio/
├── api/
│   └── contact.js
├── assets/
│   ├── profile.jpg
│   ├── resume.pdf
│   └── og-image.jpg
├── css/
│   └── styles.css
├── js/
│   ├── script.js
│   └── theme-init.js
├── .env.example
├── .gitignore
├── index.html
├── LICENSE
├── package.json
├── README.md
├── resume.html
├── robots.txt
├── site.webmanifest
├── sitemap.xml
└── vercel.json
~~~

## Assets Guide (`assets/`)

Exact filenames matter — the code references them directly.

### 1. `assets/profile.jpg`

- **What:** Circular profile portrait in hero and resume.
- **Size:** `800 × 800 px` (1:1), JPG/WebP, under 300 KB.
- **Referenced in:** `index.html` hero, `resume.html`, `site.webmanifest`.
- **Fallback:** Resume page shows **HAK** initials avatar if missing.

### 2. `assets/resume.pdf`

- **What:** Resume PDF opened by the "View Resume" button.
- **How to create:** Open `resume.html` → click **Download PDF** → Destination: **Save as PDF** → Margins: **None** → Background graphics: **ON**.
- **Save as:** `assets/resume.pdf`.
- **Referenced in:** `index.html` hero button.

### 3. `assets/og-image.jpg`

- **What:** Social share preview banner (Open Graph + Twitter Card).
- **Why:** Appears when `https://hafizasadullahkhan.dev` is shared on LinkedIn, WhatsApp, X, Facebook, Discord.
- **Size:** `1200 × 630 px` (1.91:1), JPG, 100–300 KB.
- **Content to include:**
  - Eyebrow: `PORTFOLIO`
  - Title: `Hafiz Asadullah Khan`
  - Subtitle: `Full-Stack Web Developer`
  - Stack: `React · Node.js · Express · MongoDB`
  - URL: `hafizasadullahkhan.dev`
  - Your photo in circular frame on one side
- **Save as:** `assets/og-image.jpg` (lowercase).
- **Referenced in:** `index.html` as `https://hafizasadullahkhan.dev/assets/og-image.jpg`.

### Assets Checklist

- [ ] `assets/profile.jpg` added
- [ ] `assets/resume.pdf` generated and added
- [ ] `assets/og-image.jpg` created and added
- [ ] Exact lowercase filenames
- [ ] Images optimized (under 300 KB recommended)

## Environment Variables

Contact form needs SMTP credentials. Configure in two places:

1. **Local:** `.env` in project root (never committed to Git).
2. **Production:** Vercel Dashboard → Project Settings → Environment Variables.

### Required Variables

~~~env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=hafizasadullahkhan.dev@gmail.com
SMTP_PASS=your_16_char_gmail_app_password
SMTP_FROM=hafizasadullahkhan.dev@gmail.com
SMTP_TO=hafizasadullahkhan.dev@gmail.com
ALLOWED_ORIGIN=https://hafizasadullahkhan.dev
~~~

### Variable Reference

| Variable | Required | Description |
|----------|----------|-------------|
| `SMTP_HOST` | Yes | SMTP server host (default `smtp.gmail.com`). |
| `SMTP_PORT` | Yes | SMTP port (default `587`). |
| `SMTP_USER` | Yes | Sender Gmail address. |
| `SMTP_PASS` | Yes | 16-character Gmail App Password (NOT login password). |
| `SMTP_FROM` | Yes | "From" address in received email. |
| `SMTP_TO` | Yes | Inbox receiving contact submissions. |
| `ALLOWED_ORIGIN` | Yes | Allowed production domain (e.g. `https://hafizasadullahkhan.dev`). Local dev: `http://localhost:3000`. |

### Gmail App Password Setup

1. Google Account → **Security** → enable **2-Step Verification**.
2. Search **App Passwords** → App name: `Portfolio SMTP` → Generate.
3. Copy 16-character password (no spaces) → paste into `SMTP_PASS`.

> Never use normal Gmail password. Never commit `.env`. `.env` is in `.gitignore`.

### Local `.env` Example

~~~env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=hafizasadullahkhan.dev@gmail.com
SMTP_PASS=PASTE_16_CHAR_GMAIL_APP_PASSWORD_HERE
SMTP_FROM=hafizasadullahkhan.dev@gmail.com
SMTP_TO=hafizasadullahkhan.dev@gmail.com
ALLOWED_ORIGIN=http://localhost:3000
~~~

### `.env.example` (committed template)

~~~env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=hafizasadullahkhan.dev@gmail.com
SMTP_PASS=your_16_char_gmail_app_password
SMTP_FROM=hafizasadullahkhan.dev@gmail.com
SMTP_TO=hafizasadullahkhan.dev@gmail.com
ALLOWED_ORIGIN=https://hafizasadullahkhan.dev
~~~

### Vercel Production Variables

**CLI (project root):**

~~~bash
vercel env add SMTP_HOST production
vercel env add SMTP_PORT production
vercel env add SMTP_USER production
vercel env add SMTP_PASS production
vercel env add SMTP_FROM production
vercel env add SMTP_TO production
vercel env add ALLOWED_ORIGIN production
~~~

**Dashboard:** Vercel → Project → Settings → Environment Variables → add all 7 → Redeploy.

**Verify:**

~~~bash
vercel env ls
vercel --prod
~~~

## Local Development

~~~bash
npm install
npx vercel dev
~~~

Open `http://localhost:3000` and test contact form.

Static-only preview:

~~~bash
npx serve .
~~~

## Deploy to Vercel

~~~bash
npm install -g vercel
vercel
vercel --prod
~~~

Add environment variables (dashboard or CLI), then redeploy so the serverless function picks them up.

## Security Architecture

- **Method & Origin:** `/api/contact` accepts only `POST`, validates `Origin` against `ALLOWED_ORIGIN` / request host, requires `Content-Type: application/json`.
- **Payload Protection:** Rejects payloads > 12 KB with `413`, strips HTML tags and `<>`, removes CRLF from single-line fields.
- **Anti-Bot:** Hidden honeypot (`website`) + minimum fill-time check (1500ms) silently drop spam.
- **Rate Limiting:** 5 requests / 15 minutes / IP (in-memory per serverless instance). For multi-region scale, swap with Upstash Redis / Vercel KV.
- **Email Hardening:** `replyTo` for visitor email, SMTP connection/greeting/socket timeouts, `Cache-Control: no-store`.
- **Zero Client Secrets:** SMTP credentials stay server-side.
- **HTTP Headers:** CSP, HSTS (2y, includeSubDomains, preload), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, strict referrer, restricted permissions.
- **Input Validation:** Client + server validation mirror for name, email, subject, message lengths.
- **Accessibility:** Skip link, ARIA labels, focus-visible, reduced-motion, `<noscript>`, hidden honeypot.

## Contact Form Behavior

- **Env vars set:** Submissions deliver real emails via Nodemailer.
- **Missing env vars:** API returns `"Email service is not configured"`; visitors can still use direct email and WhatsApp buttons.

## Customization Guide

- **Name / role:** `index.html` hero, `resume.html` header.
- **Contact info:** `index.html` contact + footer, `resume.html` contact row, `.env` SMTP vars.
- **Projects:** `index.html` `.project-card` blocks with `data-category` (`fullstack`, `ai`, `ecommerce`).
- **Skills:** `index.html` skills section, `resume.html` skills grid.
- **Theme colors:** `css/styles.css` `:root` and `[data-theme="light"]`.
- **Social links:** `index.html` hero socials + footer.
- **Resume content:** `resume.html` → re-export PDF after edits.
- **SEO metadata:** `index.html` meta tags + JSON-LD schema.

## Browser Support

- Chrome, Edge, Firefox, Safari (latest 2 versions)
- Mobile Chrome and Safari
- JavaScript ES6+ required for interactivity
- `<noscript>` fallback for core content

## Author

- **GitHub:** [hafizasadullahkhan-dev](https://github.com/hafizasadullahkhan-dev)
- **LinkedIn:** [hafizasadullahkhan](https://linkedin.com/in/hafizasadullahkhan)
- **Portfolio:** [hafizasadullahkhan.dev](https://hafizasadullahkhan.dev)
- **Email:** [hafizasadullahkhan.dev@gmail.com](mailto:hafizasadullahkhan.dev@gmail.com)
- **Phone / WhatsApp:** [+92 344 7550794](tel:+923447550794)

## License

MIT © 2026 Hafiz Asadullah Khan

<div align="center"><sub>Built with ❤️ for production-ready, secure web applications</sub><br/><br/><strong>By Hafiz Asadullah Khan</strong></div>