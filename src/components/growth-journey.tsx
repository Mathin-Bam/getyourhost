"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import Image from "next/image";
import { cn } from "@/lib/utils";

const stages = [
  {
    title: "Launch in 1-Click",
    description: "Connect your repository and deploy instantly. We automatically detect your framework, configure the build settings, and provision the server. No complex DevOps required.",
    image: "/launch_illustration.png"
  },
  {
    title: "Automated Management",
    description: "Focus purely on your business logic. We handle daily automated backups, real-time malware scanning, SSL certificate renewals, and server maintenance seamlessly in the background.",
    image: "/manage_illustration.png"
  },
  {
    title: "Infinite Auto-Scaling",
    description: "Never lose a customer to a crashed website. As your traffic spikes, our cluster dynamically provisions more CPU and RAM to absorb the load with zero downtime.",
    image: "/scale_illustration.png"
  }
];

export function GrowthJourney() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (typeof window !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
    }

    const ctx = gsap.context(() => {
      // Track scroll progress without GSAP pinning
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          if (p < 0.33) {
            setActiveIndex(0);
          } else if (p < 0.66) {
            setActiveIndex(1);
          } else {
            setActiveIndex(2);
          }
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative h-[300vh] w-full bg-slate-50 border-t border-slate-200">
      
      {/* Sticky container that stays in view for the duration of the 300vh scroll */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        
        {/* Absolute Header so it stays put while pinned */}
        <div className="absolute top-16 left-0 w-full text-center z-20">
           <span className="font-sans text-xs text-indigo-600 font-bold uppercase tracking-widest mb-3 block">// INTUITIVE SYSTEM</span>
           <h2 className="text-4xl md:text-6xl font-display font-black uppercase text-slate-950">Designed for Growth</h2>
        </div>

        <div className="max-w-7xl mx-auto w-full px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center mt-20 relative z-10">
          
          {/* Left Side: Sticky Image Crossfade */}
          <div className="relative w-full aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-white bg-white flex items-center justify-center p-8">
             {stages.map((stage, idx) => (
               <div 
                 key={idx}
                 className={cn(
                   "absolute inset-0 transition-opacity duration-700 ease-in-out p-8",
                   activeIndex === idx ? "opacity-100 z-10" : "opacity-0 z-0"
                 )}
               >
                 <div className="relative w-full h-full">
                   <Image 
                     src={stage.image}
                     alt={stage.title}
                     fill
                     className="object-contain"
                     sizes="(max-width: 768px) 100vw, 50vw"
                     priority={idx === 0}
                   />
                 </div>
               </div>
             ))}
          </div>

          {/* Right Side: Text Highlights */}
          <div className="flex flex-col gap-12">
            {stages.map((stage, idx) => (
              <div 
                key={idx}
                ref={el => { textRefs.current[idx] = el }}
                className={cn(
                  "transition-all duration-500 ease-in-out",
                  activeIndex === idx 
                    ? "opacity-100 transform translate-x-0" 
                    : "opacity-30 transform -translate-x-4 scale-95 grayscale"
                )}
              >
                <div className="flex items-center gap-4 mb-4">
                   <div className={cn(
                     "w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-colors duration-500",
                     activeIndex === idx ? "bg-indigo-600 text-white" : "bg-slate-200 text-slate-400"
                   )}>
                     {idx + 1}
                   </div>
                   <h3 className={cn(
                     "text-3xl font-display font-extrabold transition-colors duration-500",
                     activeIndex === idx ? "text-slate-900" : "text-slate-400"
                   )}>
                     {stage.title}
                   </h3>
                </div>
                <p className={cn(
                  "text-lg pl-16 leading-relaxed transition-colors duration-500",
                  activeIndex === idx ? "text-slate-600" : "text-slate-400"
                )}>
                  {stage.description}
                </p>
              </div>
            ))}
          </div>

        </div>
        
        {/* Background soft glow effect */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.05)_0%,rgba(255,255,255,0)_70%)] pointer-events-none z-0"></div>
      </div>
    </section>
  );
}
