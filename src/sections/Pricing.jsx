import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { PRICING } from "../data/content";
import { ArrowLink } from "../components/UI";
import { viewport } from "../components/motion";
import { BUNDLES, getPlan } from "../data/pricingData";
import { bundleSaving, formatINR } from "../utils/calculateQuote";

/* ------------------------------------------------------------------ */
/*  Theme + editable content                                           */
/* ------------------------------------------------------------------ */
const GREEN = "#15462a";       // brand color
const GREEN_LIGHT = "#2f7d52"; // black background par glow ke liye
const GREEN_TINT = "#8fd0a8";  // black background par readable text
const BLACK = "#0b0b0b";

const TRUST = [
  { title: "No hidden fees", text: "What you see is what you pay." },
  { title: "Fast delivery", text: "Clear timelines, on-time handover." },
  { title: "Dedicated support", text: "A real team, always one message away." },
];

/* Homepage cards = the 3 bundles from the price list (src/data/pricingData.js) */
const HOME_PLANS = BUNDLES.map((b) => {
  const s = bundleSaving(b);
  return {
    name: b.name,
    desc: b.tagline,
    price: formatINR(b.price),
    period: "+ GST",
    featured: !!b.featured,
    bundleId: b.id,
    features: [
      ...b.planIds.map((id) => `${getPlan(id).serviceName}: ${getPlan(id).name}`),
      `Save ${s.percent}% vs buying separately`,
      b.bonus,
    ],
  };
});

/* ------------------------------------------------------------------ */
/*  Icons                                                              */
/* ------------------------------------------------------------------ */
const sv = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" };

const PLAN_ICONS = [
  // spark
  <svg key="a" {...sv} width="22" height="22"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18" /></svg>,
  // rocket
  <svg key="b" {...sv} width="22" height="22"><path d="M14 4c3.5 0 6 2.5 6 6-3 4-6 6-9 7l-4-4c1-3 3-6 7-9z" /><circle cx="14.5" cy="9.5" r="1.5" /><path d="M7 13l-3 1 1 3M11 17l-1 3 3-1" /></svg>,
  // crown
  <svg key="c" {...sv} width="22" height="22"><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5L3 8z" /></svg>,
];

const CheckIcon = ({ featured }) => (
  <span
    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
      featured ? "bg-[#2f7d52] text-white" : "bg-[#e3f0e8] text-[#15462a]"
    }`}
  >
    <svg viewBox="0 0 20 20" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 10.5l3.5 3.5L15 7" />
    </svg>
  </span>
);

const ArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const TrustIcon = ({ i }) => (
  <svg {...sv} width="20" height="20" aria-hidden="true">
    {i === 0 && <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3zM9 12l2 2 4-4" />}
    {i === 1 && <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />}
    {i === 2 && <path d="M4 13v-1a8 8 0 0116 0v1M4 13a2 2 0 002 2h1v-4H6a2 2 0 00-2 2zM20 13a2 2 0 01-2 2h-1v-4h1a2 2 0 012 2zM18 17c0 2-2 3-5 3" />}
  </svg>
);

/* split "₹36,999" -> ["₹", "36,999"] so the currency can be styled smaller */
const splitPrice = (price = "") => {
  const m = String(price).match(/^(\D+)(.*)$/);
  return m ? [m[1], m[2]] : ["", String(price)];
};

/* ------------------------------------------------------------------ */
/*  Plan card                                                          */
/* ------------------------------------------------------------------ */
function PlanCard({ plan, i, onChoose }) {
  const featured = !!plan.featured;
  const [cur, amount] = splitPrice(plan.price);

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <div className={featured ? "lg:-my-2" : ""}>
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewport}
        transition={{ delay: i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ y: -8 }}
        onMouseMove={onMove}
        className={`group relative flex h-full flex-col overflow-hidden rounded-3xl p-5 md:p-6 ${
          featured
            ? "border border-[#2f7d52]/50 text-white shadow-[0_30px_70px_-25px_rgba(21,70,42,0.7)]"
            : "border border-black/10 bg-white text-ink shadow-[0_18px_45px_-28px_rgba(0,0,0,0.25)] transition-[border-color,box-shadow] duration-500 hover:border-[#15462a]/60 hover:shadow-[0_28px_60px_-28px_rgba(21,70,42,0.45)]"
        }`}
        style={featured ? { background: BLACK } : undefined}
      >
        {/* cursor spotlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: featured
              ? "radial-gradient(320px circle at var(--mx,50%) var(--my,50%), rgba(47,125,82,0.3), transparent 65%)"
              : "radial-gradient(320px circle at var(--mx,50%) var(--my,50%), rgba(47,125,82,0.14), transparent 65%)",
          }}
        />

        {/* featured extras: glow + dot grid */}
        {featured && (
          <>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full opacity-60 blur-3xl"
              style={{ background: GREEN_LIGHT }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.12]"
              style={{
                backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1.4px)",
                backgroundSize: "22px 22px",
                WebkitMaskImage: "linear-gradient(to bottom, #000, transparent 55%)",
                maskImage: "linear-gradient(to bottom, #000, transparent 55%)",
              }}
            />
          </>
        )}

        {/* top row: icon + badge */}
        <div className="relative flex items-center justify-between">
          <span
            className={`flex h-10 w-10 items-center justify-center rounded-xl ${
              featured ? "bg-white/10 text-[#8fd0a8]" : "bg-[#e3f0e8] text-[#15462a]"
            }`}
          >
            {PLAN_ICONS[i % PLAN_ICONS.length]}
          </span>

          {featured && (
            <span
              className="flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold text-white"
              style={{ background: `linear-gradient(90deg, ${GREEN_LIGHT}, ${GREEN})` }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 1.8l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.9l-6.4 3.5L7 14.3 1.7 9.3l7.2-.9L12 1.8z" />
              </svg>
              Most Popular
            </span>
          )}
        </div>

        <h3 className="relative mt-4 text-lg font-bold tracking-tight" style={{ fontFamily: "'Inter','Helvetica Neue',Arial,sans-serif" }}>
          {plan.name}
        </h3>
        <p className={`relative mt-1 text-[13px] leading-snug ${featured ? "text-white/60" : "text-neutral-500"}`}>
          {plan.desc}
        </p>

        {/* price */}
        <div className="relative mt-4 flex items-end gap-1.5">
          {cur && (
            <span className={`pb-1 text-lg font-semibold ${featured ? "text-[#8fd0a8]" : "text-[#15462a]"}`}>{cur}</span>
          )}
          <span
            className="text-4xl font-extrabold leading-none tracking-tight"
            style={{ fontFamily: "'Inter','Helvetica Neue',Arial,sans-serif" }}
          >
            {amount}
          </span>
          <span className={`pb-0.5 text-xs ${featured ? "text-white/50" : "text-neutral-400"}`}>{plan.period}</span>
        </div>

        {/* divider */}
        <div className={`relative mt-4 h-px w-full ${featured ? "bg-white/15" : "bg-black/10"}`} />

        <p className={`relative mt-4 text-[11px] font-semibold uppercase tracking-[0.16em] ${featured ? "text-white/50" : "text-neutral-400"}`}>
          What’s included
        </p>

        <ul className="relative mt-3 flex flex-1 flex-col gap-2">
          {plan.features.map((f, fi) => (
            <motion.li
              key={f}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={viewport}
              transition={{ delay: i * 0.12 + 0.3 + fi * 0.05, duration: 0.4 }}
              className="flex items-start gap-2.5 text-[13px]"
            >
              <CheckIcon featured={featured} />
              <span className={featured ? "text-white/85" : "text-neutral-700"}>{f}</span>
            </motion.li>
          ))}
        </ul>

        {/* CTA */}
        <motion.button
          type="button"
          onClick={onChoose}
          whileTap={{ scale: 0.98 }}
          className={`relative mt-5 flex w-full items-center justify-between rounded-full py-1.5 pl-5 pr-1.5 text-[13px] font-semibold text-white transition-all duration-500 ${
            featured ? "hover:brightness-110" : "bg-black hover:bg-[#15462a]"
          }`}
          style={featured ? { background: `linear-gradient(90deg, ${GREEN_LIGHT} 0%, ${GREEN} 100%)` } : undefined}
        >
          Choose {plan.name}
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white transition-transform duration-300 group-hover:translate-x-0.5">
            <ArrowIcon />
          </span>
        </motion.button>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */
export default function Pricing() {
  const navigate = useNavigate();

  // last word of the heading in italic serif, like the other sections
  const words = String(PRICING.heading || "").trim().split(/\s+/);
  const last = words.pop();
  const head = words.join(" ");

  return (
    <section id="pricing" className="relative overflow-hidden bg-white px-6 py-8 md:px-12 md:py-10">
      {/* very faint dotted pattern, top only (page stays pure white) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[460px]"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(28,31,35,0.16) 1.2px, transparent 1.6px)",
          backgroundSize: "34px 34px",
          WebkitMaskImage: "radial-gradient(ellipse 60% 100% at 50% 0%, #000 0%, transparent 75%)",
          maskImage: "radial-gradient(ellipse 60% 100% at 50% 0%, #000 0%, transparent 75%)",
        }}
      />

      <div className="relative mx-auto max-w-[1400px]">
        {/* ---- Header ---- */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full bg-white py-1.5 pl-2 pr-4 text-sm font-medium text-ink"
            style={{ boxShadow: "0 2px 14px rgba(0,0,0,0.08)", fontFamily: "'Inter', Arial, sans-serif" }}
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full" style={{ background: GREEN }}>
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
            </span>
            {PRICING.label}
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-[clamp(2.4rem,6vw,4.8rem)] font-bold leading-[1.05] tracking-tight text-ink"
            style={{ fontFamily: "'Inter','Helvetica Neue',Arial,sans-serif" }}
          >
            {head}{head ? " " : ""}
            <span style={{ fontFamily: "'Playfair Display','Times New Roman',serif", fontStyle: "italic", fontWeight: 400, color: GREEN }}>
              {last}
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-neutral-600 md:text-lg"
            style={{ fontFamily: "'Inter', Arial, sans-serif" }}
          >
            {PRICING.sub}
          </motion.p>
        </div>

        {/* ---- Plan cards (bundles) ---- */}
        <div className="mx-auto mt-10 grid max-w-[1100px] items-stretch gap-5 md:mt-12 lg:grid-cols-3">
          {HOME_PLANS.map((plan, i) => (
            <PlanCard
              key={plan.name}
              plan={plan}
              i={i}
              onChoose={() => navigate("/pricing", { state: { bundleId: plan.bundleId } })}
            />
          ))}
        </div>

        {/* ---- Trust strip ---- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 grid gap-6 border-t border-black/10 pt-10 sm:grid-cols-3"
        >
          {TRUST.map((t, i) => (
            <div key={t.title} className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#e3f0e8] text-[#15462a]">
                <TrustIcon i={i} />
              </span>
              <div style={{ fontFamily: "'Inter', Arial, sans-serif" }}>
                <p className="text-[15px] font-semibold text-ink">{t.title}</p>
                <p className="mt-0.5 text-sm text-neutral-500">{t.text}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* ---- Custom quote banner ---- */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-14 overflow-hidden rounded-[28px] px-8 py-10 md:px-14 md:py-12"
          style={{ background: BLACK }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 -top-24 h-64 w-64 rounded-full opacity-60 blur-3xl"
            style={{ background: GREEN_LIGHT }}
          />
          <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div style={{ fontFamily: "'Inter', Arial, sans-serif" }}>
              <h3 className="text-2xl font-bold text-white md:text-3xl">
                Need something{" "}
                <span style={{ fontFamily: "'Playfair Display','Times New Roman',serif", fontStyle: "italic", fontWeight: 400, color: GREEN_TINT }}>
                  custom?
                </span>
              </h3>
              <p className="mt-2 max-w-md text-[15px] text-white/60">
                Tell us about your project and we’ll put together a plan that fits your goals and budget.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 rounded-full py-2 pl-6 pr-2 text-[15px] font-semibold text-white ring-1 ring-white/20 transition-transform duration-300 hover:scale-[1.03]"
                style={{ background: `linear-gradient(90deg, ${GREEN_LIGHT} 0%, ${GREEN} 100%)`, fontFamily: "'Inter', Arial, sans-serif" }}
              >
                Get a custom quote
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowIcon />
                </span>
              </a>
              <span className="text-white [&_*]:!text-white">
                <ArrowLink onClick={() => navigate("/pricing")}>See More Plans</ArrowLink>
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}