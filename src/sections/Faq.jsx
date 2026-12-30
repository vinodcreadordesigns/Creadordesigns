import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { FAQ } from "../data/content";
import { wordParent, wordChild, viewport } from "../components/motion";

const GREEN = "#15462a";

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="bg-cream px-6 py-12 md:px-12 md:py-16">
      <div className="mx-auto max-w-[1100px]">
        {/* Heading: upar, ek line me */}
        <div className="text-center">
          <span
            className="inline-block rounded-full border px-4 py-1 text-sm font-medium"
            style={{ borderColor: GREEN, color: GREEN }}
          >
            {FAQ.label}
          </span>

          <motion.h2
            variants={wordParent}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="mt-4 flex flex-wrap justify-center gap-x-[0.25em] font-display text-4xl font-bold leading-tight tracking-tight text-ink md:text-5xl lg:text-6xl"
          >
            {FAQ.heading.map((line, i) => (
              <span key={i} className="inline-block overflow-hidden pb-[0.1em]">
                <motion.span
                  variants={wordChild}
                  className="inline-block"
                  style={i === FAQ.heading.length - 1 ? { color: GREEN } : undefined}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </motion.h2>

          <p className="mx-auto mt-3 max-w-xl text-base text-muted md:text-lg">{FAQ.sub}</p>
        </div>

        {/* Questions: heading ke neeche */}
        <div className="mt-10 flex flex-col">
          {FAQ.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className={`border-b ${isOpen ? "border-[#15462a]" : "border-ink/10"}`}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-center justify-between gap-6 py-5 text-left"
                >
                  <span
                    className={`font-display text-lg transition-colors group-hover:text-[#15462a] md:text-xl ${
                      isOpen ? "text-[#15462a]" : "text-ink"
                    }`}
                  >
                    {item.q}
                  </span>
                  <motion.span
                    aria-hidden="true"
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xl ${
                      isOpen ? "bg-[#15462a] text-white" : "bg-[#15462a]/10 text-[#15462a]"
                    }`}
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
                      <p className="pb-5 pr-10 text-base text-muted">{item.a}</p>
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