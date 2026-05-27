"use client";

import { useState } from "react";
import { Check, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("monthly");

  const plans = [
    {
      name: "Starter Cloud",
      priceMonthly: 1200,
      priceYearly: 1000, // Per month
      desc: "Perfect for local application staging, blogs, and personal projects.",
      features: [
        "1 dedicated CPU Core (EPYC)",
        "20 GB NVMe PCIe Gen4 SSD",
        "100 GB Premium Bandwidth",
        "Direct Dhaka BDIX Peering",
        "Weekly automated backups",
        "Standard 24/7 support desk",
      ],
      isPopular: false,
    },
    {
      name: "Compute Pro",
      priceMonthly: 3500,
      priceYearly: 2900, // Per month
      desc: "Ideal for high-traffic local businesses, e-commerce, and SaaS applications.",
      features: [
        "4 dedicated CPU Cores (EPYC)",
        "80 GB NVMe PCIe Gen4 SSD",
        "500 GB Premium Bandwidth",
        "10Gbps local Dhaka/CTG peering",
        "Daily automated backups",
        "Priority 24/7 localized support",
        "One-click Node/Next.js setup",
      ],
      isPopular: true, // Promotes maximum conversions
    },
    {
      name: "Enterprise Grid",
      priceMonthly: 8500,
      priceYearly: 7200, // Per month
      desc: "Engineered for massive computation pipelines, heavy databases, and AI nodes.",
      features: [
        "12 dedicated CPU Cores (EPYC)",
        "250 GB NVMe PCIe Gen4 SSD",
        "Unthrottled BDIX Bandwidth",
        "Direct local optical fiber routes",
        "Hour-by-hour backup snaps",
        "Dedicated system administrator",
        "Custom server node configs",
      ],
      isPopular: false,
    },
  ];

  return (
    <section id="pricing-section" className="py-32 px-[5vw] max-w-[90vw] mx-auto bg-background relative z-10">
      
      {/* Dynamic background blurs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-accent/5 rounded-full filter blur-[140px] pointer-events-none" />

      {/* Pricing Header */}
      <div className="mb-20 flex flex-col items-center text-center">
        <span className="font-mono text-xs text-accent uppercase tracking-widest block mb-3">// FLEXIBLE INGESTION PLAN</span>
        <h2 className="text-4xl md:text-7xl font-display font-bold uppercase tracking-tight">Saleable Plans</h2>
        <p className="mt-4 text-base text-foreground/60 max-w-md font-sans">
          Simple, completely transparent billing. Instantly upgrade or downgrade EPYC resource blocks anytime.
        </p>

        {/* Toggle billing switch */}
        <div className="mt-12 p-1.5 rounded-full border border-border-subtle bg-foreground/5 flex items-center gap-1">
          <button
            onClick={() => setBillingPeriod("monthly")}
            className={`px-6 py-2 rounded-full font-mono text-[10px] uppercase tracking-wider font-bold transition-all duration-300 ${
              billingPeriod === "monthly" 
                ? "bg-foreground text-background" 
                : "opacity-60"
            }`}
            data-cursor-hover="true"
          >
            Monthly billing
          </button>
          <button
            onClick={() => setBillingPeriod("yearly")}
            className={`px-6 py-2 rounded-full font-mono text-[10px] uppercase tracking-wider font-bold transition-all duration-300 flex items-center gap-2 ${
              billingPeriod === "yearly" 
                ? "bg-foreground text-background" 
                : "opacity-60"
            }`}
            data-cursor-hover="true"
          >
            <span>Yearly billing</span>
            <span className="bg-accent text-background text-[8px] font-bold px-2 py-0.5 rounded-full">Save 15%</span>
          </button>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch relative">
        {plans.map((plan, i) => (
          <div
            key={i}
            className={`relative rounded-3xl p-8 border flex flex-col justify-between transition-all duration-500 hover:-translate-y-2 ${
              plan.isPopular 
                ? "border-accent bg-card-bg shadow-[0_30px_60px_var(--glow)] z-10" 
                : "border-border-subtle bg-card-bg"
            }`}
          >
            {plan.isPopular && (
              <div className="absolute top-0 right-8 -translate-y-1/2 bg-accent text-background font-mono text-[8px] uppercase tracking-widest font-bold px-4 py-1.5 rounded-full shadow-md">
                RECOMMENDED CORE
              </div>
            )}

            <div>
              {/* Plan name & desc */}
              <span className="font-mono text-[9px] uppercase tracking-widest opacity-60 block mb-2">{plan.isPopular ? "PRO CHOICE" : "CLOUD CORE"}</span>
              <h3 className="text-2xl font-display font-bold uppercase mb-4">{plan.name}</h3>
              <p className="text-xs text-foreground/60 font-sans leading-relaxed mb-8">{plan.desc}</p>

              {/* Pricing Display */}
              <div className="flex items-baseline gap-2 mb-8 border-b border-border-subtle pb-6">
                <span className="text-xs font-mono uppercase tracking-widest opacity-60">৳</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={billingPeriod}
                    initial={{ opacity: 0, y: -15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    transition={{ duration: 0.25 }}
                    className="text-5xl font-display font-bold"
                  >
                    {billingPeriod === "monthly" ? plan.priceMonthly : plan.priceYearly}
                  </motion.span>
                </AnimatePresence>
                <span className="text-[10px] font-mono uppercase tracking-widest opacity-60">/ Month</span>
              </div>

              {/* Features List */}
              <ul className="flex flex-col gap-4 text-xs font-sans text-foreground/80 mb-12">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex gap-3 items-center text-left">
                    <Check className="w-4 h-4 text-accent shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Buy CTA */}
            <button
              className={`w-full py-4 rounded-xl font-mono text-xs uppercase tracking-widest font-bold flex justify-center items-center gap-3 transition-all duration-300 ${
                plan.isPopular
                  ? "bg-accent text-background hover:bg-accent/90"
                  : "bg-foreground text-background hover:bg-foreground/95"
              }`}
              data-cursor-hover="true"
              data-cursor-label="BUY"
            >
              <span>Deploy Instant</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

          </div>
        ))}
      </div>

    </section>
  );
}
