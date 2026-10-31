import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const LIME = "#a3e635";
const LIME_DARK = "#65a30d";
const EASE = [0.22, 1, 0.36, 1];
const SHOW_CASES = true; // case studies verified hone tak false kar do (placeholders [ ] hide ho jayenge)

const TITLE = "Packaging Design Agency in India for Multi-Product Brands | Creador Designs";
const DESC =
  "Packaging design for FMCG, agri, pet food, construction chemical and industrial brands with 50–300+ SKUs. One system, consistent shelves. Pune-based, pan-India.";

const WHO = [
  "FMCG & Food",
  "Pet Nutrition",
  "Fertilizer",
  "Pesticide & Seed",
  "Construction Chemicals",
  "Electronics",
  "Pharma",
  "Industrial Manufacturers",
  "Distribution Businesses",
];

/* WHO section: big scroll-reveal text (grey -> black as you scroll) */
const WHO_TEXT =
  "We design packaging systems for FMCG, pet food, agri, construction chemicals, pharma and industrial brands, keeping every SKU consistent on the shelf.";

const FORMATS = [
  "Pouches and sachets",
  "Bottles and cans",
  "Cartons and folding boxes",
  "Sacks and bags",
  "Tubs and jars",
  "Labels and shrink sleeves",
  "Corrugated and shipper boxes",
  "Display units",
];

const PRODUCTION = [
  { t: "Production-ready artwork", k: "art", d: "Final artwork with bleeds, safe zones and panel layouts, ready to send to your printer." },
  { t: "Dielines", k: "dieline", d: "Structural templates for every pack format, with cut, crease and glue areas marked." },
  { t: "Colour specifications", k: "colour", d: "Pantone and CMYK references for each brand and variant, so shades match across batches." },
  { t: "Master files", k: "master", d: "Organised, editable source files so new SKUs and reprints never start from zero." },
];

const PROCESS = [
  { t: "Portfolio and shelf audit", d: "Your range, competitors and where you are being missed." },
  { t: "Packaging architecture", d: "Brand, range, variant and size hierarchy." },
  { t: "Concept routes", d: "Three directions tested on mock shelves." },
  { t: "System rollout", d: "Every SKU designed within the approved grid." },
  { t: "Production handoff", d: "Print-ready files and vendor coordination." },
];

/* TODO: replace placeholders with verified details (confirm client permission) */
const CASES = [
  {
    client: "Orange Pet Nutrition",
    industry: "Pet food (own brands and distributed brands)",
    services: "[Services delivered]",
    scope: "[Number of SKUs and formats]",
    challenge: "[Challenge]",
    did: "[What we did]",
    result: "[Verified result only]",
    link: "/projects",
  },
  {
    client: "Nutrify Agri",
    industry: "Agriculture inputs (fertilizers, pesticides, seeds)",
    services: "[Services delivered]",
    scope: "[50+ products, confirm]",
    challenge: "[Challenge]",
    did: "[What we did]",
    result: "[Verified result only]",
    link: "/projects",
  },
];

const FAQS = [
  {
    q: "Do you handle bulk packaging projects with hundreds of SKUs?",
    a: "Yes. That is our core strength. We design a system so large ranges stay consistent and fast to extend.",
  },
  {
    q: "Can you design for regulatory requirements?",
    a: "We lay out the mandatory panels (declarations, batch details, statutory information). Your compliance team supplies and approves the final content.",
  },
  {
    q: "Do you also design multilingual packaging?",
    a: "Yes, including English with Marathi, Hindi and other regional languages. Share the language list at the brief stage.",
  },
  { q: "Do you work with companies outside Pune?", a: "Yes, across India." },
  {
    q: "How much does packaging design cost?",
    a: "It depends on the number of SKUs, the formats and how much strategy is needed. The first pack takes the most effort because it sets the system; later SKUs inside that system are faster. Printing and production are separate costs. We quote after a portfolio audit.",
  },
  {
    q: "How long does packaging design take?",
    a: "A single pack and a range of 100+ SKUs are very different projects. We approve the system first, then roll it out across the range in batches.",
  },
  {
    q: "Do you provide mockups before printing?",
    a: "Yes. We present designs on realistic mockups and mock shelves so you can judge them before approving print.",
  },
];

const RELATED = [
  { label: "Branding & Logo Design", to: "/services/logo-branding" },
  { label: "Marketing Collateral", to: "/services/marketing-materials" },
];

/* Hero product slider: apni transparent PNG images yahan lagao (public/packs/ me rakho) */
const PRODUCTS = [
  { name: "Potassium Nitrate 13:00:45", img: "/packs/p1.png", c1: "#d9c6dc", c2: "#b9a0c0" },
  { name: "Product 2", img: "/packs/p2.png", c1: "#efe6c8", c2: "#d6c79a" },
  { name: "Product 3", img: "/packs/p3.png", c1: "#c9e6d3", c2: "#9fcfb0" },
  { name: "Product 4", img: "/packs/p4.png", c1: "#c9dcf2", c2: "#9dbbe0" },
];

/* "How do you design packaging for 50+ products?" section ki transparent PNG (public/images/ me rakho) */
const SYS_IMG = "/images/system.png";

const STYLES = `
  .pk { font-family: 'Inter', 'Helvetica Neue', Arial, sans-serif; color: #0a0a0a; overflow-x: clip; }
  .pk *, .pk *::before, .pk *::after { box-sizing: border-box; }
  .pk img { max-width: 100%; }
  .pk h1, .pk h2, .pk h3 { margin: 0; overflow-wrap: anywhere; }
  .pk-display { font-weight: 700; letter-spacing: -0.025em; line-height: 1.05; }
  .pk-accent { font-family: 'Playfair Display', 'Times New Roman', serif; font-style: italic; font-weight: 400; letter-spacing: 0; color: ${LIME_DARK}; }
  .pk-dark .pk-accent, .pk-cta .pk-accent { color: ${LIME}; }

  .pk-wrap { max-width: 1400px; margin: 0 auto; padding: 0 clamp(24px, 4vw, 48px); }
  .pk-sec { padding: clamp(64px, 8vw, 120px) 0; }
  .pk-h2 { font-size: clamp(2rem, 4.4vw, 3.8rem); margin-bottom: 20px !important; }
  .pk-p { font-size: clamp(16px, 1.2vw, 18px); line-height: 1.7; color: #525252; max-width: 640px; margin: 0 0 16px; }
  .pk-p:last-child { margin-bottom: 0; }

  .pk-btn {
    display: inline-flex; align-items: center; gap: 12px; text-decoration: none; border: 0; cursor: pointer;
    background: linear-gradient(90deg, ${LIME} 0%, ${LIME_DARK} 100%); color: #000; font: 600 15px 'Inter', sans-serif;
    padding: 8px 8px 8px 26px; border-radius: 999px; transition: transform .3s ease;
  }
  .pk-btn:hover { transform: scale(1.03); }
  .pk-btn-ic { height: 42px; width: 42px; border-radius: 50%; background: #fff; display: grid; place-items: center; font-size: 17px; transition: transform .35s ease; }
  .pk-btn:hover .pk-btn-ic { transform: translateX(2px) rotate(45deg); }
  .pk a:focus-visible, .pk button:focus-visible { outline: 2px solid ${LIME_DARK}; outline-offset: 3px; }

  /* ───────── HERO ───────── */
  .pk-hero { position: relative; overflow: hidden; background: #fff; padding: clamp(130px, 14vw, 190px) 0 clamp(56px, 7vw, 100px); }
  .pk-hero::before {
    content: ''; position: absolute; inset: 0 0 auto 0; height: 520px; pointer-events: none;
    background-image: radial-gradient(circle, rgba(28,31,35,0.16) 1.2px, transparent 1.6px); background-size: 34px 34px;
    -webkit-mask-image: radial-gradient(ellipse 60% 100% at 50% 0%, #000 0%, transparent 75%);
    mask-image: radial-gradient(ellipse 60% 100% at 50% 0%, #000 0%, transparent 75%);
  }
  .pk-hero .pk-wrap { position: relative; z-index: 1; }
  .pk-hero-grid { display: grid; grid-template-columns: 1.05fr 0.95fr; gap: clamp(32px, 5vw, 80px); align-items: center; }
  .pk-hero-grid > * { min-width: 0; }
  .pk-crumb { font-size: 13px; letter-spacing: 0.08em; color: #737373; margin-bottom: 26px; }
  .pk-crumb a { color: inherit; text-decoration: none; }
  .pk-crumb a:hover { color: ${LIME_DARK}; }
  .pk-hero h1 { font-size: clamp(2.4rem, 4.8vw, 4.6rem); }
  .pk-hero-p { max-width: 600px; font-size: clamp(16px, 1.3vw, 19px); line-height: 1.7; color: #525252; margin: 26px 0 38px; }
  .pk-hero-cta { display: flex; flex-wrap: wrap; gap: 14px; align-items: center; }

  /* Product slider (CSS transitions: smooth + fast) */
  .pk-stage-wrap { width: 100%; max-width: 480px; margin-left: auto; }
  .pk-stage { position: relative; width: 100%; aspect-ratio: 1 / 1.02; touch-action: pan-y; user-select: none; -webkit-user-select: none; cursor: grab; }
  .pk-slide {
    position: absolute; inset: 0; display: grid; place-items: center;
    transition: transform .75s cubic-bezier(.22,1,.36,1), opacity .75s ease, filter .75s ease;
    will-change: transform, opacity; backface-visibility: hidden;
  }
  .pk-slide[data-pos="0"]    { transform: translate3d(0,0,0) scale(1);       opacity: 1;  filter: blur(0);   z-index: 3; }
  .pk-slide[data-pos="next"] { transform: translate3d(58%,0,0) scale(.68);   opacity: .7; filter: blur(5px); z-index: 2; }
  .pk-slide[data-pos="prev"] { transform: translate3d(-48%,0,0) scale(1.06); opacity: 0;  filter: blur(3px); z-index: 4; pointer-events: none; }
  .pk-slide[data-pos="hide"] { transform: translate3d(90%,0,0) scale(.5);    opacity: 0;  filter: blur(8px); z-index: 1; pointer-events: none; }
  .pk-slide-circle {
    position: absolute; top: 3%; right: 8%; width: 62%; aspect-ratio: 1; border-radius: 50%;
    background: linear-gradient(160deg, var(--c1), var(--c2)); opacity: .85;
  }
  .pk-slide-circle.sm { top: auto; right: auto; left: 6%; bottom: 3%; width: 26%; opacity: .75; }
  .pk-slide img {
    position: absolute; inset: 0; margin: auto; max-width: 78%; max-height: 88%; width: auto; height: auto;
    object-fit: contain; pointer-events: none; -webkit-user-drag: none;
    filter: drop-shadow(0 26px 26px rgba(0,0,0,.18));
  }
  .pk-stage-nav { display: flex; align-items: center; justify-content: center; margin-top: 18px; }
  .pk-stage-dots { display: flex; gap: 10px; }
  .pk-stage-dots button { height: 8px; width: 8px; padding: 0; border: 0; border-radius: 999px; background: rgba(10,10,10,.2); cursor: pointer; transition: all .4s ease; }
  .pk-stage-dots button.on { width: 26px; background: ${LIME_DARK}; }
  @media (max-width: 600px) {
    .pk-stage { aspect-ratio: 1 / 1.1; }
    .pk-slide[data-pos="next"] { transform: translate3d(48%,0,0) scale(.66); }
    .pk-slide img { max-width: 84%; }
  }
  @media (prefers-reduced-motion: reduce) { .pk-slide { transition: none; } }

  /* ───────── WHO (scroll reveal) ───────── */
  .pk-who { background: #f0f0f0; padding: clamp(56px, 7vw, 100px) 0 0; }
  .pk-who-grid { display: grid; grid-template-columns: 0.3fr 1fr; gap: clamp(24px, 4vw, 64px); align-items: start; padding-bottom: clamp(56px, 7vw, 110px); }
  .pk-who-label { font-size: 15px; line-height: 1.2; letter-spacing: -0.01em; color: #111; max-width: 230px; margin: 0; }
  .pk-rv { margin: 0; font-weight: 500; letter-spacing: -0.045em; line-height: 1.05; font-size: clamp(1.6rem, 3.4vw, 3rem); }
  .pk-rv-w { display: inline-block; white-space: pre; }

  /* ───────── WHO (band) ───────── */
  .pk-band { position: relative; overflow: hidden; background: #0b0b0b; margin-top: clamp(36px, 5vw, 56px); padding: clamp(44px, 6vw, 88px) 0 clamp(72px, 10vw, 150px); }
  .pk-track { display: flex; width: max-content; animation: pkMarq 70s linear infinite; will-change: transform; }
  .pk-track.rev { animation-direction: reverse; animation-duration: 55s; }
  .pk-group { display: flex; flex-shrink: 0; align-items: center; }
  .pk-big-item { display: inline-flex; align-items: center; white-space: nowrap; color: #fff; font-weight: 700; text-transform: uppercase; letter-spacing: -0.02em; line-height: 1.15; font-size: clamp(2.2rem, 6.4vw, 5.6rem); }
  .pk-big-item.outline { color: transparent; -webkit-text-stroke: clamp(1px, 0.12vw, 1.6px) #fff; }
  .pk-big-item .pk-star { margin: 0 clamp(18px, 2.6vw, 44px); }
  .pk-star { color: ${LIME}; font-weight: 700; font-size: 0.5em; line-height: 1; -webkit-text-stroke: 0; }
  .pk-tilt { position: relative; z-index: 2; width: 112%; margin: clamp(-34px, -2.2vw, -14px) 0 0 -6%; transform: rotate(4deg); transform-origin: center; background: #fff; overflow: hidden; padding: clamp(12px, 1.4vw, 20px) 0; }
  .pk-tilt .pk-track { animation-duration: 50s; }
  .pk-sm-item { display: inline-flex; align-items: center; white-space: nowrap; color: #1c1c1c; font-weight: 700; text-transform: uppercase; letter-spacing: -0.01em; font-size: clamp(14px, 1.7vw, 24px); }
  .pk-sm-item .pk-star { margin: 0 clamp(16px, 2vw, 34px); font-size: 1.25em; }
  @keyframes pkMarq { to { transform: translateX(-50%); } }

  /* ───────── SYSTEM (dark) ───────── */
  .pk-dark { background: #0b0b0b; color: #F4EFE6; }
  .pk-dark .pk-p { color: rgba(244,239,230,.65); }
  .pk-tight { padding: clamp(36px, 4.5vw, 64px) 0 clamp(48px, 6vw, 80px); }
  .pk-split { display: grid; grid-template-columns: 0.9fr 1.1fr; gap: clamp(32px, 6vw, 96px); align-items: start; }
  .pk-sticky { position: sticky; top: 120px; }

  /* ───────── 50+ SYSTEM: text + PNG ───────── */
  /* heading left + text (same as before) + image on the far right */
  .pk-sys { display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1fr) minmax(0, 0.8fr); gap: clamp(24px, 4vw, 64px); align-items: center; }
  .pk-sys-img { position: relative; display: block; width: 100%; max-width: 480px; margin-left: auto; }
  .pk-sys-img img {
    display: block; width: 100%; height: auto; user-select: none; pointer-events: none;
    filter: drop-shadow(0 24px 40px rgba(163,230,53,.18));
    animation: pkFloat 6s ease-in-out infinite; will-change: transform;
  }
  @keyframes pkFloat { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-14px); } }
  @media (min-width: 1101px) { .pk-sys-img { margin-top: -40px; margin-bottom: -40px; } }
  @media (max-width: 1100px) {
    .pk-sys { grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr); align-items: start; }
    .pk-sys-img { grid-column: 1 / -1; max-width: 420px; margin: 8px auto 0; }
  }
  @media (max-width: 900px) {
    .pk-sys { grid-template-columns: 1fr; }
  }
  @media (prefers-reduced-motion: reduce) { .pk-sys-img img { animation: none; } }

  /* ───────── DIELINE ART ───────── */
  .pk-art { display: block; width: 100%; max-width: 460px; margin: clamp(28px, 4vw, 48px) 0 0; }
  .pk-art svg { display: block; width: 100%; height: auto; overflow: visible; }
  .pk-art-dark { color: #0a0a0a; }
  .pk-art-light { color: #ffffff; }
  .pk-art figcaption { margin-top: 12px; font-size: 13px; opacity: .55; }
  .pk-art.sm { max-width: 340px; }
  .pk-sticky .pk-art { margin-top: clamp(20px, 3vw, 36px); max-width: 400px; }

  /* ───────── FORMATS ───────── */
  .pk-fgrid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin: 40px 0 0; padding: 0; list-style: none; }
  .pk-fcard {
    --mx: 50%; --my: 50%; position: relative; overflow: hidden; isolation: isolate; min-height: 84px;
    background: #fff; border: 1px solid rgba(0,0,0,.1); border-radius: 18px; padding: 20px 22px;
    display: flex; align-items: center;
    transition: transform .35s cubic-bezier(.22,1,.36,1), background .3s ease, color .3s ease, border-color .3s ease;
  }
  .pk-fcard::before {
    content: ''; position: absolute; inset: 0; z-index: -1; opacity: 0; transition: opacity .35s ease;
    background: radial-gradient(240px circle at var(--mx) var(--my), rgba(163,230,53,.3), transparent 60%);
  }
  .pk-fcard:hover { transform: translateY(-4px); background: #0b0b0b; color: #fff; border-color: #0b0b0b; }
  .pk-fcard:hover::before { opacity: 1; }
  .pk-fcard h3 { font-size: 16px; font-weight: 600; letter-spacing: -0.01em; line-height: 1.3; }

  /* ───────── PRODUCTION OUTPUTS (4 columns) ───────── */
  .pk-out { display: grid; grid-template-columns: repeat(4, 1fr); margin-top: clamp(40px, 5vw, 64px); border-right: 1px solid rgba(255,255,255,.14); }
  .pk-out-col { display: flex; flex-direction: column; border-left: 1px solid rgba(255,255,255,.14); padding: clamp(24px, 3vw, 40px) clamp(20px, 2.4vw, 40px); }
  .pk-out-n { font-size: 14px; letter-spacing: .08em; color: ${LIME}; }
  .pk-out-col h3 { font-size: clamp(19px, 1.8vw, 24px); font-weight: 500; letter-spacing: -0.01em; line-height: 1.25; color: #fff; margin-top: 18px; }
  .pk-out-ic { align-self: center; display: grid; place-items: center; height: 94px; width: 94px; border-radius: 16px; margin: clamp(36px, 5vw, 72px) 0; background: rgba(255,255,255,.07); border: 1px solid transparent; transition: border-color .3s ease, background .3s ease; }
  .pk-out-ic svg { height: 44px; width: 44px; }
  .pk-out-col p { margin: auto 0 0; font-size: 16px; line-height: 1.6; color: rgba(244,239,230,.75); }
  @media (hover: hover) { .pk-out-col:hover .pk-out-ic { border-color: ${LIME}; background: rgba(163,230,53,.08); } }

  /* ───────── PROCESS (timeline) ───────── */
  .pk-tl { position: relative; list-style: none; margin: 0; padding: 0 0 0 68px; }
  .pk-tl-line { position: absolute; left: 21px; top: 6px; bottom: 6px; width: 2px; background: rgba(10,10,10,.1); }
  .pk-tl-fill { position: absolute; left: 0; top: 0; width: 100%; height: 100%; background: linear-gradient(${LIME}, ${LIME_DARK}); transform-origin: top; }
  .pk-tl-item { position: relative; padding: 0 0 clamp(32px, 4vw, 52px); }
  .pk-tl-item:last-child { padding-bottom: 0; }
  .pk-tl-n {
    position: absolute; left: -68px; top: 0; height: 44px; width: 44px; border-radius: 50%; display: grid; place-items: center;
    background: #fff; border: 2px solid ${LIME_DARK}; font: italic 400 20px 'Playfair Display', serif; color: #3f6212;
  }
  .pk-tl-item h3 { font-size: clamp(20px, 2.2vw, 26px); font-weight: 700; letter-spacing: -0.01em; margin-bottom: 6px !important; padding-top: 6px; }
  .pk-tl-item p { margin: 0; color: #525252; line-height: 1.6; max-width: 520px; }

  /* ───────── CASES ───────── */
  .pk-cases { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: 40px; }
  .pk-case { background: #0b0b0b; color: #F4EFE6; border-radius: 28px; padding: clamp(26px, 3vw, 40px); display: flex; flex-direction: column; gap: 16px; border: 1px solid rgba(163,230,53,.25); }
  .pk-case h3 { font-size: 28px; font-weight: 700; letter-spacing: -0.02em; }
  .pk-case dl { margin: 0; display: grid; gap: 12px; font-size: 14.5px; line-height: 1.55; }
  .pk-case dt { color: ${LIME}; font-size: 11px; letter-spacing: .14em; text-transform: uppercase; font-weight: 600; }
  .pk-case dd { margin: 2px 0 0; color: rgba(244,239,230,.75); }
  .pk-link { color: ${LIME}; text-decoration: none; font-weight: 600; margin-top: auto; }
  .pk-link:hover { text-decoration: underline; }

  /* ───────── FAQ ───────── */
  .pk-faq { border-top: 1px solid rgba(10,10,10,.12); }
  .pk-faq-item { border-bottom: 1px solid rgba(10,10,10,.12); }
  .pk-faq-q { width: 100%; display: flex; justify-content: space-between; align-items: center; gap: 16px; text-align: left; background: none; border: none; cursor: pointer; padding: 24px 0; font: 600 17px 'Inter', sans-serif; color: #0a0a0a; }
  .pk-faq-ic { height: 36px; width: 36px; flex-shrink: 0; border-radius: 50%; border: 1px solid rgba(10,10,10,.2); display: grid; place-items: center; font-size: 20px; transition: transform .3s ease, background .2s ease; }
  .pk-faq-q[aria-expanded="true"] .pk-faq-ic { transform: rotate(45deg); background: ${LIME}; border-color: ${LIME}; }
  .pk-faq-a { overflow: hidden; }
  .pk-faq-a p { margin: 0 0 24px; font-size: 16px; line-height: 1.7; color: #525252; max-width: 720px; }

  /* ───────── CTA ───────── */
  .pk-cta { position: relative; overflow: hidden; background: #0b0b0b; color: #fff; border-radius: 32px; padding: clamp(40px, 7vw, 96px) clamp(24px, 5vw, 64px); text-align: center; }
  .pk-cta::before { content: ''; position: absolute; left: -64px; top: -96px; height: 280px; width: 280px; border-radius: 50%; background: ${LIME_DARK}; opacity: .3; filter: blur(64px); pointer-events: none; }
  .pk-cta > * { position: relative; }
  .pk-rel { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-top: 28px; align-items: center; }
  .pk-rel a { color: #F4EFE6; text-decoration: none; padding: 10px 18px; border-radius: 999px; border: 1px solid rgba(255,255,255,.2); font-size: 14px; transition: all .2s ease; }
  .pk-rel a:hover { background: ${LIME}; color: #0a0a0a; border-color: ${LIME}; }

  @media (prefers-reduced-motion: reduce) {
    .pk-track { animation: none; }
  }

  /* ───────── RESPONSIVE ───────── */
  @media (max-width: 1100px) {
    .pk-fgrid { grid-template-columns: repeat(2, 1fr); }
    .pk-out { grid-template-columns: repeat(2, 1fr); }
    .pk-out-col:nth-child(n+3) { border-top: 1px solid rgba(255,255,255,.14); }
  }
  @media (max-width: 900px) {
    .pk-hero { padding-top: 118px; }
    .pk-hero-grid, .pk-split, .pk-cases { grid-template-columns: 1fr; }
    .pk-who-grid { grid-template-columns: 1fr; gap: 20px; }
    .pk-sticky { position: static; }
    .pk-stage-wrap { max-width: 400px; margin: 0 auto; }
  }
  @media (max-width: 640px) {
    .pk-out { grid-template-columns: 1fr; }
    .pk-out-col:nth-child(n+2) { border-top: 1px solid rgba(255,255,255,.14); }
    .pk-out-ic { margin: 32px 0; }
  }
  @media (max-width: 600px) {
    .pk-sec { padding: 56px 0; }
    .pk-fgrid { gap: 14px; margin-top: 32px; }
    .pk-fcard { min-height: 72px; padding: 14px 16px; border-radius: 14px; }
    .pk-fcard h3 { font-size: 14.5px; }
    .pk-tl { padding-left: 56px; }
    .pk-tl-n { left: -56px; height: 40px; width: 40px; font-size: 18px; }
    .pk-tl-line { left: 19px; }
    .pk-hero-cta { width: 100%; }
    .pk-tilt { transform: rotate(3deg); width: 120%; margin-left: -10%; }
    .pk-case { border-radius: 22px; }
    .pk-case h3 { font-size: 24px; }
    .pk-faq-q { font-size: 16px; padding: 20px 0; }
    .pk-faq-ic { height: 32px; width: 32px; }
    .pk-cta { border-radius: 24px; }
    .pk-rel a { padding: 9px 14px; font-size: 13px; }
  }
  @media (max-width: 400px) {
    .pk-btn { padding-left: 20px; font-size: 14px; }
    .pk-btn-ic { height: 38px; width: 38px; }
  }
  @media (hover: none) {
    .pk-fcard:hover { transform: none; }
    .pk-btn:hover { transform: none; }
  }
`;

function Reveal({ children, delay = 0, as = "div", ...rest }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

function CtaButton({ children = "Request a Portfolio Audit" }) {
  return (
    <Link to="/contact" className="pk-btn">
      {children}
      <span className="pk-btn-ic" aria-hidden="true">↗</span>
    </Link>
  );
}

/* ───────── DIELINE ART ─────────
   tone="dark"  -> black lines (white sections)
   tone="light" -> white lines (black sections)
   Lines use currentColor, so ek drawing dono backgrounds pe chalti hai. */
const drawV = {
  hide: { pathLength: 0, opacity: 0 },
  show: { pathLength: 1, opacity: 1, transition: { duration: 1.6, ease: EASE } },
};
const fadeV = { hide: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.8, delay: 1.1 } } };

const Cut = ({ d }) => <motion.path variants={drawV} d={d} />;
const Fold = ({ d }) => <motion.path variants={fadeV} d={d} strokeDasharray="5 5" strokeWidth="1" />;
const ArtLabel = ({ x, y, children, rotate }) => (
  <motion.text
    variants={fadeV}
    x={x}
    y={y}
    textAnchor="middle"
    fill="currentColor"
    stroke="none"
    fontSize="9"
    letterSpacing="1.6"
    opacity="0.6"
    transform={rotate ? `rotate(${rotate} ${x} ${y})` : undefined}
  >
    {children}
  </motion.text>
);

const ART = {
  /* Flat dieline: window carton with hanger tab */
  carton: {
    viewBox: "0 0 470 285",
    label: "Packaging dieline of a window carton with hanger tab",
    render: () => (
      <>
        <Cut d="M60 80 H150 V30 Q150 10 170 10 H210 Q230 10 230 30 V80 H340 L345 62 H435 L440 80 H460 V220 H440 L435 262 Q435 272 425 272 H345 Q335 272 335 262 L340 220 H320 L314 248 H266 L260 220 H245 L250 262 Q250 272 240 272 H140 Q130 272 130 262 L135 220 H120 L114 248 H66 L60 220 L30 212 L10 200 V100 L30 88 Z" />
        <Cut d="M175 30 Q175 22 183 22 H197 Q205 22 205 30 Q205 38 197 38 H183 Q175 38 175 30 Z" />
        <Cut d="M145 115 Q145 105 155 105 H225 Q235 105 235 115 V180 Q235 195 220 195 H160 Q145 195 145 180 Z" />
        <Fold d="M120 80 V220 M260 80 V220 M320 80 V220 M60 80 V220" />
        <Fold d="M120 80 H460 M120 220 H460" />
        <ArtLabel x="35" y="154" rotate="-90">GLUE</ArtLabel>
        <ArtLabel x="90" y="154" rotate="-90">SIDE</ArtLabel>
        <ArtLabel x="190" y="212">FRONT</ArtLabel>
        <ArtLabel x="290" y="154" rotate="-90">SIDE</ArtLabel>
        <ArtLabel x="390" y="154">BACK PANEL</ArtLabel>
      </>
    ),
  },
  /* 3D line-art box with window */
  box: {
    viewBox: "0 0 380 270",
    label: "Line drawing of a window packaging box",
    render: () => (
      <>
        <Cut d="M30 95 L190 45 L345 90 L185 145 Z" />
        <Cut d="M185 145 L345 90 V185 L185 245 Z" />
        <Cut d="M30 95 L185 145 V245 L30 190 Z" />
        <Cut d="M88 94 L190 63 L288 90 L185 123 Z" />
        <Cut d="M130 96 L170 84 M150 104 L215 84" />
        <Fold d="M185 145 V245" />
        <Fold d="M60 262 Q190 290 330 250" />
      </>
    ),
  },
  /* Open-lid window box with dust flaps */
  openbox: {
    viewBox: "0 0 400 280",
    label: "Line drawing of a packaging box with its window lid open",
    render: () => (
      <>
        <Cut d="M50 140 H270 V230 H50 Z" />
        <Cut d="M270 140 L360 95 V185 L270 230" />
        <Cut d="M50 140 L140 95 H360 L270 140" />
        <Cut d="M140 95 L160 15 H350 L360 95" />
        <Cut d="M182 36 H328 L334 76 H176 Z" />
        <Cut d="M200 50 L230 44 M215 64 L270 46" />
        <Cut d="M140 95 L108 72 L122 38 L152 60" />
        <Cut d="M360 95 L386 70 L374 36 L350 60" />
        <Cut d="M122 140 Q160 170 198 140" />
        <Fold d="M140 95 H360" />
        <Fold d="M40 252 Q200 280 385 238" />
      </>
    ),
  },
  /* Stand-up pouch with zip and window */
  pouch: {
    viewBox: "0 0 220 300",
    label: "Line drawing of a stand-up pouch with zip and window",
    render: () => (
      <>
        <Cut d="M30 20 H190 V280 H30 Z" />
        <Cut d="M30 70 L40 66 V74 Z M190 70 L180 66 V74 Z" />
        <Cut d="M92 32 Q92 26 98 26 H122 Q128 26 128 32 Q128 38 122 38 H98 Q92 38 92 32 Z" />
        <Cut d="M75 120 H145 Q155 120 155 130 V200 Q155 210 145 210 H75 Q65 210 65 200 V130 Q65 120 75 120 Z" />
        <Fold d="M30 48 H190 M30 70 H190 M30 252 H190" />
        <Fold d="M30 252 Q110 288 190 252" />
        <Cut d={[...Array(15)].map((_, i) => `M${40 + i * 10} 52 V66`).join(" ")} />
        <ArtLabel x="110" y="236">NET WT. 1 KG</ArtLabel>
      </>
    ),
  },
};

function DielineArt({ variant = "carton", tone = "dark", caption, className = "" }) {
  const reduce = useReducedMotion();
  const art = ART[variant] || ART.carton;
  return (
    <figure className={`pk-art pk-art-${tone} ${className}`}>
      <motion.svg
        viewBox={art.viewBox}
        role="img"
        aria-label={art.label}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
        initial={reduce ? "show" : "hide"}
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
      >
        {art.render()}
      </motion.svg>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/* Line icons for the production outputs (gradient stroke) */
function OutIcon({ k }) {
  const g = `pk-g-${k}`;
  const shapes = {
    art: (
      <>
        <rect x="6" y="8" width="36" height="30" rx="4" />
        <circle cx="18" cy="20" r="3.5" />
        <path d="M6 32 L17 24 L25 30 L32 24 L42 31" />
      </>
    ),
    dieline: (
      <>
        <path d="M18 6 H30 V18 H42 V30 H30 V42 H18 V30 H6 V18 H18 Z" />
        <path d="M18 18 H30 V30 H18 Z" strokeDasharray="3 3" />
      </>
    ),
    colour: (
      <>
        <circle cx="24" cy="24" r="17" />
        <path d="M24 7 A17 17 0 0 1 24 41 Z" />
        <circle cx="24" cy="24" r="5" />
      </>
    ),
    master: (
      <>
        <path d="M24 6 L42 15 L24 24 L6 15 Z" />
        <path d="M6 24 L24 33 L42 24" />
        <path d="M6 33 L24 42 L42 33" />
      </>
    ),
  };
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke={`url(#${g})`} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={LIME} />
          <stop offset="1" stopColor={LIME_DARK} />
        </linearGradient>
      </defs>
      {shapes[k]}
    </svg>
  );
}

/* Hero slider: ek product aage, agla peeche blur me. Fast, smooth, swipe + dots support. */
function ProductSlider() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const startX = useRef(null);
  const n = PRODUCTS.length;

  const go = useCallback((d) => setActive((p) => (p + d + n) % n), [n]);

  /* images pehle se load: scroll ke time jerk na ho */
  useEffect(() => {
    PRODUCTS.forEach((p) => {
      const im = new Image();
      im.src = p.img;
    });
  }, []);

  /* autoplay: har 2.2s. active dependency hai, to manual swipe/click ke baad timer reset hota hai */
  useEffect(() => {
    if (reduce || paused) return;
    const id = setInterval(() => go(1), 2200);
    return () => clearInterval(id);
  }, [reduce, paused, go, active]);

  /* tab hidden ho to ruk jao */
  useEffect(() => {
    const onVis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const posOf = (rel) => (rel === 0 ? "0" : rel === 1 ? "next" : rel === n - 1 ? "prev" : "hide");

  const onDown = (e) => {
    startX.current = e.clientX;
    setPaused(true);
  };
  const onUp = (e) => {
    if (startX.current != null) {
      const dx = e.clientX - startX.current;
      if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    }
    startX.current = null;
    setPaused(false);
  };

  return (
    <Reveal delay={0.1} className="pk-stage-wrap">
      <div
        className="pk-stage"
        onPointerDown={onDown}
        onPointerUp={onUp}
        onPointerCancel={() => {
          startX.current = null;
          setPaused(false);
        }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        role="group"
        aria-roledescription="carousel"
        aria-label="Packaging product showcase"
      >
        {PRODUCTS.map((p, i) => {
          const rel = (i - active + n) % n;
          return (
            <div key={p.name} className="pk-slide" data-pos={posOf(rel)} aria-hidden={rel !== 0}>
              <span className="pk-slide-circle" style={{ "--c1": p.c1, "--c2": p.c2 }} />
              <span className="pk-slide-circle sm" style={{ "--c1": p.c1, "--c2": p.c2 }} />
              <img src={p.img} alt={p.name} draggable="false" decoding="async" />
            </div>
          );
        })}
      </div>

      <div className="pk-stage-nav">
        <div className="pk-stage-dots">
          {PRODUCTS.map((p, i) => (
            <button
              key={p.name}
              type="button"
              className={i === active ? "on" : ""}
              aria-label={`Show ${p.name}`}
              aria-current={i === active}
              onClick={() => setActive(i)}
            />
          ))}
        </div>
      </div>
    </Reveal>
  );
}

/* Scroll-reveal text: har letter grey se black hota hai scroll ke saath */
function RvChar({ children, i, total, progress, reduce }) {
  const s = (i / total) * 0.88;
  const color = useTransform(progress, [s, s + 0.12], ["#b3b3b3", "#111111"]);
  return <motion.span style={{ color: reduce ? "#111111" : color }}>{children}</motion.span>;
}

function ScrollRevealText({ text }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 50%"] });
  let idx = 0;
  return (
    <p className="pk-rv" ref={ref} aria-label={text}>
      {text.split(" ").map((w, wi) => (
        <span className="pk-rv-w" key={wi} aria-hidden="true">
          {w.split("").map((ch) => (
            <RvChar key={idx} i={idx++} total={text.length} progress={scrollYProgress} reduce={reduce}>
              {ch}
            </RvChar>
          ))}{" "}
        </span>
      ))}
    </p>
  );
}

function Star() {
  return <span className="pk-star" aria-hidden="true">✳</span>;
}

/* Upar badi line left me, niche tilted white strip right me */
function IndustryBand() {
  const long = [...WHO, ...WHO];
  return (
    <div className="pk-band" aria-hidden="true">
      <div className="pk-track">
        {[0, 1].map((g) => (
          <div className="pk-group" key={g}>
            {long.map((n, i) => (
              <span key={i} className={`pk-big-item ${i % 2 ? "outline" : ""}`}>
                {n}
                <Star />
              </span>
            ))}
          </div>
        ))}
      </div>

      <div className="pk-tilt">
        <div className="pk-track rev">
          {[0, 1].map((g) => (
            <div className="pk-group" key={g}>
              {long.map((n, i) => (
                <span key={i} className="pk-sm-item">
                  {n}
                  <Star />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function FormatCard({ label, i }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <Reveal as="li" delay={(i % 4) * 0.07} className="pk-fcard" onMouseMove={onMove} style={{ listStyle: "none" }}>
      <h3>{label}</h3>
    </Reveal>
  );
}

function Timeline() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <ol className="pk-tl" ref={ref}>
      <div className="pk-tl-line" aria-hidden="true">
        <motion.div className="pk-tl-fill" style={{ scaleY: reduce ? 1 : scaleY }} />
      </div>
      {PROCESS.map((p, i) => (
        <Reveal as="li" key={p.t} delay={0.04} className="pk-tl-item">
          <span className="pk-tl-n" aria-hidden="true">{i + 1}</span>
          <h3>{p.t}</h3>
          <p>{p.d}</p>
        </Reveal>
      ))}
    </ol>
  );
}

function FaqItem({ q, a, open, onToggle, id }) {
  return (
    <div className="pk-faq-item">
      <h3>
        <button type="button" className="pk-faq-q" aria-expanded={open} aria-controls={id} onClick={onToggle}>
          {q}
          <span className="pk-faq-ic" aria-hidden="true">+</span>
        </button>
      </h3>
      <motion.div
        id={id}
        role="region"
        className="pk-faq-a"
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.35, ease: EASE }}
      >
        <p>{a}</p>
      </motion.div>
    </div>
  );
}

export default function PackagingDesign() {
  const [openFaq, setOpenFaq] = useState(0);

  /* SEO: title + meta description */
  useEffect(() => {
    const prevTitle = document.title;
    document.title = TITLE;
    let meta = document.querySelector('meta[name="description"]');
    const prevDesc = meta?.getAttribute("content");
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", DESC);
    return () => {
      document.title = prevTitle;
      if (prevDesc != null) meta.setAttribute("content", prevDesc);
    };
  }, []);

  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const pageUrl = origin + "/packaging-design/";
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "Packaging Design",
        serviceType: "Packaging design",
        provider: { "@type": "Organization", name: "Creador Designs" },
        areaServed: "India",
        description: DESC,
        url: pageUrl,
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: origin + "/" },
          { "@type": "ListItem", position: 2, name: "Services", item: origin + "/services" },
          { "@type": "ListItem", position: 3, name: "Packaging Design", item: pageUrl },
        ],
      },
    ],
  });

  return (
    <div className="pk">
      <style>{STYLES}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />

      {/* ── HERO ── */}
      <section className="pk-hero">
        <div className="pk-wrap">
          <div className="pk-hero-grid">
            <div>
              <nav aria-label="Breadcrumb" className="pk-crumb">
                <Link to="/">Home</Link> / <Link to="/services">Services</Link> / Packaging Design
              </nav>

              <Reveal as="h1" className="pk-display">
                Packaging Design for Brands with Large Product <em className="pk-accent">Portfolios</em>
              </Reveal>

              <Reveal as="p" delay={0.1} className="pk-hero-p">
                Creador Designs is a Pune-based packaging design agency serving businesses across India. We design
                packaging systems for brands with 50 to 300+ products, so every SKU looks like it belongs to one brand
                and stands out on its shelf.
              </Reveal>

              <Reveal delay={0.2} className="pk-hero-cta">
                <CtaButton />
              </Reveal>
            </div>

            <ProductSlider />
          </div>
        </div>
      </section>

      {/* ── WHO WE DESIGN FOR (scroll-reveal text + marquee band) ── */}
      <section className="pk-who">
        <div className="pk-wrap">
          <div className="pk-who-grid">
            <p className="pk-who-label">
              Industries we design packaging for, growing your brand and business
            </p>
            <ScrollRevealText text={WHO_TEXT} />
          </div>
        </div>
        <IndustryBand />
      </section>

      {/* ── HOW 50+ PRODUCTS (dark) ── */}
      <section className="pk-sec pk-dark pk-tight">
        <div className="pk-wrap pk-sys">
          <Reveal>
            <h2 className="pk-display pk-h2">
              How do you design packaging for 50+ <em className="pk-accent">products?</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="pk-p">
              We build the packaging system first and the individual packs second. That means a layout grid, colour
              logic for ranges and variants, typography, icon sets and a fixed arrangement of regulatory panels.
            </p>
            <p className="pk-p">
              Once the system exists, a new SKU takes days instead of weeks, and your whole range reads clearly to
              retailers, distributors and end customers.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="pk-sys-img">
            <img
              src={SYS_IMG}
              alt="Range of packaging designed within one consistent system"
              loading="lazy"
              decoding="async"
            />
          </Reveal>
        </div>
      </section>

      {/* ── FORMATS ── */}
      <section className="pk-sec">
        <div className="pk-wrap">
          <Reveal>
            <h2 className="pk-display pk-h2">
              Packaging formats we <em className="pk-accent">design</em>
            </h2>
          </Reveal>
          <ul className="pk-fgrid">
            {FORMATS.map((f, i) => (
              <FormatCard key={f} label={f} i={i} />
            ))}
          </ul>
        </div>
      </section>

      {/* ── AGRI & INDUSTRIAL (white) ── */}
      <section className="pk-sec" style={{ paddingTop: 0 }}>
        <div className="pk-wrap pk-split">
          <Reveal>
            <h2 className="pk-display pk-h2">
              Packaging for agriculture and industrial <em className="pk-accent">products</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="pk-p">
              Fertilizer, pesticide, seed and construction chemical packs need to communicate crop, dosage, usage and
              safety at a glance, often in more than one language.
            </p>
            <p className="pk-p">
              We design for readability on the shop counter and in the field, and we lay out mandatory panels so your
              compliance team can drop in the final approved content.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── BULK & PRINT (dark) ── */}
      <section className="pk-sec pk-dark">
        <div className="pk-wrap">
          <div className="pk-split">
            <Reveal>
              <h2 className="pk-display pk-h2">
                Bulk orders and print <em className="pk-accent">coordination</em>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="pk-p">
                We deliver production-ready artwork, dielines, colour specifications and master files built for bulk
                runs. We coordinate with your printers or recommended vendors to keep colours and finishes consistent
                across batches.
              </p>
            </Reveal>
          </div>
          <div className="pk-out">
            {PRODUCTION.map((p, i) => (
              <Reveal key={p.t} delay={i * 0.07} className="pk-out-col">
                <span className="pk-out-n">{`{ ${i + 1} }`}</span>
                <h3>{p.t}</h3>
                <span className="pk-out-ic"><OutIcon k={p.k} /></span>
                <p>{p.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS (white, sticky) → black line box art ── */}
      <section className="pk-sec" id="process">
        <div className="pk-wrap pk-split">
          <Reveal className="pk-sticky">
            <h2 className="pk-display pk-h2">
              Our <em className="pk-accent">process</em>
            </h2>
            <DielineArt variant="openbox" tone="dark" />
          </Reveal>
          <Timeline />
        </div>
      </section>

      {/* ── CASE STUDIES ── */}
      {SHOW_CASES && (
        <section className="pk-sec" style={{ paddingTop: 0 }}>
          <div className="pk-wrap">
            <Reveal>
              <h2 className="pk-display pk-h2">
                Packaging case <em className="pk-accent">studies</em>
              </h2>
            </Reveal>
            <div className="pk-cases">
              {CASES.map((c, i) => (
                <Reveal key={c.client} delay={i * 0.1} className="pk-case">
                  <h3>{c.client}</h3>
                  <dl>
                    <div><dt>Industry</dt><dd>{c.industry}</dd></div>
                    <div><dt>Services delivered</dt><dd>{c.services}</dd></div>
                    <div><dt>Scope</dt><dd>{c.scope}</dd></div>
                    <div><dt>Challenge</dt><dd>{c.challenge}</dd></div>
                    <div><dt>What we did</dt><dd>{c.did}</dd></div>
                    <div><dt>Result</dt><dd>{c.result}</dd></div>
                  </dl>
                  <Link to={c.link} className="pk-link">View case study ↗</Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── FAQ (white, sticky) → black line dieline art ── */}
      <section className="pk-sec" style={{ paddingTop: 0 }}>
        <div className="pk-wrap pk-split">
          <Reveal className="pk-sticky">
            <h2 className="pk-display pk-h2">
              Frequently asked <em className="pk-accent">questions</em>
            </h2>
            <DielineArt variant="carton" tone="dark" />
          </Reveal>
          <div className="pk-faq">
            {FAQS.map((f, i) => (
              <FaqItem
                key={f.q}
                id={`pk-faq-${i}`}
                q={f.q}
                a={f.a}
                open={openFaq === i}
                onToggle={() => setOpenFaq(openFaq === i ? -1 : i)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section style={{ paddingBottom: "clamp(56px, 8vw, 100px)" }}>
        <div className="pk-wrap">
          <Reveal className="pk-cta">
            <h2 className="pk-display" style={{ fontSize: "clamp(2rem, 4.6vw, 3.8rem)", marginBottom: 30 }}>
              Have a large range to sort <em className="pk-accent">out?</em>
            </h2>
            <CtaButton />
            <div className="pk-rel">
              <span style={{ opacity: 0.55, fontSize: 14 }}>Also see:</span>
              {RELATED.map((r) => (
                <Link key={r.to} to={r.to}>{r.label}</Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}