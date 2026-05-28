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
          <motion.div
            key={i}
            whileHover="hover"
            initial="rest"
            variants={{
              rest: {
                y: 0,
                borderColor: plan.isPopular ? "#4f46e5" : "#f1f5f9",
                boxShadow: plan.isPopular 
                  ? "0 25px 50px -12px rgba(0, 0, 0, 0.25)" 
                  : "0 0px 0px 0px rgba(0,0,0,0)",
                scale: plan.isPopular ? 1.02 : 1
              },
              hover: {
                y: -8,
                borderColor: plan.isPopular ? "#4f46e5" : "#c7d2fe", // indigo-200
                boxShadow: plan.isPopular 
                  ? "0 25px 50px -12px rgba(99, 102, 241, 0.2)" // shadow-indigo-500/20
                  : "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                scale: plan.isPopular ? 1.02 : 1
              }
            }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className={`relative rounded-3xl p-8 border flex flex-col justify-between bg-white ${
              plan.isPopular ? "z-10" : ""
            }`}
          >
            {plan.isPopular && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-600 text-white font-sans text-[10px] uppercase tracking-widest font-extrabold px-4 py-1.5 rounded-full shadow-md">
                MOST POPULAR
              </div>
            )}

            <div>
              <motion.span 
                className="font-sans text-xs font-semibold text-indigo-600 block mb-2"
                variants={{
                  rest: { color: "#4f46e5" }, // indigo-600
                  hover: { color: "#6366f1" } // indigo-500
                }}
              >
                {plan.isPopular ? "PRO CHOICE" : "GROWTH TIER"}
              </motion.span>
              <h3 className="text-xl md:text-2xl font-display font-extrabold uppercase text-slate-900 mb-3">{plan.name}</h3>
              <p className="text-xs text-slate-500 font-sans leading-relaxed mb-8">{plan.desc}</p>

              {/* Pricing Display */}
              <motion.div 
                className="flex items-baseline gap-2 mb-8 border-b pb-6"
                variants={{
                  rest: { borderColor: "#f1f5f9" }, // border-slate-100
                  hover: { borderColor: "#e0e7ff" } // border-indigo-100
                }}
              >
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
              </motion.div>

              {/* Features List */}
              <ul className="flex flex-col gap-4 text-xs font-sans text-slate-600 mb-12">
                {plan.features.map((feature, idx) => (
                  <motion.li 
                    key={idx} 
                    className="flex gap-3 items-center text-left cursor-default"
                    whileHover="hover"
                    initial="rest"
                  >
                    <motion.div 
                      className="w-5 h-5 rounded-full bg-indigo-50 flex items-center justify-center"
                      variants={{
                        rest: { scale: 1, backgroundColor: "#eef2ff" },
                        hover: { scale: 1.15, backgroundColor: "#e0e7ff" }
                      }}
                      transition={{ duration: 0.2 }}
                    >
                      <Check className="w-3 h-3 text-indigo-600 shrink-0" />
                    </motion.div>
                    <motion.span
                      variants={{
                        rest: { color: "#475569" },
                        hover: { color: "#4f46e5" }
                      }}
                    >
                      {feature}
                    </motion.span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* CTA Pill button */}
            <motion.button
              whileHover="hover"
              initial="rest"
              className={`w-full py-4 rounded-full font-sans text-xs font-bold uppercase tracking-widest flex justify-center items-center gap-3 overflow-hidden relative ${
                plan.isPopular
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20 hover:bg-indigo-500"
                  : "bg-slate-900 text-white shadow-md hover:bg-slate-800"
              }`}
            >
              <motion.span 
                className="relative z-10"
                variants={{
                  rest: { x: 0 },
                  hover: { x: -4 }
                }}
                transition={{ duration: 0.3 }}
              >
                Start Free Trial
              </motion.span>
              
              <motion.div
                className="relative z-10"
                variants={{
                  rest: { x: 0 },
                  hover: { x: 8 }
                }}
                transition={{ duration: 0.3 }}
              >
                <ArrowRight className="w-4 h-4" />
              </motion.div>
              
              {/* Shine sweep effect on hover */}
              <motion.div 
                className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.25),transparent)] z-0"
                variants={{
                  rest: { x: "-150%" },
                  hover: { x: "150%" }
                }}
                transition={{ duration: 0.7, ease: "easeInOut" }}
              />
            </motion.button>

          </motion.div>
        ))}
      </div>

    </section>
  );
}
