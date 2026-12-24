"use client";

import { useRef, useState } from "react";

import GridScan from "./GridScan";

function OperationCard({ 
  fileNo, title, desc, tech, status, activeCls, mt 
}: { 
  fileNo: string, title: string, desc: string, tech: string, status: string, activeCls: string, mt: string 
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative bg-[#070707] border border-white/10 p-6 sm:p-8 transition-all duration-500 hover:-translate-y-2 flex flex-col justify-between overflow-hidden ${mt}`}
    >
      {/* Dynamic Flashlight Glow */}
      <div 
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255,255,255,0.06), transparent 40%)`
        }}
      />
      
      {/* Dot Matrix Reveal on Hover */}
      <div 
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-500"
        style={{
          opacity: isHovered ? 0.4 : 0,
          backgroundImage: `radial-gradient(rgba(255,255,255,0.4) 1px, transparent 1px)`,
          backgroundSize: '16px 16px',
          WebkitMaskImage: `radial-gradient(250px circle at ${mousePos.x}px ${mousePos.y}px, black, transparent 100%)`,
          maskImage: `radial-gradient(250px circle at ${mousePos.x}px ${mousePos.y}px, black, transparent 100%)`
        }}
      />

      <div className="relative z-10 flex flex-col h-full">
        {/* Card Header */}
        <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
          <span className="font-space text-[10px] text-white/30 block font-bold tracking-[0.2em]">
            FILE NO: {fileNo}
          </span>
          <div className="flex gap-1.5 items-center">
            <div className={`w-1.5 h-1.5 rounded-full ${status === 'ACTIVE' ? 'bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.8)]' : 'bg-white/20'}`} />
            <div className={`w-1.5 h-1.5 rounded-full ${status === 'CLASSIFIED' ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]' : 'bg-white/20'}`} />
          </div>
        </div>
        
        {/* Title */}
        <h3 className="font-bebas text-3xl sm:text-4xl text-[#eaddcf] uppercase tracking-widest mb-4 group-hover:text-white transition-colors duration-300">
          {title}
        </h3>
        
        {/* Description */}
        <div className="py-2 my-2 flex-grow">
          <p className="font-jetbrains text-xs sm:text-sm text-white/50 leading-relaxed group-hover:text-white/70 transition-colors duration-300">
            {desc}
          </p>
        </div>
        
        {/* Footer Info */}
        <div className="flex items-center justify-between pt-6 mt-4 border-t border-white/10">
          <span className="font-space text-[9px] sm:text-[10px] text-white/40 tracking-[0.1em]">
            <strong className="text-white/80">TECH_</strong> {tech}
          </span>
          <span className={activeCls}>
            {status}
          </span>
        </div>
      </div>
      
      {/* Corner Brackets */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-white/20 pointer-events-none" />
      <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-white/20 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-white/20 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-white/20 pointer-events-none" />
    </div>
  );
}

export default function OperationsSection() {
  return (
    <section className="w-full bg-black py-32 px-4 sm:px-8 relative z-10 overflow-hidden border-t border-white/10">
      
      {/* GridScan 3D Background */}
      <div className="absolute inset-0 z-0 pointer-events-none"
        style={{
          maskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)'
        }}
      >
        <GridScan
          sensitivity={0.55}
          lineThickness={1}
          linesColor="#2F293A"
          gridScale={0.1}
          scanColor="#f8ff9f"
          scanOpacity={0.4}
          enablePost
          bloomIntensity={0.6}
          chromaticAberration={0.002}
          noiseIntensity={0.01}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <header className="flex flex-col items-center text-center mb-20">
          <div className="font-space text-xs sm:text-sm text-white/30 uppercase tracking-[0.4em] mb-4 flex items-center gap-4">
            <div className="w-8 h-px bg-white/20" />
            SECURE DATABANK
            <div className="w-8 h-px bg-white/20" />
          </div>
          <h2 className="font-anton text-5xl sm:text-7xl text-white uppercase tracking-wider mb-2">
            Classified Ops
          </h2>
        </header>

        {/* 3-Column Cascading Operations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-start">
          <OperationCard 
            fileNo="001-SP"
            title="SILENT_PROTOCOL"
            desc="Development of a stealth-based communication layer for decentralized networks. Optimized for low-latency and high-entropy encryption."
            tech="NEXT.JS / TAILWIND"
            status="COMPLETED"
            activeCls="bg-white/5 text-white border border-white/20 font-space text-[9px] px-3 py-1.5 uppercase tracking-widest rounded-sm"
            mt="md:mt-0"
          />
          <OperationCard 
            fileNo="042-VG"
            title="VOID_GATE"
            desc="Architecting a scalable gateway for high-traffic industrial data streams. Implemented custom load-balancing algorithms for zero-downtime."
            tech="RUST / K8S"
            status="ACTIVE"
            activeCls="bg-green-500/10 text-green-400 border border-green-500/30 font-space text-[9px] px-3 py-1.5 uppercase tracking-widest rounded-sm shadow-[0_0_10px_rgba(34,197,94,0.2)]"
            mt="md:mt-12"
          />
          <OperationCard 
            fileNo="077-NX"
            title="NEXUS_CORE"
            desc="A unified dashboard for monitoring global server health. Features real-time telemetry and automated threat response protocols."
            tech="REACT / D3.JS"
            status="CLASSIFIED"
            activeCls="bg-red-500/10 text-red-400 border border-red-500/30 font-space text-[9px] px-3 py-1.5 uppercase tracking-widest rounded-sm shadow-[0_0_10px_rgba(239,68,68,0.2)]"
            mt="md:mt-24"
          />
        </div>
      </div>
    </section>
  );
}
