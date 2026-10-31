import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const LIME = "#a3e635";
const LIME_DARK = "#65a30d";
const EASE = [0.22, 1, 0.36, 1];
const SHOW_CASES = false; // case studies verified hone ke baad true kar do (placeholders [ ] hide rahenge)

// Hero background image: public/images/website-hero-bg.jpg (1920x1080, under 300 KB)
const HERO_BG = "/images/website-hero.jpg";

const TITLE = "Website Development Company in Pune for B2B & Product Brands | Creador Designs";
const DESC =
  "Fast, SEO-ready websites for companies with large product ranges. Strategy, design and development from a branding-led agency in Pune.";

const BUILD = [
  "Corporate and company-profile websites",
  "Product catalogue and B2B enquiry websites",
  "Distributor and dealer-network websites",
  "Multi-brand websites for groups with several brands",
  "Landing pages for campaigns and launches",
];

const INCLUDED = [
  "Sitemap, wireframes and UX planning",
  "Custom design that matches your brand identity",
  "Development on a CMS your team can update without a developer",
  "On-page SEO built in: titles, headings, schema, clean URLs, sitemap",
  "Mobile-first design and speed optimisation",
  "Analytics, lead tracking and enquiry forms (including WhatsApp)",
  "Training and handover documentation",
];

const PROCESS = [
  { t: "Discover", d: "Goals, audience, product data, competitor sites." },
  { t: "Structure", d: "Sitemap, category logic, page templates." },
  { t: "Design", d: "Key pages first, then templates." },
  { t: "Build", d: "Development, content loading, SEO setup." },
  { t: "Launch and grow", d: "Testing, go-live, tracking, and optional SEO and marketing support." },
];

/* TODO: replace placeholders with verified details */
const CASES = [
  {
    client: "[Client name]",
    industry: "[Industry]",
    services: "[Services delivered]",
    scope: "[Pages, products, languages]",
    challenge: "[Challenge]",
    did: "[What we did]",
    result: "[Verified result only, for example enquiries or speed score]",
    link: "/projects",
  },
  {
    client: "[Client name]",
    industry: "[Industry]",
    services: "[Services delivered]",
    scope: "[Scope]",
    challenge: "[Challenge]",
    did: "[What we did]",
    result: "[Verified result only]",
    link: "/projects",
  },
];

/* Hosting & maintenance FAQ: copy mein sirf [CONFIRM] hai, isliye confirm hone par add karna */
const FAQS = [
  {
    q: "How long does a website take?",
    a: "It depends on the number of pages and products.",
  },
  {
    q: "Will the website be found on Google?",
    a: "We build the technical and on-page SEO foundations. Rankings also depend on content, authority and competition, which our SEO service can support.",
  },
  {
    q: "Can we update the site ourselves?",
    a: "Yes. We set up an editable CMS and train your team.",
  },
  {
    q: "How much does website development cost?",
    a: "It depends on the number of pages and products, and on features such as search, filters, forms and integrations. A small company site and a 300-product catalogue site are very different projects. We quote after the structure is planned. Hosting, domain and maintenance are listed separately.",
  },
  {
    q: "Will the website work well on mobile?",
    a: "Yes. Every page is designed mobile-first and tested on phones and tablets.",
  },
  {
    q: "Can you build an online catalogue or an e-commerce store?",
    a: "Yes. We can build a browsable catalogue with enquiry forms, or a full online store with payments if you want to sell directly.",
  },
  {
    q: "Can the website be in more than one language?",
    a: "Yes, for example English with Hindi or Marathi, set up correctly so search engines show the right version to the right visitor.",
  },
];

const RELATED = [
  { label: "Digital Marketing", to: "/services/digital-marketing" },
  { label: "Branding", to: "/services/logo-branding" },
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
  .pk-inl { color: ${LIME_DARK}; font-weight: 600; text-decoration: underline; text-underline-offset: 3px; }
  .pk-inl:hover { color: #3f6212; }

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
  .pk-hero-content { max-width: 680px; }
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

  /* ───────── WHAT WE BUILD ───────── */
  .pk-bgrid { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 14px; margin: 40px 0 0; padding: 0; list-style: none; }
  .pk-bcard {
    --mx: 50%; --my: 50%; position: relative; overflow: hidden; isolation: isolate; min-height: 110px;
    background: #fff; border: 1px solid rgba(0,0,0,.1); border-radius: 20px; padding: 24px;
    display: flex; align-items: center;
    transition: transform .35s cubic-bezier(.22,1,.36,1), background .3s ease, color .3s ease, border-color .3s ease;
  }
  .pk-bcard::before {
    content: ''; position: absolute; inset: 0; z-index: -1; opacity: 0; transition: opacity .35s ease;
    background: radial-gradient(260px circle at var(--mx) var(--my), rgba(163,230,53,.3), transparent 60%);
  }
  .pk-bcard:hover { transform: translateY(-4px); background: #0b0b0b; color: #fff; border-color: #0b0b0b; }
  .pk-bcard:hover::before { opacity: 1; }
  .pk-bcard h3 { font-size: 17px; font-weight: 600; letter-spacing: -0.01em; line-height: 1.35; }

  /* ───────── INCLUDED LIST ───────── */
  .pk-list { list-style: none; margin: 0; padding: 0; border-top: 1px solid rgba(255,255,255,.14); }
  .pk-list li { display: flex; align-items: flex-start; gap: 16px; padding: 20px 0; border-bottom: 1px solid rgba(255,255,255,.14); font-size: clamp(16px, 1.4vw, 19px); line-height: 1.5; font-weight: 500; }
  .pk-list li::before { content: '✓'; flex-shrink: 0; height: 28px; width: 28px; margin-top: -2px; border-radius: 50%; display: grid; place-items: center; font-size: 14px; font-weight: 700; color: #0a0a0a; background: linear-gradient(135deg, ${LIME}, ${LIME_DARK}); }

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
    .pk-split, .pk-cases { grid-template-columns: 1fr; }
    .pk-sticky { position: static; }
  }
  @media (max-width: 600px) {
    .pk-sec { padding: 56px 0; }
    .pk-bgrid { gap: 12px; margin-top: 32px; }
    .pk-bcard { min-height: 84px; padding: 18px; border-radius: 16px; }
    .pk-bcard h3 { font-size: 15.5px; }
    .pk-list li { padding: 16px 0; gap: 12px; }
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
    .pk-bcard:hover { transform: none; }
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

function CtaButton({ children = "Plan My Website" }) {
  return (
    <Link to="/contact" className="pk-btn">
      {children}
      <span className="pk-btn-ic" aria-hidden="true">↗</span>
    </Link>
  );
}

function BuildCard({ label, i }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <Reveal as="li" delay={(i % 3) * 0.07} className="pk-bcard" onMouseMove={onMove} style={{ listStyle: "none" }}>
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

export default function WebsiteDevelopment() {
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
  const pageUrl = origin + "/website-development/";
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "Website Development",
        serviceType: "Website development",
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
          { "@type": "ListItem", position: 3, name: "Website Development", item: pageUrl },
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
              <Link to="/">Home</Link> / <Link to="/services">Services</Link> / Website Development
            </nav>

            <Reveal as="h1" className="pk-display">
              Website Development for Industrial, B2B and Product <em className="pk-accent">Companies</em>
            </Reveal>

            <Reveal as="p" delay={0.1} className="pk-hero-p">
              Creador Designs builds fast, search-ready websites for engineering and industrial companies,
              manufacturers, distributors, product brands and service businesses across India. Our websites are
              designed by a branding agency, so your site looks like your brand and is structured so buyers and
              Google can find every product.
            </Reveal>

            <Reveal delay={0.2} className="pk-hero-cta">
              <CtaButton />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── WHAT MAKES A WEBSITE WORK (dark) ── */}
      <section className="pk-sec pk-dark">
        <div className="pk-wrap pk-split">
          <Reveal>
            <h2 className="pk-display pk-h2">
              What makes a website work for 50 to 300+ <em className="pk-accent">products?</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="pk-p">
              The structure. We plan the product hierarchy, category pages, filters, search, and enquiry paths before
              any design starts. Buyers find the right product in a few clicks, and every product and category page
              can rank on its own.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── WHAT WE BUILD ── */}
      <section className="pk-sec">
        <div className="pk-wrap">
          <Reveal>
            <h2 className="pk-display pk-h2">
              What we <em className="pk-accent">build</em>
            </h2>
          </Reveal>
          <ul className="pk-bgrid">
            {BUILD.map((b, i) => (
              <BuildCard key={b} label={b} i={i} />
            ))}
          </ul>
        </div>
      </section>

      {/* ── INDUSTRIAL & ENGINEERING ── */}
      <section className="pk-sec" style={{ paddingTop: 0 }}>
        <div className="pk-wrap pk-split">
          <Reveal>
            <h2 className="pk-display pk-h2">
              Websites for industrial and engineering <em className="pk-accent">companies</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="pk-p">
              Industrial buyers are engineers and procurement teams. They look for capability, certifications, past
              projects and a quick way to send a request for quotation.
            </p>
            <p className="pk-p">
              We build for that: capability and service pages, product and specification pages, a project showcase,
              certification and compliance sections, downloadable catalogues and datasheets, and RFQ forms with the
              fields your sales team needs. See also our{" "}
              <Link to="/services/industrial-engineering" className="pk-inl">industrial and engineering page</Link>.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── WHAT IS INCLUDED (dark) ── */}
      <section className="pk-sec pk-dark">
        <div className="pk-wrap pk-split">
          <Reveal className="pk-sticky">
            <h2 className="pk-display pk-h2">
              What is <em className="pk-accent">included</em>
            </h2>
          </Reveal>
          <ul className="pk-list">
            {INCLUDED.map((x, i) => (
              <Reveal as="li" key={x} delay={(i % 4) * 0.05}>{x}</Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ── WHY A BRANDING AGENCY ── */}
      <section className="pk-sec">
        <div className="pk-wrap pk-split">
          <Reveal>
            <h2 className="pk-display pk-h2">
              Why a branding agency for your <em className="pk-accent">website?</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="pk-p">
              Websites built by developers alone often look generic. Websites designed by designers alone often rank
              poorly. We do both: design, content structure and search readiness together, so the site works as your
              best sales tool.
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
                Website case <em className="pk-accent">studies</em>
              </h2>
            </Reveal>
            <div className="pk-cases">
              {CASES.map((c, i) => (
                <Reveal key={i} delay={i * 0.1} className="pk-case">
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
                id={`wd-faq-${i}`}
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
              Planning a new <em className="pk-accent">website?</em>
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