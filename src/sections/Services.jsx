import { useRef } from "react";
import {
  motion,
  useScroll,
  useVelocity,
  useSpring,
  useTransform,
  useMotionValue,
  useAnimationFrame,
  useReducedMotion,
} from "framer-motion";

/* ------------------------------------------------------------------ */
/*  Theme + editable content                                           */
/* ------------------------------------------------------------------ */
const GREEN_DARK = "#1a3305"; // filled marquee text
const STAR_COLOR = "#dcff5a"; // sparkle between words
const OUTLINE = "#7a7f99"; // outlined marquee text

const MARQUEE_PHRASES = [
  "Designing Brands",
  "Creative Design",
  "Developing Websites",
  "Clean Development",
];

/* ------------------------------------------------------------------ */
/*  Scroll-velocity marquee                                            */
/*  - drifts on its own                                                */
/*  - scroll DOWN  -> moves RIGHT, faster the harder you scroll        */
/*  - scroll UP    -> moves LEFT,  faster the harder you scroll        */
/* ------------------------------------------------------------------ */
const wrap = (min, max, v) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

const Sparkle = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    className="mx-[clamp(1.25rem,3vw,3rem)] h-[clamp(1.6rem,4vw,3.6rem)] w-[clamp(1.6rem,4vw,3.6rem)] shrink-0"
  >
    <path
      d="M12 0C12.9 7.4 16.6 11.1 24 12C16.6 12.9 12.9 16.6 12 24C11.1 16.6 7.4 12.9 0 12C7.4 11.1 11.1 7.4 12 0Z"
      fill={STAR_COLOR}
    />
  </svg>
);

function MarqueeSet({ items }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden="true">
      {items.map((it, i) => (
        <div key={i} className="flex shrink-0 items-center">
          <span
            className="whitespace-nowrap uppercase leading-none"
            style={{
              fontFamily: "'Inter','Helvetica Neue',Arial,sans-serif",
              fontSize: "clamp(2.25rem, 6vw, 5.5rem)",
              fontWeight: 600,
              letterSpacing: "-0.02em",
              ...(it.filled
                ? { color: GREEN_DARK }
                : { color: "transparent", WebkitTextStroke: `1px ${OUTLINE}` }),
            }}
          >
            {it.text}
          </span>
          <Sparkle />
        </div>
      ))}
    </div>
  );
}

function MarqueeRow({ items, baseSpeed = 2.2, start = 0 }) {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(start);
  const dir = useRef(-1); // -1 = left (default drift), 1 = right

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smooth = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const velocityFactor = useTransform(smooth, [0, 1000], [0, 5], { clamp: false });

  // the track holds the same set twice, so wrapping at -50% is seamless
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    const v = velocityFactor.get();
    if (v > 0.1) dir.current = 1; // scrolling down -> right
    else if (v < -0.1) dir.current = -1; // scrolling up -> left
    const boost = 1 + Math.abs(v) * 2.5;
    baseX.set(baseX.get() + dir.current * baseSpeed * boost * (delta / 1000));
  });

  return (
    <div className="overflow-hidden">
      <motion.div className="flex w-max will-change-transform" style={{ x }}>
        <MarqueeSet items={items} />
        <MarqueeSet items={items} />
      </motion.div>
    </div>
  );
}

// build the two staggered rows: filled / outline alternate, second row is shifted
const makeItems = (shift) =>
  MARQUEE_PHRASES.map((_, i) => {
    const idx = (i + shift) % MARQUEE_PHRASES.length;
    return { text: MARQUEE_PHRASES[idx], filled: (i + shift) % 2 === 0 };
  });

/* ------------------------------------------------------------------ */
/*  Export: only the scroll motion strip                               */
/* ------------------------------------------------------------------ */
export default function Services() {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col gap-3 overflow-hidden bg-white py-8 md:gap-5 md:py-14"
    >
      <MarqueeRow items={makeItems(0)} baseSpeed={2.2} start={0} />
      <MarqueeRow items={makeItems(1)} baseSpeed={2.6} start={-18} />
    </div>
  );
}