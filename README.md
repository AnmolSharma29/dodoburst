# dodoburst — Real Estate Website

A clean, minimal real estate site for **dodoburst**, a boutique studio operating in
**Sector 110, Gurugram**. Built with **React + Vite + Tailwind CSS + React Router**,
split into reusable components. Two pages: **Home** (`/`) and **Properties** (`/properties`).

Theme: blue & white. Type pairing: **Fraunces** (display) + **Manrope** (body).

## Quick start

```bash
npm install
npm run dev      # start dev server (http://localhost:5173)
npm run build    # production build into /dist
npm run preview  # preview the production build
```

Requires Node 20.19+ (or 22.12+) — needed by Vite 8 and React Router 7.

## Project structure

```
dodoburst/
├── index.html
├── public/
│   └── favicon.svg            # the dodoburst mark
├── src/
│   ├── main.jsx               # entry + BrowserRouter
│   ├── App.jsx                # layout + routes
│   ├── index.css              # Tailwind + brand utilities
│   ├── data/
│   │   ├── site.js            # ALL contact / brand details (edit here)
│   │   └── properties.js      # the 4 listings (edit here)
│   ├── components/
│   │   ├── Logo.jsx           # SVG mark + wordmark
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── Button.jsx         # PrimaryButton / GhostButton
│   │   ├── Eyebrow.jsx
│   │   ├── Reveal.jsx         # scroll-reveal animation
│   │   ├── Media.jsx          # image w/ graceful fallback
│   │   ├── PropertyCard.jsx
│   │   ├── ContactBand.jsx
│   │   ├── ScrollToTop.jsx
│   │   └── sections/          # Hero, Stats, FeaturedProperties, Features, Locality, Testimonials
│   └── pages/
│       ├── HomePage.jsx
│       └── PropertiesPage.jsx
```

## Editing content

- **Contact details / brand:** `src/data/site.js` (phone, email, Instagram, address).
- **Listings:** `src/data/properties.js`. Data uses real Sector 110 projects
  (Indiabulls Enigma, Diplomats Golf Link, Mahindra Aura) with realistic figures, and each
  card links to its real 99acres page.

## About the property images

The listings reference real Sector 110 societies sourced from 99acres, but the **photos**
use reliable, hotlink-friendly images so the site renders anywhere.

99acres detects bots and **hotlink-protects its image CDN** — embedding a 99acres image URL
directly will return `403` from another domain and break. To use your own / 99acres photos:

1. Download each image and place it in `public/properties/your-file.jpg`.
2. In `src/data/properties.js`, set `image: "/properties/your-file.jpg"`.

Always use images you own or are licensed to use in production.

## Routing note (deployment)

This is a single-page app using React Router. On static hosts (Netlify, Vercel, etc.),
add a rewrite so all paths serve `index.html`:

- **Vercel:** add `vercel.json` → `{ "rewrites": [{ "source": "/(.*)", "destination": "/" }] }`
- **Netlify:** add `public/_redirects` → `/*  /index.html  200`
