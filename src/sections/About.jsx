import { useRef, useEffect, useState, Fragment } from "react";
import {
  motion,
  animate,
  useInView,
  useScroll,
  useTransform,
  useReducedMotion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { viewport } from "../components/motion";

/* ------------------------------------------------------------------ */
/*  Theme + editable content                                           */
/* ------------------------------------------------------------------ */
const LIME = "#65a30d"; // main accent
const LIME_DARK = "#3f6212";
const LIME_LIGHT = "#a3e635";
const EASE = [0.22, 1, 0.36, 1];

const ABOUT_CONTENT = {
  badge: "About Our Company",
  headingTop: "The Future Of Brands",
  headingBottom: "Starts",
  headingItalic: "With Creativity",
  paragraph:
    "We build modern brands, websites, and digital campaigns that help businesses simplify their story, improve engagement, and accelerate growth.",
  points: [
    "Design-first development approach",
    "Brand identity & packaging",
    "Cost-effective digital services",
    "SEO & performance marketing",
  ],
  ctaLabel: "Explore Services",
  ctaHref: "#services",
  stat: { value: "12+", label: "Years Of Experience" },
};

/* ------------------------------------------------------------------ */
/*  Animated background blobs                                          */
/* ------------------------------------------------------------------ */
function AnimatedBackground() {
  const blob = (extra, animateTo, transition, bg, blur) => (
    <motion.div
      animate={animateTo}
      transition={{ repeat: Infinity, ease: "easeInOut", ...transition }}
      style={{
        position: "absolute",
        borderRadius: "50%",
        background: bg,
        filter: `blur(${blur}px)`,
        ...extra,
      }}
    />
  );
  return (
    <div
      aria-hidden="true"
      style={{ position: "absolute", inset: 0, overflow: "hidden", zIndex: 0, pointerEvents: "none" }}
    >
      {blob(
        { top: "-10%", left: "-5%", width: "45vw", height: "45vw", maxWidth: 600, maxHeight: 600 },
        { x: [0, 80, -40, 0], y: [0, -60, 40, 0], scale: [1, 1.15, 0.95, 1] },
        { duration: 22 },
        "radial-gradient(circle, rgba(77,124,15,0.18) 0%, rgba(77,124,15,0) 70%)",
        40
      )}
      {blob(
        { bottom: "-15%", right: "-8%", width: "50vw", height: "50vw", maxWidth: 650, maxHeight: 650 },
        { x: [0, -60, 50, 0], y: [0, 50, -30, 0], scale: [1, 0.9, 1.1, 1] },
        { duration: 26, delay: 2 },
        "radial-gradient(circle, rgba(0,0,0,0.10) 0%, rgba(0,0,0,0) 70%)",
        50
      )}
      {blob(
        { top: "40%", left: "45%", width: "30vw", height: "30vw", maxWidth: 400, maxHeight: 400 },
        { x: [0, 40, -30, 0], y: [0, -30, 20, 0] },
        { duration: 18, delay: 1 },
        "radial-gradient(circle, rgba(77,124,15,0.12) 0%, rgba(77,124,15,0) 70%)",
        35
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Marquee ticker                                                     */
/* ------------------------------------------------------------------ */
const BASE_TICKER = ["100+ Brands", "Since 2017", "Pune · Mumbai", "12+ Years Exp"];
const TICKER_ITEMS = [...BASE_TICKER, ...BASE_TICKER, ...BASE_TICKER, ...BASE_TICKER];

function MarqueeBanner() {
  const trackRef = useRef(null);
  const animRef = useRef(null);
  const posRef = useRef(0);
  const halfRef = useRef(0);
  const reduce = useReducedMotion();
  const speed = 1.1;

  useEffect(() => {
    const track = trackRef.current;
    if (!track || reduce) return;

    const measure = () => {
      halfRef.current = track.scrollWidth / 2;
    };
    measure();
    window.addEventListener("resize", measure);

    const step = () => {
      posRef.current -= speed;
      if (halfRef.current && Math.abs(posRef.current) >= halfRef.current) posRef.current = 0;
      track.style.transform = `translateX(${posRef.current}px)`;
      animRef.current = requestAnimationFrame(step);
    };
    animRef.current = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", measure);
    };
  }, [reduce]);

  return (
    // full-bleed: negative margins match the section padding (px-6 / md:px-12),
    // so no 100vw hack and no horizontal scrollbar
    <div className="relative -mx-6 overflow-hidden bg-black py-4 sm:py-5 md:-mx-12 md:py-6">
      <div
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{ background: "linear-gradient(90deg,#000 0%,transparent 7%,transparent 93%,#000 100%)" }}
      />
      <div
        ref={trackRef}
        style={{ display: "flex", alignItems: "center", whiteSpace: "nowrap", willChange: "transform" }}
      >
        {TICKER_ITEMS.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center px-5 text-white sm:px-8 md:px-10"
            style={{
              fontFamily: "'Inter','Helvetica Neue',Arial,sans-serif",
              fontWeight: 500,
              fontSize: "clamp(0.85rem, 2vw, 1.65rem)",
              letterSpacing: "0.07em",
              textTransform: "uppercase",
            }}
          >
            {item}
            <span className="ml-5 inline-block h-[5px] w-[5px] shrink-0 rounded-full bg-white/80 sm:ml-8 md:ml-10" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Small icons                                                        */
/* ------------------------------------------------------------------ */
const InfoIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round">
    <path d="M12 11v6" /><circle cx="12" cy="6.5" r="0.6" fill="#fff" />
  </svg>
);
const ArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
/* check mark that draws itself (inherits "hidden"/"show" from parent variants) */
const AnimatedCheck = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <motion.path
      d="M4 12.5l5 5L20 6.5"
      variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1, transition: { duration: 0.5, delay: 0.15, ease: EASE } } }}
    />
  </svg>
);

/* ------------------------------------------------------------------ */
/*  Experience badge (laurel wreath + star watermark, outlined number)  */
/* ------------------------------------------------------------------ */
const WREATH_CX = 220;
const WREATH_CY = 200;
const WREATH_R = 165;

const LEAF_PATH = "M0,0 C10,-17 42,-17 58,0 C42,17 10,17 0,0 Z";

const WREATH_LEAVES = (() => {
  const out = [];
  for (let t = 0; t < 10; t++) {
    const a = 240 - t * 12;
    const rad = (a * Math.PI) / 180;
    const x = WREATH_CX + WREATH_R * Math.cos(rad);
    const y = WREATH_CY - WREATH_R * Math.sin(rad);
    const base = (Math.atan2(Math.cos(rad), Math.sin(rad)) * 180) / Math.PI;
    const k = 1 - t * 0.025;
    out.push({ x, y, rot: base - 30, k });
    out.push({ x, y, rot: base + 30, k: k * 0.92 });
  }
  return out;
})();

const STAR_POINTS = (() => {
  const cx = 220, cy = 200, outer = 84, inner = 40;
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const ang = (-90 + i * 36) * (Math.PI / 180);
    pts.push(`${(cx + r * Math.cos(ang)).toFixed(1)},${(cy + r * Math.sin(ang)).toFixed(1)}`);
  }
  return pts.join(" ");
})();

function Wreath() {
  return (
    <>
      {WREATH_LEAVES.map((l, i) => (
        <path
          key={i}
          d={LEAF_PATH}
          transform={`translate(${l.x.toFixed(1)} ${l.y.toFixed(1)}) rotate(${l.rot.toFixed(1)}) scale(${l.k.toFixed(3)})`}
          fill={LIME}
        />
      ))}
    </>
  );
}

function ExperienceBadge() {
  const { value, label } = ABOUT_CONTENT.stat;
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  // count-up number: "12+" -> counts 0..12 and keeps the "+"
  const target = parseInt(value, 10) || 0;
  const suffix = value.replace(/^\d+/, "");
  const [n, setN] = useState(reduce ? target : 0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setN(target);
      return;
    }
    const controls = animate(0, target, {
      duration: 1.8,
      ease: "easeOut",
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, target]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={viewport}
      transition={{ duration: 0.9, ease: EASE }}
    >
      <svg
        viewBox="10 20 420 470"
        className="mx-auto h-auto w-[170px] text-ink sm:w-[200px] md:w-[220px] lg:w-[250px] xl:w-[280px]"
        role="img"
        aria-label={`${value} ${label}`}
      >
        <defs>
          <linearGradient id="wreathFade" gradientUnits="userSpaceOnUse" x1="0" y1="30" x2="0" y2="370">
            <stop offset="0%" stopColor="#fff" stopOpacity="1" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0.15" />
          </linearGradient>
          <linearGradient id="starFade" gradientUnits="userSpaceOnUse" x1="0" y1="105" x2="0" y2="290">
            <stop offset="0%" stopColor="#fff" stopOpacity="1" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0.3" />
          </linearGradient>
          <mask id="wreathMask" maskUnits="userSpaceOnUse" x="0" y="0" width="440" height="500">
            <rect x="0" y="0" width="440" height="500" fill="url(#wreathFade)" />
          </mask>
          <mask id="starMask" maskUnits="userSpaceOnUse" x="0" y="0" width="440" height="500">
            <rect x="0" y="0" width="440" height="500" fill="url(#starFade)" />
          </mask>
        </defs>

        <g opacity="0.38" mask="url(#wreathMask)">
          <g><Wreath /></g>
          <g transform={`translate(${WREATH_CX * 2} 0) scale(-1 1)`}><Wreath /></g>
        </g>
        <g opacity="0.32" mask="url(#starMask)">
          <polygon points={STAR_POINTS} fill={LIME} stroke={LIME} strokeWidth="16" strokeLinejoin="round" />
        </g>

        <text
          x="215"
          y="402"
          textAnchor="middle"
          fontSize="136"
          fontWeight="500"
          letterSpacing="-3"
          fill="none"
          stroke={LIME_DARK}
          strokeWidth="2.6"
          strokeLinejoin="round"
          style={{ fontFamily: "'Inter','Helvetica Neue',Arial,sans-serif" }}
        >
          {n}
          {suffix}
        </text>

        <text
          x="215"
          y="468"
          textAnchor="middle"
          fontSize="25"
          fontWeight="600"
          fill="currentColor"
          style={{ fontFamily: "'Inter', Arial, sans-serif" }}
        >
          {label}
        </text>
      </svg>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  About intro (text left, stat + points right)                       */
/* ------------------------------------------------------------------ */

/* a line of heading that rises out of a mask */
function MaskLine({ children, delay = 0 }) {
  return (
    <span className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
      <motion.span
        className="block"
        initial={{ y: "110%" }}
        whileInView={{ y: 0 }}
        viewport={viewport}
        transition={{ duration: 0.9, ease: EASE, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function StatPanel() {
  const c = ABOUT_CONTENT;

  const list = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.35 } },
  };
  const item = {
    hidden: { opacity: 0, y: 22 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
      className="relative min-w-0 p-0"
    >
      <ExperienceBadge />

      <motion.ul
        variants={list}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2"
        style={{ fontFamily: "'Inter', Arial, sans-serif" }}
      >
        {c.points.map((p) => (
          <motion.li
            key={p}
            variants={item}
            whileHover={{ y: -4 }}
            className="group flex items-center gap-3 rounded-2xl border border-black/[0.07] bg-white px-4 py-3.5 text-[14px] font-medium leading-snug text-neutral-800 shadow-[0_8px_24px_-18px_rgba(0,0,0,0.3)] transition-colors duration-300 hover:border-lime-500/50 hover:bg-lime-50 md:text-[15px]"
          >
            <span
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-transform duration-500 group-hover:rotate-[360deg]"
              style={{ background: LIME }}
            >
              <AnimatedCheck />
            </span>
            <span className="min-w-0">{p}</span>
          </motion.li>
        ))}
      </motion.ul>
    </motion.div>
  );
}

function AboutIntro() {
  const c = ABOUT_CONTENT;
  const first = c.paragraph.charAt(0);
  const rest = c.paragraph.slice(1);

  return (
    <div className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 xl:gap-20">
      {/* LEFT — copy */}
      <div className="min-w-0">
        {/* badge */}
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.6, ease: EASE }}
          className="inline-flex items-center gap-2 rounded-full bg-white py-1 pl-1 pr-4 text-[13px] font-medium text-ink sm:text-sm"
          style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.08)", fontFamily: "'Inter', Arial, sans-serif" }}
        >
          <motion.span
            className="flex h-8 w-8 items-center justify-center rounded-full"
            style={{ background: LIME }}
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <InfoIcon />
          </motion.span>
          {c.badge}
        </motion.span>

        {/* heading — fluid size, every line rises from a mask */}
        <h2
          className="mt-5 text-[clamp(2rem,6vw,4.25rem)] font-medium leading-[1.1] tracking-tight text-ink md:mt-6"
          style={{ fontFamily: "'Inter','Helvetica Neue',Arial,sans-serif" }}
        >
          <MaskLine>{c.headingTop}</MaskLine>
          <MaskLine delay={0.12}>
            {c.headingBottom}{" "}
            <span
              style={{
                fontFamily: "'Playfair Display','Times New Roman',serif",
                fontStyle: "italic",
                fontWeight: 400,
                color: LIME_DARK,
              }}
            >
              {c.headingItalic}
            </span>
          </MaskLine>
        </h2>

        {/* paragraph with drop cap */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.7, ease: EASE, delay: 0.3 }}
          className="mt-5 max-w-xl text-[15px] leading-relaxed text-neutral-600 md:mt-6 md:text-lg md:leading-relaxed"
          style={{ fontFamily: "'Inter', Arial, sans-serif" }}
        >
          <span
            className="float-left mr-2 mt-1 text-[2.8rem] leading-[0.8] md:text-[3.4rem]"
            style={{ color: LIME, fontFamily: "'Inter', Arial, sans-serif", fontWeight: 400 }}
          >
            {first}
          </span>
          {rest}
        </motion.p>

        {/* CTA row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.7, ease: EASE, delay: 0.45 }}
          className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-5 md:mt-8"
        >
          <a
            href={c.ctaHref}
            className="group inline-flex items-center gap-3 rounded-full py-2 pl-6 pr-2 text-[15px] font-semibold text-white transition-transform duration-300 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-700"
            style={{
              background: `linear-gradient(90deg, ${LIME_LIGHT} 0%, ${LIME} 45%, ${LIME_DARK} 100%)`,
              fontFamily: "'Inter', Arial, sans-serif",
              textShadow: "0 1px 2px rgba(0,0,0,0.25)",
            }}
          >
            {c.ctaLabel}
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white transition-transform duration-300 group-hover:translate-x-0.5">
              <ArrowIcon />
            </span>
          </a>
        </motion.div>
      </div>

      {/* RIGHT — stat + points */}
      <StatPanel />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Service cards                                                      */
/* ------------------------------------------------------------------ */
const GAP = "clamp(4rem, 14vh, 9rem)";
const WIPE = "#bef264";

const SERVICE_CARDS = [
  {
    title: "Product & Brand Designing",
    tags: ["#BrandIdentity", "#LogoDesign", "#Packaging", "#BrandGuidelines"],
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Website Development",
    tags: ["#FastWebsites", "#CleanCode", "#ResponsiveDesign", "#UXFirst"],
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Digital Marketing",
    tags: ["#SEO", "#SocialMedia", "#PerformanceAds", "#GrowYourReach"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Graphic Designing",
    tags: ["#SocialCreatives", "#PrintDesign", "#VisualStories", "#StandOut"],
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Other",
    tags: ["#CustomSolutions", "#LetsTalk", "#YourIdea", "#BuildTogether"],
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80",
  },
];

const ArrowUpRight = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17L17 7M8 7h9v9" />
  </svg>
);

/* letters roll up and are replaced by a copy on hover (needs a `group` parent) */
function RollText({ text }) {
  const words = text.split(" ");
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, wi) => (
          <Fragment key={wi}>
            <span className="inline-block whitespace-nowrap">
              {w.split("").map((ch, ci) => (
                <span key={ci} className="relative inline-block overflow-hidden align-bottom">
                  <span
                    className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
                    style={{ transitionDelay: `${ci * 18}ms` }}
                  >
                    {ch}
                  </span>
                  <span
                    className="absolute left-0 top-0 inline-block translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
                    style={{ transitionDelay: `${ci * 18}ms` }}
                  >
                    {ch}
                  </span>
                </span>
              ))}
            </span>
            {wi < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
    </>
  );
}

function ServiceCard({ card, i, total, progress, reduce }) {
  const target = reduce ? 1 : 1 - (total - 1 - i) * 0.035;
  const scale = useTransform(progress, [i / total, 1], [1, target]);
  const dim = useTransform(progress, [i / total, 1], [0, reduce ? 0 : (total - 1 - i) * 0.035]);

  const [wipe, setWipe] = useState({ on: false, x: 50, y: 50 });

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spring = { stiffness: 180, damping: 18, mass: 0.6 };
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), spring);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), spring);
  const arrowX = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), spring);
  const arrowY = useSpring(useTransform(my, [-0.5, 0.5], [-12, 12]), spring);
  const imgX = useSpring(useTransform(mx, [-0.5, 0.5], [16, -16]), spring);
  const imgY = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), spring);

  const point = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 };
  };
  const onEnter = (e) => setWipe({ on: true, ...point(e) });
  const onLeave = (e) => {
    setWipe({ on: false, ...point(e) });
    mx.set(0);
    my.set(0);
  };
  const onMove = (e) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <div className="sticky top-20 md:top-24" style={{ zIndex: i + 1, marginBottom: GAP }}>
      <motion.div style={{ scale, transformOrigin: "top center" }}>
        <motion.a
          href="#contact"
          initial={{ y: 50 }}
          whileInView={{ y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.7, ease: EASE }}
          onPointerEnter={onEnter}
          onPointerLeave={onLeave}
          onPointerMove={onMove}
          style={{ rotateX, rotateY, transformPerspective: 1100 }}
          // min-h (not fixed h) so content never overflows on small phones
          className="group relative flex min-h-[190px] items-center gap-3 overflow-hidden rounded-2xl border border-black/10 bg-white px-4 py-6 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.25)] transition-[border-color,box-shadow] duration-500 hover:border-lime-500/60 hover:shadow-[0_28px_60px_-24px_rgba(101,163,13,0.5)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-700 sm:gap-4 sm:rounded-3xl sm:px-6 md:min-h-[230px] md:px-10 md:py-8"
        >
          {/* colour wipe */}
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ background: WIPE }}
            initial={false}
            animate={{ clipPath: `circle(${wipe.on ? 150 : 0}% at ${wipe.x}% ${wipe.y}%)` }}
            transition={{ duration: 0.75, ease: EASE }}
          />

          {/* outlined index number */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-2 select-none text-[2.4rem] font-extrabold leading-none text-transparent transition-all duration-500 [-webkit-text-stroke:1.5px_rgba(28,31,35,0.16)] group-hover:-translate-y-1 group-hover:[-webkit-text-stroke-color:rgba(28,31,35,0.45)] sm:right-6 sm:text-[3.2rem] md:right-8 md:text-[4.5rem]"
            style={{ fontFamily: "'Inter','Helvetica Neue',Arial,sans-serif" }}
          >
            {String(i + 1).padStart(2, "0")}
          </span>

          {/* text */}
          <div className="relative min-w-0 flex-1 md:max-w-[26rem]">
            <h3 className="text-lg font-extrabold uppercase leading-[1.15] tracking-tight text-ink sm:text-2xl md:text-[1.6rem] lg:text-[1.9rem]">
              <RollText text={card.title} />
            </h3>
            <div className="mt-3 flex flex-wrap gap-1.5 sm:mt-4 sm:gap-2">
              {card.tags.map((t, ti) => (
                <motion.span
                  key={t}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewport}
                  transition={{ delay: 0.25 + ti * 0.07, duration: 0.5, ease: EASE }}
                  className="rounded-md bg-lime-100 px-2 py-1 text-[11px] font-medium text-lime-900 transition-colors duration-300 group-hover:bg-white/70 sm:px-2.5 sm:text-xs md:text-[13px]"
                  style={{ fontFamily: "'Inter', Arial, sans-serif" }}
                >
                  {t}
                </motion.span>
              ))}
            </div>
          </div>

          {/* image: thumbnail on touch screens, hover-reveal + cursor parallax on desktop */}
          <motion.div className="relative mt-8 shrink-0 md:ml-4 md:mt-0 lg:ml-6" style={{ x: imgX, y: imgY }}>
            <div className="relative h-14 w-14 transition-all duration-500 ease-out sm:h-16 sm:w-16 md:h-[150px] md:w-[150px] md:-rotate-12 md:scale-75 md:opacity-0 md:group-hover:rotate-0 md:group-hover:scale-100 md:group-hover:opacity-100 lg:h-[180px] lg:w-[180px]">
              <span
                aria-hidden="true"
                className="absolute -inset-1 rounded-full border-2 border-lime-600 border-b-transparent border-r-transparent transition-transform duration-700 md:-inset-2 md:group-hover:rotate-90"
              />
              <span
                aria-hidden="true"
                className="absolute -inset-2 rounded-full border border-lime-700/60 border-l-transparent border-t-transparent transition-transform duration-700 md:-inset-4 md:group-hover:-rotate-90"
              />
              <img src={card.image} alt="" loading="lazy" className="h-full w-full rounded-full object-cover ring-4 ring-white" />
            </div>
          </motion.div>

          {/* magnetic arrow button */}
          <motion.span className="relative ml-auto hidden shrink-0 sm:block" style={{ x: arrowX, y: arrowY }}>
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-neutral-100 text-ink transition-all duration-500 group-hover:scale-110 group-hover:bg-black group-hover:text-white md:h-14 md:w-14 lg:h-16 lg:w-16">
              <span className="transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight />
              </span>
            </span>
          </motion.span>

          {/* depth dim (scroll-linked) */}
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 bg-black"
            style={{ opacity: dim }}
          />
        </motion.a>
      </motion.div>
    </div>
  );
}

function ServiceStack() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start center", "end end"] });

  return (
    <div
      ref={ref}
      // `flow-root` stops the last card's bottom margin from collapsing out of this
      // container, so ALL sticky cards stay perfectly stacked.
      className="relative mx-auto mt-8 flow-root w-full max-w-4xl"
      style={{ marginBottom: `calc(-1 * ${GAP})` }}
    >
      {SERVICE_CARDS.map((card, i) => (
        <ServiceCard
          key={card.title}
          card={card}
          i={i}
          total={SERVICE_CARDS.length}
          progress={scrollYProgress}
          reduce={reduce}
        />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Section heading: masked letter reveal                              */
/* ------------------------------------------------------------------ */
/* letters are grouped per word (nowrap) so a word never breaks in the middle on small screens */
function RevealChars({ text, base = 0, italic = false }) {
  let idx = 0;
  return text.split(" ").map((word, wi, arr) => (
    <Fragment key={wi}>
      <span className="inline-block whitespace-nowrap">
        {word.split("").map((ch) => {
          const i = idx++;
          return (
            <span
              key={i}
              className="inline-block overflow-hidden align-bottom"
              style={{ paddingBottom: "0.14em", marginBottom: "-0.14em", paddingRight: italic ? "0.03em" : 0 }}
            >
              <motion.span
                className="inline-block"
                initial={{ y: "115%" }}
                whileInView={{ y: 0 }}
                viewport={viewport}
                transition={{ duration: 0.8, ease: EASE, delay: (base + i) * 0.04 }}
              >
                {ch}
              </motion.span>
            </span>
          );
        })}
      </span>
      {wi < arr.length - 1 ? " " : null}
    </Fragment>
  ));
}

function OfferHeading() {
  return (
    <div className="mt-14 text-center md:mt-20">
      <div className="relative mx-auto w-fit max-w-full">
        <h2
          aria-label="What We Offer"
          className="font-display text-[clamp(2.25rem,8vw,4.5rem)] font-normal leading-[1.1] tracking-tight text-ink"
        >
          <span aria-hidden="true">
            <RevealChars text="What We" />{" "}
            <span
              className="inline-block"
              style={{ fontFamily: "'Playfair Display', 'Times New Roman', serif", fontStyle: "italic", fontWeight: 700, letterSpacing: "0.01em" }}
            >
              <RevealChars text="Offer" base={8} italic />
            </span>
          </span>
        </h2>
      </div>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewport}
        transition={{ duration: 0.7, delay: 0.5, ease: EASE }}
        className="mx-auto mt-4 max-w-xl px-2 text-[15px] leading-relaxed text-neutral-600 md:mt-5 md:text-base"
        style={{ fontFamily: "'Inter', Arial, sans-serif" }}
      >
        We design brands, build fast websites and run digital marketing campaigns, so your business gets noticed and gets more customers.
      </motion.p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  About section                                                      */
/* ------------------------------------------------------------------ */
export default function About() {
  const sectionRef = useRef(null);
  return (
    <section
      id="about"
      ref={sectionRef}
      // overflow-x-clip (not overflow-hidden) so `position: sticky` keeps working
      className="relative overflow-x-clip bg-cream px-6 pb-20 pt-0 md:px-12 md:pb-36"
      style={{ marginTop: 0, paddingTop: 0 }}
    >
      <MarqueeBanner />
      <AnimatedBackground />

      <div className="relative z-10 mx-auto max-w-[1600px] pt-12 sm:pt-16 md:pt-24">
        <AboutIntro />
        <OfferHeading />
        <ServiceStack />
      </div>
    </section>
  );
}