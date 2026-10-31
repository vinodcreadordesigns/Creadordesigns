import { motion, AnimatePresence } from "framer-motion";
import { useCallback, useMemo, useRef, useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { COMPANY } from "../data/content";
import { RevealText, SectionLabel } from "../components/UI";
import { fadeUp, viewport } from "../components/motion";

const PROJECT_TYPES = ["Residential", "Commercial", "Interior", "Renovation", "Other"];
// Vite: VITE_RECAPTCHA_SITE_KEY  |  Create React App: REACT_APP_RECAPTCHA_SITE_KEY
const RECAPTCHA_SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY;

/* ------------------------------------------------------------------ */
/* Small helpers                                                       */
/* ------------------------------------------------------------------ */

const Icon = ({ d, className = "h-5 w-5" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d={d} />
  </svg>
);

const ICONS = {
  mail: "M4 6h16v12H4zM4 7l8 6 8-6",
  phone:
    "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2",
  pin: "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  check: "M5 12.5l4.5 4.5L19 7.5",
  arrow: "M7 17L17 7M8 7h9v9",
};

/* Floating-label field: label sits inside, lifts on focus / when filled */
function Field({ label, error, as: Tag = "input", className = "", ...props }) {
  return (
    <div className={className}>
      <div className="relative">
        <Tag
          {...props}
          placeholder=" "
          aria-invalid={!!error}
          className={`peer w-full rounded-xl border bg-white/70 px-4 pb-2.5 pt-6 text-ink outline-none backdrop-blur transition
            focus:bg-white focus:ring-4
            ${
              error
                ? "border-red-400 focus:border-red-500 focus:ring-red-500/10"
                : "border-ink/10 hover:border-ink/30 focus:border-ink focus:ring-ink/5"
            }
            ${Tag === "textarea" ? "resize-none" : ""}`}
        />
        <label
          className="pointer-events-none absolute left-4 top-4 origin-left text-muted transition-all duration-200
            peer-placeholder-shown:top-4 peer-placeholder-shown:text-base
            peer-focus:top-2 peer-focus:text-xs peer-focus:text-ink
            peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs"
        >
          {label}
        </label>
      </div>
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            role="alert"
            className="mt-1.5 pl-1 text-sm text-red-500"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function ContactPage() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    projectType: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [captchaToken, setCaptchaToken] = useState(null);
  const recaptchaRef = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const mapSrc = useMemo(
    () => `https://www.google.com/maps?q=${encodeURIComponent(COMPANY.location || "")}&output=embed`,
    []
  );

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const validate = useCallback(() => {
    const er = {};
    if (!form.firstName.trim()) er.firstName = "Enter your first name.";
    if (!form.lastName.trim()) er.lastName = "Enter your last name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) er.email = "Enter a valid email address.";
    if (!captchaToken) er.human = "Tick the reCAPTCHA box to confirm you're human.";
    return er;
  }, [form, captchaToken]);

  const onSubmit = async (e) => {
    e.preventDefault();

    const er = validate();
    setErrors(er);
    if (Object.keys(er).length) return;

    setStatus("sending");
    try {
      // TODO: replace with your real endpoint. Your server MUST verify the token:
      // POST https://www.google.com/recaptcha/api/siteverify
      //   with secret=<YOUR_SECRET_KEY>&response=<captchaToken>
      // await fetch("/api/contact", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ ...form, captchaToken }),
      // });
      await new Promise((r) => setTimeout(r, 900));
      setStatus("sent");
    } catch {
      recaptchaRef.current?.reset();
      setCaptchaToken(null);
      setStatus("error");
    }
  };

  const info = [
    { icon: ICONS.mail, label: "Email", value: COMPANY.email, href: `mailto:${COMPANY.email}` },
    { icon: ICONS.phone, label: "Phone", value: COMPANY.phone, href: `tel:${COMPANY.phone}` },
    { icon: ICONS.pin, label: "Studio", value: COMPANY.location },
  ];

  return (
    <div className="min-h-screen bg-cream px-6 pt-40 md:px-12 md:pt-52">
      <div className="mx-auto max-w-[1600px] pb-32">
        <SectionLabel>Contact</SectionLabel>
        <RevealText
          text="Let's create something memorable together."
          className="mt-6 max-w-4xl font-display text-4xl font-extrabold leading-[1.05] tracking-tightest text-ink md:text-7xl"
        />

        <div className="mt-16 grid items-start gap-10 lg:grid-cols-[1.5fr_1fr]">
          {/* Form card */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="rounded-3xl border border-ink/5 bg-white/60 p-6 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.25)] backdrop-blur md:p-10"
          >
            {status === "sent" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="rounded-2xl bg-ink p-12 text-center text-cream"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -90 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.15, type: "spring", stiffness: 260, damping: 18 }}
                  className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-lime-400 text-ink"
                >
                  <Icon d={ICONS.check} className="h-7 w-7" />
                </motion.div>
                <h3 className="font-display text-2xl font-bold">Message sent</h3>
                <p className="mt-2 text-cream/60">We'll reply within 48 hours.</p>
              </motion.div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
                <div className="grid gap-5 md:grid-cols-2">
                  <Field label="First name" autoComplete="given-name" value={form.firstName} onChange={set("firstName")} error={errors.firstName} />
                  <Field label="Last name" autoComplete="family-name" value={form.lastName} onChange={set("lastName")} error={errors.lastName} />
                </div>

                <Field label="Email address" type="email" autoComplete="email" value={form.email} onChange={set("email")} error={errors.email} />

                {/* Project type chips */}
                <fieldset>
                  <legend className="mb-3 text-sm text-muted">Project type</legend>
                  <div className="flex flex-wrap gap-2">
                    {PROJECT_TYPES.map((t) => {
                      const active = form.projectType === t;
                      return (
                        <button
                          key={t}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setForm((f) => ({ ...f, projectType: active ? "" : t }))}
                          className={`rounded-full border px-4 py-2 text-sm transition focus-visible:ring-4 focus-visible:ring-ink/10 ${
                            active
                              ? "border-ink bg-ink text-cream"
                              : "border-ink/15 bg-white/70 text-ink hover:border-ink/40"
                          }`}
                        >
                          {t}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <Field as="textarea" rows={4} label="Tell us about your project" value={form.message} onChange={set("message")} />

                {/* Google reCAPTCHA */}
                <div>
                  {RECAPTCHA_SITE_KEY ? (
                    <ReCAPTCHA
                      ref={recaptchaRef}
                      sitekey={RECAPTCHA_SITE_KEY}
                      onChange={(token) => {
                        setCaptchaToken(token);
                        if (token) setErrors((er) => ({ ...er, human: undefined }));
                      }}
                      onExpired={() => setCaptchaToken(null)}
                      onErrored={() => setCaptchaToken(null)}
                    />
                  ) : (
                    <p className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-800">
                      reCAPTCHA site key is missing. Add VITE_RECAPTCHA_SITE_KEY to your .env file and restart the dev server.
                    </p>
                  )}
                  {errors.human && (
                    <p role="alert" className="mt-1.5 pl-1 text-sm text-red-500">
                      {errors.human}
                    </p>
                  )}
                </div>

                <motion.button
                  type="submit"
                  disabled={status === "sending"}
                  className="group relative mt-2 w-fit overflow-hidden rounded-full bg-ink px-10 py-4 font-semibold text-cream disabled:opacity-70"
                  whileHover="hover"
                  whileTap={{ scale: 0.97 }}
                  initial="rest"
                  animate="rest"
                >
                  <motion.span
                    className="absolute inset-0 bg-lime-400"
                    variants={{ rest: { x: "-100%" }, hover: { x: "0%" } }}
                    transition={{ duration: 0.4, ease: [0.65, 0, 0.35, 1] }}
                  />
                  <motion.span
                    className="relative z-10 inline-flex items-center gap-2"
                    variants={{ rest: { color: "#F5F0E8" }, hover: { color: "#1A1A1A" } }}
                    transition={{ duration: 0.3 }}
                  >
                    {status === "sending" ? "Sending…" : "Send enquiry"}
                    {status !== "sending" && (
                      <motion.span
                        variants={{ rest: { x: 0, y: 0 }, hover: { x: 4, y: -4 } }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                      >
                        <Icon d={ICONS.arrow} className="h-4 w-4" />
                      </motion.span>
                    )}
                  </motion.span>
                </motion.button>

                {status === "error" && (
                  <p role="alert" className="text-sm text-red-500">
                    Your message didn't send. Check your connection and try again.
                  </p>
                )}
              </form>
            )}
          </motion.div>

          {/* Info cards */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="flex flex-col gap-4"
          >
            {info.map(({ icon, label, value, href }) => {
              const Wrapper = href ? "a" : "div";
              return (
                <Wrapper
                  key={label}
                  href={href}
                  className="group flex items-start gap-4 rounded-2xl border border-ink/5 bg-white/60 p-5 backdrop-blur transition hover:border-ink/20 hover:bg-white"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink text-cream transition group-hover:bg-lime-400 group-hover:text-ink">
                    <Icon d={icon} />
                  </span>
                  <span>
                    <span className="block text-sm text-muted">{label}</span>
                    <span className="block break-words font-display text-lg text-ink">{value}</span>
                  </span>
                </Wrapper>
              );
            })}

            <div className="mt-2 flex flex-wrap gap-2">
              {COMPANY.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="rounded-full border border-ink/15 px-4 py-2 text-sm text-muted transition hover:border-ink hover:bg-ink hover:text-cream"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Map */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="relative mt-20 h-[420px] w-full overflow-hidden rounded-3xl border border-ink/5 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.25)] md:h-[520px]"
        >
          <iframe
            title="Studio location"
            src={mapSrc}
            width="100%"
            height="100%"
            style={{ border: 0, filter: "grayscale(0.2) contrast(1.05)" }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full"
          />
        </motion.div>
      </div>
    </div>
  );
}