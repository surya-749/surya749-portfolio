"use client";

import { useRef, useState } from "react";

function PeriodicTile({ num, symbol, weight, name }: { num: string, symbol: string, weight: string, name: string }) {
  const tileRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("perspective(600px) rotateX(0deg) rotateY(0deg) scale(1)");

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!tileRef.current) return;
    const rect = tileRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -15; // Max 15 deg tilt
    const rotateY = ((x - centerX) / centerX) * 15;

    setTransform(`perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`);
  };

  const handleMouseLeave = () => {
    setTransform("perspective(600px) rotateX(0deg) rotateY(0deg) scale(1)");
  };

  return (
    <div 
      ref={tileRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="w-32 h-32 sm:w-36 sm:h-36 border-2 border-[#1a1a1a] p-3 bg-[#eaddcf] relative flex flex-col justify-between shadow-[4px_4px_0_#1a1a1a] cursor-pointer transition-transform duration-200 ease-out z-10 hover:z-20 will-change-transform"
      style={{ transform }}
    >
      <div className="absolute inset-0 bg-[#e8e3dc] opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none mix-blend-overlay" />
      <span className="text-[10px] font-bold font-space text-[#1a1a1a]">
        {num}
      </span>
      <span className="text-4xl sm:text-5xl font-bold font-vintage text-center leading-none my-auto text-[#1a1a1a]">
        {symbol}
      </span>
      <div className="w-full flex justify-between items-end">
        <span className="text-[9px] font-bold font-jetbrains text-[#1a1a1a]">
          {weight}
        </span>
        <span className="text-[9px] font-space font-bold uppercase tracking-tighter text-[#1a1a1a]">
          {name}
        </span>
      </div>
    </div>
  );
}

export default function PeriodicTableSection() {
  return (
    <section className="w-full bg-black py-24 px-6 sm:px-16 border-t-4 border-[#1a1a1a] relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-12">
        {/* Left Title */}
        <div className="flex flex-col justify-center">
          <h3 className="font-vintage text-5xl sm:text-7xl md:text-8xl font-bold text-[#eaddcf] uppercase tracking-tight leading-[0.95] group cursor-default">
            <span className="block hover:-translate-y-1 transition-transform">PERIODIC</span>
            <span className="block hover:-translate-y-1 transition-transform delay-75">TABLE OF</span>
            <span className="block hover:-translate-y-1 transition-transform delay-100">TECHNICAL</span>
            <span className="block hover:-translate-y-1 transition-transform delay-150">ASSETS</span>
          </h3>
        </div>

        {/* Right Staggered Technical Tiles */}
        <div className="flex flex-row gap-5 text-[#1a1a1a] items-start pt-4 lg:pt-0">
          {/* Column 1: Elements 01 & 03 */}
          <div className="flex flex-col gap-5">
            <PeriodicTile num="01" symbol="Py" weight="98.4" name="PYTHON" />
            <PeriodicTile num="03" symbol="Ts" weight="89.9" name="TYPESCRIPT" />
          </div>

          {/* Column 2: Elements 02 & 04 (Staggered Offset) */}
          <div className="flex flex-col gap-5 mt-12 sm:mt-16">
            <PeriodicTile num="02" symbol="Js" weight="92.1" name="JAVASCRIPT" />
            <PeriodicTile num="04" symbol="Ru" weight="84.2" name="RUST" />
          </div>
        </div>
      </div>
    </section>
  );
}
