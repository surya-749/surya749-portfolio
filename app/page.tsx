import CustomCursor from "@/components/CustomCursor";
import ExperienceSection from "@/components/ExperienceSection";
import GazetteSection from "@/components/GazetteSection";
import HeroSection from "@/components/HeroSection";
import LinksSection from "@/components/LinksSection";
import OperationsSection from "@/components/OperationsSection";
import PeriodicTableSection from "@/components/PeriodicTableSection";

export default function Home() {
  return (
    <main className="bg-black text-[#e5e2e1] min-h-screen overflow-x-hidden selection:bg-[#3a3530] selection:text-[#eaddcf] relative">
      {/* Custom Tactical Cursor */}
      <CustomCursor />

      {/* Fixed CRT Scanlines Effect */}
      <div className="scanlines" aria-hidden="true" />

      {/* SVG Rough Edge Filter */}
      <svg
        style={{ position: "absolute", width: 0, height: 0 }}
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <filter id="rough-edge">
            <feTurbulence
              baseFrequency="0.1"
              numOctaves={3}
              type="fractalNoise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              scale={3}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* ========================================================================= */}
      {/* 1. HERO SECTION */}
      {/* ========================================================================= */}
      <HeroSection />

      {/* ========================================================================= */}
      {/* 2. NEWSPAPER GAZETTE SECTION */}
      {/* ========================================================================= */}
      <GazetteSection />

      {/* ========================================================================= */}
      {/* 2.5 CLASSIFIED EXPERIENCE SECTION (3D WebGL Infinite Menu Archive) */}
      {/* ========================================================================= */}
      <ExperienceSection />

      {/* ========================================================================= */}
      {/* 3. CLASSIFIED OPERATIONS SECTION */}
      {/* ========================================================================= */}
      <OperationsSection />

      {/* ========================================================================= */}
      {/* 4. PERIODIC TABLE OF TECHNICAL ASSETS */}
      {/* ========================================================================= */}
      <PeriodicTableSection />

      {/* ========================================================================= */}
      {/* 5. CLANDESTINE LINKS & TELEGRAPH DISPATCHES (LinkedIn, GitHub, LeetCode) */}
      {/* ========================================================================= */}
      <LinksSection />
    </main>
  );
}
