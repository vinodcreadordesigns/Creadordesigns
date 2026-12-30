import { useRef, useEffect, useState, Fragment } from "react";
import {
  motion, animate, useInView, useScroll, useTransform,
  useReducedMotion, useMotionValue, useSpring,
} from "framer-motion";
import { viewport } from "../components/motion";

/* ------------------------------------------------------------------ */
/*  Theme + content (PDF: Home page)                                   */
/* ------------------------------------------------------------------ */
const GREEN = "#15462a"; // logo ke deer ka color
const GREEN_DARK = "#0f3520";
const GREEN_LIGHT = "#2f7d52";
const WIPE = "#cfe8d8";
const EASE = [0.22, 1, 0.36, 1];
const SANS = "'Inter','Helvetica Neue',Arial,sans-serif";
const SERIF = "'Playfair Display','Times New Roman',serif";

const ABOUT_CONTENT = {
  badge: "Branding & Design Agency in Pune",
  headingTop: "Design That Makes Your Brand",
  headingItalic: "Impossible to Ignore",
  paragraph:
    "Creador Designs is a branding and design agency based in Pune, India. We combine strategy, storytelling and sharp design to build brands that people recognise, trust and choose, whether you sell on a local shelf or to customers worldwide.",
  ctaLabel: "Start Your Project",
  ctaHref: "/contact",
  cta2Label: "View Our Work",
  cta2Href: "/projects",
  stat: { value: "6", label: "Core Services" },
};

const SERVICE_CARDS = [
  {
    title: "Logo and Branding",
    text: "Logos, brand identity and guidelines.",
    tags: ["#LogoDesign", "#BrandIdentity", "#BrandGuidelines"],
    image: "/images/about/brand-identity.jpg",
    href: "/logo-branding",
  },
  {
    title: "Packaging Design",
    text: "Packaging that stands out on the shelf.",
    tags: ["#PouchesAndBoxes", "#Labels", "#3DMockups", "#PrintReady"],
    image: "/images/about/packaging-design.jpg",
    href: "/packaging-design",
  },
  {
    title: "Website Development",
    text: "Fast, modern, responsive websites.",
    tags: ["#BusinessWebsites", "#Ecommerce", "#SEOReady", "#Responsive"],
    image: "/images/about/website-development.jpg",
    href: "/website-development",
  },
  {
    title: "Digital Marketing",
    text: "Grow your reach, leads and sales.",
    tags: ["#SEO", "#SocialMedia", "#AdCampaigns"],
    image: "/images/about/digital-marketing.jpg",
    href: "/digital-marketing",
  },
  {
    title: "Company Profile",
    text: "Professional profiles that build trust.",
    tags: ["#ContentWriting", "#ProfileDesign", "#ShareablePDF"],
    image: "/images/about/company-profile.jpg",
    href: "/company-profile-design",
  },
  {
    title: "Marketing Materials",
    text: "Print and digital materials for your brand.",
    tags: ["#Brochures", "#Flyers", "#Banners", "#Signage"],
    image: "/images/about/marketing-materials.jpg",
    href: "/marketing-materials",
  },
];

/* ------------------------------------------------------------------ */
/*  Background + marquee                                               */
/* ------------------------------------------------------------------ */
function AnimatedBackground() {
  const blob = (pos, move, duration, alpha) => (
    <motion.div
      animate={move}
      transition={{ repeat: Infinity, ease: "easeInOut", duration }}
      style={{
        position: "absolute", borderRadius: "50%", ...pos,
        background: `radial-gradient(circle, rgba(21,70,42,${alpha}) 0%, rgba(21,70,42,0) 70%)`,
      }}
    />
  );
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {blob({ top: "-10%", left: "-5%", width: "45vw", height: "45vw", maxWidth: 600, maxHeight: 600 }, { x: [0, 80, -40, 0], y: [0, -60, 40, 0] }, 22, 0.16)}
      {blob({ bottom: "-15%", right: "-8%", width: "50vw", height: "50vw", maxWidth: 650, maxHeight: 650 }, { x: [0, -60, 50, 0], y: [0, 50, -30, 0] }, 26, 0.1)}
      {blob({ top: "40%", left: "45%", width: "30vw", height: "30vw", maxWidth: 400, maxHeight: 400 }, { x: [0, 40, -30, 0], y: [0, -30, 20, 0] }, 18, 0.1)}
    </div>
  );
}

const BASE_TICKER = SERVICE_CARDS.map((s) => s.title);
const TICKER_ITEMS = [...BASE_TICKER, ...BASE_TICKER];

function MarqueeBanner() {
  const trackRef = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const track = trackRef.current;
    if (!track || reduce) return;
    let pos = 0;
    let frame;
    const step = () => {
      pos -= 1.1;
      if (Math.abs(pos) >= track.scrollWidth / 2) pos = 0;
      track.style.transform = `translateX(${pos}px)`;
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [reduce]);

  return (
    <div className="relative -mx-6 overflow-hidden py-4 sm:py-5 md:-mx-12 md:py-6" style={{ background: GREEN }}>
      <div
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{ background: `linear-gradient(90deg,${GREEN} 0%,transparent 7%,transparent 93%,${GREEN} 100%)` }}
      />
      <div ref={trackRef} className="flex w-max items-center whitespace-nowrap will-change-transform">
        {TICKER_ITEMS.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center px-5 font-medium uppercase tracking-[0.07em] text-white sm:px-8 md:px-10"
            style={{ fontFamily: SANS, fontSize: "clamp(0.85rem, 2vw, 1.65rem)" }}
          >
            {item}
            <span className="ml-5 inline-block h-[5px] w-[5px] rounded-full bg-white/80 sm:ml-8 md:ml-10" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Icons                                                              */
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
const ArrowUpRight = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17L17 7M8 7h9v9" />
  </svg>
);

/* ------------------------------------------------------------------ */
/*  Badge (laurel wreath + star)                                       */
/* ------------------------------------------------------------------ */
const WREATH_CX = 220;
const LEAF_PATH = "M0,0 C10,-17 42,-17 58,0 C42,17 10,17 0,0 Z";

const WREATH_LEAVES = (() => {
  const out = [];
  for (let t = 0; t < 10; t++) {
    const rad = ((240 - t * 12) * Math.PI) / 180;
    const x = WREATH_CX + 165 * Math.cos(rad);
    const y = 200 - 165 * Math.sin(rad);
    const base = (Math.atan2(Math.cos(rad), Math.sin(rad)) * 180) / Math.PI;
    const k = 1 - t * 0.025;
    out.push({ x, y, rot: base - 30, k }, { x, y, rot: base + 30, k: k * 0.92 });
  }
  return out;
})();

const STAR_POINTS = Array.from({ length: 10 }, (_, i) => {
  const r = i % 2 === 0 ? 84 : 40;
  const a = ((-90 + i * 36) * Math.PI) / 180;
  return `${(220 + r * Math.cos(a)).toFixed(1)},${(200 + r * Math.sin(a)).toFixed(1)}`;
}).join(" ");

const Wreath = () =>
  WREATH_LEAVES.map((l, i) => (
    <path
      key={i}
      d={LEAF_PATH}
      transform={`translate(${l.x.toFixed(1)} ${l.y.toFixed(1)}) rotate(${l.rot.toFixed(1)}) scale(${l.k.toFixed(3)})`}
      fill={GREEN}
    />
  ));

function ExperienceBadge() {
  const { value, label } = ABOUT_CONTENT.stat;
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const target = parseInt(value, 10) || 0;
  const suffix = value.replace(/^\d+/, "");
  const [n, setN] = useState(reduce ? target : 0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setN(target);
      return;
    }
    const controls = animate(0, target, { duration: 1.8, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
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
      {/* poora badge upar-niche float karta hai */}
      <motion.div
        animate={reduce ? undefined : { y: [0, -14, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
      <svg
        viewBox="10 20 420 470"
        className="mx-auto h-auto w-[170px] text-ink sm:w-[190px] md:w-[210px] lg:w-[230px] xl:w-[250px]"
        role="img"
        aria-label={`${value} ${label}`}
      >
        {/* pattiyan chamakti hain */}
        <motion.g
          initial={{ opacity: 0.3 }}
          animate={reduce ? undefined : { opacity: [0.25, 0.65, 0.25] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <g><Wreath /></g>
          <g transform={`translate(${WREATH_CX * 2} 0) scale(-1 1)`}><Wreath /></g>
        </motion.g>
        {/* star ghoomta hai */}
        <motion.g
          animate={reduce ? undefined : { rotate: 360 }}
          transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
        >
          <polygon points={STAR_POINTS} fill={GREEN} stroke={GREEN} strokeWidth="16" strokeLinejoin="round" opacity="0.22" />
        </motion.g>
        <text x="215" y="402" textAnchor="middle" fontSize="136" fontWeight="500" fill="none" stroke={GREEN_DARK} strokeWidth="2.6" style={{ fontFamily: SANS }}>
          {n}{suffix}
        </text>
        <text x="215" y="468" textAnchor="middle" fontSize="25" fontWeight="600" fill="currentColor" style={{ fontFamily: SANS }}>
          {label}
        </text>
      </svg>
      </motion.div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Intro                                                              */
/* ------------------------------------------------------------------ */
const fadeIn = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport,
  transition: { duration: 0.7, ease: EASE, delay },
});

function MaskLine({ children, delay = 0 }) {
  return (
    <motion.span className="block overflow-hidden pb-[0.14em] -mb-[0.14em]" initial="hidden" whileInView="show" viewport={viewport}>
      <motion.span className="block" variants={{ hidden: { y: "110%" }, show: { y: 0 } }} transition={{ duration: 0.9, ease: EASE, delay }}>
        {children}
      </motion.span>
    </motion.span>
  );
}

function AboutIntro() {
  const c = ABOUT_CONTENT;
  return (
    <div className="relative grid items-center gap-6 lg:grid-cols-[1.6fr_1fr] lg:gap-10">
      <div className="flex min-w-0 flex-col items-start">
        <motion.span
          {...fadeIn()}
          className="inline-flex items-center gap-2 rounded-full bg-white py-1 pl-1 pr-4 text-[13px] font-medium text-ink shadow-md sm:text-sm"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full" style={{ background: GREEN }}>
            <InfoIcon />
          </span>
          {c.badge}
        </motion.span>

        <h2
          className="mt-4 text-[clamp(1.5rem,6vw,2.75rem)] font-medium leading-[1.15] tracking-tight text-ink lg:text-[clamp(1.75rem,3.2vw,3.25rem)]"
          style={{ fontFamily: SANS }}
        >
          <MaskLine>{c.headingTop}</MaskLine>
          <MaskLine delay={0.12}>
            <span style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 400, color: GREEN }}>{c.headingItalic}</span>
          </MaskLine>
        </h2>

        <motion.p {...fadeIn(0.3)} className="mt-4 max-w-xl text-[15px] leading-relaxed text-neutral-600 md:text-lg" style={{ fontFamily: SANS }}>
          <span className="float-left mr-2 mt-1 text-[2.8rem] leading-[0.8] md:text-[3.4rem]" style={{ color: GREEN }}>
            {c.paragraph.charAt(0)}
          </span>
          {c.paragraph.slice(1)}
        </motion.p>

        <motion.div {...fadeIn(0.45)} className="mt-6 flex flex-wrap items-center gap-4">
          <a
            href={c.ctaHref}
            className="group inline-flex items-center gap-3 rounded-full py-2 pl-6 pr-2 text-[15px] font-semibold text-white transition-transform duration-300 hover:scale-[1.03]"
            style={{ background: `linear-gradient(90deg, ${GREEN_LIGHT}, ${GREEN} 50%, ${GREEN_DARK})` }}
          >
            {c.ctaLabel}
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white transition-transform duration-300 group-hover:translate-x-0.5">
              <ArrowIcon />
            </span>
          </a>
          <a href={c.cta2Href} className="rounded-full border border-[#15462a] px-6 py-3 text-[15px] font-semibold text-[#15462a] transition-colors hover:bg-[#15462a] hover:text-white">
            {c.cta2Label}
          </a>
        </motion.div>
      </div>

      <ExperienceBadge />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Stacking service cards                                             */
/* ------------------------------------------------------------------ */
const GAP = "clamp(4rem, 14vh, 9rem)";

function RollText({ text }) {
  const words = text.split(" ");
  const roll = "inline-block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]";
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, wi) => (
          <Fragment key={wi}>
            <span className="inline-block whitespace-nowrap">
              {w.split("").map((ch, ci) => (
                <span key={ci} className="relative inline-block overflow-hidden align-bottom">
                  <span className={`${roll} group-hover:-translate-y-full`} style={{ transitionDelay: `${ci * 18}ms` }}>{ch}</span>
                  <span className={`${roll} absolute left-0 top-0 translate-y-full group-hover:translate-y-0`} style={{ transitionDelay: `${ci * 18}ms` }}>{ch}</span>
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
  const target = reduce ? 1 : 1 - (total - 1 - i) * 0.03;
  const scale = useTransform(progress, [i / total, 1], [1, target]);
  const dim = useTransform(progress, [i / total, 1], [0, reduce ? 0 : (total - 1 - i) * 0.03]);
  const [wipe, setWipe] = useState({ on: false, x: 50, y: 50 });

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spring = { stiffness: 180, damping: 18, mass: 0.6 };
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
    const p = point(e);
    mx.set(p.x / 100 - 0.5);
    my.set(p.y / 100 - 0.5);
  };

  return (
    <div className="sticky top-20 md:top-24" style={{ zIndex: i + 1, marginBottom: GAP }}>
      <motion.div style={{ scale, transformOrigin: "top center" }}>
        <motion.a
          href={card.href}
          initial={{ y: 50 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE }}
          onPointerEnter={onEnter}
          onPointerLeave={onLeave}
          onPointerMove={onMove}
          className="group relative flex min-h-[190px] items-center gap-3 overflow-hidden rounded-2xl border border-black/10 bg-white px-4 py-6 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.25)] transition-[border-color,box-shadow] duration-500 hover:border-[#15462a]/60 hover:shadow-[0_28px_60px_-24px_rgba(21,70,42,0.5)] sm:gap-4 sm:rounded-3xl sm:px-6 md:min-h-[230px] md:px-10 md:py-8"
        >
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ background: WIPE }}
            initial={false}
            animate={{ clipPath: `circle(${wipe.on ? 150 : 0}% at ${wipe.x}% ${wipe.y}%)` }}
            transition={{ duration: 0.75, ease: EASE }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-2 text-[2.4rem] font-extrabold leading-none text-transparent [-webkit-text-stroke:1.5px_rgba(21,70,42,0.3)] sm:right-6 sm:text-[3.2rem] md:right-8 md:text-[4.5rem]"
          >
            {String(i + 1).padStart(2, "0")}
          </span>

          <div className="relative min-w-0 flex-1 md:max-w-[40rem]">
            <h3 className="text-lg font-extrabold uppercase leading-[1.15] tracking-tight text-ink sm:text-2xl lg:text-[1.9rem]">
              <RollText text={card.title} />
            </h3>
            <p className="mt-2 text-sm text-neutral-600 md:text-base">{card.text}</p>
            <div className="mt-3 flex flex-wrap gap-1.5 sm:gap-2">
              {card.tags.map((t) => (
                <span key={t} className="rounded-md bg-[#e3f0e8] px-2 py-1 text-[11px] font-medium text-[#15462a] group-hover:bg-white/70 sm:text-xs md:text-[13px]">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <motion.div className="relative mt-8 shrink-0 md:ml-4 md:mt-0" style={{ x: imgX, y: imgY }}>
            <div className="relative h-14 w-14 transition-all duration-500 sm:h-16 sm:w-16 md:h-[150px] md:w-[150px] md:-rotate-12 md:scale-75 md:opacity-0 md:group-hover:rotate-0 md:group-hover:scale-100 md:group-hover:opacity-100 lg:h-[180px] lg:w-[180px]">
              <span aria-hidden="true" className="absolute -inset-1 rounded-full border-2 border-[#15462a] border-b-transparent border-r-transparent md:-inset-2" />
              <img src={card.image} alt="" loading="lazy" className="h-full w-full rounded-full object-cover ring-4 ring-white" />
            </div>
          </motion.div>

          <motion.span className="relative ml-auto hidden shrink-0 sm:block" style={{ x: arrowX, y: arrowY }}>
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-neutral-100 text-ink transition-all duration-500 group-hover:rotate-45 group-hover:bg-[#15462a] group-hover:text-white md:h-14 md:w-14">
              <ArrowUpRight />
            </span>
          </motion.span>

          <motion.span aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 bg-black" style={{ opacity: dim }} />
        </motion.a>
      </motion.div>
    </div>
  );
}

function ServiceStack() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start center", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3, restDelta: 0.001 });

  return (
    <div ref={ref} className="relative mt-8 flow-root w-full" style={{ marginBottom: `calc(-1 * ${GAP})` }}>
      {SERVICE_CARDS.map((card, i) => (
        <ServiceCard key={card.title} card={card} i={i} total={SERVICE_CARDS.length} progress={smooth} reduce={reduce} />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Headings                                                           */
/* ------------------------------------------------------------------ */
const Heading = ({ children }) => (
  <motion.h2 {...fadeIn()} className="text-center font-display text-[clamp(2rem,6vw,4rem)] leading-[1.1] tracking-tight text-ink">
    {children}
  </motion.h2>
);

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */
export default function About() {
  return (
    <section id="about" className="relative overflow-x-clip bg-cream px-6 pb-20 md:px-12 md:pb-36">
      <MarqueeBanner />
      <AnimatedBackground />

      <div className="relative z-10 mx-auto max-w-[1600px] pt-8 sm:pt-10 md:pt-14">
        <AboutIntro />

        <div id="services" className="mt-14 md:mt-20">
          <Heading>
            What We <em className="font-bold" style={{ fontFamily: SERIF }}>Do</em>
          </Heading>
        </div>
        <ServiceStack />
      </div>
    </section>
  );
}