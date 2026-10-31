import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { LazyMotion, domAnimation, m, useReducedMotion, useSpring } from "framer-motion";

/* ------------------------------------------------------------------ */
/*  Content                                                             */
/* ------------------------------------------------------------------ */
const BRAND = "Creador Designs";

const SLIDE = {
  words: ["Design", "that", "feels", "Alive"], // last word is shown in italic
  desc: "Creador Designs partners with FMCG, Industrial, and Healthcare businesses to build brand identities, packaging, and digital presence that hold up in serious markets trusted by HAL, Hindustan Antibiotics, and the Indian Army.",
  cta: "Book a Consultation",
  ctaTo: "/contact",
  cta2: "View Our Work",
  cta2To: "/projects",
  trusted: ["HAL", "Hindustan Antibiotics", "Indian Army"],
};

/* Files live in /public (do not write "public" in the path)
   Desktop video : 1600px wide, H.264 mp4, no audio, 2-5 MB  (ffmpeg command in my reply)
   Mobile video  : 720px wide, 1-2 MB (optional: set to "" to use the desktop video everywhere)
   Poster        : first frame as .jpg, shown instantly while the video loads */
const VIDEO_SRC = "/videos/hero-small.mp4";
const VIDEO_SRC_MOBILE = "/videos/hero-mobile.mp4";
const VIDEO_POSTER = "/videos/hero-poster.jpg"; // set to "" if you don't have a poster
const VIDEO_UPLOAD_DATE = "2026-01-01"; // SEO: apni video upload date likho (YYYY-MM-DD)

const FONT_HREF =
  "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,200;0,300;1,200;1,300&family=Inter:wght@400;500;600;700&display=swap";

/* Fixed values (no Math.random) so server / client markup always matches */
const PARTICLES = [
  { s: 2, x: 8, y: 22, dx: 30, dy: -40, dur: 14, delay: 0, op: 0.35 },
  { s: 2.5, x: 36, y: 40, dx: 28, dy: 36, dur: 12, delay: 4, op: 0.3 },
  { s: 1.5, x: 52, y: 18, dx: -30, dy: 44, dur: 19, delay: 1, op: 0.22 },
  { s: 2, x: 64, y: 74, dx: 36, dy: -34, dur: 15, delay: 5, op: 0.32 },
  { s: 2, x: 88, y: 58, dx: -34, dy: -28, dur: 13, delay: 6, op: 0.3 },
  { s: 1.5, x: 94, y: 12, dx: 20, dy: 40, dur: 16, delay: 2.5, op: 0.2 },
];

/* ------------------------------------------------------------------ */
/*  Styles: ALL responsiveness lives in CSS (no resize listeners)       */
/*  mobile < 480 | large phone < 768 | tablet < 1024 | laptop+ >= 1024 */
/* ------------------------------------------------------------------ */
const CSS = `
  .ch-hero {
    --ease: cubic-bezier(0.16, 1, 0.3, 1);
    --lime: #9AE637;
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

  /* ── media ── */
  .ch-media { position: absolute; inset: 0; z-index: 0; overflow: hidden; background: #020203; }
  .ch-poster, .ch-video {
    position: absolute; inset: 0; width: 100%; height: 100%;
    object-fit: cover; object-position: center;
  }
  /* No zoom animation and no scale: a constantly scaling video is what made it laggy on desktop */
  .ch-video { opacity: 0; transition: opacity 0.8s var(--ease); backface-visibility: hidden; }
  .ch-video.is-ready { opacity: 1; }
  .ch-shade {
    position: absolute; inset: 0;
    background:
      linear-gradient(180deg, rgba(0,0,0,0.30) 0%, rgba(0,0,0,0.10) 14%, rgba(0,0,0,0.50) 38%, rgba(0,0,0,0.92) 60%, #000 100%),
      rgba(0,0,0,0.26);
  }

  /* ── particles (tablet and up) ── */
  .ch-particles { display: none; pointer-events: none; position: absolute; inset: 0; z-index: 5; overflow: hidden; }
  .ch-particle {
    position: absolute; border-radius: 50%; background: var(--ivory); opacity: 0;
    animation: chFloat var(--dur) ease-in-out var(--delay) infinite;
  }
  @keyframes chFloat {
    0%, 100% { transform: translate3d(0,0,0); opacity: calc(var(--op) * 0.3); }
    50% { transform: translate3d(var(--dx), var(--dy), 0); opacity: var(--op); }
  }

  /* ── content: one grid. Phones = stacked. Wide screens = line on top, then
        description on the LEFT, and heading words + 2 buttons on the RIGHT (bottom) ── */
  .ch-content {
    position: relative; z-index: 10;
    min-height: inherit;
    display: flex; flex-direction: column; justify-content: flex-end;
    max-width: 1440px; margin: 0 auto;
    padding: 110px clamp(18px, 5vw, 28px) calc(clamp(24px, 5vh, 40px) + env(safe-area-inset-bottom, 0px));
  }
  .ch-group {
    width: 100%;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas: "head" "line" "desc" "actions" "trust";
    row-gap: 14px;
  }
  .ch-headline {
    grid-area: head;
    margin: 0;
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-weight: 200; color: var(--ivory);
    font-size: clamp(1.7rem, calc((100vw - 64px) / 9.4), 3.2rem);
    letter-spacing: -0.02em; line-height: 1;
    overflow-wrap: break-word;
  }
  .ch-headline em { font-style: italic; font-weight: 200; }
  .ch-word { display: inline-block; }
  .ch-divider {
    grid-area: line;
    height: 1px; transform-origin: left center;
    background: linear-gradient(90deg, rgba(244,239,230,0.22) 0%, rgba(244,239,230,0.04) 100%);
  }
  .ch-desc {
    grid-area: desc;
    margin: 0; max-width: 62ch;
    color: rgba(244,239,230,0.78);
    font-size: 13px; line-height: 1.6; font-weight: 400;
  }
  .ch-actions { grid-area: actions; margin-top: 4px; }

  /* ── buttons ── */
  .ch-actions { display: grid; grid-template-columns: 1fr; gap: 10px; width: 100%; }
  .ch-actions > * { min-width: 0; }
  .ch-mag { display: block; min-width: 0; }
  .ch-ring {
    display: flex; padding: 1px; border-radius: 999px; background: var(--lime);
    box-shadow: 0 4px 14px rgba(154,230,55,0.16);
    transition: box-shadow 0.25s ease, transform 0.3s var(--ease);
  }
  .ch-ring--ghost { box-shadow: none; }
  .ch-ring-in { display: flex; flex: 1; min-width: 0; padding: 2.5px; border-radius: 999px; background: #000; }
  .ch-btn {
    flex: 1; display: flex; align-items: center; justify-content: center; gap: 6px;
    min-height: 42px; padding: 10px 16px; border-radius: 999px;
    font-family: 'Inter', system-ui, sans-serif; font-size: 13px; font-weight: 700; letter-spacing: -0.01em;
    text-decoration: none; white-space: nowrap;
    -webkit-tap-highlight-color: transparent;
    transition: background 0.22s ease, transform 0.15s ease;
  }
  .ch-btn--primary { background: var(--lime); color: #0a0a0a; }
  .ch-btn--ghost { background: #020203; color: var(--ivory); font-weight: 600; }
  .ch-btn:active { transform: scale(0.98); }
  .ch-btn:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
  .ch-arrow {
    display: grid; place-items: center; flex-shrink: 0; width: 15px; height: 15px;
    transition: transform 0.22s var(--ease);
  }
  .ch-btn--ghost .ch-arrow { color: var(--lime); }
  .ch-btn:focus-visible .ch-arrow { transform: translate(2px, -2px); }
  @media (hover: hover) {
    .ch-ring:hover { box-shadow: 0 8px 22px rgba(154,230,55,0.30); transform: scale(1.02); }
    .ch-ring--ghost:hover { box-shadow: none; }
    .ch-btn--ghost:hover { background: #111; }
    .ch-btn:hover .ch-arrow { transform: translate(2px, -2px); }
  }

  /* ── trusted-by chips (phones / large phones only) ── */
  .ch-trust {
    grid-area: trust;
    list-style: none; margin: 4px 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 6px;
  }
  .ch-trust li {
    color: #A39B8D; font-size: 10px; font-weight: 500; letter-spacing: 0.05em;
    padding: 3px 9px; border: 1px solid rgba(244,239,230,0.14); border-radius: 999px;
  }

  /* ── entrance (CSS only: content stays in the HTML, no JS needed) ── */
  .ch-reveal { opacity: 0; transform: translate3d(0, 26px, 0); animation: chIn 0.8s var(--ease) var(--d, 0s) both; }
  .ch-line { opacity: 0; transform: scaleX(0); animation: chLine 0.9s var(--ease) var(--d, 0s) both; }
  @keyframes chIn { to { opacity: 1; transform: translate3d(0,0,0); } }
  @keyframes chLine { to { opacity: 1; transform: scaleX(1); } }

  /* ── large phone: buttons side by side ── */
  @media (min-width: 480px) {
    .ch-actions { display: grid; grid-template-columns: 1fr 1fr; }
  }

  /* ── tablet (still stacked, bigger type, chips hidden) ── */
  @media (min-width: 768px) {
    .ch-content { padding: 110px clamp(24px, 4vw, 64px) clamp(32px, 5vh, 72px); }
    .ch-group { row-gap: clamp(16px, 2vw, 28px); }
    .ch-headline { font-size: clamp(2.6rem, calc((100vw - 120px) / 9.4), 4.2rem); line-height: 1; }
    .ch-desc { max-width: 440px; font-size: clamp(13px, 1vw, 15px); }
    .ch-actions { display: flex; flex-wrap: wrap; width: auto; gap: 12px; margin-top: 0; justify-self: start; }
    .ch-btn { justify-content: flex-start; gap: 8px; min-height: 40px; padding: 9px 16px 9px 18px; font-size: 13px; }
    .ch-btn--ghost { padding: 7.5px 14.5px 7.5px 16.5px; }
    .ch-arrow { width: 16px; height: 16px; }
    .ch-particles { display: block; }
    .ch-trust { display: none; }
    .ch-shade {
      background:
        linear-gradient(180deg, rgba(0,0,0,0.30) 0%, rgba(0,0,0,0.04) 16%, rgba(0,0,0,0.35) 48%, rgba(0,0,0,0.82) 68%, #000 80%, #000 100%),
        rgba(0,0,0,0.26);
    }
  }

  /* ── laptop and desktop: line on top, description LEFT, heading + buttons RIGHT ── */
  @media (min-width: 900px) {
    .ch-group {
      grid-template-columns: minmax(0, 1fr) minmax(0, clamp(380px, 44vw, 640px));
      grid-template-areas:
        "line line"
        "desc head"
        "desc actions";
      column-gap: clamp(20px, 4vw, 60px);
      align-items: end;
    }
    .ch-headline { font-size: calc(clamp(380px, 44vw, 640px) / 9.6); line-height: 1; }
    .ch-desc { max-width: 400px; }
  }
  @media (min-width: 1024px) {
    .ch-btn { padding: 10px 20px 10px 22px; }
    .ch-btn--ghost { padding: 8.5px 18.5px 8.5px 20.5px; }
  }

  /* ── short landscape screens (phones turned sideways, small laptops) ── */
  @media (max-height: 520px) and (orientation: landscape) {
    .ch-content { padding-top: 90px; }
    .ch-headline { font-size: clamp(1.7rem, 9vh, 3rem); }
  }

  /* ── reduced motion ── */
  @media (prefers-reduced-motion: reduce) {
    .ch-particle { animation: none; }
    .ch-reveal, .ch-line { animation: none; opacity: 1; transform: none; }
    .ch-ring, .ch-btn, .ch-arrow, .ch-video { transition: none; }
  }
`;

/* ------------------------------------------------------------------ */
/*  Icon                                                                */
/* ------------------------------------------------------------------ */
function ArrowUpRightIcon({ strokeWidth = 2.4 }) {
  return (
    <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M7 17L17 7M7 7h10v10"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Magnetic wrapper: only on laptops/desktops with a real mouse        */
/* ------------------------------------------------------------------ */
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
    <m.div
      ref={ref}
      className="ch-mag"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={active ? { x, y } : undefined}
    >
      {children}
    </m.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Button (real <a> link via React Router: crawlable + accessible)     */
/* ------------------------------------------------------------------ */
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

/* ------------------------------------------------------------------ */
/*  Hero                                                                */
/* ------------------------------------------------------------------ */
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

  /* Video is skipped for reduced-motion users and data-saver connections (poster stays).
     NOTE: Windows me "Animation effects" OFF ho to browser reduced-motion bolta hai
     aur video nahi chalega. Settings > Accessibility > Visual effects > Animation effects ON karo. */
  const showVideo = !reduced && !saveData && !videoFailed;

  /* pick a lighter video for phones */
  useEffect(() => {
    if (!showVideo) return;
    const phone = window.matchMedia("(max-width: 767px)").matches;
    setVideoSrc(phone && VIDEO_SRC_MOBILE ? VIDEO_SRC_MOBILE : VIDEO_SRC);
  }, [showVideo]);

  /* load fonts once (best: add the <link> tags to index.html instead) */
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

  /* play only while the hero is on screen AND the tab is visible
     (saves battery, keeps scrolling smooth). Uses refs, so no re-render on scroll. */
  useEffect(() => {
    const v = videoRef.current;
    const el = sectionRef.current;
    if (!showVideo || !v || !el) return;

    v.muted = true; // iOS / Chrome need the property, not just the attribute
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
    // phone video na mile to desktop video try karo, wo bhi na mile to poster
    if (VIDEO_SRC_MOBILE && videoSrc === VIDEO_SRC_MOBILE) setVideoSrc(VIDEO_SRC);
    else setVideoFailed(true);
  };

  /* SEO: structured data (Organization + WebSite + hero VideoObject) */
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

      {/* ── VIDEO BACKGROUND (decorative) ── */}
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

      {/* ── PARTICLES (tablet and up, CSS animated) ── */}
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

      {/* ── FOREGROUND CONTENT ── */}
      <LazyMotion features={domAnimation} strict>
        <div className="ch-content">
          <div className="ch-group">
            <h1 id="hero-title" className="ch-headline">
              {SLIDE.words.map((w, i) => (
                <span key={w}>
                  {i === lastIndex ? (
                    <em className="ch-word ch-reveal" style={{ "--d": `${0.08 + i * 0.07}s` }}>
                      {w}
                    </em>
                  ) : (
                    <span className="ch-word ch-reveal" style={{ "--d": `${0.08 + i * 0.07}s` }}>
                      {w}
                    </span>
                  )}
                  {i < lastIndex ? " " : null}
                </span>
              ))}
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