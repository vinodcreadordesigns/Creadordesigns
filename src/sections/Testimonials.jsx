import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

/* ------------------------------------------------------------------ */
/*  Theme + editable content                                           */
/* ------------------------------------------------------------------ */
const INK = "#1c1f23";
const STAR = "#FBBC04"; // Google star yellow
// Replace with your real Google review link (Google Business Profile -> "Get more reviews")
const GOOGLE_REVIEWS_URL = "https://www.google.com/maps";
const GOOGLE_FONT = "'Roboto','Inter',Arial,sans-serif";
const LOGO_COLOR = "#26262e";
const EASE = [0.22, 1, 0.36, 1];
const VIEW = { once: true, amount: 0.25 };

/* Pinned horizontal scroll is used from this width up (desktop / laptop).
   Below it, the normal carousel + stacked clients section is used. */
const PIN_QUERY = "(min-width: 1024px) and (min-height: 680px)";

const REVIEWS = [
  {
    name: "Sarah Mitchell",
    role: "Creative Director",
    date: "2 weeks ago",
    title: "We couldn’t be happier with the outcome!",
    quote:
      "Working with your company was an absolute pleasure! Their design team brought our vision to life with precision and creativity. We couldn’t be happier with the results.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "David Chen",
    role: "Founder",
    date: "a month ago",
    title: "Professional, fast and incredibly talented",
    quote:
      "They took our vague ideas and turned them into a packaging system our whole team is proud to ship. Communication was clear at every single step of the project.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Elena Rodriguez",
    role: "Product Manager",
    date: "a month ago",
    title: "Quality delivered ahead of schedule",
    quote:
      "Exceptional design quality delivered before the deadline. Their work gave our product the polish it needed to compete with brands twice our size.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "James Okafor",
    role: "CEO",
    date: "2 months ago",
    title: "A seamless process from brief to launch",
    quote:
      "From the initial brief to launch, everything was smooth. Our new identity has opened doors with clients we never thought we could reach before.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Mei Lin",
    role: "Brand Lead",
    date: "3 months ago",
    title: "Rebrand that scales everywhere",
    quote:
      "They brought a rigour and aesthetic depth to our rebrand that we struggled to find elsewhere. The result looks beautiful across every channel we use.",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Ava Silver",
    role: "Co-founder",
    date: "4 months ago",
    title: "Blown away by the talent. Five stars!",
    quote:
      "I was blown away by the professionalism and talent of your company. They exceeded our expectations with innovative designs and a very quick turnaround.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80",
  },
];

/* ------------------------------------------------------------------ */
/*  Hooks                                                              */
/* ------------------------------------------------------------------ */

/* true when the pinned horizontal-scroll layout should be used */
function usePinnedLayout() {
  const get = () =>
    typeof window !== "undefined" &&
    window.matchMedia(PIN_QUERY).matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const [pinned, setPinned] = useState(get);

  useEffect(() => {
    const a = window.matchMedia(PIN_QUERY);
    const b = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPinned(a.matches && !b.matches);
    update();
    a.addEventListener("change", update);
    b.addEventListener("change", update);
    return () => {
      a.removeEventListener("change", update);
      b.removeEventListener("change", update);
    };
  }, []);

  return pinned;
}

/* ------------------------------------------------------------------ */
/*  Motion helpers                                                     */
/* ------------------------------------------------------------------ */

const SERIF = {
  fontFamily: "'Playfair Display','Times New Roman',serif",
  fontStyle: "italic",
  fontWeight: 400,
};

/* Small pill label — same as the Pricing section */
const PILL_LIME = "#65a30d";
function Pill({ children }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      initial={reduce ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: EASE }}
      className="inline-flex items-center gap-2 rounded-full bg-white py-1.5 pl-2 pr-4 text-sm font-medium text-ink"
      style={{ boxShadow: "0 2px 14px rgba(0,0,0,0.08)", fontFamily: "'Inter', Arial, sans-serif" }}
    >
      <span className="flex h-6 w-6 items-center justify-center rounded-full" style={{ background: PILL_LIME }}>
        <span className="h-1.5 w-1.5 rounded-full bg-white" />
      </span>
      {children}
    </motion.span>
  );
}

/* Editable heading content (last word of the heading is italic serif, like Pricing) */
const TESTIMONIALS = {
  id: "testimonials-heading",
  label: "Testimonials",
  heading: "Loved by our clients",
  sub: "Real reviews from the teams and founders we’ve built with.",
};
const CLIENTS = {
  label: "Clients",
  heading: "Trusted by leading brands",
};

/* Same header structure as the Pricing section */
function SectionHeading({ id, label, heading, sub, children }) {
  const words = String(heading || "").trim().split(/\s+/);
  const last = words.pop();
  const head = words.join(" ");

  return (
    <div className="mx-auto max-w-3xl text-center">
      <Pill>{label}</Pill>

      <motion.h2
        id={id}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: EASE }}
        className="mt-6 text-[clamp(2.4rem,6vw,4.8rem)] font-bold leading-[1.05] tracking-tight text-ink"
        style={{ fontFamily: "'Inter','Helvetica Neue',Arial,sans-serif" }}
      >
        {head}
        {head ? " " : ""}
        <span style={SERIF}>{last}</span>
      </motion.h2>

      {sub && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15, ease: EASE }}
          className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-neutral-600 md:text-lg"
          style={{ fontFamily: "'Inter', Arial, sans-serif" }}
        >
          {sub}
        </motion.p>
      )}

      {children}
    </div>
  );
}

/* Card + children variants (staggered entrance) */
const cardV = {
  hidden: { opacity: 0, y: 48 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE, staggerChildren: 0.07, delayChildren: 0.15 },
  },
};
const itemV = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};
const starsV = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};
const starV = {
  hidden: { opacity: 0, scale: 0, rotate: -60 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { type: "spring", stiffness: 380, damping: 14 },
  },
};

/* ------------------------------------------------------------------ */
/*  Small pieces                                                       */
/* ------------------------------------------------------------------ */
const Star = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={STAR} aria-hidden="true">
    <path d="M12 1.8l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.9l-6.4 3.5L7 14.3 1.7 9.3l7.2-.9L12 1.8z" />
  </svg>
);

const ArrowLeft = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 12H4M10 6l-6 6 6 6" />
  </svg>
);
const ArrowRight = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 12h16M14 6l6 6-6 6" />
  </svg>
);

/* Official Google "G" mark */
function GoogleG({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-label="Google" role="img" className="shrink-0">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

const AVATAR_BG = ["#1a73e8", "#188038", "#e37400", "#a142f4", "#d93025", "#12b5cb"];

function Avatar({ src, name }) {
  const [failed, setFailed] = useState(false);
  const bg = AVATAR_BG[[...name].reduce((a, c) => a + c.charCodeAt(0), 0) % AVATAR_BG.length];
  return failed ? (
    <span
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg font-medium text-white"
      style={{ backgroundColor: bg }}
    >
      {name[0]}
    </span>
  ) : (
    <img
      src={src}
      alt={name}
      width={44}
      height={44}
      loading="lazy"
      decoding="async"
      draggable="false"
      onError={() => setFailed(true)}
      className="h-11 w-11 shrink-0 rounded-full object-cover"
    />
  );
}

/* Google-style rating summary pill */
function GoogleBadge() {
  const reduce = useReducedMotion();
  return (
    <motion.a
      href={GOOGLE_REVIEWS_URL}
      target="_blank"
      rel="noopener noreferrer"
      initial={reduce ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: 0.5, ease: EASE }}
      className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5 rounded-full border border-[#dadce0] bg-white px-4 py-1.5 transition-shadow duration-300 hover:shadow-[0_6px_20px_-8px_rgba(60,64,67,0.35)]"
      style={{ fontFamily: GOOGLE_FONT }}
      aria-label={`Rated 5.0 out of 5 on Google, ${REVIEWS.length} reviews`}
    >
      <GoogleG size={24} />
      <span className="text-[15px] font-medium text-[#202124]">Google rating</span>
      <span className="text-lg font-medium text-[#202124]">5.0</span>
      <span className="flex gap-0.5" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} size={16} />
        ))}
      </span>
      <span className="text-[13px] text-[#70757a]">{REVIEWS.length} reviews</span>
    </motion.a>
  );
}

function ReviewCard({ r }) {
  const reduce = useReducedMotion();
  const sizing =
    "shrink-0 basis-[88%] snap-start sm:basis-[calc((100%-1.5rem)/2)] lg:basis-[calc((100%-3rem)/3)]";

  return (
    <motion.article
      variants={cardV}
      initial={reduce ? false : "hidden"}
      whileInView="visible"
      viewport={VIEW}
      whileHover={
        reduce
          ? undefined
          : { y: -6, transition: { type: "spring", stiffness: 300, damping: 22 } }
      }
      className={`group relative flex flex-col rounded-2xl border border-[#dadce0] bg-white p-5 text-left transition-shadow duration-300 hover:shadow-[0_10px_28px_-10px_rgba(60,64,67,0.35)] sm:p-6 ${sizing}`}
      style={{ fontFamily: GOOGLE_FONT }}
    >
      {/* reviewer row */}
      <motion.div variants={itemV} className="flex items-start gap-3">
        <Avatar src={r.avatar} name={r.name} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[15px] font-medium leading-5 text-[#202124]">{r.name}</p>
          <p className="truncate text-[13px] leading-5 text-[#70757a]">{r.role}</p>
        </div>
        <GoogleG size={22} />
      </motion.div>

      {/* stars + date */}
      <motion.div
        variants={starsV}
        className="mt-4 flex items-center gap-2"
        role="img"
        aria-label={`Rated 5 out of 5, ${r.date}`}
      >
        <span className="flex gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <motion.span key={i} variants={starV} className="inline-flex">
              <Star size={18} />
            </motion.span>
          ))}
        </span>
        <motion.span variants={itemV} className="text-[13px] text-[#70757a]">
          {r.date}
        </motion.span>
      </motion.div>

      {/* review text */}
      <motion.p variants={itemV} className="mt-3 text-[15px] leading-[1.6] text-[#3c4043]">
        {r.quote}
      </motion.p>

      {/* source */}
      <motion.div
        variants={itemV}
        className="mt-auto flex items-center gap-1.5 pt-5 text-[12px] text-[#70757a]"
      >
        <GoogleG size={14} />
        Posted on Google
      </motion.div>
    </motion.article>
  );
}

/* ------------------------------------------------------------------ */
/*  Reviews carousel (mobile + tablet)                                 */
/*  - native scroll-snap (touch / trackpad), arrows, mouse drag        */
/*  - gentle autoplay that pauses on hover / interaction               */
/* ------------------------------------------------------------------ */
function ClientReviews() {
  const trackRef = useRef(null);
  const [pos, setPos] = useState({ index: 0, max: Math.max(0, REVIEWS.length - 1) });
  const posRef = useRef(pos);
  const stepRef = useRef(0);
  const pausedUntil = useRef(0);
  const hovering = useRef(false);
  const drag = useRef({ active: false, startX: 0, startScroll: 0 });
  const raf = useRef(0);

  const measure = useCallback(() => {
    const t = trackRef.current;
    const first = t?.children[0];
    if (!t || !first) return;
    const gap = parseFloat(getComputedStyle(t).columnGap) || 24;
    const step = first.offsetWidth + gap;
    stepRef.current = step;
    const max = Math.max(0, Math.round((t.scrollWidth - t.clientWidth) / step));
    const index = Math.min(max, Math.max(0, Math.round(t.scrollLeft / step)));
    const next = { index, max };
    posRef.current = next;
    setPos((p) => (p.index === index && p.max === max ? p : next));
  }, []);

  const goTo = useCallback((i) => {
    const t = trackRef.current;
    if (!t) return;
    const { max } = posRef.current;
    const clamped = Math.min(max, Math.max(0, i));
    t.scrollTo({ left: clamped * stepRef.current, behavior: "smooth" });
  }, []);

  const bump = () => {
    pausedUntil.current = Date.now() + 8000;
  };

  useEffect(() => {
    measure();
    const onResize = () => measure();
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf.current);
    };
  }, [measure]);

  // autoplay
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (hovering.current || drag.current.active || Date.now() < pausedUntil.current) return;
      const { index, max } = posRef.current;
      goTo(index >= max ? 0 : index + 1);
    }, 4500);
    return () => clearInterval(id);
  }, [goTo]);

  const onScroll = () => {
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(measure);
  };

  /* mouse drag (touch uses native scrolling) */
  const onPointerDown = (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const t = trackRef.current;
    bump();
    drag.current = { active: true, startX: e.clientX, startScroll: t.scrollLeft };
    t.style.scrollSnapType = "none";
    t.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e) => {
    if (!drag.current.active) return;
    trackRef.current.scrollLeft = drag.current.startScroll - (e.clientX - drag.current.startX);
  };
  const endDrag = () => {
    if (!drag.current.active) return;
    drag.current.active = false;
    const t = trackRef.current;
    const target = Math.round(t.scrollLeft / stepRef.current);
    t.style.scrollSnapType = "";
    goTo(target);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      bump();
      goTo(posRef.current.index + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      bump();
      goTo(posRef.current.index - 1);
    }
  };

  const { index, max } = pos;

  const btn =
    "group flex h-[46px] w-[46px] items-center justify-center rounded-full bg-black text-white transition-all duration-300 hover:scale-105 hover:bg-[#c5f015] hover:text-black active:scale-95 disabled:cursor-not-allowed disabled:bg-neutral-600 disabled:text-white disabled:hover:scale-100 disabled:hover:bg-neutral-600 sm:h-[50px] sm:w-[50px]";

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="bg-white px-4 pb-8 pt-6 sm:px-6 md:px-12 md:pb-12 md:pt-8"
      onMouseEnter={() => (hovering.current = true)}
      onMouseLeave={() => (hovering.current = false)}
    >
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-8 md:mb-10">
          <SectionHeading {...TESTIMONIALS}>
            <div className="mt-6">
              <GoogleBadge />
            </div>
          </SectionHeading>
        </div>

        <div
          ref={trackRef}
          role="region"
          aria-label="Client reviews"
          tabIndex={0}
          onKeyDown={onKeyDown}
          onScroll={onScroll}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onTouchStart={bump}
          className="flex cursor-grab touch-pan-x snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-6 pt-0 outline-none [-ms-overflow-style:none] [scrollbar-width:none] focus-visible:ring-2 focus-visible:ring-lime-700/40 active:cursor-grabbing sm:gap-6 [&::-webkit-scrollbar]:hidden"
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          {REVIEWS.map((r) => (
            <ReviewCard key={r.name} r={r} />
          ))}
        </div>

        {/* controls */}
        <div className="mt-2 flex items-center justify-center gap-5 md:mt-3">
          <button
            type="button"
            aria-label="Previous reviews"
            disabled={index <= 0}
            onClick={() => {
              bump();
              goTo(index - 1);
            }}
            className={btn}
          >
            <span className="transition-transform duration-300 group-enabled:group-hover:-translate-x-0.5">
              <ArrowLeft />
            </span>
          </button>

          <div className="flex min-w-[5rem] flex-col items-center gap-2">
            <span
              className="text-[15px] tabular-nums text-neutral-500"
              style={{ fontFamily: "'Inter', Arial, sans-serif" }}
            >
              {index + 1} / {max + 1}
            </span>
            <span className="relative h-[2px] w-20 overflow-hidden rounded-full bg-neutral-200 sm:w-28">
              <motion.span
                className="absolute inset-y-0 left-0 w-full origin-left bg-ink"
                initial={false}
                animate={{ scaleX: (index + 1) / (max + 1) }}
                transition={{ duration: 0.6, ease: EASE }}
              />
            </span>
          </div>

          <button
            type="button"
            aria-label="Next reviews"
            disabled={index >= max}
            onClick={() => {
              bump();
              goTo(index + 1);
            }}
            className={btn}
          >
            <span className="transition-transform duration-300 group-enabled:group-hover:translate-x-0.5">
              <ArrowRight />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Client logos (logo images only)                                    */
/*  Each logo is an inline SVG so it works out of the box.             */
/*  To use your own files, replace `svg` with `src: "/logos/x.svg"`.   */
/* ------------------------------------------------------------------ */
const common = { fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round" };

const LOGOS = [
  {
    name: "Heart",
    svg: (
      <svg viewBox="0 0 64 58" aria-hidden="true">
        <path d="M32 56C32 56 3 37 3 17 3 8.5 9.5 3 17 3c6.3 0 11 3 15 9 4-6 8.700-9 15-9 7.500 0 14 5.500 14 14 0 20-29 39-29 39z" fill="currentColor" />
        <path d="M34 18l-8 9" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Orbit",
    svg: (
      <svg viewBox="0 0 72 72" aria-hidden="true">
        <path d="M6 36L58 6 52 70 34 47z" fill="currentColor" />
        <ellipse cx="40" cy="34" rx="28" ry="10" transform="rotate(-28 40 34)" {...common} strokeWidth="3" />
      </svg>
    ),
  },
  {
    name: "Circles",
    svg: (
      <svg viewBox="0 0 104 56" aria-hidden="true">
        <circle cx="72" cy="28" r="25" fill="#fff" stroke="currentColor" strokeWidth="4" />
        <circle cx="30" cy="28" r="27" fill="currentColor" stroke="#fff" strokeWidth="3" />
      </svg>
    ),
  },
  {
    name: "Lotus",
    svg: (
      <svg viewBox="0 0 108 64" aria-hidden="true">
        <g {...common} strokeWidth="2.6">
          <path d="M54 6C43 20 43 38 54 54 65 38 65 20 54 6z" />
          <path d="M54 54C38 50 28 38 30 24 44 26 54 38 54 54z" />
          <path d="M54 54C70 50 80 38 78 24 64 26 54 38 54 54z" />
          <path d="M54 54C34 56 14 54 4 47 16 38 38 40 54 54z" />
          <path d="M54 54C74 56 94 54 104 47 92 38 70 40 54 54z" />
        </g>
      </svg>
    ),
  },
  {
    name: "Slashes",
    svg: (
      <svg viewBox="0 0 84 64" aria-hidden="true">
        <circle cx="12" cy="12" r="8" fill="currentColor" />
        <circle cx="72" cy="12" r="8" fill="currentColor" />
        <path d="M14 54L36 26M44 54L66 26" stroke="currentColor" strokeWidth="15" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Monogram R",
    svg: (
      <svg viewBox="0 0 60 68" aria-hidden="true">
        <g {...common} strokeWidth="2.4">
          <path d="M5 3v62M11 3v62" />
          <path d="M5 3h26c14 0 22 8 22 19s-8 19-22 19H11" />
          <path d="M11 12h20c8 0 13 4.500 13 10s-5 10-13 10H11" />
          <path d="M22 41c10 4 22 12 26 24M28 41c8 4 16 12 18 24" />
        </g>
      </svg>
    ),
  },
  {
    name: "Hexagon",
    svg: (
      <svg viewBox="0 0 64 70" aria-hidden="true">
        <path d="M32 3l26 15v34L32 67 6 52V18z" {...common} strokeWidth="5" />
        <path d="M32 22l12 7v14l-12 7-12-7V29z" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "Sunburst",
    svg: (
      <svg viewBox="0 0 72 72" aria-hidden="true">
        <circle cx="36" cy="36" r="13" fill="currentColor" />
        <g stroke="currentColor" strokeWidth="5" strokeLinecap="round">
          <path d="M36 5v10M36 57v10M5 36h10M57 36h10M14 14l7 7M51 51l7 7M58 14l-7 7M21 51l-7 7" />
        </g>
      </svg>
    ),
  },
];

function Logo({ logo }) {
  return (
    <span
      className="group/logo flex shrink-0 items-center justify-center px-7 opacity-60 transition-all duration-500 ease-out hover:scale-110 hover:opacity-100 sm:px-12 md:px-16"
      style={{ color: LOGO_COLOR }}
      title={logo.name}
    >
      {logo.src ? (
        <img
          src={logo.src}
          alt={logo.name}
          loading="lazy"
          decoding="async"
          draggable="false"
          className="h-8 w-auto sm:h-11 md:h-12"
        />
      ) : (
        <span className="block h-8 w-auto sm:h-11 md:h-12 [&>svg]:h-full [&>svg]:w-auto">{logo.svg}</span>
      )}
    </span>
  );
}

function LogoRow({ logos, direction = "left", duration = 40 }) {
  return (
    <div className="group/row relative overflow-hidden py-3 sm:py-5">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent sm:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent sm:w-32" />

      <div
        className="logo-track flex w-max items-center group-hover/row:[animation-play-state:paused]"
        style={{
          animationName: direction === "left" ? "logosLeft" : "logosRight",
          animationDuration: `${duration}s`,
        }}
      >
        {/* same set twice -> translateX(-50%) loops seamlessly */}
        {[0, 1].map((n) => (
          <div key={n} className="flex shrink-0 items-center" aria-hidden={n === 1}>
            {logos.map((l) => (
              <Logo key={`${n}-${l.name}`} logo={l} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* Heading + two logo rows (shared by stacked + pinned layouts) */
function ClientsContent() {
  const reduce = useReducedMotion();
  const reversed = [...LOGOS].reverse();
  return (
    <>
      <div className="mb-6 px-4 sm:px-6 md:mb-10">
        <SectionHeading {...CLIENTS} />
      </div>

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.9, ease: EASE }}
      >
        <LogoRow logos={LOGOS} direction="left" duration={42} />
        <LogoRow logos={reversed} direction="right" duration={48} />
      </motion.div>
    </>
  );
}

/* Stacked version (mobile + tablet) */
function ClientMarquee() {
  return (
    <section
      aria-label="Our clients"
      className="overflow-hidden bg-white pb-14 pt-2 md:pb-20"
    >
      <ClientsContent />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Pinned "slide-over" (desktop / laptop)                             */
/*                                                                     */
/*  1. Testimonials stay exactly as they are and get pinned on screen. */
/*  2. As you keep scrolling, the Clients section slides in from the   */
/*     RIGHT and covers the testimonials (which softly scale back).    */
/*  3. When Clients is fully shown the stage unpins and the next       */
/*     section continues with normal vertical scrolling.               */
/* ------------------------------------------------------------------ */
function PinnedStack() {
  const wrapRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start start", "end end"],
  });

  // smooth the wheel steps so the slide feels fluid
  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 30,
    mass: 0.35,
    restDelta: 0.0005,
  });

  // 0 - 12%   : testimonials sit pinned
  // 12 - 70%  : clients slide in from the right until they fill the screen
  // 70 - 100% : clients stay fully on screen (hold), THEN the page unpins
  //             and the next section scrolls in vertically
  const clientsX = useTransform(smooth, [0.12, 0.7], ["100%", "0%"]);
  const baseScale = useTransform(smooth, [0.12, 0.7], [1, 0.94]);
  const baseOpacity = useTransform(smooth, [0.12, 0.7], [1, 0.35]);
  const edgeShadow = useTransform(smooth, (v) =>
    v > 0.13 ? "-40px 0 80px -40px rgba(0,0,0,0.28)" : "none"
  );

  return (
    <div ref={wrapRef} className="relative bg-white" style={{ height: "300vh" }}>
      <div className="sticky top-0 h-screen overflow-hidden bg-white">
        {/* base layer: testimonials, unchanged */}
        <motion.div
          style={{ scale: baseScale, opacity: baseOpacity }}
          className="flex h-full origin-center items-center will-change-transform"
        >
          <div className="w-full">
            <ClientReviews />
          </div>
        </motion.div>

        {/* top layer: clients, slides in from the right */}
        <motion.div
          style={{ x: clientsX, boxShadow: edgeShadow }}
          className="absolute inset-0 z-10 flex flex-col justify-center overflow-hidden rounded-l-[2rem] border-l border-neutral-200 bg-white will-change-transform"
        >
          <ClientsContent />
        </motion.div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Root                                                               */
/* ------------------------------------------------------------------ */
export default function Testimonials() {
  const pinned = usePinnedLayout();

  return (
    <>
      <style>{`
        .logo-track {
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          will-change: transform;
          backface-visibility: hidden;
        }
        @keyframes logosLeft  { from { transform: translate3d(0,0,0); }     to { transform: translate3d(-50%,0,0); } }
        @keyframes logosRight { from { transform: translate3d(-50%,0,0); }  to { transform: translate3d(0,0,0); } }

        @media (prefers-reduced-motion: reduce) {
          .logo-track { animation: none !important; }
        }
      `}</style>

      {pinned ? (
        <PinnedStack />
      ) : (
        <>
          <ClientReviews />
          <ClientMarquee />
        </>
      )}
    </>
  );
}  