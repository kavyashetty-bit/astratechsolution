"use client";

import React from "react";

export default function WhatsAppWidget() {
  const phoneNumber = "918951180155";
  const defaultMessage = "Hello Astra Tech Solutions! I would like to inquire about your software and web development services.";
  const encodedMessage = encodeURIComponent(defaultMessage);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 group">
      {/* Tooltip */}
      <span className="absolute right-16 top-1/2 -translate-y-1/2 scale-0 group-hover:scale-100 transition-all duration-200 origin-right bg-slate-900 text-white text-xs font-bold py-2 px-3.5 rounded-xl shadow-lg whitespace-nowrap border border-slate-800">
        Chat on WhatsApp
      </span>

      {/* Ripple/Pulse Effect */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 animate-ping pointer-events-none" />

      {/* Main Floating Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex items-center justify-center w-14 h-14 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 border border-emerald-400/20"
        aria-label="Contact us on WhatsApp"
      >
        {/* Custom High-Fidelity WhatsApp SVG Icon */}
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
          className="w-7 h-7"
        >
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.859-4.42 9.863-9.864.002-2.637-1.03-5.115-2.884-6.973-1.855-1.859-4.325-2.882-6.963-2.883-5.443 0-9.873 4.42-9.877 9.864-.001 1.673.438 3.308 1.268 4.747L1.892 22.01l4.755-1.249-.001-1.127zM18.1 14.86c-.332-.166-1.965-.97-2.272-1.082-.307-.113-.53-.168-.752.166-.223.333-.861 1.082-1.055 1.305-.195.223-.39.247-.722.082-1.884-.945-3.13-1.636-4.37-3.766-.328-.564.328-.523.938-1.74.102-.206.05-.385-.025-.551-.075-.166-.752-1.812-1.03-2.48-.27-.65-.544-.563-.752-.573-.195-.01-.42-.01-.643-.01-.223 0-.585.083-.89.416-.307.333-1.17 1.144-1.17 2.788 0 1.644 1.196 3.23 1.363 3.453.167.223 2.353 3.593 5.698 5.034.795.343 1.417.549 1.9.705.8.254 1.528.218 2.103.133.64-.095 1.966-.803 2.243-1.579.278-.776.278-1.442.195-1.58-.083-.136-.307-.22-.64-.385z" />
        </svg>
      </a>
    </div>
  );
}
