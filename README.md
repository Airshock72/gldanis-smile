# Gldani’s Smile: website

**Live demo: https://airshock72.github.io/gldanis-smile/**

Bilingual website for **Gldani’s Smile** (გლდანის სმაილი), a dental clinic at 23 Ilia Vekua Street, Gldani, Tbilisi.
Georgian at `/`, English at `/en`. Modern, minimal design with light neon accents, light and dark themes, and scroll-driven animation.

> This is a demo website. Photos are illustrative stock images and do not show the clinic or its patients.

## Features

- **Home page:** hero, services strip, key facts, about, services, a pinned horizontal “your visit” scroll, full-screen results reveal, reviews link, FAQ, WhatsApp booking form, map
- **A page for every service** (implants, full-arch rehabilitation, therapeutic treatment, professional cleaning, whitening)
- **Booking form** that prepares a WhatsApp message, with an accessible custom select and date picker
- **Motion:** page curtain, split-text titles, scroll reveals, parallax, card tilt, neon cursor, magnetic buttons, theme switch as a circular reveal. All of it is off under `prefers-reduced-motion`
- **SEO:** a pre-rendered `<head>` per page and language, canonical and hreflang links, Open Graph image, `sitemap.xml`, `robots.txt`, JSON-LD (Dentist, WebSite, FAQPage, MedicalProcedure, BreadcrumbList)
- **Responsive** from 320px phones to wide desktops; keyboard and screen-reader friendly

## Stack

React 19 · TypeScript · Vite 8 · Tailwind CSS 4 · GSAP (ScrollTrigger, SplitText) · React Router 7 · lucide-react · Fontsource (Manrope, Inter, Noto Sans Georgian)

## Commands

| Command | What it does |
| --- | --- |
| `npm install --legacy-peer-deps` | Installs dependencies |
| `npm run dev` | Dev server on http://localhost:3000 |
| `npm run check-all` | ESLint and type check |
| `npm run build:github` | Production build for GitHub Pages in `dist/` |
| `npm run deploy` | Builds and publishes `dist/` to the `gh-pages` branch |
| `node build/images.ts` | Downloads the stock photos at every size and renders the Open Graph image |

## Structure

```
build/           deploy, SEO pre-rendering, image pipeline
public/          favicon, images
src/
├── core/        shared components, i18n (ka, en), SEO, motion tokens, theme, helpers
├── data/        clinic.ts (business facts), services.ts, images.ts
├── hooks/       GSAP, scroll reveal, pointer effects, page transition, SEO, locale, theme
├── layouts/     PublicLayout
├── modules/     home, services, header, footer, notFound
└── router/      collects every modules/**/routes.ts
```

- **Business facts** (address, hours, phone, links) live only in `src/data/clinic.ts`.
- **Text** lives in `src/core/i18n/ka.ts` and `en.ts`. TypeScript fails if a translation is missing.
- **Design tokens** (colours, type scale, neon strength) are in `src/assets/styles/theme.css`, with dark values under `[data-theme='dark']`.
- **Going live for real:** set `isDemo` to `false` in `clinic.ts`. That removes the demo notice and lets the form open WhatsApp.

## Contact

Gldani’s Smile · 23 Ilia Vekua St, Gldani, Tbilisi 0167 · every day 10:00–20:00 · +995 598 32 04 51 · [Facebook](https://www.facebook.com/qristismile/)

Website made by Gela Lomidze.
