/* ------------------------------------------------------------------ */
/*  src/data/pricingData.js                                            */
/*  Source: Creador Designs Price List (Draft v3.1, 14 plans)          */
/*  All prices are in INR, EXCLUDING GST.                              */
/*  Plain data only: NO JSX in this file.                              */
/* ------------------------------------------------------------------ */

export const GST_RATE = 0.18;
export const SOCIAL_MIN_MONTHS = 3;

/* category = which "slot" a plan occupies in a custom plan.
   Only ONE plan per category can be chosen (avoids double charging). */
export const CATEGORIES = {
  brand: "Brand",
  packaging: "Packaging",
  social: "Social Media",
  website: "Website",
};

export const SERVICES = [
  {
    id: "logo-identity",
    name: "Logo & Brand Identity",
    category: "brand",
    plans: [
      {
        id: "logo-starter",
        name: "Logo Starter",
        price: 7999,
        unit: "per project",
        timeline: "4–5 days",
        ai: "AI research brief",
        desc: "A clean, professional logo to get started.",
        features: [
          "3 logo concepts",
          "3 mockups",
          "Social profile image",
          "B/W and colour versions",
          "Source files and copyright transfer",
        ],
      },
      {
        id: "logo-plus",
        name: "Logo Plus",
        price: 13999,
        unit: "per project",
        timeline: "6–8 days",
        ai: "AI research + concept lab",
        desc: "Logo plus the basic brand kit you need to look consistent.",
        featured: true,
        features: [
          "Everything in Logo Starter",
          "1 extra concept (4 in total)",
          "Colour palette and font pairing",
          "Business card, letterhead, envelope",
          "Social profile and cover",
          "Favicon, logo icon set and copyright transfer",
        ],
      },
      {
        id: "logo-identity",
        name: "Logo + Identity",
        price: 22999,
        unit: "per project",
        timeline: "1–2 weeks",
        ai: "Full AI research + concept suite",
        desc: "A complete identity system backed by deep research.",
        features: [
          "Everything in Logo Plus",
          "Competitor and audience research",
          "Brand guidelines (10+ pages)",
          "Stationery",
          "5 social templates",
          "Animated logo intro",
        ],
      },
    ],
  },
  {
    id: "brand-book",
    name: "Brand Book",
    category: "brand",
    plans: [
      {
        id: "brand-book",
        name: "Brand Book",
        price: 35000,
        unit: "per project",
        timeline: "2–3 weeks",
        ai: "AI research + concept lab",
        desc: "Your full brand rulebook, logo work included.",
        features: [
          "Everything in Logo + Identity",
          "15–20 page brand book PDF",
          "Voice and messaging",
          "Layout and grid rules",
          "10 social templates",
        ],
      },
      {
        id: "brand-book-pro",
        name: "Brand Book Pro",
        price: 44999,
        unit: "per project",
        timeline: "2–3 weeks",
        ai: "Full AI research + concept suite",
        desc: "The complete brand system for growing teams.",
        featured: true,
        features: [
          "Everything in Brand Book",
          "20+ page book and web version",
          "Complete asset library",
          "Packaging direction",
          "Team onboarding session",
        ],
      },
    ],
  },
  {
    id: "packaging",
    name: "Master Packaging Design",
    category: "packaging",
    plans: [
      {
        id: "packaging-essential",
        name: "Packaging Essential",
        price: 8999,
        unit: "per master design",
        timeline: "1 week",
        ai: "AI research brief",
        desc: "Shelf-ready packaging for one product.",
        features: [
          "1 master design",
          "3 concepts",
          "Realistic mockup",
          "CMYK print-ready files",
          "FSSAI compliance check",
          "Copyright transfer",
        ],
      },
      {
        id: "packaging-standard",
        name: "Packaging Standard",
        price: 14999,
        unit: "per master design",
        timeline: "2 weeks",
        ai: "AI research + concept lab",
        desc: "More concepts, shelf comparison and print support.",
        featured: true,
        features: [
          "1 master design",
          "4 concepts with shelf comparison",
          "Dieline with front and back mockups",
          "Material guidance",
          "FSSAI compliance check",
          "30 days of print support after delivery",
        ],
      },
    ],
  },
  {
    id: "social",
    name: "Social Media Management",
    category: "social",
    plans: [
      {
        id: "social-starter",
        name: "Social Starter",
        price: 15000,
        unit: "per month",
        timeline: "Monthly",
        ai: "AI research brief",
        desc: "Consistent presence on two platforms.",
        features: [
          "6 creative posts",
          "3 AI reels",
          "2 platforms (Instagram, Facebook)",
          "Content calendar",
          "Monthly report",
          "Meta ad support",
        ],
      },
      {
        id: "social-growth",
        name: "Social Growth",
        price: 28000,
        unit: "per month",
        timeline: "Monthly",
        ai: "AI research + concept lab",
        desc: "More content, more platforms, active community.",
        featured: true,
        features: [
          "6 creative posts, 3 carousels",
          "6 AI reels",
          "3 platforms (Instagram, Facebook, LinkedIn)",
          "Community replies",
          "Monthly strategy call and reporting",
          "Meta ad support and optimisation",
        ],
      },
      {
        id: "social-scale",
        name: "Social Scale",
        price: 48000,
        unit: "per month",
        timeline: "Monthly",
        ai: "Full AI research + concept suite",
        desc: "Camera-shot reels plus the full growth stack.",
        features: [
          "6 creative posts, 3 carousels",
          "4 AI reels",
          "4 camera-shot and edited reels",
          "3 platforms (Instagram, Facebook, LinkedIn)",
          "Community replies",
          "Monthly strategy call and reporting",
          "Meta ad support and optimisation",
        ],
      },
    ],
  },
  {
    id: "static-website",
    name: "Static Website",
    category: "website",
    plans: [
      {
        id: "website-essential",
        name: "Website Essential",
        price: 19999,
        unit: "per project",
        timeline: "1 week",
        ai: "AI research brief",
        desc: "A fast, clean website for your business.",
        features: [
          "Up to 6 pages",
          "Mobile friendly",
          "Contact and lead form",
          "On-page SEO and analytics",
          "1 year support",
        ],
      },
      {
        id: "website-standard",
        name: "Website Standard",
        price: 25999,
        unit: "per project",
        timeline: "2 weeks",
        ai: "AI research + concept lab",
        desc: "More pages, optimised content and lead integrations.",
        featured: true,
        features: [
          "Up to 10 pages",
          "Content writing for optimisation and AEO",
          "Mobile friendly",
          "WhatsApp integration",
          "Contact and lead form",
          "On-page SEO and analytics",
          "Email lead integration",
          "1 year support",
        ],
      },
    ],
  },
  {
    id: "ecommerce",
    name: "Ecommerce Website",
    category: "website",
    plans: [
      {
        id: "store-essential",
        name: "Store Essential",
        price: 44999,
        unit: "per project",
        timeline: "2–3 weeks",
        ai: "AI research brief",
        desc: "Launch your online store with everything set up.",
        features: [
          "Up to 25 products",
          "Theme in brand style",
          "Payment and courier setup",
          "Admin profile, user setup, Google Analytics, ecommerce mode setup",
          "Policy pages and basic SEO",
          "1 year support",
        ],
      },
      {
        id: "store-pro",
        name: "Store PRO",
        price: 79999,
        unit: "per project",
        timeline: "5–6 weeks",
        ai: "AI research + concept lab",
        desc: "A custom-designed store built to convert.",
        featured: true,
        features: [
          "Up to 50 products",
          "Everything in Store Essential",
          "Custom homepage and collections",
          "Custom product page design",
          "Email and SMS integration",
          "Analytics and ad pixels",
          "1 year support",
        ],
      },
    ],
  },
];

/* Flat list of all 14 plans, each tagged with its service + category */
export const ALL_PLANS = SERVICES.flatMap((s) =>
  s.plans.map((p) => ({
    ...p,
    serviceId: s.id,
    serviceName: s.name,
    category: s.category,
  }))
);

export const getPlan = (id) => ALL_PLANS.find((p) => p.id === id) || null;

/* ------------------------------------------------------------------ */
/*  Bundles                                                            */
/*  price = bundle price (ex GST). Saving is calculated, not stored.   */
/* ------------------------------------------------------------------ */
export const BUNDLES = [
  {
    id: "brand-starter",
    name: "Brand Starter",
    tagline: "Identity and a website, launch-ready.",
    price: 36999,
    planIds: ["logo-identity", "website-essential"],
    bonus: "1 month of Social Starter free (6 posts, 3 AI reels, Meta ad support)",
    bonusMonths: 1,
    bonusValue: 15000,
  },
  {
    id: "d2c-launch",
    name: "D2C Launch",
    tagline: "Brand, packaging and an online store.",
    price: 69999,
    planIds: ["logo-identity", "packaging-standard", "store-essential"],
    bonus: "1 month of Social Starter free (6 posts, 3 AI reels, Meta ad support)",
    bonusMonths: 1,
    bonusValue: 15000,
    featured: true,
  },
  {
    id: "complete-suite",
    name: "Complete Brand Suite",
    tagline: "Everything a growing brand needs.",
    price: 119999,
    planIds: ["brand-book-pro", "packaging-standard", "store-pro"],
    bonus: "2 months of Social Starter free (6 posts, 3 AI reels, Meta ad support each)",
    bonusMonths: 2,
    bonusValue: 30000,
  },
];

export const getBundle = (id) => BUNDLES.find((b) => b.id === id) || null;

/* ------------------------------------------------------------------ */
/*  Add-ons                                                            */
/*  Rush delivery is a percentage, handled separately in the quote.    */
/* ------------------------------------------------------------------ */
export const ADDONS = [
  { id: "packagingVariation", name: "Packaging variation (new flavour or SKU)", price: 2500, per: "variation", requires: "packaging" },
  { id: "packSize", name: "Packaging size adaptation or resize", price: 1000, per: "size", requires: "packaging" },
  { id: "extraLogoConcept", name: "Extra logo concept", price: 2000, per: "concept", requires: "brand" },
  { id: "extraSocialPlatform", name: "Additional social platform", price: 6000, per: "month", requires: "social", multiplyBySocialMonths: true },
  { id: "websiteMaintenance", name: "Website maintenance", price: 5000, per: "month", requires: "website", askMonths: true },
];

export const RUSH_RATE = 0.25; // +25% on project fees

/* ------------------------------------------------------------------ */
/*  Discount rules (custom plans only, one-time project fees only)     */
/* ------------------------------------------------------------------ */
export const DISCOUNT_RULES = [
  { minServices: 3, rate: 0.1 },
  { minServices: 2, rate: 0.05 },
]; // keep sorted high -> low

/* ------------------------------------------------------------------ */
/*  Step 2 goals: what the customer wants -> what we recommend         */
/* ------------------------------------------------------------------ */
export const GOALS = [
  {
    id: "new-brand",
    title: "Launch a new brand",
    text: "Logo, identity and a website to get started.",
    bundleId: "brand-starter",
    serviceIds: ["logo-identity", "brand-book"],
  },
  {
    id: "d2c",
    title: "Sell a product (D2C)",
    text: "Brand, packaging and an online store.",
    bundleId: "d2c-launch",
    serviceIds: ["packaging", "ecommerce"],
  },
  {
    id: "social",
    title: "Grow on social media",
    text: "Content, reels and ads, managed monthly.",
    bundleId: null,
    serviceIds: ["social"],
  },
  {
    id: "website",
    title: "Get a website",
    text: "A business website or a full online store.",
    bundleId: null,
    serviceIds: ["static-website", "ecommerce"],
  },
];

/* What happens after the customer confirms (shown on /pricing) */
export const PROCESS_STEPS = [
  { title: "Discover", text: "A short kickoff call to understand your goals." },
  { title: "Research", text: "AI research brief on your market and competitors." },
  { title: "Design", text: "Concepts built from the research." },
  { title: "Review", text: "Feedback and unlimited revisions on the chosen concept." },
  { title: "Deliver", text: "Source files, print-ready files and copyright transfer." },
];

/* Included in every plan */
export const INCLUDED_IN_ALL = [
  "AI research brief",
  "Source and print-ready files",
  "Copyright transfer",
  "Unlimited revisions on the chosen concept",
];