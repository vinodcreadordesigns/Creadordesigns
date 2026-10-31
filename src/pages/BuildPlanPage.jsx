import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  SERVICES, BUNDLES, ADDONS, RUSH_RATE, SOCIAL_MIN_MONTHS, GST_RATE, getPlan, getBundle,
} from "../data/pricingData";
import { bundleSaving, togglePlan, formatINR, EMPTY_SELECTION } from "../utils/calculateQuote";
import { calculateQuoteQty, daysOf } from "../utils/calculateQuoteQty";
import { TickIcon, btnPrimary, btnGhost, inputCls } from "../components/pricingUi";

/* ------------------------------------------------------------------ */
/*  CONFIG: fill these                                                 */
/* ------------------------------------------------------------------ */
const BUSINESS = {
  name: "Creador Designs",
  whatsapp: "", // digits only with country code, e.g. "919876543210"
  email: "", // your company email, e.g. "hello@creadordesigns.com"
  emailEndpoint: "", // optional backend URL that emails the proposal (POST JSON). If empty, the visitor's mail app opens instead.
};

const QTY_MAX = 10; // max copies of one plan
const SECTIONS = [
  { id: "brand", label: "Brand" },
  { id: "packaging", label: "Packaging" },
  { id: "social", label: "Social media" },
  { id: "website", label: "Website" },
];

const weeksOf = (days) => Math.max(1, Math.ceil(days / 7));

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
function validate(f) {
  const e = {};
  if (!f.name.trim()) e.name = "Enter your name.";
  if (!f.email.trim()) e.email = "Enter your email address.";
  else if (!EMAIL_RE.test(f.email.trim())) e.email = "Enter a valid email address.";
  const d = f.mobile.replace(/\D/g, "");
  if (!d) e.mobile = "Enter your mobile number.";
  else if (d.length < 8 || d.length > 15) e.mobile = "Enter a valid mobile number (8-15 digits).";
  return e;
}

function Qty({ label, value, min = 0, max = 99, onChange }) {
  const set = (n) => onChange(Math.max(min, Math.min(max, n)));
  const btn = "flex h-10 w-10 items-center justify-center rounded-full border border-black/20 text-lg leading-none transition hover:border-black disabled:opacity-30 disabled:hover:border-black/20";
  return (
    <div className="flex shrink-0 items-center gap-2">
      <button type="button" aria-label={`Decrease ${label}`} disabled={value <= min} onClick={() => set(value - 1)} className={btn}>−</button>
      <span className="w-8 text-center text-sm font-semibold" aria-live="polite">{value}</span>
      <button type="button" aria-label={`Increase ${label}`} disabled={value >= max} onClick={() => set(value + 1)} className={btn}>+</button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Start from a plan (bundles)                                        */
/* ------------------------------------------------------------------ */
function StartFromPlan({ bundleId, hasAny, onPick, onClear }) {
  return (
    <section aria-labelledby="start-h">
      <div className="flex items-center justify-between gap-3">
        <h2 id="start-h" className="text-[11px] font-semibold uppercase tracking-widest text-black/50">Start from a plan</h2>
        {hasAny && (
          <button type="button" onClick={onClear} className="text-xs font-semibold text-black/60 underline underline-offset-4 hover:text-black">
            Clear all
          </button>
        )}
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {BUNDLES.map((b) => {
          const on = bundleId === b.id;
          const days = Math.max(0, ...b.planIds.map((id) => daysOf(getPlan(id).timeline)));
          return (
            <button
              key={b.id}
              type="button"
              aria-pressed={on}
              onClick={() => onPick(b.id)}
              className={`rounded-2xl border p-4 text-left transition ${
                on ? "border-[#ff6a2b] bg-[#fff3ec] ring-2 ring-[#ff6a2b]" : "border-black/10 bg-white hover:border-black/40"
              }`}
            >
              <span className="flex items-center justify-between gap-2">
                <span className="font-semibold">{b.name}</span>
                {on && <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#ff6a2b] text-white"><TickIcon /></span>}
              </span>
              <span className="mt-1 block text-lg font-bold">{formatINR(b.price)} <span className="text-xs font-normal text-black/50">+ GST</span></span>
              <span className="text-xs text-black/50">{days ? `About ${weeksOf(days)} weeks` : "Flexible timeline"}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Plan card (compact, features collapsible)                          */
/* ------------------------------------------------------------------ */
function PlanOption({ plan, active, qtyValue, qtyMin, qtyMax, qtyLabel, onQty, onPick }) {
  const base = plan.features.find((f) => f.startsWith("Everything in"));
  const added = plan.features.filter((f) => f !== base);
  const lineTotal = plan.price * qtyValue;
  return (
    <div
      className={`flex flex-col overflow-hidden rounded-2xl border transition-all duration-300 ${
        active ? "border-[#ff6a2b] bg-[#fff3ec] shadow-lg shadow-[#ff6a2b]/10 ring-2 ring-[#ff6a2b]" : "border-black/10 bg-white hover:border-black/40"
      }`}
    >
      <button type="button" onClick={onPick} aria-pressed={active} className="flex flex-col p-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#ff6a2b] sm:p-5">
        <span className="flex items-start justify-between gap-2">
          <span className="text-lg font-semibold">{plan.name}</span>
          <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#ff6a2b] text-white transition-all duration-300 ${active ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}><TickIcon /></span>
        </span>
        <span className="mt-1 text-sm text-black/55">{plan.desc}</span>
        <span className="mt-3 text-2xl font-bold">{formatINR(plan.price)} <span className="text-sm font-normal text-black/50">{plan.unit} + GST</span></span>
        <span className="mt-1 text-xs text-black/50">Timeline · {plan.timeline}</span>
      </button>

      <details className="px-4 pb-4 text-sm sm:px-5">
        <summary className="cursor-pointer text-xs font-semibold text-black/60 hover:text-black">What’s included ({plan.features.length})</summary>
        {base && <p className="mt-3 text-xs font-semibold text-black/50">{base}, plus</p>}
        <ul className="mt-2 space-y-1.5 text-black/80">
          {added.map((f) => (
            <li key={f} className="flex items-start gap-2"><TickIcon className="mt-1 shrink-0 text-[#ff6a2b]" />{f}</li>
          ))}
        </ul>
      </details>

      <div className={`mt-auto border-t p-4 transition-colors duration-300 sm:p-5 ${active ? "border-[#ff6a2b]/30 bg-[#ffe9dc]" : "border-black/10 bg-black/[0.02]"}`}>
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold">{qtyLabel}</p>
            <p className="text-xs text-black/50">{qtyValue > 1 ? `${formatINR(plan.price)} x ${qtyValue} = ${formatINR(lineTotal)}` : plan.unit}</p>
          </div>
          <Qty label={`${plan.name} ${qtyLabel.toLowerCase()}`} value={qtyValue} min={qtyMin} max={qtyMax} onChange={onQty} />
        </div>
        <button
          type="button"
          onClick={onPick}
          className={`mt-4 w-full rounded-full py-3 text-sm font-bold transition-all duration-200 active:scale-[0.98] ${
            active ? "bg-[#ff6a2b] text-white" : "bg-black text-white hover:bg-black/85"
          }`}
        >
          {active ? "Selected ✓  (tap to remove)" : "Select this plan"}
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Live summary (sticky)                                              */
/* ------------------------------------------------------------------ */
function Receipt({ q, bundle, serviceCount, days, onGenerate }) {
  const hint =
    !bundle && q.servicesCount === 1 ? "Add one more service for 5% off project fees." :
    !bundle && q.servicesCount === 2 ? "Add one more service for 10% off project fees." : null;
  const s = bundle ? bundleSaving(bundle) : null;
  return (
    <aside className="rounded-3xl border border-black/10 bg-white p-6" aria-live="polite">
      <p className="text-[11px] font-semibold uppercase tracking-widest text-black/50">Live summary</p>
      <p className="mt-2 text-4xl font-extrabold tracking-tight">{formatINR(q.totalInclGst)}</p>
      <p className="mt-1 text-xs text-black/55">
        incl. GST · {serviceCount} {serviceCount === 1 ? "service" : "services"} · {days ? `about ${weeksOf(days)} weeks` : "timeline as per scope"}
      </p>

      <dl className="mt-4 space-y-1.5 border-t border-black/10 pt-4 text-sm">
        <div className="flex justify-between"><dt className="text-black/55">Plan</dt><dd className="font-semibold">{bundle ? bundle.name : "Custom"}</dd></div>
        {q.bonus && <div className="flex justify-between gap-4"><dt className="text-black/55">Bonus</dt><dd className="text-right text-xs font-semibold">{q.bonus}</dd></div>}
      </dl>

      {q.isEmpty ? (
        <p className="mt-4 text-sm text-black/55">Pick services and your price appears here.</p>
      ) : (
        <>
          <ul className="mt-4 space-y-2 border-y border-dashed border-black/25 py-4 text-sm">
            <AnimatePresence initial={false}>
              {[...q.lines, ...q.addonLines].map((l) => (
                <motion.li key={l.label} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, height: 0 }} layout className="flex justify-between gap-3">
                  <span className="text-black/75">{l.label}</span><span className="shrink-0">{formatINR(l.amount)}</span>
                </motion.li>
              ))}
            </AnimatePresence>
            {q.discount > 0 && <li className="flex justify-between text-[#c2410c]"><span>Discount ({Math.round(q.discountRate * 100)}%)</span><span>−{formatINR(q.discount)}</span></li>}
            {q.rushAmount > 0 && <li className="flex justify-between"><span className="text-black/75">Rush delivery (+{RUSH_RATE * 100}%)</span><span>{formatINR(q.rushAmount)}</span></li>}
          </ul>
          {s && <p className="mt-3 rounded-lg bg-[#ffe6d9] px-3 py-2 text-xs font-semibold text-[#c2410c]">You save {formatINR(s.saving)} ({s.percent}%) with this bundle</p>}
          <dl className="mt-4 space-y-1.5 text-sm">
            <div className="flex justify-between"><dt className="text-black/70">Total ex GST</dt><dd>{formatINR(q.totalExGst)}</dd></div>
            <div className="flex justify-between"><dt className="text-black/70">GST ({GST_RATE * 100}%)</dt><dd>{formatINR(q.gst)}</dd></div>
          </dl>
          {hint && <p className="mt-3 text-xs font-semibold text-[#c2410c]">{hint}</p>}
        </>
      )}

      <button
        type="button"
        onClick={onGenerate}
        disabled={q.isEmpty}
        className="mt-5 w-full rounded-full bg-[#ff6a2b] py-3.5 text-sm font-bold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Generate proposal →
      </button>
      <p className="mt-2 text-center text-xs text-black/50">GST extra where applicable</p>
    </aside>
  );
}

const EMPTY_FORM = { name: "", email: "", mobile: "", business: "", notes: "" };

function Builder({ init }) {
  const navigate = useNavigate();
  const [bundleId, setBundleId] = useState(init.bundleId || null);
  const [selection, setSelection] = useState(init.selection || EMPTY_SELECTION);
  const [socialMonths, setSocialMonths] = useState(init.socialMonths || SOCIAL_MIN_MONTHS);
  const [addons, setAddons] = useState(init.addons || {});
  const [rush, setRush] = useState(!!init.rush);
  const [qty, setQty] = useState(init.qty || {});
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState(null);

  const q = useMemo(() => calculateQuoteQty({ bundleId, selection, qty, socialMonths, addons, rush }), [bundleId, selection, qty, socialMonths, addons, rush]);
  const bundle = getBundle(bundleId);
  const days = Math.max(0, ...q.timelines.map((t) => daysOf(t.timeline)));
  const serviceCount = (bundle ? bundle.planIds.length : 0) + Object.values(selection).filter(Boolean).length;
  const bundleCats = new Set(bundle ? bundle.planIds.map((id) => getPlan(id).category) : []);

  const chooseBundle = (id) => {
    setBundleId((b) => (b === id ? null : id));
    setSelection((s) => ({ ...EMPTY_SELECTION, social: s.social })); // bundle replaces brand, packaging, website
  };
  const clearAll = () => {
    setBundleId(null);
    setSelection(EMPTY_SELECTION);
    setQty({});
    setAddons({});
    setRush(false);
    setSocialMonths(SOCIAL_MIN_MONTHS);
  };
  const pickPlan = (id) => {
    const plan = getPlan(id);
    const leaveBundle = bundleId && plan.category !== "social";
    if (leaveBundle) setBundleId(null);
    setSelection(togglePlan(leaveBundle ? { ...EMPTY_SELECTION, social: selection.social } : selection, id));
  };

  const isActive = (plan) => selection[plan.category] === plan.id && !(bundleId && plan.category !== "social");
  const changeQty = (plan, n) => {
    if (plan.category === "social") setSocialMonths(n);
    else setQty((x) => ({ ...x, [plan.id]: n }));
    if (!isActive(plan)) pickPlan(plan.id); // changing quantity selects the plan
  };

  const cats = new Set(bundle ? bundle.planIds.map((id) => getPlan(id).category) : Object.keys(selection).filter((c) => selection[c]));
  if (selection.social) cats.add("social");
  const visibleAddons = ADDONS.filter((a) => cats.has(a.requires));

  const generate = () => {
    if (q.isEmpty) return;
    navigate("/proposal", { state: { config: { bundleId, selection, qty, socialMonths, addons, rush } } });
  };

  /* proposal text shared by WhatsApp + email */
  const buildText = () => {
    const L = [
      `New enquiry - ${BUSINESS.name}`, "",
      `Name: ${form.name.trim()}`, `Email: ${form.email.trim()}`, `Mobile: ${form.mobile.trim()}`,
      `Business: ${form.business.trim() || "-"}`, "", "Selected services:",
    ];
    [...q.lines, ...q.addonLines].forEach((l) => L.push(`- ${l.label}: ${formatINR(l.amount)}`));
    if (q.bonus) L.push(`- Bonus: ${q.bonus}`);
    if (q.discount) L.push(`Discount: -${formatINR(q.discount)}`);
    if (q.rushAmount) L.push(`Rush delivery: ${formatINR(q.rushAmount)}`);
    L.push("", `Total ex GST: ${formatINR(q.totalExGst)}`, `GST: ${formatINR(q.gst)}`, `Total incl. GST: ${formatINR(q.totalInclGst)}`);
    if (days) L.push(`Estimated timeline: about ${weeksOf(days)} weeks`);
    if (form.notes.trim()) L.push("", `Notes: ${form.notes.trim()}`);
    L.push("", "Estimate only. Final pricing to be confirmed.");
    return L.join("\n");
  };

  const check = () => {
    if (q.isEmpty) { setNotice({ tone: "error", text: "Select at least one service first." }); return false; }
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length) { setNotice({ tone: "error", text: "Please fix the highlighted fields." }); return false; }
    return true;
  };

  const sendWhatsApp = () => {
    if (!check()) return;
    const n = String(BUSINESS.whatsapp).replace(/\D/g, "").replace(/^0+/, "");
    if (!n) return setNotice({ tone: "error", text: "WhatsApp number is not configured yet." });
    window.open(`https://wa.me/${n}?text=${encodeURIComponent(buildText())}`, "_blank", "noopener,noreferrer");
    setNotice({ tone: "info", text: "WhatsApp opened with your plan. Press Send there to deliver it." });
  };

  const sendEmail = async () => {
    if (!check()) return;
    const subject = `New plan request from ${form.name.trim()}`;
    const body = buildText();
    if (BUSINESS.emailEndpoint) {
      try {
        const res = await fetch(BUSINESS.emailEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ to: BUSINESS.email, subject, text: body, customer: form, total: q.totalInclGst }),
        });
        if (!res.ok) throw new Error("bad status");
        return setNotice({ tone: "ok", text: "Your plan was emailed to our team. We will reply soon." });
      } catch {
        setNotice({ tone: "error", text: "Could not send right now. Opening your email app instead." });
      }
    }
    if (!BUSINESS.email) return setNotice({ tone: "error", text: "Company email is not configured yet." });
    window.location.href = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const tone = { error: "border-red-500/50 text-red-700", info: "border-black/30 text-black", ok: "border-green-600/50 text-green-800" };
  const summary = <Receipt q={q} bundle={bundle} serviceCount={serviceCount} days={days} onGenerate={generate} />;

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1.9fr_1fr]">
      <div className="space-y-12">
        <StartFromPlan bundleId={bundleId} hasAny={!q.isEmpty} onPick={chooseBundle} onClear={clearAll} />

        {/* category groups: sab ek page par, har group me selected count */}
        {SECTIONS.map((sec) => {
          const services = SERVICES.filter((x) => x.category === sec.id);
          const allPlans = services.flatMap((s) => s.plans);
          const selected = allPlans.some((p) => isActive({ ...p, category: sec.id })) ? 1 : 0;
          const covered = bundle && bundleCats.has(sec.id) && sec.id !== "social";
          return (
            <section key={sec.id} id={`cat-${sec.id}`} className="scroll-mt-28">
              <div className="flex items-baseline justify-between gap-3 border-b border-black/10 pb-3">
                <h2 className="text-2xl font-bold tracking-tight">{sec.label}</h2>
                <span className="rounded-full bg-[#ffe6d9] px-2.5 py-0.5 text-xs font-bold text-[#ff6a2b]">{selected} / {allPlans.length}</span>
              </div>
              {covered && (
                <p className="mt-3 rounded-xl bg-black/[0.04] px-4 py-3 text-sm text-black/65">
                  This is already covered by <span className="font-semibold text-black">{bundle.name}</span>. Picking a plan here replaces the bundle.
                </p>
              )}
              <div className="mt-5 space-y-8">
                {services.map((svc) => (
                  <div key={svc.id}>
                    {services.length > 1 && <h3 className="mb-3 text-lg font-semibold text-black/80">{svc.name}</h3>}
                    <div className="grid gap-5 md:grid-cols-2">
                      {svc.plans.map((p) => {
                        const plan = { ...p, category: sec.id };
                        return (
                          <PlanOption
                            key={p.id}
                            plan={plan}
                            active={isActive(plan)}
                            qtyLabel={sec.id === "social" ? "Months" : "Quantity"}
                            qtyValue={sec.id === "social" ? socialMonths : qty[p.id] || 1}
                            qtyMin={sec.id === "social" ? SOCIAL_MIN_MONTHS : 1}
                            qtyMax={sec.id === "social" ? 36 : QTY_MAX}
                            onQty={(n) => changeQty(plan, n)}
                            onPick={() => pickPlan(p.id)}
                          />
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}

        {(selection.social || visibleAddons.length > 0 || q.projectFees > 0) && (
          <section className="space-y-3">
            <h2 className="border-b border-black/10 pb-3 text-2xl font-bold tracking-tight">Extras</h2>
            {selection.social && (
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-black/10 bg-white p-4">
                <div><p className="text-sm font-semibold">Social contract (months)</p><p className="text-xs text-black/50">Minimum {SOCIAL_MIN_MONTHS} months.</p></div>
                <Qty label="Social months" value={socialMonths} min={SOCIAL_MIN_MONTHS} onChange={setSocialMonths} />
              </div>
            )}
            {visibleAddons.map((a) => (
              <div key={a.id} className="flex items-center justify-between gap-3 rounded-2xl border border-black/10 bg-white p-4">
                <div><p className="text-sm font-semibold">{a.name}</p><p className="text-xs text-black/50">{formatINR(a.price)} per {a.per}{a.multiplyBySocialMonths ? `, all ${socialMonths} months` : ""}</p></div>
                <Qty label={a.name} value={addons[a.id] || 0} onChange={(v) => setAddons((x) => ({ ...x, [a.id]: v }))} />
              </div>
            ))}
            {q.projectFees > 0 && (
              <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-black/10 bg-white p-4 text-sm">
                <input type="checkbox" checked={rush} onChange={(e) => setRush(e.target.checked)} className="h-4 w-4 accent-[#ff6a2b]" />
                <span className="flex-1"><span className="font-semibold">Rush delivery</span><span className="block text-xs text-black/50">Priority turnaround, +{RUSH_RATE * 100}% on project fees.</span></span>
              </label>
            )}
          </section>
        )}

        <div className="lg:hidden">{summary}</div>

        {/* contact + send */}
        <section id="send-plan" className="scroll-mt-24 space-y-4 rounded-3xl border border-black/10 bg-white p-5 sm:p-6">
          <h2 className="text-2xl font-bold">Send your plan to us</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {[["name", "Your name *", "text", "name"], ["email", "Email *", "email", "email"], ["mobile", "Mobile number *", "tel", "tel"], ["business", "Business name", "text", "organization"]].map(([k, label, type, ac]) => (
              <div key={k}>
                <label htmlFor={`f-${k}`} className="mb-1.5 block text-sm font-semibold">{label}</label>
                <input id={`f-${k}`} type={type} autoComplete={ac} value={form[k]} onChange={(e) => setForm((f) => ({ ...f, [k]: e.target.value }))} aria-invalid={!!errors[k]} className={`${inputCls} ${errors[k] ? "border-red-500" : ""}`} />
                {errors[k] && <p className="mt-1 text-xs text-red-600">{errors[k]}</p>}
              </div>
            ))}
          </div>
          <div>
            <label htmlFor="f-notes" className="mb-1.5 block text-sm font-semibold">Anything we should know?</label>
            <textarea id="f-notes" rows={3} value={form.notes} onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))} className={inputCls} />
          </div>
          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
            <button type="button" onClick={sendWhatsApp} className={`${btnPrimary} w-full justify-center sm:w-auto`}>Send on WhatsApp</button>
            <button type="button" onClick={sendEmail} className={`${btnGhost} w-full justify-center sm:w-auto`}>Send by email</button>
            <Link to="/contact" className="py-2 text-center text-sm font-semibold underline underline-offset-4 sm:text-left">Prefer a call? Talk to us</Link>
          </div>
          {notice && <p role="status" className={`rounded-xl border px-4 py-3 text-sm ${tone[notice.tone]}`}>{notice.text}</p>}
        </section>
      </div>

      <div className="hidden lg:sticky lg:top-24 lg:block">{summary}</div>

      {!q.isEmpty && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-white/95 px-4 py-3 backdrop-blur lg:hidden" style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}>
          <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-3">
            <div>
              <p className="text-xs text-black/55">Total incl. GST</p>
              <p className="text-xl font-extrabold">{formatINR(q.totalInclGst)}</p>
            </div>
            <button type="button" onClick={generate} className="rounded-full bg-[#ff6a2b] px-5 py-3 text-sm font-bold text-white">Generate proposal</button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */
export default function BuildPlanPage() {
  const location = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [location.key]);

  const st = location.state;
  const planId = st?.planId && getPlan(st.planId) ? st.planId : null;
  const bundleId = st?.bundleId && getBundle(st.bundleId) ? st.bundleId : null;
  /* config: proposal page se "Edit plan" dabane par poori selection wapas aati hai */
  const init =
    st?.config ||
    { bundleId, selection: planId ? togglePlan(EMPTY_SELECTION, planId) : EMPTY_SELECTION };

  return (
    <div className="min-h-screen bg-white px-4 pt-24 text-black md:px-12 md:pt-28">
      <div className="mx-auto max-w-[1400px] pb-32">
        <Link to="/pricing" className="text-sm font-semibold text-black/60 underline-offset-4 hover:text-black hover:underline">← Back to all plans</Link>
        <p className="mt-5 text-[11px] font-semibold uppercase tracking-widest text-[#ff6a2b]">Build your plan</p>
        <h1 className="mt-2 text-3xl font-extrabold leading-[1.1] tracking-tight md:text-4xl lg:text-5xl">Compose your own plan.</h1>
        <p className="mt-3 max-w-xl text-base text-black/60">Start with a recommended plan, then add or remove services. Your price and timeline update live.</p>
        <div className="mt-8">
          <Builder key={location.key} init={init} />
        </div>
      </div>
    </div>
  );
}