"use client";

import { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const reviews = [
    {
      quote: "Astra Tech Solutions rebuilt our retail storefront and ERP sync system from scratch. Our website load speeds dropped to under 1.2 seconds, and automated synching has saved our inventory coordinators over 15 hours every single week.",
      name: "Rajesh Kumar",
      role: "Operations Director",
      company: "Veda Organics Ltd",
      avatarBg: "bg-brand-blue",
      initials: "RK",
      rating: 5
    },
    {
      quote: "The CRM dashboard developed by the Astra Tech team is intuitive and fits our sales workflows like a glove. Our team onboarding took less than two days, and sales conversion analytics reports are generated in real-time.",
      name: "Sarah Jenkins",
      role: "VP of Sales",
      company: "Apex Global Solutions",
      avatarBg: "bg-brand-coral",
      initials: "SJ",
      rating: 5
    },
    {
      quote: "We required a rapid E-commerce MVP prototype to present to angel investors. Astra Tech delivered a highly interactive, responsive site in just three weeks. With their clean tech stack and demo, we successfully secured our pre-seed round.",
      name: "Amit Patel",
      role: "Co-Founder & CEO",
      company: "ZettaCare Health",
      avatarBg: "bg-brand-teal",
      initials: "AP",
      rating: 5
    }
  ];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  // Autoplay functionality
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-white dark:bg-slate-900 relative">
      {/* Background Glow */}
      <div className="mesh-glow mesh-teal bottom-10 left-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 reveal-hidden">
          <h2 className="text-base font-semibold text-brand-blue dark:text-brand-teal tracking-wider uppercase">
            Testimonials
          </h2>
          <p className="mt-2 text-3xl sm:text-4xl font-extrabold text-brand-navy dark:text-white tracking-tight">
            Loved by Fast-Growing Companies
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative bg-slate-50 dark:bg-slate-950 border border-slate-150/60 dark:border-slate-800/80 rounded-[2rem] p-8 sm:p-12 lg:p-16 shadow-lg reveal-hidden">
          
          {/* Quote Icon Deco */}
          <div className="absolute top-8 left-8 text-brand-blue/10 dark:text-brand-teal/5">
            <Quote className="h-20 w-20 transform -scale-x-100" />
          </div>

          <div className="relative min-h-[220px] flex flex-col justify-between">
            {/* Carousel Item with fade effect */}
            <div className="space-y-8 transition-opacity duration-500 ease-in-out">
              
              {/* Stars */}
              <div className="flex gap-1.5 text-brand-coral">
                {[...Array(reviews[activeIndex].rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-current" />
                ))}
              </div>

              {/* Quote text */}
              <p className="text-lg sm:text-xl text-slate-700 dark:text-slate-300 font-medium leading-relaxed italic relative z-10">
                "{reviews[activeIndex].quote}"
              </p>

              {/* Reviewer Details */}
              <div className="flex items-center gap-4">
                {/* Custom Initials Avatar */}
                <div className={`h-12 w-12 rounded-full ${reviews[activeIndex].avatarBg} flex items-center justify-center text-white font-extrabold text-sm shadow-md`}>
                  {reviews[activeIndex].initials}
                </div>
                <div>
                  <h4 className="font-bold text-brand-navy dark:text-white text-base">
                    {reviews[activeIndex].name}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-450 font-medium">
                    {reviews[activeIndex].role} &middot; <span className="text-brand-blue dark:text-brand-teal font-semibold">{reviews[activeIndex].company}</span>
                  </p>
                </div>
              </div>

            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center gap-4 mt-8 sm:mt-0 sm:absolute sm:bottom-0 sm:right-0">
              <button
                onClick={handlePrev}
                className="p-3.5 rounded-xl bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-650 hover:text-slate-900 dark:text-slate-350 dark:hover:text-white border border-slate-200/60 dark:border-slate-800 shadow-sm hover:shadow transition-all duration-200 cursor-pointer"
                aria-label="Previous quote"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={handleNext}
                className="p-3.5 rounded-xl bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-650 hover:text-slate-900 dark:text-slate-350 dark:hover:text-white border border-slate-200/60 dark:border-slate-800 shadow-sm hover:shadow transition-all duration-200 cursor-pointer"
                aria-label="Next quote"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

          </div>

          {/* Dots Indicator */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  activeIndex === index
                    ? "w-8 bg-brand-blue dark:bg-brand-teal"
                    : "w-2.5 bg-slate-250 dark:bg-slate-800 hover:bg-slate-350"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
