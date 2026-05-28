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
        y: -30,
        ease: "none",
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  const storySteps = [
    { label: "01 // EASY CONSOLE", title: "Intelligent Control Panel", desc: "A beautifully clean, minimalist panel giving you total control over your applications, files, and databases in seconds." },
    { label: "02 // LIVE METRICS", title: "Real-Time Site Diagnostics", desc: "Monitor your server health, site traffic, and memory load dynamically with simple, elegant dials and charts." },
    { label: "03 // LOCAL SPEED", title: "Direct BDIX Connection", desc: "Automated local routing gives your visitors in Bangladesh sub-5ms latency, loading your pages instantly." },
    { label: "04 // PROTECTION", title: "Automated Safety Backups", desc: "Rest easy with daily, automated backups stored securely on isolated vaults. Restore in a single click." }
  ];

  return (
    <section ref={containerRef} className="relative h-[300vh] bg-transparent">
      
      {/* Sticky full screen canvas wrapper */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between p-8 md:p-16 border-y border-slate-100 bg-white/50 backdrop-blur-sm">
        
        {/* Dashboard Showcase Header */}
        <div className="flex justify-between items-center w-full font-sans text-xs font-semibold uppercase tracking-widest text-slate-400 z-20">
          <div>Control Panel Showcase</div>
          <div className="flex items-center gap-2 text-indigo-600">
            <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-ping" />
            <span>Operational Suite v4.2</span>
          </div>
        </div>

        {/* Dynamic Visual Dashboard Mockup (Light Theme Redesign) */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 p-4">
          <div 
            ref={dashboardRef}
            className="w-full max-w-3xl aspect-video bg-white rounded-3xl p-6 shadow-2xl border border-slate-100 flex flex-col justify-between pointer-events-auto select-none"
            style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
            data-cursor-hover="true"
          >
            {/* Header bar of mock dashboard */}
            <div className="flex justify-between items-center w-full border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-400 rounded-full" />
                <div className="w-3 h-3 bg-amber-400 rounded-full" />
                <div className="w-3 h-3 bg-green-400 rounded-full" />
                <span className="font-sans text-[10px] font-bold tracking-wide text-slate-400 ml-4">CONSOLE // GETYOURHOST.COM</span>
              </div>
              <div className="font-sans text-[10px] bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full font-bold">[ ACTIVE ]</div>
            </div>

            {/* Inner Dashboard Core Elements */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-6 h-full items-center">
              
              {/* CPU load card */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex flex-col justify-between aspect-square shadow-sm">
                <div className="flex justify-between items-center">
                  <Activity className="w-5 h-5 text-indigo-600" />
                  <span className="font-sans text-[9px] font-bold text-slate-400">CORE STATUS</span>
                </div>
                <div className="flex flex-col items-start mt-4">
                  <span className="text-[1.8vw] font-display font-extrabold text-slate-800">12%</span>
                  <span className="font-sans text-[9px] uppercase tracking-wider text-slate-400 mt-1">CPU THREAD LOAD</span>
                </div>
              </div>

              {/* Bandwidth card */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex flex-col justify-between aspect-square shadow-sm">
                <div className="flex justify-between items-center">
                  <Network className="w-5 h-5 text-indigo-600" />
                  <span className="font-sans text-[9px] font-bold text-slate-400">BDIX LOCAL</span>
                </div>
                <div className="flex flex-col items-start mt-4">
                  <span className="text-[1.8vw] font-display font-extrabold text-slate-800">9.8 Gbps</span>
                  <span className="font-sans text-[9px] uppercase tracking-wider text-slate-400 mt-1">PEERING SPEED</span>
                </div>
              </div>

              {/* Server health card */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex flex-col justify-between aspect-square shadow-sm">
                <div className="flex justify-between items-center">
                  <Globe className="w-5 h-5 text-indigo-600" />
                  <span className="font-sans text-[9px] font-bold text-slate-400">STORAGE STATE</span>
                </div>
                <div className="flex flex-col items-start mt-4">
                  <span className="text-[1.8vw] font-display font-extrabold text-slate-800">100%</span>
                  <span className="font-sans text-[9px] uppercase tracking-wider text-slate-400 mt-1">SSD INTEGRITY</span>
                </div>
              </div>

            </div>

            {/* Bottom active notification banner */}
            <div className="flex justify-between items-center font-sans text-[10px] uppercase tracking-wider border-t border-slate-100 pt-4 text-slate-400 font-semibold">
              <div>DC // DHAKA-GRID-01</div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                <span>ALL SYSTEMS SECURED</span>
              </div>
            </div>

          </div>
        </div>

        {/* Step details copy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end z-20 w-full relative">
          <div className="lg:col-span-8 flex flex-col items-start text-left max-w-xl">
            <span className="font-sans text-xs text-indigo-600 font-bold uppercase tracking-widest mb-3">
              {storySteps[activeTab].label}
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-extrabold uppercase mb-4 leading-none text-slate-950">
              {storySteps[activeTab].title}
            </h2>
            <p className="text-sm font-sans text-slate-500 leading-relaxed">
              {storySteps[activeTab].desc}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-2 font-sans text-xs w-full font-semibold">
            {storySteps.map((step, idx) => (
              <div 
                key={idx}
                className={`flex justify-between items-center border-b border-slate-100 py-2 px-3 transition-all duration-300 rounded-lg ${
                  activeTab === idx 
                    ? "bg-indigo-50 border-indigo-100 text-indigo-600 font-bold" 
                    : "opacity-40 text-slate-500"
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
