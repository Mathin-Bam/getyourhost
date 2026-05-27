"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export function Loader() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    // 1. Tick up loading percentage smoothly
    let currentPercent = 0;
    const interval = setInterval(() => {
      currentPercent += Math.floor(Math.random() * 12) + 4;
      if (currentPercent >= 100) {
        currentPercent = 100;
        clearInterval(interval);
      }
      setPercent(currentPercent);
    }, 60);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      
      // Reveal the brand name smoothly
      tl.to(".loader-brand-text", {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
      })
      // Slide panel out when loaded
      .to(containerRef.current, {
        yPercent: -100,
        duration: 1.2,
        ease: "power4.inOut",
        delay: 0.8, // Allow user to perceive loaded state
      });
    }, containerRef);

    return () => {
      clearInterval(interval);
      ctx.revert();
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 z-[99999] bg-background text-foreground flex flex-col justify-between p-8 md:p-16 pointer-events-auto"
    >
      {/* Top micro-meta */}
      <div className="flex justify-between items-center w-full font-mono text-[10px] uppercase tracking-widest opacity-60">
        <div>GetYourHost</div>
        <div>Uptime 99.99% // SLA Verified</div>
      </div>

      {/* Main Brand Core Masked Reveal */}
      <div className="w-full text-left my-auto overflow-hidden">
        <h1 className="text-[12vw] leading-none font-display font-bold uppercase tracking-tighter loader-brand-text translate-y-[100%] opacity-0 select-none">
          GETYOURHOST
        </h1>
      </div>

      {/* Loading bottom row */}
      <div className="flex flex-col gap-4 w-full">
        <div className="flex justify-between items-end font-mono text-xs uppercase tracking-wider opacity-80">
          <span>Initializing Cloud Grid</span>
          <span>{percent}%</span>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full h-[2px] bg-foreground/10 relative overflow-hidden">
          <div 
            className="absolute top-0 left-0 h-full bg-accent transition-all duration-100" 
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    </div>
  );
}
