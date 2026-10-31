import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { FAQ } from "../data/content";
import { SectionLabel } from "../components/UI";
import { wordParent, wordChild, viewport } from "../components/motion";

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="bg-cream px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-2 md:gap-20">
        {/* Left heading */}
        <div>
          <SectionLabel>{FAQ.label}</SectionLabel>
          <motion.h2
            variants={wordParent}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="mt-6 font-display text-6xl font-bold leading-[0.95] tracking-tightest text-ink md:text-8xl"
          >
            {FAQ.heading.map((line, i) => (
              <span key={i} className="block overflow-hidden">
                <motion.span variants={wordChild} className="block">
                  {line}
                </motion.span>
              </span>
            ))}
          </motion.h2>
          <p className="mt-8 max-w-sm text-lg text-muted">{FAQ.sub}</p>
        </div>

        {/* Right accordion */}
        <div className="flex flex-col">
          {FAQ.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="border-b border-ink/10">
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="font-display text-xl text-ink md:text-2xl">
                    {item.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    className="shrink-0 text-2xl text-ink"
                  >
                    +
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-10 text-muted md:text-lg">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
