import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { ABOUT_PAGE, ABOUT } from "../data/content";
import { RevealText, SectionLabel, Counter } from "../components/UI";
import { fadeUp, viewport } from "../components/motion";

const SITE = "https://creadordesigns.com";
const URL = `${SITE}/about/`;
const CEO_IMG = "/team/ceo.png";
const EASE = [0.22, 1, 0.36, 1];

/* ================= SEO ================= */

const SEO = {
  title: "About Creador Designs | Creative Agency in Chinchwad, Pune",
  description:
    "Meet Creador Designs, a Pune creative agency founded by Shubham Pande, helping brands grow through thoughtful design.",
  image: `${SITE}/logo.png`,
};

const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE}/#organization`,
      name: "Creador Designs",
      url: `${SITE}/`,
      logo: `${SITE}/logo.png`,
      image: SEO.image,
      email: "contact@creadordesigns.com",
      telephone: ["+91 93250 26968", "+91 83299 13973"],
      address: {
        "@type": "PostalAddress",
        streetAddress: "Sr No 289, Shree Radha, 1st Floor, Ganesh Colony, Keshav Nagar",
        addressLocality: "Chinchwad, Pune",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
      founder: { "@id": `${URL}#founder` },
    },
    {
      "@type": "Person",
      "@id": `${URL}#founder`,
      name: "Shubham Pande",
      jobTitle: "Founder & CEO",
      image: `${SITE}${CEO_IMG}`,
      worksFor: { "@id": `${SITE}/#organization` },
    },
    {
      "@type": "AboutPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: SEO.title,
      description: SEO.description,
      inLanguage: "en-IN",
      about: { "@id": `${SITE}/#organization` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "About Us", item: URL },
      ],
    },
  ],
};

/* ================= CONTENT ================= */

const HIGHLIGHTS = ["Strategy first", "One creative partner", "Built for real use"];

const TAPE = ["LOGO & BRANDING", "PACKAGING DESIGN", "WEBSITE DEVELOPMENT", "DIGITAL MARKETING", "COMPANY PROFILE"];

const SERVICES = [
  { name: "Logo & Branding", text: "Logos, brand identity and guidelines.", href: "/logo-branding/" },
  { name: "Packaging Design", text: "Packaging that stands out on the shelf.", href: "/packaging-design/" },
  { name: "Website Development", text: "Fast, modern, responsive websites.", href: "/website-development/" },
  { name: "Digital Marketing", text: "Grow your reach, leads and sales.", href: "/digital-marketing/" },
  { name: "Company Profile", text: "Professional profiles that build trust.", href: "/company-profile-design/" },
  { name: "Marketing Materials", text: "Print and digital materials for your brand.", href: "/marketing-materials/" },
];

const WHY = [
  { title: "One creative partner", text: "Your brand stays consistent from logo to launch." },
  { title: "Business-first design", text: "Every decision starts with your audience and goals." },
  { title: "Practical output", text: "Files are prepared for print, production and screens." },
  { title: "Long-term thinking", text: "We grow when our clients grow." },
];

const VALUES = [
  { title: "Originality", text: "Work made for your brand, so it stands apart." },
  { title: "Honest communication", text: "Clear answers about scope, progress and what will work." },
  { title: "Attention to detail", text: "Files checked and prepared for print, production and screens." },
  { title: "Shared growth", text: "Our growth is tied to the growth of our clients." },
];

// Apne real profile links daalo. Khali link wala icon nahi dikhega.
const SOCIALS = [
  { label: "LinkedIn", href: "" },
  { label: "Instagram", href: "" },
  { label: "Facebook", href: "" },
];

/* ================= HELPERS ================= */

const reveal = {
  variants: fadeUp,
  initial: "hidden",
  whileInView: "show",
  viewport,
};

const H2 = "font-display text-3xl font-bold tracking-tightest sm:text-4xl md:text-6xl";
const WRAP = "mx-auto max-w-[1600px]";
const PAD = "px-5 py-12 sm:px-6 md:px-12 md:py-24";
const BTN = "inline-flex items-center justify-center rounded-full px-8 py-4 font-display text-sm font-semibold uppercase tracking-[0.1em] transition-colors hover:bg-[#15462a] hover:text-white";

const Marquee = ({ items, reverse }) => (
  <div className="overflow-hidden bg-white py-6" aria-hidden="true">
    <div className="-rotate-2 scale-105 overflow-hidden bg-[#15462a] py-4 shadow-xl">
      <motion.div
        className="flex w-max"
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      >
        {[...items, ...items].map((item, i) => (
          <span key={i} className="whitespace-nowrap px-6 font-display text-sm font-bold uppercase tracking-[0.1em] text-white md:px-10">
            {item} <span className="pl-6 md:pl-10">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  </div>
);

const Cards = ({ items, cols }) => (
  <div className={`grid gap-8 sm:grid-cols-2 ${cols}`}>
    {items.map((item) => (
      <motion.div key={item.title} {...reveal} className="border-t border-ink/10 pt-6">
        <h3 className="font-display text-xl font-semibold text-ink">{item.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{item.text}</p>
      </motion.div>
    ))}
  </div>
);

/* ================= PAGE ================= */

export default function AboutPage() {
  const hero = ABOUT_PAGE?.hero ?? {};
  const team = ABOUT_PAGE?.team ?? [];
  const quote = ABOUT_PAGE?.ceo?.quote;
  // "120Cr" jaisa crore wala stat hata diya jata hai
  const stats = (ABOUT?.stats ?? []).filter(
    (s) => !/\d\s*\+?\s*cr|crore/i.test(`${s.value}${s.suffix ?? ""} ${s.label}`)
  );
  const socials = SOCIALS.filter((s) => s.href);

  return (
    <div className="bg-cream">
      <Helmet htmlAttributes={{ lang: "en-IN" }}>
        <title>{SEO.title}</title>
        <meta name="description" content={SEO.description} />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <link rel="canonical" href={URL} />

        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Creador Designs" />
        <meta property="og:locale" content="en_IN" />
        <meta property="og:title" content={SEO.title} />
        <meta property="og:description" content={SEO.description} />
        <meta property="og:url" content={URL} />
        <meta property="og:image" content={SEO.image} />
        <meta property="og:image:alt" content="Creador Designs logo" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={SEO.title} />
        <meta name="twitter:description" content={SEO.description} />
        <meta name="twitter:image" content={SEO.image} />

        <script type="application/ld+json">{JSON.stringify(SCHEMA)}</script>
      </Helmet>

      {/* HERO */}
      <section className="relative flex min-h-[85svh] items-center overflow-hidden px-5 py-20 sm:px-8 md:px-12">
        <video
          autoPlay loop muted playsInline preload="metadata" aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
          src={hero.video || "/videos/mera-clip3.mp4"}
        />
        <div
          className="absolute inset-0"
          style={{ backgroundImage: "radial-gradient(ellipse 90% 80% at top right, rgba(255,255,255,.35) 0%, rgba(255,255,255,.85) 45%, #fff 75%)" }}
        />
        <div className={`relative z-10 w-full pt-16 sm:pt-24 md:pt-32 ${WRAP}`}>
          <SectionLabel>About Us</SectionLabel>
          <motion.h1 {...reveal} className="mt-5 font-display whitespace-nowrap text-[clamp(1rem,5vw,5rem)] font-thin uppercase leading-[0.95] tracking-tight text-ink">
            Creativity Is in Our DNA
          </motion.h1>
          <motion.p {...reveal} className="mt-6 max-w-3xl font-display text-lg leading-relaxed text-ink md:text-2xl">
            Our journey began in 2016 in Chinchwad, Pune. Founder Shubham Pande saw that agencies often overlooked what customers really needed, and built a team to do things differently.
          </motion.p>
          <motion.div {...reveal} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="/contact/" className={`${BTN} bg-black text-white`}>Start Your Project</a>
            <a href="/projects/" className={`${BTN} border border-ink/30 text-ink`}>View Our Work</a>
          </motion.div>
          <ul className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-8">
            {HIGHLIGHTS.map((h) => (
              <li key={h} className="text-sm font-medium uppercase tracking-[0.14em] text-ink">
                <span className="text-[#15462a]" aria-hidden="true">✦ </span>{h}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Marquee items={TAPE} />

      {/* STATS (content.js se) */}
      {stats.length > 0 && (
        <section className="bg-black">
          <div className={`grid grid-cols-2 md:grid-cols-4 ${WRAP}`}>
            {stats.map((s) => (
              <div key={s.label} className="px-4 py-9 text-center md:py-12">
                <div className="font-display text-4xl font-thin text-white md:text-7xl">
                  <Counter to={s.value} suffix={s.suffix} />
                </div>
                <p className="mt-3 text-xs uppercase tracking-[0.16em] text-white/60">{s.label}</p>
              </div>
            ))}
            <div className="px-4 py-9 text-center md:py-12">
              <div className="font-display text-4xl font-thin text-white md:text-7xl">DNA</div>
              <p className="mt-3 text-xs uppercase tracking-[0.16em] text-white/60">Creativity-first agency</p>
            </div>
          </div>
        </section>
      )}

      {/* STORY */}
      <section className={`bg-white ${PAD}`}>
        <div className={`grid gap-10 md:grid-cols-2 md:gap-20 ${WRAP}`}>
          <h2 className={`${H2} text-ink`}>The story behind our mark</h2>
          <motion.div {...reveal} className="space-y-4 text-base leading-relaxed text-muted md:text-lg">
            <p>Our logo is inspired by the blackbuck, a graceful Indian antelope. It reflects our founder's love of nature and our aim to create work that is distinctive and memorable.</p>
            <p>We help startups and growing businesses look credible and get noticed. We believe our growth is tied to the growth of our clients.</p>
          </motion.div>
        </div>
      </section>

      {/* SERVICES: internal links */}
      <section className={PAD}>
        <div className={WRAP}>
          <h2 className={`${H2} mb-10 text-ink`}>What we do</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <a key={s.name} href={s.href} className="group border-t border-ink/10 pt-6">
                <h3 className="font-display text-xl font-semibold text-ink group-hover:text-[#15462a]">{s.name}</h3>
                <p className="mt-3 text-sm text-muted sm:text-base">{s.text}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className={`bg-white ${PAD}`}>
        <div className={WRAP}>
          <h2 className={`${H2} mb-10 text-ink`}>Why choose Creador</h2>
          <Cards items={WHY} cols="lg:grid-cols-4" />
        </div>
      </section>

      {/* VALUES */}
      <section className={PAD}>
        <div className={WRAP}>
          <h2 className={`${H2} mb-10 text-ink`}>What we stand for</h2>
          <Cards items={VALUES} cols="lg:grid-cols-4" />
        </div>
      </section>

      {/* FOUNDER */}
      <section className={`bg-black ${PAD}`}>
        <div className={`grid items-center gap-10 md:grid-cols-[0.9fr_1.3fr] md:gap-20 ${WRAP}`}>
          <motion.img
            {...reveal}
            src={CEO_IMG}
            alt="Shubham Pande, Founder and CEO of Creador Designs"
            width="800" height="1000" loading="lazy" decoding="async"
            className="mx-auto aspect-[4/5] h-auto w-full max-w-md rounded-2xl object-cover"
          />
          <div>
            <h2 className={`${H2} text-cream`}>Meet Shubham Pande</h2>
            <p className="mt-3 text-[#5fbf86]">Founder &amp; CEO</p>
            {quote && <RevealText text={`"${quote}"`} className="mt-6 font-display text-xl italic text-cream md:text-3xl" />}
            <div className="mt-6 max-w-2xl space-y-4 leading-relaxed text-cream/70">
              <p>Shubham Pande turned a love of art into a design agency with a clear purpose: listen closely to clients and deliver work that helps them grow. He holds a Bachelor of Fine Arts degree (2014).</p>
              <p>He leads as a mentor and motivator. His love of nature and wildlife led him to start World for Nature, a non-profit initiative that rescues animals and runs awareness programmes.</p>
              <p>His vision: a design team that understands customer needs, creates original work and grows together with its clients.</p>
            </div>
            {socials.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-3">
                {socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className={`${BTN} border border-cream/25 text-cream`}>
                    {s.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* TEAM (content.js se) */}
      {team.length > 0 && (
        <section className={PAD}>
          <div className={WRAP}>
            <h2 className={`${H2} mb-10 text-ink`}>The people behind the work</h2>
            <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
              {team.map((m) => (
                <motion.div key={m.name} {...reveal} className="group">
                  <div className="overflow-hidden rounded-sm">
                    <img
                      src={m.image} alt={`${m.name}, ${m.role} at Creador Designs`}
                      loading="lazy" decoding="async"
                      className="aspect-[3/4] w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                    />
                  </div>
                  <h3 className="mt-3 font-display font-semibold text-ink">{m.name}</h3>
                  <p className="text-sm text-muted">{m.role}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      <Marquee items={TAPE} reverse />

      {/* CTA */}
      <section className={`bg-white text-center ${PAD}`}>
        <h2 className={`${H2} text-ink`}>Let's create your next story together</h2>
        <a href="/contact/" className={`${BTN} mt-8 bg-black text-white`}>Talk to our team</a>
      </section>
    </div>
  );
}