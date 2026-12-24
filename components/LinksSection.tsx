"use client";

import { useEffect, useRef, useState } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@!%&*█▓▒░";

function ScrambleText({ text, active }: { text: string; active: boolean }) {
  const [display, setDisplay] = useState(() => "█".repeat(text.length));
  const rafRef = useRef<number | null>(null);
  const iter = useRef(0);
  useEffect(() => {
    if (!active) return;
    iter.current = 0;
    const run = () => {
      iter.current += 0.5;
      setDisplay(text.split("").map((c, i) =>
        i < iter.current ? c : CHARS[Math.floor(Math.random() * CHARS.length)]
      ).join(""));
      if (iter.current < text.length + 6) rafRef.current = requestAnimationFrame(run);
    };
    rafRef.current = requestAnimationFrame(run);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [active, text]);
  return <>{display}</>;
}

const LINKS = [
  {
    id: "linkedin", label: "LINKEDIN", subtitle: "PROFESSIONAL REGISTRY", url: "https://www.linkedin.com/in/surya-r008",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    id: "email", label: "EMAIL", subtitle: "DIRECT COMMUNICATION", url: "mailto:ravindransurya2008@gmail.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M12 12.713l11.985-8.71c-.096-1.127-1.026-2.003-2.185-2.003H2.2c-1.16 0-2.089.876-2.185 2.003L12 12.713zm0 2.574L0 6.577v13.223c0 1.215.985 2.2 2.2 2.2h19.6c1.215 0 2.2-.985 2.2-2.2V6.577l-12 8.71z"/>
      </svg>
    ),
  },
  {
    id: "portfolio", label: "PORTFOLIO", subtitle: "PRIMARY INTERFACE", url: "https://doortosurya.vercel.app/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm1.096 17.587l-4.708-2.615c-.417-.23-.742-.782-.722-1.226l.16-3.41 1.785.992-.093 1.996 2.378 1.32.184-2.483 1.583.88-.305 4.09-1.222.686-.14-.23zm3.72-2.698l-1.396 2.502-3.83-2.128 3.013-5.397 3.829 2.128-1.002 1.796-1.922-1.068-1.028 1.84 1.722.956-.98 1.758-1.72-956-.967 1.73 1.922 1.067-.643 1.15zM8.59 7.82l-3.83 2.13 1.397 2.503.642-1.152-1.922-1.068.968-1.732 1.72.957.98-1.756-1.722-.957 1.028-1.84 1.922 1.067 1.002-1.795-2.185-1.214z"/>
      </svg>
    ),
  },
  {
    id: "github", label: "GITHUB", subtitle: "SOURCE VAULT", url: "https://github.com/surya-749",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    ),
  },
];

export default function LinksSection() {
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [revealed, setRevealed] = useState(LINKS.map(() => false));

  useEffect(() => {
    const observers = LINKS.map((_, idx) => {
      const el = itemRefs.current[idx];
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setTimeout(() =>
              setRevealed(prev => { const n = [...prev]; n[idx] = true; return n; }),
              idx * 250
            );
            obs.disconnect();
          }
        },
        { threshold: 0.4 }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach(o => o?.disconnect());
  }, []);

  return (
    <section className="w-full bg-[#0d0b09] py-24 px-4 sm:px-8 relative z-10 overflow-hidden">
      {/* Hairline top rule */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#e8e3dc]/15 to-transparent" />

      {/* Title */}
      <div className="max-w-5xl mx-auto mb-20 flex flex-col items-center gap-3 text-center">
        <span className="font-space text-[10px] font-bold uppercase tracking-[0.5em] text-[#e8e3dc]/30">
          AUTHORIZED CHANNELS — OPERATIVE NODE 77
        </span>
        <h2 className="font-vintage text-5xl sm:text-7xl font-bold uppercase text-[#eaddcf] tracking-tight">
          Find the Operative
        </h2>
      </div>

      {/* Rows */}
      <div className="max-w-4xl mx-auto flex flex-col divide-y divide-[#1a1614]">
        {LINKS.map((link, idx) => {
          const isRevealed = revealed[idx];
          return (
            <div
              key={link.id}
              ref={el => { itemRefs.current[idx] = el; }}
              className="relative group py-10 sm:py-12 flex items-center gap-8 sm:gap-12 cursor-pointer overflow-hidden"
              onClick={() => window.open(link.url, "_blank")}
            >
              {/* Index */}
              <span
                className="font-space text-[10px] font-bold text-[#e8e3dc]/12 shrink-0 transition-colors duration-500 group-hover:text-[#e8e3dc]/40"
                style={{ width: 28 }}
              >
                0{idx + 1}
              </span>

              {/* Logo — warm-white redaction peel */}
              <div className="relative w-14 h-14 sm:w-16 sm:h-16 shrink-0 overflow-hidden">
                <div
                  className="absolute inset-0 text-[#e8e3dc]/50 transition-all duration-700 ease-out group-hover:text-[#e8e3dc]/90 group-hover:scale-110"
                  style={{
                    opacity: isRevealed ? 1 : 0,
                    transform: isRevealed ? "scale(1)" : "scale(0.6)",
                    transitionDelay: isRevealed ? "300ms" : "0ms",
                    filter: isRevealed ? "none" : "blur(8px)",
                  }}
                >
                  {link.icon}
                </div>
                {/* Redaction bar — now warm stone */}
                <div
                  className="absolute inset-0 z-10"
                  style={{
                    backgroundColor: "#6b5f52",
                    transform: isRevealed ? "translateY(-105%)" : "translateY(0%)",
                    transition: "transform 0.6s cubic-bezier(0.77,0,0.18,1)",
                    transitionDelay: isRevealed ? `${idx * 50}ms` : "0ms",
                  }}
                />
              </div>

              {/* Text */}
              <div className="flex flex-col gap-1 flex-1 min-w-0">
                <span className="font-space text-[9px] font-bold uppercase tracking-[0.4em] text-[#e8e3dc]/20">
                  {link.subtitle}
                </span>
                <h3 className="font-vintage text-3xl sm:text-5xl font-bold text-[#eaddcf] uppercase tracking-tight leading-none group-hover:text-white transition-colors duration-300">
                  <ScrambleText text={link.label} active={isRevealed} />
                </h3>
              </div>

              {/* Arrow */}
              <div
                className="shrink-0 transition-all duration-500 ease-out"
                style={{
                  opacity: isRevealed ? 1 : 0,
                  transform: isRevealed ? "translate(0,0)" : "translate(20px,-20px)",
                  transitionDelay: isRevealed ? "600ms" : "0ms",
                }}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}
                  className="w-8 h-8 text-[#e8e3dc]/20 group-hover:text-[#e8e3dc]/60 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                </svg>
              </div>

              {/* Hover underline — white not gold */}
              <div className="absolute bottom-0 left-0 h-px bg-[#e8e3dc]/20 w-0 group-hover:w-full transition-all duration-500 ease-out" />
            </div>
          );
        })}
      </div>

      {/* Bottom Footer Info */}
      <div className="max-w-4xl mx-auto mt-20 pt-8 border-t border-[#1a1614] flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
        <div className="font-space text-[9px] uppercase tracking-widest text-[#e8e3dc]/20">
          LOCATION: MAYILADUTHURAI, TAMIL NADU, INDIA
          <br />
          COORDINATES: CLASSIFIED
        </div>
        <div className="font-jetbrains text-[10px] text-[#e8e3dc]/20">
          © {new Date().getFullYear()} SURYA RAVINDRAN. ALL RIGHTS RESERVED.
        </div>
      </div>
    </section>
  );
}
