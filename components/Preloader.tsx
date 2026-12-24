"use client";
import { useEffect, useState } from "react";

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let currentProgress = 0;
    const interval = setInterval(() => {
      // Elegant, slower loading curve
      currentProgress += Math.floor(Math.random() * 3) + 1;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        setTimeout(() => setLoading(false), 600); // hold at 100% briefly
        setTimeout(() => setVisible(false), 1600); // time for fade out
      }
      setProgress(currentProgress);
    }, 45);

    return () => clearInterval(interval);
  }, []);

  if (!visible) return null;

  const radius = 100;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div
      className={`fixed inset-0 z-[10000] bg-[#050505] flex flex-col items-center justify-center transition-opacity duration-1000 ease-in-out ${
        loading ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <div className="relative flex items-center justify-center">
        {/* Very thin elegant ring */}
        <svg className="w-64 h-64 transform -rotate-90">
          {/* Subtle background ring (very faint) */}
          <circle
            cx="128"
            cy="128"
            r={radius}
            stroke="rgba(242, 238, 211, 0.03)"
            strokeWidth="1"
            fill="transparent"
          />
          {/* Progress ring */}
          <circle
            cx="128"
            cy="128"
            r={radius}
            stroke="#eaddcf"
            strokeWidth="1"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-75 ease-linear"
          />
        </svg>
        
        {/* Elegant Number */}
        <div className="absolute font-domine text-6xl tracking-wider text-[#eaddcf] font-light">
          {progress}
        </div>
      </div>
    </div>
  );
}
