import React from "react";

export default function Logo({ className = "", iconSize = "h-16 w-auto", layout = "vertical" }) {
  if (layout === "horizontal") {
    return (
      <div className={`flex flex-row items-center gap-3 ${className}`}>
        {/* Cropped Logo Mark Image (Displays only the Globe Icon) */}
        <div className="relative w-12 h-12 overflow-hidden bg-transparent flex-shrink-0">
          <img
            src="/images/logo.png"
            alt="Astra Tech Solutions Icon"
            className="absolute -top-0.5 left-0 w-full h-[142%] object-cover object-top mix-blend-multiply dark:bg-white dark:p-1 dark:rounded-lg dark:mix-blend-normal"
          />
        </div>
        
        {/* Side-by-side Typography */}
        <div className="flex flex-col text-left">
          <span className="text-lg font-black tracking-[0.14em] text-brand-navy dark:text-white uppercase leading-none font-sans">
            Astra Tech
          </span>
          <span className="text-[10px] font-bold tracking-[0.22em] text-brand-blue dark:text-brand-teal uppercase mt-1.5 leading-none font-serif">
            Solutions
          </span>
        </div>
      </div>
    );
  }

  // Vertical layout: Displays full original image with text underneath
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <img
        src="/images/logo.png"
        alt="Astra Tech Solutions Logo"
        className={`${iconSize} object-contain mix-blend-multiply dark:bg-white dark:p-2 dark:rounded-2xl dark:mix-blend-normal transition-transform duration-300 hover:scale-105`}
      />
    </div>
  );
}
