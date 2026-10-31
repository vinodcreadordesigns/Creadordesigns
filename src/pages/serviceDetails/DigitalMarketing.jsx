import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

const LIME = "#a3e635";
const GREEN = "#65a30d";
const DEEP = "#3f6212";
const EASE = [0.22, 1, 0.36, 1];

const TITLE = "Digital Marketing Agency in Pune: SEO, Social & Ads | Creador Designs";
const DESC =
  "SEO, social media and performance marketing for product brands and B2B companies. Brand-led strategy from a Pune agency serving all of India.";

// Hero background image: public/images/digital-marketing-hero-bg.jpg (1920x1080, under 300 KB)
const HERO_BG = "/images/digital-marketing-hero.jpg";
const PLANT_IMG = "/images/industrial-plant.jpg"; // grayscale plant photo -> public/images/

/* simple stroke icons (24x24) */
const P = {
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zm9 16-4-4",
  users: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-6 8a6 6 0 0 1 12 0M17 11a2.5 2.5 0 1 0 0-5M21 19a5 5 0 0 0-4-4.9",
  chart: "M4 20V10m6 10V4m6 16v-8m5 8H3",
  bldg: "M4 21V5l8-2v18M12 9h8v12M7 9h2M7 13h2M7 17h2",
  gear: "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm0-6v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1M7.7 16.3l-2.1 2.1",
  box: "M3 7l9-4 9 4-9 4-9-4zm0 0v10l9 4 9-4V7M12 11v10",
  heart: "M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z",
  chip: "M7 7h10v10H7zM9 3v4m6-4v4M9 17v4m6-4v4M3 9h4m10 0h4M3 15h4m10 0h4",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 9a7 7 0 0 1 14 0",
  home: "M3 11l9-8 9 8M5 10v10h14V10",
  link: "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z",
};
function Ic({ n, size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={P[n]} />
    </svg>
  );
}

const HERO_FEATS = [
  { n: "search", t: "SEO" },
  { n: "users", t: "Social Media" },
  { n: "chart", t: "Performance Marketing" },
];

const INCLUDED = [
  { n: "search", t: "Search engine optimisation (SEO)", d: "Technical fixes, keyword and category planning, service and product page content, local SEO and Google Business Profile, link and authority building, and AI-search readiness so your brand can be cited in AI answers." },
  { n: "users", t: "Social media marketing", d: "Monthly content calendars, designed posts, reels and carousels, community management, and brand-consistent templates across all your brands." },
  { n: "chart", t: "Performance marketing", d: "Google Ads and Meta Ads for lead generation, product and category campaigns, retargeting, landing pages, and conversion tracking." },
];

const INDUSTRIES = [
  ["bldg", "Industrial"], ["gear", "Manufacturing"], ["box", "FMCG"], ["user", "Improve"],
  ["heart", "Pet Nutrition"], ["shield", "Pharma"], ["chip", "Electronics"], ["home", "B2B"],
  ["bldg", "Construction"], ["box", "Product Brands"],
];

const IND_POINTS = [
  { n: "search", t: "SEO", d: "Product & capability pages" },
  { n: "users", t: "Google Ads", d: "High intent enquiries" },
  { n: "link", t: "LinkedIn", d: "Decision makers & procurement" },
  { n: "shield", t: "Case Studies", d: "Build trust & credibility" },
];

const PROCESS = [
  { t: "Audit", d: "Website, search visibility, social presence, competitors." },
  { t: "Plan", d: "Goals, channels, content themes, budget split." },
  { t: "Execute", d: "Monthly deliverables with clear ownership." },
  { t: "Report", d: "Monthly dashboard of leads, traffic, enquiries and cost per lead." },
  { t: "Improve", d: "Keep what works, stop what does not." },
];

const FAQS = [
  { q: "How long does SEO take to show results?", a: "Usually several months, depending on competition and the starting point of your website. We report progress monthly." },
  { q: "Do you guarantee rankings?", a: "No agency honestly can. We commit to a clear plan, transparent reporting and measurable activity." },
  { q: "What budget do I need for ads?", a: "It depends on your sector and goals. We recommend a starting budget after the audit. Ad spend is separate from our fee." },
  { q: "Can you handle all our brands in one account?", a: "Yes, with a separate content plan and tracking for each brand." },
  { q: "How much does digital marketing cost?", a: "It depends on the services (SEO, social media, ads), the number of brands or products, and your goals. Ad spend is paid separately to the platforms. We recommend a plan and a monthly fee after the audit." },
  { q: "How will I know it is working?", a: "You get a monthly report showing traffic, enquiries, cost per lead and which channels produced them, followed by a review of what to change next." },
  { q: "Should I start with SEO or paid ads?", a: "Ads can bring enquiries within weeks, while SEO builds over months and lasts longer. Many companies use both. We recommend the split after reviewing your website and competitors." },
  { q: "Can you generate leads for B2B and industrial companies?", a: "Yes. See our industrial and engineering page for how we approach it.", linkLabel: "industrial and engineering page", linkTo: "/services/industrial-engineering" },
];

const RELATED = [
  { label: "Website Development", to: "/services/website-development" },
  { label: "Marketing Collateral", to: "/services/marketing-materials" },
];

const STYLES = `
  .pk { font-family:'Inter','Helvetica Neue',Arial,sans-serif; color:#0a0a0a; background:#fafaf8; overflow-x:clip; }
  .pk *, .pk *::before, .pk *::after { box-sizing:border-box; }
  .pk img { max-width:100%; display:block; }
  .pk h1,.pk h2,.pk h3 { margin:0; overflow-wrap:anywhere; }
  .pk-d { font-weight:700; letter-spacing:-.025em; line-height:1.08; }
  .pk-ac { font-family:'Playfair Display','Times New Roman',serif; font-style:italic; font-weight:400; letter-spacing:0; color:${GREEN}; }
  .pk-dark .pk-ac, .pk-cta .pk-ac { color:${LIME}; }
  .pk-wrap { max-width:1240px; margin:0 auto; padding:0 clamp(20px,4vw,48px); }
  .pk-sec { padding:clamp(48px,6vw,84px) 0; }
  .pk-eye { display:block; font-size:11px; font-weight:600; letter-spacing:.12em; text-transform:uppercase; color:${GREEN}; margin-bottom:14px; }
  .pk-dark .pk-eye { color:${LIME}; }
  .pk-h2 { font-size:clamp(1.8rem,3.4vw,2.9rem); }
  .pk-p { font-size:clamp(14px,1.1vw,16px); line-height:1.7; color:#525252; margin:0 0 14px; max-width:560px; }
  .pk-dark { background:#0b0b0b; color:#f4efe6; }
  .pk-dark .pk-p { color:rgba(244,239,230,.78); }
  .pk-inl { color:${GREEN}; font-weight:600; text-decoration:underline; text-underline-offset:3px; }
  .pk-dark .pk-inl { color:${LIME}; }
  .pk a:focus-visible,.pk button:focus-visible { outline:2px solid ${GREEN}; outline-offset:3px; }

  .pk-btn { display:inline-flex; align-items:center; gap:14px; text-decoration:none; background:linear-gradient(90deg,${LIME},${GREEN}); color:#000; font:600 14px 'Inter',sans-serif; padding:6px 6px 6px 24px; border-radius:999px; transition:transform .3s ease; }
  .pk-btn:hover { transform:scale(1.03); }
  .pk-btn i { font-style:normal; height:38px; width:38px; border-radius:50%; background:#0b0b0b; color:#fff; display:grid; place-items:center; font-size:16px; }

  /* hero (background image) */
  .pk-hero {
    position:relative; overflow:hidden;
    background:#fafaf8 url(${HERO_BG}) center right / cover no-repeat;
    padding:clamp(130px,14vw,190px) 0 clamp(56px,7vw,100px);
    min-height:clamp(560px,80vh,820px);
    display:flex; align-items:center;
  }
  /* overlay: left side light taaki text readable rahe */
  .pk-hero::before {
    content:''; position:absolute; inset:0; pointer-events:none;
    background:linear-gradient(90deg,rgba(250,250,248,.96) 0%,rgba(250,250,248,.86) 42%,rgba(250,250,248,0) 80%);
  }
  .pk-hero .pk-wrap { position:relative; z-index:1; width:100%; }
  .pk-hero-content { max-width:680px; }
  .pk-crumb { font-size:11px; letter-spacing:.08em; text-transform:uppercase; color:#737373; margin-bottom:26px; }
  .pk-crumb a { color:inherit; text-decoration:none; }
  .pk-crumb b { color:${GREEN}; font-weight:500; }
  .pk-hero h1 { font-size:clamp(2.4rem,4.8vw,4.6rem); }
  .pk-hp { max-width:600px; font-size:clamp(16px,1.3vw,19px); line-height:1.7; color:#404040; margin:26px 0 30px; }
  .pk-feats { display:flex; flex-wrap:wrap; gap:14px 0; margin-bottom:26px; }
  .pk-feat { display:flex; align-items:center; gap:10px; font-size:13px; font-weight:500; padding:0 20px; border-left:1px solid #c4c4c0; }
  .pk-feat:first-child { padding-left:0; border-left:0; }
  .pk-feat svg { color:${GREEN}; }

  /* included */
  .pk-inc { display:grid; grid-template-columns:.8fr 1.2fr; gap:clamp(24px,5vw,80px); align-items:center; }
  .pk-svc { list-style:none; margin:0; padding:0; }
  .pk-svc li { display:grid; grid-template-columns:44px 52px 1fr; gap:14px; align-items:center; padding:22px 0; border-top:1px solid rgba(255,255,255,.14); }
  .pk-svc li:first-child { border-top:0; }
  .pk-svc .no { color:${LIME}; font-weight:600; font-size:17px; }
  .pk-ic { height:48px; width:48px; border-radius:50%; border:1px solid rgba(163,230,53,.5); color:${LIME}; display:grid; place-items:center; background:rgba(163,230,53,.06); }
  .pk-svc h3 { font-size:clamp(16px,1.5vw,19px); font-weight:600; margin-bottom:6px; }
  .pk-svc p { margin:0; font-size:13.5px; line-height:1.6; color:rgba(244,239,230,.72); }

  /* portfolio / industries */
  .pk-port { display:grid; grid-template-columns:1fr .75fr 1.35fr; gap:clamp(20px,3vw,48px); align-items:center; }
  .pk-port > div + div { border-left:1px solid #e0e0dc; padding-left:clamp(20px,3vw,48px); }
  .pk-big { font-size:clamp(4rem,8vw,6.5rem); font-weight:800; line-height:1; letter-spacing:-.04em; color:${GREEN}; }
  .pk-big small { font-size:.7em; }
  .pk-bigl { font-size:15px; color:#404040; line-height:1.4; margin-top:6px; }
  .pk-chips { display:flex; flex-wrap:wrap; gap:10px; margin-top:20px; }
  .pk-chip { display:inline-flex; align-items:center; gap:8px; font-size:12px; padding:9px 16px; border-radius:999px; background:#f1f7e4; border:1px solid #d9eab4; color:#1a1a1a; }
  .pk-chip svg { color:${DEEP}; }

  /* industrial */
  .pk-indg { display:grid; grid-template-columns:1.05fr .95fr .6fr; gap:clamp(20px,3vw,44px); align-items:center; }
  .pk-photo { position:relative; aspect-ratio:1/1.05; overflow:hidden; clip-path:polygon(12% 0,100% 0,100% 100%,0 100%,0 14%); background:#222; }
  .pk-photo img { width:100%; height:100%; object-fit:cover; filter:grayscale(1) contrast(1.05); }
  .pk-ip { list-style:none; margin:0; padding:0; }
  .pk-ip li { display:flex; gap:14px; align-items:center; padding:14px 0; border-bottom:1px solid rgba(255,255,255,.14); }
  .pk-ip li:last-child { border:0; }
  .pk-ip strong { display:block; font-size:13px; }
  .pk-ip span { font-size:12px; color:rgba(244,239,230,.7); }
  .pk-ip .pk-ic { flex-shrink:0; background:rgba(163,230,53,.12); }

  /* process */
  .pk-proc { display:grid; grid-template-columns:.7fr 1.6fr; gap:clamp(20px,4vw,60px); align-items:center; }
  .pk-proc > div:first-child p { font-size:13px; color:#737373; margin:10px 0 0; max-width:240px; line-height:1.6; }
  .pk-steps { list-style:none; margin:0; padding:0; display:grid; grid-template-columns:repeat(5,1fr); gap:12px; position:relative; border-left:1px solid #e0e0dc; padding-left:clamp(20px,3vw,40px); }
  .pk-steps li { position:relative; }
  .pk-steps li::before { content:''; position:absolute; top:19px; left:40px; right:-12px; height:1px; background:${GREEN}; }
  .pk-steps li:last-child::before { display:none; }
  .pk-n { position:relative; z-index:1; height:38px; width:38px; border-radius:50%; background:#fff; border:2px solid ${GREEN}; display:grid; place-items:center; font-weight:700; font-size:13px; margin-bottom:14px; }
  .pk-steps h3 { font-size:14px; font-weight:700; margin-bottom:6px; }
  .pk-steps p { margin:0; font-size:12px; line-height:1.55; color:#737373; }

  /* faq */
  .pk-faqg { display:grid; grid-template-columns:.7fr 1.6fr; gap:clamp(20px,4vw,60px); align-items:start; }
  .pk-faq { border:1px solid #e0e0dc; border-radius:14px; background:#fff; padding:0 20px; }
  .pk-fi + .pk-fi { border-top:1px solid #ececea; }
  .pk-fq { width:100%; display:flex; justify-content:space-between; align-items:center; gap:14px; text-align:left; background:none; border:0; cursor:pointer; padding:16px 0; font:500 14px 'Inter',sans-serif; color:#0a0a0a; }
  .pk-fx { height:22px; width:22px; flex-shrink:0; border-radius:50%; border:1px solid ${GREEN}; color:${GREEN}; display:grid; place-items:center; font-size:15px; transition:transform .3s; }
  .pk-fq[aria-expanded="true"] .pk-fx { transform:rotate(45deg); background:${LIME}; color:#000; }
  .pk-fa { overflow:hidden; }
  .pk-fa p { margin:0 0 16px; font-size:14px; line-height:1.65; color:#525252; max-width:620px; }

  /* cta (original) */
  .pk-cta { position:relative; overflow:hidden; background:#0b0b0b; color:#fff; border-radius:32px; padding:clamp(40px,7vw,96px) clamp(24px,5vw,64px); text-align:center; }
  .pk-cta::before { content:''; position:absolute; left:-64px; top:-96px; height:280px; width:280px; border-radius:50%; background:${GREEN}; opacity:.3; filter:blur(64px); pointer-events:none; }
  .pk-cta > * { position:relative; }
  .pk-cta .pk-btn { font-size:15px; padding:8px 8px 8px 26px; gap:12px; }
  .pk-cta .pk-btn i { height:42px; width:42px; background:#fff; color:#000; font-size:17px; transition:transform .35s ease; }
  .pk-cta .pk-btn:hover i { transform:translateX(2px) rotate(45deg); }
  .pk-rel { display:flex; flex-wrap:wrap; justify-content:center; gap:10px; margin-top:28px; align-items:center; }
  .pk-rel a { color:#F4EFE6; text-decoration:none; padding:10px 18px; border-radius:999px; border:1px solid rgba(255,255,255,.2); font-size:14px; transition:all .2s ease; }
  .pk-rel a:hover { background:${LIME}; color:#0a0a0a; border-color:${LIME}; }

  /* tablet */
  @media (max-width:1024px) {
    .pk-indg { grid-template-columns:1fr 1fr; }
    .pk-ip { grid-column:1/-1; display:grid; grid-template-columns:1fr 1fr; column-gap:32px; }
    .pk-port { grid-template-columns:1fr 1fr; }
    .pk-port > div:last-child { grid-column:1/-1; border-left:0; padding-left:0; border-top:1px solid #e0e0dc; padding-top:28px; }
    .pk-steps { grid-template-columns:repeat(3,1fr); row-gap:28px; }
    .pk-steps li:nth-child(3)::before { display:none; }
  }
  /* hero mobile (same as other pages) */
  @media (max-width:900px) {
    .pk-hero { padding-top:118px; min-height:0; background-position:70% center; }
    .pk-hero::before { background:rgba(250,250,248,.88); }
  }
  /* mobile */
  @media (max-width:800px) {
    .pk-inc, .pk-indg, .pk-proc, .pk-faqg, .pk-port { grid-template-columns:1fr; }
    .pk-port > div + div { border-left:0; padding-left:0; border-top:1px solid #e0e0dc; padding-top:24px; }
    .pk-ip { display:block; }
    .pk-photo { max-width:420px; }
    .pk-steps { grid-template-columns:1fr; border-left:0; padding-left:0; row-gap:0; }
    .pk-steps li { padding:0 0 26px 54px; }
    .pk-steps li::before { top:38px; left:18px; right:auto; width:1px; height:calc(100% - 38px); display:block !important; }
    .pk-steps li:last-child::before { display:none !important; }
    .pk-n { position:absolute; left:0; top:0; margin:0; }
    .pk-steps h3 { padding-top:8px; }
  }
  @media (max-width:520px) {
    .pk-svc li { grid-template-columns:40px 1fr; }
    .pk-svc li > div:last-child { grid-column:1/-1; }
    .pk-feat { padding:0 14px; font-size:12px; }
    .pk-btn { font-size:13px; padding-left:20px; }
    .pk-faq { padding:0 14px; }
    .pk-cta { border-radius:24px; }
    .pk-rel a { padding:9px 14px; font-size:13px; }
  }
  @media (hover:none) { .pk-btn:hover { transform:none; } }
`;

function Reveal({ children, delay = 0, as = "div", ...rest }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

function CtaButton({ arrow = "→" }) {
  return (
    <Link to="/contact" className="pk-btn">
      Get a Marketing Plan
      <i aria-hidden="true">{arrow}</i>
    </Link>
  );
}

function FaqItem({ q, a, linkLabel, linkTo, open, onToggle, id }) {
  let body = a;
  if (linkLabel && a.includes(linkLabel)) {
    const [before, after] = a.split(linkLabel);
    body = (<>{before}<Link to={linkTo} className="pk-inl">{linkLabel}</Link>{after}</>);
  }
  return (
    <div className="pk-fi">
      <h3>
        <button type="button" className="pk-fq" aria-expanded={open} aria-controls={id} onClick={onToggle}>
          {q}
          <span className="pk-fx" aria-hidden="true">+</span>
        </button>
      </h3>
      <motion.div id={id} role="region" className="pk-fa" initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }} transition={{ duration: 0.35, ease: EASE }}>
        <p>{body}</p>
      </motion.div>
    </div>
  );
}

export default function DigitalMarketing() {
  const [openFaq, setOpenFaq] = useState(-1);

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
  const pageUrl = origin + "/digital-marketing/";
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Digital Marketing", serviceType: "Digital marketing", provider: { "@type": "Organization", name: "Creador Designs" }, areaServed: "India", description: DESC, url: pageUrl },
      { "@type": "FAQPage", mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: origin + "/" },
        { "@type": "ListItem", position: 2, name: "Services", item: origin + "/services" },
        { "@type": "ListItem", position: 3, name: "Digital Marketing", item: pageUrl },
      ] },
    ],
  });

  return (
    <div className="pk">
      <style>{STYLES}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />

      {/* HERO (background image) */}
      <section className="pk-hero">
        <div className="pk-wrap">
          <div className="pk-hero-content">
            <nav aria-label="Breadcrumb" className="pk-crumb">
              <Link to="/">Home</Link> / <Link to="/services">Services</Link> / <b>Digital Marketing</b>
            </nav>
            <Reveal as="h1" className="pk-d">
              Digital Marketing Agency in Pune for Manufacturers, Product Brands and B2B <em className="pk-ac">Companies</em>
            </Reveal>
            <Reveal as="p" delay={0.1} className="pk-hp">{DESC}</Reveal>
            <Reveal delay={0.15} className="pk-feats">
              {HERO_FEATS.map((f) => (
                <span key={f.t} className="pk-feat"><Ic n={f.n} size={24} />{f.t}</span>
              ))}
            </Reveal>
            <Reveal delay={0.2}><CtaButton /></Reveal>
          </div>
        </div>
      </section>

      {/* INCLUDED */}
      <section className="pk-sec pk-dark">
        <div className="pk-wrap pk-inc">
          <Reveal>
            <span className="pk-eye">Services</span>
            <h2 className="pk-d pk-h2">What is included in our digital marketing <em className="pk-ac">service?</em></h2>
          </Reveal>
          <ul className="pk-svc">
            {INCLUDED.map((x, i) => (
              <Reveal as="li" key={x.t} delay={i * 0.07}>
                <span className="no">0{i + 1}</span>
                <span className="pk-ic"><Ic n={x.n} size={22} /></span>
                <div><h3>{x.t}</h3><p>{x.d}</p></div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* PORTFOLIO + INDUSTRIES */}
      <section className="pk-sec">
        <div className="pk-wrap pk-port">
          <Reveal>
            <span className="pk-eye">Product portfolio</span>
            <h2 className="pk-d pk-h2" style={{ marginBottom: 16 }}>Marketing a large product <em className="pk-ac">portfolio</em></h2>
            <p className="pk-p">With 50 or more products, you cannot promote everything at once. We prioritise by margin, demand and competition, then build a calendar that rotates hero products, seasonal lines and new launches without losing brand consistency.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="pk-big">50<small>+</small></div>
            <div className="pk-bigl">products can be managed<br />through one strategy</div>
          </Reveal>
          <Reveal delay={0.15}>
            <span className="pk-eye">Industries</span>
            <h2 className="pk-d pk-h2">Who we work <em className="pk-ac">with</em></h2>
            <div className="pk-chips">
              {INDUSTRIES.map(([n, t]) => (
                <span key={t} className="pk-chip"><Ic n={n} size={16} />{t}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* INDUSTRIAL */}
      <section className="pk-sec pk-dark">
        <div className="pk-wrap pk-indg">
          <Reveal>
            <span className="pk-eye">Industrial &amp; Engineering</span>
            <h2 className="pk-d pk-h2" style={{ marginBottom: 18 }}>Digital marketing for industrial and engineering <em className="pk-ac">companies</em></h2>
            <p className="pk-p">Industrial buyers search for specific products, capabilities and suppliers, and they decide slowly with several people involved.</p>
            <p className="pk-p">
              We focus on SEO for product, capability and project pages; Google Ads for high-intent enquiries; LinkedIn content and outreach to decision-makers and procurement teams; case-study content that proves delivery; and follow-up to every enquiry. We report on enquiries and cost per qualified lead, not just clicks. See the{" "}
              <Link to="/services/industrial-engineering" className="pk-inl">industrial and engineering page</Link>.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="pk-photo">
            <img src={PLANT_IMG} alt="Industrial plant" loading="lazy" />
          </Reveal>
          <ul className="pk-ip">
            {IND_POINTS.map((x, i) => (
              <Reveal as="li" key={x.t} delay={i * 0.06}>
                <span className="pk-ic"><Ic n={x.n} size={20} /></span>
                <div><strong>{x.t}</strong><span>{x.d}</span></div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* PROCESS */}
      <section className="pk-sec" id="process">
        <div className="pk-wrap pk-proc">
          <Reveal>
            <span className="pk-eye">Our process</span>
            <h2 className="pk-d pk-h2">How we <em className="pk-ac">work</em></h2>
            <p>A clear process, complete transparency and measurable results.</p>
          </Reveal>
          <ol className="pk-steps">
            {PROCESS.map((p, i) => (
              <Reveal as="li" key={p.t} delay={i * 0.06}>
                <span className="pk-n" aria-hidden="true">0{i + 1}</span>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="pk-sec" style={{ paddingTop: 0 }}>
        <div className="pk-wrap pk-faqg">
          <Reveal>
            <span className="pk-eye">FAQ</span>
            <h2 className="pk-d pk-h2">Frequently asked <em className="pk-ac">questions</em></h2>
          </Reveal>
          <div className="pk-faq">
            {FAQS.map((f, i) => (
              <FaqItem key={f.q} id={`dm-faq-${i}`} {...f} open={openFaq === i}
                onToggle={() => setOpenFaq(openFaq === i ? -1 : i)} />
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section style={{ paddingBottom: "clamp(56px, 8vw, 100px)" }}>
        <div className="pk-wrap">
          <Reveal className="pk-cta">
            <h2 className="pk-d" style={{ fontSize: "clamp(2rem, 4.6vw, 3.8rem)", marginBottom: 30 }}>
              Want a plan for your <em className="pk-ac">range?</em>
            </h2>
            <CtaButton arrow="↗" />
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