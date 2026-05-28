"use client";

import { useState } from "react";
import { Check, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("monthly");

  const plans = [
    {
      name: "Starter Blog",
      priceMonthly: 1200,
      priceYearly: 1000,
      desc: "Perfect for personal blogs, portfolios, and static business pages.",
      features: [
        "1 Website domain",
        "20 GB Secure SSD Storage",
        "Free SSL Certificate",
        "Weekly automated backups",
        "Standard 24/7 localized support",
        "1-Click WordPress Setup",
      ],
      isPopular: false,
    },
    {
      name: "Growing Business",
      priceMonthly: 3500,
      priceYearly: 2900,
      desc: "Ideal for high-traffic local businesses, SaaS, and growing agencies.",
      features: [
        "Unlimited website setups",
        "80 GB Premium SSD Storage",
        "Free Active SSL & Firewall",
        "Daily redundant automated backups",
        "Priority 24/7 phone support",
        "One-click Node/Next.js setups",
        "Auto-healing server nodes",
      ],
      isPopular: true, // Most Popular highlighted card
    },
    {
      name: "E-Commerce",
      priceMonthly: 8500,
      priceYearly: 7200,
      desc: "Engineered specifically for active online storefronts and dynamic dynamic platforms.",
      features: [
        "Unlimited website setups",
        "250 GB Premium SSD Storage",
        "Advanced DDoS Protection Suite",
        "Hour-by-hour automated backups",
        "Dedicated localized help desk",
        "Fully managed node settings",
        "Zero-throttling server speeds",
      ],
      isPopular: false,
    },
  ];

  return (
    <section id="pricing-section" className="py-24 px-6 max-w-7xl mx-auto bg-transparent relative z-10">
      
      {/* Pricing Header */}
      <div className="mb-20 flex flex-col items-center text-center max-w-xl mx-auto">
        <span className="font-mono text-xs text-indigo-600 uppercase tracking-widest block mb-2">// SIMPLE PRICING</span>
        <h2 className="text-3xl md:text-5xl font-display font-extrabold uppercase tracking-tight text-slate-900 leading-none">Transparent Plans</h2>
        <p className="mt-4 text-sm text-slate-500 font-sans leading-relaxed">
          No hidden fees. No complicated setups. Upgrade or downgrade EPYC packages anytime.
        </p>

        {/* Toggle billing switch */}
        <div className="mt-10 p-1.5 rounded-full border border-slate-200 bg-slate-50 flex items-center gap-1">
          <button
            onClick={() => setBillingPeriod("monthly")}
            className={`px-6 py-2.5 rounded-full font-sans text-xs font-semibold tracking-wide transition-all duration-300 ${
              billingPeriod === "monthly" 
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/10" 
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            Monthly billing
          </button>
          <button
            onClick={() => setBillingPeriod("yearly")}
            className={`px-6 py-2.5 rounded-full font-sans text-xs font-semibold tracking-wide transition-all duration-300 flex items-center gap-2 ${
              billingPeriod === "yearly" 
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/10" 
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <span>Yearly billing</span>
            <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
              billingPeriod === "yearly" ? "bg-white text-indigo-600" : "bg-indigo-100 text-indigo-600"
            }`}>Save 15%</span>
          </button>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch relative">
        {plans.map((plan, i) => (
          <div
            key={i}
            className={`relative rounded-3xl p-8 border flex flex-col justify-between transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${
              plan.isPopular 
                ? "border-indigo-600 bg-white shadow-2xl z-10 scale-[1.02]" 
                : "border-slate-100 bg-white"
            }`}
          >
            {plan.isPopular && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-600 text-white font-sans text-[10px] uppercase tracking-widest font-extrabold px-4 py-1.5 rounded-full shadow-md">
                MOST POPULAR
              </div>
            )}

            <div>
              <span className="font-sans text-xs font-semibold text-indigo-600 block mb-2">{plan.isPopular ? "PRO CHOICE" : "GROWTH TIER"}</span>
              <h3 className="text-xl md:text-2xl font-display font-extrabold uppercase text-slate-900 mb-3">{plan.name}</h3>
              <p className="text-xs text-slate-500 font-sans leading-relaxed mb-8">{plan.desc}</p>

              {/* Pricing Display */}
              <div className="flex items-baseline gap-2 mb-8 border-b border-slate-100 pb-6">
                <span className="text-sm font-semibold text-slate-400">৳</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={billingPeriod}
                    initial={{ opacity: 0, y: -15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    transition={{ duration: 0.25 }}
                    className="text-4xl md:text-5xl font-display font-extrabold text-slate-900"
                  >
                    {billingPeriod === "monthly" ? plan.priceMonthly : plan.priceYearly}
                  </motion.span>
                </AnimatePresence>
                <span className="text-[10px] font-mono uppercase tracking-widest opacity-60">/ Month</span>
              </div>

              {/* Features List */}
              <ul className="flex flex-col gap-4 text-xs font-sans text-slate-600 mb-12">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex gap-3 items-center text-left">
                    <Check className="w-4 h-4 text-indigo-600 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA Pill button */}
            <button
              className={`w-full py-4 rounded-full font-sans text-xs font-bold uppercase tracking-widest flex justify-center items-center gap-3 transition-all duration-300 ${
                plan.isPopular
                  ? "bg-indigo-600 text-white hover:bg-indigo-700 shadow-md shadow-indigo-600/10"
                  : "bg-slate-900 text-white hover:bg-slate-800"
              }`}
            >
              <span>Start Free Trial</span>
              <ArrowRight className="w-4 h-4" />
            </button>

          </div>
        ))}
      </div>

    </section>
  );
}
