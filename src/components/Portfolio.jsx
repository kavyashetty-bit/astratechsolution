"use client";

import { useState } from "react";
import { ExternalLink, AppWindow, Smartphone, Database, Globe } from "lucide-react";

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("All");

  const categories = ["All", "Web Apps", "Mobile Apps", "CRM/ERP"];

  const projects = [
    {
      title: "Apex Cloud ERP",
      category: "CRM/ERP",
      tag: "Next.js & PostgreSQL",
      icon: Database,
      gradient: "from-brand-navy via-brand-blue to-purple-600",
      desc: "Full-scale resource planning and inventory flow dashboard for multi-warehouse retail logistics.",
      link: "#contact"
    },
    {
      title: "Aura Mobile App",
      category: "Mobile Apps",
      tag: "React Native & Node.js",
      icon: Smartphone,
      gradient: "from-purple-600 via-brand-blue to-brand-teal",
      desc: "A highly responsive fintech app enabling multi-currency transactions and real-time investment charts.",
      link: "#contact"
    },
    {
      title: "Veloce CRM System",
      category: "CRM/ERP",
      tag: "React & Express.js",
      icon: AppWindow,
      gradient: "from-brand-teal via-brand-blue to-brand-navy",
      desc: "Sales tracking dashboard built for real estate agencies, syncing contacts and auto-email followups.",
      link: "#contact"
    },
    {
      title: "Elysian SaaS Portal",
      category: "Web Apps",
      tag: "Next.js & Tailwind CSS",
      icon: Globe,
      gradient: "from-brand-coral via-brand-blue to-purple-600",
      desc: "A clean multi-tenant SaaS workspace offering drag-and-drop workflow setups and automated analytics reportings.",
      link: "#contact"
    },
    {
      title: "Pulse Health Platform",
      category: "Web Apps",
      tag: "React & Django",
      icon: Globe,
      gradient: "from-brand-blue via-brand-teal to-emerald-500",
      desc: "Telemedicine dashboard connecting registered patients with licensed medical practitioners securely.",
      link: "#contact"
    },
    {
      title: "Swift Delivery App",
      category: "Mobile Apps",
      tag: "Flutter & Firebase",
      icon: Smartphone,
      gradient: "from-brand-navy via-brand-teal to-brand-coral",
      desc: "Logistics tracking mobile app featuring live map coordinates and automated SMS dispatch updates.",
      link: "#contact"
    }
  ];

  const filteredProjects = activeFilter === "All"
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <section id="portfolio" className="py-24 bg-slate-50 dark:bg-slate-950 relative overflow-hidden">
      {/* Background glow */}
      <div className="mesh-glow mesh-blue top-1/4 right-0" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 reveal-hidden">
          <h2 className="text-base font-semibold text-brand-blue dark:text-brand-teal tracking-wider uppercase">
            Our Portfolio
          </h2>
          <p className="mt-2 text-3xl sm:text-4xl font-extrabold text-brand-navy dark:text-white tracking-tight">
            Solutions We Have Brought to Life
          </p>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-350">
            Browse our latest software products and mobile applications crafted with performance-first architectures.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12 reveal-hidden">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${
                activeFilter === category
                  ? "bg-brand-navy text-white dark:bg-white dark:text-brand-navy shadow-md scale-105"
                  : "bg-white text-slate-600 hover:text-slate-900 dark:bg-slate-900 dark:text-slate-350 dark:hover:text-white border border-slate-200/60 dark:border-slate-800"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => {
            const Icon = project.icon;
            return (
              <div
                key={project.title}
                className="group bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-150/60 dark:border-slate-800/80 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col h-full reveal-hidden"
              >
                {/* Image Placeholder with Gradient & Icon */}
                <div className={`h-48 w-full bg-gradient-to-tr ${project.gradient} relative p-6 flex flex-col justify-between text-white overflow-hidden`}>
                  {/* Subtle design element lines */}
                  <div className="absolute inset-0 bg-black/10 mix-blend-overlay" />
                  <div className="absolute -right-10 -bottom-10 w-40 h-40 rounded-full bg-white/10 blur-xl group-hover:scale-125 transition-transform duration-500" />
                  
                  {/* Top Category Badge */}
                  <div className="flex items-center justify-between z-10">
                    <span className="px-2.5 py-1 rounded-lg bg-white/20 backdrop-blur-md text-xs font-bold tracking-wide uppercase">
                      {project.category}
                    </span>
                    <Icon className="h-5 w-5 text-white/80" />
                  </div>

                  {/* Tech stack badge */}
                  <span className="text-xs font-semibold text-white/90 z-10 bg-black/25 px-2.5 py-1.5 rounded-lg max-w-fit backdrop-blur-sm">
                    {project.tag}
                  </span>
                </div>

                {/* Info Content */}
                <div className="p-8 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-brand-navy dark:text-white group-hover:text-brand-blue transition-colors duration-200">
                      {project.title}
                    </h3>
                    <p className="text-slate-655 dark:text-slate-400 text-sm leading-relaxed">
                      {project.desc}
                    </p>
                  </div>

                  {/* Action Link */}
                  <div className="pt-6 border-t border-slate-100 dark:border-slate-800/60 mt-6">
                    <a
                      href={project.link}
                      className="inline-flex items-center text-sm font-bold text-brand-navy dark:text-brand-teal group-hover:text-brand-blue transition-colors duration-200"
                    >
                      View Details
                      <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
