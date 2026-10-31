import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { COMPANY } from "../data/content";
import { viewport } from "../components/motion";

const EASE = [0.22, 1, 0.36, 1];

const NAV = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Pricing", to: "/pricing" },
  { label: "Contact", to: "/contact" },
];

const YEAR = new Date().getFullYear();

/* ───────── SOCIALS ─────────
   COMPANY.socials se Instagram / LinkedIn / Dribbble jaise links aate hain.
   Twitter (X) hata diya gaya hai. Behance, Pinterest aur WhatsApp yahan add hain.
   Agar COMPANY.socials me inke links already hain to wahi use honge, warna neeche wale
   TODO links badal do. */
const digits = (s = "") => String(s).replace(/\D/g, "");
const findHref = (key) =>
  (COMPANY.socials || []).find((s) => s.label?.toLowerCase().includes(key))?.href;

const SOCIALS = [
  ...(COMPANY.socials || []).filter((s) => {
    const l = (s.label || "").toLowerCase();
    return !(l.includes("twitter") || l === "x" || l.includes("behance") || l.includes("pinterest") || l.includes("whatsapp"));
  }),
  { label: "Behance", href: findHref("behance") || "https://www.behance.net/" }, // TODO: apna Behance profile link
  { label: "Pinterest", href: findHref("pinterest") || "https://www.pinterest.com/" }, // TODO: apna Pinterest profile link
  {
    label: "WhatsApp",
    // phone me country code hona chahiye, e.g. +91 98765 43210
    href: findHref("whatsapp") || (digits(COMPANY.phone) ? `https://wa.me/${digits(COMPANY.phone)}` : "https://wa.me/"),
  },
];

// lucide-react removed brand/social icons in v1, so these are simple
// inline SVGs matching the lucide stroke style.
const svgProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: "false",
};

function InstagramIcon(props) {
  return (
    <svg {...svgProps} {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function LinkedinIcon(props) {
  return (
    <svg {...svgProps} {...props}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function BehanceIcon(props) {
  return (
    <svg {...svgProps} {...props}>
      <path d="M2 7h6.5a2.75 2.75 0 0 1 0 5.5H2z" />
      <path d="M2 12.5h7a3 3 0 0 1 0 6H2z" />
      <path d="M15 8h6" />
      <path d="M14.3 15.2a3.7 3.7 0 1 0 7.4-.6c0-2-1.6-3.6-3.6-3.6-2.3 0-3.9 1.9-3.8 4.2.1 2 1.7 3.5 3.8 3.5 1.3 0 2.4-.6 3.1-1.6" />
    </svg>
  );
}

function DribbbleIcon(props) {
  return (
    <svg {...svgProps} {...props}>
      <circle cx="12" cy="12" r="10" />
      <path d="M8.56 2.75c3.6 4.55 5.72 9.5 6.5 16.6" />
      <path d="M19.13 6.5c-2.9 2-5.9 3.13-11.13 3.02C4.5 9.45 2.7 9.2 1 8.9" />
      <path d="M22.66 13.4c-4.2-.85-8.9-.6-13.06.7-2.15.68-4 1.6-5.5 2.7" />
    </svg>
  );
}

function PinterestIcon(props) {
  return (
    <svg {...svgProps} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 20l4-9" />
      <path d="M10.7 14c.437 1.263 1.43 2 2.55 2 2.071 0 3.75-1.554 3.75-4a5 5 0 1 0-9.7 1.7" />
    </svg>
  );
}

function WhatsappIcon(props) {
  return (
    <svg {...svgProps} {...props}>
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

function socialIconFor(label = "") {
  const l = label.toLowerCase();
  if (l.includes("insta")) return InstagramIcon;
  if (l.includes("behance")) return BehanceIcon;
  if (l.includes("dribbble")) return DribbbleIcon;
  if (l.includes("pinterest")) return PinterestIcon;
  if (l.includes("whatsapp")) return WhatsappIcon;
  return LinkedinIcon;
}

function CornerBrackets() {
  return (
    <>
      <div className="pointer-events-none absolute left-4 top-4 h-8 w-8 border-l border-t border-cream/20 sm:left-6 sm:top-6 sm:h-10 sm:w-10 md:left-10 md:top-8" />
      <div className="pointer-events-none absolute right-4 top-4 h-8 w-8 border-r border-t border-cream/20 sm:right-6 sm:top-6 sm:h-10 sm:w-10 md:right-10 md:top-8" />
      <div className="pointer-events-none absolute bottom-4 left-4 h-8 w-8 border-b border-l border-cream/20 sm:bottom-6 sm:left-6 sm:h-10 sm:w-10 md:bottom-8 md:left-10" />
      <div className="pointer-events-none absolute bottom-4 right-4 h-8 w-8 border-b border-r border-cream/20 sm:bottom-6 sm:right-6 sm:h-10 sm:w-10 md:bottom-8 md:right-10" />
    </>
  );
}

const scrollToTop = () => {
  if (typeof window !== "undefined") {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
};

/* "Creador" aur "Designs" dono ka same style (Bodoni Moda italic) */
const WORDMARK_STYLE = {
  fontFamily: "'Bodoni Moda', 'Playfair Display', 'Times New Roman', serif",
  fontStyle: "italic",
  fontWeight: 100,
};

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime-400";

/* Wordmark: har letter neeche se upar slide hota hai */
function Wordmark({ reduce }) {
  const words = ["Creador", "Designs"];
  let n = 0;
  const letter = {
    hidden: { y: "110%" },
    show: (i) => ({ y: 0, transition: { duration: 0.9, ease: EASE, delay: i * 0.05 } }),
  };
  return (
    <motion.div
      role="img"
      aria-label="Creador Designs"
      initial={reduce ? "show" : "hidden"}
      whileInView="show"
      viewport={viewport}
      className="flex flex-wrap items-center justify-center gap-x-[0.28em] text-[13vw] leading-[1] tracking-tight text-cream sm:text-[11vw] md:text-[9vw]"
      style={WORDMARK_STYLE}
    >
      {words.map((w) => (
        <span key={w} aria-hidden="true" className="inline-block overflow-hidden px-[0.05em] py-[0.1em]">
          {w.split("").map((ch) => {
            const i = n++;
            return (
              <motion.span key={i} custom={i} variants={letter} className="inline-block will-change-transform">
                {ch}
              </motion.span>
            );
          })}
        </span>
      ))}
    </motion.div>
  );
}

export default function Footer() {
  const reduce = useReducedMotion();

  /* stagger variants (reduced motion me animation band) */
  const group = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.09, delayChildren: reduce ? 0 : 0.1 } },
  };
  const rise = reduce
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 22 },
        show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
      };
  const pop = reduce
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0, scale: 0.6, y: 14 },
        show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 380, damping: 22 } },
      };

  const linkCls = `w-fit text-cream/70 transition-colors hover:text-cream ${focusRing}`;

  return (
    <footer className="overflow-hidden bg-black text-cream">
      {/* ================= MAIN FOOTER (black background) ================= */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewport}
        transition={{ duration: 0.8, ease: EASE }}
        className="relative bg-black px-5 pb-12 pt-16 sm:px-6 sm:pb-14 sm:pt-20 md:px-12 md:pb-16 md:pt-24"
      >
        <CornerBrackets />

        <div className="mx-auto max-w-[1600px]">
          <motion.div
            variants={group}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="grid gap-12 md:grid-cols-2 md:gap-12"
          >
            {/* Left: subscribe */}
            <div>
              <motion.span
                variants={rise}
                className="inline-block rounded-full border border-cream/25 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-cream/80 sm:text-xs"
              >
                Newsletter
              </motion.span>
              <motion.h3
                variants={rise}
                className="mt-5 font-display text-[2rem] font-bold leading-[1.05] tracking-tight text-cream sm:mt-6 sm:text-4xl md:text-5xl"
              >
                Studio Insights &amp;
                <br />
                Updates
              </motion.h3>

              <motion.form
                variants={rise}
                onSubmit={(e) => e.preventDefault()}
                aria-label="Subscribe to our newsletter"
                className="mt-8 flex w-full max-w-md items-center gap-2 rounded-full border border-cream/20 bg-cream/[0.06] p-1.5 pl-4 backdrop-blur-sm transition focus-within:border-lime-400/60 sm:mt-10 sm:gap-3 sm:pl-5"
              >
                <label htmlFor="footer-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  placeholder="Enter Your Email"
                  className="min-w-0 flex-1 bg-transparent text-base text-cream placeholder:text-cream/40 focus:outline-none sm:text-sm"
                />
                <motion.button
                  type="submit"
                  whileHover={reduce ? undefined : { scale: 1.04 }}
                  whileTap={reduce ? undefined : { scale: 0.96 }}
                  className={`flex shrink-0 items-center gap-2 rounded-full bg-lime-400 px-4 py-2.5 text-sm font-semibold text-black transition hover:opacity-90 sm:px-5 ${focusRing}`}
                >
                  Subscribe <span aria-hidden>↗</span>
                </motion.button>
              </motion.form>
            </div>

            {/* Right: Menu + Contact */}
            <div className="grid grid-cols-2 gap-8 md:justify-items-end">
              <nav aria-label="Footer menu" className="flex flex-col gap-3">
                <motion.span
                  variants={rise}
                  className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-cream/40"
                >
                  Menu
                </motion.span>
                {NAV.map((n) => (
                  <motion.div key={n.to} variants={rise}>
                    <Link to={n.to} className={`group inline-flex items-center gap-2 ${linkCls}`}>
                      <span className="h-px w-0 bg-lime-400 transition-all duration-300 group-hover:w-3" aria-hidden="true" />
                      {n.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="flex min-w-0 flex-col gap-3 md:items-end md:text-right">
                <motion.span
                  variants={rise}
                  className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-cream/40"
                >
                  Contact
                </motion.span>
                <motion.a
                  variants={rise}
                  href={`mailto:${COMPANY.email}`}
                  className={`break-all text-cream/70 transition-colors hover:text-cream ${focusRing}`}
                >
                  {COMPANY.email}
                </motion.a>
                <motion.a
                  variants={rise}
                  href={`tel:${String(COMPANY.phone || "").replace(/[^\d+]/g, "")}`}
                  className={`text-cream/70 transition-colors hover:text-cream ${focusRing}`}
                >
                  {COMPANY.phone}
                </motion.a>
                <motion.span variants={rise} className="text-cream/70">
                  {COMPANY.location}
                </motion.span>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* =====================================================
          BOTTOM BAR + WORDMARK
          Slim legal/social row, then a huge wordmark, both on one
          panel with a lime glow fading into black.
      ===================================================== */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewport}
        transition={{ duration: 1, ease: EASE }}
        className="relative w-full overflow-hidden bg-black"
        style={{
          backgroundImage:
            "radial-gradient(65% 90% at 50% 100%, rgba(190,242,100,0.55) 0%, rgba(163,230,53,0.35) 35%, rgba(0,0,0,0) 75%), linear-gradient(180deg, #000000 0%, #050a02 8%, #10230a 22%, #234a0e 42%, #386f12 62%, #4c9418 82%, #3a7411 100%)",
        }}
      >
        {/* soft pulsing glow */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4"
          style={{ background: "radial-gradient(50% 80% at 50% 100%, rgba(217,249,157,0.35), rgba(0,0,0,0) 70%)" }}
          animate={reduce ? undefined : { opacity: [0.45, 0.95, 0.45] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* legal + social row */}
        <motion.div
          variants={group}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="relative mx-auto flex w-full max-w-[1600px] flex-col items-center gap-5 border-t border-cream/10 px-5 py-6 text-center sm:px-6 md:flex-row md:justify-between md:gap-4 md:px-12 md:text-left"
        >
          <motion.div
            variants={rise}
            className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-cream/60 md:justify-start"
          >
            <span>
              © {YEAR} {COMPANY.name || "Studio"}. All Rights Reserved
            </span>
            <span className="hidden text-cream/25 sm:inline">/</span>
            <a href="#" className={`transition-colors hover:text-cream ${focusRing}`}>
              Privacy Policy
            </a>
            <span className="text-cream/25">/</span>
            <a href="#" className={`transition-colors hover:text-cream ${focusRing}`}>
              Terms of Use
            </a>
          </motion.div>

          <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-5">
            <ul className="flex flex-wrap items-center justify-center gap-2.5" aria-label="Social media">
              {SOCIALS.map((s) => {
                const Icon = socialIconFor(s.label);
                return (
                  <motion.li key={s.label} variants={pop}>
                    <motion.a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${COMPANY.name || "Our"} on ${s.label}`}
                      title={s.label}
                      whileHover={reduce ? undefined : { y: -4, scale: 1.12 }}
                      whileTap={reduce ? undefined : { scale: 0.94 }}
                      className={`flex h-10 w-10 items-center justify-center rounded-md border border-cream/20 bg-black/20 text-cream/75 transition-colors hover:border-lime-400 hover:bg-lime-400/10 hover:text-lime-400 sm:h-9 sm:w-9 ${focusRing}`}
                    >
                      <Icon width={16} height={16} />
                    </motion.a>
                  </motion.li>
                );
              })}
            </ul>

            <motion.button
              variants={rise}
              type="button"
              onClick={scrollToTop}
              whileHover={reduce ? undefined : { y: -2 }}
              className={`group inline-flex items-center gap-2 text-sm text-cream/60 transition-colors hover:text-cream ${focusRing}`}
            >
              Back to the top
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-300 group-hover:-translate-y-1"
              >
                ↑
              </span>
            </motion.button>
          </div>
        </motion.div>

        {/* wordmark: "Creador" + "Designs" same style */}
        <div className="relative flex w-full items-center justify-center overflow-hidden px-3 pb-8 pt-6 text-cream sm:py-10">
          <Wordmark reduce={reduce} />
        </div>
      </motion.div>
    </footer>
  );
}