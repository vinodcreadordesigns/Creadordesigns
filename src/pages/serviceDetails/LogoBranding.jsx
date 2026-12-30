import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];
const SHOW_CASES = false; // keep false until real case study content is added
const HERO_BG = "/images/logo-branding-hero-bg.jpg"; // 1920x1080, under 300 KB
const PROCESS_IMG = "/services/how-we-work.png";
const SITE_URL = ""; // your live domain, e.g. "https://www.yourdomain.com"
const PATH = "/services/logo-branding";
const TITLE = "Logo & Brand Identity Design Agency in India | Creador";
const DESC =
  "Logo, brand identity and brand guidelines for growing and multi-product companies. Pune-based, working pan-India. Request a Brand Audit.";

const DELIVERABLES = [
  { t: "Brand audit & competitor review", d: "A clear picture of where your brand stands today.", icon: "◎", w: "w2" },
  { t: "Brand strategy summary", d: "Positioning, audience and personality.", icon: "✦" },
  { t: "Logo suite", d: "Primary, secondary, icon, monochrome and responsive versions.", icon: "◐" },
  { t: "Colour, type & graphic system", d: "The building blocks of your visual language.", icon: "❖" },
  { t: "Brand architecture", d: "How master brand, sub-brands and ranges relate.", icon: "⌬" },
  { t: "Brand guidelines document", d: "Digital, with usage rules and examples.", icon: "▤", w: "w2" },
  { t: "Master files & templates", d: "Print and digital files, stationery and social templates.", icon: "⧉", w: "w2" },
];

const PROCESS = [
  { t: "Discover", d: "Stakeholder interviews, market and shelf review, audit of current assets." },
  { t: "Define", d: "Positioning, naming logic and brand architecture." },
  { t: "Design", d: "Concept routes, refinement and application tests on real products and channels." },
  { t: "Document", d: "Brand guidelines your teams and vendors can follow." },
  { t: "Deploy", d: "Rollout support across packaging, website, marketing and sales material." },
];

const INDUSTRIES = [
  ["FMCG & Food", "🍦"], ["Pet Nutrition", "🐾"], ["Agriculture Inputs", "🌾"], ["Pharma", "💊"],
  ["Health & Wellness", "🌿"], ["Electronics", "🔌"], ["Engineering & Industrial", "⚙️"],
  ["Machinery & Fabrication", "🏭"], ["EPC Contractors", "🏗️"], ["Construction Chemicals", "🧪"],
  ["Distribution Groups", "🚚"],
];

const GUIDE_ITEMS = [
  "Logo usage and clear-space rules",
  "Colour values for print and screen",
  "Typography",
  "Imagery and iconography",
  "Packaging and layout principles",
  "Do and do-not examples",
  "Quick-start page for new vendors",
];

/* TODO: replace placeholders with verified details (confirm client permission) */
const CASES = [
  {
    client: "Classic Ice Cream", industry: "[INDUSTRY]", services: "[Identity, brand guidelines]",
    scope: "[80+ products]", challenge: "[2 sentences about the challenge]",
    did: "[3 to 4 sentences about what we did]", result: "[Verified result only]", link: "/projects",
  },
  {
    client: "Orange Pet Nutrition", industry: "[INDUSTRY]", services: "[Services delivered]",
    scope: "[Scope]", challenge: "[2 sentences about the challenge]",
    did: "[3 to 4 sentences about what we did]", result: "[Verified result only]", link: "/projects",
  },
];

const FAQS = [
  { q: "How long does a branding project take?", a: "It depends on scope and the number of stakeholders. We share a clear timeline after the brand audit." },
  { q: "Do you redesign an existing brand or only create new ones?", a: "Both. For established brands we protect recognisable equity and modernise the system." },
  { q: "Can you create brand guidelines for a brand we already have?", a: "Yes. We audit current usage, fix inconsistencies and document the rules." },
  { q: "Do you work with companies outside Pune?", a: "Yes. We work with businesses across India, in person and remotely." },
  { q: "How much does branding cost in India?", a: "It depends on the number of deliverables, the depth of strategy, and how many brands or products the system must cover. A logo-only project and a full identity with guidelines for a large portfolio are very different scopes. We share a fixed quote after the brand audit." },
  { q: "What is the difference between a logo and a brand identity?", a: "A logo is one mark. A brand identity is the full system around it: colours, typography, imagery, tone of voice and usage rules, so your brand looks the same everywhere." },
  { q: "What is the difference between a branding agency and a design studio?", a: "A branding agency decides what the brand stands for and how it is organised, then designs it. A design studio usually starts from a brief someone else has written. We do both strategy and design." },
  { q: "Do you handle both digital and offline branding?", a: "Yes. We apply the identity to packaging, print, signage, your website and social media, so everything matches." },
];

const RELATED = [
  { label: "Packaging Design", to: "/services/packaging-design" },
  { label: "Marketing Materials", to: "/services/marketing-materials" },
  { label: "Website Development", to: "/services/website-development" },
];

const STYLES = `
.lb { --brand: #15462a; --mint: #8fd3a8; --tint: #e3efe8; --ink: #0b0b0b; --cream: #F4EFE6;
  font-family: 'Inter', 'Helvetica Neue', Arial, sans-serif; color: #0a0a0a; overflow-x: clip; }
.lb *, .lb *::before, .lb *::after { box-sizing: border-box; }
.lb img { max-width: 100%; }
.lb h1, .lb h2, .lb h3 { margin: 0; overflow-wrap: anywhere; }
.lb-display { font-weight: 700; letter-spacing: -0.025em; line-height: 1.05; }
.lb-accent { font-family: 'Playfair Display', 'Times New Roman', serif; font-style: italic; font-weight: 400; letter-spacing: 0; color: var(--brand); }
.lb-dark .lb-accent, .lb-cta .lb-accent { color: var(--mint); }
.lb-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

.lb-wrap { max-width: 1400px; margin: 0 auto; padding: 0 clamp(24px, 4vw, 48px); }
.lb-sec { padding: clamp(64px, 8vw, 120px) 0; }
.lb-tight { padding: clamp(36px, 4.5vw, 64px) 0 clamp(48px, 6vw, 80px); }
.lb-h2 { font-size: clamp(2rem, 4.4vw, 3.8rem); margin-bottom: 20px !important; }
.lb-p { font-size: clamp(16px, 1.2vw, 18px); line-height: 1.7; color: #525252; max-width: 640px; margin: 0 0 16px; }
.lb-p:last-child { margin-bottom: 0; }

.lb-btn { display: inline-flex; align-items: center; gap: 12px; text-decoration: none; background: var(--brand); color: #fff; font: 600 15px 'Inter', sans-serif; padding: 8px 8px 8px 26px; border-radius: 999px; transition: transform .3s ease; }
.lb-btn:hover { transform: scale(1.03); }
.lb-btn-ic { height: 42px; width: 42px; border-radius: 50%; background: #fff; color: var(--brand); display: grid; place-items: center; font-size: 17px; transition: transform .35s ease; }
.lb-btn:hover .lb-btn-ic { transform: translateX(2px) rotate(45deg); }
.lb-btn-ghost { display: inline-flex; align-items: center; text-decoration: none; font-weight: 500; font-size: 15px; padding: 0 26px; height: 58px; border-radius: 999px; transition: all .25s ease; }
.lb a:focus-visible, .lb button:focus-visible { outline: 2px solid var(--brand); outline-offset: 3px; }
.lb .lb-dark a:focus-visible, .lb .lb-cta a:focus-visible { outline-color: var(--mint); }

/* hero */
.lb-hero { position: relative; isolation: isolate; overflow: hidden; background: #fff; padding: clamp(130px, 14vw, 190px) 0 clamp(56px, 7vw, 96px); min-height: clamp(560px, 80vh, 820px); display: flex; align-items: center; }
.lb-hero-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: right center; z-index: -1; }
.lb-hero::before { content: ''; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(90deg, rgba(255,255,255,.96) 0%, rgba(255,255,255,.85) 40%, rgba(255,255,255,0) 80%); }
.lb-hero .lb-wrap { position: relative; width: 100%; }
.lb-hero-content { max-width: 680px; }
.lb-crumb { font-size: 13px; letter-spacing: 0.08em; color: #737373; margin-bottom: 26px; }
.lb-crumb a { color: inherit; text-decoration: none; }
.lb-crumb a:hover { color: var(--brand); }
.lb-hero h1 { font-size: clamp(2.5rem, 5vw, 4.8rem); }
.lb-hero-p { max-width: 600px; font-size: clamp(16px, 1.3vw, 19px); line-height: 1.7; color: #404040; margin: 26px 0 38px; }
.lb-hero-cta { display: flex; flex-wrap: wrap; gap: 14px; align-items: center; }
.lb-hero .lb-btn-ghost { color: #0a0a0a; border: 1px solid rgba(10,10,10,.2); background: rgba(255,255,255,.6); }
.lb-hero .lb-btn-ghost:hover { background: var(--ink); color: #fff; }

/* sections */
.lb-two, .lb-split { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(32px, 6vw, 96px); align-items: start; }
.lb-split { grid-template-columns: .8fr 1.2fr; }
.lb-sticky { position: sticky; top: 120px; }
.lb-dark { background: var(--ink); color: var(--cream); }
.lb-dark .lb-p { color: rgba(244,239,230,.65); }
.lb-side h3 { font-weight: 300; font-size: clamp(1.5rem, 2.6vw, 2.2rem); line-height: 1.15; margin-bottom: 16px; }
.lb-side h3 strong { font-weight: 700; }

.lb-steps { list-style: none; padding: 0; margin: 0; }
.lb-step { display: grid; grid-template-columns: 84px 1fr; gap: 20px; padding: 28px 0; border-top: 1px solid rgba(255,255,255,.1); }
.lb-step:last-child { border-bottom: 1px solid rgba(255,255,255,.1); }
.lb-step-n { font: italic 52px/1 'Playfair Display', serif; color: var(--mint); }
.lb-step h3 { font-size: 24px; margin-bottom: 6px; }
.lb-step p { margin: 0; color: rgba(244,239,230,.6); line-height: 1.6; max-width: 600px; }
.lb-process-img { margin-top: 32px; max-width: 460px; }
.lb-process-img img { display: block; width: 100%; height: auto; }

.lb-guide-list { list-style: none; padding: 0; margin: 0; }
.lb-guide-list li { display: flex; gap: 14px; align-items: center; padding: 17px 0; border-bottom: 1px solid rgba(10,10,10,.1); font-weight: 500; color: #262626; }
.lb-guide-list span { height: 26px; width: 26px; border-radius: 50%; background: var(--tint); color: var(--brand); display: grid; place-items: center; font-size: 12px; font-weight: 700; flex-shrink: 0; }

.lb-cases { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: 40px; }
.lb-case { background: var(--ink); color: var(--cream); border-radius: 28px; padding: clamp(26px, 3vw, 40px); display: flex; flex-direction: column; gap: 16px; }
.lb-case h3 { font-size: 28px; }
.lb-case dl { margin: 0; display: grid; gap: 12px; font-size: 14.5px; line-height: 1.55; }
.lb-case dt, .lb-link { color: var(--mint); font-weight: 600; }
.lb-case dd { margin: 2px 0 0; color: rgba(244,239,230,.75); }
.lb-link { text-decoration: none; margin-top: auto; }

.lb-faq { border-top: 1px solid rgba(10,10,10,.12); }
.lb-faq-item { border-bottom: 1px solid rgba(10,10,10,.12); }
.lb-faq-q { width: 100%; display: flex; justify-content: space-between; align-items: center; gap: 16px; text-align: left; background: none; border: 0; cursor: pointer; padding: 24px 0; font: 600 17px 'Inter', sans-serif; color: #0a0a0a; }
.lb-faq-ic { height: 36px; width: 36px; flex-shrink: 0; border-radius: 50%; border: 1px solid rgba(10,10,10,.2); display: grid; place-items: center; font-size: 20px; transition: transform .3s ease, background .2s ease; }
.lb-faq-q[aria-expanded="true"] .lb-faq-ic { transform: rotate(45deg); background: var(--brand); color: #fff; }
.lb-faq-a { overflow: hidden; }
.lb-faq-a p { margin: 0 0 24px; line-height: 1.7; color: #525252; max-width: 720px; }

.lb-cta { background: var(--ink); color: #fff; border-radius: 32px; padding: clamp(40px, 7vw, 96px) clamp(24px, 5vw, 64px); text-align: center; }
.lb-cta .lb-btn { box-shadow: 0 0 0 1px var(--mint); }
.lb-rel { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 10px; margin-top: 28px; }
.lb-rel a { color: var(--cream); text-decoration: none; padding: 10px 18px; border-radius: 999px; border: 1px solid rgba(255,255,255,.2); font-size: 14px; }
.lb-rel a:hover { background: var(--brand); border-color: var(--mint); }

/* deliverables */
.lb-bento-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; margin-top: 44px; }
.lb-bento { --mx: 50%; --my: 50%; position: relative; overflow: hidden; isolation: isolate; min-height: 250px; background: var(--ink); color: var(--cream); border-radius: 28px; padding: 30px; display: flex; flex-direction: column; justify-content: flex-end; border: 1px solid rgba(255,255,255,.1); }
.lb-bento.w2 { grid-column: span 2; }
.lb-bento::before { content: ''; position: absolute; inset: 0; z-index: -1; opacity: 0; transition: opacity .35s; background: radial-gradient(380px circle at var(--mx) var(--my), rgba(143,211,168,.2), transparent 60%); }
.lb-bento-n { position: absolute; top: 14px; right: 24px; font: italic 96px/1 'Playfair Display', serif; color: transparent; -webkit-text-stroke: 1px rgba(255,255,255,.14); }
.lb-bento-ic { position: absolute; top: 28px; left: 30px; height: 56px; width: 56px; border-radius: 18px; display: grid; place-items: center; font-size: 26px; background: var(--brand); color: #fff; animation: lbFloat 4s ease-in-out infinite; }
.lb-bento h3 { font-size: 21px; margin-bottom: 8px; }
.lb-bento p { margin: 0; font-size: 15px; line-height: 1.6; color: rgba(244,239,230,.6); max-width: 420px; }
.lb-bento-cta { background: var(--brand); color: #fff; justify-content: space-between; align-items: flex-start; }
.lb-bento-cta h3 { font-size: clamp(1.5rem, 2.6vw, 2.2rem); max-width: 360px; }
.lb-bento-cta .lb-btn { background: var(--ink); }
@keyframes lbFloat { 50% { transform: translateY(-8px) rotate(6deg); } }
@media (hover: hover) {
  .lb-bento:hover { border-color: var(--mint); }
  .lb-bento:hover::before { opacity: 1; }
}

/* industries */
.lb-marq { overflow: hidden; margin-top: 44px; -webkit-mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent); mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent); }
.lb-marq-track { display: flex; gap: 14px; width: max-content; margin-bottom: 14px; padding-right: 14px; animation: lbMarq 38s linear infinite; }
.lb-marq-track.rev { animation-direction: reverse; animation-duration: 46s; }
.lb-marq-chip { display: inline-flex; gap: 10px; white-space: nowrap; padding: 16px 28px; border-radius: 999px; background: var(--ink); color: var(--cream); font-weight: 500; font-size: 17px; }
.lb-marq-chip.alt { background: var(--tint); color: var(--brand); }
@keyframes lbMarq { to { transform: translateX(-50%); } }

@media (prefers-reduced-motion: reduce) { .lb-marq-track, .lb-bento-ic { animation: none; } }
@media (max-width: 1100px) { .lb-bento-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 900px) {
  .lb-hero { padding-top: 118px; min-height: 0; }
  .lb-hero-img { object-position: 70% center; }
  .lb-hero::before { background: rgba(255,255,255,.88); }
  .lb-two, .lb-split, .lb-cases { grid-template-columns: 1fr; }
  .lb-sticky { position: static; }
  .lb-step { grid-template-columns: 56px 1fr; gap: 14px; }
  .lb-step-n { font-size: 38px; }
}
@media (max-width: 600px) {
  .lb-sec { padding: 56px 0; }
  .lb-bento-grid { grid-template-columns: 1fr; gap: 14px; margin-top: 32px; }
  .lb-bento.w2 { grid-column: span 1; }
  .lb-bento { min-height: 210px; padding: 24px; border-radius: 22px; }
  .lb-bento-n { font-size: 72px; }
  .lb-bento-ic { top: 22px; left: 24px; height: 48px; width: 48px; font-size: 22px; }
  .lb-marq-chip { padding: 12px 20px; font-size: 15px; }
  .lb-process-img { max-width: 360px; }
  .lb-cta, .lb-case { border-radius: 24px; }
  .lb-faq-q { font-size: 16px; padding: 20px 0; }
}
@media (max-width: 380px) {
  .lb-btn { padding-left: 20px; font-size: 14px; }
  .lb-step { grid-template-columns: 44px 1fr; }
}

/* original effects */
.lb-bento { transition: transform .45s cubic-bezier(.22,1,.36,1), border-color .4s; }
.lb-bento::after { content: ''; position: absolute; z-index: -2; right: -60px; top: -60px; height: 200px; width: 200px; border-radius: 50%; background: #2f8f55; opacity: .25; filter: blur(60px); animation: lbBlob 7s ease-in-out infinite alternate; }
.lb-bento-cta::after { background: #fff; opacity: .15; }
.lb-bento-n { transition: -webkit-text-stroke-color .4s; }
@keyframes lbBlob { to { transform: translate(-40px, 50px) scale(1.4); } }
@media (hover: hover) {
  .lb-bento:hover { transform: translateY(-8px) scale(1.01); }
  .lb-bento:hover .lb-bento-n { -webkit-text-stroke-color: #8fd3a8; }
}
@media (hover: none) { .lb-btn:hover { transform: none; } }
.lb-cta { position: relative; overflow: hidden; }
.lb-cta::before { content: ''; position: absolute; left: -64px; top: -96px; height: 280px; width: 280px; border-radius: 50%; background: #2f8f55; opacity: .3; filter: blur(64px); pointer-events: none; }
.lb-cta > * { position: relative; }
.lb-rel a { transition: all .2s; }
.lb-case { border: 1px solid rgba(143,211,168,.25); }
.lb-case dt { font-size: 11px; letter-spacing: .14em; text-transform: uppercase; }
.lb-link:hover { text-decoration: underline; }
@media (prefers-reduced-motion: reduce) { .lb-bento::after { animation: none; } }
@media (max-width: 600px) {
  .lb-hero-cta { width: 100%; }
  .lb-btn-ghost { height: 52px; padding: 0 22px; }
  .lb-rel a { padding: 9px 14px; font-size: 13px; }
}
@media (max-width: 380px) { .lb-btn-ic { height: 38px; width: 38px; } }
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

function Heading({ children, accent }) {
  return (
    <h2 className="lb-display lb-h2">
      {children} <em className="lb-accent">{accent}</em>
    </h2>
  );
}

function BentoCard({ item, i }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <Reveal delay={(i % 4) * 0.07} className={`lb-bento ${item.w || ""}`} onMouseMove={onMove}>
      <span className="lb-bento-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
      <span className="lb-bento-ic" aria-hidden="true" style={{ animationDelay: `${i * 0.3}s` }}>{item.icon}</span>
      <h3>{item.t}</h3>
      <p>{item.d}</p>
    </Reveal>
  );
}

function MarqueeRow({ reverse }) {
  const list = reverse ? [...INDUSTRIES].reverse() : INDUSTRIES;
  return (
    <div className={`lb-marq-track ${reverse ? "rev" : ""}`} aria-hidden="true">
      {[...list, ...list].map(([name, icon], k) => (
        <span key={k} className={`lb-marq-chip ${reverse ? "alt" : ""}`}>
          <span>{icon}</span>{name}
        </span>
      ))}
    </div>
  );
}

function CtaButton({ children = "Request a Brand Audit" }) {
  return (
    <Link to="/contact" className="lb-btn">
      {children}
      <span className="lb-btn-ic" aria-hidden="true">↗</span>
    </Link>
  );
}

function FaqItem({ q, a, open, onToggle, id }) {
  return (
    <div className="lb-faq-item">
      <h3>
        <button type="button" className="lb-faq-q" aria-expanded={open} aria-controls={id} onClick={onToggle}>
          {q}
          <span className="lb-faq-ic" aria-hidden="true">+</span>
        </button>
      </h3>
      <motion.div
        id={id}
        role="region"
        className="lb-faq-a"
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.35, ease: EASE }}
      >
        <p>{a}</p>
      </motion.div>
    </div>
  );
}

function useSeo() {
  useEffect(() => {
    const base = SITE_URL || window.location.origin;
    const prevTitle = document.title;
    document.title = TITLE;

    const tags = [
      ["meta", "name", "description", "content", DESC],
      ["link", "rel", "canonical", "href", base + PATH],
      ["meta", "property", "og:type", "content", "website"],
      ["meta", "property", "og:title", "content", TITLE],
      ["meta", "property", "og:description", "content", DESC],
      ["meta", "property", "og:url", "content", base + PATH],
      ["meta", "property", "og:image", "content", base + HERO_BG],
      ["meta", "name", "twitter:card", "content", "summary_large_image"],
    ];

    const undo = tags.map(([tag, key, id, attr, value]) => {
      let el = document.head.querySelector(`${tag}[${key}="${id}"]`);
      const created = !el;
      if (created) {
        el = document.createElement(tag);
        el.setAttribute(key, id);
        document.head.appendChild(el);
      }
      const prev = el.getAttribute(attr);
      el.setAttribute(attr, value);
      return () => {
        if (created) el.remove();
        else if (prev !== null) el.setAttribute(attr, prev);
      };
    });

    return () => {
      document.title = prevTitle;
      undo.forEach((fn) => fn());
    };
  }, []);
}

export default function LogoBranding() {
  const [openFaq, setOpenFaq] = useState(0);
  useSeo();

  const origin = SITE_URL || (typeof window !== "undefined" ? window.location.origin : "");
  const crumbs = [["Home", "/"], ["Services", "/services"], ["Logo & Branding", PATH]];
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "Brand Identity & Logo Design",
        serviceType: "Branding and logo design",
        provider: { "@type": "Organization", name: "Creador Designs" },
        areaServed: "India",
        description: DESC,
        url: origin + PATH,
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
        itemListElement: crumbs.map(([name, path], i) => ({
          "@type": "ListItem", position: i + 1, name, item: origin + path,
        })),
      },
    ],
  });

  return (
    <div className="lb">
      <style>{STYLES}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />

      <section className="lb-hero">
        <img className="lb-hero-img" src={HERO_BG} alt="" width="1920" height="1080" {...{ fetchpriority: "high" }} />
        <div className="lb-wrap">
          <div className="lb-hero-content">
            <nav aria-label="Breadcrumb" className="lb-crumb">
              <Link to="/">Home</Link> / <Link to="/services">Services</Link> / Logo &amp; Branding
            </nav>
            <h1 className="lb-display">
              Brand Identity and Logo Design for Companies Built to <em className="lb-accent">Scale</em>
            </h1>
            <p className="lb-hero-p">
              Creador Designs is a Pune-based branding agency that creates logos, brand identities and brand
              guidelines for companies across India. We build identity systems that stay consistent across every
              product, every team and every channel.
            </p>
            <div className="lb-hero-cta">
              <CtaButton />
              <a href="#process" className="lb-btn-ghost">See our process</a>
            </div>
          </div>
        </div>
      </section>

      <section className="lb-dark lb-tight">
        <div className="lb-wrap lb-two">
          <Reveal>
            <Heading accent="include?">What does a brand identity</Heading>
            <p className="lb-p">
              A brand identity is the full visual and verbal system that makes your company recognisable: logo, colour
              palette, typography, imagery style, tone of voice, and the rules for using them. A logo is one part. The
              system is what keeps your brand consistent when many people and many products are involved.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="lb-side">
            <h3 className="lb-display">
              Why large portfolios need a brand system, <strong>not just a logo</strong>
            </h3>
            <p className="lb-p">
              Companies with many products, sub-brands or distributed brands run into the same problems: packs that
              look unrelated, teams that interpret the brand differently, and agencies that redesign from scratch each
              time. We solve this by designing the brand architecture first: how the master brand, sub-brands and
              product ranges relate to each other. Then we design the identity to fit it.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="lb-sec">
        <div className="lb-wrap">
          <Reveal><Heading accent="receive">What you</Heading></Reveal>
          <div className="lb-bento-grid">
            {DELIVERABLES.map((d, i) => <BentoCard key={d.t} item={d} i={i} />)}
            <Reveal delay={0.21} className="lb-bento lb-bento-cta w2">
              <h3>Start with a brand audit</h3>
              <CtaButton>Get started</CtaButton>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="lb-sec lb-dark" id="process">
        <div className="lb-wrap lb-split">
          <Reveal className="lb-sticky">
            <Heading accent="process">Our branding</Heading>
            <p className="lb-p">Five clear stages, from first conversation to rollout across every channel.</p>
            <div className="lb-process-img">
              <img
                src={PROCESS_IMG}
                alt="Our five-stage branding process"
                loading="lazy"
                decoding="async"
                onError={(e) => { e.currentTarget.style.display = "none"; }}
              />
            </div>
          </Reveal>
          <ol className="lb-steps">
            {PROCESS.map((p, i) => (
              <Reveal as="li" key={p.t} delay={i * 0.05} className="lb-step">
                <span className="lb-step-n">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{p.t}</h3>
                  <p>{p.d}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="lb-sec" style={{ paddingBottom: 0 }}>
        <div className="lb-wrap">
          <Reveal>
            <Heading accent="work in">Industries we</Heading>
            <p className="lb-p">
              We also brand distribution groups that carry multiple third-party brands alongside their own.
            </p>
          </Reveal>
        </div>
        <ul className="lb-sr">
          {INDUSTRIES.map(([name]) => <li key={name}>{name}</li>)}
        </ul>
        <div className="lb-marq">
          <MarqueeRow />
          <MarqueeRow reverse />
        </div>
      </section>

      {SHOW_CASES && (
        <section className="lb-sec" style={{ paddingTop: 0 }}>
          <div className="lb-wrap">
            <Reveal><Heading accent="studies">Branding case</Heading></Reveal>
            <div className="lb-cases">
              {CASES.map((c, i) => (
                <Reveal key={c.client} delay={i * 0.1} className="lb-case">
                  <h3>{c.client}</h3>
                  <dl>
                    <div><dt>Industry</dt><dd>{c.industry}</dd></div>
                    <div><dt>Services delivered</dt><dd>{c.services}</dd></div>
                    <div><dt>Scope</dt><dd>{c.scope}</dd></div>
                    <div><dt>Challenge</dt><dd>{c.challenge}</dd></div>
                    <div><dt>What we did</dt><dd>{c.did}</dd></div>
                    <div><dt>Result</dt><dd>{c.result}</dd></div>
                  </dl>
                  <Link to={c.link} className="lb-link">View case study ↗</Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="lb-sec" style={{ paddingTop: 0 }}>
        <div className="lb-wrap lb-split">
          <Reveal className="lb-sticky">
            <Heading accent="questions">Frequently asked</Heading>
            <p className="lb-p">Can’t find your answer? Ask us directly and we will reply quickly.</p>
          </Reveal>
          <div className="lb-faq">
            {FAQS.map((f, i) => (
              <FaqItem
                key={f.q}
                id={`lb-faq-${i}`}
                q={f.q}
                a={f.a}
                open={openFaq === i}
                onToggle={() => setOpenFaq(openFaq === i ? -1 : i)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="lb-sec" style={{ paddingTop: 0 }}>
        <div className="lb-wrap lb-two">
          <Reveal>
            <Heading accent="guidelines?">What is inside our brand</Heading>
            <p className="lb-p">
              A working document your teams and vendors actually use. Updating it as the company grows is part of how
              we work.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="lb-guide-list">
              {GUIDE_ITEMS.map((g) => (
                <li key={g}><span aria-hidden="true">✓</span>{g}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section style={{ paddingBottom: "clamp(56px, 8vw, 100px)" }}>
        <div className="lb-wrap">
          <Reveal className="lb-cta">
            <h2 className="lb-display" style={{ fontSize: "clamp(2rem, 4.6vw, 3.8rem)", marginBottom: 14 }}>
              Ready to bring order to your <em className="lb-accent">brand?</em>
            </h2>
            <p style={{ opacity: 0.65, margin: "0 auto 30px", maxWidth: 520, lineHeight: 1.6 }}>
              Start with a brand audit. We will show you where your brand is consistent, where it is not, and what to
              fix first.
            </p>
            <CtaButton />
            <div className="lb-rel">
              <span style={{ opacity: 0.55, fontSize: 14 }}>Also see:</span>
              {RELATED.map((r) => <Link key={r.to} to={r.to}>{r.label}</Link>)}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}