"use client";

import InfiniteMenu from "./InfiniteMenu";

const items = [
  {
    image: "/gssoc.png",
    link: "#",
    title: "OPEN SOURCE DEVELOPER",
    description: "GirlScript Summer of Code (May 2026 - Present)",
  },
  {
    image: "/mic.webp",
    link: "#",
    title: "DEVELOPER",
    description: "Microsoft Innovations Club VITC (Oct 2025 - Present)",
  },
  {
    image: "/vit.jpg",
    link: "#",
    title: "CSE STUDENT",
    description: "VIT Chennai (2025 - 2029)",
  },
];

export default function ExperienceSection() {
  return (
    <section className="w-full bg-black py-24 px-4 sm:px-8 border-t border-white/10 relative z-10 overflow-hidden">
      
      {/* Background Tech Grid (Subtle) */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-10"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
          maskImage: 'linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)'
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <header className="flex flex-col items-center text-center mb-16">
          <div className="font-space text-xs sm:text-sm text-white/30 uppercase tracking-[0.4em] mb-4 flex items-center gap-4">
            <div className="w-8 h-px bg-white/20" />
            SERVICE RECORD & ARCHIVE
            <div className="w-8 h-px bg-white/20" />
          </div>
          <h2 className="font-anton text-4xl sm:text-6xl text-white uppercase tracking-wider mb-2">
            Classified Experience
          </h2>
          <div className="font-space text-xs sm:text-sm text-white/40 uppercase tracking-[0.2em]">
            [ DRAG OR ROTATE THE 3D ARCHIVE ]
          </div>
        </header>

        <div className="relative w-full h-[600px] bg-[#070707] border border-white/10 rounded-sm overflow-hidden group">
          {/* Tactical Corner Brackets */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-white/20 pointer-events-none z-20" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-white/20 pointer-events-none z-20" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-white/20 pointer-events-none z-20" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-white/20 pointer-events-none z-20" />

          <InfiniteMenu items={items} scale={1.0} />
        </div>
      </div>
    </section>
  );
}
