"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import { Sparkles, ShieldCheck, HeartHandshake, Check, ShieldAlert } from "lucide-react";
import { motion } from "framer-motion";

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

  return (
    <section id="outcomes-section" ref={containerRef} className="py-24 px-6 max-w-7xl mx-auto bg-transparent relative z-10">
      
      {/* Outcomes Section Header */}
      <div className="mb-20 text-center max-w-xl mx-auto">
        <span className="font-mono text-xs text-indigo-600 uppercase tracking-widest block mb-2">// INTUITIVE SYSTEM</span>
        <h2 className="text-3xl md:text-5xl font-display font-extrabold uppercase tracking-tight text-slate-900 leading-none">Designed for Growth</h2>
        <p className="mt-4 text-sm text-slate-500 font-sans leading-relaxed">
          Everything your business needs to succeed online, packed into a simple, reliable, and highly visual dashboard.
        </p>
      </div>

      {/* 3-Column Outcomes Grid with Embedded Micro-Illustrations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        
        {/* CARD 1: CLICK & LAUNCH */}
        <div className="outcome-card relative p-8 rounded-3xl border border-slate-100 bg-white hover:border-indigo-100 hover:shadow-2xl transition-all duration-500 flex flex-col justify-between text-left overflow-hidden">
          <div>
            {/* Header / Icon */}
            <div className="w-12 h-12 rounded-2xl bg-indigo-50/50 flex items-center justify-center mb-6">
              <Sparkles className="w-6 h-6 text-indigo-600" />
            </div>
            
            <h3 className="text-xl font-display font-extrabold uppercase text-slate-900 mb-3">
              Click & Launch
            </h3>
            
            <p className="text-sm text-slate-500 font-sans leading-relaxed mb-8">
              Get your website up and running in minutes. Complete with simple 1-click setups for WordPress, e-commerce storefronts, and portfolios.
            </p>
          </div>

          {/* Micro-Illustration: Site Installer Panel */}
          <div className="w-full h-36 bg-slate-50 rounded-2xl border border-slate-100 p-4 flex flex-col justify-between relative overflow-hidden mt-4">
            <div className="flex justify-between items-center w-full">
              <span className="font-mono text-[9px] uppercase tracking-wider text-slate-400 font-bold">App Installer</span>
              <span className="text-[9px] bg-green-50 text-green-600 font-bold px-2 py-0.5 rounded-full">WordPress</span>
            </div>
            
            <div className="my-3 flex flex-col gap-1.5">
              <div className="flex justify-between font-sans text-[10px] text-slate-500 font-semibold">
                <span>Deploying Storefront...</span>
                <span>85%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-200/60 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-indigo-600 rounded-full"
                  animate={{ width: ["0%", "85%"] }}
                  transition={{ duration: 2.5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
                />
              </div>
            </div>

            <div className="flex items-center gap-2 text-[9px] text-slate-400 font-sans font-medium">
              <Check className="w-3.5 h-3.5 text-green-500" />
              <span>Database Sync Active</span>
            </div>
          </div>
        </div>

        {/* CARD 2: BULLETPROOF SECURITY */}
        <div className="outcome-card relative p-8 rounded-3xl border border-slate-100 bg-white hover:border-indigo-100 hover:shadow-2xl transition-all duration-500 flex flex-col justify-between text-left overflow-hidden">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-indigo-50/50 flex items-center justify-center mb-6">
              <ShieldAlert className="w-6 h-6 text-indigo-600" />
            </div>
            
            <h3 className="text-xl font-display font-extrabold uppercase text-slate-900 mb-3">
              Bulletproof Security
            </h3>
            
            <p className="text-sm text-slate-500 font-sans leading-relaxed mb-8">
              Rest easy knowing your business is fully protected. Standard with free active SSL certificates, dedicated firewalls, and daily automated backups.
            </p>
          </div>

          {/* Micro-Illustration: Secure Shield Widget */}
          <div className="w-full h-36 bg-slate-50 rounded-2xl border border-slate-100 p-4 flex items-center justify-between relative overflow-hidden mt-4">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[9px] uppercase tracking-wider text-slate-400 font-bold">Network Firewall</span>
              <span className="text-[14px] font-display font-extrabold text-slate-800 uppercase leading-none">SSL ACTIVE</span>
              <span className="text-[9px] text-slate-400 font-sans font-medium">Auto-renewing daily</span>
            </div>

            {/* Shield and connection loops */}
            <div className="relative flex items-center justify-center pr-4">
              <motion.div 
                className="w-14 h-14 rounded-full border-2 border-indigo-100 flex items-center justify-center bg-white"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <ShieldCheck className="w-6 h-6 text-indigo-600" />
              </motion.div>
            </div>
          </div>
        </div>

        {/* CARD 3: ALWAYS-ON SUPPORT */}
        <div className="outcome-card relative p-8 rounded-3xl border border-slate-100 bg-white hover:border-indigo-100 hover:shadow-2xl transition-all duration-500 flex flex-col justify-between text-left overflow-hidden">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-indigo-50/50 flex items-center justify-center mb-6">
              <HeartHandshake className="w-6 h-6 text-indigo-600" />
            </div>
            
            <h3 className="text-xl font-display font-extrabold uppercase text-slate-900 mb-3">
              Always-On Support
            </h3>
            
            <p className="text-sm text-slate-500 font-sans leading-relaxed mb-8">
              You are never on your own. Connect instantly to our friendly, localized priority support experts who are ready to guide you 24 hours a day.
            </p>
          </div>

          {/* Micro-Illustration: Chat Mock Widget */}
          <div className="w-full h-36 bg-slate-50 rounded-2xl border border-slate-100 p-4 flex flex-col justify-between relative overflow-hidden mt-4">
            <div className="flex justify-between items-center w-full border-b border-slate-200/50 pb-2">
              <span className="font-mono text-[9px] uppercase tracking-wider text-slate-400 font-bold">Support Agent</span>
              <span className="text-[9px] text-green-500 font-sans font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                Online
              </span>
            </div>

            <div className="flex flex-col gap-2 my-2 w-full">
              <div className="bg-indigo-600 text-white text-[10px] font-sans font-medium px-3 py-1.5 rounded-2xl rounded-bl-none self-start max-w-[80%]">
                Hi! EPYC core deployed successfully! ⚡️
              </div>
            </div>

            <span className="text-[9px] text-slate-400 font-sans font-medium text-left">
              Average response time: 2 minutes
            </span>
          </div>
        </div>

      </div>

    </section>
  );
}
