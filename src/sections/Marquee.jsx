import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { MARQUEE_TOP, MARQUEE_BOTTOM } from "../data/content";

/*
  WHITE THEME - 3D plane + scroll-scrubbed rows (no autoplay, no velocity)

  Animation:
  - Images ek 3D tilted "plane" par hoti hain (perspective). Jaise jaise section
    screen ke center me aata hai, plane rotateX se seedha hoke flat ho jata hai,
    thoda scale-up hota hai aur fade-in hota hai.
  - Dono rows scroll position se directly control hoti hain (scroll = movement),
    ek left ko aur ek right ko. Scroll ruka to rows bhi ruk jati hain.
  - Heading: word-by-word mask reveal (simple, bina background ke).
  - CTA: lime circle hover par pill me phail jata hai.

  Spacing tight rakhi gayi hai (section, heading, rows aur CTA ke beech chhota gap).
*/

const EASE = [0.22, 1, 0.36, 1];

/* ---------- Heading ---------- */

const WORDS = "We work with Founders who are Serious About Building a Brand That Lasts".split(" ");

function Word({ w, i }) {
  return (
    <>
      <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
        <motion.span
          className="inline-block"
          initial={{ y: "115%" }}
          whileInView={{ y: "0%" }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.75, delay: 0.05 * i, ease: EASE }}
        >
          {w}
        </motion.span>
      </span>{" "}
    </>
  );
}

/* ---------- Scroll-scrubbed row ---------- */

function Row({ images, x }) {
  // Itni images chahiye ki scroll ke dauran kabhi gap na dikhe
  let list = [...images];
  if (images.length) {
    while (list.length < 18) list = [...list, ...images];
  }

  return (
    <motion.div style={{ x }} className="flex w-max">
      {list.map((src, i) => {
        const dup = i >= images.length;
        return (
          <div
            key={i}
            className="group relative mr-3 aspect-[4/5] h-40 shrink-0 overflow-hidden rounded-2xl bg-neutral-100 shadow-[0_14px_30px_-16px_rgba(0,0,0,0.35)] ring-1 ring-black/5 transition-transform duration-500 ease-out hover:-translate-y-2 hover:scale-[1.05] md:mr-5 md:h-56"
          >
            <img
              src={src}
              alt={dup ? "" : `Branding and design project ${i + 1}`}
              aria-hidden={dup ? "true" : undefined}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
            <span className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 ring-[3px] ring-inset ring-lime-400 transition-opacity duration-300 group-hover:opacity-100" />
          </div>
        );
      })}
    </motion.div>
  );
}

/* ---------- Section ---------- */

export default function Marquee() {
  const reduce = useReducedMotion();
  const planeRef = useRef(null);

  // 1) Plane seedha hone wala progress (section center ke paas aate hi complete)
  const { scrollYProgress: enter } = useScroll({
    target: planeRef,
    offset: ["start end", "center 70%"],
  });
  const rotateX = useTransform(enter, [0, 1], [reduce ? 0 : 40, 0]);
  const scale = useTransform(enter, [0, 1], [reduce ? 1 : 0.88, 1]);
  const opacity = useTransform(enter, [0, 0.35], [0, 1]);

  // 2) Rows ka horizontal movement, poore scroll se linked
  const { scrollYProgress: pass } = useScroll({
    target: planeRef,
    offset: ["start end", "end start"],
  });
  const xLeft = useTransform(pass, [0, 1], ["0%", reduce ? "0%" : "-28%"]);
  const xRight = useTransform(pass, [0, 1], [reduce ? "0%" : "-28%", "0%"]);

  return (
    <section
      aria-labelledby="partners-heading"
      className="relative overflow-hidden bg-white px-6 py-12 text-neutral-950 md:px-12 md:py-16"
    >
      <div className="relative mx-auto max-w-[1500px]">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE }}
          className="mx-auto flex w-fit items-center gap-2.5 rounded-full border border-neutral-200 bg-white px-4 py-1.5 text-sm font-medium shadow-sm"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-lime-500" />
          </span>
          Official Design Partner
        </motion.div>

        {/* Heading */}
        <h2
          id="partners-heading"
          className="mx-auto mt-2 max-w-5xl text-center font-display text-3xl font-semibold leading-[1.12] tracking-tight md:text-5xl"
        >
          {WORDS.map((w, i) => (
            <Word key={i} i={i} w={w} />
          ))}
        </h2>

      </div>

      {/* 3D plane */}
      <div
        ref={planeRef}
        className="relative -mx-6 -mt-3 md:-mx-12 md:-mt-5"
        style={{ perspective: 1400 }}
      >
        <motion.div
          style={{
            rotateX,
            scale,
            opacity,
            rotate: -3,
            transformOrigin: "50% 0%",
          }}
          className="-mx-[10%] flex flex-col gap-3 pb-2 pt-0 md:gap-5"
        >
          <Row images={MARQUEE_TOP} x={xLeft} />
          <Row images={MARQUEE_BOTTOM} x={xRight} />
        </motion.div>

        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent md:w-40" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent md:w-40" />
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: EASE }}
        className="relative mt-4 flex justify-center md:mt-6"
      >
        <motion.a
          href="/projects"
          whileTap={{ scale: 0.97 }}
          className="group relative inline-flex items-center gap-5 overflow-hidden rounded-full border border-neutral-200 bg-white py-1.5 pl-8 pr-1.5 shadow-[0_10px_30px_-14px_rgba(0,0,0,0.25)]"
        >
          <span
            aria-hidden="true"
            className="absolute right-1.5 top-1/2 h-11 w-11 -translate-y-1/2 rounded-full bg-lime-400 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[16]"
          />
          <span className="relative font-display text-sm font-semibold uppercase tracking-wider">
            View All Projects
          </span>
          <span className="relative flex h-11 w-11 items-center justify-center">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5 -rotate-45 transition-transform duration-500 group-hover:rotate-0"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </motion.a>
      </motion.div>
    </section>
  );
}