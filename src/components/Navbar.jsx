"use client";

import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import Logo from "./Logo";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 dark:bg-slate-950/90 backdrop-blur-md shadow-lg border-b border-slate-100 dark:border-slate-800/40 py-3.5"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo with Horizontal text alignment */}
          <div className="flex-shrink-0">
            <a href="#home" className="flex items-center">
              <Logo layout="horizontal" />
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-baseline space-x-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:text-brand-blue dark:text-slate-350 dark:hover:text-brand-teal hover:bg-slate-50 dark:hover:bg-slate-900/60 transition-all duration-200"
                >
                  {link.name}
                </a>
              ))}
            </div>
            
            {/* CTA Button with Blue-to-Teal gradient */}
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-6 py-3 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-brand-blue to-brand-teal hover:opacity-95 shadow-md shadow-brand-blue/10 hover:shadow-brand-blue/20 transition-all duration-300 hover:-translate-y-0.5 group"
            >
              Get a Quote
              <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800 focus:outline-none transition-colors duration-200"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        className={`md:hidden transition-all duration-300 ease-in-out border-b border-slate-100 dark:border-slate-800/40 bg-white dark:bg-slate-950 overflow-hidden ${
          isOpen ? "max-h-screen opacity-100 visible py-4" : "max-h-0 opacity-0 invisible"
        }`}
      >
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-4 py-3.5 rounded-xl text-base font-semibold text-slate-700 hover:text-brand-blue hover:bg-slate-50 dark:text-slate-350 dark:hover:text-brand-teal dark:hover:bg-slate-900/60 transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 pb-2 px-4">
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="flex w-full items-center justify-center px-6 py-3.5 rounded-2xl text-base font-bold text-white bg-gradient-to-r from-brand-blue to-brand-teal shadow-md text-center"
            >
              Get a Quote
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
