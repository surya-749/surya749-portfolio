"use client";

import { useEffect, useRef, useState } from "react";
import Shuffle from "./Shuffle";

function easeOutExpo(t: number) { return t === 1 ? 1 : 1 - Math.pow(2, -10 * t); }
function slice(p: number, from: number, to: number) {
  return Math.min(Math.max((p - from) / (to - from), 0), 1);
}

const SUBTITLE = "WEB DEVELOPER  •  OPEN SOURCE CONTRIBUTOR  •  VIT SCHOLAR";
const SCROLL_HEIGHT = 4.0;

export default function HeroSection() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [pinStyle, setPinStyle] = useState<React.CSSProperties>({
    position: "fixed", top: 0, left: 0, width: "100%", height: "100vh",
  });

  useEffect(() => {
    const update = () => {
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      const p = Math.min(Math.max(-rect.top / scrollable, 0), 1);
      setProgress(p);

      if (rect.top > 0) {
        setPinStyle({ position: "absolute", top: 0, left: 0, width: "100%", height: "100vh" });
      } else if (rect.bottom < window.innerHeight) {
        setPinStyle({ position: "absolute", bottom: 0, left: 0, width: "100%", height: "100vh" });
      } else {
        setPinStyle({ position: "fixed", top: 0, left: 0, width: "100%", height: "100vh" });
      }
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);

  // 1. Photo appears first (0% -> 25%)
  const photoP = easeOutExpo(slice(progress, 0.0, 0.25));

  // 2. Text appears over photo (25% -> 45%)
  const textP = easeOutExpo(slice(progress, 0.25, 0.45));

  // 3. Subtitle types out (45% -> 65%)
  const subRaw = slice(progress, 0.45, 0.65);
  const charsVisible = Math.floor(subRaw * (SUBTITLE.length + 8));

  // 4. Scroll Cue (60% -> 75%)
  const cueP = easeOutExpo(slice(progress, 0.60, 0.75));

  // 5. Initial Scroll Down Indicator (0% -> 5%)
  const initialCueOpacity = 1 - slice(progress, 0.0, 0.05);

  // Exit (88% -> 100%)
  const exitP = slice(progress, 0.88, 1.0);

  return (
    <div ref={wrapRef} style={{ height: `${SCROLL_HEIGHT * 100}vh`, position: "relative" }}>
      <div
        style={{
          ...pinStyle,
          backgroundColor: "#000000",
          overflow: "hidden",
          zIndex: 10,
          opacity: 1 - exitP,
          transform: `translateY(${exitP * -60}px)`,
        }}
      >
        {/* ── Initial Scroll Down Cue ────────────────────────────── */}
        <div 
          className="absolute inset-0 z-50 flex flex-col items-center justify-center pointer-events-none"
          style={{ 
            opacity: initialCueOpacity,
            display: initialCueOpacity > 0 ? "flex" : "none" 
          }}
        >
          <div className="flex flex-col items-center gap-6 opacity-70">
            <Shuffle
              text="SCROLL DOWN"
              className="font-pixel text-xl sm:text-3xl text-white tracking-widest drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]"
              shuffleDirection="down"
              duration={0.5}
              stagger={0.05}
              tag="span"
              textAlign="center"
            />
            <div className="w-[1px] h-16 sm:h-24 bg-gradient-to-b from-[#eaddcf]/60 to-transparent animate-pulse" />
          </div>
        </div>

        {/* ── Portrait Reveal (Appears First) ────────────────────── */}
        <div
          className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none"
          style={{
            opacity: photoP,
            transform: `scale(${1.1 - photoP * 0.1})`, // cinematic slight zoom out
            filter: "grayscale(1) contrast(1.1)", 
          }}
        >
          <img
            alt="Operative"
            src="/hero_portrait_pureblack.jpg"
            className="h-full w-auto max-w-full object-contain object-center"
            style={{ mixBlendMode: "lighten" }} // Ensures any remaining near-black pixels perfectly blend
          />
        </div>

        {/* ── Top Nav ────────────────────────────────────────────── */}
        <header
          className="absolute top-0 left-0 right-0 z-30 px-8 py-8 flex justify-between items-center"
          style={{ opacity: photoP * 0.5 }}
        >
          <div className="font-space text-[10px] tracking-[0.35em] uppercase font-bold text-[#e8e3dc]/40">
            [SURYA_PORTFOLIO]
          </div>
          <div className="font-jetbrains text-[10px] text-[#e8e3dc]/20">v.1.0.4</div>
        </header>

        {/* ── NODE 77 Negative Inversion Text (Appears Second) ───── */}
        <div 
          className="absolute inset-0 z-20 flex flex-col items-center justify-center pointer-events-none select-none"
          style={{ 
            // This is the magic for negative text!
            mixBlendMode: "difference",
            color: "white" 
          }}
        >
          <div className="flex flex-col items-center justify-center">
            <span
              className="font-anton uppercase leading-none block"
              style={{
                fontSize: "clamp(6rem, 22vw, 26rem)", // Increased size since it's a single short word
                opacity: textP,
                transform: `scale(${0.8 + textP * 0.2}) translateY(${(1 - textP) * 40}px)`,
                letterSpacing: "0.02em"
              }}
            >
              SURYA
            </span>
          </div>

          <div
            className="mt-4 mb-3"
            style={{
              height: "2px",
              background: "white",
              width: `${textP * 100}%`,
              maxWidth: "500px",
              opacity: textP,
            }}
          />

          <div
            className="font-space uppercase"
            style={{
              fontSize: "clamp(8px, 1.2vw, 13px)",
              letterSpacing: "0.4em",
              opacity: subRaw > 0.05 ? 1 : 0,
            }}
          >
            {SUBTITLE.slice(0, Math.min(charsVisible, SUBTITLE.length))}
            {charsVisible < SUBTITLE.length && charsVisible > 0 && (
              <span
                className="inline-block w-px bg-white ml-0.5 align-middle"
                style={{ height: "0.9em", animation: "cursorBlink 0.8s step-end infinite" }}
              />
            )}
          </div>
        </div>

        {/* ── Scroll cue ────────────────────────────────────────── */}
        <div
          className="absolute bottom-8 left-0 right-0 z-30 flex justify-center"
          style={{ opacity: cueP * (1 - slice(progress, 0.78, 0.9)) }}
        >
          <div className="flex flex-col items-center gap-3">
            <span className="font-space text-[8px] tracking-[0.55em] uppercase text-white/30">
              Scroll for Intel
            </span>
            <div className="flex flex-col items-center gap-[4px]">
              {[0, 1, 2, 3].map(i => (
                <div key={i} style={{
                  width: 1,
                  height: i % 2 === 0 ? 4 : 6,
                  backgroundColor: "rgba(255,255,255,0.4)",
                  borderRadius: 999,
                  animation: "scrollDash 1.5s ease-in-out infinite",
                  animationDelay: `${i * 0.14}s`,
                }} />
              ))}
            </div>
          </div>
        </div>

        {/* Film grain */}
        <div className="absolute inset-0 z-40 pointer-events-none mix-blend-screen" style={{
          opacity: 0.03,
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }} />
      </div>

      <style>{`
        @keyframes cursorBlink {
          0%, 100% { opacity: 1; } 50% { opacity: 0; }
        }
        @keyframes scrollDash {
          0%, 100% { opacity: 0.2; transform: scaleY(0.7); }
          50%       { opacity: 0.8; transform: scaleY(1.5); }
        }
      `}</style>
    </div>
  );
}
