"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import { ShieldCheck, CloudLightning, BadgePercent, LifeBuoy } from "lucide-react";

export function BentoGrid() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
    }

    const ctx = gsap.context(() => {
      gsap.from(".bento-card", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        },
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const benefits = [
    {
      title: "99.99% Uptime Guarantee",
      desc: "Our cloud instances run on highly redundant network paths with automated failover grids, ensuring your localized business stays online around the clock.",
      icon: <ShieldCheck className="w-8 h-8 text-accent" />,
      className: "md:col-span-8 md:row-span-2",
    },
    {
      title: "Automated SSD Snaps",
      desc: "Daily point-in-time EPYC backups stored securely on isolated hardware segments.",
      icon: <BadgePercent className="w-6 h-6 text-accent" />,
      className: "md:col-span-4",
    },
    {
      title: "One-Click Deployments",
      desc: "Instantly launch Node.js pipelines, Laravel servers, and WordPress in seconds.",
      icon: <CloudLightning className="w-6 h-6 text-accent" />,
      className: "md:col-span-4",
    },
    {
      title: "Localized Support 24/7",
      desc: "Ditch automatic robot chats. Connect directly to expert localized system administrators in Bangladesh anytime, solving your server concerns within minutes.",
      icon: <LifeBuoy className="w-8 h-8 text-accent" />,
      className: "md:col-span-8",
    },
  ];

  return (
    <section ref={containerRef} className="py-32 px-[5vw] max-w-[90vw] mx-auto bg-background relative z-10">
      
      {/* Header benefit text */}
      <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between border-b border-border-subtle pb-8 gap-8">
        <div>
          <span className="font-mono text-xs text-accent uppercase tracking-widest block mb-2">// CORPORATE STABILITY</span>
          <h2 className="text-4xl md:text-7xl font-display font-bold uppercase tracking-tight">Core Benefits</h2>
        </div>
        <p className="text-sm font-sans text-foreground/60 max-w-sm leading-relaxed text-left">
          Tailored to offer the ultimate domestic performance speed, secure isolated hardware profiles, and localized customer support networks.
        </p>
      </div>

      {/* Grid boxes */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 auto-rows-[250px]">
        {benefits.map((benefit, i) => (
          <div
            key={i}
            className={`bento-card relative p-8 rounded-3xl border border-border-subtle bg-card-bg hover:border-accent hover:shadow-[0_0_30px_var(--glow)] transition-all duration-500 overflow-hidden flex flex-col justify-between ${benefit.className}`}
            data-cursor-hover="true"
            data-cursor-label="INFO"
          >
            <div className="flex justify-between items-start">
              {benefit.icon}
              <span className="font-mono text-[9px] uppercase tracking-wider opacity-60">GetYourHost // 2026</span>
            </div>

            <div className="mt-8 text-left">
              <h3 className="text-xl md:text-2xl font-display font-bold uppercase mb-2">{benefit.title}</h3>
              <p className="text-xs md:text-sm text-foreground/70 font-sans leading-relaxed max-w-md">
                {benefit.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}
