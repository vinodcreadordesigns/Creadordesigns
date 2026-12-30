/* =========================================================
   PROJECTS DATA  ->  src/data/workData.js

   Har project ki 2 images, public/work/ folder me:
     image          -> LEFT, bada box    (2000 x 1000 px)
     secondaryImage -> RIGHT, chhota box (1200 x 675 px)

   Path me "public" nahi likhna: "/work/aura-skincare-main.jpg"

   Home page par sirf pehle 3 dikhte hain (SelectedWork.jsx me HOME_COUNT).
   /projects page par SAARE dikhte hain (3 per row desktop, 2 per row mobile).
   Naya project add karna ho to bas yahan list me ek object jod do.

   Naye fields (projects page card ke liye):
     slug    -> URL: /projects/aura-skincare  (har project ka alag, chhote letters, dash)
     metrics -> { conversion, aov, bounce }
     about   -> (optional) "About brand" text. Na do to description dikhega.
========================================================= */

export const WORK_SUB =
  "A collection of brands, products, and digital experiences built with intention.";

export const DEMO_DESCRIPTION =
  "We crafted a complete digital experience from the ground up — blending clean design, fast performance, and intuitive user flows. The result: a product users love and a brand that stands out.";

export const PROJECTS = [
  {
    slug: "aura-skincare",
    title: "Aura Skincare",
    category: "Brand Design",
    tags: ["Brand Design", "Packaging", "Logo"],
    year: "2026",
    link: "/projects/aura-skincare",
    image: "/work/aura-skincare-main.jpg",
    secondaryImage: "/work/aura-skincare-side.jpg",
    alt: "Aura Skincare brand design preview",
    description:
      "A calm, modern identity for a skincare line: logo, colour palette and packaging that feel clean and trustworthy.",
    metrics: { conversion: "+62%", aov: "+35%", bounce: "-22%" },
  },
  {
    slug: "nimbus-studio",
    title: "Nimbus Studio",
    category: "Website Design",
    tags: ["Website Design", "UI/UX"],
    year: "2026",
    link: "/projects/nimbus-studio",
    image: "/work/nimbus-studio-main.jpg",
    secondaryImage: "/work/nimbus-studio-side.jpg",
    alt: "Nimbus Studio website design preview",
    description:
      "A fast, responsive website with clear layouts and simple user flows, built to turn visitors into enquiries.",
    metrics: { conversion: "+48%", aov: "+29%", bounce: "-15%" },
  },
  {
    slug: "verve-packaging",
    title: "Verve Packaging",
    category: "Product Design",
    tags: ["Product Design", "Packaging"],
    year: "2026",
    link: "/projects/verve-packaging",
    image: "/work/verve-packaging-main.png",
    secondaryImage: "/work/verve-packaging-side.jpg",
    alt: "Verve Packaging product design preview",
    description:
      "Shelf-ready packaging with bold typography and a consistent look across the full product range.",
    metrics: { conversion: "+55%", aov: "+41%", bounce: "-26%" },
  },
  {
    slug: "loom-identity",
    title: "Loom Identity",
    category: "Graphic Design",
    tags: ["Graphic Design", "Branding"],
    year: "2026",
    link: "/projects/loom-identity",
    image: "/work/loom-identity-main.jpg",
    secondaryImage: "/work/loom-identity-side.jpg",
    alt: "Loom Identity graphic design preview",
    description:
      "A flexible visual identity system with logo, patterns and guidelines that keep every touchpoint consistent.",
    metrics: { conversion: "+44%", aov: "+33%", bounce: "-19%" },
  },
  {
    slug: "solstice-branding",
    title: "Solstice Branding",
    category: "Brand Design",
    tags: ["Brand Design", "Logo"],
    year: "2026",
    link: "/projects/solstice-branding",
    image: "/work/solstice-branding-main.jpg",
    secondaryImage: "/work/solstice-branding-side.jpg",
    alt: "Solstice Branding brand design preview",
    description:
      "A warm, confident brand identity with a memorable logo and a colour system built for print and digital.",
    metrics: { conversion: "+67%", aov: "+38%", bounce: "-24%" },
  },
  {
    slug: "halo-digital",
    title: "Halo Digital",
    category: "Website Design",
    tags: ["Website Design", "UI/UX"],
    year: "2026",
    link: "/projects/halo-digital",
    image: "/work/halo-digital-main.jpg",
    secondaryImage: "/work/halo-digital-side.jpg",
    alt: "Halo Digital website design preview",
    description:
      "A clean, conversion-focused website with strong visual hierarchy and a smooth experience on every screen size.",
    metrics: { conversion: "+58%", aov: "+31%", bounce: "-20%" },
  },

  /* ---------- Neeche ke 6 naye projects (total 12) ---------- */
  {
    slug: "dr-suggest",
    title: "Dr. Suggest",
    category: "Derma Skincare",
    tags: ["Derma Skincare", "E-commerce"],
    year: "2026",
    link: "/projects/dr-suggest",
    image: "/work/dr-suggest-main.jpg",
    secondaryImage: "/work/dr-suggest-side.jpg",
    alt: "Dr. Suggest project preview",
    description:
      "Dermatologist-backed skincare brand offering targeted solutions for acne, pigmentation and hydration, with clinically driven formulas designed for Indian skin and everyday, doctor-trusted use.",
    metrics: { conversion: "+78%", aov: "+54%", bounce: "-28%" },
  },
  {
    slug: "thecocolove",
    title: "TheCocoLove",
    category: "Sexual Wellness & Gifting",
    tags: ["Sexual Wellness & Gifting", "E-commerce"],
    year: "2026",
    link: "/projects/thecocolove",
    image: "/work/thecocolove-main.jpg",
    secondaryImage: "/work/thecocolove-side.jpg",
    alt: "TheCocoLove project preview",
    description:
      "Luxury libido-boosting chocolate brand that turns premium dark chocolate infused with natural aphrodisiacs into an intimate gifting essential for couples.",
    metrics: { conversion: "+110%", aov: "+74%", bounce: "-18%" },
  },
  {
    slug: "project-09",
    title: "Project Name 09",
    category: "Brand Design",
    tags: ["Brand Design"],
    year: "2026",
    link: "/projects/project-09",
    image: "/work/project-09-main.jpg",
    secondaryImage: "/work/project-09-side.jpg",
    alt: "Project 09 preview",
    description:
      "Yahan brand ke baare me 2-3 line likho. Brand kya bechta hai aur kis ke liye hai.",
    metrics: { conversion: "+83%", aov: "+52%", bounce: "-27%" },
  },
  {
    slug: "project-10",
    title: "Project Name 10",
    category: "Website Design",
    tags: ["Website Design"],
    year: "2026",
    link: "/projects/project-10",
    image: "/work/project-10-main.jpg",
    secondaryImage: "/work/project-10-side.jpg",
    alt: "Project 10 preview",
    description:
      "Yahan brand ke baare me 2-3 line likho. Brand kya bechta hai aur kis ke liye hai.",
    metrics: { conversion: "+39%", aov: "+25%", bounce: "-14%" },
  },
  {
    slug: "project-11",
    title: "Project Name 11",
    category: "Product Design",
    tags: ["Product Design"],
    year: "2026",
    link: "/projects/project-11",
    image: "/work/project-11-main.jpg",
    secondaryImage: "/work/project-11-side.jpg",
    alt: "Project 11 preview",
    description:
      "Yahan brand ke baare me 2-3 line likho. Brand kya bechta hai aur kis ke liye hai.",
    metrics: { conversion: "+71%", aov: "+46%", bounce: "-23%" },
  },
  {
    slug: "project-12",
    title: "Project Name 12",
    category: "Graphic Design",
    tags: ["Graphic Design"],
    year: "2026",
    link: "/projects/project-12",
    image: "/work/project-12-main.jpg",
    secondaryImage: "/work/project-12-side.jpg",
    alt: "Project 12 preview",
    description:
      "Yahan brand ke baare me 2-3 line likho. Brand kya bechta hai aur kis ke liye hai.",
    metrics: { conversion: "+66%", aov: "+37%", bounce: "-21%" },
  },
];