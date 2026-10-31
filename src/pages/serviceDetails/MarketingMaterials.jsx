import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const LIME = "#a3e635";
const LIME_DARK = "#65a30d";
const EASE = [0.22, 1, 0.36, 1];
const SHOW_CASES = false; // case studies verified hone ke baad true kar do (placeholders [ ] hide rahenge)

// Hero background image: public/images/marketing-collateral-hero-bg.jpg (1920x1080, under 300 KB)
const HERO_BG = "/images/marketing-collateral-hero-bg.jpg";

const TITLE = "Brochure, Catalogue & Marketing Collateral Design | Creador Designs";
const DESC =
  "Print and digital marketing collateral for large product ranges: catalogues, brochures, company profiles, presentations and social creatives. Pune-based, pan-India.";

const DESIGN = [
  {
    t: "Print",
    items: [
      "Product catalogues and price-list layouts",
      "Brochures and leaflets",
      "Company profiles",
      "Flyers, posters and standees",
      "Packaging inserts",
      "Stationery",
      "Trade-show material",
    ],
  },
  {
    t: "Digital",
    items: [
      "Sales and investor presentations",
      "E-catalogues and PDF brochures",
      "Social media creative templates",
      "Email newsletters",
      "WhatsApp catalogues",
      "Website banners",
    ],
  },
];

const PROCESS = [
  { t: "Brief and content audit", d: "What you have, what is missing, who uses it." },
  { t: "Structure", d: "Page flow and content hierarchy." },
  { t: "Design", d: "Layout, imagery, typography within your brand rules." },
  { t: "Review", d: "Two revision rounds." },
  { t: "Delivery", d: "Print-ready and digital files, plus editable templates." },
];

/* TODO: replace placeholders with verified details (confirm client permission) */
const CASES = [
  {
    client: "[Client name]",
    industry: "[Industry]",
    material: "[For example product catalogue, brochure]",
    scope: "[Pages, products]",
    challenge: "[Challenge]",
    did: "[What we did]",
    result: "[Verified result only]",
    link: "/projects",
  },
  {
    client: "[Client name]",
    industry: "[Industry]",
    material: "[Material designed]",
    scope: "[Scope]",
    challenge: "[Challenge]",
    did: "[What we did]",
    result: "[Verified result only]",
    link: "/projects",
  },
];

/* "Do you handle printing?" FAQ: copy mein sirf [CONFIRM] hai, isliye confirm hone par add karna */
const FAQS = [
  {
    q: "Can you design a catalogue with hundreds of products?",
    a: "Yes. We build a template system and can work from your product spreadsheet.",
  },
  {
    q: "Will we get editable files?",
    a: "Yes, we hand over editable templates so your team can make small updates.",
  },
  {
    q: "Do you also create material in regional languages?",
    a: "Yes, on request.",
  },
  {
    q: "How much does brochure or catalogue design cost?",
    a: "It depends on page count, the number of products, how much custom imagery is needed and whether we also structure the content. A 4-page brochure and a 200-page catalogue are different projects. We quote per project after reviewing your content.",
  },
  {
    q: "How long does collateral design take?",
    a: "A brochure is usually quicker than a catalogue. Catalogue timelines depend on the product count and how ready your data and photos are.",
  },
  {
    q: "Do you write the content, or do we supply it?",
    a: "Either. You can send your content, or we can structure and edit it with you. Your team checks all technical details before anything goes to print.",
  },
];

const RELATED = [
  { label: "Branding", to: "/services/logo-branding" },
  { label: "Packaging Design", to: "/services/packaging-design" },
];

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

  /* ───────── HERO (background image) ───────── */
  .pk-hero {
    position: relative; overflow: hidden;
    background: #fff url(${HERO_BG}) center right / cover no-repeat;
    padding: clamp(130px, 14vw, 190px) 0 clamp(56px, 7vw, 100px);
    min-height: clamp(560px, 80vh, 820px);
    display: flex; align-items: center;
  }
  /* overlay: left side white taaki text readable rahe */
  .pk-hero::before {
    content: ''; position: absolute; inset: 0; pointer-events: none;
    background: linear-gradient(90deg, rgba(255,255,255,.96) 0%, rgba(255,255,255,.85) 40%, rgba(255,255,255,0) 80%);
  }
  .pk-hero .pk-wrap { position: relative; z-index: 1; width: 100%; }
  .pk-hero-content { max-width: 640px; }
  .pk-crumb { font-size: 13px; letter-spacing: 0.08em; color: #737373; margin-bottom: 26px; }
  .pk-crumb a { color: inherit; text-decoration: none; }
  .pk-crumb a:hover { color: ${LIME_DARK}; }
  .pk-hero h1 { font-size: clamp(2.4rem, 4.8vw, 4.6rem); }
  .pk-hero-p { max-width: 600px; font-size: clamp(16px, 1.3vw, 19px); line-height: 1.7; color: #404040; margin: 26px 0 38px; }
  .pk-hero-cta { display: flex; flex-wrap: wrap; gap: 14px; align-items: center; }

  /* ───────── SPLIT / DARK ───────── */
  .pk-dark { background: #0b0b0b; color: #F4EFE6; }
  .pk-dark .pk-p { color: rgba(244,239,230,.65); }
  .pk-split { display: grid; grid-template-columns: 0.9fr 1.1fr; gap: clamp(32px, 6vw, 96px); align-items: start; }
  .pk-sticky { position: sticky; top: 120px; }

  /* ───────── WHAT WE DESIGN (Print / Digital) ───────── */
  .pk-dgrid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: 40px; }
  .pk-dcard { --line: rgba(10,10,10,.12); background: #fff; color: #0a0a0a; border: 1px solid rgba(0,0,0,.1); border-radius: 28px; padding: clamp(26px, 3.5vw, 44px); }
  .pk-dcard.alt { --line: rgba(255,255,255,.14); background: #0b0b0b; color: #F4EFE6; border-color: #0b0b0b; }
  .pk-dcard h3 { font-size: clamp(26px, 3vw, 38px); font-weight: 700; letter-spacing: -0.02em; margin-bottom: 18px !important; }
  .pk-dcard h3 em { color: ${LIME_DARK}; }
  .pk-dcard.alt h3 em { color: ${LIME}; }
  .pk-dlist { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--line); }
  .pk-dlist li { display: flex; align-items: flex-start; gap: 14px; padding: 15px 0; border-bottom: 1px solid var(--line); font-size: clamp(15px, 1.25vw, 17px); line-height: 1.45; font-weight: 500; }
  .pk-dlist li::before { content: '✓'; flex-shrink: 0; height: 24px; width: 24px; margin-top: -1px; border-radius: 50%; display: grid; place-items: center; font-size: 12px; font-weight: 700; color: #0a0a0a; background: linear-gradient(135deg, ${LIME}, ${LIME_DARK}); }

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

  /* ───────── RESPONSIVE ───────── */
  @media (max-width: 900px) {
    .pk-hero { padding-top: 118px; min-height: 0; background-position: 70% center; }
    .pk-hero::before { background: rgba(255,255,255,.88); }
    .pk-split, .pk-cases, .pk-dgrid { grid-template-columns: 1fr; }
    .pk-sticky { position: static; }
  }
  @media (max-width: 600px) {
    .pk-sec { padding: 56px 0; }
    .pk-dgrid { gap: 16px; margin-top: 32px; }
    .pk-dcard { border-radius: 22px; }
    .pk-dlist li { padding: 13px 0; gap: 12px; }
    .pk-tl { padding-left: 56px; }
    .pk-tl-n { left: -56px; height: 40px; width: 40px; font-size: 18px; }
    .pk-tl-line { left: 19px; }
    .pk-hero-cta { width: 100%; }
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

function CtaButton({ children = "Request a Collateral Audit" }) {
  return (
    <Link to="/contact" className="pk-btn">
      {children}
      <span className="pk-btn-ic" aria-hidden="true">↗</span>
    </Link>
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

export default function MarketingMaterials() {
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
  const pageUrl = origin + "/marketing-collateral-design/";
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "Marketing Collateral Design",
        serviceType: "Marketing collateral design",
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
          { "@type": "ListItem", position: 3, name: "Marketing Collateral Design", item: pageUrl },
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
          <div className="pk-hero-content">
            <nav aria-label="Breadcrumb" className="pk-crumb">
              <Link to="/">Home</Link> / <Link to="/services">Services</Link> / Marketing Collateral Design
            </nav>

            <Reveal as="h1" className="pk-display">
              Marketing Collateral Design for Print and <em className="pk-accent">Digital</em>
            </Reveal>

            <Reveal as="p" delay={0.1} className="pk-hero-p">
              Creador Designs designs the sales and marketing material that supports your brand: catalogues,
              brochures, company profiles, presentations and digital creatives. Everything follows one design
              system, so your sales team, distributors and website all present the same brand.
            </Reveal>

            <Reveal delay={0.2} className="pk-hero-cta">
              <CtaButton />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── WHAT IS MARKETING COLLATERAL (dark) ── */}
      <section className="pk-sec pk-dark">
        <div className="pk-wrap pk-split">
          <Reveal>
            <h2 className="pk-display pk-h2">
              What is marketing <em className="pk-accent">collateral?</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="pk-p">
              Marketing collateral is the material your teams use to inform and convince buyers: printed and digital
              documents, sales tools and visual content. For companies with many products, good collateral makes a big
              range easy to understand and easy to order from.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── WHAT WE DESIGN ── */}
      <section className="pk-sec">
        <div className="pk-wrap">
          <Reveal>
            <h2 className="pk-display pk-h2">
              What we <em className="pk-accent">design</em>
            </h2>
          </Reveal>
          <div className="pk-dgrid">
            {DESIGN.map((d, i) => (
              <Reveal key={d.t} delay={i * 0.1} className={`pk-dcard ${i === 1 ? "alt" : ""}`}>
                <h3>{d.t}</h3>
                <ul className="pk-dlist">
                  {d.items.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CATALOGUES FOR 50 TO 300+ (dark) ── */}
      <section className="pk-sec pk-dark">
        <div className="pk-wrap pk-split">
          <Reveal>
            <h2 className="pk-display pk-h2">
              Catalogues for 50 to 300+ <em className="pk-accent">products</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="pk-p">
              A large catalogue needs structure: clear categories, consistent product cards, fast-to-scan
              specifications, and a layout that your team can update when products change. We design the template
              system so new editions take hours, not weeks.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── WHY CONSISTENCY MATTERS ── */}
      <section className="pk-sec">
        <div className="pk-wrap pk-split">
          <Reveal>
            <h2 className="pk-display pk-h2">
              Why consistency <em className="pk-accent">matters</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="pk-p">
              Buyers judge your company by every touchpoint. When your catalogue, packaging, website and presentation
              look related, trust goes up and sales conversations get shorter.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="pk-sec" id="process" style={{ paddingTop: 0 }}>
        <div className="pk-wrap pk-split">
          <Reveal className="pk-sticky">
            <h2 className="pk-display pk-h2">
              Our <em className="pk-accent">process</em>
            </h2>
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
                Collateral case <em className="pk-accent">studies</em>
              </h2>
            </Reveal>
            <div className="pk-cases">
              {CASES.map((c, i) => (
                <Reveal key={i} delay={i * 0.1} className="pk-case">
                  <h3>{c.client}</h3>
                  <dl>
                    <div><dt>Industry</dt><dd>{c.industry}</dd></div>
                    <div><dt>Material designed</dt><dd>{c.material}</dd></div>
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

      {/* ── FAQ ── */}
      <section className="pk-sec" style={{ paddingTop: 0 }}>
        <div className="pk-wrap pk-split">
          <Reveal className="pk-sticky">
            <h2 className="pk-display pk-h2">
              Frequently asked <em className="pk-accent">questions</em>
            </h2>
          </Reveal>
          <div className="pk-faq">
            {FAQS.map((f, i) => (
              <FaqItem
                key={f.q}
                id={`mc-faq-${i}`}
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
              Need your sales material <em className="pk-accent">sorted?</em>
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