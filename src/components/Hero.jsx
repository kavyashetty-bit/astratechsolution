"use client";

import { useState, useEffect } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      title: "Welcome to the FUTURE OF DIGITAL business",
      subtitle: "Delivering successful and innovative digital solutions, since 2016.",
      image: "/images/hero_business_woman.png",
      tagline: "Empowering Digital Transformations"
    },
    {
      title: "BUILD HIGH-PERFORMANCE E-COMMERCE STORES",
      subtitle: "Custom online stores built for conversion, speed, and enterprise scale.",
      image: "/images/hero_tech_workspace.png",
      tagline: "Scale Your Retail Operation"
    },
    {
      title: "CUSTOM CRM & SOFTWARE SOLUTIONS",
      subtitle: "Tailored databases and automated workflows designed to solve operational bottlenecks.",
      image: "/images/hero_business_meeting.png",
      tagline: "Optimize Business Systems"
    }
  ];

  const handleNext = () => {
    setActiveSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const handleSelect = (index) => {
    setActiveSlide(index);
  };

  // Autoplay slides
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[90vh] md:min-h-screen pt-28 flex items-stretch overflow-hidden bg-slate-100 dark:bg-slate-950"
    >
      {/* 1. Main Slider Area */}
      <div className="flex-1 relative overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 flex flex-col lg:flex-row transition-opacity duration-1000 ease-in-out ${
              activeSlide === index ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            {/* Left Column: Solid text area (white/slate base) */}
            <div className="w-full lg:w-[55%] bg-slate-50 dark:bg-slate-950 flex items-center px-6 sm:px-12 lg:px-16 py-12 z-20">
              <div className="max-w-xl w-full text-left space-y-6">
                
                {/* Tagline Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-navy/5 border border-brand-navy/10 text-xs font-bold text-brand-navy dark:bg-brand-teal/10 dark:border-brand-teal/20 dark:text-brand-teal uppercase tracking-wider">
                  <Sparkles className="h-3.5 w-3.5 text-brand-coral animate-pulse" />
                  {slide.tagline}
                </div>

                {/* Corporate block header like reference screen */}
                <div className="relative inline-block bg-brand-blue dark:bg-brand-navy p-6 sm:p-8 rounded-2xl shadow-xl border-l-8 border-brand-teal">
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white uppercase leading-tight font-sans">
                    {slide.title}
                  </h1>
                </div>

                {/* Subtitle (High contrast navy for light theme, soft slate for dark) */}
                <p className="text-base sm:text-lg font-bold text-slate-700 dark:text-slate-200 leading-relaxed">
                  {slide.subtitle}
                </p>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-start gap-4 pt-2">
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center px-6 py-3.5 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-brand-blue to-brand-teal hover:opacity-95 shadow-xl shadow-brand-blue/15 hover:shadow-brand-blue/25 transition-all duration-300 hover:-translate-y-0.5 text-center"
                  >
                    Get Started
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                  <a
                    href="#services"
                    className="inline-flex items-center justify-center px-6 py-3.5 rounded-2xl text-sm font-bold text-brand-navy hover:text-white dark:text-white bg-brand-navy/5 hover:bg-brand-navy border border-brand-navy/20 dark:bg-white/10 dark:hover:bg-white/20 dark:border-white/20 transition-all duration-300 hover:-translate-y-0.5 text-center"
                  >
                    Our Services
                  </a>
                </div>

              </div>
            </div>

            {/* Right Column: Solid full-color Image (no text overlap, 100% clarity) */}
            <div className="w-full lg:w-[45%] relative min-h-[300px] lg:min-h-0 bg-slate-100">
              {/* Left edge shadow overlay for subtle smooth blending on desktop */}
              <div className="hidden lg:block absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-slate-50 to-transparent dark:from-slate-950 z-20 pointer-events-none" />
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority={index === 0}
                className="object-cover object-center"
              />
            </div>

          </div>
        ))}
      </div>

      {/* 2. RIGHT CORPORATE SIDEBAR (Dots Navigator) */}
      <div className="w-16 sm:w-20 bg-brand-navy flex flex-col items-center justify-center border-l border-slate-900 z-30 relative">
        {/* Decorative subtle hexagon background inside sidebar */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#1e293b,transparent)] opacity-20 pointer-events-none" />

        {/* Circular Indicators */}
        <div className="flex flex-col gap-6 relative z-10">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => handleSelect(index)}
              className="group flex flex-col items-center justify-center p-2 focus:outline-none"
              aria-label={`Go to slide ${index + 1}`}
            >
              {/* Dot Ring Indicator */}
              <div
                className={`rounded-full transition-all duration-500 flex items-center justify-center ${
                  activeSlide === index
                    ? "w-7 h-7 border-2 border-brand-teal bg-transparent"
                    : "w-4 h-4 border border-white/30 bg-white/20 hover:border-white"
                }`}
              >
                {/* Active Core Dot */}
                {activeSlide === index && (
                  <div className="w-2.5 h-2.5 rounded-full bg-brand-teal animate-fade-in" />
                )}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
