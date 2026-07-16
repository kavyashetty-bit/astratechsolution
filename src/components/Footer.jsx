"use client";

import { Mail, Phone, MapPin } from "lucide-react";
import Logo from "./Logo";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  const services = [
    { name: "Website Development", href: "#services" },
    { name: "Ecommerce Development", href: "#services" },
    { name: "SEO Services", href: "#services" },
    { name: "Mobile App Development", href: "#services" },
    { name: "Graphic Design", href: "#services" },
    { name: "Custom CRM Software", href: "#services" },
  ];

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Column 1: Brand Info & Logo */}
          <div className="space-y-6 flex flex-col items-center md:items-start text-center md:text-left">
            <a href="#home" className="inline-block bg-white p-3.5 rounded-2xl shadow-md">
              <Logo iconSize="h-20 w-auto" />
            </a>
            <p className="text-sm leading-relaxed text-slate-400 pt-2">
              We build high-performance e-commerce stores, responsive websites, mobile applications, and custom CRM systems tailored for operational growth.
            </p>
            {/* Social Icons with brand teal/blue hover */}
            <div className="flex space-x-4">
              <a href="#" className="hover:text-brand-teal hover:bg-slate-900 transition-all duration-200 p-2.5 rounded-xl bg-slate-900/60 border border-slate-800" aria-label="LinkedIn">
                <svg className="h-4.5 w-4.5 fill-current" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a href="#" className="hover:text-brand-teal hover:bg-slate-900 transition-all duration-200 p-2.5 rounded-xl bg-slate-900/60 border border-slate-800" aria-label="Twitter">
                <svg className="h-4.5 w-4.5 fill-current" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                </svg>
              </a>
              <a href="#" className="hover:text-brand-teal hover:bg-slate-900 transition-all duration-200 p-2.5 rounded-xl bg-slate-900/60 border border-slate-800" aria-label="Facebook">
                <svg className="h-4.5 w-4.5 fill-current" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a href="#" className="hover:text-brand-teal hover:bg-slate-900 transition-all duration-200 p-2.5 rounded-xl bg-slate-900/60 border border-slate-800" aria-label="Instagram">
                <svg className="h-4.5 w-4.5 fill-current" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-6">
              Navigation
            </h3>
            <ul className="space-y-4 text-sm font-medium">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="hover:text-brand-teal hover:translate-x-1 inline-block transition-all duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: The 6 Services */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-6">
              Services
            </h3>
            <ul className="space-y-4 text-sm font-medium">
              {services.map((service) => (
                <li key={service.name}>
                  <a
                    href={service.href}
                    className="hover:text-brand-teal hover:translate-x-1 inline-block transition-all duration-200"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact info / Newsletter */}
          <div className="space-y-6 flex flex-col items-center md:items-start text-center md:text-left">
            <div className="w-full">
              <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-6">
                Stay In Touch
              </h3>
              <p className="text-sm text-slate-400 mb-4 leading-relaxed">
                Subscribe to our newsletter for insights and technology updates.
              </p>
              <form className="flex gap-2 w-full max-w-sm" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="Enter email"
                  className="flex-1 min-w-0 bg-slate-900 border border-slate-800 px-4 py-2.5 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-teal transition-colors"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-gradient-to-r from-brand-blue to-brand-teal hover:opacity-95 text-white font-bold rounded-xl text-sm transition-all duration-300"
                >
                  Join
                </button>
              </form>
            </div>
            
            {/* Quick Contact Details */}
            <div className="space-y-3 pt-4 text-xs border-t border-slate-900 w-full text-slate-400">
              <div className="flex items-center gap-2 justify-center md:justify-start">
                <MapPin className="h-3.5 w-3.5 text-brand-teal flex-shrink-0" />
                <span>Chikmagalur, Karnataka, India</span>
              </div>
              <div className="flex items-center gap-2 justify-center md:justify-start">
                <Phone className="h-3.5 w-3.5 text-brand-teal flex-shrink-0" />
                <span>+91 89511 80155</span>
              </div>
              <div className="flex items-center gap-2 justify-center md:justify-start">
                <Mail className="h-3.5 w-3.5 text-brand-teal flex-shrink-0" />
                <span>info@astratechsolutions.com</span>
              </div>
            </div>

          </div>

        </div>

        {/* Divider */}
        <div className="mt-12 pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {currentYear} Astra Tech Solutions. All rights reserved.
          </p>
          <div className="flex space-x-6 font-medium">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
