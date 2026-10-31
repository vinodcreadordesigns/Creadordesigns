import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { PROJECTS_PAGE } from "../data/content"; // sirf hero ke liye
import { PROJECTS } from "../data/workData"; // saare projects yahan se
import { RevealText, SectionLabel } from "../components/UI";

/*
  Lime theme classes ek jagah par.
  Apna exact lime chahiye to sirf yahan badlo (ya tailwind config ka custom color lagao).
*/
const THEME = {
  filterActive: "border-lime-400 bg-lime-400 text-ink",
  filterIdle: "border-ink/20 text-ink hover:border-ink",
  pill: "bg-lime-100 text-lime-800",
  metricBox: "bg-lime-100/70",
  metricValue: "text-lime-700",
  button: "bg-lime-400 text-ink",
  buttonHover: "group-hover:bg-lime-300",
};

/* Hero ka chhota text yahan badlo (content file se nahi aayega) */
const HERO_HEADING = "Brands we've built & grown.";

const METRICS = [
  { key: "conversion", label: "Conversion", short: "Conv." },
  { key: "aov", label: "Avg order value", short: "AOV" },
  { key: "bounce", label: "Bounce rate", short: "Bounce" },
];

/* Image: pehle main, na mile to side image, phir bhi na mile to placeholder */
function ProjectImage({ sources, alt, className = "" }) {
  const list = sources.filter((v, i, a) => v && a.indexOf(v) === i);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    setAttempt(0);
  }, [sources.join("|")]);

  const current = list[attempt];

  if (!current) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-neutral-200 px-4 text-center text-xs text-neutral-500 ${className}`}
      >
        {list[0] ? `Image not found: ${list[0]}` : "Image coming soon"}
      </div>
    );
  }

  return (
    <img
      key={current}
      src={current}
      alt={alt}
      loading="lazy"
      decoding="async"
      draggable={false}
      onError={() => setAttempt((a) => a + 1)}
      className={className}
    />
  );
}

function Metric({ value, label, short }) {
  return (
    <div className={`rounded-xl px-2 py-2 sm:rounded-2xl sm:px-4 sm:py-3 ${THEME.metricBox}`}>
      <p className={`font-display text-sm font-semibold sm:text-lg ${THEME.metricValue}`}>
        {value}
      </p>
      <p className="mt-0.5 text-[9px] font-medium uppercase leading-tight tracking-wide text-neutral-500 sm:text-[10px]">
        <span className="sm:hidden">{short}</span>
        <span className="hidden sm:inline">{label}</span>
      </p>
    </div>
  );
}

function ProjectCard({ p, i }) {
  const href = `/projects/${p.slug}`;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.5, delay: Math.min(i, 5) * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white transition-shadow duration-300 hover:shadow-xl sm:rounded-3xl"
    >
      {/* Image */}
      <div className="overflow-hidden">
        <ProjectImage
          sources={[p.image, p.secondaryImage]}
          alt={p.alt || p.title}
          className="aspect-[2.2/1] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-3 sm:p-6">
        <h3 className="font-display text-sm font-semibold text-ink sm:text-xl">
          {/* Ye link poore card ko clickable bana deta hai */}
          <Link
            to={href}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-lime-500"
          >
            {p.title}
          </Link>
        </h3>

        <span
          className={`mt-1.5 w-fit rounded-full px-2.5 py-0.5 text-[10px] font-medium sm:mt-2 sm:px-3 sm:py-1 sm:text-xs ${THEME.pill}`}
        >
          {p.category}
        </span>

        {/* Metrics */}
        <div className="mt-3 grid grid-cols-3 gap-1.5 sm:mt-5 sm:gap-3">
          {METRICS.map((m) => (
            <Metric key={m.key} value={p.metrics[m.key]} label={m.label} short={m.short} />
          ))}
        </div>

        {/* About (short: mobile 2 lines, tablet/desktop 3 lines) */}
        <p className="mt-3 text-[9px] font-semibold uppercase tracking-wider text-neutral-500 sm:mt-6 sm:text-[11px]">
          About brand
        </p>
        <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-neutral-700 sm:mt-2 sm:line-clamp-3 sm:text-sm sm:leading-relaxed">
          {p.about}
        </p>

        {/* Buttons */}
        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-3 sm:pt-6">
          <span
            aria-hidden="true"
            className={`rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors sm:px-5 sm:py-2 sm:text-sm ${THEME.button} ${THEME.buttonHover}`}
          >
            View Project &rarr;
          </span>
          <Link
            to="/contact"
            className="relative z-10 hidden text-sm font-semibold text-ink hover:underline sm:inline"
          >
            Build a similar brand system &rarr;
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

export default function ProjectsPage() {
  const { hero } = PROJECTS_PAGE;
  const [active, setActive] = useState("All");

  const categories = ["All", ...new Set(PROJECTS.map((p) => p.category))];

  const filtered =
    active === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === active);

  /* Page khulte hi top se start ho */
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-cream px-4 pt-32 sm:px-6 md:px-12 md:pt-52">
      <div className="mx-auto max-w-[1600px]">
        {/* Hero */}
        <SectionLabel>{hero.label}</SectionLabel>
        <RevealText
          text={HERO_HEADING}
          className="mt-6 max-w-5xl font-display text-4xl font-extrabold leading-[1.05] tracking-tightest text-ink md:text-6xl"
        />

        {/* Filters */}
        <div className="mt-10 flex flex-wrap gap-2 sm:gap-3 md:mt-14">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`rounded-full border px-4 py-1.5 text-xs transition-colors sm:px-5 sm:py-2 sm:text-sm ${
                active === c ? THEME.filterActive : THEME.filterIdle
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Grid: mobile 2, tablet 2, laptop/desktop 3 */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-2 gap-3 pb-24 sm:gap-5 md:mt-12 lg:grid-cols-3 lg:gap-8 lg:pb-32"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <ProjectCard key={p.slug} p={p} i={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}