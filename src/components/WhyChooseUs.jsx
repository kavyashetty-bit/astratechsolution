"use client";

import { ShieldCheck, Maximize, Coins, Zap } from "lucide-react";

export default function WhyChooseUs() {
  const valueProps = [
    {
      title: "Highly Reliable",
      description: "We write clean, documented, and fully tested production-grade code. Our systems are built with zero bloated packages and maximum fault tolerance.",
      icon: ShieldCheck,
      color: "from-brand-blue to-indigo-650",
      lightBg: "bg-blue-50 dark:bg-blue-950/20",
      iconColor: "text-brand-blue"
    },
    {
      title: "Built to Scale",
      description: "Whether it is peak traffic hour or 10x business user expansion, our cloud structures and database setups scale dynamically to preserve response speeds.",
      icon: Maximize,
      color: "from-brand-teal to-emerald-500",
      lightBg: "bg-teal-50 dark:bg-teal-950/20",
      iconColor: "text-brand-teal"
    },
    {
      title: "Cost Effective",
      description: "Get premium agency-quality engineering without bloated fees. We focus our budget strictly on core features that drive high ROI for your business operations.",
      icon: Coins,
      color: "from-brand-coral to-orange-500",
      lightBg: "bg-orange-50 dark:bg-orange-950/20",
      iconColor: "text-brand-coral"
    },
    {
      title: "Fast Delivery",
      description: "Through agile project management workflows, daily check-ins, and automated testing suites, we deliver functional software products in record timelines.",
      icon: Zap,
      color: "from-brand-red to-orange-500",
      lightBg: "bg-rose-50 dark:bg-rose-950/20",
      iconColor: "text-brand-red"
    }
  ];

  return (
    <section className="py-24 bg-white dark:bg-slate-900 relative">
      {/* Background decorations */}
      <div className="mesh-glow mesh-blue bottom-10 right-1/4" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 reveal-hidden">
          <h2 className="text-base font-semibold text-brand-blue dark:text-brand-teal tracking-wider uppercase">
            Why Choose Us
          </h2>
          <p className="mt-2 text-3xl sm:text-4xl font-extrabold text-brand-navy dark:text-white tracking-tight">
            Designed for Reliability, Tailored for Scale
          </p>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-350">
            We bridge the gap between creative visual designs and high-performance server logic to construct solutions that move your bottom line.
          </p>
        </div>

        {/* Value Props Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {valueProps.map((prop) => {
            const PropIcon = prop.icon;
            return (
              <div
                key={prop.title}
                className="group relative bg-slate-50 dark:bg-slate-950 rounded-3xl p-8 border border-slate-150/60 dark:border-slate-800/80 hover:border-slate-250 dark:hover:border-slate-700/80 shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 reveal-hidden"
              >
                {/* Icon Circle */}
                <div className={`p-4 rounded-2xl ${prop.lightBg} ${prop.iconColor} inline-block mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <PropIcon className="h-6 w-6" />
                </div>
                
                {/* Title */}
                <h3 className="text-lg font-bold text-brand-navy dark:text-white mb-3">
                  {prop.title}
                </h3>
                
                {/* Description */}
                <p className="text-slate-655 dark:text-slate-400 text-sm leading-relaxed">
                  {prop.description}
                </p>

                {/* Left side vertical accent bar */}
                <div className={`absolute left-0 top-8 bottom-8 w-1 rounded-r-full bg-gradient-to-b ${prop.color} transform scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-center`} />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
