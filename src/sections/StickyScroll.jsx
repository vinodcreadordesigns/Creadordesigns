import { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { STICKY_BLOCKS } from "../data/content";
const FEATURED = STICKY_BLOCKS.slice(0, 3);
const N = FEATURED.length;

// Timeline (0..1): intro expand, phir har image ka reveal, end me chhota hold
const INTRO_END = 0.25;
const REVEAL_END = 0.95;
const STEP = (REVEAL_END - INTRO_END) / Math.max(N - 1, 1);

const FULL = "inset(0% 0% 0% 0% round 0px)";

// Starting window + zoom, har screen size ke liye
const BP_CONFIG = {
  sm: { window: "inset(20% 7% 20% 7% round 24px)", zoomIn: 1.15, zoomOut: 1.06 },
  md: { window: "inset(15% 18% 15% 18% round 30px)", zoomIn: 1.3, zoomOut: 1.1 },
  lg: { window: "inset(16% 28% 16% 28% round 36px)", zoomIn: 1.35, zoomOut: 1.12 },
};

const getBp = () => {
  if (typeof window === "undefined") return "lg";
  const w = window.innerWidth;
  return w < 640 ? "sm" : w < 1024 ? "md" : "lg";
};

function useBreakpoint() {
  const [bp, setBp] = useState(getBp);
  useEffect(() => {
    const onResize = () => setBp(getBp());
    onResize();
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
    };
  }, []);
  return bp;
}

function Layer({ item, index, p, reduce, bp }) {
  const cfg = BP_CONFIG[bp];
  const isFirst = index === 0;
  const isLast = index === N - 1;

  // Is layer ke aane ka range
  const start = isFirst ? 0 : INTRO_END + (index - 1) * STEP;
  const end = isFirst ? INTRO_END : INTRO_END + index * STEP;

  // Alternate reveal styles: circle  /  bottom wipe
  const circle = index % 2 === 1;
  const from = isFirst
    ? cfg.window
    : circle
    ? "circle(0% at 50% 50%)"
    : "inset(100% 0% 0% 0% round 28px)";
  const to = isFirst ? FULL : circle ? "circle(75% at 50% 50%)" : FULL;

  const clipPath = useTransform(p, [start, end], [from, to]);
  const inScale = useTransform(p, [start, end], [reduce ? 1 : cfg.zoomIn, 1]);

  // Jab agli image aati hai tab ye layer peeche jati hai
  const outStart = INTRO_END + index * STEP;
  const outEnd = INTRO_END + (index + 1) * STEP;
  const outScale = useTransform(p, [outStart, outEnd], [1, reduce ? 1 : cfg.zoomOut]);
  const outY = useTransform(p, [outStart, outEnd], ["0%", reduce ? "0%" : "-6%"]);
  const dim = useTransform(p, [outStart, outEnd], [0, 0.7]);

  return (
    <motion.figure
      style={{ clipPath, WebkitClipPath: clipPath, zIndex: index + 1 }}
      className="absolute inset-0 m-0 overflow-hidden bg-neutral-900"
    >
      <motion.div
        style={isLast ? undefined : { scale: outScale, y: outY }}
        className="h-full w-full will-change-transform"
      >
        <picture className="block h-full w-full">
          {/* mobile (portrait) ke liye alag crop, agar diya ho */}
          {item.imageMobile && (
            <source media="(max-width: 767px)" srcSet={item.imageMobile} />
          )}
          <motion.img
            src={item.image}
            srcSet={item.srcSet}
            sizes="100vw"
            alt={item.alt}
            title={item.title || item.alt}
            width={1920}
            height={1080}
            loading={isFirst ? "eager" : "lazy"}
            fetchPriority={isFirst ? "high" : "auto"}
            decoding="async"
            draggable="false"
            style={{ scale: inScale, objectPosition: item.focus || "50% 50%" }}
            className="block h-full w-full select-none object-cover will-change-transform"
          />
        </picture>
      </motion.div>

      {/* cinematic vignette (koi text nahi) */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(0,0,0,0.45)_100%)]" />

      {/* SEO: dikhta nahi, par crawlers / screen readers padhte hain */}
      <figcaption className="sr-only">
        {[item.title, item.category, item.alt].filter(Boolean).join(" - ")}
      </figcaption>

      {!isLast && (
        <motion.div
          style={{ opacity: dim }}
          className="pointer-events-none absolute inset-0 bg-black"
        />
      )}
    </motion.figure>
  );
}

function Ring({ p }) {
  const r = 18;
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 44 44"
      className="h-9 w-9 -rotate-90 drop-shadow-lg sm:h-11 sm:w-11"
    >
      <circle
        cx="22"
        cy="22"
        r={r}
        fill="rgba(0,0,0,0.35)"
        stroke="rgba(255,255,255,0.25)"
        strokeWidth="2"
      />
      <motion.circle
        cx="22"
        cy="22"
        r={r}
        fill="none"
        stroke="#fff"
        strokeWidth="2.5"
        strokeLinecap="round"
        style={{ pathLength: p }}
      />
    </svg>
  );
}

export default function CinematicReveal() {
  const containerRef = useRef(null);
  const reduce = useReducedMotion();
  const bp = useBreakpoint();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Spring se scroll buttery-smooth lagta hai
  const p = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.4,
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: FEATURED.map((b, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "ImageObject",
        contentUrl: b.image,
        name: b.title || b.alt,
        description: b.alt,
      },
    })),
  };

  return (
    <section
      ref={containerRef}
      aria-labelledby="featured-clients-heading"
      className="relative bg-black"
      // svh = mobile address bar ke saath bhi stable height
      style={{ height: `${(N + 1) * 100}svh` }}
    >
      <h2 id="featured-clients-heading" className="sr-only">
        Featured national-level client projects
      </h2>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div
        className="sticky top-0 w-full overflow-hidden"
        style={{ height: "100svh" }}
      >
        {FEATURED.map((item, i) => (
          // key me bp hai: screen size badalne par layer naye window ke saath dobara bante hain
          <Layer
            key={`${item.n ?? i}-${bp}`}
            item={item}
            index={i}
            p={p}
            reduce={reduce}
            bp={bp}
          />
        ))}

        <div
          className="pointer-events-none absolute z-50 right-5 sm:right-8 md:right-10"
          style={{ bottom: "max(1.25rem, calc(env(safe-area-inset-bottom) + 0.75rem))" }}
        >
          <Ring p={p} />
        </div>
      </div>
    </section>
  );
}