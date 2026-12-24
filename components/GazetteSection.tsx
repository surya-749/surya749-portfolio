"use client";

import { useEffect, useRef, useState } from "react";

export default function GazetteSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="w-full bg-black relative z-10 pb-24 pt-12 px-4 sm:px-8 overflow-hidden [perspective:1000px]"
    >
      <div 
        className="w-full max-w-6xl mx-auto transition-all duration-[1500ms] ease-[cubic-bezier(0.2,0.8,0.2,1)]"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible 
            ? "rotateX(0deg) rotateY(0deg) translateY(0) scale(1)" 
            : "rotateX(20deg) rotateY(-5deg) translateY(100px) scale(0.95)",
          transformOrigin: "top center"
        }}
      >
        <article className="newspaper-texture p-6 sm:p-12 md:p-16 border-4 border-[#1a1a1a] relative group">
          
          {/* Subtle Paper Fold Line (Vertical crease) */}
          <div className="absolute inset-y-0 left-1/2 w-px bg-gradient-to-b from-transparent via-[#1a1a1a]/10 to-transparent mix-blend-multiply pointer-events-none" />
          <div className="absolute inset-y-0 left-1/2 -ml-px w-px bg-gradient-to-b from-transparent via-white/30 to-transparent mix-blend-overlay pointer-events-none" />

          {/* Gazette Header */}
          <header className="text-center mb-12 newspaper-border-y py-6 border-[#1a1a1a] relative z-10">
            <div className="flex flex-row justify-between items-center gap-2 mb-4 font-space text-[11px] sm:text-xs uppercase tracking-widest text-[#1a1a1a] font-bold px-2">
              <span>Vol. LXXVII</span>
              <span>BIRMINGHAM, EST. 1919</span>
              <span>PRICE: 2 PENCE</span>
            </div>
            <h1
              className="font-vintage text-5xl sm:text-7xl md:text-8xl text-[#1a1a1a] uppercase ink-bleed mb-2 tracking-tighter font-bold"
              style={{ lineHeight: "0.85" }}
            >
              The Gazette
            </h1>
            <div className="font-vintage text-lg sm:text-xl text-[#1a1a1a] uppercase tracking-[0.2em] italic">
              &quot;Truth &amp; Enterprise&quot;
            </div>
          </header>

          {/* Extra Headline Banner */}
          <div className="text-center mb-12 border-b-2 border-[#1a1a1a] pb-8 relative z-10">
            <span className="inline-block border-2 border-[#1a1a1a] text-[#1a1a1a] font-space font-bold px-6 py-1.5 mb-4 uppercase tracking-widest text-xs">
              VIT SCHOLAR & DEV
            </span>
            <h2 className="font-vintage text-3xl sm:text-5xl md:text-6xl leading-tight text-[#1a1a1a] uppercase ink-bleed mb-4 font-bold">
              The Mastermind Unveiled
            </h2>
            <p className="newspaper-text text-base sm:text-lg text-[#222] max-w-3xl mx-auto italic leading-relaxed">
              Open Source Developer Surya Ravindran reportedly
              orchestrating vast, scalable digital infrastructures and 
              driving new web initiatives from the shadows.
            </p>
          </div>

          {/* Layout Grid: 2-Column Text on Left, Photo & Dossier on Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12 relative z-10">
            {/* Left Side: 2 Sub-Columns of Text */}
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6 text-[#1a1a1a] newspaper-text text-base sm:text-lg leading-relaxed ink-bleed">
              {/* Sub-Column 1 */}
              <div className="flex flex-col gap-4">
                <p>
                  <span className="inline-block text-6xl leading-none pr-3 font-vintage font-bold float-left mt-1">
                    I
                  </span>
                  t has come to the attention of this publication that a
                  highly specialized operative, operating under the name
                  <strong> SURYA RAVINDRAN</strong>, has been systematically
                  rewriting the architecture of the modern web. Currently pursuing 
                  his Bachelor of Technology at Vellore Institute of Technology,
                  sources suggest a methodical, almost ruthless approach to 
                  web development and open-source contribution.
                </p>
                <p>
                  Unlike the common mechanics of the trade, this individual
                  does not merely lay code; they engineer digital experiences.
                  Reports indicate a mastery over modern web technologies, 
                  actively contributing to the prestigious GirlScript Summer of Code.
                </p>
              </div>

              {/* Sub-Column 2 */}
              <div className="flex flex-col gap-4">
                <p className="italic font-bold">
                  &quot;He doesn&apos;t just build the machine,&quot; whispered
                  one informant at the Microsoft Innovations Club VITC, &quot;he makes the
                  machine hum a tune of his own devising.&quot;
                </p>
                <p>
                  Engaged deeply with MIC VITC as a Developer, Surya is working 
                  on initiatives to expand expertise in creating functional, 
                  user-centric web solutions. The authorities are purportedly 
                  baffled by his dedication to continuous learning.
                </p>
                <p>
                  Those seeking out Surya&apos;s services are advised
                  caution. He operates on a strict code—efficiency over flash,
                  impact over sentiment. In this new era of digital industry,
                  he is the quiet architect holding the blueprints to the future.
                </p>
              </div>
            </div>

            {/* Right Side: Photo Card & Dossier Box */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              {/* Vintage Framed Portrait */}
              <figure className="newspaper-border-heavy p-3 bg-[#d1c4b7] relative border-[#1a1a1a] group-hover:-rotate-1 transition-transform duration-700">
                {/* Corner Accents */}
                <div className="absolute top-1.5 left-1.5 w-4 h-4 border-t-2 border-l-2 border-[#1a1a1a]" />
                <div className="absolute top-1.5 right-1.5 w-4 h-4 border-t-2 border-r-2 border-[#1a1a1a]" />
                <div className="absolute bottom-1.5 left-1.5 w-4 h-4 border-b-2 border-l-2 border-[#1a1a1a]" />
                <div className="absolute bottom-1.5 right-1.5 w-4 h-4 border-b-2 border-r-2 border-[#1a1a1a]" />

                <div className="relative overflow-hidden aspect-[3/4] border border-[#1a1a1a]/30 m-1">
                  <img
                    className="w-full h-full object-cover vintage-photo-filter"
                    alt="Operative Surya portrait"
                    src="/portrait_white_shirt.jpg"
                  />
                </div>
                <figcaption className="font-vintage italic text-xs text-center mt-3 text-[#1a1a1a] border-t border-[#1a1a1a] pt-2 mx-1">
                  Fig 1. Operative &apos;Surya R.&apos; captured on
                  surveillance.
                </figcaption>
              </figure>

              {/* Dossier File Box */}
              <div className="border-4 border-[#1a1a1a] p-5 bg-[#d1c4b7] shadow-[6px_6px_0_#1a1a1a] group-hover:rotate-1 transition-transform duration-700 delay-100">
                <h4 className="font-vintage text-base text-[#1a1a1a] uppercase mb-3 text-center border-b-2 border-[#1a1a1a] pb-2 font-bold tracking-wider">
                  Dossier File: #SR-2029
                </h4>
                <ul className="font-jetbrains text-xs text-[#1a1a1a] space-y-3">
                  <li className="flex justify-between border-b border-dotted border-[#1a1a1a] pb-1">
                    <strong className="font-space tracking-wider">
                      NAME:
                    </strong>
                    <span className="font-vintage text-sm font-bold">
                      Surya Ravindran
                    </span>
                  </li>
                  <li className="flex justify-between border-b border-dotted border-[#1a1a1a] pb-1">
                    <strong className="font-space tracking-wider">
                      STATUS:
                    </strong>
                    <span className="font-vintage text-sm font-bold">
                      VIT Scholar / Active
                    </span>
                  </li>
                  <li className="flex justify-between border-b border-dotted border-[#1a1a1a] pb-1">
                    <strong className="font-space tracking-wider">
                      SPECIALTY:
                    </strong>
                    <span className="font-vintage text-sm font-bold">
                      Web Development
                    </span>
                  </li>
                  <li className="flex justify-between border-b border-dotted border-[#1a1a1a] pb-1">
                    <strong className="font-space tracking-wider">
                      LOCATION:
                    </strong>
                    <span className="font-vintage text-sm font-bold truncate ml-2">
                      Mayiladuthurai, IN
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Gazette Footer */}
          <div className="mt-12 text-center font-space text-[10px] sm:text-xs uppercase text-[#1a1a1a] border-t-2 border-[#1a1a1a] pt-4 tracking-widest font-bold relative z-10">
            Printed by the Authority of the Underground Syndicate.
            <br />
            Any unauthorized reproduction will be met with swift action.
          </div>
        </article>
      </div>
    </section>
  );
}
