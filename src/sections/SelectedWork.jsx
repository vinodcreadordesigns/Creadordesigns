import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import { SectionLabel } from "../components/UI";
import { viewport } from "../components/motion";
import { PROJECTS, WORK_SUB, DEMO_DESCRIPTION } from "../data/workData";

const EASE = [0.22, 1, 0.36, 1];

/* Home page par kitne projects dikhane hain */
const HOME_COUNT = 3;

/* Media cards bade hote hain; chhota threshold taaki reveal animation
   hamesha trigger ho (warna image clip-path ke peeche chhupi reh sakti hai) */
const mediaViewport = { once: true, amount: 0.05, margin: "0px 0px -40px 0px" };

/* ------------------------------------------------------------------ */
/*  Hooks                                                               */
/* ------------------------------------------------------------------ */

/* true only on devices with a real hover pointer (mouse / trackpad) */
function useCanHover() {
  const [canHover, setCanHover] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setCanHover(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return canHover;
}

/* Tracks the mouse inside an element and exposes spring-smoothed x / y. */
function useCursorFollow(onHoverChange) {
  const ref = useRef(null);
  const [hover, setHover] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 320, damping: 30, mass: 0.45 });
  const y = useSpring(my, { stiffness: 320, damping: 30, mass: 0.45 });

  const point = (e) => {
    const r = ref.current?.getBoundingClientRect();
    return r ? { x: e.clientX - r.left, y: e.clientY - r.top } : null;
  };

  const handlers = {
    onPointerEnter: (e) => {
      if (e.pointerType !== "mouse") return;
      const p = point(e);
      if (p) {
        mx.set(p.x);
        my.set(p.y);
        x.jump(p.x);
        y.jump(p.y);
      }
      setHover(true);
      onHoverChange?.(true);
    },
    onPointerMove: (e) => {
      if (e.pointerType !== "mouse") return;
      const p = point(e);
      if (p) {
        mx.set(p.x);
        my.set(p.y);
      }
    },
    onPointerLeave: () => {
      setHover(false);
      onHoverChange?.(false);
    },
  };

  return { ref, hover, x, y, handlers };
}

/* ------------------------------------------------------------------ */
/*  Motion helpers                                                      */
/* ------------------------------------------------------------------ */

/* Text slides up from behind a mask (headline reveal) */
function Mask({ children, delay = 0, className = "", style }) {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <span className={`inline-block ${className}`} style={style}>
        {children}
      </span>
    );
  }

  return (
    <span className="-my-[0.12em] inline-block overflow-hidden py-[0.12em] align-bottom">
      <motion.span
        className={`inline-block will-change-transform ${className}`}
        style={style}
        initial={{ y: "115%", rotate: 4 }}
        whileInView={{ y: "0%", rotate: 0 }}
        viewport={viewport}
        transition={{ duration: 0.9, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/* Element gently follows the cursor (magnetic pull) */
function Magnetic({ children, strength = 0.3, className = "" }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });

  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={reduce ? undefined : onMove}
      onPointerLeave={onLeave}
      style={{ x: sx, y: sy }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Cursor bubble: round "View Work" circle that follows the mouse      */
/* ------------------------------------------------------------------ */
function CursorBubble({ x, y, hover, size, text = "View Work" }) {
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-0 flex flex-col items-center justify-center gap-1 rounded-full bg-[#15462a] text-center text-[13px] font-semibold leading-none text-white shadow-xl will-change-transform"
      style={{
        x,
        y,
        width: size,
        height: size,
        marginLeft: -size / 2,
        marginTop: -size / 2,
      }}
      animate={{ scale: hover ? 1 : 0, opacity: hover ? 1 : 0 }}
      transition={{ duration: 0.4, ease: EASE }}
    >
      <ArrowUpRight className="h-5 w-5" />
      <motion.span
        className="whitespace-nowrap"
        animate={{ y: hover ? 0 : 8, opacity: hover ? 1 : 0 }}
        transition={{ duration: 0.4, delay: hover ? 0.08 : 0, ease: EASE }}
      >
        {text}
      </motion.span>
    </motion.div>
  );
}

/* Real link covering a card: crawlable, keyboard + screen-reader friendly */
function CardLink({ href, label, focusable, canHover }) {
  return (
    <Link
      to={href}
      aria-label={label}
      tabIndex={focusable ? 0 : -1}
      aria-hidden={focusable ? undefined : true}
      className={`absolute inset-0 z-30 rounded-3xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#15462a] ${
        canHover ? "cursor-none" : ""
      }`}
    />
  );
}

/* ------------------------------------------------------------------ */
/*  Project image                                                       */
/*  - src na mile to fallbackSrc try karta hai, phir placeholder        */
/* ------------------------------------------------------------------ */
function LazyImage({
  src,
  fallbackSrc,
  alt,
  width = 1600,
  height = 1000,
  style,
  className = "",
}) {
  const sources = [src, fallbackSrc].filter(
    (v, i, arr) => v && arr.indexOf(v) === i
  );
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    setAttempt(0);
  }, [src, fallbackSrc]);

  const current = sources[attempt];

  if (!current) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full items-center justify-center bg-neutral-200 px-4 text-center text-xs text-neutral-500"
      >
        {sources[0] ? `Image not found: ${sources[0]}` : "Image coming soon"}
      </div>
    );
  }

  return (
    <motion.img
      key={current}
      src={current}
      alt={alt}
      width={width}
      height={height}
      decoding="async"
      draggable={false}
      onError={() => {
        console.warn(`[SelectedWork] Image failed to load: ${current}`);
        setAttempt((a) => a + 1);
      }}
      style={style}
      className={`h-full w-full select-none object-cover ${className}`}
    />
  );
}

/* ------------------------------------------------------------------ */
/*  Media card (big image + secondary image/video)                      */
/* ------------------------------------------------------------------ */
function MediaCard({
  href,
  label,
  focusable = true,
  className = "",
  innerClassName = "bg-neutral-200",
  delay = 0,
  bubbleSize = 96,
  touchBadge = false,
  onHoverChange,
  children,
}) {
  const reduce = useReducedMotion();
  const canHover = useCanHover();
  const { ref, hover, x, y: by, handlers } = useCursorFollow(onHoverChange);

  /* scroll parallax */
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? ["0%", "0%"] : ["-7%", "7%"]
  );

  /* Reveal: bahar wale (clip nahi hue) element ko observe karte hain,
     aur 2 sec baad zabardasti reveal taaki image kabhi chhupi na rahe */
  const inView = useInView(ref, { once: true, amount: 0.05 });
  const [forced, setForced] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setForced(true), 2000);
    return () => clearTimeout(t);
  }, []);
  const show = reduce || inView || forced;

  return (
    <motion.div
      ref={ref}
      {...handlers}
      whileHover={reduce ? undefined : { y: -6 }}
      className={`group relative rounded-3xl shadow-[0_20px_50px_-20px_rgba(0,0,0,0.25)] ${className}`}
    >
      {/* Clip-path curtain (inner layer so the shadow isn't clipped) */}
      <motion.div
        initial={
          reduce ? false : { clipPath: "inset(100% 0% 0% 0% round 24px)" }
        }
        animate={{
          clipPath: show
            ? "inset(0% 0% 0% 0% round 24px)"
            : "inset(100% 0% 0% 0% round 24px)",
        }}
        transition={{ duration: 1.1, delay, ease: EASE }}
        className={`absolute inset-0 overflow-hidden rounded-3xl ${innerClassName}`}
      >
        {/* Zoom-out on reveal, zoom-in on hover */}
        <motion.div
          initial={reduce ? false : { scale: 1.3 }}
          animate={{
            scale: show ? 1 : 1.3,
            transition: { duration: 1.4, delay, ease: EASE },
          }}
          whileHover={
            reduce
              ? undefined
              : { scale: 1.05, transition: { duration: 0.7, ease: EASE } }
          }
          className="h-full w-full"
        >
          {children({ y, reduce })}
        </motion.div>

        {/* Touch devices: static pill instead of a cursor */}
        {touchBadge && !canHover && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-4 z-20 inline-flex items-center gap-1.5 rounded-full bg-[#15462a] px-4 py-2 text-xs font-semibold text-white shadow-lg"
          >
            View Work
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        )}
      </motion.div>

      <CardLink
        href={href}
        label={label}
        focusable={focusable}
        canHover={canHover}
      />

      {/* Mouse devices: round "View Work" circle */}
      {canHover && (
        <div className="pointer-events-none absolute inset-0 z-40 overflow-hidden rounded-3xl">
          <CursorBubble x={x} y={by} hover={hover} size={bubbleSize} />
        </div>
      )}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Description card (3rd section) - also gets the circle               */
/* ------------------------------------------------------------------ */
function DescriptionCard({ href, label, description, year, bubbleSize = 88 }) {
  const reduce = useReducedMotion();
  const canHover = useCanHover();
  const { ref, hover, x, y, handlers } = useCursorFollow();

  return (
    <motion.div
      ref={ref}
      {...handlers}
      initial={reduce ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
      whileHover={reduce ? undefined : { y: -4 }}
      className="group relative flex flex-col justify-center overflow-hidden rounded-3xl bg-[#15462a]/10 p-6 md:p-7"
    >
      <motion.p
        initial={reduce ? false : { opacity: 0, filter: "blur(8px)" }}
        whileInView={{ opacity: 1, filter: "blur(0px)" }}
        viewport={viewport}
        transition={{ duration: 0.9, delay: 0.5, ease: EASE }}
        className="text-sm leading-relaxed text-ink/80 lg:line-clamp-4"
      >
        {description}
      </motion.p>
      <motion.time
        dateTime={year}
        initial={reduce ? false : { opacity: 0, x: -12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={viewport}
        transition={{ duration: 0.6, delay: 0.7, ease: EASE }}
        className="mt-4 font-mono text-xs uppercase tracking-widest text-[#15462a]"
      >
        {year}
      </motion.time>

      {/* Touch devices: small corner arrow */}
      {!canHover && (
        <ArrowUpRight
          aria-hidden="true"
          className="absolute right-4 top-4 h-5 w-5 text-[#15462a]"
        />
      )}

      <CardLink
        href={href}
        label={label}
        focusable={false}
        canHover={canHover}
      />

      {canHover && (
        <div className="pointer-events-none absolute inset-0 z-40 overflow-hidden rounded-3xl">
          <CursorBubble x={x} y={y} hover={hover} size={bubbleSize} />
        </div>
      )}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Single project block  (exported: /projects page me bhi use hota hai) */
/* ------------------------------------------------------------------ */
export function ProjectBlock({ item, index }) {
  const reduce = useReducedMotion();
  const canHover = useCanHover();
  const href = item.link || "/projects";
  const tags = item.tags?.length ? item.tags : [item.category].filter(Boolean);
  const videoRef = useRef(null);
  const videoInView = useInView(videoRef, { amount: 0.6 });
  const title = String(item.title || "");
  const words = title.split(" ");
  const year = String(item.year || "2026");

  /* Mouse: play on hover, pause on leave */
  const handleVideoHover = (isHover) => {
    const v = videoRef.current;
    if (!v || reduce) return;
    if (isHover) v.play().catch(() => {});
    else v.pause();
  };

  /* Touch: play only while visible on screen */
  useEffect(() => {
    const v = videoRef.current;
    if (!v || canHover || reduce) return;
    if (videoInView) v.play().catch(() => {});
    else v.pause();
  }, [videoInView, canHover, reduce]);

  return (
    <article className={index > 0 ? "mt-16 md:mt-20" : ""}>
      {/* ---- Divider draws itself between projects ---- */}
      {index > 0 && (
        <motion.div
          aria-hidden="true"
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={viewport}
          transition={{ duration: 1.2, ease: EASE }}
          className="mb-10 h-px origin-left bg-ink/15 md:mb-12"
        />
      )}

      {/* ---- Title row ---- */}
      <div className="flex items-start justify-between gap-4 sm:gap-6">
        <h3 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl md:text-5xl">
          {words.map((w, i) => (
            <span key={`${w}-${i}`}>
              <Mask delay={i * 0.08}>{w}</Mask>
              {i < words.length - 1 ? " " : ""}
            </span>
          ))}
        </h3>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.6, rotate: -20 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={viewport}
          transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
          className="shrink-0"
        >
          <Magnetic strength={0.4}>
            <Link
              to={href}
              aria-label={`Open ${title}`}
              className="group relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-ink/20 text-ink transition-colors duration-300 hover:border-[#15462a] hover:bg-[#15462a] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#15462a] active:scale-95 md:h-14 md:w-14"
            >
              <ArrowUpRight className="h-5 w-5 transition-transform duration-500 ease-out group-hover:-translate-y-[150%] group-hover:translate-x-[150%] md:h-6 md:w-6" />
              <ArrowUpRight className="absolute h-5 w-5 -translate-x-[150%] translate-y-[150%] transition-transform duration-500 ease-out group-hover:translate-x-0 group-hover:translate-y-0 md:h-6 md:w-6" />
            </Link>
          </Magnetic>
        </motion.div>
      </div>

      {/* ---- Tag pills ---- */}
      {tags.length > 0 && (
        <motion.ul
          aria-label={`${title} categories`}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.07, delayChildren: 0.2 },
            },
          }}
          className="mt-5 flex flex-wrap gap-2 sm:gap-2.5"
        >
          {tags.map((tag) => (
            <motion.li
              key={tag}
              variants={{
                hidden: { opacity: 0, y: 14, scale: 0.9 },
                visible: { opacity: 1, y: 0, scale: 1 },
              }}
              transition={{ duration: 0.5, ease: EASE }}
              whileHover={
                reduce
                  ? undefined
                  : { y: -2, backgroundColor: "rgba(0,0,0,0.04)" }
              }
              className="rounded-full border border-ink/15 px-3.5 py-1.5 text-xs font-medium text-ink/70 sm:px-4 md:text-sm"
            >
              {tag}
            </motion.li>
          ))}
        </motion.ul>
      )}

      {/* ---- Media grid ---- */}
      <div className="mt-8 grid grid-cols-1 gap-5 md:mt-10 lg:grid-cols-3">
        {/* 1) Large primary image  →  2000 × 1000 px */}
        <MediaCard
          href={href}
          label={`View work: ${title}`}
          bubbleSize={112}
          touchBadge
          className="h-[260px] sm:h-[360px] lg:col-span-2 lg:h-[480px]"
        >
          {({ y, reduce: r }) => (
            <LazyImage
              src={item.image}
              fallbackSrc={item.secondaryImage}
              alt={item.alt || `${title} — project preview`}
              width={item.imageWidth || 2000}
              height={item.imageHeight || 1000}
              style={{ y, scale: r ? 1 : 1.16 }}
            />
          )}
        </MediaCard>

        {/* Right column */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:h-[480px] lg:grid-cols-1 lg:grid-rows-[3fr_2fr]">
          {/* 2) Secondary image / video  →  1200 × 675 px */}
          <MediaCard
            href={href}
            label={`View work: ${title}`}
            focusable={false}
            bubbleSize={92}
            delay={0.12}
            innerClassName="bg-[#15462a]"
            onHoverChange={handleVideoHover}
            className="h-[220px] sm:h-[260px] lg:h-auto lg:min-h-0"
          >
            {({ y, reduce: r }) =>
              item.video ? (
                <>
                  <motion.video
                    ref={videoRef}
                    src={item.video}
                    poster={item.secondaryImage || item.image}
                    muted
                    loop
                    playsInline
                    preload="none"
                    aria-hidden="true"
                    style={{ y, scale: r ? 1 : 1.16 }}
                    className="h-full w-full object-cover opacity-90"
                  />
                  {(canHover || r) && (
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center transition-all duration-500 group-hover:scale-75 group-hover:opacity-0">
                      <motion.span
                        initial={r ? false : { scale: 0.7, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={viewport}
                        transition={{ duration: 0.5, delay: 0.5, ease: EASE }}
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm"
                      >
                        <Play className="ml-0.5 h-4 w-4 fill-ink text-ink" />
                      </motion.span>
                    </div>
                  )}
                </>
              ) : (
                <LazyImage
                  src={item.secondaryImage || item.image}
                  fallbackSrc={item.image}
                  alt={`${title} — detail view`}
                  width={1200}
                  height={675}
                  style={{ y, scale: r ? 1 : 1.16 }}
                />
              )
            }
          </MediaCard>

          {/* 3) Description / text card */}
          <DescriptionCard
            href={href}
            label={`View work: ${title}`}
            description={item.description || item.desc || DEMO_DESCRIPTION}
            year={year}
          />
        </div>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/*  Section (HOME PAGE) - sirf pehle HOME_COUNT projects                */
/* ------------------------------------------------------------------ */
export default function SelectedWork() {
  const reduce = useReducedMotion();
  const projects = PROJECTS.slice(0, HOME_COUNT);

  /* SEO: structured data for the project list */
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Our Work",
    itemListElement: projects.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "CreativeWork",
        name: p.title,
        description: p.description || p.desc || DEMO_DESCRIPTION,
        image: p.image,
        url: `${origin}${p.link || "/projects"}`,
      },
    })),
  };

  return (
    <section
      id="projects"
      aria-labelledby="selected-work-heading"
      className="bg-cream px-4 py-20 sm:px-6 md:px-12 md:py-32"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-[1600px]">
        {/* ---- Header ---- */}
        <header className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionLabel>Our Work</SectionLabel>
            <h2
              id="selected-work-heading"
              className="mt-4 font-display text-5xl font-bold tracking-tightest text-ink md:text-7xl"
            >
              <Mask>Our</Mask>{" "}
              <Mask
                delay={0.12}
                style={{
                  fontFamily:
                    "'Bodoni Moda', 'Playfair Display', 'Times New Roman', serif",
                  fontStyle: "italic",
                  fontWeight: 600,
                }}
              >
                Work
              </Mask>
            </h2>
          </div>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.7, delay: 0.25, ease: EASE }}
            className="max-w-xs text-muted md:text-right"
          >
            {WORK_SUB}
          </motion.p>
        </header>

        {/* ---- Projects ---- */}
        <div className="mt-12 md:mt-14">
          {projects.map((item, i) => (
            <ProjectBlock key={item.title} item={item} index={i} />
          ))}
        </div>

        {/* ---- See all ---- */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
          className="mt-16 flex justify-center md:mt-20"
        >
          <Magnetic strength={0.25}>
            <Link
              to="/projects"
              className="group relative inline-block overflow-hidden rounded-full bg-ink px-8 py-3.5 text-sm font-semibold text-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#15462a] active:scale-95"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 translate-y-full rounded-full bg-[#15462a] transition-transform duration-500 ease-out group-hover:translate-y-0"
              />
              <span className="relative z-10 inline-flex items-center gap-2">
                See All Works
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </Link>
          </Magnetic>
        </motion.div>
      </div>
    </section>
  );
}