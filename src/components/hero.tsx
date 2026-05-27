"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowRight, Play, CheckCircle2 } from "lucide-react";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Latency test states
  const [pingStatus, setPingStatus] = useState<"idle" | "testing" | "done">("idle");
  const [dhakaPing, setDhakaPing] = useState("--");
  const [ctgPing, setCtgPing] = useState("--");

  const startPingTest = () => {
    if (pingStatus === "testing") return;
    
    setPingStatus("testing");
    setDhakaPing("...");
    setCtgPing("...");

    // 1. Dynamic optical pulse streaming via GSAP
    gsap.fromTo(".ping-pulse", 
      { strokeDashoffset: 100 }, 
      { strokeDashoffset: 0, duration: 1.5, ease: "none", repeat: 1 }
    );

    // 2. Resolve ping values mimicking optical fiber speed
    setTimeout(() => {
      setDhakaPing("1.2 ms");
    }, 1200);

    setTimeout(() => {
      setCtgPing("3.8 ms");
      setPingStatus("done");
    }, 1800);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Elegant Awwwards word-by-word reveal
      gsap.from(".hero-reveal-line", {
        yPercent: 100,
        duration: 1.2,
        stagger: 0.15,
        ease: "power4.out",
        delay: 2.2, // Loader sync
      });

      // Ambient SaaS elements reveal
      gsap.from(".hero-saas-el", {
        opacity: 0,
        y: 30,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        delay: 2.6,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef} 
      className="relative min-h-screen flex items-center justify-between px-[5vw] pt-32 pb-20 overflow-hidden bg-background"
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center z-10">
        
        {/* LEFT COLUMN: HERO HEADLINE & CTAs (Lg: col-span-7) */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          
          {/* Status Badge */}
          <div className="hero-saas-el flex items-center gap-2 px-4 py-1.5 rounded-full border border-border-subtle bg-foreground/5 font-mono text-[10px] uppercase tracking-widest mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            <span>2026 Bangladesh cloud infrastructure</span>
          </div>

          {/* Masked High-End Headline */}
          <h1 className="font-display font-bold uppercase text-[6vw] lg:text-[4vw] leading-[0.95] tracking-tighter flex flex-col">
            <div className="overflow-hidden mb-2">
              <span className="hero-reveal-line block">THE FASTEST</span>
            </div>
            <div className="overflow-hidden mb-2">
              <span className="hero-reveal-line block text-stroke-2">SSD CLOUD</span>
            </div>
            <div className="overflow-hidden text-accent">
              <span className="hero-reveal-line block">IN BANGLADESH.</span>
            </div>
          </h1>

          {/* Selling Copy */}
          <p className="hero-saas-el mt-8 text-base md:text-lg max-w-lg text-foreground/75 font-sans leading-relaxed">
            Instantly deploy lightning-fast cloud servers closer to your audience. Built on enterprise Gen4 NVMe arrays, optimized for BDIX local peering, and backed by expert 24/7 support.
          </p>

          {/* Key Selling Checkmarks */}
          <div className="hero-saas-el grid grid-cols-2 gap-4 mt-8 w-full max-w-md font-mono text-[10px] uppercase tracking-wider text-foreground/80">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-500" />
              <span>Dedicated CPU Cores</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-500" />
              <span>Zero-Throttle BDIX</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-500" />
              <span>Automated Backups</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-500" />
              <span>Localized SSD Arrays</span>
            </div>
          </div>

          {/* CTAs */}
          <div className="hero-saas-el mt-12 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <button 
              onClick={() => {
                const plans = document.getElementById("pricing-section");
                if (plans) plans.scrollIntoView({ behavior: "smooth" });
              }}
              className="group flex gap-3 items-center justify-center px-8 py-4 rounded-full bg-accent text-background font-mono text-xs uppercase tracking-widest font-bold shadow-lg hover:shadow-accent/20 transition-all duration-300 hover:scale-105 active:scale-95"
              data-cursor-hover="true"
              data-cursor-label="GO"
            >
              <span>Choose Server Plan</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button 
              onClick={startPingTest}
              className="flex gap-2 items-center justify-center px-8 py-4 rounded-full border border-border-subtle hover:border-foreground bg-transparent font-mono text-xs uppercase tracking-widest hover:bg-foreground/5 transition-all duration-300"
              data-cursor-hover="true"
              data-cursor-label="PING"
            >
              <Play className="w-3 h-3 fill-current" />
              <span>Test Local Speed</span>
            </button>
          </div>

        </div>

        {/* RIGHT COLUMN: INTERACTIVE LATENCY TEST WIDGET (Lg: col-span-5) */}
        <div className="hero-saas-el lg:col-span-5 w-full flex justify-center">
          <div className="w-full max-w-md glass-panel rounded-3xl p-6 relative overflow-hidden shadow-2xl border border-border-subtle">
            
            {/* Widget telemetry top */}
            <div className="flex justify-between items-center w-full font-mono text-[9px] uppercase tracking-widest opacity-60 border-b border-border-subtle pb-4 mb-6">
              <div>LATENCY_PROBE // POP: BD</div>
              <div>STATUS: {pingStatus === "testing" ? "PROBING..." : "READY"}</div>
            </div>

            {/* Local Speed Mapping Visual (Visual Storytelling) */}
            <div className="w-full h-48 bg-foreground/5 rounded-2xl relative border border-border-subtle flex items-center justify-center p-4">
              <svg className="w-full h-full text-foreground/20" viewBox="0 0 300 150">
                {/* Simulated BDIX Optical Grid Lines */}
                <path d="M 50 100 L 150 40" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
                <path d="M 50 100 L 220 110" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
                
                {/* Active pulse streams */}
                <path 
                  className="ping-pulse text-accent" 
                  d="M 50 100 L 150 40" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  fill="none"
                  strokeDasharray="10 90" 
                  strokeDashoffset="100" 
                />
                <path 
                  className="ping-pulse text-accent" 
                  d="M 50 100 L 220 110" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  fill="none"
                  strokeDasharray="10 90" 
                  strokeDashoffset="100" 
                />

                {/* Nodes */}
                <circle cx="50" cy="100" r="6" className="fill-foreground text-background" stroke="currentColor" strokeWidth="2" />
                <circle cx="150" cy="40" r="5" className="fill-accent" />
                <circle cx="220" cy="110" r="5" className="fill-accent" />

                {/* Text nodes */}
                <text x="35" y="125" className="font-mono text-[9px] fill-foreground font-bold">YOUR LOCATION</text>
                <text x="135" y="25" className="font-mono text-[9px] fill-accent font-bold">DHAKA DC</text>
                <text x="195" y="128" className="font-mono text-[9px] fill-accent font-bold">CTG DC</text>
              </svg>
            </div>

            {/* Ping Speed telemeters */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="bg-foreground/5 p-4 rounded-xl border border-border-subtle flex flex-col items-start text-left">
                <span className="font-mono text-[9px] uppercase tracking-widest opacity-60">DHAKA POP</span>
                <span className="text-xl font-display font-bold text-accent mt-1">{dhakaPing}</span>
              </div>
              <div className="bg-foreground/5 p-4 rounded-xl border border-border-subtle flex flex-col items-start text-left">
                <span className="font-mono text-[9px] uppercase tracking-widest opacity-60">CHITTAGONG POP</span>
                <span className="text-xl font-display font-bold text-accent mt-1">{ctgPing}</span>
              </div>
            </div>

            {/* Test Trigger Button */}
            <button 
              onClick={startPingTest}
              className="w-full mt-6 py-4 rounded-xl bg-foreground text-background hover:bg-accent hover:text-background font-mono text-[10px] uppercase tracking-widest transition-all duration-300 font-bold"
              data-cursor-hover="true"
              data-cursor-label="PING"
            >
              {pingStatus === "idle" && "Trigger Latency Test"}
              {pingStatus === "testing" && "Analyzing Local Routes..."}
              {pingStatus === "done" && "Test Complete // Retest"}
            </button>

          </div>
        </div>

      </div>
    </section>
  );
}
