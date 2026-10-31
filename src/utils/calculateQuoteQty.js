// src/utils/calculateQuoteQty.js
import {
  GST_RATE,
  RUSH_RATE,
  SOCIAL_MIN_MONTHS,
  DISCOUNT_RULES,
  ADDONS,
  getPlan,
  getBundle,
} from "../data/pricingData";

const round2 = (n) => Math.round(n * 100) / 100;

/* "4–5 days" -> 5, "1 week" -> 7, "2–3 weeks" -> 21, "Monthly" -> 0 */
export function daysOf(timeline) {
  if (!timeline) return 0;
  const m = String(timeline).match(/(\d+)(?:\s*[–-]\s*(\d+))?\s*(day|week|month)/i);
  if (!m) return 0;
  const n = Number(m[2] || m[1]);
  const unit = m[3].toLowerCase();
  return unit === "week" ? n * 7 : unit === "month" ? n * 30 : n;
}

/* accepts { category: planId } or [planId, ...] */
const idsOf = (sel) =>
  (Array.isArray(sel) ? sel : Object.values(sel || {}))
    .map((v) => (typeof v === "string" ? v : v?.planId || v?.id))
    .filter(Boolean);

/*
 cfg = {
   bundleId: string | null,
   selection: { [category]: planId },
   qty: { [planId]: number },          // e.g. number of master packaging designs
   socialMonths: number,               // min SOCIAL_MIN_MONTHS
   addons: { [addonId]: number },      // quantity (months for websiteMaintenance)
   rush: boolean
 }
*/
export function calculateQuoteQty(cfg = {}) {
  const { bundleId = null, selection, qty = {}, addons = {}, rush = false } = cfg;
  const months = Math.max(SOCIAL_MIN_MONTHS, Math.floor(Number(cfg.socialMonths) || SOCIAL_MIN_MONTHS));

  const bundle = bundleId ? getBundle(bundleId) : null;
  const bundlePlans = bundle ? bundle.planIds.map(getPlan).filter(Boolean) : [];
  const covered = new Set(bundlePlans.map((p) => p.category));

  /* one plan per category; skip categories the bundle already covers */
  const byCategory = new Map();
  idsOf(selection).map(getPlan).filter(Boolean).forEach((p) => {
    if (!covered.has(p.category)) byCategory.set(p.category, p);
  });
  const plans = [...byCategory.values()];

  /* ── plan lines ── */
  const lines = [];
  if (bundle) {
    lines.push({ label: `Bundle: ${bundle.name}`, amount: bundle.price, bundleId: bundle.id, oneTime: true });
  }
  plans.forEach((p) => {
    if (p.category === "social") {
      lines.push({
        label: `${p.serviceName}: ${p.name} × ${months} months`,
        amount: p.price * months,
        planId: p.id,
        oneTime: false,
      });
    } else {
      const count = Math.max(1, Math.floor(Number(qty[p.id]) || 1));
      lines.push({
        label: `${p.serviceName}: ${p.name}${count > 1 ? ` × ${count}` : ""}`,
        amount: p.price * count,
        planId: p.id,
        oneTime: true,
      });
    }
  });

  /* ── add-ons (only if the matching category is in the plan) ── */
  const active = new Set([...covered, ...plans.map((p) => p.category)]);
  const addonLines = ADDONS.filter((a) => active.has(a.requires) && Number(addons[a.id]) > 0).map((a) => {
    const count = Math.floor(Number(addons[a.id]));
    const mult = a.multiplyBySocialMonths ? months : 1;
    const note = a.multiplyBySocialMonths ? ` for ${months} months` : a.askMonths ? " months" : "";
    return {
      label: `${a.name} × ${count}${note}`,
      amount: a.price * count * mult,
      addonId: a.id,
      oneTime: a.per !== "month",
    };
  });

  /* ── discount: custom plans only, on one-time project fees only ── */
  const oneTimePlanFees = lines.filter((l) => l.oneTime).reduce((s, l) => s + l.amount, 0);
  const rule = bundle ? null : DISCOUNT_RULES.find((r) => plans.length >= r.minServices);
  const discountRate = rule ? rule.rate : 0;
  const discount = Math.round(oneTimePlanFees * discountRate);

  /* ── rush: +RUSH_RATE on one-time project fees, after discount (same as calculateQuote.js) ── */
  const rushAmount = rush ? Math.round((oneTimePlanFees - discount) * RUSH_RATE) : 0;

  /* ── totals ── */
  const subtotal =
    lines.reduce((s, l) => s + l.amount, 0) + addonLines.reduce((s, l) => s + l.amount, 0);
  const totalExGst = subtotal - discount + rushAmount;
  const gst = round2(totalExGst * GST_RATE);

  return {
    isEmpty: lines.length === 0,
    lines,
    addonLines,
    timelines: [...bundlePlans, ...plans].map((p) => ({ planId: p.id, timeline: p.timeline })),
    bonus: bundle ? bundle.bonus : null,
    discount,
    discountRate,
    rushAmount,
    totalExGst,
    gst,
    totalInclGst: round2(totalExGst + gst),
  };
}