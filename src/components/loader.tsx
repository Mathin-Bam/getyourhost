"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const OUTCOME_MESSAGES = [
  "Preparing your digital storefront...",
  "Optimizing security protocols...",
  "Ready for launch."
];

export function Loader() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [percent, setPercent] = useState(0);
  const [messageIdx, setMessageIdx] = useState(0);

  useEffect(() => {
    // 1. Tick up loading percentage smoothly
    let currentPercent = 0;
    const interval = setInterval(() => {
      currentPercent += Math.floor(Math.random() * 15) + 5;
      if (currentPercent >= 100) {
        currentPercent = 100;
        clearInterval(interval);
      }
      setPercent(currentPercent);
    }, 60);

    // 2. Cycle friendly SaaS messages
    const messageInterval = setInterval(() => {
      setMessageIdx(prev => (prev + 1) % OUTCOME_MESSAGES.length);
    }, 800);

    // 3. GSAP Exit Animation when loaded
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      
      tl.to(".loader-content", {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out"
      })
      .to(containerRef.current, {
        opacity: 0,
        duration: 0.8,
        ease: "power4.inOut",
        delay: 1.0, // Wait for percentage and final message perception
        onComplete: () => {
          if (containerRef.current) {
            containerRef.current.style.display = "none";
          }
        }
      });
    }, containerRef);

    return () => {
      clearInterval(interval);
      clearInterval(messageInterval);
      ctx.revert();
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 z-[99999] bg-white flex flex-col items-center justify-center p-8 pointer-events-auto"
    >
      <div className="loader-content flex flex-col items-center max-w-sm w-full text-center">
        
        {/* Centralized Brand Logo Reveal */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-600/20">
            <span className="text-white font-display font-extrabold text-xl">g</span>
          </div>
          <span className="font-display font-extrabold text-2xl tracking-tight text-slate-900">
            getyourhost<span className="text-indigo-600">.</span>
          </span>
        </div>

        {/* Soft Outcome Messages */}
        <div className="h-6 overflow-hidden mb-6">
          <span className="text-sm font-sans font-medium text-slate-500 transition-opacity duration-300">
            {OUTCOME_MESSAGES[messageIdx]}
          </span>
        </div>

        {/* Softly Expanding Progress Bar */}
        <div className="w-48 h-1 bg-slate-100 rounded-full overflow-hidden relative">
          <div 
            className="absolute top-0 left-0 h-full bg-indigo-600 rounded-full transition-all duration-100 ease-out" 
            style={{ width: `${percent}%` }}
          />
        </div>

      </div>
    </div>
  );
}
