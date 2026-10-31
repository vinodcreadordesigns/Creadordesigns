import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { wordParent, wordChild, viewport } from "./motion";

/* Word-by-word masked reveal heading */
export function RevealText({ text, className = "", as = "h2" }) {
  const words = Array.isArray(text) ? text : text.split(" ");
  const Tag = motion[as] || motion.h2;
  return (
    <Tag
      variants={wordParent}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      className={className}
    >
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom">
          <motion.span variants={wordChild} className="inline-block">
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/* Count-up number that triggers when scrolled into view */
export function Counter({ to, suffix = "", className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v));
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const unsub = rounded.on("change", (v) => setDisplay(v));
    return unsub;
  }, [rounded]);

  useEffect(() => {
    if (inView) {
      const controls = animate(count, to, { duration: 2, ease: [0.22, 1, 0.36, 1] });
      return controls.stop;
    }
  }, [inView, to, count]);

  return (
    <span ref={ref} className={className}>
      {display}
      {suffix}
    </span>
  );
}

/* Small labelled dot section marker */
export function SectionLabel({ children, dark = false }) {
  return (
    <div className="flex items-center gap-3 text-sm md:text-base">
      <span
        className={`h-2 w-2 rounded-full ${dark ? "bg-cream" : "bg-ink"}`}
      />
      <span className={dark ? "text-cream/70" : "text-muted"}>{children}</span>
    </div>
  );
}

/* Underlined arrow link/button with hover motion */
export function ArrowLink({ children, onClick, className = "", dark = false }) {
  return (
    <button
      onClick={onClick}
      className={`group inline-flex items-center gap-2 border-b pb-2 font-semibold tracking-tight ${
        dark ? "border-cream text-cream" : "border-ink text-ink"
      } ${className}`}
    >
      {children}
      <motion.span
        className="inline-block"
        initial={{ x: 0, y: 0 }}
        whileHover={{ x: 3, y: -3 }}
      >
        ↗
      </motion.span>
    </button>
  );
}
