"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import { Sparkles, ShieldAlert, HeartHandshake } from "lucide-react";

export function BentoGrid() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
    }

    const ctx = gsap.context(() => {
      gsap.from(".outcome-card", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const outcomes = [
    {
      title: "Click & Launch",
      desc: "Get your website up and running in minutes. Complete with simple 1-click setup for WordPress, e-commerce storefronts, and portfolios.",
      icon: <Sparkles className="w-8 h-8 text-indigo-600" />,
      colorClass: "hover:shadow-indigo-500/10",
    },
    {
      title: "Bulletproof Security",
      desc: "Rest easy knowing your business is fully protected. Standard with free SSL certificates, active spam filters, and daily automated backups.",
      icon: <ShieldAlert className="w-8 h-8 text-indigo-600" />,
      colorClass: "hover:shadow-sky-500/10",
    },
    {
      title: "Always-On Support",
      desc: "You are never on your own. Connect instantly to our friendly, localized priority support experts who are ready to guide you 24 hours a day.",
      icon: <HeartHandshake className="w-8 h-8 text-indigo-600" />,
      colorClass: "hover:shadow-violet-500/10",
    },
  ];

  return (
    <section id="outcomes-section" ref={containerRef} className="py-24 px-6 max-w-7xl mx-auto bg-transparent relative z-10">
      
      {/* Editorial outcomes header */}
      <div className="mb-16 text-center max-w-xl mx-auto">
        <span className="font-mono text-xs text-indigo-600 uppercase tracking-widest block mb-2">// INTUITIVE FEATURES</span>
        <h2 className="text-3xl md:text-5xl font-display font-extrabold uppercase tracking-tight text-slate-900 leading-none">Designed for Growth</h2>
        <p className="mt-4 text-sm text-slate-500 font-sans leading-relaxed">
          Everything your local business needs to expand online, built into a simple, reliable, and trustworthy platform.
        </p>
      </div>

      {/* 3-Column Outcomes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {outcomes.map((outcome, i) => (
          <div
            key={i}
            className={`outcome-card relative p-8 rounded-3xl border border-slate-100 bg-white hover:border-indigo-100 hover:shadow-2xl transition-all duration-500 ${outcome.colorClass} flex flex-col items-start text-left`}
          >
            {/* Elegant Icon circle */}
            <div className="w-16 h-16 rounded-2xl bg-indigo-50/50 flex items-center justify-center mb-6">
              {outcome.icon}
            </div>

            <h3 className="text-xl font-display font-extrabold uppercase text-slate-900 mb-3">
              {outcome.title}
            </h3>
            
            <p className="text-sm text-slate-500 font-sans leading-relaxed">
              {outcome.desc}
            </p>
          </div>
        ))}
      </div>

    </section>
  );
}
