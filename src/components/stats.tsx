"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, useSpring, useTransform } from "framer-motion";

function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const springValue = useSpring(0, {
    stiffness: 40,
    damping: 18,
    mass: 1,
  });

  useEffect(() => {
    if (isInView) {
      springValue.set(value);
    }
  }, [isInView, value, springValue]);

  const displayValue = useTransform(springValue, (current) => 
    Math.round(current).toLocaleString() + suffix
  );

  return <motion.span ref={ref}>{displayValue}</motion.span>;
}

export function Stats() {
  return (
    <section className="py-32 px-[5vw] bg-foreground text-background relative overflow-hidden z-10">
      
      <div className="max-w-[90vw] mx-auto flex flex-col lg:flex-row items-center justify-between gap-16 relative z-10">
        
        {/* Left Column: Heading */}
        <div className="lg:w-1/3 flex flex-col items-start text-left">
          <span className="font-mono text-xs text-accent uppercase tracking-widest block mb-4">// GLOBAL DATA RATIO</span>
          <h2 className="text-4xl md:text-7xl font-display font-bold uppercase leading-[0.9] tracking-tighter">
            PROVEN<br />
            <span className="opacity-50">METRICS.</span>
          </h2>
          <p className="mt-8 text-sm opacity-60 font-sans leading-relaxed">
            Delivering unrivaled raw EPYC compute power, enterprise local SSD hosting speeds, and zero-throttling networks across Bangladesh.
          </p>
        </div>
        
        {/* Right Column: Dynamic numbers */}
        <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-12 w-full">
          
          <div className="border-l-2 border-accent pl-6 py-2">
            <div className="text-5xl md:text-7xl font-display font-bold mb-2">
              <Counter value={50} suffix="k+" />
            </div>
            <div className="text-[10px] font-mono uppercase tracking-widest opacity-60">Active SSD Nodes Deployed</div>
          </div>

          <div className="border-l-2 border-accent pl-6 py-2">
            <div className="text-5xl md:text-7xl font-display font-bold mb-2">
              <Counter value={99} suffix=".99%" />
            </div>
            <div className="text-[10px] font-mono uppercase tracking-widest opacity-60">SLA Verified Network Uptime</div>
          </div>

          <div className="border-l-2 border-accent pl-6 py-2">
            <div className="text-5xl md:text-7xl font-display font-bold mb-2">
              <Counter value={2} />
            </div>
            <div className="text-[10px] font-mono uppercase tracking-widest opacity-60">Localized Tier IV Datacenters</div>
          </div>

          <div className="border-l-2 border-accent pl-6 py-2">
            <div className="text-5xl md:text-7xl font-display font-bold mb-2">
              <Counter value={2} suffix="ms" />
            </div>
            <div className="text-[10px] font-mono uppercase tracking-widest opacity-60">Average Local Ping Latency</div>
          </div>

        </div>

      </div>
    </section>
  );
}
