import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { SOCIAL_MIN_MONTHS, GST_RATE, RUSH_RATE, getBundle, getPlan } from "../data/pricingData";
import { formatINR, togglePlan, EMPTY_SELECTION } from "../utils/calculateQuote";
import { calculateQuoteQty, daysOf } from "../utils/calculateQuoteQty";
import { ORANGE } from "../components/pricingUi";

/* ───────── EDIT HERE (apni details / policy se confirm karke badlo) ───────── */
const COMPANY = {
  name: "Creador Designs",
  tagline: "Branding-led design agency",
  city: "Pune, India",
  email: "", // TODO: apna email
  phone: "", // TODO: apna WhatsApp number country code ke saath, e.g. 919876543210
  gstin: "", // TODO: apna GSTIN (optional, khali = hide)
};
const VALID_DAYS = 90;

/* SEO: proposal ek private client document hai, isliye noindex rakha hai (Google me nahi dikhega).
   Sirf tab true karo jab ye page public marketing page ban jaye. */
const INDEXABLE = false;

/* Milestones: phase + week + payment %. Total pct = 100 hona chahiye. Sirf information, koi pay button nahi. */
const MILESTONES = [
  { phase: "Kickoff", week: "Week 0", pct: 50, note: "After signature" },
  { phase: "First drafts", week: "Week 2", pct: 30, note: "At midpoint review" },
  { phase: "Final delivery", week: "Week 4", pct: 20, note: "On handoff" },
];
const PROCESS = [
  { t: "Discovery", d: "We learn your brand, audience and goals." },
  { t: "Design", d: "We create the first concepts for the scope above." },
  { t: "Review", d: "You give feedback and we refine." },
  { t: "Handoff", d: "Final files are delivered and organised." },
];
const EXCLUSIONS = [
  "Paid media spend and platform invoices",
  "Third-party software, hosting and app subscriptions",
  "Printing and production costs",
  "Translation, legal or trademark filings",
];
const CLIENT_TASKS = [
  "Share brand assets, references and content on time",
  "Give consolidated feedback within 3 working days",
  "Nominate one person who approves each stage",
];
const FORMATS = ["AI", "PDF", "PNG", "SVG", "Figma (where applicable)"];
const TERMS = [
  "Revisions: two rounds of consolidated revisions are included for each deliverable. Extra rounds are quoted separately.",
  "Ownership: final rights transfer to the client after full payment. Work in progress remains with Creador Designs.",
  "Payment: invoices are due as per the milestones above. Work may pause if a payment is delayed.",
  "Cancellation: completed work up to the cancellation date is billable. Advance payments are non-refundable for work already started.",
  "Confidentiality: both parties keep shared business information private.",
  "Portfolio: Creador Designs may showcase the final work unless the client asks otherwise in writing.",
];
const FAQS = [
  { q: "What happens after I accept?", a: "We send the invoice for the first milestone and book the kickoff call." },
  { q: "Can I change the scope later?", a: "Yes. Use Edit plan or send a change request. We will share an updated proposal." },
  { q: "How long is this proposal valid?", a: `${VALID_DAYS} days from the issue date. After that the pricing may change.` },
];
const SECTIONS = [
  { id: "summary", label: "Summary" },
  { id: "scope", label: "Scope" },
  { id: "timeline", label: "Timeline" },
  { id: "terms", label: "Terms" },
  { id: "accept", label: "Accept" },
];

const DAY = 86400000;
const fmtDate = (ms) => new Date(ms).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
const fmtDateTime = (ms) =>
  new Date(ms).toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const makeNo = (now) => {
  const d = new Date(now);
  return `CD-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}-${Math.floor(1000 + Math.random() * 9000)}`;
};

/* <time> element: semantic + machine readable dates */
function T({ ms }) {
  return <time dateTime={new Date(ms).toISOString()}>{fmtDate(ms)}</time>;
}

/* share link encode / decode (backend ki zarurat nahi) */
const encodeShare = (obj) => encodeURIComponent(btoa(unescape(encodeURIComponent(JSON.stringify(obj)))));
const decodeShare = (s) => {
  try { return JSON.parse(decodeURIComponent(escape(atob(decodeURIComponent(s))))); } catch { return null; }
};

/* state: { config } | { planId } | { bundleId } | shared link data → ek hi config */
function toConfig(state) {
  if (state?.config) return state.config;
  const base = { qty: {}, socialMonths: SOCIAL_MIN_MONTHS, addons: {}, rush: false };
  if (state?.bundleId && getBundle(state.bundleId)) return { ...base, bundleId: state.bundleId, selection: EMPTY_SELECTION };
  if (state?.planId && getPlan(state.planId)) return { ...base, bundleId: null, selection: togglePlan(EMPTY_SELECTION, state.planId) };
  return null;
}

const EMPTY_SCOPE = { cfg: null, q: null, label: "Custom", timeline: null, rows: [], bars: [] };

function buildScope(state) {
  const cfg = toConfig(state);
  if (!cfg) return EMPTY_SCOPE;
  const q = calculateQuoteQty(cfg);
  if (q.isEmpty) return EMPTY_SCOPE;

  const bundle = getBundle(cfg.bundleId);
  const rows = [
    ...q.lines.map((l) => ({
      title: l.label,
      amount: l.amount,
      items: l.bundleId && bundle
        ? [...bundle.planIds.map((id) => `${getPlan(id).serviceName}: ${getPlan(id).name}`), `Bonus: ${bundle.bonus}`]
        : l.planId ? getPlan(l.planId)?.features || [] : [],
    })),
    ...q.addonLines.map((l) => ({ title: l.label, amount: l.amount, items: [] })),
  ];

  const planLines = q.lines.filter((l) => l.planId);
  const bars = q.timelines
    .map((t) => ({ name: t.label || t.name || t.title || "Delivery", days: daysOf(t.timeline) }))
    .filter((b) => b.days > 0);
  const days = Math.max(0, ...bars.map((b) => b.days));
  return {
    cfg,
    q,
    rows,
    bars,
    label: bundle ? bundle.name : planLines.length === 1 ? getPlan(planLines[0].planId).name : "Custom",
    timeline: days ? `About ${Math.max(1, Math.ceil(days / 7))} weeks` : null,
  };
}

/* ───────── SEO: title, description, robots, canonical, Open Graph ───────── */
function useSeo({ title, description, noindex }) {
  useEffect(() => {
    const prevTitle = document.title;
    const touched = [];
    const setMeta = (attr, key, value) => {
      let el = document.head.querySelector(`meta[${attr}="${key}"]`);
      if (el) {
        touched.push({ el, prev: el.getAttribute("content") });
      } else {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
        touched.push({ el, prev: null });
      }
      el.setAttribute("content", value);
    };

    const url = `${window.location.origin}${window.location.pathname}`;
    document.title = title;
    setMeta("name", "description", description);
    setMeta("name", "robots", noindex ? "noindex, nofollow, noarchive" : "index, follow");
    setMeta("name", "viewport", "width=device-width, initial-scale=1, viewport-fit=cover");
    setMeta("property", "og:type", "website");
    setMeta("property", "og:site_name", COMPANY.name);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", url);
    setMeta("name", "twitter:card", "summary");
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);

    /* canonical: query string (?d=...) ke bina, taaki shared links alag page na ginein */
    let link = document.head.querySelector('link[rel="canonical"]');
    let linkPrev = null;
    let linkCreated = false;
    if (link) {
      linkPrev = link.getAttribute("href");
    } else {
      link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      document.head.appendChild(link);
      linkCreated = true;
    }
    link.setAttribute("href", url);

    return () => {
      document.title = prevTitle;
      touched.forEach(({ el, prev }) => (prev === null ? el.remove() : el.setAttribute("content", prev)));
      if (linkCreated) link.remove();
      else if (linkPrev !== null) link.setAttribute("href", linkPrev);
    };
  }, [title, description, noindex]);
}

const focusRing = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black";
/* text-base on mobile: iOS input focus pe zoom nahi karega */
const field =
  `w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-base outline-none transition placeholder:text-black/35 focus:border-black sm:text-sm ${focusRing}`;
const btnDark = `rounded-full bg-black px-6 py-3 text-center text-sm font-bold text-white transition hover:bg-black/85 disabled:cursor-not-allowed disabled:opacity-40 ${focusRing}`;
const btnLine = `rounded-full border border-black/15 px-5 py-3 text-center text-sm font-semibold transition hover:border-black disabled:cursor-not-allowed disabled:opacity-40 ${focusRing}`;

/* ───────── signature pad (library ke bina) ───────── */
function SignaturePad({ onChange, resetKey }) {
  const ref = useRef(null);
  const drawing = useRef(false);
  const dirty = useRef(false);

  const setup = useCallback(() => {
    const c = ref.current;
    if (!c) return;
    const r = c.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    c.width = r.width * ratio; // width set karne se context reset ho jata hai
    c.height = r.height * ratio;
    const ctx = c.getContext("2d");
    ctx.scale(ratio, ratio);
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#111";
  }, []);

  useEffect(() => {
    dirty.current = false;
    setup();
    onChange(false);
  }, [resetKey]); // eslint-disable-line react-hooks/exhaustive-deps

  /* phone rotate / window resize: sign nahi hua ho tabhi canvas dobara set karo */
  useEffect(() => {
    let w = ref.current?.getBoundingClientRect().width;
    const onResize = () => {
      const c = ref.current;
      if (!c || dirty.current) return;
      const nw = c.getBoundingClientRect().width;
      if (nw !== w) { w = nw; setup(); }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [setup]);

  const pos = (e) => {
    const r = ref.current.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  const down = (e) => {
    drawing.current = true;
    ref.current.setPointerCapture(e.pointerId);
    const { x, y } = pos(e);
    const ctx = ref.current.getContext("2d");
    ctx.beginPath();
    ctx.moveTo(x, y);
  };
  const move = (e) => {
    if (!drawing.current) return;
    const { x, y } = pos(e);
    const ctx = ref.current.getContext("2d");
    ctx.lineTo(x, y);
    ctx.stroke();
    if (!dirty.current) { dirty.current = true; onChange(true); }
  };
  const up = () => { drawing.current = false; };

  return (
    <canvas
      ref={ref}
      id="sig-canvas"
      role="img"
      aria-label="Signature area. Draw with mouse or finger."
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerLeave={up}
      onPointerCancel={up}
      className="h-32 w-full touch-none rounded-xl border border-dashed border-black/30 bg-black/[0.02]"
    />
  );
}

export default function ProposalPage() {
  const { state, search } = useLocation();

  /* shared link (?d=...) se data, warna router state */
  const shared = useMemo(() => {
    const d = new URLSearchParams(search).get("d");
    return d ? decodeShare(d) : null;
  }, [search]);

  const scope = useMemo(() => buildScope(shared?.config ? { config: shared.config } : state), [state, shared]);
  const q = scope.q;
  const total = q ? q.totalInclGst : 0;

  const [form, setForm] = useState({
    brand: shared?.form?.brand || "",
    founder: shared?.form?.founder || "",
    email: shared?.form?.email || "",
    phone: shared?.form?.phone || "",
  });
  const [meta, setMeta] = useState(() => {
    if (shared?.meta) return shared.meta;
    const now = Date.now();
    return { no: makeNo(now), issued: now, rev: 1 };
  });
  const validMs = meta.issued + VALID_DAYS * DAY;
  const daysLeft = Math.ceil((validMs - Date.now()) / DAY);
  const expired = daysLeft <= 0;

  const [accept, setAccept] = useState({ done: false, name: "", agree: false, at: null, img: null });
  const [hasSig, setHasSig] = useState(false);
  const [sigKey, setSigKey] = useState(0);
  const [toast, setToast] = useState("");
  const [active, setActive] = useState("summary");
  const [change, setChange] = useState("");
  const [openFaq, setOpenFaq] = useState(null);
  const toastTimer = useRef(null);
  const navRef = useRef(null);

  const say = useCallback((msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2400);
  }, []);

  /* SEO */
  useSeo({
    title: `${form.brand ? `Proposal for ${form.brand}` : "Your Proposal"} (${meta.no}) | ${COMPANY.name}`,
    description: `Proposal ${meta.no}${form.brand ? ` for ${form.brand}` : ""} from ${COMPANY.name}: scope of work, timeline, payment milestones and terms.`,
    noindex: !INDEXABLE,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    return () => clearTimeout(toastTimer.current);
  }, []);

  /* scroll-spy */
  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean);
    if (!els.length || !("IntersectionObserver" in window)) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-120px 0px -60% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [q]);

  /* mobile: active tab nav bar me center me aa jaye */
  useEffect(() => {
    const nav = navRef.current;
    const btn = nav?.querySelector('[aria-current="true"]');
    if (!nav || !btn) return;
    nav.scrollTo({ left: btn.offsetLeft - nav.clientWidth / 2 + btn.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const emailOk = isEmail(form.email);
  const status = accept.done ? "Accepted" : expired ? "Expired" : "Draft";
  const statusStyle = {
    Accepted: "bg-emerald-50 text-emerald-700 border-emerald-200",
    Expired: "bg-red-50 text-red-700 border-red-200",
    Draft: "bg-black/[0.04] text-black/70 border-black/10",
  }[status];

  /* summary text (email + whatsapp dono me use) */
  const summaryLines = () => [
    `Proposal ${meta.no} (${fmtDate(meta.issued)})`,
    `Prepared for: ${form.brand || "Your brand"}${form.founder ? `, ${form.founder}` : ""}`,
    "",
    ...scope.rows.map((l) => `${l.title}: ${formatINR(l.amount)}`),
    ...(q?.discount ? [`Discount: -${formatINR(q.discount)}`] : []),
    ...(q?.rushAmount ? [`Rush delivery: ${formatINR(q.rushAmount)}`] : []),
    `Total ex GST: ${formatINR(q?.totalExGst || 0)}`,
    `GST: ${formatINR(q?.gst || 0)}`,
    `Total incl. GST: ${formatINR(total)}`,
    "",
    `Valid till ${fmtDate(validMs)}.`,
  ];

  const shareLink = () => {
    const payload = { config: scope.cfg, form, meta };
    return `${window.location.origin}${window.location.pathname}?d=${encodeShare(payload)}`;
  };

  const onCopyLink = async () => {
    if (!scope.cfg) return say("Select a plan first.");
    try {
      await navigator.clipboard.writeText(shareLink());
      say("Link copied. Send it to your client.");
    } catch {
      say("Could not copy the link.");
    }
  };

  const onWhatsApp = () => {
    const text = `${summaryLines().join("\n")}${scope.cfg ? `\n\nView full proposal: ${shareLink()}` : ""}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  const onEmail = () => {
    if (!emailOk) return say("Enter a valid client email first.");
    window.location.href = `mailto:${encodeURIComponent(form.email)}?subject=${encodeURIComponent(
      `Your proposal ${meta.no} | ${COMPANY.name}`
    )}&body=${encodeURIComponent(summaryLines().join("\n"))}`;
  };

  const onPrint = () => {
    const prev = document.title;
    document.title = `${meta.no}-${(form.brand || "Proposal").replace(/[^\w-]+/g, "-")}`;
    window.print();
    setTimeout(() => { document.title = prev; }, 600);
  };

  const onRequestChange = (channel) => {
    if (!change.trim()) return say("Write what you would like to change.");
    const body = `Change request for ${meta.no} (${form.brand || "client"}):\n\n${change.trim()}`;
    if (channel === "wa") {
      window.open(`https://wa.me/${COMPANY.phone}?text=${encodeURIComponent(body)}`, "_blank", "noopener");
    } else {
      window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent(`Change request ${meta.no}`)}&body=${encodeURIComponent(body)}`;
    }
  };

  const canAccept = !!q && !expired && accept.agree && accept.name.trim().length > 1 && hasSig;
  const onAccept = () => {
    const img = document.getElementById("sig-canvas")?.toDataURL("image/png") || null;
    setAccept((a) => ({ ...a, done: true, at: Date.now(), img }));
    say("Proposal accepted.");
  };
  const onReset = () => {
    setAccept({ done: false, name: "", agree: false, at: null, img: null });
    setSigKey((k) => k + 1);
  };
  const onConfirmMail = () => {
    const body = `${accept.name} accepted proposal ${meta.no} on ${fmtDateTime(accept.at)}.\nTotal incl. GST: ${formatINR(total)}`;
    window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent(`Accepted: ${meta.no}`)}&body=${encodeURIComponent(body)}`;
  };

  const jump = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  const cellR = "px-4 py-3 text-right sm:px-5";
  const cellL = "px-4 py-3 text-left sm:px-5";
  const maxDays = Math.max(1, ...scope.bars.map((b) => b.days));
  const h2 = "text-lg font-bold tracking-tight";
  const h2Big = "text-xl font-bold tracking-tight sm:text-2xl";

  return (
    <main className="min-h-screen bg-white px-4 pt-24 text-black sm:px-6 md:px-12 md:pt-28">
      <style>{`
        html { scroll-behavior: smooth; }
        section[id] { scroll-margin-top: 130px; }
        .avoid-break { break-inside: avoid; page-break-inside: avoid; }
        @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
        @media print {
          body * { visibility: hidden !important; }
          #proposal-doc, #proposal-doc * { visibility: visible !important; }
          #proposal-doc { position: absolute; left: 0; top: 0; width: 100%; border: 0 !important; box-shadow: none !important; padding: 0 !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          @page { margin: 16mm; }
        }
      `}</style>

      <div className="mx-auto max-w-[1100px] pb-40 2xl:max-w-[1240px]">
        {/* ── TOP ── */}
        <h1 className="text-2xl font-extrabold leading-[1.15] tracking-tight sm:text-3xl md:text-4xl lg:text-5xl">Your proposal is ready</h1>
        <p className="mt-3 max-w-xl text-sm text-black/60 sm:text-base">
          Add a few details to personalise the scope of work. Then download it, share a link, or collect the client's acceptance.
        </p>

        {expired && (
          <div role="alert" className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            This proposal expired on <T ms={validMs} />. Ask {COMPANY.name} for an updated quote.
          </div>
        )}

        <form className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()} aria-label="Client details">
          <input className={field} placeholder="Brand name" value={form.brand} onChange={set("brand")} aria-label="Brand name" autoComplete="organization" enterKeyHint="next" />
          <input className={field} placeholder="Founder name" value={form.founder} onChange={set("founder")} aria-label="Founder name" autoComplete="name" enterKeyHint="next" />
          <div>
            <input
              className={`${field} ${form.email && !emailOk ? "border-red-400 focus:border-red-500" : ""}`}
              type="email" inputMode="email" placeholder="Email" value={form.email} onChange={set("email")} aria-label="Email" autoComplete="email" enterKeyHint="next"
              aria-invalid={!!form.email && !emailOk}
            />
            {form.email && !emailOk && <p className="mt-1 text-xs text-red-600">Enter a valid email, like name@brand.com.</p>}
          </div>
          <input className={field} type="tel" inputMode="tel" placeholder="Phone" value={form.phone} onChange={set("phone")} aria-label="Phone" autoComplete="tel" enterKeyHint="done" />
        </form>

        <div className="mt-4 grid grid-cols-2 items-center gap-2 sm:flex sm:flex-wrap sm:gap-3">
          <button type="button" onClick={onPrint} className={`${btnDark} col-span-2 sm:col-auto`}>Download PDF</button>
          <button type="button" onClick={onCopyLink} className={btnLine}>Copy link</button>
          <button type="button" onClick={onWhatsApp} className={btnLine}>Share on WhatsApp</button>
          <button type="button" onClick={onEmail} disabled={!emailOk} className={`${btnLine} col-span-2 sm:col-auto`}>Email proposal</button>
          <Link
            to="/build-plan"
            state={scope.cfg ? { config: scope.cfg } : undefined}
            className={`col-span-2 px-2 py-2 text-center text-sm font-medium text-black/60 underline underline-offset-4 hover:text-black sm:col-auto sm:py-0 ${focusRing}`}
          >
            Edit plan
          </Link>
        </div>

        {/* ── section nav ── */}
        <nav
          ref={navRef}
          aria-label="Proposal sections"
          className="sticky top-16 z-20 -mx-4 mt-8 overflow-x-auto border-y border-black/10 bg-white/90 px-4 backdrop-blur [scrollbar-width:none] sm:-mx-6 sm:px-6 md:top-20 md:-mx-12 md:px-12 print:hidden [&::-webkit-scrollbar]:hidden"
        >
          <ul className="flex gap-1 py-2">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => jump(s.id)}
                  aria-current={active === s.id ? "true" : undefined}
                  className={`whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition ${focusRing} ${
                    active === s.id ? "bg-black text-white" : "text-black/60 hover:bg-black/[0.05] hover:text-black"
                  }`}
                >
                  {s.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* ── PROPOSAL DOCUMENT ── */}
        <article id="proposal-doc" className="mt-6 overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_20px_60px_-30px_rgba(0,0,0,0.25)] sm:mt-8 sm:rounded-3xl">
          <div className="h-1.5 w-full" style={{ background: ORANGE }} />
          <div className="p-5 sm:p-8 md:p-12">
            <header className="avoid-break flex flex-col gap-6 border-b border-black/10 pb-8 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-xl font-extrabold tracking-tight">{COMPANY.name}</p>
                <p className="mt-1 text-sm text-black/55">{COMPANY.tagline}</p>
                <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-black/45">Proposal &amp; Statement of Work</p>
              </div>
              <div className="sm:text-right">
                <span className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold ${statusStyle}`}>{status}</span>
                <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-left text-sm sm:grid-cols-[auto_auto]">
                  <dt className="text-black/50">Proposal No.</dt><dd className="break-all font-semibold">{meta.no}</dd>
                  <dt className="text-black/50">Issued</dt><dd className="font-semibold"><T ms={meta.issued} /></dd>
                  <dt className="text-black/50">Valid till</dt>
                  <dd className="font-semibold">
                    <T ms={validMs} />
                    {!expired && daysLeft <= 14 && <span className="ml-2 text-xs font-medium" style={{ color: ORANGE }}>{daysLeft} days left</span>}
                  </dd>
                </dl>
              </div>
            </header>

            {/* summary */}
            <section id="summary" aria-label="Summary" className="avoid-break grid gap-8 border-b border-black/10 py-8 md:grid-cols-2 print:grid-cols-2">
              <div className="min-w-0">
                <h2 className="text-xs font-semibold text-black/50">Prepared for</h2>
                <p className="mt-3 break-words text-lg font-semibold">{form.brand || "Your brand"}</p>
                <p className="mt-1 break-words text-sm text-black/70">{form.founder || "Founder name"}</p>
                <p className="break-all text-sm text-black/70">{form.email || "Email"}</p>
                <p className="break-words text-sm text-black/70">{form.phone || "Phone"}</p>
              </div>
              <div className="min-w-0">
                <h2 className="text-xs font-semibold text-black/50">Engagement summary</h2>
                <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-sm">
                  <dt className="text-black/50">Plan</dt><dd className="font-medium">{scope.label}</dd>
                  <dt className="text-black/50">Timeline</dt><dd className="font-medium">{scope.timeline || "As per scope"}</dd>
                  <dt className="text-black/50">Investment</dt><dd className="font-medium">{q ? `${formatINR(total)} incl. GST` : "-"}</dd>
                </dl>
                <p className="mt-4 text-sm leading-relaxed text-black/65">
                  We will deliver the scope below for {form.brand || "your brand"} in clear stages, with reviews at each step.
                </p>
              </div>
            </section>

            {/* how we work */}
            <section className="avoid-break border-b border-black/10 py-8" aria-label="How we work">
              <h2 className={h2}>How we work</h2>
              <ol className="mt-4 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 print:grid-cols-4">
                {PROCESS.map((p, i) => (
                  <li key={p.t} className="rounded-2xl border border-black/10 p-4">
                    <p className="text-xs font-semibold" style={{ color: ORANGE }}>Step {i + 1}</p>
                    <p className="mt-1 font-semibold">{p.t}</p>
                    <p className="mt-1 text-sm text-black/60">{p.d}</p>
                  </li>
                ))}
              </ol>
            </section>

            {/* scope */}
            <section id="scope" aria-label="Scope of work" className="py-8">
              <h2 className={h2Big}>Scope of work</h2>
              <div className="mt-5 overflow-x-auto rounded-2xl border border-black/10">
                <table className="w-full border-collapse text-left text-sm">
                  <caption className="sr-only">Scope of work with amounts in INR</caption>
                  <thead>
                    <tr className="border-b border-black/10 bg-black/[0.03] text-xs font-semibold text-black/50">
                      <th scope="col" className="px-4 py-3 sm:px-5">Category &amp; inclusions</th>
                      <th scope="col" className="px-4 py-3 text-right sm:px-5">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {q ? (
                      <>
                        {scope.rows.map((l) => (
                          <tr key={l.title} className="avoid-break border-b border-black/10 align-top">
                            <td className="px-4 py-4 sm:px-5">
                              <p className="font-semibold">{l.title}</p>
                              {l.items.length > 0 && (
                                <ul className="mt-2 space-y-1 text-black/65">
                                  {l.items.map((i) => (<li key={i}>• {i}</li>))}
                                </ul>
                              )}
                            </td>
                            <td className="whitespace-nowrap px-4 py-4 text-right font-semibold sm:px-5">{formatINR(l.amount)}</td>
                          </tr>
                        ))}
                        {q.discount > 0 && (
                          <tr className="border-b border-black/10 text-[#c2410c]">
                            <td className={cellL}>Discount ({Math.round(q.discountRate * 100)}%)</td>
                            <td className={`${cellR} whitespace-nowrap`}>−{formatINR(q.discount)}</td>
                          </tr>
                        )}
                        {q.rushAmount > 0 && (
                          <tr className="border-b border-black/10">
                            <td className={cellL}>Rush delivery (+{Math.round(RUSH_RATE * 100)}%)</td>
                            <td className={`${cellR} whitespace-nowrap`}>{formatINR(q.rushAmount)}</td>
                          </tr>
                        )}
                        <tr className="border-b border-black/10">
                          <td className={cellL}>Total ex GST</td>
                          <td className={`${cellR} whitespace-nowrap`}>{formatINR(q.totalExGst)}</td>
                        </tr>
                        <tr className="border-b border-black/10">
                          <td className={cellL}>GST ({Math.round(GST_RATE * 100)}%)</td>
                          <td className={`${cellR} whitespace-nowrap`}>{formatINR(q.gst)}</td>
                        </tr>
                      </>
                    ) : (
                      <tr className="border-b border-black/10">
                        <td className="px-4 py-8 text-black/55 sm:px-5" colSpan={2}>
                          <p className="font-semibold text-black">No services selected yet</p>
                          <p className="mt-1">Pick a ready plan or build your own to see the scope and price here.</p>
                          <div className="mt-4 flex flex-col gap-3 sm:flex-row print:hidden">
                            <Link to="/pricing" className={btnDark}>Choose a plan</Link>
                            <Link to="/build-plan" className={btnLine}>Build your own</Link>
                          </div>
                        </td>
                      </tr>
                    )}
                    <tr className="bg-black/[0.03]">
                      <th scope="row" className="px-4 py-4 text-left font-bold sm:px-5">Total commercials <span className="font-normal text-black/50">(incl. GST)</span></th>
                      <td className="whitespace-nowrap px-4 py-4 text-right text-base font-extrabold sm:px-5 sm:text-lg">{formatINR(total)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {q?.bonus && (
                <p className="avoid-break mt-4 rounded-xl border border-black/10 px-4 py-3 text-sm text-black/75">
                  <span className="font-semibold text-black">Included free:</span> {q.bonus}
                </p>
              )}
            </section>

            {/* timeline + milestones */}
            <section id="timeline" aria-label="Timeline and payment milestones" className="avoid-break border-t border-black/10 py-8">
              <h2 className={h2Big}>Timeline &amp; payment milestones</h2>

              {scope.bars.length > 0 && (
                <div className="mt-5 space-y-3" role="group" aria-label="Delivery timeline">
                  {scope.bars.map((b, i) => (
                    <div key={`${b.name}-${i}`}>
                      <div className="flex justify-between gap-3 text-sm">
                        <span className="min-w-0 break-words font-medium">{b.name}</span>
                        <span className="shrink-0 text-black/55">{b.days} days</span>
                      </div>
                      <div className="mt-1 h-2 rounded-full bg-black/10">
                        <div className="h-2 rounded-full" style={{ width: `${(b.days / maxDays) * 100}%`, background: ORANGE }} />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* mobile: cards */}
              <ul className="mt-6 space-y-3 sm:hidden print:hidden">
                {MILESTONES.map((m) => (
                  <li key={m.phase} className="rounded-2xl border border-black/10 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold">{m.phase}</p>
                        <p className="text-xs text-black/50">{m.week} · {m.note}</p>
                      </div>
                      <p className="shrink-0 rounded-full bg-black/[0.05] px-2.5 py-0.5 text-xs font-semibold">{m.pct}%</p>
                    </div>
                    <p className="mt-2 text-base font-bold">{formatINR(Math.round((total * m.pct) / 100))}<span className="ml-1 text-xs font-normal text-black/50">incl. GST</span></p>
                  </li>
                ))}
              </ul>

              {/* tablet / desktop / print: table */}
              <div className="mt-6 hidden overflow-x-auto rounded-2xl border border-black/10 sm:block print:block">
                <table className="w-full border-collapse text-left text-sm">
                  <caption className="sr-only">Payment milestones in INR</caption>
                  <thead>
                    <tr className="border-b border-black/10 bg-black/[0.03] text-xs font-semibold text-black/50">
                      <th scope="col" className="px-5 py-3">Phase</th>
                      <th scope="col" className="px-5 py-3">When</th>
                      <th scope="col" className="px-5 py-3 text-right">Share</th>
                      <th scope="col" className="px-5 py-3 text-right">Amount (incl. GST)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MILESTONES.map((m) => (
                      <tr key={m.phase} className="border-b border-black/10 last:border-0">
                        <td className="px-5 py-3">
                          <p className="font-semibold">{m.phase}</p>
                          <p className="text-xs text-black/50">{m.note}</p>
                        </td>
                        <td className="px-5 py-3 text-black/70">{m.week}</td>
                        <td className="px-5 py-3 text-right">{m.pct}%</td>
                        <td className="whitespace-nowrap px-5 py-3 text-right font-semibold">{formatINR(Math.round((total * m.pct) / 100))}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-xs text-black/50">All amounts are in INR. Payment details will be shared after acceptance.</p>
            </section>

            {/* responsibilities, formats, exclusions */}
            <div className="avoid-break grid gap-8 border-t border-black/10 py-8 md:grid-cols-3 print:grid-cols-3">
              <section aria-label="Client responsibilities">
                <h2 className={h2}>Client responsibilities</h2>
                <ul className="mt-3 space-y-1.5 text-sm text-black/75">{CLIENT_TASKS.map((x) => (<li key={x}>• {x}</li>))}</ul>
              </section>
              <section aria-label="Deliverable formats">
                <h2 className={h2}>Deliverable formats</h2>
                <ul className="mt-3 flex flex-wrap gap-2 text-sm">
                  {FORMATS.map((x) => (<li key={x} className="rounded-full border border-black/10 px-3 py-1 text-black/75">{x}</li>))}
                </ul>
              </section>
              <section aria-label="Scope exclusions">
                <h2 className={h2}>Scope exclusions</h2>
                <ul className="mt-3 space-y-1.5 text-sm text-black/75">{EXCLUSIONS.map((x) => (<li key={x}>• {x}</li>))}</ul>
              </section>
            </div>

            {/* terms */}
            <section id="terms" aria-label="Terms and conditions" className="border-t border-black/10 py-8">
              <h2 className={h2Big}>Terms &amp; conditions</h2>
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-black/75">
                {TERMS.map((t) => (<li key={t} className="avoid-break">{t}</li>))}
              </ol>
            </section>

            {/* FAQ (print me hide) */}
            <section className="border-t border-black/10 py-8 print:hidden" aria-label="Frequently asked questions">
              <h2 className={h2}>Questions</h2>
              <div className="mt-3 divide-y divide-black/10 rounded-2xl border border-black/10">
                {FAQS.map((f, i) => (
                  <div key={f.q}>
                    <h3>
                      <button
                        type="button"
                        onClick={() => setOpenFaq(openFaq === i ? null : i)}
                        aria-expanded={openFaq === i}
                        aria-controls={`prop-faq-${i}`}
                        className={`flex w-full items-center justify-between gap-4 px-4 py-3 text-left text-sm font-semibold sm:px-5 ${focusRing}`}
                      >
                        {f.q}
                        <span aria-hidden className="text-black/40">{openFaq === i ? "−" : "+"}</span>
                      </button>
                    </h3>
                    {openFaq === i && <p id={`prop-faq-${i}`} className="px-4 pb-4 text-sm text-black/65 sm:px-5">{f.a}</p>}
                  </div>
                ))}
              </div>
            </section>

            {/* next steps */}
            <section className="avoid-break border-t border-black/10 py-8" aria-label="Next steps">
              <h2 className={h2}>Next steps</h2>
              <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-black/75">
                <li>Review the scope and terms above.</li>
                <li>Sign below to accept.</li>
                <li>We send the first invoice and book the kickoff call.</li>
              </ol>
            </section>

            {/* acceptance */}
            <section id="accept" aria-label="Acceptance" className="avoid-break border-t border-black/10 pt-8">
              <h2 className={h2Big}>Acceptance</h2>

              {accept.done ? (
                <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4 sm:p-5">
                  <p className="break-words font-semibold text-emerald-800">Accepted by {accept.name}</p>
                  <p className="mt-1 text-sm text-emerald-800/80">{fmtDateTime(accept.at)} · {meta.no} · {formatINR(total)} incl. GST</p>
                  {accept.img && <img src={accept.img} alt={`Signature of ${accept.name}`} className="mt-4 h-24 max-w-full rounded-lg border border-black/10 bg-white" />}
                  <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap print:hidden">
                    {COMPANY.email && <button type="button" onClick={onConfirmMail} className={btnDark}>Send confirmation to {COMPANY.name}</button>}
                    <button type="button" onClick={onPrint} className={btnLine}>Download signed PDF</button>
                    <button type="button" onClick={onReset} className={btnLine}>Withdraw acceptance</button>
                  </div>
                </div>
              ) : (
                <div className="mt-5 grid gap-8 md:grid-cols-2 print:grid-cols-2">
                  <div>
                    <p className="break-words text-sm font-semibold">{form.brand || "Client"}</p>
                    <input
                      className={`${field} mt-3`}
                      placeholder="Type your full name"
                      value={accept.name}
                      onChange={(e) => setAccept((a) => ({ ...a, name: e.target.value }))}
                      aria-label="Full name of person accepting"
                      autoComplete="name"
                      disabled={expired || !q}
                    />
                    <div className="mt-3">
                      <SignaturePad resetKey={sigKey} onChange={setHasSig} />
                      <div className="mt-1 flex items-center justify-between text-xs text-black/50">
                        <span>Sign with mouse or finger</span>
                        <button type="button" onClick={() => { setSigKey((k) => k + 1); }} className={`px-1 py-1 underline underline-offset-4 hover:text-black print:hidden ${focusRing}`}>Clear</button>
                      </div>
                    </div>
                    <label className="mt-4 flex items-start gap-3 text-sm text-black/75 print:hidden">
                      <input
                        type="checkbox"
                        className="mt-0.5 h-5 w-5 shrink-0 accent-black sm:h-4 sm:w-4"
                        checked={accept.agree}
                        onChange={(e) => setAccept((a) => ({ ...a, agree: e.target.checked }))}
                        disabled={expired || !q}
                      />
                      I have read the scope and terms and I agree to proceed.
                    </label>
                    <button type="button" onClick={onAccept} disabled={!canAccept} className={`${btnDark} mt-4 w-full sm:w-auto print:hidden`}>
                      Accept proposal
                    </button>
                    {!canAccept && !expired && q && (
                      <p className="mt-2 text-xs text-black/50 print:hidden">Add your name, signature and tick the agreement to continue.</p>
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{COMPANY.name}</p>
                    <div className="mt-3 flex h-32 items-end rounded-xl border border-dashed border-black/30 px-4 pb-3 text-sm text-black/45">Authorised signatory</div>
                  </div>
                </div>
              )}
            </section>

            {/* request changes */}
            <section className="mt-8 rounded-2xl border border-black/10 p-4 sm:p-5 print:hidden" aria-label="Request changes">
              <h2 className={h2}>Need something changed?</h2>
              <p className="mt-1 text-sm text-black/60">Tell us what to adjust and we will send an updated proposal.</p>
              <textarea
                className={`${field} mt-3 min-h-[88px]`}
                placeholder="For example: add a packaging design, or shorten the timeline"
                value={change}
                onChange={(e) => setChange(e.target.value)}
                aria-label="Change request"
              />
              <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                <button type="button" onClick={() => onRequestChange("mail")} className={btnLine}>Send by email</button>
                <button type="button" onClick={() => onRequestChange("wa")} className={btnLine}>Send on WhatsApp</button>
              </div>
            </section>

            <footer className="mt-8 border-t border-black/10 pt-6 text-xs text-black/50">
              <p className="break-words">
                {COMPANY.name} · {COMPANY.city}
                {COMPANY.email && ` · ${COMPANY.email}`}
                {COMPANY.phone && ` · +${COMPANY.phone}`}
                {COMPANY.gstin && ` · GSTIN ${COMPANY.gstin}`}
              </p>
              <p className="mt-1">This proposal is valid for {VALID_DAYS} days from <T ms={meta.issued} />.</p>
            </footer>
          </div>
        </article>
      </div>

      {/* ── sticky summary bar ── */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-black/10 bg-white/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur sm:px-6 md:px-12 print:hidden">
        <div className="mx-auto flex max-w-[1100px] items-center justify-between gap-3 2xl:max-w-[1240px]">
          <div className="min-w-0">
            <p className="text-xs text-black/50">Total incl. GST</p>
            <p className="truncate text-base font-extrabold leading-tight sm:text-lg">{formatINR(total)}</p>
          </div>
          <div className="flex shrink-0 gap-2">
            <button type="button" onClick={onCopyLink} className={`${btnLine} hidden md:block`}>Copy link</button>
            <button type="button" onClick={onPrint} className={`${btnLine} px-4 sm:px-5`}>PDF</button>
            {!accept.done && (
              <button type="button" onClick={() => jump("accept")} className={`${btnDark} whitespace-nowrap px-4 sm:px-6`} disabled={!q || expired}>
                Review &amp; accept
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ── toast ── */}
      <div aria-live="polite" role="status" className="pointer-events-none fixed inset-x-0 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-40 flex justify-center px-4 print:hidden">
        {toast && <div className="rounded-full bg-black px-5 py-2.5 text-center text-sm font-medium text-white shadow-lg">{toast}</div>}
      </div>
    </main>
  );
}