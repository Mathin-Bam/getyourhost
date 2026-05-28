"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowRight, Play, Star, Sparkles } from "lucide-react";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Smooth fade-ups for clean SaaS layout
      gsap.from(".hero-item", {
        opacity: 0,
        y: 40,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        delay: 1.5, // Sync after loader exit
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef} 
      className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-32 pb-20 text-center bg-transparent z-10"
    >
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        
        {/* Subtle Trust Badge */}
        <div className="hero-item flex items-center gap-2 px-4 py-1.5 rounded-full border border-indigo-100 bg-indigo-50/50 text-indigo-600 font-sans text-xs font-semibold mb-8 shadow-sm">
          <Sparkles className="w-4.5 h-4.5" />
          <span>New: 10x Faster BDIX Hosting Pipelines</span>
        </div>

        {/* Massive Benefit Headline */}
        <h1 className="hero-item font-display font-extrabold uppercase text-[7vw] lg:text-[4.5vw] leading-[1.0] tracking-tight text-slate-900">
          The fastest way to get your <br className="hidden md:block" />
          <span className="bg-gradient-to-r from-indigo-600 to-sky-500 bg-clip-text text-transparent">
            business online.
          </span>
        </h1>

        {/* Clear Subheadline */}
        <p className="hero-item mt-8 text-base md:text-xl max-w-2xl text-slate-500 font-sans leading-relaxed">
          Lightning-fast hosting, bank-level security, and 24/7 localized support. Zero technical skills required. Deploy your storefront in seconds.
        </p>

        {/* High-Converting CTAs */}
        <div className="hero-item mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center">
          <button 
            onClick={() => {
              const plans = document.getElementById("pricing-section");
              if (plans) plans.scrollIntoView({ behavior: "smooth" });
            }}
            className="group flex gap-3 items-center justify-center px-8 py-4 rounded-full bg-indigo-600 text-white font-sans text-sm font-bold shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 hover:shadow-indigo-700/30 transition-all duration-300 hover:scale-105 active:scale-95"
            data-cursor-hover="true"
          >
            <span>Start Your Free Trial</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button 
            onClick={() => {
              const videoSection = document.getElementById("outcomes-section");
              if (videoSection) videoSection.scrollIntoView({ behavior: "smooth" });
            }}
            className="flex gap-2.5 items-center justify-center px-8 py-4 rounded-full border border-slate-200 hover:border-slate-300 bg-white font-sans text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-all duration-300 shadow-sm"
            data-cursor-hover="true"
          >
            <Play className="w-3.5 h-3.5 fill-current text-slate-600" />
            <span>See How It Works</span>
          </button>
        </div>

        {/* Social Proof Trust Badge */}
        <div className="hero-item mt-12 flex flex-col sm:flex-row items-center gap-3">
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <span className="font-sans text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Trusted by 1,000+ local businesses
          </span>
        </div>

      </div>
    </section>
  );
}
