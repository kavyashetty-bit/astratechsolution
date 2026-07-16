"use client";

import { ArrowRight, MessageSquareCode } from "lucide-react";

export default function CtaBanner() {
  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-955 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Banner Card */}
        <div className="relative bg-gradient-to-r from-brand-navy via-brand-navy-light to-brand-blue rounded-[2.5rem] p-10 sm:p-16 lg:p-20 overflow-hidden shadow-2xl reveal-hidden">
          
          {/* Decorative background shapes */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
          <div className="absolute -left-20 -bottom-20 w-96 h-96 bg-brand-teal/10 rounded-full blur-3xl pointer-events-none" />

          {/* Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* Left Column: Heading & Subtitle */}
            <div className="lg:col-span-8 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold text-white/95">
                <MessageSquareCode className="h-3.5 w-3.5 text-brand-teal" />
                Let's Partner Up
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                Ready to build something great?<br /> Let's talk.
              </h2>
              <p className="text-white/80 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
                Get in touch today to schedule a free technical discovery call. We will review your systems, outline scaling strategies, and provide a full estimate.
              </p>
            </div>

            {/* Right Column: CTA Button */}
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-2xl text-base font-bold text-slate-900 bg-white hover:bg-slate-50 shadow-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-white/10 group"
              >
                Contact Us Today
                <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
