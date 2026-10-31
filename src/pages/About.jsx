import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { ABOUT_PAGE, ABOUT } from "../data/content";
import { RevealText, SectionLabel, Counter } from "../components/UI";
import { fadeUp, viewport } from "../components/motion";

// Local CEO portrait. This file lives in the /public folder
// (public/team/ceo.png), so it's referenced by path rather than
// imported as a module — Vite/CRA serve /public assets from the
// site root, so "public/team/ceo.png" becomes "/team/ceo.png".
const ceoPortrait = "/team/ceo.png";

const EASE = [0.22, 1, 0.36, 1];

/* =========================================================
   SOCIAL ICONS
   lucide-react dropped brand/logo icons in v1, so these are
   small local inline-SVG replacements — no extra dependency.
========================================================= */

const LinkedinIcon = ({ size = 16, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    {...props}
  >
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.03-1.85-3.03-1.86 0-2.14 1.45-2.14 2.94v5.66H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.28 2.38 4.28 5.47v6.27zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z" />
  </svg>
);

const InstagramIcon = ({ size = 16, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const FacebookIcon = ({ size = 16, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    {...props}
  >
    <path d="M13.5 22v-8.2h2.76l.41-3.2H13.5V8.56c0-.93.26-1.56 1.59-1.56h1.7V4.14C16.5 4.1 15.5 4 14.35 4 11.9 4 10.23 5.49 10.23 8.23v2.37H7.5v3.2h2.73V22h3.27z" />
  </svg>
);

/* =========================================================
   GOOGLE "G" ICON
   Small local inline-SVG in Google's brand colors, used only
   as a functional attribution mark on the reviews widget.
========================================================= */

const GoogleGIcon = ({ size = 18, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" {...props}>
    <path
      fill="#4285F4"
      d="M45.12 24.5c0-1.56-.14-3.06-.4-4.5H24v8.51h11.84c-.51 2.75-2.06 5.08-4.39 6.64v5.52h7.11c4.16-3.83 6.56-9.47 6.56-16.17z"
    />
    <path
      fill="#34A853"
      d="M24 46c5.94 0 10.92-1.97 14.56-5.33l-7.11-5.52c-1.97 1.32-4.49 2.1-7.45 2.1-5.73 0-10.58-3.87-12.31-9.07H4.34v5.7C7.96 41.07 15.4 46 24 46z"
    />
    <path
      fill="#FBBC05"
      d="M11.69 28.18A13.98 13.98 0 0 1 10.9 24c0-1.45.25-2.86.7-4.18v-5.7H4.34A21.99 21.99 0 0 0 2 24c0 3.55.85 6.91 2.34 9.88l7.35-5.7z"
    />
    <path
      fill="#EA4335"
      d="M24 10.75c3.23 0 6.13 1.11 8.41 3.29l6.31-6.31C34.91 4.18 29.93 2 24 2 15.4 2 7.96 6.93 4.34 14.12l7.35 5.7c1.73-5.2 6.58-9.07 12.31-9.07z"
    />
  </svg>
);

const HERO_VIDEO_FALLBACK = "/videos/mera-clip3.mp4";

/* =========================================================
   ANIMATION VARIANTS
========================================================= */

const staggerContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const gridItem = {
  hidden: {
    opacity: 0,
    y: 32,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: EASE,
    },
  },
};

const fadeScale = {
  hidden: {
    opacity: 0,
    scale: 1.04,
  },
  show: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.9,
      ease: EASE,
    },
  },
};

/* =========================================================
   HERO LETTER ANIMATION
========================================================= */

const HeroLetterText = ({ text, className = "" }) => {
  const letters = text.split("");

  return (
    <motion.h1 className={className}>
      {letters.map((letter, index) => (
        <motion.span
          key={`${letter}-${index}`}
          className="inline-block"
          initial={{
            scale: 1,
            opacity: 0.8,
          }}
          animate={{
            scale: [1, 1.35, 1],
            opacity: [0.8, 1, 1],
          }}
          transition={{
            duration: 0.7,
            delay: index * 0.09,
            ease: "easeInOut",
          }}
        >
          {letter === " " ? "\u00A0" : letter}
        </motion.span>
      ))}
    </motion.h1>
  );
};

/* =========================================================
   TAPE DATA
========================================================= */

const tapeItems = [
  "CREATIVE DESIGN",
  "YOUR TEXT HERE",
  "DIGITAL EXPERIENCE",
  "YOUR TEXT HERE",
  "CREATIVE STUDIO",
];

const serviceItems = [
  "GRAPHIC DESIGN",
  "LOGO",
  "WEBSITE",
  "DIGITAL MARKETING",
  "BRANDING",
  "UI/UX DESIGN",
];

/* =========================================================
   GOOGLE REVIEWS DATA
   Swap in your real reviews (and, ideally, pull these live
   from the Google Places API instead of hardcoding them).
========================================================= */

const REVIEWER_COLORS = ["#F28B82", "#FBBC04", "#34A853", "#4285F4", "#AF5CF7"];

const googleReviews = [
  {
    name: "Priya Sharma",
    initial: "P",
    rating: 5,
    date: "2 weeks ago",
    reviewCount: "14 reviews",
    text: "Incredible attention to detail from brief to final delivery. The team understood our brand instantly and the website they built has already lifted our conversions.",
  },
  {
    name: "Arjun Mehta",
    initial: "A",
    rating: 5,
    date: "1 month ago",
    reviewCount: "6 reviews",
    text: "Best design studio we've worked with. Fast turnarounds, clear communication, and the branding work genuinely stands out from anything our competitors have.",
  },
  {
    name: "Sara Patel",
    initial: "S",
    rating: 4,
    date: "1 month ago",
    reviewCount: "22 reviews",
    text: "Great creative instincts and very responsive throughout the project. Would have liked a bit more flexibility on timelines, but the end result made up for it.",
  },
  {
    name: "Rohan Desai",
    initial: "R",
    rating: 5,
    date: "2 months ago",
    reviewCount: "9 reviews",
    text: "They rebuilt our entire digital presence — logo, site, and marketing collateral — in under six weeks. Professional team that actually listens.",
  },
  {
    name: "Neha Kulkarni",
    initial: "N",
    rating: 5,
    date: "3 months ago",
    reviewCount: "31 reviews",
    text: "From the first call it was clear this team cares about outcomes, not just aesthetics. Our new UI/UX has cut support tickets in half.",
  },
];

/* =========================================================
   REVIEW CAROUSEL HELPERS
   Builds keyframes for a horizontal track that advances one
   card at a time, pausing briefly at each stop, then looping
   forever. The reviews array is duplicated so the loop point
   is invisible.
========================================================= */

const REVIEW_CARD_WIDTH = 300; // px — narrower so 2+ cards peek on mobile screens
const REVIEW_CARD_GAP = 16; // px, matches Tailwind gap-4
const REVIEW_STEP = REVIEW_CARD_WIDTH + REVIEW_CARD_GAP;

function buildStepKeyframes(steps, stepSize, pauseTime = 1, moveTime = 0.6) {
  const values = [0];
  const times = [0];
  const total = steps * (pauseTime + moveTime);
  let elapsed = 0;

  for (let i = 1; i <= steps; i++) {
    // hold at the current position
    elapsed += pauseTime;
    values.push(values[values.length - 1]);
    times.push(elapsed / total);

    // slide to the next card
    elapsed += moveTime;
    values.push(-(stepSize * i));
    times.push(elapsed / total);
  }

  return { values, times, duration: total };
}

/* =========================================================
   WHY CREADOR DATA
========================================================= */

const whyItems = [
  {
    title: "Strategy first",
    description:
      "Every deliverable is grounded in a clear read of the brand, audience, and goal before a single pixel gets placed.",
  },
  {
    title: "Senior hands only",
    description:
      "No hand-offs to juniors mid-project he people who pitch the work are the same people who build it.",
  },
  {
    title: "Built to scale",
    description:
      "We ship systems, not one-off screens: components and rules that keep working as your brand grows.",
  },
  {
    title: "Direct feedback loops",
    description:
      "Weekly check-ins and async updates mean nothing sits in a black box for weeks at a time.",
  },
];

const StarRating = ({ rating, size = 13, delayStep = 0.06 }) => (
  <div className="flex gap-0.5">
    {Array.from({ length: 5 }).map((_, i) => (
      <motion.span
        key={i}
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{
          delay: i * delayStep,
          duration: 0.35,
          ease: "backOut",
        }}
      >
        <Star
          size={size}
          className={
            i < rating
              ? "fill-[#FBBC04] text-[#FBBC04]"
              : "fill-transparent text-cream/20"
          }
        />
      </motion.span>
    ))}
  </div>
);

/* =========================================================
   INFINITE MARQUEE
========================================================= */

const TapeStrip = ({
  children,
  direction = "left",
  className = "",
}) => {
  return (
    <div
      className={`relative w-full overflow-hidden ${className}`}
      style={{
        transform: "rotate(-2deg) scale(1.04)",
      }}
    >
      <motion.div
        className="flex w-max"
        animate={{
          x:
            direction === "left"
              ? ["0%", "-50%"]
              : ["-50%", "0%"],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};

/* =========================================================
   CEO SOCIAL LINKS
   Yahan apne asli profile URLs daalo. Agar data/content.js me
   ceo.linkedin / ceo.instagram / ceo.facebook diye hain to wo
   in default links ko override kar denge.
========================================================= */

const CEO_SOCIAL_DEFAULTS = {
  linkedin: "https://www.linkedin.com/in/your-username",
  instagram: "https://www.instagram.com/your-username",
  facebook: "https://www.facebook.com/your-username",
};

/* =========================================================
   ABOUT PAGE
========================================================= */

export default function AboutPage() {
  const { hero, gallery, ceo, team, values } = ABOUT_PAGE;

  const pageTitle = `${hero.heading} | About Us`;
  const pageDescription = hero.intro;

  const canonicalUrl =
    typeof window !== "undefined"
      ? window.location.href
      : "";



  // Teeno icons hamesha dikhenge
  const ceoSocials = [
    { key: "linkedin", label: "LinkedIn", href: ceo.linkedin || CEO_SOCIAL_DEFAULTS.linkedin, Icon: LinkedinIcon },
    { key: "instagram", label: "Instagram", href: ceo.instagram || CEO_SOCIAL_DEFAULTS.instagram, Icon: InstagramIcon },
    { key: "facebook", label: "Facebook", href: ceo.facebook || CEO_SOCIAL_DEFAULTS.facebook, Icon: FacebookIcon },
  ];

  return (
    <div className="bg-cream">
      <Helmet>
        <title>{pageTitle}</title>

        <meta
          name="description"
          content={pageDescription}
        />

        <link
          rel="canonical"
          href={canonicalUrl}
        />

        {/* Open Graph */}
        <meta
          property="og:type"
          content="website"
        />

        <meta
          property="og:title"
          content={pageTitle}
        />

        <meta
          property="og:description"
          content={pageDescription}
        />

        <meta
          property="og:image"
          content={gallery?.[0]}
        />

        <meta
          property="og:url"
          content={canonicalUrl}
        />

        {/* Twitter */}
        <meta
          name="twitter:card"
          content="summary_large_image"
        />

        <meta
          name="twitter:title"
          content={pageTitle}
        />

        <meta
          name="twitter:description"
          content={pageDescription}
        />

        <meta
          name="twitter:image"
          content={gallery?.[0]}
        />

        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AboutPage",
            name: pageTitle,
            description: pageDescription,
            mainEntity: {
              "@type": "Organization",
              employee: team?.map((m) => ({
                "@type": "Person",
                name: m.name,
                jobTitle: m.role,
                image: m.image,
              })),
            },
          })}
        </script>
      </Helmet>

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative flex min-h-[70vh] items-center overflow-hidden px-5 sm:px-6 md:min-h-[85vh] md:px-12">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
          src={hero.video || HERO_VIDEO_FALLBACK}
        />

        {/* White Overlay */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 90% 80% at top right, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.85) 45%, rgba(255,255,255,1) 75%)",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-[1600px] py-16 md:py-0">
          <SectionLabel>
            {hero.label}
          </SectionLabel>

          <HeroLetterText
            text={hero.heading}
            className="mt-5 max-w-full break-words font-display text-4xl font-thin uppercase leading-[0.95] tracking-tight text-ink sm:text-5xl md:mt-6 md:text-7xl lg:text-8xl xl:text-9xl"
          />

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            style={{
              fontWeight: 100,
            }}
            className="mt-6 max-w-full font-display text-base leading-relaxed text-ink sm:text-lg md:mt-8 md:max-w-2xl md:text-2xl lg:text-3xl"
          >
            {hero.intro}
          </motion.p>
        </div>
      </section>

      {/* =====================================================
          STRIP 01
          RIGHT → LEFT
===================================================== */}

      <section className="relative z-20 -mt-5 overflow-hidden bg-white py-5 sm:py-7 md:py-9">
        <TapeStrip
          direction="left"
          className="bg-lime-400 py-3 shadow-xl sm:py-5 md:py-6"
        >
          {[...tapeItems, ...tapeItems].map(
            (item, index) => (
              <div
                key={`${item}-${index}`}
                className="flex shrink-0 items-center"
              >
                <span className="whitespace-nowrap px-4 font-display text-[10px] font-semibold uppercase tracking-[0.14em] text-black sm:px-8 sm:text-xs md:px-14 md:text-sm">
                  {item}
                </span>

                <span className="text-base font-black text-black sm:text-xl md:text-2xl">
                  ✦
                </span>
              </div>
            )
          )}
        </TapeStrip>
      </section>

      {/* =====================================================
          STATS
===================================================== */}

      <section className="relative overflow-hidden bg-black">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mx-auto grid max-w-[1600px] grid-cols-2 md:grid-cols-4"
        >
          {ABOUT.stats.map((s, index) => (
            <motion.div
              key={s.label}
              variants={gridItem}
              className={`
                px-4 py-7 text-center
                sm:px-5 sm:py-9
                md:px-8 md:py-12
                ${index % 2 !== 0 ? "border-l border-white/20" : ""}
                ${index % 4 === 0 ? "md:border-l-0" : "md:border-l md:border-white/20"}
              `}
            >
              <div className="font-display text-3xl font-thin tracking-tight text-white sm:text-5xl md:text-7xl lg:text-8xl">
                <Counter
                  to={s.value}
                  suffix={s.suffix}
                />
              </div>

              <p className="mt-2 font-display text-[9px] font-medium uppercase tracking-[0.16em] text-white/60 sm:mt-3 sm:text-[10px] md:text-xs">
                {s.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* =====================================================
          STRIP 02
          LEFT → RIGHT
===================================================== */}

      <section className="relative z-20 overflow-hidden bg-white py-5 sm:py-7 md:py-9">
        <TapeStrip
          direction="right"
          className="bg-lime-400 py-3 shadow-xl sm:py-5 md:py-6"
        >
          {[...serviceItems, ...serviceItems].map(
            (item, index) => (
              <div
                key={`${item}-${index}`}
                className="flex shrink-0 items-center"
              >
                <span className="text-base font-black text-black sm:text-xl md:text-2xl">
                  ✦
                </span>

                <span className="whitespace-nowrap px-4 font-display text-xs font-bold uppercase tracking-[0.08em] text-black sm:px-7 sm:text-sm md:px-12 md:text-lg">
                  {item}
                </span>

                <span className="text-lg font-light text-black/40 sm:text-2xl">
                  /
                </span>
              </div>
            )
          )}
        </TapeStrip>
      </section>

      {/* =====================================================
          WHY CREADOR
===================================================== */}

      <section className="bg-white px-5 py-12 sm:px-6 md:px-12 md:py-24">
        <div className="mx-auto max-w-[1600px]">
          <div className="grid gap-10 md:grid-cols-2 md:gap-20">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewport}
              transition={{ duration: 0.7, ease: EASE }}
            >
              <SectionLabel>
                Why Creador
              </SectionLabel>

              <RevealText
                text="Design that earns its place, not just its polish"
                className="mt-4 font-display text-3xl font-bold tracking-tightest text-ink sm:text-4xl md:text-6xl"
              />

              <p className="mt-6 max-w-lg text-sm text-muted leading-relaxed sm:text-base">
                We're not interested in decoration for its own sake. Every
                project starts with a question what does this brand need
                to say, and to whom before a single pixel gets placed. The
                result is work that looks considered because it is:
                grounded in strategy, sharpened by craft, and built to hold
                up long after launch.
              </p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              className="grid gap-x-6 gap-y-8 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-10"
            >
              {whyItems.map((item, i) => (
                <motion.div
                  key={item.title}
                  variants={gridItem}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="border-t border-ink/10 pt-6"
                >
                  <span className="font-display text-sm text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <h3 className="mt-3 font-display text-lg font-semibold text-ink sm:text-xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm text-muted leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================
          VALUES
===================================================== */}

      {values?.length > 0 && (
        <section className="px-5 py-10 sm:px-6 md:px-12 md:py-14">
          <div className="mx-auto max-w-[1600px]">
            <SectionLabel>
              What We Stand For
            </SectionLabel>

            <RevealText
              text="The principles that guide every project"
              className="mt-4 max-w-3xl font-display text-3xl font-bold tracking-tightest text-ink sm:text-4xl md:text-6xl"
            />

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              className="mt-10 grid gap-x-6 gap-y-8 sm:gap-x-8 sm:gap-y-10 md:mt-12 md:grid-cols-3"
            >
              {values.map((v, i) => (
                <motion.div
                  key={v.title}
                  variants={gridItem}
                  whileHover={{
                    y: -4,
                  }}
                  transition={{
                    duration: 0.3,
                    ease: EASE,
                  }}
                  className="border-t border-ink/10 pt-6"
                >
                  <span className="font-display text-sm text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <h3 className="mt-3 font-display text-xl font-semibold text-ink sm:text-2xl">
                    {v.title}
                  </h3>

                  <p className="mt-3 text-sm text-muted leading-relaxed sm:text-base">
                    {v.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* =====================================================
          CEO
          Black canvas, portrait on the left, quote card on the
          right with a black → lime gradient (matches the
          marquee strips). Social icons: LinkedIn, Instagram,
          Facebook — only rendered when the URL exists in data.
===================================================== */}

      <section className="relative overflow-hidden bg-black px-5 py-14 sm:px-6 md:px-12 md:py-24">
        {/* faint ambient glow, echoes the lime accent used across the page */}
        <motion.div
          className="pointer-events-none absolute left-1/2 top-1/3 h-[240px] w-[240px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-[80px] sm:h-[360px] sm:w-[360px] sm:blur-[100px] md:left-0 md:h-[520px] md:w-[520px] md:-translate-x-40 md:top-1/2"
          style={{ backgroundColor: "#a3e635" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.2 }}
          viewport={viewport}
          transition={{ duration: 1.2, ease: EASE }}
        />

        <div className="relative mx-auto grid max-w-[1600px] items-center gap-10 md:grid-cols-[0.9fr_1.3fr] md:gap-20">
          <motion.div
            variants={fadeScale}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            whileHover={{ scale: 1.015 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="relative mx-auto w-full max-w-xs overflow-hidden rounded-2xl sm:max-w-sm md:mx-0 md:max-w-md"
          >
            <motion.img
              src={ceoPortrait}
              alt={`${ceo.name}, ${ceo.role}`}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full object-cover"
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* corner accent that draws in after the image reveals */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={viewport}
              transition={{ delay: 0.5, duration: 0.6, ease: EASE }}
              style={{ transformOrigin: "left" }}
              className="absolute bottom-0 left-0 h-1 w-full bg-lime-400"
            />
          </motion.div>

          <div className="relative overflow-hidden rounded-2xl border border-lime-400/20 p-5 shadow-2xl sm:p-8 md:p-12">
            <div
              className="absolute inset-0 -z-10"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, #000000 0%, #0b1405 45%, #14210a 75%, #1f2e0d 100%)",
              }}
            />

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewport}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <SectionLabel dark>
                Founder's Note
              </SectionLabel>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewport}
              transition={{ delay: 0.12, duration: 0.6, ease: EASE }}
            >
              <RevealText
                text={`"${ceo.quote}"`}
                className="mt-5 font-display text-lg font-normal italic leading-snug text-cream sm:mt-6 sm:text-2xl md:text-4xl"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewport}
              transition={{ delay: 0.28, duration: 0.6, ease: EASE }}
              className="mt-5 max-w-xl text-sm leading-relaxed text-cream/60 sm:mt-6 sm:text-base"
            >
              {ceo.bio ||
                `${ceo.name} has spent over a decade building brands and digital products, turning a two-person studio into a team trusted by category-leading clients. ${
                  ceo.name?.split(" ")[0] || "They"
                } still reviews every project personally — design, for this studio, is never just a finishing touch.`}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewport}
              transition={{ delay: 0.4, duration: 0.5, ease: EASE }}
              className="mt-6 flex flex-wrap gap-x-6 gap-y-4 sm:mt-8 sm:gap-x-8"
            >
              {[
                { value: "12+", label: "Years Experience" },
                { value: "80+", label: "Projects Shipped" },
                { value: "3", label: "Countries Served" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-xl font-bold text-lime-400 sm:text-2xl md:text-3xl">
                    {stat.value}
                  </p>
                  <p className="text-xs uppercase tracking-[0.14em] text-cream/45">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewport}
              transition={{ delay: 0.55, duration: 0.6, ease: EASE }}
              className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-cream/10 pt-6 sm:mt-8"
            >
              <div>
                <p className="font-display text-base font-bold italic text-cream sm:text-lg md:text-xl">
                  {ceo.name}
                </p>
                <p className="text-sm text-cream/60">{ceo.role}</p>
              </div>

              <div className="flex items-center gap-2.5">
                  {ceoSocials.map(({ key, label, href, Icon }) => (
                    <motion.a
                      key={key}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${ceo.name} on ${label}`}
                      title={label}
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/25 text-cream transition-colors duration-300 hover:border-lime-400 hover:bg-lime-400 hover:text-black"
                    >
                      <Icon size={17} />
                    </motion.a>
                  ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================
          TEAM
===================================================== */}

      <section className="px-5 py-10 pb-14 sm:px-6 md:px-12 md:py-14 md:pb-20">
        <div className="mx-auto max-w-[1600px]">
          <SectionLabel>
            The Team
          </SectionLabel>

          <RevealText
            text="The people behind the work"
            className="mt-4 font-display text-3xl font-bold tracking-tightest text-ink sm:text-5xl md:text-7xl"
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 md:mt-10 md:grid-cols-4"
          >
            {team.map((m) => (
              <motion.div
                key={m.name}
                variants={gridItem}
                className="group"
              >
                <div className="overflow-hidden rounded-sm">
                  <img
                    src={m.image}
                    alt={`${m.name}, ${m.role}`}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[3/4] w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                  />
                </div>

                <p className="mt-3 font-display text-sm font-semibold text-ink sm:mt-4 sm:text-lg">
                  {m.name}
                </p>

                <p className="text-xs text-muted sm:text-sm">
                  {m.role}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          GOOGLE REVIEWS
          Styled after Google's own review-widget conventions:
          the "G" mark, amber stars, colored initial avatars,
          "Local Guide · N reviews" subtext.
          Swap `googleReviews` for a live Google Places API
          pull when you wire up a backend/API key.
===================================================== */}

      <section className="bg-black px-5 py-12 sm:px-6 md:px-12 md:py-20">
        <div className="mx-auto max-w-[1600px]">
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
            <div>
              <SectionLabel dark>
                Client Feedback
              </SectionLabel>

              <RevealText
                text="What clients say on Google"
                className="mt-4 font-display text-3xl font-bold tracking-tightest text-cream sm:text-4xl md:text-6xl"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="flex items-center gap-4 rounded-2xl border border-cream/15 bg-cream/[0.04] px-5 py-3 sm:px-6 sm:py-4"
            >
              <GoogleGIcon size={26} className="sm:h-[30px] sm:w-[30px]" />

              <div className="h-9 w-px bg-cream/15" />

              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display text-2xl font-bold text-cream sm:text-3xl">
                    4.9
                  </span>
                  <StarRating rating={5} size={14} />
                </div>
                <p className="mt-0.5 text-xs text-cream/60">
                  Based on 120+ Google reviews
                </p>
              </div>
            </motion.div>
          </div>

          {(() => {
            const anim = buildStepKeyframes(
              googleReviews.length,
              REVIEW_STEP,
              1,
              0.6
            );
            const loopReviews = [...googleReviews, ...googleReviews];

            return (
              <div className="relative mt-10 overflow-hidden md:mt-12">
                <motion.div
                  className="flex gap-4 md:gap-6"
                  animate={{ x: anim.values }}
                  transition={{
                    x: {
                      duration: anim.duration,
                      times: anim.times,
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                  }}
                >
                  {loopReviews.map((r, i) => (
                    <motion.div
                      key={`${r.name}-${i}`}
                      whileHover={{ y: -6 }}
                      transition={{ duration: 0.3, ease: EASE }}
                      style={{ width: REVIEW_CARD_WIDTH }}
                      className="group flex shrink-0 flex-col rounded-2xl border border-cream/10 bg-cream/[0.03] p-5 transition-colors duration-300 hover:border-lime-400/30 hover:bg-cream/[0.05] sm:p-6"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-sm font-bold text-black sm:h-11 sm:w-11"
                            style={{
                              backgroundColor:
                                REVIEWER_COLORS[i % REVIEWER_COLORS.length],
                            }}
                          >
                            {r.initial}
                          </div>

                          <div>
                            <p className="font-display text-sm font-semibold text-cream">
                              {r.name}
                            </p>
                            <p className="text-xs text-cream/45">
                              Local Guide · {r.reviewCount}
                            </p>
                          </div>
                        </div>

                        <GoogleGIcon
                          size={18}
                          className="mt-0.5 shrink-0 opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                        />
                      </div>

                      <div className="mt-4 flex items-center gap-2">
                        <StarRating rating={r.rating} size={13} />
                        <span className="text-xs text-cream/40">
                          {r.date}
                        </span>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-cream/70">
                        {r.text}
                      </p>
                    </motion.div>
                  ))}
                </motion.div>

                {/* edge fades so cards feel like they enter/exit, not just get clipped */}
                <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-black to-transparent sm:w-16" />
                <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-black to-transparent sm:w-16" />
              </div>
            );
          })()}
        </div>
      </section>
    </div>
  );
}