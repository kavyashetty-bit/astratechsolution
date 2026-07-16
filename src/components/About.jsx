"use client";

import { CheckCircle2, Award, Users2, ShieldCheck, HeartHandshake } from "lucide-react";

export default function About() {
  const stats = [
    {
      value: "50+",
      label: "Projects Delivered",
      icon: Award,
      textColor: "text-brand-blue"
    },
    {
      value: "10+",
      label: "Years Experience",
      icon: ShieldCheck,
      textColor: "text-brand-coral"
    },
    {
      value: "120+",
      label: "Happy Clients",
      icon: Users2,
      textColor: "text-brand-teal"
    },
    {
      value: "24/7",
      label: "Dedicated Support",
      icon: HeartHandshake,
      textColor: "text-brand-red"
    }
  ];

  const highlights = [
    "Customer-centric strategy and collaborative workshops",
    "Expert developers specialized in React, Next.js, and Cloud services",
    "Agile sprint cycles ensuring weekly milestones are demoed",
    "Rigorous unit testing and quality assurance checks"
  ];

  return (
    <section id="about" className="py-24 bg-slate-50 dark:bg-slate-950 relative overflow-hidden">
      {/* Background Glow */}
      <div className="mesh-glow mesh-navy top-1/4 -left-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Story / Mission */}
          <div className="lg:col-span-6 space-y-6 reveal-hidden">
            <h2 className="text-base font-semibold text-brand-blue dark:text-brand-teal tracking-wider uppercase">
              About Us
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-brand-navy dark:text-white tracking-tight leading-tight">
              Driving Technical Innovation for Growth-Minded Enterprises
            </h3>
            <p className="text-lg text-slate-600 dark:text-slate-305 leading-relaxed">
              At Astra Tech Solutions, we design, build, and deploy software solutions that elevate operational capacity. We team up with high-growth startups and established corporations to streamline legacy databases, deploy modern SaaS structures, and design highly engaging user experiences.
            </p>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              Our engineering philosophy focuses on speed, accessibility, security, and scalability. By avoiding bloat and maintaining highly standardized modular workflows, we build systems that endure and adapt to your growing business metrics.
            </p>

            {/* Bullets */}
            <ul className="space-y-3.5 pt-4">
              {highlights.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-brand-teal flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 dark:text-slate-300 text-sm font-semibold">
                    {bullet}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Stats Cards Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6 reveal-hidden">
            {stats.map((stat) => {
              const StatIcon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="group bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-150/60 dark:border-slate-800/80 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
                >
                  {/* Decorative background glow on hover */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-brand-blue/5 to-brand-teal/5 opacity-0 group-hover:opacity-100 rounded-bl-full transition-opacity duration-300" />
                  
                  {/* Stat Icon */}
                  <div className={`p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 inline-block ${stat.textColor} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <StatIcon className="h-6 w-6" />
                  </div>
                  
                  {/* Value */}
                  <div className="text-4xl font-extrabold text-brand-navy dark:text-white mb-2 tracking-tight">
                    {stat.value}
                  </div>
                  
                  {/* Label */}
                  <div className="text-sm font-bold text-slate-500 dark:text-slate-400">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
