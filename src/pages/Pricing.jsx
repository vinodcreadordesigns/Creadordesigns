import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PRICING } from "../data/content";
import { SERVICES, BUNDLES, getPlan } from "../data/pricingData";
import { formatINR } from "../utils/calculateQuote";
import { ORANGE, TickIcon, btnPrimary, btnGhost } from "../components/pricingUi";

/* ───────── DATA → CARDS ─────────
   Optional fields (agar pricingData me add karoge to card me dikhenge):
   plan.freebies = ["Founder strategy session", ...]
   plan.idealFor = "First-time founders launching a single product."
   plan.tag      = "Best for new brands"   (card ke upar chhota label) */
const bundleToCard = (b) => ({
  key: `b-${b.id}`, kind: "bundle", id: b.id, name: b.name, desc: b.tagline,
  price: b.price, unit: "", timeline: null,
  items: [...b.planIds.map((id) => `${getPlan(id).serviceName}: ${getPlan(id).name}`), `Bonus: ${b.bonus}`],
  freebies: [], ideal: null,
  badge: "Best value", featured: !!b.featured,
});
const planToCard = (p) => ({
  key: `p-${p.id}`, kind: "plan", id: p.id, name: p.name, desc: p.desc,
  price: p.price, unit: p.unit, timeline: p.timeline, items: p.features,
  freebies: p.freebies || [], ideal: p.idealFor || null,
  badge: p.featured ? "Popular" : p.tag || null, featured: false,
});
const BUNDLE_CARDS = BUNDLES.map(bundleToCard);
const CATALOGUE = [
  { id: "bundles", title: "Bundles", sub: "Save more when you combine services.", cards: BUNDLE_CARDS },
  ...SERVICES.map((s) => ({ id: s.id, title: s.name, sub: null, cards: s.plans.map(planToCard) })),
];
const TOTAL_PLANS = SERVICES.reduce((a, s) => a + s.plans.length, 0);
const COMPARE_SERVICES = SERVICES.filter((s) => s.plans.length > 1);

/* Left menu items: services + Compare + FAQ */
const MENU = [
  ...CATALOGUE.map((g) => ({ id: g.id, title: g.title, count: g.cards.length })),
  ...(COMPARE_SERVICES.length ? [{ id: "compare", title: "Compare plans", count: null }] : []),
  { id: "faq", title: "FAQ", count: null },
];

/* TODO: payment structure, EMI, price-lock ke answers confirm hone par yaha add karna */
const FAQS = [
  {
    q: "Can I customize a plan?",
    a: "Yes. Use Build Your Plan to add or remove any service. The price updates as you change the scope.",
  },
  {
    q: "Is GST included in the prices?",
    a: "No. All prices are in INR and GST is added extra where applicable. The amount shown on each card is before GST.",
  },
  {
    q: "What if I need a mix of services from different plans?",
    a: "Use Build Your Plan to combine services into one custom plan, or pick a bundle to save when you combine services.",
  },
  {
    q: "Is there any hidden fee?",
    a: "No. The scope, timeline and price are shown on each plan before you choose it.",
  },
  // { q: "How are payments structured?", a: "[CONFIRM]" },
  // { q: "Do you offer EMI?", a: "[CONFIRM]" },
];

/* ───────── PLAN CARD ───────── */
function ShowcaseCard({ card, onChoose, onProposal }) {
  const dark = card.featured;
  const sub = dark ? "text-white/50" : "text-black/50";
  return (
    <div
      className={`relative flex min-w-0 flex-col rounded-2xl border p-5 sm:rounded-3xl sm:p-6 ${
        dark ? "border-black bg-[#0a0a0a] text-white" : "border-black/10 bg-white text-black"
      }`}
    >
      {(card.badge || dark) && (
        <span className="absolute -top-3 left-5 rounded-full bg-[#ffe6d9] px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-[#ff6a2b]">
          {card.badge || "Popular"}
        </span>
      )}
      <h3 className="break-words text-lg font-semibold sm:text-xl">{card.name}</h3>
      <p className={`mt-1 text-sm ${dark ? "text-white/60" : "text-black/55"}`}>{card.desc}</p>

      <p className="mt-5 flex flex-wrap items-baseline gap-x-2 text-[1.75rem] font-bold leading-tight tracking-tight sm:text-3xl">
        <span>{formatINR(card.price)}</span>
        <span className="text-base font-semibold sm:text-lg">+ GST</span>
      </p>
      {card.unit && <p className={`text-xs ${sub}`}>{card.unit}</p>}
      {card.timeline && <p className={`mt-1 text-xs ${sub}`}>Timeline · {card.timeline}</p>}

      <p className={`mt-6 text-[11px] font-semibold uppercase tracking-widest ${dark ? "text-[#ff6a2b]" : "text-black/50"}`}>Deliverables</p>
      <ul className="mt-3 flex-1 space-y-2.5 text-sm">
        {card.items.map((f) => (
          <li key={f} className="flex items-start gap-2.5">
            <TickIcon className={`mt-1 shrink-0 ${dark ? "text-[#ff6a2b]" : "text-black"}`} />
            <span className={`min-w-0 break-words ${dark ? "text-white/85" : "text-black/80"}`}>{f}</span>
          </li>
        ))}
      </ul>

      {card.freebies.length > 0 && (
        <>
          <p className={`mt-6 text-[11px] font-semibold uppercase tracking-widest ${dark ? "text-[#ff6a2b]" : "text-black/50"}`}>Freebies</p>
          <ul className="mt-3 space-y-1.5 text-sm">
            {card.freebies.map((f) => (
              <li key={f} className={`break-words ${dark ? "text-white/85" : "text-black/80"}`}>+ {f}</li>
            ))}
          </ul>
        </>
      )}

      {card.ideal && (
        <div className={`mt-6 rounded-2xl p-4 text-sm ${dark ? "bg-white/10" : "bg-black/[0.04]"}`}>
          <p className={`text-[11px] font-semibold uppercase tracking-widest ${sub}`}>Ideal for</p>
          <p className={`mt-1 ${dark ? "text-white/85" : "text-black/75"}`}>{card.ideal}</p>
        </div>
      )}

      <div className="mt-7 flex flex-col gap-2">
        <button
          type="button"
          onClick={() => onChoose(card)}
          className={`min-h-11 rounded-full py-3 text-sm font-bold transition ${
            dark ? "bg-[#ff6a2b] text-white hover:brightness-110" : "bg-black text-white hover:bg-black/85"
          }`}
        >
          Choose this plan
        </button>
        <button
          type="button"
          onClick={() => onProposal(card)}
          className={`min-h-11 rounded-full border py-3 text-sm font-semibold transition ${
            dark ? "border-white/25 text-white hover:bg-white/10" : "border-black/15 text-black hover:border-black"
          }`}
        >
          Request proposal
        </button>
      </div>
    </div>
  );
}

/* ───────── SERVICE MENU ─────────
   Mobile/tablet: top par sticky horizontal scroll strip
   Laptop/desktop (lg+): left sticky sidebar card */
function ServiceMenu({ active, onPick, onBuild }) {
  const listRef = useRef(null);

  /* active pill strip me center me aaye (sirf horizontal scroll, page vertical nahi hilta) */
  useEffect(() => {
    const list = listRef.current;
    if (!list || list.scrollWidth <= list.clientWidth) return;
    const el = list.querySelector('[aria-current="true"]');
    if (!el) return;
    list.scrollTo({
      left: el.offsetLeft - list.clientWidth / 2 + el.clientWidth / 2,
      behavior: "smooth",
    });
  }, [active]);

  return (
    <aside className="sticky top-16 z-30 mb-6 md:top-20 lg:top-24 lg:z-auto lg:mb-0 lg:self-start">
      <nav
        aria-label="Jump to a section"
        className="-mx-4 border-b border-black/10 bg-white/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6 md:-mx-12 md:px-12 lg:mx-0 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto lg:rounded-3xl lg:border lg:bg-white lg:p-4 lg:backdrop-blur-none"
      >
        <div className="hidden lg:block">
          <p className="px-2 text-[11px] font-semibold uppercase tracking-widest text-black/50">Browse by service</p>
          <p className="mt-1 px-2 text-xs text-black/50">
            {BUNDLES.length} bundles and {TOTAL_PLANS} plans
          </p>
        </div>

        <ul
          ref={listRef}
          className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto scroll-smooth lg:mt-4 lg:flex-col lg:gap-1 lg:overflow-visible"
        >
          {MENU.map((g) => {
            const isActive = active === g.id;
            return (
              <li key={g.id} className="shrink-0 lg:w-full lg:shrink">
                <a
                  href={`#sec-${g.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onPick(g.id);
                  }}
                  aria-current={isActive ? "true" : undefined}
                  className={`flex min-h-10 items-center justify-between gap-3 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition lg:min-h-0 lg:whitespace-normal lg:rounded-xl lg:border-transparent lg:py-3 ${
                    isActive
                      ? "border-black bg-black text-white"
                      : "border-black/10 text-black/70 hover:border-black hover:text-black lg:hover:bg-black/5"
                  }`}
                >
                  <span>{g.title}</span>
                  {g.count != null && (
                    <span
                      className="rounded-full px-2 py-0.5 text-[11px] font-bold"
                      style={isActive ? { background: ORANGE, color: "#fff" } : { background: "#ffe6d9", color: ORANGE }}
                    >
                      {g.count}
                    </span>
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="mt-4 hidden rounded-2xl bg-black/[0.04] p-4 lg:block">
          <p className="text-sm font-semibold">Not sure which plan?</p>
          <p className="mt-1 text-xs text-black/55">Mix services and customize the scope yourself.</p>
          <button type="button" onClick={onBuild} className="mt-3 w-full rounded-full bg-black py-2.5 text-sm font-bold text-white transition hover:bg-black/85">
            Build Your Plan
          </button>
        </div>
      </nav>
    </aside>
  );
}

/* ───────── COMPARE TABLE (service-wise, plans ke features se auto banta hai) ───────── */
function CompareMatrix({ onChoose }) {
  const [sid, setSid] = useState(COMPARE_SERVICES[0]?.id);
  const svc = COMPARE_SERVICES.find((s) => s.id === sid) || COMPARE_SERVICES[0];
  if (!svc) return null;

  const rows = [];
  svc.plans.forEach((p) => (p.features || []).forEach((f) => { if (!rows.includes(f)) rows.push(f); }));

  return (
    <section id="sec-compare" className="scroll-mt-36 lg:scroll-mt-28">
      <div className="border-b border-black/10 pb-4">
        <p className="text-[11px] font-semibold uppercase tracking-widest" style={{ color: ORANGE }}>Compare</p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight md:text-3xl">Plan feature matrix</h2>
      </div>

      <div
        className="no-scrollbar mt-6 flex gap-2 overflow-x-auto sm:flex-wrap"
        role="group"
        aria-label="Choose a service to compare"
      >
        {COMPARE_SERVICES.map((s) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={s.id === svc.id}
            onClick={() => setSid(s.id)}
            className={`min-h-10 shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition ${
              s.id === svc.id ? "border-black bg-black text-white" : "border-black/10 text-black/70 hover:border-black hover:text-black"
            }`}
          >
            {s.name}
          </button>
        ))}
      </div>

      <p className="mt-4 text-xs text-black/45 md:hidden">Swipe sideways to see all plans →</p>

      <div className="mt-3 overflow-x-auto rounded-2xl border border-black/10 sm:rounded-3xl md:mt-6">
        <table className="w-full min-w-[560px] border-collapse text-left text-sm sm:min-w-[640px]">
          <thead>
            <tr className="border-b border-black/10">
              <th
                scope="col"
                className="sticky left-0 z-10 min-w-[140px] max-w-[200px] bg-white px-3 py-4 text-[11px] font-semibold uppercase tracking-widest text-black/50 sm:min-w-[200px] sm:px-5"
              >
                Feature
              </th>
              {svc.plans.map((p) => (
                <th key={p.id} scope="col" className="px-3 py-4 text-center align-bottom sm:px-4">
                  <span className="block text-sm font-semibold sm:text-base">{p.name}</span>
                  <span className="block whitespace-nowrap text-xs font-normal text-black/50">{formatINR(p.price)} + GST</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r} className="border-b border-black/[0.06] last:border-0">
                <th
                  scope="row"
                  className="sticky left-0 z-10 min-w-[140px] max-w-[200px] bg-white px-3 py-3 text-[13px] font-normal text-black/80 shadow-[1px_0_0_rgba(0,0,0,0.06)] sm:min-w-[200px] sm:px-5 sm:text-sm"
                >
                  {r}
                </th>
                {svc.plans.map((p) => (
                  <td key={p.id} className="px-3 py-3 text-center sm:px-4">
                    {(p.features || []).includes(r) ? (
                      <TickIcon className="mx-auto text-black" />
                    ) : (
                      <span className="text-black/25" aria-label="Not included">—</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
            <tr className="border-t border-black/10">
              <th
                scope="row"
                className="sticky left-0 z-10 bg-white px-3 py-4 text-[13px] font-normal text-black/50 shadow-[1px_0_0_rgba(0,0,0,0.06)] sm:px-5 sm:text-sm"
              >
                Get started
              </th>
              {svc.plans.map((p) => (
                <td key={p.id} className="px-3 py-4 text-center sm:px-4">
                  <button
                    type="button"
                    onClick={() => onChoose(planToCard(p))}
                    className="min-h-10 rounded-full bg-black px-4 py-2 text-xs font-bold text-white transition hover:bg-black/85"
                  >
                    Choose
                  </button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}

/* ───────── FAQ ───────── */
function FaqItem({ q, a, open, onToggle, id }) {
  return (
    <div className="border-b border-black/10">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 py-4 text-left text-[15px] font-semibold sm:py-5 sm:text-base"
        >
          <span className="min-w-0">{q}</span>
          <span
            aria-hidden="true"
            className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border text-xl transition ${
              open ? "rotate-45 border-[#ff6a2b] bg-[#ff6a2b] text-white" : "border-black/20"
            }`}
          >
            +
          </span>
        </button>
      </h3>
      <div id={id} role="region" hidden={!open}>
        <p className="max-w-2xl pb-5 text-sm leading-relaxed text-black/65 sm:text-[15px]">{a}</p>
      </div>
    </div>
  );
}

/* ───────── PAGE ───────── */
export default function PricingPage() {
  const navigate = useNavigate();
  const [active, setActive] = useState(MENU[0].id);
  const [openFaq, setOpenFaq] = useState(0);
  const goBuild = (state) => navigate("/build-plan", { state });
  const choose = (card) => goBuild(card.kind === "bundle" ? { bundleId: card.id } : { planId: card.id });
  const proposal = (card) => navigate("/proposal", { state: card.kind === "bundle" ? { bundleId: card.id } : { planId: card.id } });

  const pick = (id) => {
    setActive(id);
    document.getElementById(`sec-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  /* scroll karte waqt menu me current section highlight ho */
  useEffect(() => {
    const els = MENU.map((g) => document.getElementById(`sec-${g.id}`)).filter(Boolean);
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id.replace("sec-", ""));
      },
      { rootMargin: "-20% 0px -65% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-white px-4 pt-24 text-black sm:px-6 md:px-12 md:pt-28">
      <div className="mx-auto max-w-[1400px] pb-16 sm:pb-24">
        {/* HERO */}
        <p className="text-[11px] font-semibold uppercase tracking-widest" style={{ color: ORANGE }}>{PRICING?.label || "Pricing"}</p>
        <h1 className="mt-3 max-w-3xl text-[clamp(1.9rem,6vw,3.25rem)] font-extrabold leading-[1.1] tracking-tight">
          Productized plans.<br />Transparent pricing.
        </h1>
        <p className="mt-3 max-w-xl text-[15px] text-black/60 sm:text-base">
          No agency quotations. Pick a plan, customize the scope, lock the price.
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {["All prices in INR", "GST extra where applicable", "No hidden fees"].map((t) => (
            <li key={t} className="rounded-full border border-black/10 px-3 py-1 text-xs text-black/70">{t}</li>
          ))}
        </ul>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <button type="button" onClick={() => goBuild(undefined)} className={`${btnPrimary} w-full justify-center sm:w-auto`}>
            Build Your Plan <span aria-hidden="true">→</span>
          </button>
          <button type="button" onClick={() => navigate("/contact")} className={`${btnGhost} w-full justify-center sm:w-auto`}>
            Talk to us
          </button>
        </div>

        {/* MENU + CONTENT: mobile par normal block (taaki menu sticky chale), lg par 2 columns */}
        <div className="mt-8 lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-8 xl:grid-cols-[260px_minmax(0,1fr)] xl:gap-10">
          <ServiceMenu active={active} onPick={pick} onBuild={() => goBuild(undefined)} />

          <div className="min-w-0 space-y-14 sm:space-y-16 lg:space-y-20">
            {/* PLANS */}
            {CATALOGUE.map((g) => (
              <section key={g.id} id={`sec-${g.id}`} className="scroll-mt-36 lg:scroll-mt-28">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-black/10 pb-4">
                  <h2 className="text-2xl font-bold tracking-tight md:text-3xl">{g.title}</h2>
                  <span className="text-sm text-black/50">{g.cards.length} {g.cards.length === 1 ? "option" : "options"}</span>
                </div>
                {g.sub && <p className="mt-3 text-sm text-black/55 sm:text-base">{g.sub}</p>}

                {/* auto-fit grid: jitni jagah, utne columns (1 → 2 → 3) har screen par */}
                <div className="mt-8 grid grid-cols-[repeat(auto-fill,minmax(min(100%,290px),1fr))] items-stretch gap-x-5 gap-y-8 sm:gap-6">
                  {g.cards.map((c) => <ShowcaseCard key={c.key} card={c} onChoose={choose} onProposal={proposal} />)}
                </div>
              </section>
            ))}

            {/* COMPARE */}
            <CompareMatrix onChoose={choose} />

            {/* FAQ */}
            <section id="sec-faq" className="scroll-mt-36 lg:scroll-mt-28">
              <div className="border-b border-black/10 pb-4">
                <p className="text-[11px] font-semibold uppercase tracking-widest" style={{ color: ORANGE }}>FAQ</p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight md:text-3xl">Pricing questions</h2>
              </div>
              <div>
                {FAQS.map((f, i) => (
                  <FaqItem
                    key={f.q}
                    id={`pr-faq-${i}`}
                    q={f.q}
                    a={f.a}
                    open={openFaq === i}
                    onToggle={() => setOpenFaq(openFaq === i ? -1 : i)}
                  />
                ))}
              </div>
            </section>

            {/* FINAL CTA */}
            <section className="rounded-2xl bg-[#0a0a0a] px-5 py-10 text-center text-white sm:rounded-3xl sm:px-8 md:px-12 md:py-16">
              <h2 className="mx-auto max-w-xl text-[1.6rem] font-extrabold leading-tight tracking-tight md:text-4xl">Can’t find the right fit?</h2>
              <p className="mx-auto mt-3 max-w-md text-sm text-white/60 sm:text-base">Build your own plan, or talk to us and we will suggest one.</p>
              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <button type="button" onClick={() => goBuild(undefined)} className="min-h-11 rounded-full bg-[#ff6a2b] px-6 py-3 text-sm font-bold text-white transition hover:brightness-110">
                  Build Your Plan →
                </button>
                <button type="button" onClick={() => navigate("/contact")} className="min-h-11 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                  Talk to us
                </button>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}