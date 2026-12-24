"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Disable custom cursor on touch devices or small screens
    if (window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768) {
      setIsTouch(true);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (!isVisible) setIsVisible(true);
      if (dotRef.current) {
        // Direct transform update for zero lag/tail
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };

    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [isVisible]);

  // Track hover state for subtle scale effect on links
  useEffect(() => {
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isClickable = 
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("button") ||
        target.closest("a") ||
        target.closest(".group") ||
        target.getAttribute("role") === "button";
      
      setIsHovered(!!isClickable);
    };

    window.addEventListener("mouseover", handleMouseOver, { passive: true });
    return () => window.removeEventListener("mouseover", handleMouseOver);
  }, []);

  // Hide on touch devices entirely
  if (isTouch || !isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[99999] overflow-hidden">
      {/* Simple Black Dot Cursor */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 bg-[#0a0a0a] rounded-full will-change-transform shadow-[0_0_2px_rgba(255,255,255,0.3)] transition-all duration-150 ease-out border border-[#1a1a1a] ${
          isHovered 
            ? "w-8 h-8 -ml-4 -mt-4 bg-[#0a0a0a]/90 backdrop-blur-sm" 
            : "w-3 h-3 -ml-1.5 -mt-1.5"
        }`}
      />
    </div>
  );
}
