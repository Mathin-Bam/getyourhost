"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import { Server, Compass, Network, Activity, Globe, ShieldCheck, Database, Key, Cpu, Zap, Eye, Wifi } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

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
          y: 180, 
          rotationX: 35, 
          rotationY: -10, 
          rotationZ: 3,
          scale: 0.85,
          opacity: 0,
        },
        { 
          y: 0, 
          rotationX: 12, 
          rotationY: -4, 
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
            
            {/* 1. Header bar of mock dashboard */}
            <div className="flex justify-between items-center w-full border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-400 rounded-full" />
                <div className="w-3 h-3 bg-amber-400 rounded-full" />
                <div className="w-3 h-3 bg-green-400 rounded-full" />
                
                {/* Dynamically changing header name based on active step */}
                <span className="font-sans text-[10px] font-bold tracking-wider text-slate-400 ml-4">
                  {activeTab === 0 && "CONSOLE // cPANEL CONTROL"}
                  {activeTab === 1 && "TELEMETRY // PERFORMANCE MONITOR"}
                  {activeTab === 2 && "BDIX ROUTING // LOCAL SPEED PATH"}
                  {activeTab === 3 && "FIREWALL // THREAT SECURITY PANEL"}
                </span>
              </div>
              <div className="font-sans text-[10px] bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full font-bold">[ SECURED NODE ]</div>
            </div>

            {/* 2. Dynamic Content Window using Framer Motion */}
            <div className="my-6 h-full items-center flex relative w-full overflow-hidden">
              <AnimatePresence mode="wait">
                
                {/* STEP 1 VISUAL: EASY CONSOLE */}
                {activeTab === 0 && (
                  <motion.div
                    key="console"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="flex gap-4 w-full h-full"
                  >
                    {/* Sidebar mockup */}
                    <div className="w-1/4 bg-slate-50 rounded-xl p-3 flex flex-col gap-2 border border-slate-100 shadow-inner">
                      <div className="h-6 w-16 bg-indigo-100/50 rounded mb-2"></div>
                      <div className="flex items-center gap-2 p-2 bg-indigo-50 text-indigo-600 rounded-lg shadow-sm"><Globe className="w-4 h-4"/><span className="text-[9px] font-bold">Domains</span></div>
                      <div className="flex items-center gap-2 p-2 text-slate-400 hover:text-indigo-600 transition-colors"><Database className="w-4 h-4"/><span className="text-[9px] font-bold">Databases</span></div>
                      <div className="flex items-center gap-2 p-2 text-slate-400 hover:text-indigo-600 transition-colors"><Key className="w-4 h-4"/><span className="text-[9px] font-bold">Security</span></div>
                      <div className="flex items-center gap-2 p-2 text-slate-400 hover:text-indigo-600 transition-colors"><Network className="w-4 h-4"/><span className="text-[9px] font-bold">DNS</span></div>
                      <div className="mt-auto h-8 bg-slate-200/50 rounded flex items-center justify-center text-[9px] font-bold text-slate-400">Settings</div>
                    </div>
                    {/* Main content mockup */}
                    <div className="w-3/4 flex flex-col gap-4">
                      <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-100 shadow-sm">
                        <div>
                          <div className="text-[14px] font-bold text-slate-800">Primary Domain</div>
                          <div className="text-[10px] text-green-500 font-bold mt-1 flex items-center gap-1"><span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> getyourhost.com</div>
                        </div>
                        <div className="px-3 py-1 bg-indigo-600 text-white rounded-lg text-[9px] font-bold shadow-md">Manage Site</div>
                      </div>
                      <div className="grid grid-cols-2 gap-4 h-full">
                        <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 shadow-sm flex flex-col justify-between">
                          <div className="text-[10px] font-bold text-slate-400 mb-2 uppercase tracking-wider">Quick Shortcuts</div>
                          <div className="flex flex-wrap gap-2">
                            <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center shadow-sm border border-indigo-100"><Server className="w-5 h-5 text-indigo-600"/></div>
                            <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center shadow-sm border border-indigo-100"><Activity className="w-5 h-5 text-indigo-600"/></div>
                            <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center shadow-sm border border-indigo-100"><Globe className="w-5 h-5 text-indigo-600"/></div>
                            <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center shadow-sm border border-indigo-100"><Cpu className="w-5 h-5 text-indigo-600"/></div>
                          </div>
                        </div>
                        <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 shadow-sm">
                           <div className="text-[10px] font-bold text-slate-400 mb-2 uppercase tracking-wider">System Info</div>
                           <div className="flex justify-between text-[9px] border-b border-slate-200 py-1.5"><span className="text-slate-500">OS</span><span className="font-bold text-slate-800 bg-slate-200 px-1.5 rounded">Ubuntu 22.04</span></div>
                           <div className="flex justify-between text-[9px] border-b border-slate-200 py-1.5"><span className="text-slate-500">PHP</span><span className="font-bold text-slate-800 bg-slate-200 px-1.5 rounded">v8.2.0</span></div>
                           <div className="flex justify-between text-[9px] py-1.5"><span className="text-slate-500">IP</span><span className="font-bold text-slate-800 font-mono">192.168.1.1</span></div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STEP 2 VISUAL: LIVE METRICS */}
                {activeTab === 1 && (
                  <motion.div
                    key="metrics"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-col gap-4 w-full h-full"
                  >
                    <div className="flex gap-4">
                      <div className="w-1/3 bg-slate-50 rounded-xl p-4 border border-slate-100 shadow-sm flex items-center gap-4">
                        <div className="relative w-12 h-12 rounded-full border-4 border-indigo-100 flex items-center justify-center">
                           <svg className="absolute top-[-4px] left-[-4px] w-12 h-12 transform -rotate-90 text-indigo-600" viewBox="0 0 100 100">
                             <circle cx="50" cy="50" r="46" fill="transparent" stroke="currentColor" strokeWidth="8" strokeDasharray="289" strokeDashoffset="240" />
                           </svg>
                          <span className="text-[12px] font-bold text-indigo-600">12%</span>
                        </div>
                        <div>
                          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">CPU Load</div>
                          <div className="text-[9px] text-slate-500 mt-1 font-medium">16 Cores Active</div>
                        </div>
                      </div>
                      <div className="w-1/3 bg-slate-50 rounded-xl p-4 border border-slate-100 shadow-sm flex items-center gap-4">
                        <div className="relative w-12 h-12 rounded-full border-4 border-emerald-100 flex items-center justify-center">
                          <svg className="absolute top-[-4px] left-[-4px] w-12 h-12 transform -rotate-90 text-emerald-500" viewBox="0 0 100 100">
                             <circle cx="50" cy="50" r="46" fill="transparent" stroke="currentColor" strokeWidth="8" strokeDasharray="289" strokeDashoffset="180" />
                           </svg>
                          <span className="text-[12px] font-bold text-emerald-500">4GB</span>
                        </div>
                        <div>
                          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">RAM Usage</div>
                          <div className="text-[9px] text-slate-500 mt-1 font-medium">32GB Available</div>
                        </div>
                      </div>
                      <div className="w-1/3 bg-slate-50 rounded-xl p-4 border border-slate-100 shadow-sm flex flex-col justify-center">
                        <div className="text-[10px] font-bold text-slate-400 flex justify-between uppercase tracking-wider"><span>Network I/O</span><span className="text-indigo-600 font-mono">950 Mbps</span></div>
                        <div className="w-full h-2 bg-slate-200 rounded-full mt-3 overflow-hidden shadow-inner">
                          <div className="h-full bg-indigo-600 w-[85%] rounded-full relative">
                             <div className="absolute top-0 right-0 bottom-0 w-4 bg-white/30 animate-pulse"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 shadow-sm flex-1 relative overflow-hidden">
                      <div className="flex justify-between items-center mb-2 z-10 relative">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Live Traffic (Requests/sec)</span>
                        <span className="flex items-center gap-1.5 text-[9px] font-bold text-green-500 bg-green-50 px-2 py-0.5 rounded-full border border-green-100"><span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping"></span> LIVE</span>
                      </div>
                      <svg className="absolute bottom-0 left-0 w-full h-32 text-indigo-500/10" viewBox="0 0 1000 300" fill="currentColor" preserveAspectRatio="none">
                        <path d="M0,300 L0,250 C 50,250 80,150 120,180 C 160,210 180,100 220,120 C 260,140 280,220 320,200 C 360,180 380,80 420,90 C 460,100 480,240 520,210 C 560,180 580,50 620,70 C 660,90 680,200 720,180 C 760,160 780,100 820,110 C 860,120 880,220 920,200 C 960,180 980,150 1000,160 L1000,300 Z" />
                      </svg>
                      <svg className="absolute bottom-0 left-0 w-full h-32 text-indigo-600" viewBox="0 0 1000 300" fill="none" stroke="currentColor" preserveAspectRatio="none">
                        <path vectorEffect="non-scaling-stroke" strokeWidth="3" d="M0,250 C 50,250 80,150 120,180 C 160,210 180,100 220,120 C 260,140 280,220 320,200 C 360,180 380,80 420,90 C 460,100 480,240 520,210 C 560,180 580,50 620,70 C 660,90 680,200 720,180 C 760,160 780,100 820,110 C 860,120 880,220 920,200 C 960,180 980,150 1000,160" />
                      </svg>
                      {/* Grid lines */}
                      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
                    </div>
                  </motion.div>
                )}

                {/* STEP 3 VISUAL: LOCAL SPEED */}
                {activeTab === 2 && (
                  <motion.div
                    key="speed"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="flex gap-4 w-full h-full"
                  >
                    <div className="w-1/2 bg-slate-50 rounded-xl p-6 border border-slate-100 shadow-sm flex flex-col items-center justify-center relative overflow-hidden">
                      {/* Concentric ping rings */}
                      <div className="absolute w-56 h-56 border border-indigo-200 rounded-full animate-[ping_3s_ease-out_infinite] opacity-20"></div>
                      <div className="absolute w-40 h-40 border border-indigo-300 rounded-full animate-[ping_2s_ease-out_infinite] opacity-40"></div>
                      <div className="absolute w-24 h-24 border border-indigo-400 rounded-full opacity-60"></div>
                      <div className="w-14 h-14 bg-indigo-600 rounded-full flex items-center justify-center text-white z-10 shadow-lg shadow-indigo-300">
                        <Zap className="w-6 h-6" />
                      </div>
                      <div className="mt-6 text-center z-10 bg-white/80 backdrop-blur px-4 py-2 rounded-xl border border-white">
                        <div className="text-4xl font-black text-slate-800 tracking-tighter">1.2<span className="text-xl text-slate-400 font-bold ml-1">ms</span></div>
                        <div className="text-[9px] font-bold text-indigo-600 uppercase tracking-widest mt-1">Average Latency</div>
                      </div>
                    </div>
                    <div className="w-1/2 flex flex-col gap-4">
                      <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 shadow-sm flex-1 flex flex-col justify-center">
                        <div className="text-[10px] font-bold text-slate-400 mb-4 uppercase tracking-wider">Routing Path</div>
                        <div className="flex items-center justify-between px-2">
                          <div className="text-center relative z-10">
                            <div className="w-10 h-10 bg-white rounded-full mx-auto flex items-center justify-center mb-2 shadow-sm border border-slate-200"><Globe className="w-5 h-5 text-slate-500"/></div>
                            <div className="text-[10px] font-bold text-slate-600">Client</div>
                          </div>
                          <div className="flex-1 border-t-2 border-dashed border-indigo-300 mx-[-10px] relative z-0">
                            <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 bg-indigo-100 text-indigo-700 text-[9px] font-bold px-3 py-1 rounded-full border border-indigo-200">BDIX Node</div>
                            <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-1.5 h-1.5 bg-indigo-500 rounded-full animate-ping"></div>
                          </div>
                          <div className="text-center relative z-10">
                            <div className="w-10 h-10 bg-indigo-600 rounded-full mx-auto flex items-center justify-center mb-2 shadow-md shadow-indigo-200"><Server className="w-5 h-5 text-white"/></div>
                            <div className="text-[10px] font-bold text-indigo-600">Server</div>
                          </div>
                        </div>
                      </div>
                      <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 shadow-sm flex-1">
                        <div className="flex justify-between items-center mb-3">
                          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Direct Bandwidth</div>
                          <div className="text-[14px] font-bold text-green-500 font-mono">9.8 Gbps</div>
                        </div>
                        <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden shadow-inner">
                          <div className="h-full bg-[linear-gradient(90deg,#22c55e,#4ade80)] w-[98%] rounded-full relative">
                            <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.2)_50%,transparent_75%)] bg-[length:1rem_1rem] animate-[shimmer_1s_linear_infinite]"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STEP 4 VISUAL: SECURITY ALERTS & PROTECTION */}
                {activeTab === 3 && (
                  <motion.div
                    key="protection"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="flex gap-4 w-full h-full"
                  >
                    <div className="w-2/3 bg-slate-50 rounded-xl p-4 border border-slate-100 shadow-sm flex flex-col relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-bl-[100px] pointer-events-none"></div>
                      <div className="flex justify-between items-center mb-4 relative z-10">
                        <div className="flex items-center gap-2">
                          <ShieldCheck className="w-5 h-5 text-emerald-500" />
                          <span className="text-[12px] font-bold text-slate-800 uppercase tracking-wide">Firewall Log</span>
                        </div>
                        <div className="px-2 py-1 bg-emerald-100/50 text-emerald-600 border border-emerald-200 rounded text-[9px] font-bold uppercase tracking-wider flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span> Active</div>
                      </div>
                      <div className="flex-1 flex flex-col gap-2 relative z-10">
                        {[
                          { time: "10:42:12 AM", event: "Blocked SQL Injection", ip: "192.16x.x" },
                          { time: "10:41:05 AM", event: "Mitigated DDoS Probe", ip: "45.22x.x" },
                          { time: "10:39:44 AM", event: "Rejected Brute Force", ip: "8.14x.x" }
                        ].map((log, i) => (
                          <div key={i} className="flex justify-between items-center bg-white border border-slate-100 shadow-sm rounded-lg p-2.5 text-[10px]">
                            <div className="flex gap-3 items-center">
                              <span className="text-slate-400 font-mono">{log.time}</span>
                              <span className="text-slate-700 font-medium">{log.event}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-slate-400 font-mono text-[9px]">{log.ip}</span>
                              <span className="text-red-600 font-bold bg-red-50 px-1.5 py-0.5 rounded text-[9px] uppercase">Blocked</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="w-1/3 flex flex-col gap-4">
                      <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 shadow-sm flex-1 flex flex-col items-center justify-center text-center relative overflow-hidden group hover:border-emerald-200 transition-colors">
                        <div className="absolute inset-0 bg-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <Globe className="w-6 h-6 text-emerald-500 mb-2" />
                        <div className="text-[12px] font-bold text-slate-800 uppercase tracking-wide">SSL Cert</div>
                        <div className="text-[9px] text-emerald-600 font-bold bg-emerald-100 border border-emerald-200 px-3 py-1 rounded-full mt-2 shadow-sm">Wildcard Valid</div>
                      </div>
                      <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 shadow-sm flex-1 flex flex-col items-center justify-center text-center">
                        <Eye className="w-6 h-6 text-indigo-600 mb-2" />
                        <div className="text-[12px] font-bold text-slate-800 uppercase tracking-wide">Auto-Scan</div>
                        <div className="text-[9px] text-slate-500 mt-2 font-medium bg-slate-200/50 px-2 py-1 rounded">Last scan: 2m ago</div>
                      </div>
                    </div>
                  </motion.div>
                )}

              </AnimatePresence>
            </div>

            {/* 3. Bottom active notification banner */}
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
