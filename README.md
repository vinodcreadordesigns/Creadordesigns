# Creador Designs — Animated Studio Website

A fully animated, multi-page website built with **React + Vite + Tailwind CSS +
Framer Motion + Lenis** (smooth scroll).

---

## Getting Started

```bash
npm install       # install dependencies
npm run dev       # start dev server -> http://localhost:5173
npm run build     # production build
npm run preview   # preview the build
```

Requires Node 18+ (tested on Node 20/22).

---

## Project Structure

```
src/
  data/content.js      <-- ALL text, images, videos, plans, projects (EDIT HERE)
  hooks/useLenis.js     <-- smooth scroll
  components/
    Preloader.jsx       <-- 1-100% loading screen
    RouteLoader.jsx     <-- preloader on page change
    Navbar.jsx          <-- menu (collapses to hamburger on scroll)
    AiAssistant.jsx     <-- floating AI chat (connect real AI here)
    ContactPopup.jsx    <-- first-visit contact modal
    CookiesPopup.jsx    <-- cookie consent bar
    UI.jsx              <-- RevealText, Counter, ArrowLink, SectionLabel
    motion.js           <-- shared animation variants
  sections/             <-- home sections (Hero, About, Marquee, ...)
  pages/                <-- Home, About, Projects, Pricing, Contact
  App.jsx               <-- routing + preloader + popups
  main.jsx
```

---

## How to Edit Content

Almost everything lives in `src/data/content.js`. Change text, image URLs,
videos, team members, pricing plans and projects there — no need to touch the
components.

### Use your own images / videos
1. Put files in the `public/` folder, e.g. `public/hero.mp4`, `public/images/villa.jpg`.
2. In `content.js` reference them as `/hero.mp4` or `/images/villa.jpg`.

Placeholder images use Unsplash; placeholder videos use free Coverr stock.
Swap them for your real assets.

---

## Connecting the Real AI (Option B)

The AI chat UI is fully built. To make it a REAL assistant:

1. Open `src/components/AiAssistant.jsx`.
2. Find the `getAiReply()` function (marked with a big comment block).
3. Replace its body with a call to your backend / serverless function.

NEVER put an API key in frontend code. Create a small backend endpoint that
holds your key and calls Anthropic/OpenAI, then call that endpoint from
`getAiReply()`. The `SYSTEM_PROMPT` in that file already contains all the
company info the AI needs. Until connected, a local fallback answers basic
questions so the demo still works.

---

## Features

- Preloader with 1-100% counter on load + on every page change
- Cinematic video hero with parallax title
- Animated counters (10+, 120+, 95%)
- Sticky-scroll section with alternating image sides
- Dual marquee (rows scroll left & right, infinite loop)
- Staggered project grid with hover zoom
- Dark services section with sticky heading
- Process cards with animated line-drawing floor plans
- Pricing (3 plans on home, full page via redirect)
- Testimonial slider, FAQ accordion, parallax CTA
- Footer with giant brand text
- Floating AI assistant, contact popup (first visit), cookie consent bar
- Lenis smooth scroll throughout
- Pages: Home / About / Projects / Pricing / Contact

---

## Fonts & Colors

- Font: Archivo (Google Fonts, loaded in `src/index.css`).
- Colors: defined in `tailwind.config.js` (cream, ink, accent, ...).

Made for Creador Designs.
