import { useEffect, useRef } from "react";
import { useState } from "react";

// Logo file lives in /public  ->  public/logo.png = "/logo.png"
const LOGO_SRC = "/logo.png";

const MIN_MS = 900;   // kam se kam itna dikhega (flash na ho)
const MAX_MS = 2800;  // isse zyada kabhi nahi rukega
const EXIT_MS = 900;  // curtain uthne ka time

/* Asli loading ka wait: page load + fonts + logo decode */
function waitForReady() {
  const tasks = [];

  if (document.readyState !== "complete") {
    tasks.push(
      new Promise((res) => window.addEventListener("load", res, { once: true }))
    );
  }
  if (document.fonts?.ready) {
    tasks.push(document.fonts.ready.catch(() => {}));
  }

  const img = new Image();
  img.src = LOGO_SRC;
  tasks.push(img.decode ? img.decode().catch(() => {}) : Promise.resolve());

  return Promise.all(tasks);
}

export default function Preloader({ onDone }) {
  const [leaving, setLeaving] = useState(false);

  // callback ref me: parent inline function bheje to bhi timer reset nahi hoga
  const doneRef = useRef(onDone);
  useEffect(() => {
    doneRef.current = onDone;
  }, [onDone]);

  // preloader ke time scroll lock
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    let finished = false;
    let minTimer;
    let doneTimer;

    const finish = () => {
      if (finished) return;
      finished = true;
      // next frame par exit shuru, taaki heavy kaam frame ke beech na atke
      requestAnimationFrame(() => {
        setLeaving(true);
        doneTimer = setTimeout(() => doneRef.current?.(), EXIT_MS + 80);
      });
    };

    const start = performance.now();
    const maxTimer = setTimeout(finish, MAX_MS);

    waitForReady().then(() => {
      const wait = Math.max(0, MIN_MS - (performance.now() - start));
      minTimer = setTimeout(finish, wait);
    });

    return () => {
      finished = true;
      clearTimeout(maxTimer);
      clearTimeout(minTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  return (
    <div
      className={`pl-root fixed inset-0 z-[100] bg-ink text-cream ${leaving ? "pl-leaving" : ""}`}
      aria-hidden="true"
    >
      <style>{`
        .pl-root {
          will-change: transform;
          transform: translate3d(0,0,0);
          transition: transform ${EXIT_MS}ms cubic-bezier(0.76, 0, 0.24, 1);
        }
        .pl-root.pl-leaving {
          transform: translate3d(0, calc(-100% - 12vw), 0);
        }

        /* niche ka curve: same ink color, curtain ke saath hi chalta hai */
        .pl-curve {
          position: absolute;
          left: 0; right: 0; top: 100%;
          height: 8vw;
          border-radius: 0 0 50% 50% / 0 0 100% 100%;
        }

        .pl-inner { transition: opacity 0.35s ease, transform 0.5s ease; }
        .pl-leaving .pl-inner { opacity: 0; transform: translate3d(0,-20px,0); }

        .pl-ring { will-change: transform; transform: translateZ(0); backface-visibility: hidden; }
        .pl-ring-1 { animation: pl-spin 2.6s linear infinite; }
        .pl-ring-2 { animation: pl-spin 4.2s linear infinite reverse; }

        .pl-logo  { animation: pl-pop 0.7s cubic-bezier(0.22,1,0.36,1) both; will-change: transform, opacity; }
        .pl-pulse { animation: pl-pulse 2.2s ease-in-out infinite; will-change: transform, opacity; }
        .pl-title { animation: pl-rise 0.8s cubic-bezier(0.22,1,0.36,1) 0.15s both; }
        .pl-bar   { animation: pl-sweep 1s ease-in-out infinite; will-change: transform; }

        @keyframes pl-spin { to { transform: rotate(360deg); } }
        @keyframes pl-pop {
          from { opacity: 0; transform: scale(0.8); }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes pl-pulse {
          0%,100% { opacity: 0.5; transform: scale(0.95); }
          50%     { opacity: 1;   transform: scale(1.05); }
        }
        @keyframes pl-rise {
          from { opacity: 0; transform: translate3d(0,14px,0); }
          to   { opacity: 1; transform: translate3d(0,0,0); }
        }
        @keyframes pl-sweep {
          0%   { transform: translate3d(-100%,0,0); }
          100% { transform: translate3d(300%,0,0); }
        }

        @media (prefers-reduced-motion: reduce) {
          .pl-ring, .pl-logo, .pl-pulse, .pl-title, .pl-bar { animation: none !important; }
          .pl-root { transition-duration: 1ms; }
        }
      `}</style>

      <div className="pl-curve bg-ink" aria-hidden="true" />

      <div className="pl-inner flex h-full flex-col justify-between px-6 py-8 md:px-12 md:py-12">
        <div className="flex items-center justify-between">
          <span className="pl-title font-display text-lg font-bold tracking-tight">
            Creador Designs®
          </span>
        </div>

        {/* centered logo loader */}
        <div className="flex flex-1 items-center justify-center">
          <div className="relative flex h-40 w-40 items-center justify-center sm:h-48 sm:w-48 md:h-56 md:w-56">
            {/* soft glow */}
            <div
              className="pl-pulse absolute inset-0 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0) 65%)",
              }}
            />

            {/* outer dashed ring */}
            <svg
              className="pl-ring pl-ring-1 absolute inset-0 h-full w-full text-cream/25"
              viewBox="0 0 100 100"
            >
              <circle
                cx="50" cy="50" r="47"
                fill="none" stroke="currentColor" strokeWidth="1.5"
                strokeDasharray="6 10" strokeLinecap="round"
              />
            </svg>

            {/* inner ring, ulti direction me */}
            <svg
              className="pl-ring pl-ring-2 absolute inset-0 h-full w-full text-cream/10"
              viewBox="0 0 100 100"
            >
              <circle
                cx="50" cy="50" r="38"
                fill="none" stroke="currentColor" strokeWidth="1"
                strokeDasharray="2 6" strokeLinecap="round"
              />
            </svg>

            <img
              src={LOGO_SRC}
              alt=""
              width={128}
              height={128}
              decoding="async"
              fetchPriority="high"
              className="pl-logo relative z-10 h-24 w-24 object-contain sm:h-28 sm:w-28 md:h-32 md:w-32"
            />
          </div>
        </div>

        {/* progress bar */}
        <div className="h-[2px] w-full overflow-hidden bg-cream/15">
          <div className="pl-bar h-full w-1/3 bg-cream" />
        </div>
      </div>
    </div>
  );
}