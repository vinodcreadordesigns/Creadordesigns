import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

/* ------------------------------------------------------------------
   Creador Designs – Company Profile Design service page
   Standalone, no extra dependencies. Styles are scoped under .cp
   Change paths in LINKS if your routes are different.
------------------------------------------------------------------- */

const SITE = "https://www.creadordesigns.com"; // change to your live domain
const LAST_UPDATED = "30 October 2026";

/* Hero background image (same style as WebsiteDevelopment.jsx).
   File goes in public/images/ (1920x1080, under 300 KB). */
const HERO_BG = "/images/company-profile-hero.WebP";

const LINKS = {
  home: "/",
  services: "/services",
  cta: "/contact",
  branding: "/services/branding-logo-design",
  collateral: "/services/marketing-collateral-design",
  website: "/services/website-development",
  digital: "/services/digital-marketing",
  packaging: "/services/packaging-design",
  caseStudies: "/case-studies",
  industrial: "/industries/industrial-engineering",
};

const CTA_TEXT = "Request a Company Profile Audit";

const audiences = [
  ["Engineering and industrial companies", "Machinery and equipment makers, fabricators, EPC and project contractors, component and spare-parts suppliers."],
  ["Manufacturers and suppliers", "Construction chemicals, materials, electronics, packaging and allied products."],
  ["Product and FMCG brands", "Food, pet nutrition, health and wellness companies approaching distributors and retail chains."],
  ["Agriculture input companies", "Fertilizer, pesticide and seed brands working with dealer networks."],
  ["Distribution groups", "Businesses that carry several third-party brands alongside their own."],
  ["Growing service businesses", "Firms preparing for larger clients, vendor panels or a funding round."],
];

const includes = [
  ["Who you are", "Company overview, founding story, leadership, and what you stand for."],
  ["What you offer", "Products, services and capabilities, organised so a buyer can scan them quickly."],
  ["Proof of capability", "Plant and infrastructure, machinery, team strength, quality processes."],
  ["Credentials", "Certifications, approvals, registrations and compliance, where you hold them."],
  ["Track record", "Key projects, clients and sectors served, with permission."],
  ["How to work with you", "Ordering or enquiry process, locations, service coverage and contact details."],
];

const FMT_IMG = "/images/formats/"; // put the 5 images in public/images/formats/
const formats = [
  ["Print brochure", "A premium printed profile for client visits, trade shows and dealer meetings.", `${FMT_IMG}print-brochure.svg`],
  ["PDF profile", "A lightweight, easy-to-email version for tenders, vendor registration and first enquiries.", `${FMT_IMG}pdf-profile.svg`],
  ["Presentation (capability deck)", "A slide version for sales meetings, tender presentations and investor or partner conversations.", `${FMT_IMG}capability-deck.svg`],
  ["One-page company brief", "A short sheet for quick introductions, WhatsApp sharing and event handouts.", `${FMT_IMG}one-page-brief.svg`],
  ["Web company profile", "An about-and-capabilities section built so buyers and Google can find it.", `${FMT_IMG}web-profile.svg`],
];

const receive = [
  ["Company profile audit", "Review of your current profile, website and sales material against competitors."],
  ["Content structure", "Page-by-page outline and recommended story flow."],
  ["Custom layout", "Designed within your brand rules, or built alongside a new identity if you do not have one yet."],
  ["Infographics and icons", "Charts and icons for capabilities, process, infrastructure and timelines."],
  ["Final files", "Print-ready PDF, email-ready PDF and presentation version."],
  ["Editable template", "So your team can update key pages without a designer."],
];

const process = [
  ["Audit and brief", "We learn your audience, goals, current material and competitors."],
  ["Content structure", "Content and photo review, page flow, headline messages and what proof to show."],
  ["Design", "Layout, typography, imagery and infographics within your brand."],
  ["Review", "If needed, we provide 2–3 revision rounds."],
  ["Delivery", "Print-ready CDR file, digital PDF and presentation files, plus the editable CorelDRAW template."],
];

/* Add real case studies here once permission is confirmed.
   The section stays hidden while this array is empty.
   { client, industry, material, scope, challenge, did, result, link } */
const caseStudies = [];

const mqBig = [
  "Industrial & Engineering",
  "FMCG & Food",
  "Agriculture Inputs",
  "Pet Nutrition",
  "Pharma & Healthcare",
  "Electronics",
  "Construction Chemicals",
];

const mqRibbon = [
  "Print Brochure",
  "PDF Profile",
  "Capability Deck",
  "One-Page Brief",
  "Web Profile",
  "Product Catalogue",
  "Editable Template",
  "Brand Identity",
];

const audIntro =
  "Buyers judge you before they call. These are the companies that gain most from a profile built to be read, shared and trusted.";

const panelData = [
  {
    cls: "pb",
    title: "Company profiles for industrial and engineering companies",
    intro:
      "Industrial buyers are engineers, consultants and procurement teams. They compare suppliers on capability, certifications, past projects and responsiveness, often before they speak to anyone.",
    more:
      "We design industrial company profiles that show your machinery, infrastructure and project experience clearly, lay out specifications and capabilities so they are easy to scan, and keep a strong, professional look that suits tender and vendor-registration submissions. Your team supplies and approves all technical content, and we design around it.",
    href: LINKS.industrial,
    link: "See our Industrial and Engineering Companies page",
  },
  {
    cls: "pl",
    title: "Company profiles for product brands and distributors",
    intro:
      "For FMCG, pet nutrition, agriculture inputs and distribution businesses, the profile has a different job: to help a distributor, retailer or dealer understand your range and your reliability.",
    more:
      "We show the product portfolio by category, present the brand story and quality commitments, and design the profile to match your packaging and catalogue so the whole range looks like one brand. If you manage many products, we pair the profile with a product catalogue.",
    href: LINKS.packaging,
    link: "See our Packaging Design service",
  },
];

const faqs = [
  ["What is a company profile?", "A company profile is a short document that explains who you are, what you offer, what proof you have and how to contact you. Buyers, distributors, consultants and investors use it to judge a company before they commit to a conversation."],
  ["What is the difference between a company profile and a brochure?", "A company profile presents the whole company: its story, capabilities, credentials and track record. A brochure usually promotes one product line, service or event. Many companies need both, and we design them to match."],
  ["What is the difference between a company profile and a capability deck?", "A company profile is usually a document read at the reader’s own pace. A capability deck is a presentation used in meetings, tenders and vendor sessions. They share the same content, laid out differently. We can design both from one structure."],
  ["How many pages should a company profile have?", "It depends on your audience and what you need to show. A short profile can work in 8 to 12 pages, while a company with many divisions or a large range may need more. We recommend a length after the audit rather than padding pages."],
  ["Can you design a company profile if we do not have a logo or brand guidelines?", "Yes. We can create the identity and the profile together, or run a branding project first. If you already have a brand, we design within it and flag any inconsistencies we find."],
  ["Do you redesign an old company profile?", "Yes. We keep what still works, update the content and structure, and rebuild the design so it reflects where the company is today."],
  ["Can you design a company profile for vendor registration or tenders?", "Yes. We design the profile, capability statements and supporting documents that go into submissions. We do not write bids or promise wins, and your team verifies all certifications and claims."],
  ["Do you provide the profile in both print and digital formats?", "Yes. We deliver print-ready files, an email-friendly PDF and a presentation version, so the same story works in every channel."],
  ["Can the profile be in more than one language?", "Yes, for example English with Hindi or Marathi. Share the language list at the brief stage."],
  ["Will we be able to update it ourselves?", "Yes. We hand over editable CorelDRAW templates, so your team can update key pages such as projects, certifications and contact details."],
  ["How long does company profile design take?", "It depends on the page count and how ready your content and photos are. Typical range: 3–6 days. We share a timeline after the audit."],
  ["How much does company profile design cost in India?", "It depends on the number of pages, the formats you need, how much content and imagery we create, and whether we also design the brand. A short PDF profile and a full printed brochure with a presentation are different scopes. We quote per project after reviewing your content. Printing is a separate cost."],
  ["Do you work with companies outside Pune?", "Yes. We work with businesses across India, in person and remotely."],
];

/* FAQ split into two columns (left / right) */
const faqMid = Math.ceil(faqs.length / 2);
const faqCols = [faqs.slice(0, faqMid), faqs.slice(faqMid)];

const css = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital@1&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=DM+Sans:wght@400;500;600&display=swap');

.cp{
  --black:#000;
  --coal:#101010;
  --line-d:#262626;
  --white:#fff;
  --paper:#f3f3f0;
  --line-l:#dcdcd6;
  --lime:#c8ff1a;
  --lime-deep:#a9e000;
  --mute-d:#a8a8a8;
  --mute-l:#55554f;
  --pad:clamp(20px,5vw,72px);
  font-family:'DM Sans',system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;
  color:var(--black);
  background:var(--white);
  line-height:1.6;
  -webkit-font-smoothing:antialiased;
  overflow-x:hidden;
}
.cp *,.cp *::before,.cp *::after{box-sizing:border-box}
.cp h1,.cp h2,.cp h3{font-family:'Bricolage Grotesque','DM Sans',system-ui,sans-serif;margin:0;line-height:1.08;letter-spacing:-0.02em}
.cp p{margin:0}
.cp a{color:inherit}
.cp a:focus-visible,.cp summary:focus-visible{outline:3px solid var(--lime);outline-offset:3px}
.cp .light a:focus-visible,.cp .light summary:focus-visible,.cp .paper a:focus-visible{outline-color:var(--black)}

.cp .wrap{max-width:1240px;margin:0 auto;padding:0 var(--pad)}
.cp section{padding:clamp(56px,8vw,112px) 0}
.cp .dark{background:var(--black);color:var(--white)}
.cp .light{background:var(--white);color:var(--black)}
.cp .paper{background:var(--paper);color:var(--black)}

.cp h2{font-size:clamp(1.9rem,4.2vw,3.1rem);font-weight:800;max-width:22ch}
.cp h3{font-size:clamp(1.1rem,1.6vw,1.3rem);font-weight:700}
.cp .lead{font-size:clamp(1.02rem,1.5vw,1.2rem);max-width:62ch;margin-top:20px}
.cp .dark .lead,.cp .dark .muted{color:var(--mute-d)}
.cp .light .lead,.cp .paper .lead,.cp .light .muted,.cp .paper .muted{color:var(--mute-l)}
.cp .head{margin-bottom:clamp(32px,5vw,56px)}

/* buttons */
.cp .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;background:var(--lime);color:var(--black);font-weight:600;font-size:1rem;text-decoration:none;padding:16px 28px;border-radius:999px;border:2px solid var(--lime);transition:background .2s,color .2s,transform .2s;text-align:center}
.cp .btn:hover{background:var(--black);color:var(--lime)}
.cp .light .btn:hover,.cp .paper .btn:hover{border-color:var(--black)}
.cp .btn.on-lime{background:var(--black);color:var(--lime);border-color:var(--black)}
.cp .btn.on-lime:hover{background:transparent;color:var(--black)}
.cp .btn svg{width:18px;height:18px;transition:transform .2s}
.cp .btn:hover svg{transform:translateX(4px)}

/* ---------- HERO (same as WebsiteDevelopment) ---------- */
.cp .hero{position:relative;overflow:hidden;background:#fff url(${HERO_BG}) center right / cover no-repeat;padding:clamp(130px,14vw,190px) 0 clamp(56px,7vw,100px);min-height:clamp(560px,80vh,820px);display:flex;align-items:center;color:#0a0a0a;font-family:'Inter','Helvetica Neue',Arial,sans-serif}
.cp .hero::before{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,rgba(255,255,255,.96) 0%,rgba(255,255,255,.85) 40%,rgba(255,255,255,0) 80%)}
.cp .hero .wrap{position:relative;z-index:1;width:100%;max-width:1400px;padding:0 clamp(24px,4vw,48px)}
.cp .hero-content{max-width:680px}
.cp .crumbs{font-size:13px;letter-spacing:.08em;color:#737373;margin-bottom:26px}
.cp .crumbs a{color:inherit;text-decoration:none}
.cp .crumbs a:hover{color:#65a30d}
.cp .hero h1{font-family:'Inter','Helvetica Neue',Arial,sans-serif;font-weight:700;letter-spacing:-0.025em;line-height:1.05;font-size:clamp(2.4rem,4.8vw,4.6rem);overflow-wrap:anywhere}
.cp .accent{font-family:'Playfair Display','Times New Roman',serif;font-style:italic;font-weight:400;letter-spacing:0;color:#65a30d}
.cp .hero-p{max-width:600px;font-size:clamp(16px,1.3vw,19px);line-height:1.7;color:#404040;margin:26px 0 38px}
.cp .hero-cta{display:flex;flex-wrap:wrap;gap:14px;align-items:center}
.cp .h-btn{display:inline-flex;align-items:center;gap:12px;text-decoration:none;border:0;cursor:pointer;background:linear-gradient(90deg,#a3e635 0%,#65a30d 100%);color:#000;font:600 15px 'Inter',sans-serif;padding:8px 8px 8px 26px;border-radius:999px;transition:transform .3s ease}
.cp .h-btn:hover{transform:scale(1.03)}
.cp .h-btn-ic{height:42px;width:42px;border-radius:50%;background:#fff;display:grid;place-items:center;font-size:17px;transition:transform .35s ease}
.cp .h-btn:hover .h-btn-ic{transform:translateX(2px) rotate(45deg)}
.cp .hero a:focus-visible{outline:2px solid #65a30d;outline-offset:3px}

/* split */
.cp .split{display:grid;grid-template-columns:1fr 1fr;gap:clamp(28px,5vw,80px);align-items:start}
.cp .stack p+p{margin-top:16px}

/* card grids */
.cp .grid{display:grid;gap:18px}
.cp .g3{grid-template-columns:repeat(3,1fr)}
.cp .g2{grid-template-columns:repeat(2,1fr)}
.cp .card{border-radius:20px;padding:28px;display:flex;flex-direction:column;gap:10px}
.cp .dark .card{background:var(--coal);border:1px solid var(--line-d)}
.cp .light .card{background:var(--paper)}
.cp .paper .card{background:var(--white);border:1px solid var(--line-l)}
.cp .card p{font-size:.98rem}
.cp .dark .card p{color:var(--mute-d)}
.cp .light .card p,.cp .paper .card p{color:var(--mute-l)}
.cp .dot{width:14px;height:14px;border-radius:50%;background:var(--lime);margin-bottom:10px;flex:none}
.cp .light .dot,.cp .paper .dot{box-shadow:0 0 0 3px var(--black)}
.cp .dark .card:hover{border-color:var(--lime)}

/* includes list */
.cp .rows{border-top:1px solid var(--line-l)}
.cp .row{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.4fr);gap:12px 40px;padding:22px 0;border-bottom:1px solid var(--line-l);align-items:baseline}
.cp .dark .rows,.cp .dark .row{border-color:var(--line-d)}
.cp .row h3{display:flex;gap:12px;align-items:center}
.cp .row h3::before{content:"";width:12px;height:12px;border-radius:50%;background:var(--lime);box-shadow:0 0 0 2px var(--black);flex:none}
.cp .dark .row h3::before{box-shadow:none}
.cp .row p{color:var(--mute-l)}
.cp .dark .row p{color:var(--mute-d)}

/* process */
.cp .steps{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(5,1fr);gap:0;counter-reset:s}
.cp .steps li{position:relative;padding:0 22px 0 0}
.cp .steps li::before{counter-increment:s;content:counter(s);display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:var(--lime);color:var(--black);font-family:'Bricolage Grotesque',sans-serif;font-weight:800;margin-bottom:18px;position:relative;z-index:1}
.cp .steps li::after{content:"";position:absolute;top:22px;left:44px;right:0;height:2px;background:var(--line-d)}
.cp .steps li:last-child::after{display:none}
.cp .steps h3{margin-bottom:8px}
.cp .steps p{color:var(--mute-d);font-size:.95rem}

/* compact white content band */
.cp .compact{padding:clamp(28px,3.5vw,44px) 0}
.cp .compact h2{font-size:clamp(1.35rem,2.4vw,1.85rem);max-width:none}
.cp .compact .band-in{display:grid;grid-template-columns:1.4fr .6fr;gap:clamp(20px,4vw,48px);align-items:center}
.cp .compact .band-in p{margin-top:8px;font-size:.95rem;color:var(--mute-l);max-width:64ch}
.cp .compact .band-in .btn{padding:13px 24px;font-size:.95rem}

/* case studies */
.cp .case{border-radius:20px;border:1px solid var(--line-d);background:var(--coal);padding:28px}
.cp .case dl{margin:16px 0 0;display:grid;gap:10px}
.cp .case dt{font-weight:600;color:var(--lime)}
.cp .case dd{margin:0;color:var(--mute-d)}

/* faq: white, two columns */
.cp .faq-sec{padding-top:clamp(16px,2.5vw,32px)}
.cp .faq{display:grid;grid-template-columns:1fr 1fr;gap:0 clamp(28px,5vw,72px);align-items:start}
.cp .faq-col{min-width:0;border-top:1px solid var(--line-l)}
.cp details{border-bottom:1px solid var(--line-l)}
.cp summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:20px;padding:20px 0;font-family:'Bricolage Grotesque',sans-serif;font-weight:700;font-size:clamp(1rem,1.5vw,1.15rem);letter-spacing:-0.01em;color:var(--black)}
.cp summary::-webkit-details-marker{display:none}
.cp summary::after{content:"+";flex:none;display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:var(--lime);color:var(--black);font-size:1.4rem;line-height:1;font-family:'DM Sans',sans-serif;font-weight:500}
.cp details[open] summary::after{content:"\\2212"}
.cp details p{padding:0 54px 22px 0;color:var(--mute-l);max-width:70ch}

/* ---------- formats slider ---------- */
.cp .fmt{display:grid;grid-template-columns:minmax(0,.7fr) minmax(0,1.5fr);gap:clamp(24px,4vw,64px);align-items:center}
.cp .fmt-side{padding-top:52px}
.cp .fmt-side h2{max-width:13ch}
.cp .fmt-side p{margin-top:18px;color:var(--mute-l);max-width:34ch;font-weight:500}
.cp .fmt-main{min-width:0}
.cp .fmt-nav{display:flex;justify-content:flex-end;gap:10px;margin-bottom:12px}
.cp .arw.lt{border-color:var(--black);color:var(--black)}
.cp .arw.lt:hover{background:var(--black);color:var(--lime)}
.cp .arw.lt:focus-visible{outline-color:var(--black)}
.cp .fmt-track{display:flex;gap:18px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain;padding:10px 0 18px}
.cp .fmt-track::-webkit-scrollbar{display:none}
.cp .fmt-card{position:relative;flex:0 0 calc((100% - 18px)/2);aspect-ratio:4/5;border-radius:22px;overflow:hidden;isolation:isolate;scroll-snap-align:start;color:#fff;background:#0b0b0b;display:flex;flex-direction:column;justify-content:flex-end;gap:8px;padding:clamp(18px,2vw,26px);transition:transform .45s cubic-bezier(.22,1,.36,1),box-shadow .45s}
.cp .fmt-img{position:absolute;inset:0;z-index:-2;background-size:cover;background-position:center;transition:transform .8s cubic-bezier(.22,1,.36,1)}
.cp .fmt-card::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(0,0,0,0) 30%,rgba(0,0,0,.6) 65%,rgba(0,0,0,.9) 100%);transition:background .45s}
.cp .fmt-card h3{font-size:clamp(1.15rem,1.7vw,1.4rem);color:#fff}
.cp .fmt-card h3::after{content:"";display:block;width:36px;height:3px;border-radius:3px;background:var(--lime);margin-top:10px;transition:width .4s cubic-bezier(.22,1,.36,1)}
.cp .fmt-card p{font-size:.92rem;line-height:1.5;color:rgba(255,255,255,.85)}
.cp .fmt-card .inline-link{margin-top:4px;color:var(--lime);font-size:.9rem}
.cp .fmt-card:hover,.cp .fmt-card:focus-within{transform:translateY(-6px);box-shadow:0 22px 44px rgba(0,0,0,.28)}
.cp .fmt-card:hover .fmt-img,.cp .fmt-card:focus-within .fmt-img{transform:scale(1.08)}
.cp .fmt-card:hover::before,.cp .fmt-card:focus-within::before{background:linear-gradient(180deg,rgba(101,163,13,.18) 10%,rgba(0,0,0,.68) 58%,rgba(0,0,0,.94) 100%)}
.cp .fmt-card:hover h3::after,.cp .fmt-card:focus-within h3::after{width:84px}
@media (max-width:1100px){.cp .fmt{grid-template-columns:1fr;align-items:start}.cp .fmt-side{padding-top:0}.cp .fmt-side h2{max-width:none}.cp .fmt-side p{max-width:60ch}}
@media (max-width:640px){.cp .fmt-card{flex-basis:84%;aspect-ratio:4/5}.cp .fmt-nav{justify-content:flex-start}}
@media (hover:none){.cp .fmt-card:hover{transform:none;box-shadow:none}}

/* ---------- audience slider ---------- */
.cp .aud-head{display:grid;grid-template-columns:1fr 1fr;gap:20px clamp(28px,5vw,64px);align-items:end;margin-bottom:clamp(24px,3.5vw,40px)}
.cp .aud-head h2{max-width:16ch}
.cp .aud-right{display:flex;align-items:flex-end;justify-content:space-between;gap:24px}
.cp .aud-right p{color:var(--mute-d);max-width:44ch;font-size:clamp(.95rem,1.2vw,1.05rem)}
.cp .aud-nav{display:flex;gap:10px;flex:none}
.cp .arw{width:48px;height:48px;border-radius:50%;border:1.5px solid var(--lime);background:transparent;color:var(--lime);display:grid;place-items:center;cursor:pointer;transition:background .2s,color .2s}
.cp .arw:hover{background:var(--lime);color:var(--black)}
.cp .arw svg{width:20px;height:20px}
.cp .arw:focus-visible{outline:3px solid var(--lime);outline-offset:3px}
.cp .aud-track{display:flex;gap:18px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain}
.cp .aud-track::-webkit-scrollbar{display:none}
.cp .aud-card{flex:0 0 calc((100% - 36px)/3);scroll-snap-align:start;min-height:200px}
@media (max-width:1100px){.cp .aud-card{flex-basis:calc((100% - 18px)/2)}}
@media (max-width:860px){.cp .aud-head{grid-template-columns:1fr}.cp .aud-head h2{max-width:none}}
@media (max-width:640px){.cp .aud-card{flex-basis:86%;min-height:0}.cp .aud-right{flex-direction:column;align-items:flex-start;gap:16px}.cp .arw{width:44px;height:44px}}

/* ---------- two panels with read more ---------- */
.cp .panels{align-items:start}
.cp .panel{border-radius:24px;padding:clamp(22px,3vw,34px);display:flex;flex-direction:column;align-items:flex-start}
.cp .panel.pb{background:var(--white);color:var(--black);border:1px solid var(--line-l)}
.cp .panel.pl{background:var(--lime);color:var(--black);border:1px solid var(--lime)}
.cp .panel h2{font-size:clamp(1.35rem,2.2vw,1.8rem);max-width:none}
.cp .panel p{margin-top:12px;font-size:.98rem}
.cp .panel.pb p{color:var(--mute-l)}
.cp .panel.pl p{color:#26300a}
.cp .panel-more[hidden]{display:none}
.cp .panel-actions{display:flex;flex-wrap:wrap;align-items:center;gap:12px 20px;margin-top:18px}
.cp .rm{background:transparent;color:var(--black);border:2px solid var(--black);border-radius:999px;padding:8px 20px;font:600 .9rem 'DM Sans',sans-serif;cursor:pointer;transition:background .2s,color .2s}
.cp .rm:hover{background:var(--black);color:var(--white)}
.cp .rm:focus-visible{outline:3px solid var(--black);outline-offset:3px}
.cp .inline-link{display:inline-block;margin-top:22px;font-weight:600;text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:2px}
.cp .panel .inline-link{margin-top:0;font-size:.92rem;color:var(--black)}
.cp .panel-actions .inline-link{margin-top:0;font-size:.95rem}
.cp .stack .panel-more p{margin-top:16px}
.cp .rm.on-dark{color:var(--lime);border-color:var(--lime)}
.cp .rm.on-dark:hover{background:var(--lime);color:var(--black)}
.cp .rm.on-dark:focus-visible{outline-color:var(--lime)}

/* ---------- marquee (industries) ---------- */
.cp .sr-only{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
.cp .mq{--fs:clamp(2rem,6vw,5rem);background:var(--white);color:var(--black);padding:clamp(36px,5vw,72px) 0 clamp(8px,1.5vw,16px);overflow:hidden;font-family:'Inter','Helvetica Neue',Arial,sans-serif}
.cp .mq-stage{position:relative;height:calc(var(--fs)*2.45)}
.cp .mq-big{position:absolute;top:0;left:0;display:flex;width:max-content;animation:mq-l 50s linear infinite}
.cp .mq-group{display:flex;flex:none}
.cp .mq-item{display:inline-flex;align-items:center;gap:.45em;padding-right:.45em;white-space:nowrap;text-transform:uppercase;font-weight:700;letter-spacing:-0.03em;line-height:1.1;font-size:var(--fs)}
.cp .mq-item.out b{color:transparent;-webkit-text-stroke:1.5px #0a0a0a}
.cp .mq-item b{font-weight:700}
.cp .mq-star{width:.5em;height:.5em;color:#65a30d;flex:none}
.cp .mq-ribbon{position:absolute;left:-6%;right:-6%;top:calc(var(--fs)*.78);transform:rotate(4deg);background:#0a0a0a;color:#fff;overflow:hidden;padding:clamp(10px,1.3vw,18px) 0}
.cp .mq-rtrack{display:flex;width:max-content;animation:mq-r 55s linear infinite}
.cp .mq-ribbon .mq-item{font-size:clamp(.8rem,1.5vw,1.35rem);letter-spacing:-0.01em;padding-right:1.4em;gap:1.4em}
.cp .mq-ribbon .mq-star{width:.95em;height:.95em;color:#a3e635}
@keyframes mq-l{to{transform:translateX(-50%)}}
@keyframes mq-r{from{transform:translateX(-50%)}to{transform:translateX(0)}}
@media (max-width:640px){.cp .mq-item.out b{-webkit-text-stroke:1px #0a0a0a}.cp .mq-ribbon{transform:rotate(3deg)}}

/* ---------- final cta (same style as WebsiteDevelopment) ---------- */
.cp .cta-sec{background:var(--white);padding:clamp(40px,6vw,80px) 0 clamp(40px,6vw,72px)}
.cp .cta-card{position:relative;overflow:hidden;background:#0b0b0b;color:#fff;border-radius:32px;padding:clamp(40px,7vw,88px) clamp(24px,5vw,64px);text-align:center;font-family:'Inter','Helvetica Neue',Arial,sans-serif}
.cp .cta-card::before{content:'';position:absolute;left:-64px;top:-96px;height:280px;width:280px;border-radius:50%;background:#65a30d;opacity:.3;filter:blur(64px);pointer-events:none}
.cp .cta-card>*{position:relative}
.cp .cta-card h2{font-family:'Inter','Helvetica Neue',Arial,sans-serif;font-weight:700;letter-spacing:-0.025em;line-height:1.05;font-size:clamp(1.9rem,4.2vw,3.4rem);max-width:20ch;margin:0 auto 18px}
.cp .cta-card .accent{color:#a3e635}
.cp .cta-card p{max-width:56ch;margin:0 auto 30px;color:rgba(244,239,230,.65);font-size:clamp(15px,1.2vw,17px);line-height:1.7}
.cp .cta-card .h-btn:focus-visible{outline-color:#a3e635}
@media (max-width:600px){.cp .cta-card{border-radius:24px}}
.cp .foot-note{padding:0 0 28px;font-size:.85rem;color:var(--mute-l);text-align:center;background:var(--white)}

/* ---------- laptop / small desktop ---------- */
@media (max-width:1100px){
  .cp .g3{grid-template-columns:repeat(2,1fr)}
  .cp .steps{grid-template-columns:repeat(3,1fr);row-gap:40px}
  .cp .steps li:nth-child(3)::after{display:none}
}

/* ---------- tablet ---------- */
@media (max-width:860px){
  .cp .split,.cp .compact .band-in{grid-template-columns:1fr}
  .cp .g2{grid-template-columns:1fr}
  .cp .row{grid-template-columns:1fr;gap:6px}
  .cp .faq{grid-template-columns:1fr}
  .cp .faq-col+.faq-col{border-top:0}
  .cp .hero{padding-top:118px;min-height:0;background-position:70% center}
  .cp .hero::before{background:rgba(255,255,255,.88)}
}

/* ---------- mobile ---------- */
@media (max-width:640px){
  .cp .g3{grid-template-columns:1fr}
  .cp .steps{grid-template-columns:1fr;row-gap:0}
  .cp .steps li{padding:0 0 32px 64px}
  .cp .steps li::before{position:absolute;left:0;top:0;margin:0}
  .cp .steps li::after,.cp .steps li:nth-child(3)::after{display:block;top:44px;bottom:0;left:21px;right:auto;width:2px;height:auto}
  .cp .steps li:last-child{padding-bottom:0}
  .cp .steps li:last-child::after{display:none}
  .cp .btn{width:100%}
  .cp .hero-cta{width:100%}
  .cp details p{padding-right:0}
}

@media (max-width:400px){.cp .h-btn{padding-left:20px;font-size:14px}.cp .h-btn-ic{height:38px;width:38px}}
@media (hover:none){.cp .h-btn:hover{transform:none}}
@media (prefers-reduced-motion:reduce){
  .cp *{transition:none!important}
  .cp .mq-big,.cp .mq-rtrack{animation:none!important}
}
`;

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const Cta = ({ onLime = false }) => (
  <a className={`btn${onLime ? " on-lime" : ""}`} href={LINKS.cta}>
    {CTA_TEXT}
    <Arrow />
  </a>
);

function Reveal({ children, delay = 0, as = "div", ...rest }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

const Chevron = ({ dir = "right" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={dir === "right" ? "M5 12h14M13 6l6 6-6 6" : "M19 12H5M11 6l-6 6 6 6"} />
  </svg>
);

const Star = () => (
  <svg className="mq-star" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
  </svg>
);

function useAutoSlide(cardSel, delay = 3200) {
  const ref = useRef(null);
  const paused = useRef(false);
  const reduce = useReducedMotion();

  const step = (dir) => {
    const el = ref.current;
    if (!el) return;
    const card = el.querySelector(cardSel);
    if (!card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 18;
    const w = card.getBoundingClientRect().width + gap;
    const max = el.scrollWidth - el.clientWidth;
    if (dir > 0 && el.scrollLeft >= max - 4) el.scrollTo({ left: 0, behavior: "smooth" });
    else if (dir < 0 && el.scrollLeft <= 4) el.scrollTo({ left: max, behavior: "smooth" });
    else el.scrollBy({ left: dir * w, behavior: "smooth" });
  };

  useEffect(() => {
    if (reduce) return undefined;
    const id = setInterval(() => {
      if (!paused.current) step(1);
    }, delay);
    return () => clearInterval(id);
  }, [reduce]);

  const handlers = {
    onMouseEnter: () => { paused.current = true; },
    onMouseLeave: () => { paused.current = false; },
    onFocus: () => { paused.current = true; },
    onBlur: () => { paused.current = false; },
    onTouchStart: () => { paused.current = true; },
    onTouchEnd: () => { setTimeout(() => { paused.current = false; }, 4000); },
  };
  return { ref, step, handlers };
}

function AudienceSlider() {
  const { ref, step, handlers } = useAutoSlide(".aud-card");
  return (
    <>
      <div className="aud-head">
        <h2>Who needs a professional company profile?</h2>
        <div className="aud-right">
          <p>{audIntro}</p>
          <div className="aud-nav">
            <button type="button" className="arw" aria-label="Previous" onClick={() => step(-1)}><Chevron dir="left" /></button>
            <button type="button" className="arw" aria-label="Next" onClick={() => step(1)}><Chevron dir="right" /></button>
          </div>
        </div>
      </div>
      <div className="aud-track" ref={ref} tabIndex={0} aria-label="Who needs a company profile" {...handlers}>
        {audiences.map(([t, d]) => (
          <article className="card aud-card" key={t}>
            <span className="dot" />
            <h3>{t}</h3>
            <p>{d}</p>
          </article>
        ))}
      </div>
    </>
  );
}

function FormatsSlider() {
  const { ref, step, handlers } = useAutoSlide(".fmt-card", 3600);
  return (
    <div className="fmt-main">
      <div className="fmt-nav">
        <button type="button" className="arw lt" aria-label="Previous format" onClick={() => step(-1)}><Chevron dir="left" /></button>
        <button type="button" className="arw lt" aria-label="Next format" onClick={() => step(1)}><Chevron dir="right" /></button>
      </div>
      <div className="fmt-track" ref={ref} tabIndex={0} aria-label="Company profile formats" {...handlers}>
        {formats.map(([t, d, img]) => (
          <article className="fmt-card" key={t}>
            <div className="fmt-img" style={{ backgroundImage: `url(${img})` }} aria-hidden="true" />
            <h3>{t}</h3>
            <p>{d}</p>
            {t === "Web company profile" && (
              <a className="inline-link" href={LINKS.website}>See our Website Development service</a>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

function Panel({ cls, title, intro, more, href, link }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`panel ${cls}`}>
      <h2>{title}</h2>
      <p>{intro}</p>
      <div className="panel-more" hidden={!open}>
        <p>{more}</p>
      </div>
      <div className="panel-actions">
        <button type="button" className="rm" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Read less" : "Read more"}
        </button>
        <a className="inline-link" href={href}>{link}</a>
      </div>
    </div>
  );
}

function DesignLed() {
  const [open, setOpen] = useState(false);
  return (
    <div className="stack lead" style={{ marginTop: 0 }}>
      <p>
        Many strong companies send a profile that was assembled in a hurry: inconsistent fonts, low-quality
        photos, dense paragraphs and no clear message. Buyers read that as a sign of how the company works.
      </p>
      <div className="panel-more" hidden={!open}>
        <p>
          We design the profile as part of your brand system, so it looks like your packaging, your website and
          your sales material. Because we are a branding agency first, your profile is built on your identity
          rather than a generic template.
        </p>
      </div>
      <div className="panel-actions">
        <button type="button" className="rm on-dark" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Show less" : "Learn more"}
        </button>
        <a className="inline-link" style={{ color: "var(--lime)" }} href={LINKS.branding}>
          See our Branding &amp; Logo Design service
        </a>
      </div>
    </div>
  );
}

function Marquee() {
  const copies = [0, 1, 2, 3];
  return (
    <section className="mq">
      <h2 className="sr-only">Industries we serve</h2>
      <div className="mq-stage">
        <div className="mq-big">
          {copies.map((c) => (
            <div className="mq-group" key={c} aria-hidden={c > 0 ? "true" : undefined}>
              {mqBig.map((t, i) => (
                <span className={`mq-item${i % 2 ? " out" : ""}`} key={t}><b>{t}</b><Star /></span>
              ))}
            </div>
          ))}
        </div>
        <div className="mq-ribbon" aria-hidden="true">
          <div className="mq-rtrack">
            {copies.map((c) => (
              <div className="mq-group" key={c}>
                {mqRibbon.map((t) => (
                  <span className="mq-item" key={t}><b>{t}</b><Star /></span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function CompanyProfile() {
  useEffect(() => {
    document.title = "Company Profile Design Agency in India | Creador Designs";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute(
      "content",
      "Company profile design for manufacturers, engineering firms and product brands. Print and digital profiles that build trust. Pune-based, pan-India."
    );
  }, []);

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "Company Profile Design",
        serviceType: "Company profile design",
        description:
          "Company profile design for manufacturers, engineering firms, product brands and service businesses. Print brochures, PDF profiles, capability decks and web profiles.",
        provider: { "@type": "Organization", name: "Creador Designs", url: SITE },
        areaServed: { "@type": "Country", name: "India" },
        url: `${SITE}/company-profile-design/`,
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "Services", item: `${SITE}${LINKS.services}` },
          { "@type": "ListItem", position: 3, name: "Company Profile Design", item: `${SITE}/company-profile-design/` },
        ],
      },
    ],
  };

  return (
    <main className="cp">
      <style>{css}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* HERO */}
      <section className="hero">
        <div className="wrap">
          <div className="hero-content">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link to={LINKS.home}>Home</Link> / <Link to={LINKS.services}>Services</Link> / Company Profile Design
            </nav>

            <Reveal as="h1">
              Company Profile Design for Companies That Need to Be <em className="accent">Taken Seriously</em>
            </Reveal>

            <Reveal as="p" delay={0.1} className="hero-p">
              Creador Designs is a Pune-based design agency that creates company profiles for manufacturers,
              engineering and industrial firms, product brands and service businesses across India. Your profile is
              often the first thing a buyer or procurement team reads. We design it so your scale, capability and
              track record are clear in the first few pages.
            </Reveal>

            <Reveal delay={0.2} className="hero-cta">
              <Link to={LINKS.cta} className="h-btn">
                {CTA_TEXT}
                <span className="h-btn-ic" aria-hidden="true">↗</span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* WHO NEEDS (auto-scroll slider) */}
      <section className="dark">
        <div className="wrap">
          <AudienceSlider />
        </div>
      </section>

      {/* WHAT IT INCLUDES */}
      <section className="paper">
        <div className="wrap">
          <div className="head">
            <h2>What does a company profile include?</h2>
            <p className="lead">
              The structure depends on your audience. A strong company profile usually covers six things. We decide the
              page order with you after reviewing who will read it and what they need to see first.
            </p>
          </div>
          <div className="rows">
            {includes.map(([t, d]) => (
              <div className="row" key={t}>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY DESIGN-LED */}
      <section className="dark">
        <div className="wrap split">
          <div>
            <h2>Why a design-led company profile works better</h2>
          </div>
          <DesignLed />
        </div>
      </section>

      {/* FORMATS (heading left, slider right) */}
      <section className="light">
        <div className="wrap fmt">
          <div className="fmt-side">
            <h2>Company profile formats we design</h2>
            <p>
              Most clients start with a PDF and a presentation, then add a printed brochure. We recommend the right
              combination after the audit.
            </p>
          </div>
          <FormatsSlider />
        </div>
      </section>

      {/* INDUSTRIAL + PRODUCT BRANDS */}
      <section className="light" style={{ paddingTop: 0 }}>
        <div className="wrap grid g2 panels">
          {panelData.map((p) => (
            <Panel key={p.cls} {...p} />
          ))}
        </div>
      </section>

      {/* WHAT YOU RECEIVE */}
      <section className="dark">
        <div className="wrap">
          <div className="head">
            <h2>What you receive</h2>
          </div>
          <div className="grid g3">
            {receive.map(([t, d]) => (
              <article className="card" key={t}>
                <span className="dot" />
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="dark" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="head" style={{ paddingTop: "clamp(40px,6vw,72px)", borderTop: "1px solid var(--line-d)" }}>
            <h2>Our company profile process</h2>
          </div>
          <ol className="steps">
            {process.map(([t, d]) => (
              <li key={t}>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CONTENT WRITING (white, compact) */}
      <section className="light compact">
        <div className="wrap band-in">
          <div>
            <h2>Can you write the content for our company profile?</h2>
            <p>
              Yes, if you need it. You can send your content and we design it, or we can structure and edit it with you
              from your notes, brochures and website. Your team checks every technical detail, figure and claim before
              anything is printed or shared.
            </p>
          </div>
          <div style={{ justifySelf: "start" }}>
            <Cta />
          </div>
        </div>
      </section>

      {/* CASE STUDIES (hidden until real, approved case studies are added) */}
      {caseStudies.length > 0 && (
        <section className="dark">
          <div className="wrap">
            <div className="head">
              <h2>Company profile case studies</h2>
            </div>
            <div className="grid g2">
              {caseStudies.map((c) => (
                <article className="case" key={c.client}>
                  <h3>{c.client}</h3>
                  <dl>
                    <div><dt>Industry</dt><dd>{c.industry}</dd></div>
                    <div><dt>Material designed</dt><dd>{c.material}</dd></div>
                    <div><dt>Scope</dt><dd>{c.scope}</dd></div>
                    <div><dt>Challenge</dt><dd>{c.challenge}</dd></div>
                    <div><dt>What we did</dt><dd>{c.did}</dd></div>
                    <div><dt>Result</dt><dd>{c.result}</dd></div>
                  </dl>
                  <a className="inline-link" style={{ color: "var(--lime)" }} href={c.link}>Read the full case study</a>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* INDUSTRIES (scrolling marquee) */}
      <Marquee />

      {/* FAQ (white, 2 columns) */}
      <section className="light faq-sec">
        <div className="wrap">
          <div className="head">
            <h2>Frequently asked questions</h2>
          </div>
          <div className="faq">
            {faqCols.map((col, i) => (
              <div className="faq-col" key={i}>
                {col.map(([q, a]) => (
                  <details key={q}>
                    <summary>{q}</summary>
                    <p>{a}</p>
                  </details>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="cta-sec">
        <div className="wrap">
          <Reveal className="cta-card">
            <h2>
              Ready to see where your current profile <em className="accent">falls short?</em>
            </h2>
            <p>
              Send us your current profile, website and sales material. We review them against your competitors and
              tell you what to fix first.
            </p>
            <Link to={LINKS.cta} className="h-btn">
              {CTA_TEXT}
              <span className="h-btn-ic" aria-hidden="true">↗</span>
            </Link>
          </Reveal>
        </div>
      </section>

      <p className="foot-note">Last updated: {LAST_UPDATED}</p>
    </main>
  );
}