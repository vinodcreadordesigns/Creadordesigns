// Shared Framer Motion variants used across the site.

export const EASE = [0.22, 1, 0.36, 1];

export const fadeUp = {
  hidden: { y: 60, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.9, ease: EASE } },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 1, ease: EASE } },
};

export const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

export const staggerFast = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

// word-by-word reveal helper: splits a string into span children
export const wordParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

export const wordChild = {
  hidden: { y: "110%", opacity: 0 },
  show: { y: "0%", opacity: 1, transition: { duration: 0.8, ease: EASE } },
};

export const viewport = { once: true, margin: "-80px" };
