import { motion, useReducedMotion } from "framer-motion";
import { useRef, useState } from "react";
import { CTA } from "../data/content";

/*
  CTA section:
  - Upar "Let's Talk" auto-scroll marquee (solid white + green outline, green arrow circles)
  - Neeche ek chhota horizontal form (desktop par ek line me, mobile par stack)
  - Marquee par click karne se form ka pehla field focus ho jata hai
  - Gap kam kiya gaya hai, form ka border hata diya gaya hai, height content ke hisaab se hai
*/

const GREEN = "#15462a";       // brand color
const GREEN_LIGHT = "#2f7d52"; // black background par outline dikhne ke liye

// Basic client-side email sanity check (defense-in-depth only —
// real validation must also happen on the backend).
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MAX_NAME_LEN = 80;
const MAX_EMAIL_LEN = 120;
const MAX_MESSAGE_LEN = 1000;

/* ---------- Marquee pieces ---------- */

function ArrowCircle() {
  return (
    <span
      className="flex h-[0.72em] w-[0.72em] shrink-0 items-center justify-center rounded-full transition-transform duration-500 group-hover:rotate-[360deg]"
      style={{ backgroundColor: GREEN }}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="#fff"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-[0.34em] w-[0.34em]"
        aria-hidden="true"
      >
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </span>
  );
}

function Pair() {
  return (
    <>
      <span className="font-display font-extrabold text-white">Let’s Talk</span>
      <ArrowCircle />
      <span
        className="font-display font-extrabold text-transparent transition-colors duration-500 group-hover:text-[#2f7d52]"
        style={{ WebkitTextStroke: `1.5px ${GREEN_LIGHT}` }}
      >
        Let’s Talk
      </span>
      <ArrowCircle />
    </>
  );
}

function Group() {
  return (
    <div className="flex shrink-0 items-center gap-[0.3em] pr-[0.3em]">
      <Pair />
      <Pair />
      <Pair />
    </div>
  );
}

/* ---------- Section ---------- */

export default function Cta({ onContact }) {
  const reduce = useReducedMotion();
  const nameRef = useRef(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    website: "", // honeypot
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [startTime] = useState(Date.now());

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((fe) => ({ ...fe, [name]: undefined }));
    }
  };

  const validate = () => {
    const errs = {};
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name) errs.name = "Name is required.";
    else if (name.length > MAX_NAME_LEN) errs.name = "Name is too long.";

    if (!email) errs.email = "Email is required.";
    else if (!EMAIL_RE.test(email)) errs.email = "Enter a valid email.";
    else if (email.length > MAX_EMAIL_LEN) errs.email = "Email is too long.";

    if (message.length > MAX_MESSAGE_LEN) errs.message = "Message is too long.";

    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    // Honeypot — hidden field bots tend to auto-fill.
    if (form.website) {
      setFormError("Submission blocked.");
      return;
    }

    // Time-trap — real users take at least a couple seconds.
    if (Date.now() - startTime < 1500) {
      setFormError("Please take a moment before submitting.");
      return;
    }

    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs);
      return;
    }

    setIsSubmitting(true);
    try {
      await onContact?.({
        name: form.name.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
      });
      setSubmitted(true);
      setForm({ name: "", email: "", message: "", website: "" });
    } catch (err) {
      setFormError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const errorList = [...Object.values(fieldErrors).filter(Boolean), formError].filter(Boolean);

  const fieldBase =
    "h-12 w-full min-w-0 rounded-none border-0 border-b border-white/30 bg-transparent px-2 text-sm text-white outline-none transition placeholder:text-white/50 focus:border-[#2f7d52] sm:text-base";

  return (
    <section
      aria-labelledby="cta-heading"
      className="relative flex w-full flex-col justify-center overflow-hidden bg-black pb-3 pt-10 md:pb-4 md:pt-14"
    >
      <h2 id="cta-heading" className="sr-only">
        Let’s talk
      </h2>

      {/* Video background (hatana ho to ye pura div delete kar do) */}
      {CTA?.video && (
        <div className="absolute inset-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="h-full w-full object-cover grayscale"
          >
            <source src={CTA.video} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/75" />
        </div>
      )}

      {/* AUTO-SCROLL MARQUEE */}
      <div className="relative z-10">
        <button
          type="button"
          onClick={() => nameRef.current?.focus()}
          aria-label="Let’s talk — jump to the contact form"
          className="group block w-full cursor-pointer overflow-hidden py-2 text-5xl leading-none sm:text-7xl md:text-8xl xl:text-9xl"
        >
          <motion.div
            aria-hidden="true"
            className="flex w-max items-center"
            animate={reduce ? undefined : { x: ["0%", "-50%"] }}
            transition={{ duration: 32, ease: "linear", repeat: Infinity }}
          >
            <Group />
            <Group />
          </motion.div>
        </button>
      </div>

      {/* HORIZONTAL FORM */}
      <div className="relative z-10 mx-auto mt-3 w-full max-w-[1200px] px-4 sm:px-6 md:mt-5">
        {submitted ? (
          <div
            role="status"
            className="py-3 text-center text-sm text-white sm:text-base"
          >
            Thanks — your message has been sent. We’ll get back to you soon.
          </div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-3 md:flex-row md:items-center md:gap-4"
          >
            <label className="sr-only" htmlFor="cta-name">Your name</label>
            <input
              ref={nameRef}
              id="cta-name"
              type="text"
              name="name"
              autoComplete="name"
              maxLength={MAX_NAME_LEN}
              value={form.name}
              onChange={handleChange}
              placeholder="Your name*"
              aria-invalid={!!fieldErrors.name}
              className={`${fieldBase} md:flex-1 ${fieldErrors.name ? "!border-red-400" : ""}`}
            />

            <label className="sr-only" htmlFor="cta-email">Email</label>
            <input
              id="cta-email"
              type="email"
              name="email"
              autoComplete="email"
              maxLength={MAX_EMAIL_LEN}
              value={form.email}
              onChange={handleChange}
              placeholder="E-mail*"
              aria-invalid={!!fieldErrors.email}
              className={`${fieldBase} md:flex-1 ${fieldErrors.email ? "!border-red-400" : ""}`}
            />

            <label className="sr-only" htmlFor="cta-message">Message</label>
            <input
              id="cta-message"
              type="text"
              name="message"
              maxLength={MAX_MESSAGE_LEN}
              value={form.message}
              onChange={handleChange}
              placeholder="Tell us about your project"
              aria-invalid={!!fieldErrors.message}
              className={`${fieldBase} md:flex-[1.6] ${fieldErrors.message ? "!border-red-400" : ""}`}
            />

            {/* Honeypot field — hidden from real users, bots often fill it */}
            <input
              type="text"
              name="website"
              value={form.website}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={!isSubmitting ? { scale: 1.03 } : {}}
              whileTap={!isSubmitting ? { scale: 0.97 } : {}}
              transition={{ type: "spring", stiffness: 400, damping: 18 }}
              className="flex h-12 shrink-0 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold text-white ring-1 ring-white/20 disabled:cursor-not-allowed disabled:opacity-60 sm:text-base"
              style={{ backgroundColor: GREEN }}
            >
              {isSubmitting ? "Sending…" : "Send Message"}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </motion.button>
          </motion.form>
        )}

        {/* Errors */}
        {errorList.length > 0 && (
          <p role="alert" className="mt-2 text-xs font-medium text-red-400 sm:text-sm">
            {errorList.join(" · ")}
          </p>
        )}

        {!submitted && (
          <p className="mt-2 text-center text-[11px] text-white/50 md:text-left">
            By submitting, you agree to our{" "}
            <a href="#" className="text-white/80 underline">Terms</a> and{" "}
            <a href="#" className="text-white/80 underline">Privacy Policy</a>.
          </p>
        )}
      </div>
    </section>
  );
}