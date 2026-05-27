"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import { Server, Compass, Network, Activity, Globe } from "lucide-react";

export function Infrastructure3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const dashboardRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    if (typeof window !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
    }

    const ctx = gsap.context(() => {
      // Create master storytelling timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.2,
          onUpdate: (self) => {
            const p = self.progress;
            if (p < 0.25) setActiveTab(0);
            else if (p < 0.5) setActiveTab(1);
            else if (p < 0.75) setActiveTab(2);
            else setActiveTab(3);
          }
        }
      });

      // Awwwards-level CSS 3D perspective dashboard entrance & rotation
      tl.fromTo(dashboardRef.current, 
        { 
          y: 200, 
          rotationX: 45, 
          rotationY: -15, 
          rotationZ: 5,
          scale: 0.8,
          opacity: 0,
        },
        { 
          y: 0, 
          rotationX: 15, 
          rotationY: -5, 
          rotationZ: 0,
          scale: 1,
          opacity: 1,
          ease: "none",
        }
      )
      .to(dashboardRef.current, {
        rotationX: 0,
        rotationY: 0,
        scale: 1.05,
        y: -50,
        ease: "none",
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  const storySteps = [
    { label: "01 // CONSOLE", title: "Modern Control Panel", desc: "A beautifully clean, minimalist panel giving you total sovereignty over EPYC server nodes, automated storage backends, and databases in seconds." },
    { label: "02 // TELEMETRY", title: "Live Node Telemetry", desc: "Watch EPYC CPU threads, localized NVMe health states, and RAM limits count dynamically without any buffering or updates delay." },
    { label: "03 // OPTIMIZER", title: "Auto BDIX Peering Paths", desc: "Auto-routes local visitors over sub-5ms localized peering pipes, instantly bypassing congested international underwater fiber cables." },
    { label: "04 // BACKUPS", title: "Automated SSD Snapping", desc: "Point-in-time EPYC backups stored safely on physically isolated backup grids. Restore your server node in one single click." }
  ];

  return (
    <section ref={containerRef} className="relative h-[300vh] bg-background">
      
      {/* Sticky full screen canvas wrapper */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between p-8 md:p-16 border-y border-border-subtle">
        
        {/* Subtle decorative background layout labels */}
        <div className="absolute top-1/4 left-10 font-mono text-[9px] uppercase tracking-widest opacity-25 hidden md:block">
          PROBE_GRID // RUNNING_STATE: OK
        </div>
        <div className="absolute bottom-1/4 right-10 font-mono text-[9px] uppercase tracking-widest opacity-25 hidden md:block">
          SERVER_EPYC // BDIX_ACTIVE_10G
        </div>

        {/* Dashboard Showcase Header */}
        <div className="flex justify-between items-center w-full font-mono text-[10px] uppercase tracking-widest opacity-60 z-20">
          <div>Control Panel Showcase</div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping" />
            <span>Operational Suite v4.2</span>
          </div>
        </div>

        {/* Dynamic Editorial Visual Dashboard Mockup (Visual Storytelling) */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 p-4">
          <div 
            ref={dashboardRef}
            className="w-full max-w-3xl aspect-video glass-panel rounded-3xl p-6 shadow-[0_50px_100px_rgba(0,0,0,0.15)] dark:shadow-[0_50px_100px_rgba(0,0,0,0.4)] border border-border-subtle flex flex-col justify-between pointer-events-auto select-none"
            style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
            data-cursor-hover="true"
            data-cursor-label="VIEW"
          >
            {/* Header bar of mock dashboard */}
            <div className="flex justify-between items-center w-full border-b border-border-subtle pb-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500/80 rounded-full" />
                <div className="w-3 h-3 bg-yellow-500/80 rounded-full" />
                <div className="w-3 h-3 bg-green-500/80 rounded-full" />
                <span className="font-mono text-[10px] ml-4 font-bold tracking-wide text-foreground/50">CONSOLE // GETYOURHOST.COM</span>
              </div>
              <div className="font-mono text-[9px] bg-accent/10 text-accent px-3 py-1 rounded-full font-bold">[ SHUTTLE-ACTIVE ]</div>
            </div>

            {/* Inner Dashboard Core Elements */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-6 h-full items-center">
              
              {/* CPU load card */}
              <div className="bg-foreground/5 p-4 rounded-2xl border border-border-subtle flex flex-col justify-between aspect-square">
                <div className="flex justify-between items-center">
                  <Activity className="w-5 h-5 text-accent" />
                  <span className="font-mono text-[8px] opacity-60">CORE STATE</span>
                </div>
                <div className="flex flex-col items-start mt-4">
                  <span className="text-[1.8vw] font-display font-bold">12%</span>
                  <span className="font-mono text-[8px] uppercase tracking-wider opacity-60 mt-1">CPU THREAD LOAD</span>
                </div>
              </div>

              {/* Bandwidth card */}
              <div className="bg-foreground/5 p-4 rounded-2xl border border-border-subtle flex flex-col justify-between aspect-square">
                <div className="flex justify-between items-center">
                  <Network className="w-5 h-5 text-accent" />
                  <span className="font-mono text-[8px] opacity-60">BDIX LOCAL</span>
                </div>
                <div className="flex flex-col items-start mt-4">
                  <span className="text-[1.8vw] font-display font-bold">9.8G</span>
                  <span className="font-mono text-[8px] uppercase tracking-wider opacity-60 mt-1">REAL-TIME PORT SPEED</span>
                </div>
              </div>

              {/* Server health card */}
              <div className="bg-foreground/5 p-4 rounded-2xl border border-border-subtle flex flex-col justify-between aspect-square">
                <div className="flex justify-between items-center">
                  <Globe className="w-5 h-5 text-accent" />
                  <span className="font-mono text-[8px] opacity-60">SSD HEALTH</span>
                </div>
                <div className="flex flex-col items-start mt-4">
                  <span className="text-[1.8vw] font-display font-bold">100%</span>
                  <span className="font-mono text-[8px] uppercase tracking-wider opacity-60 mt-1">OPTICAL GRIDS SAFE</span>
                </div>
              </div>

            </div>

            {/* Bottom active notification banner */}
            <div className="flex justify-between items-center font-mono text-[9px] uppercase tracking-widest border-t border-border-subtle pt-4 opacity-70">
              <div>HOST // DHAKA-CENTER-1</div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                <span>ALL SYSTEMS STABLE</span>
              </div>
            </div>

          </div>
        </div>

        {/* Step details copy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end z-20 w-full relative">
          <div className="lg:col-span-8 flex flex-col items-start text-left max-w-xl">
            <span className="font-mono text-xs text-accent uppercase tracking-widest mb-3">
              {storySteps[activeTab].label}
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold uppercase mb-4 leading-none select-none">
              {storySteps[activeTab].title}
            </h2>
            <p className="text-sm font-sans text-foreground/75 leading-relaxed">
              {storySteps[activeTab].desc}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-2 font-mono text-[10px] w-full">
            {storySteps.map((step, idx) => (
              <div 
                key={idx}
                className={`flex justify-between items-center border-b border-border-subtle py-2 px-3 transition-all duration-300 ${
                  activeTab === idx 
                    ? "bg-accent/15 border-accent text-accent font-bold" 
                    : "opacity-40"
                }`}
              >
                <span>{step.label}</span>
                <span>{activeTab === idx ? "[ ACTIVE ]" : "[ STDBY ]"}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
