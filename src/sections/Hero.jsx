import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { LazyMotion, domAnimation, m, useReducedMotion, useSpring } from "framer-motion";

const BRAND = "Creador Designs";

const SLIDE = {
  words: ["Design", "that", "feels", "Alive"], // sab words ek hi font style me
  desc: "Creador Designs partners with FMCG, Industrial, and Healthcare businesses to build brand identities, packaging, and digital presence that hold up in serious markets trusted by HAL, Hindustan Antibiotics, and the Indian Army.",
  cta: "Book a Consultation",
  ctaTo: "/contact",
  cta2: "View Our Work",
  cta2To: "/projects",
  trusted: ["HAL", "Hindustan Antibiotics", "Indian Army"],
};

/* Files live in /public (do not write "public" in the path) */
const VIDEO_SRC = "/videos/hero-small.mp4";
const VIDEO_SRC_MOBILE = "/videos/hero-mobile.mp4";
const VIDEO_POSTER = "/videos/hero-poster.jpg"; // set to "" if you don't have a poster
const VIDEO_UPLOAD_DATE = "2026-01-01";

const FONT_HREF =
  "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,200;0,300;1,200;1,300&family=Inter:wght@400;500;600;700&display=swap";

const PARTICLES = [
  { s: 2, x: 8, y: 22, dx: 30, dy: -40, dur: 14, delay: 0, op: 0.35 },
  { s: 2.5, x: 36, y: 40, dx: 28, dy: 36, dur: 12, delay: 4, op: 0.3 },
  { s: 1.5, x: 52, y: 18, dx: -30, dy: 44, dur: 19, delay: 1, op: 0.22 },
  { s: 2, x: 64, y: 74, dx: 36, dy: -34, dur: 15, delay: 5, op: 0.32 },
  { s: 2, x: 88, y: 58, dx: -34, dy: -28, dur: 13, delay: 6, op: 0.3 },
  { s: 1.5, x: 94, y: 12, dx: 20, dy: 40, dur: 16, delay: 2.5, op: 0.2 },
];

/* --green = logo ke deer ka color. Text hamesha left aligned. */
const CSS = `
  .ch-hero {
    --ease: cubic-bezier(0.16, 1, 0.3, 1);
    --green: #15462a;
    --ivory: #F4EFE6;
    position: relative;
    width: calc(100% - 24px);
    min-height: 580px;
    min-height: max(580px, calc(100vh - 24px));
    min-height: max(580px, calc(100dvh - 24px));
    margin: 12px auto;
    border-radius: clamp(20px, 2.4vw, 32px);
    overflow: hidden;
    contain: paint;
    background: #020203;
    font-family: 'Inter', system-ui, sans-serif;
    isolation: isolate;
    box-sizing: border-box;
  }
  .ch-hero *, .ch-hero *::before, .ch-hero *::after { box-sizing: border-box; }

  /* media */
  .ch-media { position: absolute; inset: 0; z-index: 0; overflow: hidden; background: #020203; }
  .ch-poster, .ch-video {
    position: absolute; inset: 0; width: 100%; height: 100%;
    object-fit: cover; object-position: center;
  }
  .ch-video { opacity: 0; transition: opacity 0.8s var(--ease); backface-visibility: hidden; }
  .ch-video.is-ready { opacity: 1; }

  /* text ke peeche water glass blur */
  .ch-shade {
    position: absolute; left: 0; right: 0; bottom: 0; top: 50%;
    overflow: hidden;
    background: linear-gradient(180deg,
      rgba(255,255,255,0) 0%,
      rgba(255,255,255,0.48) 40%,
      rgba(255,255,255,0.82) 100%);
    -webkit-backdrop-filter: blur(22px) saturate(170%) brightness(1.08);
    backdrop-filter: blur(22px) saturate(170%) brightness(1.08);
    -webkit-mask-image: linear-gradient(180deg, transparent 0%, #000 40%);
    mask-image: linear-gradient(180deg, transparent 0%, #000 40%);
  }

  /* paani jaisi hilti hui chamak */
  .ch-shade::before, .ch-shade::after {
    content: ""; position: absolute; inset: -30%; pointer-events: none;
    background:
      radial-gradient(ellipse 22% 9% at 20% 45%, rgba(255,255,255,0.75), transparent 70%),
      radial-gradient(ellipse 28% 8% at 65% 60%, rgba(190,230,215,0.55), transparent 70%),
      radial-gradient(ellipse 18% 10% at 85% 40%, rgba(255,255,255,0.65), transparent 70%),
      radial-gradient(ellipse 30% 7% at 40% 72%, rgba(255,255,255,0.6), transparent 70%);
    animation: chWater 9s ease-in-out infinite alternate;
  }
  .ch-shade::after { opacity: 0.7; animation-duration: 13s; animation-direction: alternate-reverse; }

  @keyframes chWater {
    from { transform: translate3d(-6%, -2%, 0) scale(1); }
    to   { transform: translate3d(6%, 3%, 0) scale(1.08); }
  }

  @media (max-width: 899px) { .ch-shade { top: 35%; } }

  /* particles (tablet and up) */
  .ch-particles { display: none; pointer-events: none; position: absolute; inset: 0; z-index: 5; overflow: hidden; }
  .ch-particle {
    position: absolute; border-radius: 50%; background: var(--ivory); opacity: 0;
    animation: chFloat var(--dur) ease-in-out var(--delay) infinite;
  }
  @keyframes chFloat {
    0%, 100% { transform: translate3d(0,0,0); opacity: calc(var(--op) * 0.3); }
    50% { transform: translate3d(var(--dx), var(--dy), 0); opacity: var(--op); }
  }

  /* content: ek hi column, sab left */
  .ch-content {
    position: relative; z-index: 10;
    min-height: inherit;
    display: flex; flex-direction: column; justify-content: flex-end;
    max-width: 1440px; margin: 0 auto;
    padding: 110px clamp(18px, 5vw, 28px) calc(clamp(24px, 5vh, 40px) + env(safe-area-inset-bottom, 0px));
  }
  .ch-group {
    width: 100%; max-width: 640px;
    display: flex; flex-direction: column; align-items: flex-start;
    gap: 14px; text-align: left;
  }
  .ch-headline {
    margin: 0;
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-weight: 300; color: var(--green);
    font-size: clamp(1.7rem, calc((100vw - 64px) / 9.4), 3.2rem);
    letter-spacing: -0.02em; line-height: 1;
    overflow-wrap: break-word;
  }
  .ch-headline em { font-style: normal; font-weight: 300; }
  .ch-word { display: inline-block; }
  .ch-divider {
    width: 100%; height: 1px; transform-origin: left center;
    background: linear-gradient(90deg, rgba(21,70,42,0.45), rgba(21,70,42,0.06));
  }
  .ch-desc {
    margin: 0; max-width: 560px;
    color: #222;
    font-size: 13px; line-height: 1.6; font-weight: 500;
  }

  /* buttons */
  .ch-actions { margin-top: 4px; display: grid; grid-template-columns: 1fr; gap: 10px; width: 100%; }
  .ch-actions > * { min-width: 0; }
  .ch-mag { display: block; min-width: 0; }
  .ch-ring {
    display: flex; padding: 1px; border-radius: 999px; background: var(--green);
    box-shadow: 0 4px 14px rgba(21,70,42,0.22);
    transition: box-shadow 0.25s ease, transform 0.3s var(--ease);
  }
  .ch-ring--ghost { box-shadow: none; }
  .ch-ring-in { display: flex; flex: 1; min-width: 0; padding: 2.5px; border-radius: 999px; background: rgba(255,255,255,0.6); }
  .ch-btn {
    flex: 1; display: flex; align-items: center; justify-content: center; gap: 6px;
    min-height: 42px; padding: 10px 16px; border-radius: 999px;
    font-size: 13px; font-weight: 700; letter-spacing: -0.01em;
    text-decoration: none; white-space: nowrap;
    -webkit-tap-highlight-color: transparent;
    transition: background 0.22s ease, transform 0.15s ease;
  }
  .ch-btn--primary { background: var(--green); color: #fff; }
  .ch-btn--ghost { background: rgba(255,255,255,0.7); color: var(--green); font-weight: 600; }
  .ch-btn:active { transform: scale(0.98); }
  .ch-btn:focus-visible { outline: 2px solid #111; outline-offset: 3px; }
  .ch-arrow {
    display: grid; place-items: center; flex-shrink: 0; width: 15px; height: 15px;
    transition: transform 0.22s var(--ease);
  }
  .ch-btn:focus-visible .ch-arrow { transform: translate(2px, -2px); }
  @media (hover: hover) {
    .ch-ring:hover { box-shadow: 0 8px 22px rgba(21,70,42,0.35); transform: scale(1.02); }
    .ch-ring--ghost:hover { box-shadow: none; }
    .ch-btn--ghost:hover { background: #fff; }
    .ch-btn:hover .ch-arrow { transform: translate(2px, -2px); }
  }

  /* trusted-by chips (phones only) */
  .ch-trust { list-style: none; margin: 4px 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 6px; }
  .ch-trust li {
    color: #333; font-size: 10px; font-weight: 500; letter-spacing: 0.05em;
    padding: 3px 9px; border: 1px solid rgba(0,0,0,0.20); border-radius: 999px;
  }

  /* entrance */
  .ch-reveal { opacity: 0; transform: translate3d(0, 26px, 0); animation: chIn 0.8s var(--ease) var(--d, 0s) both; }
  .ch-line { opacity: 0; transform: scaleX(0); animation: chLine 0.9s var(--ease) var(--d, 0s) both; }
  @keyframes chIn { to { opacity: 1; transform: translate3d(0,0,0); } }
  @keyframes chLine { to { opacity: 1; transform: scaleX(1); } }

  @media (min-width: 480px) {
    .ch-actions { grid-template-columns: 1fr 1fr; }
  }

  @media (min-width: 768px) {
    .ch-content { padding: 110px clamp(24px, 4vw, 64px) clamp(32px, 5vh, 72px); }
    .ch-group { gap: 18px; }
    .ch-headline { font-size: clamp(2.8rem, 4.6vw, 4.2rem); }
    .ch-desc { font-size: clamp(13px, 1vw, 15px); }
    .ch-actions { display: flex; flex-wrap: wrap; width: auto; gap: 12px; margin-top: 0; }
    .ch-btn { justify-content: flex-start; gap: 8px; min-height: 40px; padding: 9px 16px 9px 18px; }
    .ch-btn--ghost { padding: 7.5px 14.5px 7.5px 16.5px; }
    .ch-arrow { width: 16px; height: 16px; }
    .ch-particles { display: block; }
    .ch-trust { display: none; }
  }

  @media (min-width: 1024px) {
    .ch-btn { padding: 10px 20px 10px 22px; }
    .ch-btn--ghost { padding: 8.5px 18.5px 8.5px 20.5px; }
  }

  /* desktop: left me text + buttons, right me heading ek row me */
  @media (min-width: 900px) {
    .ch-group {
      max-width: none;
      display: grid;
      grid-template-columns: minmax(0, 420px) minmax(0, 1fr);
      grid-template-areas:
        "line line"
        "desc head"
        "actions head";
      column-gap: 40px;
      align-items: end;
    }
    .ch-divider { grid-area: line; }
    .ch-desc { grid-area: desc; }
    .ch-actions { grid-area: actions; }
    .ch-headline {
      grid-area: head;
      justify-self: end;
      white-space: nowrap;
      font-size: clamp(2.4rem, calc((min(100vw, 1440px) - 500px) / 10), 5.4rem);
    }
  }

  @media (max-height: 520px) and (orientation: landscape) {
    .ch-content { padding-top: 90px; }
    .ch-headline { font-size: clamp(1.7rem, 9vh, 3rem); }
  }

  @media (prefers-reduced-motion: reduce) {
    .ch-particle, .ch-shade::before, .ch-shade::after { animation: none; }
    .ch-reveal, .ch-line { animation: none; opacity: 1; transform: none; }
    .ch-ring, .ch-btn, .ch-arrow, .ch-video { transition: none; }
  }
`;

function ArrowUpRightIcon({ strokeWidth = 2.4 }) {
  return (
    <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M7 17L17 7M7 7h10v10" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* Magnetic wrapper: only with a real mouse on laptop/desktop */
function Magnetic({ children, strength = 0.35 }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const x = useSpring(0, { stiffness: 220, damping: 22, mass: 0.4 });
  const y = useSpring(0, { stiffness: 220, damping: 22, mass: 0.4 });

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener?.("change", update);
    return () => mq.removeEventListener?.("change", update);
  }, []);

  const active = enabled && !reduced;

  const onMove = (e) => {
    if (!active || e.pointerType !== "mouse") return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <m.div ref={ref} className="ch-mag" onPointerMove={onMove} onPointerLeave={onLeave} style={active ? { x, y } : undefined}>
      {children}
    </m.div>
  );
}

function CtaButton({ to, variant = "primary", delay = 0.5, children }) {
  const ghost = variant === "ghost";
  return (
    <div className="ch-reveal" style={{ "--d": `${delay}s` }}>
      <Magnetic>
        <div className={"ch-ring" + (ghost ? " ch-ring--ghost" : "")}>
          <div className="ch-ring-in">
            <Link to={to} className={"ch-btn " + (ghost ? "ch-btn--ghost" : "ch-btn--primary")}>
              <span>{children}</span>
              <span className="ch-arrow">
                <ArrowUpRightIcon strokeWidth={ghost ? 2.4 : 2.6} />
              </span>
            </Link>
          </div>
        </div>
      </Magnetic>
    </div>
  );
}

export default function CinematicHero() {
  const reduced = useReducedMotion();
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [videoReady, setVideoReady] = useState(false);
  const [videoSrc, setVideoSrc] = useState("");
  const [videoFailed, setVideoFailed] = useState(false);
  const [posterOk, setPosterOk] = useState(Boolean(VIDEO_POSTER));
  const [saveData] = useState(() =>
    typeof navigator === "undefined" ? false : Boolean(navigator.connection?.saveData)
  );

  /* Windows me "Animation effects" OFF ho to video nahi chalega (reduced motion) */
  const showVideo = !reduced && !saveData && !videoFailed;

  useEffect(() => {
    if (!showVideo) return;
    const phone = window.matchMedia("(max-width: 767px)").matches;
    setVideoSrc(phone && VIDEO_SRC_MOBILE ? VIDEO_SRC_MOBILE : VIDEO_SRC);
  }, [showVideo]);

  useEffect(() => {
    if (document.getElementById("creador-hero-fonts")) return;
    const pre1 = document.createElement("link");
    pre1.rel = "preconnect";
    pre1.href = "https://fonts.googleapis.com";
    const pre2 = document.createElement("link");
    pre2.rel = "preconnect";
    pre2.href = "https://fonts.gstatic.com";
    pre2.crossOrigin = "anonymous";
    const css = document.createElement("link");
    css.id = "creador-hero-fonts";
    css.rel = "stylesheet";
    css.href = FONT_HREF;
    document.head.append(pre1, pre2, css);
  }, []);

  /* play only while on screen and tab visible */
  useEffect(() => {
    const v = videoRef.current;
    const el = sectionRef.current;
    if (!showVideo || !v || !el) return;

    v.muted = true;
    v.defaultMuted = true;

    let visible = true;
    const sync = () => {
      if (visible && !document.hidden) v.play().catch(() => {});
      else v.pause();
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { threshold: 0.05 }
    );
    io.observe(el);
    document.addEventListener("visibilitychange", sync);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [showVideo, videoSrc]);

  const handleVideoError = () => {
    if (VIDEO_SRC_MOBILE && videoSrc === VIDEO_SRC_MOBILE) setVideoSrc(VIDEO_SRC);
    else setVideoFailed(true);
  };

  /* SEO structured data */
  const jsonLd = useMemo(() => {
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    const abs = (p) => (origin ? `${origin}${p}` : p);

    const graph = [
      {
        "@type": "Organization",
        "@id": `${origin}/#organization`,
        name: BRAND,
        url: origin || undefined,
        logo: abs("/logo.png"),
        description: SLIDE.desc,
      },
      {
        "@type": "WebSite",
        "@id": `${origin}/#website`,
        url: origin || undefined,
        name: BRAND,
        publisher: { "@id": `${origin}/#organization` },
      },
    ];

    if (VIDEO_POSTER) {
      graph.push({
        "@type": "VideoObject",
        name: `${BRAND} showreel`,
        description: "Brand identity, packaging and digital design work by Creador Designs.",
        thumbnailUrl: abs(VIDEO_POSTER),
        contentUrl: abs(VIDEO_SRC),
        uploadDate: VIDEO_UPLOAD_DATE,
      });
    }

    return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  }, []);

  const lastIndex = SLIDE.words.length - 1;

  return (
    <section ref={sectionRef} className="ch-hero" aria-labelledby="hero-title">
      <style>{CSS}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />

      <div className="ch-media" aria-hidden="true">
        {posterOk && (
          <img
            className="ch-poster"
            src={VIDEO_POSTER}
            alt=""
            width={1920}
            height={1080}
            decoding="async"
            fetchPriority="high"
            onError={() => setPosterOk(false)}
          />
        )}
        {showVideo && videoSrc && (
          <video
            ref={videoRef}
            key={videoSrc}
            className={"ch-video" + (videoReady ? " is-ready" : "")}
            src={videoSrc}
            poster={posterOk ? VIDEO_POSTER : undefined}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            disableRemotePlayback
            tabIndex={-1}
            onPlaying={() => setVideoReady(true)}
            onError={handleVideoError}
          />
        )}
        <div className="ch-shade" />
      </div>

      {!reduced && (
        <div className="ch-particles" aria-hidden="true">
          {PARTICLES.map((p, i) => (
            <span
              key={i}
              className="ch-particle"
              style={{
                width: p.s,
                height: p.s,
                left: `${p.x}%`,
                top: `${p.y}%`,
                "--dx": `${p.dx}px`,
                "--dy": `${p.dy}px`,
                "--dur": `${p.dur}s`,
                "--delay": `${p.delay}s`,
                "--op": p.op,
              }}
            />
          ))}
        </div>
      )}

      <LazyMotion features={domAnimation} strict>
        <div className="ch-content">
          <div className="ch-group">
            <h1 id="hero-title" className="ch-headline">
              {SLIDE.words.map((w, i) => {
                const Tag = i === lastIndex ? "em" : "span";
                return (
                  <span key={w}>
                    <Tag className="ch-word ch-reveal" style={{ "--d": `${0.08 + i * 0.07}s` }}>
                      {w}
                    </Tag>
                    {i < lastIndex ? " " : null}
                  </span>
                );
              })}
            </h1>

            <div className="ch-divider ch-line" style={{ "--d": "0.3s" }} aria-hidden="true" />

            <p className="ch-desc ch-reveal" style={{ "--d": "0.4s" }}>
              {SLIDE.desc}
            </p>

            <div className="ch-actions">
              <CtaButton to={SLIDE.ctaTo} variant="primary" delay={0.52}>
                {SLIDE.cta}
              </CtaButton>
              <CtaButton to={SLIDE.cta2To} variant="ghost" delay={0.6}>
                {SLIDE.cta2}
              </CtaButton>
            </div>

            <ul className="ch-trust ch-reveal" style={{ "--d": "0.75s" }} aria-label="Trusted by">
              {SLIDE.trusted.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        </div>
      </LazyMotion>
    </section>
  );
}