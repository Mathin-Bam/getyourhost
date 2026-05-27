"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function Marquee() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef1 = useRef<HTMLDivElement>(null);
  const textRef2 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let xPercent = 0;
    let direction = -1;
    let requestAnimationFrameId: number;
    
    const animate = () => {
      if (xPercent <= -100) {
        xPercent = 0;
      }
      if (xPercent > 0) {
        xPercent = -100;
      }
      
      gsap.set(textRef1.current, { xPercent: xPercent });
      gsap.set(textRef2.current, { xPercent: xPercent });
      
      xPercent += 0.05 * direction;
      requestAnimationFrameId = requestAnimationFrame(animate);
    };
    
    animate();

    return () => cancelAnimationFrame(requestAnimationFrameId);
  }, []);

  const text = "⚡️ NODE.JS • ⚡️ NEXT.JS • ⚡️ DOCKER • ⚡️ LARAVEL • ⚡️ PYTHON • ⚡️ AMD EPYC CORE • ⚡️ BDIX PEERED ";

  return (
    <div 
      ref={containerRef}
      className="w-full overflow-hidden py-10 bg-foreground text-background relative flex items-center border-y border-border-subtle"
    >
      <div className="relative flex whitespace-nowrap">
        <div 
          ref={textRef1} 
          className="text-2xl md:text-4xl font-display font-bold uppercase tracking-widest select-none flex items-center gap-8"
          data-cursor-hover="true"
          data-cursor-label="DRAG"
        >
          {text}
        </div>
        <div 
          ref={textRef2} 
          className="absolute top-0 left-[100%] text-2xl md:text-4xl font-display font-bold uppercase tracking-widest select-none flex items-center gap-8"
          data-cursor-hover="true"
          data-cursor-label="DRAG"
        >
          {text}
        </div>
      </div>
    </div>
  );
}
