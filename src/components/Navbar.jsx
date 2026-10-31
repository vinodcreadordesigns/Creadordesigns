import { LazyMotion, domAnimation, m, AnimatePresence, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { COMPANY } from "../data/content";

const BRAND = "Creador Designs";
const LOGO_SRC = "/logo.png";
const LIME = "#a3e635";
const EASE = [0.22, 1, 0.36, 1];
const EASE_IN_OUT = [0.76, 0, 0.24, 1];
const FONT_HREF =
  "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@1,600;1,700;1,800&family=Inter:wght@400;500;600&display=swap";

/* Desktop starts at this width. Below it: ONE menu button that opens everything. */
const DESKTOP_MQ = "(min-width: 1000px)";

/* ─────────────────────────────────────────────────────────────
   Services (dropdown + mobile menu)
   Images: put files in /public/services/  (1200x900 jpg/webp, <150 KB)
   Missing image? The gradient fallback shows automatically.
   ───────────────────────────────────────────────────────────── */
const SERVICES = [
  {
    label: "Logo & Branding",
    to: "/services/logo-branding",
    desc: "Logos, brand identity and guidelines",
    img: "/services/logo-branding.jpg",
    grad: "linear-gradient(135deg,#1f2937,#4d7c0f)",
    points: ["Logo design", "Brand guidelines", "Stationery"],
  },
  {
    label: "Packaging Design",
    to: "/services/packaging-design",
    desc: "Packaging that stands out on the shelf",
    img: "/services/packaging-design.jpg",
    grad: "linear-gradient(135deg,#1c1917,#b45309)",
    points: ["Box & label design", "Product packaging", "Mockups"],
  },
  {
    label: "Website Development",
    to: "/services/website-development",
    desc: "Fast, modern, responsive websites",
    img: "/services/website-development.jpg",
    grad: "linear-gradient(135deg,#0f172a,#0369a1)",
    points: ["React websites", "E-commerce", "SEO ready"],
  },
  {
    label: "Digital Marketing",
    to: "/services/digital-marketing",
    desc: "Grow your reach, leads and sales",
    img: "/services/digital-marketing.jpg",
    grad: "linear-gradient(135deg,#18181b,#c2410c)",
    points: ["Social media ads", "SEO & content", "Campaigns"],
  },
  {
    label: "Company Profile",
    to: "/services/company-profile",
    desc: "Professional profiles that build trust",
    img: "/services/company-profile.jpg",
    grad: "linear-gradient(135deg,#111827,#6d28d9)",
    points: ["Profile design", "Brochures", "Presentations"],
  },
  {
    label: "Marketing Materials",
    to: "/services/marketing-materials",
    desc: "Print and digital materials for your brand",
    img: "/services/marketing-materials.jpg",
    grad: "linear-gradient(135deg,#1c1917,#be123c)",
    points: ["Flyers & posters", "Business cards", "Banners"],
  },
];

const LINKS = [
  { label: "Home", to: "/", num: "01" },
  { label: "About", to: "/about", num: "02" },
  { label: "Services", to: "/services", num: "03", children: SERVICES },
  { label: "Projects", to: "/projects", num: "04" },
  { label: "Gallery", to: "/gallery", num: "05" },
  { label: "Pricing", to: "/pricing", num: "06" },
  { label: "Contact", to: "/contact", num: "07" },
];

/* ── Social links: replace "#" with your real profile URLs ── */
const waNumber = (COMPANY?.phone || "").replace(/\D/g, "");
const SOCIALS = [
  { label: "Facebook", href: "#", icon: "facebook" },
  { label: "Twitter", href: "#", icon: "twitter" },
  { label: "WhatsApp", href: waNumber ? `https://wa.me/${waNumber}` : "#", icon: "whatsapp" },
  { label: "Instagram", href: "#", icon: "instagram" },
  { label: "Behance", href: "#", icon: "behance" },
];

const shadow = (scrolled) =>
  scrolled
    ? "0 14px 40px rgba(0,0,0,0.22), 0 2px 8px rgba(0,0,0,0.10)"
    : "0 10px 32px rgba(0,0,0,0.18), 0 2px 6px rgba(0,0,0,0.08)";

/* ── Styles (static, defined once outside the component) ── */
const STYLES = `
  .skip-link {
    position: fixed; left: 16px; top: -60px; z-index: 100;
    background: #0a0a0a; color: #fff; padding: 12px 18px; border-radius: 999px;
    font-family: 'Inter', system-ui, sans-serif; font-size: 14px; font-weight: 600;
    text-decoration: none; transition: top .2s ease;
  }
  .skip-link:focus { top: 16px; outline: 2px solid ${LIME}; outline-offset: 2px; }

  .nav-reset { list-style: none; margin: 0; padding: 0; }
  .nav-header { will-change: transform, opacity; }

  /* white pill that holds the links + buttons (phones: only the Menu button inside) */
  .nav-pill { gap: 6px; padding: 6px; }

  .nav-pill-btn:focus-visible,
  .nav-pill-brand:focus-visible,
  .nav-dots-btn:focus-visible { outline: 2px solid #0a0a0a; outline-offset: 3px; }

  /* wordmark shown inside menus */
  .wordmark {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-style: italic; font-weight: 800;
    font-size: clamp(26px, 6vw, 34px);
    line-height: 1; letter-spacing: -0.02em;
    text-decoration: none; white-space: nowrap;
    border-radius: 8px;
  }
  .wordmark:focus-visible { outline: 2px solid ${LIME}; outline-offset: 4px; }

  /* ── fullscreen menu (phones + tablets): slides in with transform = smooth on every phone ── */
  .menu-overlay { will-change: transform; overscroll-behavior: contain; -webkit-overflow-scrolling: touch; }
  .menu-link-text {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-style: italic; font-weight: 800;
    font-size: clamp(36px, 6vw, 72px);
    line-height: 1.1; letter-spacing: -0.02em;
    transition: color 0.22s ease;
  }
  .menu-link-text:hover { color: ${LIME}; }
  .menu-item {
    border-bottom: 1px solid rgba(255,255,255,0.07);
    position: relative; overflow: hidden;
  }
  .menu-item::after {
    content: ''; position: absolute; bottom: 0; left: 0;
    height: 1px; width: 0%; background: ${LIME};
    transition: width 0.32s cubic-bezier(0.22,1,0.36,1);
  }
  .menu-item:hover::after { width: 100%; }
  .menu-num {
    font-family: 'Inter', system-ui, sans-serif; font-size: 11px; letter-spacing: 0.06em;
    color: rgba(255,255,255,0.25); transition: color 0.22s ease;
  }
  .menu-item:hover .menu-num { color: ${LIME}; }
  .menu-toggle {
    height: 40px; width: 40px; flex-shrink: 0; border-radius: 50%;
    border: 1px solid rgba(255,255,255,0.2); background: transparent; color: #F4EFE6;
    font-size: 22px; line-height: 1; cursor: pointer; display: grid; place-items: center;
    transition: background .2s ease, color .2s ease, border-color .2s ease;
  }
  .menu-toggle:hover, .menu-toggle:focus-visible { background: ${LIME}; color: #0a0a0a; border-color: ${LIME}; outline: none; }
  .menu-close {
    height: 44px; width: 44px; border-radius: 50%; display: grid; place-items: center;
    background: transparent; border: none; color: #F4EFE6; font-size: 28px; line-height: 1; cursor: pointer;
  }
  .menu-close:focus-visible { outline: 2px solid ${LIME}; outline-offset: 2px; }

  /* ── bottom of the mobile menu: socials + contact + Start a Project ── */
  .menu-foot { display: flex; flex-direction: column; gap: 16px; padding-top: 8px; }
  .menu-foot-info { display: flex; flex-direction: column; gap: 14px; }
  .menu-social { display: flex; flex-wrap: wrap; gap: 10px; }
  .menu-social a {
    height: 44px; width: 44px; border-radius: 50%; display: grid; place-items: center;
    border: 1px solid rgba(255,255,255,0.2); color: #F4EFE6; text-decoration: none;
    transition: background .2s ease, color .2s ease, border-color .2s ease;
  }
  .menu-social a:hover, .menu-social a:focus-visible { background: ${LIME}; color: #0a0a0a; border-color: ${LIME}; outline: none; }
  .menu-contact { display: flex; flex-direction: column; line-height: 1.8; font-family: 'Inter', system-ui, sans-serif; font-size: 13px; }
  .menu-contact a { color: rgba(244,239,230,0.62); text-decoration: none; transition: color .2s ease; word-break: break-all; }
  .menu-contact a:hover, .menu-contact a:focus-visible { color: ${LIME}; outline: none; }
  .menu-cta {
    width: 100%; min-height: 52px; display: flex; align-items: center; justify-content: space-between; gap: 12px;
    background: ${LIME}; color: #0a0a0a; border: none; border-radius: 999px; padding: 6px 6px 6px 24px; cursor: pointer;
    font-family: 'Inter', system-ui, sans-serif; font-size: 15px; font-weight: 600;
    -webkit-tap-highlight-color: transparent;
  }
  .menu-cta-arrow {
    height: 40px; width: 40px; border-radius: 50%; background: #0a0a0a; color: ${LIME};
    display: grid; place-items: center; font-size: 16px; transition: transform .35s cubic-bezier(0.22,1,0.36,1);
  }
  .menu-cta:hover .menu-cta-arrow { transform: rotate(45deg); }
  .menu-cta:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }

  /* ── desktop nav ── */
  .nav-links { display: none; align-items: center; gap: 2px; }
  .nav-link {
    font-family: 'Inter', system-ui, sans-serif; font-size: 14px; font-weight: 500;
    color: #0a0a0a; text-decoration: none; padding: 11px 16px; border-radius: 999px;
    transition: background 0.2s ease; display: inline-flex; align-items: center; gap: 7px; white-space: nowrap;
  }
  .nav-link:hover { background: #f2f2f0; }
  .nav-link.is-active { background: #ececea; font-weight: 600; }
  .nav-link:focus-visible { outline: 2px solid #0a0a0a; outline-offset: 2px; }

  /* ── services MEGA dropdown (desktop) ── */
  .mega {
    display: grid; grid-template-columns: 330px 1fr; gap: 10px;
    background: #fff; border-radius: 30px; padding: 10px;
    box-shadow: 0 40px 90px rgba(0,0,0,0.30), 0 4px 16px rgba(0,0,0,0.08);
  }
  .mega-side { display: flex; flex-direction: column; min-width: 0; }
  .mega-item {
    display: flex; align-items: center; gap: 12px; padding: 9px 12px 9px 16px; border-radius: 16px;
    text-decoration: none; color: #0a0a0a;
    transition: background .28s ease, color .28s ease, transform .35s cubic-bezier(0.22,1,0.36,1);
  }
  .mega-item.is-on { background: #0a0a0a; color: #fff; transform: translateX(4px); }
  .mega-item:focus-visible { outline: 2px solid #0a0a0a; outline-offset: 2px; }
  .mega-item.is-on:focus-visible { outline-color: ${LIME}; }
  .mega-list li + li { margin-top: 2px; }

  .mega-bg img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; }
  .mega-text { min-width: 0; flex: 1; }
  .mega-title { display: block; font-family: 'Inter', system-ui, sans-serif; font-size: 14px; font-weight: 600; line-height: 1.2; }
  .mega-desc {
    display: block; margin-top: 1px; font-family: 'Inter', system-ui, sans-serif; font-size: 12px; line-height: 1.3;
    color: #6b6b66; transition: color .28s ease;
  }
  .mega-item.is-on .mega-desc { color: rgba(255,255,255,0.62); }
  .mega-arrow {
    height: 24px; width: 24px; flex-shrink: 0; border-radius: 50%; display: grid; place-items: center;
    background: ${LIME}; color: #0a0a0a; font-size: 12px; opacity: 0; transform: translate(-8px, 6px) scale(.8);
    transition: opacity .25s ease, transform .35s cubic-bezier(0.22,1,0.36,1);
  }
  .mega-item.is-on .mega-arrow { opacity: 1; transform: none; }

  .mega-all {
    margin-top: 8px; display: flex; align-items: center; justify-content: space-between;
    padding: 11px 18px; border-radius: 999px; background: #f3f3ef; color: #0a0a0a; text-decoration: none;
    font-family: 'Inter', system-ui, sans-serif; font-size: 13px; font-weight: 600;
    transition: background .25s ease;
  }
  .mega-all span { transition: transform .3s cubic-bezier(0.22,1,0.36,1); }
  .mega-all:hover, .mega-all:focus-visible { background: ${LIME}; outline: none; }
  .mega-all:hover span, .mega-all:focus-visible span { transform: translate(3px,-3px); }
  .mega-side .mega-all { margin-top: auto; }

  .mega-preview {
    position: relative; border-radius: 22px; overflow: hidden; min-height: 390px; background: #0a0a0a;
    text-decoration: none; color: #fff; display: block; isolation: isolate;
  }
  .mega-preview:focus-visible { outline: 2px solid ${LIME}; outline-offset: 3px; }
  .mega-bg { position: absolute; inset: 0; z-index: 0; }
  .mega-info { position: absolute; left: 0; right: 0; bottom: 0; z-index: 1; padding: 20px; display: flex; align-items: flex-end; justify-content: flex-end; pointer-events: none; }
  .mega-blinds { position: absolute; inset: 0; z-index: 3; display: flex; flex-direction: column; pointer-events: none; }
  .mega-blinds span { flex: 1; background: #0a0a0a; transform-origin: top; box-shadow: 0 1px 0 #0a0a0a; }
  .mega-blinds span:nth-child(odd) { background: #141414; }
  .mega-go {
    height: 56px; width: 56px; flex-shrink: 0; border-radius: 50%; background: ${LIME}; color: #0a0a0a;
    display: grid; place-items: center; font-size: 22px; transition: transform .4s cubic-bezier(0.22,1,0.36,1);
  }
  .mega-preview:hover .mega-go, .mega-preview:focus-visible .mega-go { transform: rotate(45deg) scale(1.08); }

  /* ── services cards inside the mobile fullscreen menu ── */
  .msv {
    display: flex; align-items: center; gap: 14px; padding: 14px 0; min-height: 56px; text-decoration: none; color: #F4EFE6;
    border-top: 1px solid rgba(255,255,255,0.07);
  }
  .msv-title { display: block; font-family: 'Inter', system-ui, sans-serif; font-size: 15px; font-weight: 600; }
  .msv-desc { display: block; margin-top: 2px; font-family: 'Inter', system-ui, sans-serif; font-size: 12.5px; color: rgba(244,239,230,0.55); }
  .msv-go {
    margin-left: auto; height: 34px; width: 34px; border-radius: 50%; flex-shrink: 0; display: grid; place-items: center;
    border: 1px solid rgba(255,255,255,0.2); font-size: 14px; transition: background .2s ease, color .2s ease;
  }
  .msv:hover .msv-go, .msv:focus-visible .msv-go { background: ${LIME}; color: #0a0a0a; border-color: ${LIME}; }
  .msv:focus-visible { outline: 2px solid ${LIME}; outline-offset: 2px; border-radius: 12px; }

  /* dots button: DESKTOP ONLY (on phones the Menu button holds everything) */
  .nav-dots-btn {
    height: 46px; width: 46px; flex-shrink: 0; border-radius: 50%; background: #0a0a0a; border: none;
    display: none; place-items: center; cursor: pointer; -webkit-tap-highlight-color: transparent;
    transition: transform .25s ease;
  }
  .nav-dots-btn:hover { transform: scale(1.06); }
  .dots-grid { display: grid; grid-template-columns: repeat(3, 4px); gap: 4px; }
  .dots-grid i {
    height: 4px; width: 4px; border-radius: 50%; background: #fff;
    transition: background .2s ease, transform .35s cubic-bezier(0.22,1,0.36,1);
  }
  .nav-dots-btn:hover .dots-grid i, .nav-dots-btn:focus-visible .dots-grid i { background: ${LIME}; transform: scale(1.35); }
  .nav-dots-btn:hover .dots-grid i:nth-child(2n) { transition-delay: .04s; }
  .nav-dots-btn:hover .dots-grid i:nth-child(3n) { transition-delay: .08s; }

  /* the single Menu button (phones + tablets) */
  .nav-menu-btn {
    display: flex; align-items: center; gap: 12px; background: #0a0a0a; color: #fff; border: none;
    border-radius: 999px; padding: 12px 18px; min-height: 48px; cursor: pointer; -webkit-tap-highlight-color: transparent;
  }
  .nav-menu-label { font-family: 'Inter', system-ui, sans-serif; font-size: 14px; font-weight: 500; }

  /* ── side panel (desktop) ── */
  .sp-backdrop { background: rgba(10,10,10,0.6); }
  .sp-panel { will-change: transform; overscroll-behavior: contain; }
  .sp-social {
    display: flex; align-items: center; gap: 16px; padding: 12px 0; text-decoration: none; color: #0a0a0a;
    font-family: 'Inter', system-ui, sans-serif; font-size: 17px; font-weight: 600; position: relative;
  }
  .sp-social-ic {
    height: 44px; width: 44px; flex-shrink: 0; border-radius: 50%; border: 1px solid rgba(10,10,10,0.14);
    display: grid; place-items: center;
    transition: background .25s ease, color .25s ease, border-color .25s ease, transform .35s cubic-bezier(0.22,1,0.36,1);
  }
  .sp-social:hover .sp-social-ic, .sp-social:focus-visible .sp-social-ic {
    background: #0a0a0a; color: ${LIME}; border-color: #0a0a0a; transform: scale(1.08) rotate(-6deg);
  }
  .sp-social:focus-visible { outline: 2px solid #0a0a0a; outline-offset: 4px; border-radius: 12px; }
  .sp-social-arrow { margin-left: auto; opacity: 0; transform: translate(-8px, 8px); transition: opacity .25s ease, transform .3s ease; font-size: 18px; }
  .sp-social:hover .sp-social-arrow, .sp-social:focus-visible .sp-social-arrow { opacity: 1; transform: none; }
  .sp-contact-link { color: inherit; text-decoration: none; transition: color .2s ease; }
  .sp-contact-link:hover { color: #4d7c0f; }
  .sp-contact-link:focus-visible { outline: 2px solid #0a0a0a; outline-offset: 3px; border-radius: 6px; }
  .sp-cta {
    width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 12px;
    background: #0a0a0a; color: #fff; border: none; border-radius: 999px; padding: 8px 8px 8px 28px;
    font-family: 'Inter', system-ui, sans-serif; font-size: 15px; font-weight: 600; cursor: pointer;
  }
  .sp-cta-arrow {
    height: 46px; width: 46px; border-radius: 50%; background: ${LIME}; color: #0a0a0a;
    display: grid; place-items: center; font-size: 18px; transition: transform .35s cubic-bezier(0.22,1,0.36,1);
  }
  .sp-cta:hover .sp-cta-arrow { transform: rotate(45deg); }
  .sp-cta:focus-visible { outline: 2px solid #0a0a0a; outline-offset: 3px; }
  .sp-close {
    height: 44px; width: 44px; border-radius: 50%; border: none; background: #ececea; color: #0a0a0a;
    display: grid; place-items: center; cursor: pointer; font-size: 24px; line-height: 1; transition: background .2s ease;
  }
  .sp-close:hover { background: ${LIME}; }
  .sp-close:focus-visible { outline: 2px solid #0a0a0a; outline-offset: 3px; }

  /* ── tablet menu footer: info on the left, button on the right ── */
  @media (min-width: 768px) {
    .menu-foot { flex-direction: row; align-items: flex-end; justify-content: space-between; gap: 24px; }
    .menu-cta { width: auto; min-width: 280px; }
  }
  /* ── laptop (small) ── */
  @media (min-width: 1000px) and (max-width: 1180px) {
    .nav-link { padding: 11px 12px; font-size: 13.5px; }
    .mega { grid-template-columns: 280px 1fr; }
    .mega-item { padding: 8px 10px 8px 14px; }
    .mega-title { font-size: 13.5px; }
  }
  /* ── desktop: links + dots icon. The Menu button is hidden ── */
  @media (min-width: 1000px) {
    .nav-pill { padding: 8px 8px 8px 12px; }
    .nav-links { display: flex; }
    .nav-menu-btn { display: none; }
    .nav-dots-btn { display: grid; }

    /* menubar (white pill) goes to the TOP side; the logo stays where it is.
       Tweak margin-top: negative = higher, positive = lower. */
    .nav-pill {
      align-self: flex-start;
      margin-top: 0;
    }
  }
  /* ── blur only on desktop GPUs ── */
  @media (min-width: 1000px) {
    .sp-backdrop { backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); }
  }
  /* ── mobile ── */
  @media (max-width: 640px) {
    .menu-grid { grid-template-columns: 1fr !important; }
    .menu-link-text { font-size: clamp(30px, 9.5vw, 44px); }
  }
  @media (max-width: 380px) {
    .msv-title { font-size: 14px; }
    .msv-desc { font-size: 12px; }
    .msv-go { height: 30px; width: 30px; }
    .nav-menu-btn { padding: 11px 15px; gap: 9px; }
  }
  @media (max-height: 700px) {
    .mega-preview { min-height: 320px; }
  }
  @media (max-height: 640px) {
    .sp-headline { display: none !important; }
  }
  @media (prefers-reduced-motion: reduce) {
    .sp-social-ic, .sp-cta-arrow, .menu-cta-arrow, .dots-grid i, .skip-link,
    .mega-item, .mega-arrow, .mega-go, .mega-all span { transition: none !important; }
  }
`;

/* ── Inline icons ── */
function Icon({ name, size = 20 }) {
  const p = { width: size, height: size, viewBox: "0 0 24 24", "aria-hidden": true, focusable: false };
  switch (name) {
    case "facebook":
      return (
        <svg {...p} fill="currentColor">
          <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z" />
        </svg>
      );
    case "twitter":
      return (
        <svg {...p} fill="currentColor">
          <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 0 0 1.88-2.37c-.83.5-1.75.85-2.72 1.05a4.28 4.28 0 0 0-7.3 3.9A12.14 12.14 0 0 1 3.15 4.8a4.28 4.28 0 0 0 1.33 5.72 4.25 4.25 0 0 1-1.94-.54v.05a4.28 4.28 0 0 0 3.43 4.2 4.3 4.3 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.97A8.59 8.59 0 0 1 2 19.54a12.1 12.1 0 0 0 6.56 1.92c7.88 0 12.2-6.53 12.2-12.2l-.01-.56A8.7 8.7 0 0 0 22.46 6z" />
        </svg>
      );
    case "instagram":
      return (
        <svg {...p} fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg {...p} fill="currentColor">
          <path
            fillRule="evenodd"
            d="M20.5 3.5A11 11 0 0 0 3.2 17.3L2 22l4.8-1.2A11 11 0 0 0 12 22a11 11 0 0 0 8.5-18.5zM12 20.2a9 9 0 0 1-4.6-1.3l-.3-.2-2.8.7.8-2.7-.2-.3A9 9 0 1 1 12 20.2zm5-6.7c-.3-.1-1.6-.8-1.8-.9s-.4-.1-.6.1-.7.9-.8 1-.3.2-.6 0a7.4 7.4 0 0 1-2.2-1.4 8 8 0 0 1-1.5-1.9c-.2-.3 0-.4.1-.6l.4-.5.3-.4v-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4.1c1.7.7 2.4.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.6-.3z"
          />
        </svg>
      );
    case "behance":
      return (
        <svg {...p} fill="currentColor">
          <path d="M7.8 11.2c1.2-.6 1.8-1.5 1.8-2.8 0-2.5-1.8-3.4-4.2-3.4H0v13.2h5.6c2.6 0 4.7-1.2 4.7-3.9 0-1.7-.9-2.8-2.5-3.1zM2.7 7.3h2.2c.9 0 1.6.4 1.6 1.4s-.6 1.5-1.6 1.5H2.7V7.3zm2.5 7.6H2.7v-3h2.6c1.1 0 1.8.5 1.8 1.5 0 1.1-.8 1.5-1.9 1.5zM17.7 6h-5.2v1.3h5.2V6zm-2.5 3.5c-3 0-4.7 2.1-4.7 4.8 0 2.8 1.6 4.7 4.7 4.7 2.3 0 3.8-1 4.4-3.1h-2.2c-.2.6-.9 1-1.9 1-1.4 0-2.2-.7-2.3-2.1h6.7c.2-3-1.2-5.3-4.7-5.3zM13 13.5c.1-1.1 1-1.8 2.1-1.8 1.2 0 1.9.7 2 1.8H13z" />
        </svg>
      );
    default:
      return null;
  }
}

const Chevron = ({ open }) => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 12 12"
    aria-hidden="true"
    style={{ transition: "transform .3s ease", transform: open ? "rotate(180deg)" : "none" }}
  >
    <path d="M2 4.5l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* Image that hides itself if the file is missing (gradient behind it stays) */
function Img({ src, alt = "" }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={(e) => {
        e.currentTarget.style.display = "none";
      }}
    />
  );
}

/* Keeps Tab / Shift+Tab inside an open dialog (accessibility) */
function useFocusTrap(ref, active) {
  useEffect(() => {
    if (!active) return;
    const el = ref.current;
    if (!el) return;
    const sel = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

    const onKey = (e) => {
      if (e.key !== "Tab") return;
      const items = [...el.querySelectorAll(sel)].filter((n) => n.offsetParent !== null);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const current = document.activeElement;

      if (!el.contains(current)) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && current === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && current === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [ref, active]);
}

/* ── Desktop services mega dropdown: list (left) + big image preview (right) ── */
function ServicesMega({ open, tr, onNavigate }) {
  const [active, setActive] = useState(0);
  const s = SERVICES[active];

  return (
    <m.div
      className="mega"
      initial={false}
      animate={{ y: open ? 0 : -48 }}
      transition={
        open
          ? tr(1).duration === 0
            ? { duration: 0 }
            : { type: "spring", stiffness: 140, damping: 16, mass: 0.9 }
          : { duration: 0.3, ease: EASE_IN_OUT }
      }
    >
      <div className="mega-side">
        <ul className="mega-list nav-reset" aria-label="Services">
          {SERVICES.map((it, i) => (
            <m.li
              key={it.to}
              initial={false}
              animate={open ? { opacity: 1, x: 0 } : { opacity: 0, x: -14 }}
              transition={tr(0.4, EASE, open ? 0.06 + i * 0.05 : 0)}
            >
              <Link
                to={it.to}
                className={"mega-item" + (i === active ? " is-on" : "")}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={onNavigate}
              >
                <span className="mega-text">
                  <span className="mega-title">{it.label}</span>
                  <span className="mega-desc">{it.desc}</span>
                </span>
                <span className="mega-arrow" aria-hidden="true">↗</span>
              </Link>
            </m.li>
          ))}
        </ul>

        <Link to="/services" className="mega-all" onClick={onNavigate}>
          View all services
          <span aria-hidden="true">↗</span>
        </Link>
      </div>

      <Link to={s.to} className="mega-preview" onClick={onNavigate} aria-label={`Explore ${s.label}`} tabIndex={-1}>
        <AnimatePresence initial={false}>
          <m.div
            key={s.to + "-bg"}
            className="mega-bg"
            style={{ background: s.grad }}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={tr(0.7, EASE)}
          >
            <Img src={s.img} alt={s.label} />
          </m.div>
        </AnimatePresence>

        {/* shutter blinds: slats roll up one by one to reveal the image */}
        <div className="mega-blinds" aria-hidden="true">
          {Array.from({ length: 6 }).map((_, i) => (
            <m.span
              key={i}
              initial={false}
              animate={{ scaleY: open ? 0 : 1 }}
              transition={open ? tr(0.6, EASE_IN_OUT, 0.35 + i * 0.07) : { duration: 0 }}
            />
          ))}
        </div>

        <div className="mega-info">
          <span className="mega-go" aria-hidden="true">↗</span>
        </div>
      </Link>
    </m.div>
  );
}

/* ── Mobile / tablet services list (inside fullscreen menu) ── */
function MobileServiceList({ tr, onNavigate }) {
  return (
    <div style={{ paddingBottom: 14 }}>
      {SERVICES.map((it, i) => (
        <m.div
          key={it.to}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={tr(0.4, EASE, 0.05 + i * 0.05)}
        >
          <Link to={it.to} className="msv" onClick={onNavigate}>
            <span>
              <span className="msv-title">{it.label}</span>
              <span className="msv-desc">{it.desc}</span>
            </span>
            <span className="msv-go" aria-hidden="true">↗</span>
          </Link>
        </m.div>
      ))}
    </div>
  );
}

export default function Navbar({ onContact }) {
  const [open, setOpen] = useState(false); // fullscreen menu (phones / tablets): ONE menu with everything
  const [panel, setPanel] = useState(false); // right side panel (desktop dots icon)
  const [ddOpen, setDdOpen] = useState(false); // desktop services dropdown
  const [mobServices, setMobServices] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  const lastY = useRef(0);
  const ddTimer = useRef(null);
  const ddRef = useRef(null);
  const menuBtnRef = useRef(null);
  const menuCloseRef = useRef(null);
  const menuRef = useRef(null);
  const dotsBtnRef = useRef(null);
  const panelCloseRef = useRef(null);
  const panelRef = useRef(null);
  const prevOpen = useRef(false);
  const prevPanel = useRef(false);

  const location = useLocation();
  const reduce = useReducedMotion();

  // motion helper: respects "reduce motion"
  const tr = useCallback(
    (duration, ease = EASE, delay = 0) => (reduce ? { duration: 0 } : { duration, ease, delay }),
    [reduce]
  );

  /* ── load fonts once (best: also add the <link> tags to index.html) ── */
  useEffect(() => {
    if (document.getElementById("creador-fonts")) return;
    const pre1 = document.createElement("link");
    pre1.rel = "preconnect";
    pre1.href = "https://fonts.googleapis.com";
    const pre2 = document.createElement("link");
    pre2.rel = "preconnect";
    pre2.href = "https://fonts.gstatic.com";
    pre2.crossOrigin = "anonymous";
    const css = document.createElement("link");
    css.id = "creador-fonts";
    css.rel = "stylesheet";
    css.href = FONT_HREF;
    document.head.append(pre1, pre2, css);
  }, []);

  /* ── hide on scroll down, show on scroll up ── */
  useEffect(() => {
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      const diff = y - lastY.current;

      setScrolled(y > 24);

      if (y < 80) {
        setHidden(false);
      } else if (diff > 6) {
        setHidden(true);
        setDdOpen(false);
      } else if (diff < -6) {
        setHidden(false);
      }

      lastY.current = y;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── close everything + show navbar on route change ── */
  useEffect(() => {
    setOpen(false);
    setPanel(false);
    setDdOpen(false);
    setMobServices(false);
    setHidden(false);
  }, [location.pathname]);

  /* ── if the window crosses the desktop breakpoint, close the menu that no longer fits ── */
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_MQ);
    const onChange = () => {
      if (mq.matches) setOpen(false);
      else {
        setPanel(false);
        setDdOpen(false);
      }
    };
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  /* ── lock page scroll + Escape while a menu / panel is open ──
     The scrollbar width is kept as padding so the page and header never "jump" on desktop. */
  const locked = open || panel;
  useEffect(() => {
    if (!locked) return;
    const root = document.documentElement;
    const body = document.body;
    const prevOverflow = body.style.overflow;
    const prevPad = body.style.paddingRight;
    const sbw = window.innerWidth - root.clientWidth;

    body.style.overflow = "hidden";
    if (sbw > 0) {
      body.style.paddingRight = `${sbw}px`;
      root.style.setProperty("--sbw", `${sbw}px`);
    }

    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        setPanel(false);
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      body.style.overflow = prevOverflow;
      body.style.paddingRight = prevPad;
      root.style.removeProperty("--sbw");
      window.removeEventListener("keydown", onKey);
    };
  }, [locked]);

  useFocusTrap(menuRef, open);
  useFocusTrap(panelRef, panel);

  /* ── focus management ── */
  useEffect(() => {
    let id;
    if (open) id = setTimeout(() => menuCloseRef.current?.focus({ preventScroll: true }), 80);
    else if (prevOpen.current) menuBtnRef.current?.focus({ preventScroll: true });
    prevOpen.current = open;
    return () => clearTimeout(id);
  }, [open]);

  useEffect(() => {
    let id;
    if (panel) id = setTimeout(() => panelCloseRef.current?.focus({ preventScroll: true }), 80);
    else if (prevPanel.current) dotsBtnRef.current?.focus({ preventScroll: true });
    prevPanel.current = panel;
    return () => clearTimeout(id);
  }, [panel]);

  /* ── dropdown: outside click / Escape ── */
  useEffect(() => {
    if (!ddOpen) return;
    const onDown = (e) => {
      if (ddRef.current && !ddRef.current.contains(e.target)) setDdOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setDdOpen(false);
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [ddOpen]);

  useEffect(() => () => clearTimeout(ddTimer.current), []);

  const openDd = useCallback(() => {
    clearTimeout(ddTimer.current);
    setDdOpen(true);
  }, []);
  const closeDd = useCallback(() => {
    clearTimeout(ddTimer.current);
    ddTimer.current = setTimeout(() => setDdOpen(false), 140);
  }, []);

  const openPanel = useCallback(() => {
    setOpen(false);
    setDdOpen(false);
    setPanel(true);
  }, []);

  const closeMenu = useCallback(() => setOpen(false), []);

  /* ── SEO: structured data for site navigation (+ social profiles for the organization) ── */
  const jsonLd = useMemo(() => {
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    const flat = [];
    LINKS.forEach((l) => {
      flat.push({ name: l.label, url: origin + l.to });
      l.children?.forEach((c) => flat.push({ name: c.label, url: origin + c.to }));
    });

    const graph = flat.map((f) => ({
      "@type": "SiteNavigationElement",
      name: f.name,
      url: f.url,
    }));

    // only real profile links (placeholders "#" and wa.me are skipped)
    const sameAs = SOCIALS.map((s) => s.href).filter(
      (h) => h && h !== "#" && !h.startsWith("https://wa.me")
    );
    if (sameAs.length) {
      graph.push({ "@type": "Organization", "@id": `${origin}/#organization`, name: BRAND, sameAs });
    }

    return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  }, []);

  const isHidden = hidden && !open && !panel;
  const servicesActive = location.pathname.startsWith("/services");
  const telHref = `tel:${(COMPANY.phone || "").replace(/[^\d+]/g, "")}`;

  return (
    <LazyMotion features={domAnimation} strict>
      <style>{STYLES}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />

      <a href="#main" className="skip-link">
        Skip to content
      </a>

      {/* ── FLOATING HEADER: logo (left) + nav pill (right) ── */}
      <m.header
        className="nav-header"
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: isHidden ? -220 : 0, opacity: isHidden ? 0 : 1 }}
        transition={tr(0.45)}
        onFocusCapture={() => setHidden(false)}
        style={{
          position: "fixed",
          top: "calc(clamp(14px, 2.4vw, 32px) + env(safe-area-inset-top, 0px))",
          left: 0,
          right: 0,
          zIndex: 50,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          paddingLeft: "calc(clamp(14px, 3.4vw, 44px) + env(safe-area-inset-left, 0px))",
          paddingRight: "calc(clamp(14px, 3.4vw, 44px) + env(safe-area-inset-right, 0px) + var(--sbw, 0px))",
          pointerEvents: "none",
        }}
      >
        {/* LEFT: logo (bigger, scales with the screen) */}
        <Link
          to="/"
          className="nav-pill-brand"
          aria-label={`${BRAND} home`}
          title={BRAND}
          style={{
            pointerEvents: isHidden ? "none" : "auto",
            display: "flex",
            alignItems: "center",
            textDecoration: "none",
            borderRadius: 12,
            lineHeight: 0,
          }}
        >
          <img
            src={LOGO_SRC}
            alt={BRAND}
            width={104}
            height={104}
            decoding="async"
            fetchPriority="high"
            style={{
              height: "clamp(68px, 8vw, 104px)",
              width: "clamp(68px, 8vw, 104px)",
              flexShrink: 0,
              objectFit: "contain",
              display: "block",
              filter: "drop-shadow(0 4px 14px rgba(0,0,0,0.35))",
            }}
          />
        </Link>

        {/* RIGHT: navigation pill (position: relative so the mega dropdown aligns to its right edge) */}
        <nav
          aria-label="Main"
          className="nav-pill"
          style={{
            position: "relative",
            pointerEvents: isHidden ? "none" : "auto",
            display: "flex",
            alignItems: "center",
            background: "#fff",
            borderRadius: 999,
            boxShadow: shadow(scrolled),
            transition: "box-shadow 0.3s ease",
          }}
        >
          <ul className="nav-links nav-reset">
            {LINKS.map((l) => {
              if (!l.children) {
                const active = location.pathname === l.to;
                return (
                  <li key={l.to}>
                    <Link
                      to={l.to}
                      className={"nav-link" + (active ? " is-active" : "")}
                      aria-current={active ? "page" : undefined}
                    >
                      {l.label}
                    </Link>
                  </li>
                );
              }

              /* Services + mega dropdown (always in the DOM so search engines can see the links) */
              return (
                <li
                  key={l.to}
                  ref={ddRef}
                  style={{ position: "static" }}
                  onMouseEnter={openDd}
                  onMouseLeave={closeDd}
                  onFocus={openDd}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) setDdOpen(false);
                  }}
                >
                  <Link
                    to={l.to}
                    className={"nav-link" + (servicesActive ? " is-active" : "")}
                    aria-haspopup="true"
                    aria-expanded={ddOpen}
                    aria-current={location.pathname === l.to ? "page" : undefined}
                  >
                    {l.label}
                    <Chevron open={ddOpen} />
                  </Link>

                  <m.div
                    aria-hidden={!ddOpen}
                    initial={false}
                    animate={
                      ddOpen
                        ? {
                            clipPath: "inset(0px -80px -120px -80px)",
                            visibility: "visible",
                            transition: tr(0.8, EASE_IN_OUT),
                          }
                        : {
                            clipPath: "inset(0px -80px 640px -80px)",
                            transition: tr(0.38, EASE_IN_OUT),
                            transitionEnd: { visibility: "hidden" },
                          }
                    }
                    style={{
                      position: "absolute",
                      top: "100%",
                      right: 0,
                      paddingTop: 18, // invisible hover bridge
                      width: "min(840px, calc(100vw - 32px))",
                      visibility: "hidden",
                      clipPath: "inset(0px -80px 640px -80px)",
                      pointerEvents: ddOpen ? "auto" : "none",
                    }}
                  >
                    <ServicesMega open={ddOpen} tr={tr} onNavigate={() => setDdOpen(false)} />
                  </m.div>
                </li>
              );
            })}
          </ul>

          {/* THE one menu button on phones + tablets: opens links, services, socials, contact and CTA */}
          <m.button
            ref={menuBtnRef}
            type="button"
            className="nav-pill-btn nav-menu-btn"
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-controls="mobile-menu"
            aria-expanded={open}
            onClick={() => {
              setMobServices(false);
              setOpen(true);
            }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="nav-menu-label">Menu</span>
            <span aria-hidden="true" style={{ display: "flex", flexDirection: "column", gap: 5 }}>
              <span style={{ display: "block", height: 1.8, width: 20, borderRadius: 2, background: "#fff" }} />
              <span style={{ display: "block", height: 1.8, width: 20, borderRadius: 2, background: "#fff" }} />
            </span>
          </m.button>

          {/* Dots icon (desktop only): opens the contact / social side panel */}
          <m.button
            ref={dotsBtnRef}
            type="button"
            className="nav-dots-btn"
            aria-label="Open contact panel"
            aria-haspopup="dialog"
            aria-expanded={panel}
            onClick={openPanel}
            whileTap={{ scale: 0.92 }}
          >
            <span className="dots-grid" aria-hidden="true">
              {Array.from({ length: 9 }).map((_, i) => (
                <i key={i} />
              ))}
            </span>
          </m.button>
        </nav>
      </m.header>

      {/* ── FULLSCREEN MENU (phones / tablets): everything in one place ── */}
      <AnimatePresence>
        {open && (
          <m.div
            key="menu"
            id="mobile-menu"
            ref={menuRef}
            className="menu-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={tr(0.55, EASE_IN_OUT)}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 60,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 8,
              background: "#0a0a0a",
              color: "#F4EFE6",
              padding:
                "calc(18px + env(safe-area-inset-top, 0px)) clamp(20px, 4vw, 40px) calc(18px + env(safe-area-inset-bottom, 0px))",
              overflowY: "auto",
            }}
          >
            {/* top: wordmark + close */}
            <m.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={tr(0.4, EASE, 0.3)}
              style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}
            >
              <Link to="/" className="wordmark" style={{ color: "#F4EFE6" }} onClick={closeMenu}>
                {BRAND}
              </Link>

              <m.button
                ref={menuCloseRef}
                type="button"
                className="menu-close"
                aria-label="Close menu"
                onClick={closeMenu}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                transition={tr(0.38, EASE, 0.42)}
                whileHover={{ rotate: 90, scale: 1.1, backgroundColor: "rgba(255,255,255,0.08)" }}
                whileTap={{ scale: 0.85 }}
              >
                ×
              </m.button>
            </m.div>

            <nav aria-label="Site menu" style={{ flex: 1, display: "flex", alignItems: "center", padding: "12px 0" }}>
              <ul
                className="menu-grid nav-reset"
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "0 clamp(24px, 6vw, 80px)",
                  width: "100%",
                  alignItems: "start",
                }}
              >
                {LINKS.map((l, i) => (
                  <m.li
                    key={l.to}
                    className="menu-item"
                    initial={{ y: 28, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={tr(0.45, EASE, 0.14 + i * 0.05)}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "clamp(8px, 1.3vh, 16px) 0",
                        gap: 12,
                      }}
                    >
                      <Link
                        to={l.to}
                        onClick={closeMenu}
                        style={{ flex: 1, textDecoration: "none", color: "inherit" }}
                      >
                        <span className="menu-link-text">{l.label}</span>
                      </Link>

                      {l.children ? (
                        <button
                          type="button"
                          className="menu-toggle"
                          aria-label={mobServices ? "Collapse services" : "Expand services"}
                          aria-expanded={mobServices}
                          onClick={() => setMobServices((v) => !v)}
                        >
                          <span
                            aria-hidden="true"
                            style={{ transition: "transform .3s ease", transform: mobServices ? "rotate(45deg)" : "none" }}
                          >
                            +
                          </span>
                        </button>
                      ) : (
                        <span className="menu-num" aria-hidden="true">{l.num}</span>
                      )}
                    </div>

                    {l.children && (
                      <AnimatePresence initial={false}>
                        {mobServices && (
                          <m.div
                            key="sub"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={tr(0.4)}
                            style={{ overflow: "hidden" }}
                          >
                            <MobileServiceList tr={tr} onNavigate={closeMenu} />
                          </m.div>
                        )}
                      </AnimatePresence>
                    )}
                  </m.li>
                ))}
              </ul>
            </nav>

            {/* bottom: socials + contact + Start a Project (all the details of the dots panel live here on mobile) */}
            <m.div
              className="menu-foot"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={tr(0.44, EASE, 0.5)}
            >
              <div className="menu-foot-info">
                <ul className="menu-social nav-reset" aria-label="Social media">
                  {SOCIALS.map((s) => {
                    const real = s.href && s.href !== "#";
                    return (
                      <li key={s.label}>
                        <a
                          href={s.href}
                          {...(real ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          aria-label={real ? `${s.label} (opens in a new tab)` : s.label}
                        >
                          <Icon name={s.icon} size={18} />
                        </a>
                      </li>
                    );
                  })}
                </ul>

                <div className="menu-contact">
                  <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
                  <a href={telHref}>{COMPANY.phone}</a>
                </div>
              </div>

              <button
                type="button"
                className="menu-cta"
                onClick={() => {
                  setOpen(false);
                  onContact?.();
                }}
              >
                Start a Project
                <span className="menu-cta-arrow" aria-hidden="true">↗</span>
              </button>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>

      {/* ── RIGHT SIDE PANEL (desktop dots icon) ── */}
      <AnimatePresence>
        {panel && (
          <>
            <m.div
              key="sp-backdrop"
              className="sp-backdrop"
              aria-hidden="true"
              onClick={() => setPanel(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={tr(0.45, "easeOut")}
              style={{ position: "fixed", inset: 0, zIndex: 70 }}
            />

            <m.aside
              key="sp"
              ref={panelRef}
              className="sp-panel"
              role="dialog"
              aria-modal="true"
              aria-label="Contact and social links"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={tr(0.65, EASE_IN_OUT)}
              style={{
                position: "fixed",
                top: 0,
                right: 0,
                bottom: 0,
                zIndex: 71,
                width: "min(460px, 100vw)",
                background: "#fafaf8",
                color: "#0a0a0a",
                display: "flex",
                flexDirection: "column",
                padding: "clamp(20px, 3vh, 30px) clamp(22px, 4vw, 40px)",
                overflowY: "auto",
                boxShadow: "-30px 0 80px rgba(0,0,0,0.35)",
              }}
            >
              {/* lime accent edge */}
              <m.span
                aria-hidden="true"
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={tr(0.8, EASE, 0.35)}
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: 4,
                  background: LIME,
                  transformOrigin: "top",
                }}
              />

              {/* top: wordmark + close */}
              <m.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={tr(0.4, EASE, 0.3)}
                style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}
              >
                <Link to="/" className="wordmark" style={{ color: "#0a0a0a" }} onClick={() => setPanel(false)}>
                  {BRAND}
                </Link>
                <m.button
                  ref={panelCloseRef}
                  type="button"
                  className="sp-close"
                  aria-label="Close panel"
                  onClick={() => setPanel(false)}
                  whileHover={{ rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  ×
                </m.button>
              </m.div>

              {/* headline */}
              <m.p
                className="sp-headline"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={tr(0.6, EASE, 0.42)}
                style={{
                  margin: "clamp(24px, 6vh, 64px) 0 0",
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontStyle: "italic",
                  fontWeight: 700,
                  fontSize: "clamp(32px, 8vw, 48px)",
                  lineHeight: 1.05,
                  letterSpacing: "-0.02em",
                }}
              >
                Let's build something people remember.
              </m.p>

              {/* socials */}
              <ul
                className="nav-reset"
                aria-label="Social media"
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  padding: "clamp(14px, 4vh, 40px) 0",
                }}
              >
                {SOCIALS.map((s, i) => (
                  <m.li
                    key={s.label}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={tr(0.55, EASE, 0.5 + i * 0.07)}
                  >
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sp-social"
                      aria-label={`${s.label} (opens in a new tab)`}
                    >
                      <span className="sp-social-ic">
                        <Icon name={s.icon} size={19} />
                      </span>
                      {s.label}
                      <span className="sp-social-arrow" aria-hidden="true">↗</span>
                    </a>
                  </m.li>
                ))}
              </ul>

              {/* bottom: contact + CTA */}
              <m.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={tr(0.55, EASE, 0.85)}
                style={{ borderTop: "1px solid rgba(10,10,10,0.12)", paddingTop: 20 }}
              >
                <a
                  href={telHref}
                  className="sp-contact-link"
                  style={{
                    display: "block",
                    fontFamily: "'Inter', system-ui, sans-serif",
                    fontSize: "clamp(20px, 5.4vw, 26px)",
                    fontWeight: 600,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {COMPANY.phone}
                </a>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="sp-contact-link"
                  style={{
                    display: "block",
                    marginTop: 6,
                    marginBottom: 18,
                    fontFamily: "'Inter', system-ui, sans-serif",
                    fontSize: 15,
                    color: "#6b6b66",
                    wordBreak: "break-all",
                  }}
                >
                  {COMPANY.email}
                </a>

                <button
                  type="button"
                  className="sp-cta"
                  onClick={() => {
                    setPanel(false);
                    onContact?.();
                  }}
                >
                  Start a Project
                  <span className="sp-cta-arrow" aria-hidden="true">↗</span>
                </button>
              </m.div>
            </m.aside>
          </>
        )}
      </AnimatePresence>
    </LazyMotion>
  );
}