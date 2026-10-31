/* ------------------------------------------------------------------ */
/*  src/utils/calculateQuote.js                                        */
/*  Mirrors the "Custom Plan" sheet of the Creador price list.         */
/* ------------------------------------------------------------------ */
import {
  GST_RATE,
  SOCIAL_MIN_MONTHS,
  RUSH_RATE,
  DISCOUNT_RULES,
  ADDONS,
  getPlan,
  getBundle,
} from "../data/pricingData";

const round2 = (n) => Math.round(n * 100) / 100;

export const formatINR = (n) =>
  "₹" + Number(n || 0).toLocaleString("en-IN", { maximumFractionDigits: 2, minimumFractionDigits: Number.isInteger(n) ? 0 : 2 });

/* Selection shape (one plan per category):
   { brand: "logo-plus" | null, packaging: null, social: null, website: null } */
export const EMPTY_SELECTION = { brand: null, packaging: null, social: null, website: null };

/* Choosing a plan replaces any plan already chosen in the same category,
   so the customer can never be double charged. Clicking again deselects. */
export function togglePlan(selection, planId) {
  const plan = getPlan(planId);
  if (!plan) return selection;
  const same = selection[plan.category] === planId;
  return { ...selection, [plan.category]: same ? null : planId };
}

const discountRateFor = (count) => {
  const rule = DISCOUNT_RULES.find((r) => count >= r.minServices);
  return rule ? rule.rate : 0;
};

/**
 * calculateQuote
 * @param {object} input
 *  - bundleId:      string | null   (if set, bundle price replaces project fees, no extra discount)
 *  - selection:     { brand, packaging, social, website }  (custom / single-service mode)
 *  - socialMonths:  number          (min 3, applies to the social plan)
 *  - addons:        { [addonId]: quantity }   (websiteMaintenance quantity = months)
 *  - rush:          boolean
 */
export function calculateQuote({
  bundleId = null,
  selection = EMPTY_SELECTION,
  socialMonths = SOCIAL_MIN_MONTHS,
  addons = {},
  rush = false,
} = {}) {
  const lines = [];
  const bundle = bundleId ? getBundle(bundleId) : null;

  /* ---- 1. one-time project fees ---- */
  let projectFees = 0;
  let servicesCount = 0;

  if (bundle) {
    projectFees = bundle.price;
    lines.push({ label: `${bundle.name} (bundle)`, amount: bundle.price });
  } else {
    ["brand", "packaging", "website"].forEach((cat) => {
      const plan = selection[cat] ? getPlan(selection[cat]) : null;
      if (plan) {
        projectFees += plan.price;
        servicesCount += 1;
        lines.push({ label: `${plan.serviceName}: ${plan.name}`, amount: plan.price });
      }
    });
  }

  /* ---- 2. social media (monthly x months, minimum 3) ---- */
  const socialPlan = selection.social ? getPlan(selection.social) : null;
  const months = Math.max(SOCIAL_MIN_MONTHS, Number(socialMonths) || SOCIAL_MIN_MONTHS);
  let social = 0;
  if (socialPlan) {
    social = socialPlan.price * months;
    if (!bundle) servicesCount += 1; // assumption: social counts as a service for the discount tier
    lines.push({ label: `${socialPlan.name} × ${months} months`, amount: social });
  }

  /* ---- 3. discount (custom plans only, one-time fees only) ---- */
  const discountRate = bundle ? 0 : discountRateFor(servicesCount);
  const discount = Math.round(projectFees * discountRate);

  /* ---- 4. rush delivery (+25% on project fees, after discount) ---- */
  const rushAmount = rush ? Math.round((projectFees - discount) * RUSH_RATE) : 0;

  /* ---- 5. add-ons ---- */
  let addonsTotal = 0;
  const addonLines = [];
  ADDONS.forEach((a) => {
    const qty = Number(addons[a.id]) || 0;
    if (qty <= 0) return;
    const multiplier = a.multiplyBySocialMonths ? months : 1;
    const amount = a.price * qty * multiplier;
    addonsTotal += amount;
    addonLines.push({ label: `${a.name} × ${qty}${a.multiplyBySocialMonths ? ` × ${months} months` : ""}`, amount });
  });

  /* ---- 6. totals ---- */
  const totalExGst = projectFees - discount + rushAmount + social + addonsTotal;
  const gst = round2(totalExGst * GST_RATE);
  const totalInclGst = round2(totalExGst + gst);

  /* ---- timeline: project timeline labels, for display ---- */
  const chosen = bundle
    ? bundle.planIds.map(getPlan)
    : ["brand", "packaging", "website"].map((c) => (selection[c] ? getPlan(selection[c]) : null)).filter(Boolean);

  return {
    lines,
    addonLines,
    projectFees,
    servicesCount,
    discountRate,
    discount,
    rushAmount,
    social,
    socialMonths: socialPlan ? months : 0,
    addonsTotal,
    totalExGst,
    gst,
    totalInclGst,
    bonus: bundle ? bundle.bonus : null,
    timelines: chosen.map((p) => ({ name: p.name, timeline: p.timeline })),
    isEmpty: lines.length === 0,
  };
}

/* Bundle saving, for badges like "Save ₹5,999 (14%)" */
export function bundleSaving(bundle) {
  const separate = bundle.planIds.reduce((s, id) => s + getPlan(id).price, 0);
  const saving = separate - bundle.price;
  return { separate, saving, percent: Math.round((saving / separate) * 100) };
}