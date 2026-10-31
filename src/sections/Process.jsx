import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  MessageCircle, Mail, Globe, ChevronDown, ArrowUpRight,
  ChevronsRight, Lightbulb, LayoutTemplate, Rocket, TrendingUp, X,
  Star, Sparkle, Plus,
} from "lucide-react";
import { viewport } from "../components/motion";
import { COMPANY } from "../data/content";

const EASE = [0.22, 1, 0.36, 1];

// ─── Theme ────────────────────────────────────────────────────────────────────
const LIME = "#84cc16";
const LIME_MID = "#65a30d";
const LIME_DARK = "#3f6212";
const BTN_LIME = "#a3e635"; // same lime as the navbar, used on every button

// ─── PROCESS data ─────────────────────────────────────────────────────────────
const PROCESS = {
  badge: "Our Work Process",
  headingStart: "A Smarter Way To",
  headingItalic: "Build Brands",
  sub: "Our structured process helps transform ideas into reliable, scalable, and high-performing digital products.",
  steps: [
    { n: "01", title: "Idea & Planning",   text: "Understand your goals and define the right strategy.",        Icon: Lightbulb },
    { n: "02", title: "Design & Develop",  text: "Build scalable products with modern tech and clean design.",  Icon: LayoutTemplate },
    { n: "03", title: "Testing & Launch",  text: "Ensure quality, security, and a smooth deployment.",          Icon: Rocket },
    { n: "04", title: "Growth & Support",  text: "Optimize performance and scale your product over time.",      Icon: TrendingUp },
  ],
};

// ─── Helpers ──────────────────────────────────────────────────────────────────
const digits = (v) => String(v || "").replace(/\D/g, "");

/**
 * Mounts its children only when the placeholder is close to the viewport
 * (so heavy sections don't render on first paint), then fades them in.
 * The placeholder keeps its height, so the page never jumps.
 */
function LazyMount({ children, minHeight = 600, rootMargin = "600px 0px" }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (show) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShow(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [show, rootMargin]);

  return (
    <div ref={ref} style={show ? undefined : { minHeight }}>
      {show ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, ease: EASE }}>
          {children}
        </motion.div>
      ) : (
        <div aria-hidden="true" className="animate-pulse space-y-4">
          <div className="h-3 w-28 rounded-full bg-neutral-200" />
          <div className="h-16 w-3/4 rounded-2xl bg-neutral-100 sm:h-24" />
          <div className="grid gap-4 lg:grid-cols-12">
            <div className="h-64 rounded-[22px] bg-neutral-100 lg:col-span-8" />
            <div className="h-64 rounded-[22px] bg-neutral-200 lg:col-span-4" />
          </div>
        </div>
      )}
    </div>
  );
}

// ─── LinkedIn icon ────────────────────────────────────────────────────────────
function LinkedinIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.03-1.85-3.03-1.85 0-2.14 1.45-2.14 2.94v5.66H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
    </svg>
  );
}

// ─── Stripe curtain (the glowing vertical lines on the sides) ─────────────────
function Stripes({ side }) {
  const reduce = useReducedMotion();
  const isLeft = side === "left";
  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-y-0 w-[46%] sm:w-[40%] lg:w-[34%] ${isLeft ? "left-0" : "right-0"}`}
      initial={{ opacity: 0 }}
      animate={reduce ? { opacity: 0.85 } : { opacity: [0.55, 0.9, 0.55] }}
      transition={reduce ? { duration: 0 } : { duration: 5, repeat: Infinity, ease: "easeInOut", delay: isLeft ? 0 : 1.2 }}
      style={{
        backgroundImage: `repeating-linear-gradient(90deg,
          rgba(0,0,0,0) 0px,
          ${LIME_DARK} 12px,
          ${LIME_MID} 22px,
          ${LIME} 26px,
          rgba(0,0,0,0) 44px)`,
        WebkitMaskImage: `linear-gradient(${isLeft ? "90deg" : "270deg"}, #000 0%, rgba(0,0,0,0.55) 45%, transparent 100%)`,
        maskImage: `linear-gradient(${isLeft ? "90deg" : "270deg"}, #000 0%, rgba(0,0,0,0.55) 45%, transparent 100%)`,
      }}
    />
  );
}

// ─── Work process card ────────────────────────────────────────────────────────
function WorkProcess() {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={viewport}
      transition={{ duration: 0.9, ease: EASE }}
      className="relative isolate overflow-hidden rounded-[24px] bg-black px-4 pb-12 pt-10 text-white sm:rounded-[28px] sm:px-8 sm:pb-14 sm:pt-12 md:rounded-[36px] md:px-12 md:pb-20 md:pt-16"
    >
      <Stripes side="left" />
      <Stripes side="right" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0) 40%, #000 98%)" }}
      />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center">
        <motion.span
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
          className="inline-flex items-center gap-2 rounded-full border border-lime-500/40 bg-black/70 py-1 pl-1 pr-4 text-xs font-medium backdrop-blur sm:text-sm"
          style={{ boxShadow: "0 0 24px rgba(132,204,22,0.25)", fontFamily: "'Inter', Arial, sans-serif" }}
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full text-black sm:h-8 sm:w-8" style={{ background: LIME }}>
            <ChevronsRight className="h-4 w-4" strokeWidth={3} />
          </span>
          {PROCESS.badge}
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.7, delay: 0.18, ease: EASE }}
          className="mt-5 text-[1.75rem] font-medium leading-[1.15] tracking-tight min-[400px]:text-[1.95rem] sm:text-4xl md:text-5xl lg:text-[3.3rem]"
          style={{ fontFamily: "'Inter','Helvetica Neue',Arial,sans-serif" }}
        >
          {PROCESS.headingStart}{" "}
          <span style={{ fontFamily: "'Playfair Display','Times New Roman',serif", fontStyle: "italic", fontWeight: 400 }}>
            {PROCESS.headingItalic}
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.7, delay: 0.26, ease: EASE }}
          className="mt-4 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base"
          style={{ fontFamily: "'Inter', Arial, sans-serif" }}
        >
          {PROCESS.sub}
        </motion.p>

        <ol className="mt-10 grid w-full list-none grid-cols-1 gap-10 sm:mt-12 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12 lg:mt-16 lg:grid-cols-4 lg:gap-x-6">
          {PROCESS.steps.map(({ n, title, text, Icon }, i) => (
            <motion.li
              key={n}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewport}
              transition={{ duration: 0.7, delay: 0.3 + i * 0.12, ease: EASE }}
              whileHover={reduce ? undefined : { y: -6 }}
              className="flex flex-col items-center"
            >
              <div className="relative flex w-full items-center justify-center">
                {/* line draws itself from the centre */}
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-1/2 h-px origin-center"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={viewport}
                  transition={{ duration: 1, delay: 0.5 + i * 0.12, ease: EASE }}
                  style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.35) 50%, transparent)" }}
                />
                <motion.span
                  className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[13px] font-medium text-black"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={viewport}
                  transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.4 + i * 0.12 }}
                  style={{ fontFamily: "'Inter', Arial, sans-serif" }}
                >
                  {n}
                </motion.span>
              </div>

              <h3
                className="mt-6 text-xl font-medium tracking-tight sm:text-2xl"
                style={{ fontFamily: "'Inter','Helvetica Neue',Arial,sans-serif" }}
              >
                {title}
              </h3>
              <p
                className="mt-3 max-w-[16rem] text-[15px] leading-relaxed text-white/90"
                style={{ fontFamily: "'Inter', Arial, sans-serif" }}
              >
                {text}
              </p>

              {/* icon bubble: gentle float + hover spin */}
              <motion.span
                className="mt-7 flex h-16 w-16 items-center justify-center rounded-full text-white md:h-20 md:w-20"
                animate={reduce ? undefined : { y: [0, -7, 0] }}
                transition={reduce ? undefined : { duration: 3.4 + i * 0.4, repeat: Infinity, ease: "easeInOut" }}
                whileHover={reduce ? undefined : { scale: 1.1, rotate: 8 }}
                style={{
                  background: `linear-gradient(135deg, ${LIME} 0%, ${LIME_MID} 55%, ${LIME_DARK} 100%)`,
                  boxShadow: "0 10px 30px -8px rgba(132,204,22,0.55)",
                }}
              >
                <Icon className="h-7 w-7 md:h-8 md:w-8" strokeWidth={1.5} />
              </motion.span>
            </motion.li>
          ))}
        </ol>
      </div>
    </motion.div>
  );
}

// ─── Popup stats ──────────────────────────────────────────────────────────────
const POPUP_STATS = [
  { value: "198+", label: "Projects\nDelivered" },
  { value: "93%",  label: "Results\nRetained"   },
  { value: "99+",  label: "Clients\nDelighted"  },
  { value: "10+",  label: "Partnerships\nForged" },
];

const FIELD =
  "w-full border-b border-neutral-900/20 bg-transparent pb-3 text-base text-neutral-900 placeholder-neutral-900/40 outline-none transition-colors focus:border-lime-700";

// ─── Start Project Popup (responsive: phone / tablet / laptop / desktop) ──────
function StartProjectPopup({ open, onClose, onContact, onSubmit }) {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const closeRef = useRef(null);
  const lastFocus = useRef(null);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.(form); // hook up your API / email service here
    setSent(true);
  };

  // lock page scroll, close on Escape, move focus in / restore it on close
  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 60);
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      lastFocus.current?.focus?.({ preventScroll: true });
    };
  }, [open, onClose]);

  const waHref = digits(COMPANY?.phone) ? `https://wa.me/${digits(COMPANY.phone)}` : "https://wa.me/";
  const mailHref = `mailto:${COMPANY?.email || "hello@example.com"}`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-5 lg:p-8"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EASE }}
        >
          <motion.button
            type="button" aria-label="Close" onClick={onClose} tabIndex={-1}
            className="absolute inset-0 h-full w-full cursor-default bg-black/70 sm:backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          />

          <motion.div
            role="dialog" aria-modal="true" aria-label="Start a project"
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="relative w-full max-w-5xl overflow-hidden rounded-t-[26px] shadow-2xl sm:rounded-3xl"
          >
            <button
              ref={closeRef} type="button" onClick={onClose} aria-label="Close popup"
              className="absolute right-3 top-3 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white text-neutral-900 shadow-lg ring-1 ring-black/10 transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-500 sm:right-4 sm:top-4"
            >
              <X className="h-4 w-4" />
            </button>

            {/* mobile: whole dialog scrolls · tablet/desktop: each column scrolls */}
            <div className="grid max-h-[94dvh] grid-cols-1 overflow-y-auto overscroll-contain md:max-h-[90dvh] md:grid-cols-[0.95fr_1.05fr] md:overflow-hidden">
              {/* Left */}
              <div
                className="relative flex flex-col justify-between gap-7 p-5 pt-7 text-cream sm:gap-8 sm:p-8 md:max-h-[90dvh] md:overflow-y-auto md:p-9 lg:p-12"
                style={{ background: "radial-gradient(120% 100% at 0% 0%, #000 0%, #000 35%, #163a06 68%, #4d7c0f 100%)" }}
              >
                <div>
                  <h2 className="pr-12 font-display text-[1.75rem] font-medium leading-[1.05] tracking-tight min-[400px]:text-3xl sm:text-4xl md:pr-0 lg:text-5xl xl:text-6xl">
                    You Dream It,<br /><span className="font-bold italic">We Build It</span>
                  </h2>
                  <p className="mt-4 text-sm text-cream/70 sm:mt-7 sm:text-base">Connect quickly with:</p>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    {[
                      { href: waHref, label: "WhatsApp", Icon: MessageCircle },
                      { href: mailHref, label: "Email", Icon: Mail },
                      { href: "/", label: "Website", Icon: Globe },
                    ].map(({ href, label, Icon }) => (
                      <a
                        key={label} href={href} aria-label={label}
                        target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-cream transition-colors hover:bg-lime-400 hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-lime-400"
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    ))}
                    <a
                      href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn"
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-cream transition-colors hover:bg-lime-400 hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-lime-400"
                    >
                      <LinkedinIcon className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                {/* stats are hidden on very short landscape phones so the form stays reachable */}
                <div className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4 sm:gap-x-4 md:grid-cols-2 md:gap-y-7 lg:gap-x-8 lg:gap-y-8 [@media(max-height:480px)]:hidden">
                  {POPUP_STATS.map((s) => (
                    <div key={s.value}>
                      <span className="font-display text-2xl font-black italic tracking-tight text-cream sm:text-3xl lg:text-4xl">{s.value}</span>
                      <p className="mt-1 whitespace-pre-line text-xs leading-snug text-cream/75 sm:text-sm lg:text-base">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right */}
              <div className="relative bg-white p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-8 md:max-h-[90dvh] md:overflow-y-auto md:p-9 lg:p-12">
                <AnimatePresence mode="wait" initial={false}>
                  {!sent ? (
                    <motion.div
                      key="form"
                      initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.3, ease: EASE }}
                    >
                      <h3 className="font-display text-[1.6rem] font-medium leading-[1.15] tracking-tight text-neutral-900 sm:text-3xl lg:text-4xl">
                        Got The Vision?<span className="font-bold"> We've Got</span><br /><span className="font-bold">The Expertise.</span>
                      </h3>

                      <form onSubmit={handleSubmit} className="mt-7 space-y-5 sm:mt-9 sm:space-y-6">
                        <div>
                          <label htmlFor="popup-name" className="sr-only">Your full name</label>
                          <input id="popup-name" name="name" type="text" required autoComplete="name"
                            value={form.name} onChange={handleChange} placeholder="Your full name" className={FIELD} />
                        </div>
                        <div>
                          <label htmlFor="popup-email" className="sr-only">Your email</label>
                          <input id="popup-email" name="email" type="email" required autoComplete="email" inputMode="email"
                            value={form.email} onChange={handleChange} placeholder="Your email" className={FIELD} />
                        </div>
                        <div className="flex items-end gap-3 border-b border-neutral-900/20 pb-3 transition-colors focus-within:border-lime-700">
                          <span className="flex shrink-0 items-center gap-1 text-base text-neutral-900/70" aria-hidden="true">
                            <span className="text-lg leading-none">🇮🇳</span>
                            <ChevronDown className="h-3.5 w-3.5" />
                          </span>
                          <label htmlFor="popup-phone" className="sr-only">Your phone number</label>
                          <input id="popup-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel"
                            value={form.phone} onChange={handleChange} placeholder="Your phone number"
                            className="w-full min-w-0 bg-transparent text-base text-neutral-900 placeholder-neutral-900/40 outline-none" />
                        </div>
                        <div>
                          <label htmlFor="popup-message" className="sr-only">Project details</label>
                          <textarea id="popup-message" name="message" rows={2} value={form.message}
                            onChange={handleChange} placeholder="Tell us a little about your vision…"
                            className={`${FIELD} resize-none`} />
                        </div>

                        <motion.button
                          type="submit" whileHover={{ scale: 1.015 }} whileTap={{ scale: 0.98 }}
                          className="mt-2 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-bold uppercase tracking-[0.12em] text-black shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
                          style={{ background: BTN_LIME }}
                        >
                          Submit <ArrowUpRight className="h-4 w-4" />
                        </motion.button>
                      </form>

                      {onContact && (
                        <button
                          type="button" onClick={() => { onClose(); onContact(); }}
                          className="mt-5 min-h-[44px] w-full text-center text-xs text-neutral-900/50 underline-offset-2 hover:text-lime-700 hover:underline sm:text-sm"
                        >
                          Or open the full contact page →
                        </button>
                      )}
                    </motion.div>
                  ) : (
                    <motion.div
                      key="sent"
                      initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, ease: EASE }}
                      className="flex min-h-[300px] flex-col items-center justify-center text-center sm:min-h-[420px]"
                    >
                      <motion.span
                        initial={{ scale: 0 }} animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
                        className="flex h-16 w-16 items-center justify-center rounded-full font-display text-3xl text-black"
                        style={{ background: BTN_LIME }}
                      >
                        ✓
                      </motion.span>
                      <h3 className="mt-5 font-display text-2xl font-bold text-neutral-900">Message sent</h3>
                      <p className="mt-2 max-w-xs text-sm text-neutral-900/60">Thanks — we'll be in touch shortly.</p>
                      <button
                        type="button" onClick={onClose}
                        className="mt-6 min-h-[44px] rounded-full px-7 py-2.5 text-sm font-semibold text-black transition-transform hover:scale-105"
                        style={{ background: BTN_LIME }}
                      >
                        Close
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── WHY CHOOSE US ────────────────────────────────────────────────────────────
const WCU_LIST = [
  "Tailored brand strategy",
  "High-quality design & code",
  "On-time delivery",
  "Transparent process",
  "Post-launch support",
];

const WCU_TOOLS = ["Fg", "Ai", "Ps", "Re", "Wp", "Gh"];

const WCU_AVATARS = [
  { initials: "AR", bg: "#38bdf8", fg: "#0a0a0a", style: { left: "31%", top: "0%" } },
  { initials: "SK", bg: "#e7d3b5", fg: "#0a0a0a", style: { left: "73%", top: "0%" } },
  { initials: "MJ", bg: "#9f1239", fg: "#ffffff", style: { left: "2%", top: "60%" } },
  { initials: "DV", bg: "#0a0a0a", fg: "#ffffff", style: { left: "99%", top: "63%" } },
];

const CARD = "relative overflow-hidden rounded-[22px] bg-[#f3f3f1] p-5 sm:p-6";

function WcuCard({ className = "", delay = 0, children, ...rest }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: 0.6, delay, ease: EASE }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

function SparkleItem({ children, light }) {
  return (
    <li className={`flex items-center gap-3 text-[15px] ${light ? "text-white/80" : "text-neutral-700"}`}>
      <Sparkle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} />
      {children}
    </li>
  );
}

function WhyChooseUs() {
  const year = new Date().getFullYear();

  // load the font once, without the render-blocking @import
  useEffect(() => {
    if (document.getElementById("wcu-font")) return;
    const l = document.createElement("link");
    l.id = "wcu-font";
    l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap";
    document.head.appendChild(l);
  }, []);

  return (
    <div className="wcu">
      <style>{`
        .wcu { font-family: 'Space Grotesk', 'Inter', Arial, sans-serif; }
        .wcu-btn:focus-visible { outline: 2px solid #0a0a0a; outline-offset: 3px; }
      `}</style>

      <span className="text-[11px] uppercase tracking-[0.04em] text-neutral-500">Why choose us</span>

      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewport}
        transition={{ duration: 0.8, ease: EASE }}
        className="mt-5 text-[clamp(2.25rem,7.4vw,6.5rem)] font-bold leading-[0.98] tracking-[-0.04em] sm:mt-6"
      >
        <span className="block text-neutral-950 sm:ml-[10%] md:ml-[14%] lg:ml-[17%]">Your brand</span>
        <span className="block sm:ml-[20%] md:ml-[28%] lg:ml-[30%]">
          <span className="text-neutral-800">Deserves </span>
          <span className="text-neutral-500">better</span>
        </span>
      </motion.h2>

      <div className="mt-10 grid gap-4 sm:mt-14 lg:grid-cols-12">
        {/* ── Left block: two rows ── */}
        <div className="flex flex-col gap-4 lg:col-span-8">
          {/* Row 1 */}
          <div className="grid gap-4 sm:grid-cols-2">
            {/* Cost-effective plans */}
            <WcuCard className={`${CARD} flex min-h-[290px] flex-col`}>
              <h3 className="text-xl font-medium tracking-tight text-neutral-950">Cost-Effective Plans</h3>
              <p className="mt-1.5 max-w-[16rem] text-sm text-neutral-600">
                Get premium design and development without premium pricing.
              </p>

              <svg aria-hidden="true" viewBox="0 0 400 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[42%] w-full">
                <defs>
                  <linearGradient id="wcuWave" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8a8a88" />
                    <stop offset="100%" stopColor="#2a2a2a" />
                  </linearGradient>
                </defs>
                <path d="M0 70 C60 20 120 20 180 60 S300 110 400 30 V120 H0 Z" fill="url(#wcuWave)" opacity="0.9" />
                <path d="M0 95 C80 60 140 70 210 95 S330 120 400 70 V120 H0 Z" fill="#1a1a1a" opacity="0.85" />
              </svg>

              <div className="relative mt-auto flex justify-center pt-6">
                <div className="relative flex aspect-[233/147] w-[68%] min-w-[190px] max-w-[260px] flex-col justify-between rounded-2xl bg-[#0b0b0b] p-3.5 text-white shadow-[0_18px_40px_-12px_rgba(0,0,0,0.6)] ring-1 ring-white/10">
                  <span aria-hidden="true" className="h-6 w-8 rounded-[5px]" style={{ background: "linear-gradient(135deg,#f5d77a,#b8892b)" }} />
                  <span aria-hidden="true" className="absolute right-[26%] top-3 text-[44px] font-semibold leading-none text-neutral-500/80">₹</span>
                  <div className="flex items-center justify-between text-[10px] text-white/70">
                    <span className="flex items-center gap-1.5">
                      <Sparkle className="h-2.5 w-2.5" strokeWidth={1.6} /> Pause &amp; cancel anytime
                    </span>
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                      <path d="M8 6c2.5 3.5 2.5 8.5 0 12" />
                      <path d="M12 4c3.5 5 3.5 11 0 16" />
                      <path d="M16 2c4.5 6.5 4.5 13.5 0 20" />
                    </svg>
                  </div>
                </div>
              </div>
            </WcuCard>

            {/* Rating */}
            <WcuCard delay={0.08} className={`${CARD} flex min-h-[290px] flex-col`}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex gap-0.5 text-orange-500" aria-label="5 star rating">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} className="h-3 w-3" fill="currentColor" strokeWidth={0} />
                    ))}
                  </div>
                  <p className="mt-1.5 text-[11px] text-neutral-500">100+ Happy Clients Worldwide</p>
                </div>
                <p className="text-xl font-semibold text-neutral-950">
                  4.9+<span className="text-base font-normal text-neutral-400">/5.0</span>
                </p>
              </div>

              <div className="relative mx-auto mt-auto w-[88%] max-w-[300px] pt-10">
                <div className="relative aspect-[2/1] w-full">
                  <div aria-hidden="true" className="absolute inset-0 rounded-t-full border border-b-0 border-black/10" />
                  {WCU_AVATARS.map((a) => (
                    <span
                      key={a.initials}
                      className="absolute flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-[11px] font-semibold ring-2 ring-[#f3f3f1]"
                      style={{ ...a.style, background: a.bg, color: a.fg }}
                    >
                      {a.initials}
                    </span>
                  ))}
                  <span className="absolute inset-x-0 bottom-0 text-center text-[clamp(2.25rem,4.2vw,3.5rem)] font-bold leading-none tracking-[-0.04em] text-neutral-950">
                    Creador
                  </span>
                </div>
              </div>
            </WcuCard>
          </div>

          {/* Row 2 */}
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {/* 24/7 */}
            <WcuCard delay={0.04} className={`${CARD} flex min-h-[200px] flex-col`}>
              <span
                aria-hidden="true"
                className="absolute -right-5 -top-5 h-28 w-28"
                style={{
                  background: "linear-gradient(135deg,#ffffff 0%,#b9bdbc 40%,#6b706f 70%,#e8eae9 100%)",
                  clipPath: "polygon(30% 0%, 100% 10%, 90% 70%, 55% 100%, 10% 75%, 0% 30%)",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
                }}
              />
              <h3 className="relative text-xl font-medium tracking-tight text-neutral-950">24/7</h3>
              <p className="relative mt-1 text-sm text-neutral-600">Always on Support</p>

              <div className="relative mt-auto space-y-2 pt-6">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-neutral-900 text-[10px] font-semibold" style={{ color: BTN_LIME }}>C</span>
                  <span className="rounded-full bg-neutral-900 px-3 py-1.5 text-[10px] text-white">Hey There!</span>
                </div>
                <div className="flex items-center justify-end gap-2">
                  <span className="rounded-full bg-neutral-900 px-3 py-1.5 text-[10px] text-white">How can i help you?</span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full text-black" style={{ background: BTN_LIME }}>
                    <Plus className="h-3 w-3" strokeWidth={2.5} />
                  </span>
                </div>
              </div>
            </WcuCard>

            {/* Reliable & future-ready */}
            <WcuCard
              delay={0.1}
              className="relative flex min-h-[200px] items-center justify-center overflow-hidden rounded-[22px] p-5 text-center sm:p-6"
              style={{
                background:
                  "radial-gradient(90% 90% at 15% 110%, rgba(163,230,53,0.35), rgba(163,230,53,0) 60%), linear-gradient(135deg,#1b1e1d 0%,#3b403e 100%)",
              }}
            >
              <span aria-hidden="true" className="absolute -left-10 top-6 h-40 w-40 rounded-full border border-white/10" />
              <span aria-hidden="true" className="absolute -right-8 bottom-2 h-36 w-36 rounded-full border border-white/10" />
              <span aria-hidden="true" className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
              <h3 className="relative text-xl font-semibold leading-tight tracking-tight text-white">
                Reliable &amp;<br />Future-ready
              </h3>
            </WcuCard>

            {/* Built with the best */}
            <WcuCard delay={0.16} className={`${CARD} flex min-h-[200px] flex-col sm:col-span-2 md:col-span-1`}>
              <h3 className="text-xl font-medium tracking-tight text-neutral-950">Built With The Best</h3>
              <p className="mt-1 max-w-[14rem] text-sm text-neutral-600">
                Access the latest tools, fully integrated and ready to go.
              </p>
              <ul className="mt-auto flex list-none flex-wrap justify-center gap-2.5 pt-5">
                {WCU_TOOLS.map((t, i) => (
                  <li
                    key={t}
                    className={`flex h-10 w-10 items-center justify-center rounded-full text-[12px] font-bold ${
                      i % 2 === 0 ? "bg-neutral-950 text-white" : "bg-neutral-300/70 text-neutral-900"
                    }`}
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </WcuCard>
          </div>
        </div>

        {/* ── Dark tall card ── */}
        <WcuCard
          delay={0.12}
          className="relative flex min-h-[460px] flex-col overflow-hidden rounded-[22px] bg-black p-6 text-white sm:p-7 lg:col-span-4"
        >
          <svg aria-hidden="true" viewBox="0 0 400 300" className="pointer-events-none absolute bottom-0 left-0 h-auto w-full">
            <defs>
              <radialGradient id="wcuGlow" cx="70%" cy="70%" r="60%">
                <stop offset="0%" stopColor="#a3e635" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#a3e635" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="400" height="300" fill="url(#wcuGlow)" />
            {[50, 90, 130, 170].map((r) => (
              <circle key={r} cx="285" cy="215" r={r} fill="none" stroke="rgba(255,255,255,0.13)" />
            ))}
            <circle cx="285" cy="215" r="20" fill="#a3e635" />
            <circle cx="170" cy="120" r="5" fill="#fff" opacity="0.8" />
            <circle cx="378" cy="150" r="4" fill="#a3e635" />
          </svg>

          <div className="relative z-10">
            <h3 className="text-[1.65rem] font-medium leading-[1.1] tracking-tight sm:text-3xl">
              Strategic solutions<br />for lasting impact
            </h3>
            <ul className="mt-6 list-none space-y-3.5">
              {WCU_LIST.map((item) => (
                <SparkleItem key={item} light>{item}</SparkleItem>
              ))}
            </ul>

            <Link
              to="/projects"
              className="wcu-btn group mt-8 inline-flex items-center gap-3 rounded-full py-1.5 pl-5 pr-1.5 text-[12px] font-medium uppercase tracking-wide text-black transition-transform hover:scale-[1.03]"
              style={{ background: BTN_LIME }}
            >
              View all projects
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black" style={{ color: BTN_LIME }}>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
              </span>
            </Link>
          </div>

          <p className="relative z-10 mt-auto pt-24 text-sm font-medium">© {year} Creador Designs</p>
        </WcuCard>
      </div>
    </div>
  );
}

// ─── Main export ──────────────────────────────────────────────────────────────
export default function Process({ onContact }) {
  const [popupOpen, setPopupOpen] = useState(false);
  const [popupShown, setPopupShown] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const closePopup = () => setPopupOpen(false);

  return (
    <>
      {/* Work process: white background */}
      <section className="relative bg-white px-3 py-10 sm:px-6 md:px-10 md:py-16">
        {/* invisible trigger: opens the popup shortly after the section is reached (once) */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-1/2 h-px w-px"
          onViewportEnter={() => {
            if (popupShown) return;
            setPopupShown(true);
            timer.current = setTimeout(() => setPopupOpen(true), 700);
          }}
          viewport={{ once: true, amount: 0.5 }}
        />
        <div className="mx-auto max-w-[1600px]">
          <WorkProcess />
        </div>
      </section>

      {/* popup code is only mounted after its first trigger */}
      {popupShown && <StartProjectPopup open={popupOpen} onClose={closePopup} onContact={onContact} />}

      {/* Why choose us: mounts just before it scrolls into view */}
      <section className="relative bg-white px-4 py-14 sm:px-6 md:px-10 md:py-24">
        <div className="mx-auto max-w-[1280px]">
          <LazyMount minHeight={720}>
            <WhyChooseUs />
          </LazyMount>
        </div>
      </section>
    </>
  );
}