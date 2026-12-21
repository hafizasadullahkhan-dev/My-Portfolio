<div align="center">

# Hafiz Asadullah Khan — Personal Portfolio

### Full-Stack Web Developer · Security-First Architect · MERN & AI Integrations

**Production-ready, high-security personal portfolio built with semantic HTML5, modern CSS3, Vanilla JavaScript (ES6+), and Vercel Serverless Functions.**

[![Portfolio](https://img.shields.io/badge/Portfolio-Live-10b981?style=for-the-badge&logo=vercel&logoColor=white)](https://my-portfolio-delta-lake-98.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-hafizasadullahkhan--dev-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/hafizasadullahkhan-dev)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/hafiz-asadullah-khan-dev-302052455/)
[![License](https://img.shields.io/badge/License-MIT-38bdf8?style=for-the-badge)](LICENSE)

</div>

---

## 📸 Portfolio Preview
<img width="1234" height="944" alt="Screenshot 2026-12-21 224630" src="https://github.com/user-attachments/assets/cc328bb0-e151-4d32-8130-3fb2708d7e37" />


<br />

*Live portfolio preview — save your full-page screenshot as `assets/portfolio-preview.png` to display it here.*

</div>

---

## Table of Contents

- [Overview](#overview)
- [Live Highlights](#live-highlights)
- [Tech Stack](#tech-stack)
- [Production Projects](#production-projects)
- [Project Structure](#project-structure)
- [Assets Guide](#assets-guide)
- [Environment Variables](#environment-variables)
- [Email Delivery & Gmail Forwarding](#email-delivery--gmail-forwarding)
- [Local Development](#local-development)
- [Deploy to Vercel](#deploy-to-vercel)
- [Security Architecture](#security-architecture)
- [Auto-Updating Features](#auto-updating-features)
- [Contact Form Behavior](#contact-form-behavior)
- [Customization Guide](#customization-guide)
- [Browser Support](#browser-support)
- [Author](#author)
- [License](#license)

---

## Overview

This repository contains the official production portfolio of **Hafiz Asadullah Khan**, Full-Stack Web Developer based in Sahiwal, Pakistan. It is engineered as a fast, accessible, human-friendly, and security-hardened showcase of live full-stack web applications for international clients and recruiters.

The portfolio combines a zero-dependency static frontend with Vercel Serverless Functions to deliver real email notifications, strict HTTP security headers, automatic yearly updates, and a print-ready A4 resume page — completely free to host and maintain.

---

## Live Highlights

- **Modern Eye-Catchy UI/UX:** Dark/Light theme with zero-flash initialization (`theme-init.js`), glassmorphism cards, scroll progress bar, animated counters, typing effect, filterable projects, floating badges, and scroll reveal.
- **Real Production Projects:** TaskMaster Pro (Live), Smart AI Article Summarizer, Sweet Crumbs Bakery, and this Portfolio — each with Live Demo, Source Code, and API Health links.
- **Secure Contact API:** Vercel Serverless Function (`/api/contact`) using Resend HTTP API, Origin validation, Content-Type enforcement, 12KB payload limit, CRLF header-injection protection, XSS sanitization, honeypot + minimum fill-time anti-bot, per-IP rate limiting, and Gmail-based error logging.
- **Strict Security Headers:** Content-Security-Policy (CSP), HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, and Permissions-Policy via `<meta>` tags and `vercel.json`.
- **Accessibility & SEO:** Semantic HTML5, ARIA labels, skip-to-content link, focus-visible outlines, `prefers-reduced-motion`, `<noscript>` fallback, JSON-LD Person schema, Open Graph, Twitter Cards, canonical URL, `robots.txt`, `sitemap.xml`, and PWA `site.webmanifest`.
- **Human-Friendly Design:** Clear copy, mobile-first layout, copy-to-clipboard contact info, WhatsApp direct CTA, and a CSP-safe resume page (`resume.html`).
- **Auto-Updating Content:** Copyright year, experience duration, years badge, project count, and technology count update automatically every year without manual edits.

---

## Tech Stack

<div align="center">

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | HTML5, CSS3 (Variables, Grid, Flexbox), Vanilla JavaScript (ES6+) |
| **Backend / API** | Vercel Serverless Functions (Node.js ESM) |
| **Email Delivery** | Resend HTTP API + Gmail Auto-Forwarding |
| **Security** | CSP, HSTS, Rate Limiting, XSS Sanitization, Honeypot |
| **Typography** | Google Fonts — Plus Jakarta Sans, JetBrains Mono |
| **Deployment** | Vercel (Frontend + Serverless API combined) |

</div>

---

## Production Projects

| Project | Live Demo | Source Code | API Health |
| :--- | :--- | :--- | :--- |
| **TaskMaster Pro** | [Live App](https://taskmaster-pro-brown.vercel.app) | [GitHub](https://github.com/hafizasadullahkhan-dev/TaskMaster-Pro) | [Health Check](https://taskmaster-pro.hostless.app/api/health) |
| **Smart AI Article Summarizer** | [Live App](https://ai-summarizer-app-azure.vercel.app/) | [GitHub](https://github.com/hafizasadullahkhan-dev/ai-summarizer-app) | [Health Check](https://ai-summarizer-api.hostless.app/health) |
| **Sweet Crumbs Bakery** | [Live App](https://sweet-crumbs-bakery-chi.vercel.app/) | [GitHub](https://github.com/hafizasadullahkhan-dev/sweet-crumbs-bakery) | [Menu API](https://sweet-crumbs-bakery.hostless.app/api/menu) |
| **Personal Portfolio** | [Live Site](https://my-portfolio-delta-lake-98.vercel.app) | [GitHub](https://github.com/hafizasadullahkhan-dev/my-portfolio) | [API Health](/api/health) |

---

## Project Structure

~~~text
my-portfolio/
├── api/
│   ├── contact.js               # Secure serverless contact endpoint (Resend API)
│   └── health.js                # Portfolio API health check endpoint
├── assets/
│   ├── profile.jpg              # Profile portrait (hero + resume + manifest)
│   ├── resume.pdf               # Exported resume PDF (optional)
│   ├── og-image.jpg             # Social share preview banner (1200x630)
│   └── portfolio-preview.png    # Main portfolio screenshot for README
├── css/
│   └── styles.css               # Design system, dark/light themes, responsive layout
├── js/
│   ├── script.js                # Theme, nav, filters, counters, form, auto-year
│   ├── theme-init.js            # Zero-flash theme initialization in <head>
│   └── resume.js                # CSP-safe resume print + image fallback
├── .env.example                 # Safe environment template (committed)
├── .gitignore                   # Ignores node_modules, .env, .vercel
├── index.html                   # Main portfolio page
├── LICENSE                      # MIT License
├── package.json                 # Project metadata + Resend dependency
├── README.md                    # Project documentation
├── resume.html                  # Print-ready A4 resume page
├── robots.txt                   # Search engine crawler rules
├── site.webmanifest             # PWA manifest
├── sitemap.xml                  # XML sitemap
└── vercel.json                  # Clean URLs + strict security headers
~~~

---

## Assets Guide

Exact filenames matter — both the website and this README reference them directly from `assets/`.

### 1. `assets/profile.jpg`

- **Purpose:** Circular profile portrait in hero, resume header, and PWA icon.
- **Recommended Size:** `800 × 800 px` (1:1 aspect ratio).
- **Format:** JPG or WebP, ideally under 300 KB.
- **Fallback:** The resume page automatically shows an **HAK** initials avatar if missing.

### 2. `assets/resume.pdf`

- **Purpose:** Optional downloadable PDF resume.
- **Note:** The hero "View Resume" button opens `resume.html` directly for CSP-safe viewing.
- **How to Export:** Open `resume.html` → click **Download PDF** → Destination: **Save as PDF** → Margins: **None** → Background graphics: **ON** → Save as `assets/resume.pdf`.

### 3. `assets/og-image.jpg`

- **Purpose:** Social share preview banner (Open Graph + Twitter Card).
- **Why It Matters:** Appears when the link is shared on LinkedIn, WhatsApp, X/Twitter, Facebook, or Discord.
- **Required Size:** `1200 × 630 px` (1.91:1 aspect ratio), JPG, 100–300 KB.
- **Content Layout:**
  - Eyebrow: `PORTFOLIO`
  - Title: `Hafiz Asadullah Khan`
  - Subtitle: `Full-Stack Web Developer`
  - Stack Line: `React · Node.js · Express · MongoDB`
  - URL: `hafizasadullahkhan.dev`
  - Circular profile photo on one side
- **Save As:** `assets/og-image.jpg` (lowercase).

### 4. `assets/portfolio-preview.png`

- **Purpose:** Single full-page portfolio screenshot shown at the top of this README.
- **How to Capture:**
  1. Open the live portfolio in Chrome or Edge.
  2. Open DevTools → Toggle Device Toolbar → set viewport (`1440 × 900`).
  3. Use **Capture full size screenshot**.
- **Format:** PNG or WebP, ideally under 1 MB.
- **Save As:** `assets/portfolio-preview.png` (exact lowercase filename).

### Assets Checklist

- [ ] `assets/profile.jpg` added
- [ ] `assets/resume.pdf` generated and added (optional)
- [ ] `assets/og-image.jpg` created and added
- [ ] `assets/portfolio-preview.png` screenshot added
- [ ] Filenames are exact and lowercase
- [ ] Images optimized (under 300 KB–1 MB recommended)

---

## Environment Variables

The contact form uses the **Resend HTTP API** for reliable email delivery from Vercel without SMTP port or IP-block issues.

Configure variables in two places:

1. **Local Development:** `.env` or `.env.local` in project root (never committed to Git).
2. **Production:** Vercel Dashboard → Project Settings → Environment Variables.

### Required Variables

~~~env
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxx
MAIL_FROM=Portfolio Contact <onboarding@resend.dev>
MAIL_TO=hafizasadullahkhan1122@gmail.com
ALLOWED_ORIGIN=https://my-portfolio-delta-lake-98.vercel.app
~~~

### Variable Reference

| Variable | Required | Type | Description |
| :--- | :--- | :--- | :--- |
| `RESEND_API_KEY` | Yes | Secret | API key generated from Resend Dashboard. |
| `MAIL_FROM` | Yes | Config | Verified sender (`onboarding@resend.dev` for testing; verified domain for production). |
| `MAIL_TO` | Yes | Config | Inbox receiving submissions. Must match the Resend account email while using the testing sender. |
| `ALLOWED_ORIGIN` | Yes | Config | Live production domain allowed to call `/api/contact` (e.g. `https://my-portfolio-delta-lake-98.vercel.app`). |

### `.env.example` (Committed Template)

~~~env
RESEND_API_KEY=re_your_resend_api_key_here
MAIL_FROM=Portfolio Contact <onboarding@resend.dev>
MAIL_TO=hafizasadullahkhan1122@gmail.com
ALLOWED_ORIGIN=https://my-portfolio-delta-lake-98.vercel.app
~~~

### Vercel Production Setup

**CLI (Project Root):**

~~~bash
vercel env add RESEND_API_KEY production
vercel env add MAIL_FROM production
vercel env add MAIL_TO production
vercel env add ALLOWED_ORIGIN production
~~~

**Dashboard:**

1. Open Vercel Project → **Settings** → **Environment Variables**.
2. Add all 4 keys for **Production**.
3. Click **Save** and **Redeploy** (`npx vercel --prod`).

> **Important:** Environment variable changes only apply to new deployments. Always redeploy after editing variables.

---

## Email Delivery & Gmail Forwarding

Because Resend's free testing sender (`onboarding@resend.dev`) can only deliver to the email address registered with the Resend account, this project uses a **100% free Gmail Auto-Forwarding workflow** so messages reach the primary business inbox (`hafizasadullahkhan.dev@gmail.com`) without needing a custom domain.

### How It Works

~~~text
Visitor submits contact form
        ↓
POST /api/contact (Vercel Serverless)
        ↓
Resend HTTP API sends email to Resend account inbox (hafizasadullahkhan1122@gmail.com)
        ↓
Gmail Filter matches Subject: [Portfolio]
        ↓
Gmail Auto-Forwards to primary inbox (hafizasadullahkhan.dev@gmail.com)
        ↓
Reply directly from primary inbox → goes straight to visitor's email via replyTo
~~~

### Gmail Forwarding Setup (One-Time)

1. Log in to the Resend account Gmail (`hafizasadullahkhan1122@gmail.com`).
2. Go to **Settings** → **See all settings** → **Forwarding and POP/IMAP**.
3. Click **Add a forwarding address** → enter `hafizasadullahkhan.dev@gmail.com` → **Next/Proceed**.
4. Open `hafizasadullahkhan.dev@gmail.com` → click the Gmail verification link.
5. Back in `hafizasadullahkhan1122@gmail.com` → **Filters and Blocked Addresses** → **Create a new filter**.
6. Set **Subject** to `[Portfolio]` → **Create filter**.
7. Check **Forward it to:** → select `hafizasadullahkhan.dev@gmail.com` → **Create filter**.

> **Testing Tip:** Do not submit the form using `1122@gmail.com` as the visitor email — Gmail does not forward messages sent from and to the same account. Test with a different email address.

### Error Logging to Gmail

If Resend rejects a message or an exception occurs, `/api/contact` automatically sends a `[Portfolio API Error]` notification to `MAIL_TO`. This replaces Vercel's 1-hour ephemeral runtime logs and ensures permanent error visibility inside Gmail.

---

## Local Development

Install dependencies and run Vercel Dev (supports `/api/contact` and `/api/health` locally):

~~~bash
npm install
npx vercel dev
~~~

Open `http://localhost:3000` to test the UI and contact form end to end.

For static-only preview without serverless functions:

~~~bash
npx serve .
~~~

---

## Deploy to Vercel

~~~bash
npm install -g vercel
vercel
vercel --prod
~~~

Ensure all 4 environment variables are added in Vercel before running `vercel --prod`, and redeploy after any environment variable change.

> **Project Name Rule:** Vercel project names must be lowercase and can only include letters, digits, `.`, `_`, and `-`. Keep the folder/package name as `my-portfolio` (not `My-Portfolio`).

---

## Security Architecture

- **Method & Origin Validation:** `/api/contact` accepts only `POST`, validates `Origin` against `ALLOWED_ORIGIN` or the request host, and requires `Content-Type: application/json`.
- **Payload Protection:** Rejects payloads larger than 12 KB with `413`, strips HTML tags and `<>`, and removes CRLF from single-line fields to prevent header injection.
- **Anti-Bot Protection:** Hidden honeypot field (`website`) plus minimum fill-time check (`1500ms`) silently drops automated spam.
- **Rate Limiting:** 5 requests per 15 minutes per IP (in-memory per serverless instance). For multi-region scale, swap with Upstash Redis or Vercel KV.
- **Email Hardening:** Uses `replyTo` for visitor email, enforces strict field lengths, and sets `Cache-Control: no-store` on API responses.
- **Zero Client Secrets:** All API keys and email credentials stay server-side in environment variables.
- **HTTP Security Headers:** CSP, HSTS (2 years, includeSubDomains, preload), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, strict referrer policy, and restricted browser permissions.
- **Input Validation:** Client-side and server-side validation mirror each other for name, email, subject, and message lengths.
- **Accessibility & Safety:** Skip link, ARIA labels, focus-visible outlines, reduced-motion support, `<noscript>` fallback, and hidden honeypot field.
- **CSP-Safe Resume:** `resume.html` uses external `js/resume.js` (no inline `onclick` or `onerror` handlers) so strict CSP never blocks it.

---

## Auto-Updating Features

The portfolio stays current automatically without requiring code changes every year:

- **Copyright Year:** Footer year updates automatically via JavaScript (`new Date().getFullYear()`).
- **Experience Duration:** Experience range (`2026 – Present`) and years count (`1+ yr`, `2+ yr`, etc.) calculate dynamically based on the start year.
- **Production Projects Counter:** Stats project count reads the actual number of `.project-card` elements.
- **Technologies Counter:** Stats technology count reads the unique `.tech-tags` items rendered in the Skills section.
- **Resume Sync:** `resume.html` uses the same dynamic experience logic via `js/resume.js`.

---

## Contact Form Behavior

| Condition | Behavior |
| :--- | :--- |
| **Env vars configured correctly** | Submission delivers email via Resend API → auto-forwarded to primary Gmail inbox. |
| **Bot / Honeypot triggered** | Returns `200 OK` silently without sending email. |
| **Rate limit exceeded** | Returns `429 Too Many Requests`. |
| **Missing env vars** | Returns `500` with `"Email service is not configured."` |
| **Resend API error / exception** | Sends `[Portfolio API Error]` mail to `MAIL_TO` and returns `500` with a friendly message. |

---

## Customization Guide

- **Name & Role:** `index.html` hero section, `resume.html` header.
- **Contact Info:** `index.html` contact section + footer, `resume.html` contact row.
- **Projects & Links:** `index.html` `.project-card` blocks with `data-category` (`fullstack`, `ai`, `ecommerce`).
- **Skills:** `index.html` skills section, `resume.html` skills grid.
- **Theme Colors:** `css/styles.css` `:root` and `[data-theme="light"]` custom properties.
- **Social Links:** `index.html` hero socials, footer, JSON-LD `sameAs`, `resume.html` contact row.
- **Resume Content:** Edit `resume.html` → re-export `assets/resume.pdf`.
- **SEO Metadata:** `index.html` meta tags, Open Graph, Twitter Cards, and JSON-LD Person schema.
- **API Logic:** `api/contact.js` for contact validation and Resend delivery; `api/health.js` for health checks.

---

## Browser Support

- Chrome, Edge, Firefox, Safari (latest 2 versions)
- Mobile Chrome and Safari
- JavaScript ES6+ required for interactive features
- Graceful `<noscript>` fallback for core content

---

## Author

<div align="center">

**Hafiz Asadullah Khan**  
Full-Stack Web Developer · Sahiwal, Pakistan (Working Globally)

[![GitHub](https://img.shields.io/badge/GitHub-hafizasadullahkhan--dev-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/hafizasadullahkhan-dev)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-hafiz--asadullah--khan--dev-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/hafiz-asadullah-khan-dev-302052455/)
[![Portfolio](https://img.shields.io/badge/Portfolio-hafizasadullahkhan.dev-38bdf8?style=flat-square&logo=vercel&logoColor=white)](https://hafizasadullahkhan.dev)
[![Email](https://img.shields.io/badge/Email-hafizasadullahkhan.dev@gmail.com-D14836?style=flat-square&logo=gmail&logoColor=white)](mailto:hafizasadullahkhan.dev@gmail.com)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-+92%20344%207550794-25D366?style=flat-square&logo=whatsapp&logoColor=white)](https://wa.me/923447550794)

</div>

---

## License

MIT © 2026 Hafiz Asadullah Khan

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, subject to the conditions of the MIT License.

See the [LICENSE](LICENSE) file for full details.

<div align="center"><sub>Built with ❤️ for production-ready, secure web applications</sub><br/><br/><strong>By Hafiz Asadullah Khan</strong></div>
