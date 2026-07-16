"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      // Build WhatsApp Redirect URL with formatted details
      const whatsappMessage = 
        `*New Website Inquiry - Astra Tech Solutions*\n` +
        `-----------------------------------------\n` +
        `*Name:* ${formData.name}\n` +
        `*Email:* ${formData.email}\n` +
        `*Phone:* ${formData.phone}\n\n` +
        `*Project Details:* \n${formData.message}`;

      const encodedText = encodeURIComponent(whatsappMessage);
      const whatsappUrl = `https://wa.me/918951180155?text=${encodedText}`;
      
      // Open WhatsApp in a new tab
      window.open(whatsappUrl, "_blank");

      setFormData({ name: "", email: "", phone: "", message: "" });
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 bg-white dark:bg-slate-900 relative">
      {/* Background decoration */}
      <div className="mesh-glow mesh-teal top-1/4 left-1/3" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 reveal-hidden">
          <h2 className="text-base font-semibold text-brand-blue dark:text-brand-teal tracking-wider uppercase">
            Contact Us
          </h2>
          <p className="mt-2 text-3xl sm:text-4xl font-extrabold text-brand-navy dark:text-white tracking-tight">
            Let's Build Something Extraordinary Together
          </p>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-350">
            Have an application prototype to build or an enterprise system to scale? Fill out the details below.
          </p>
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Contact Form */}
          <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-950 p-8 sm:p-10 rounded-[2rem] border border-slate-150/60 dark:border-slate-800/80 shadow-md flex flex-col justify-center reveal-hidden">
            {isSubmitted ? (
              <div className="text-center py-12 space-y-4 animate-fade-in">
                <div className="inline-flex p-4 bg-emerald-100 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 rounded-full mb-2">
                  <CheckCircle className="h-12 w-12" />
                </div>
                <h3 className="text-2xl font-bold text-brand-navy dark:text-white">
                  Message Sent Successfully!
                </h3>
                <p className="text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                  Thank you for reaching out to Astra Tech Solutions. Our engineering consultants will review your details and contact you within 24 business hours.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-6 px-6 py-2.5 bg-brand-navy text-white dark:bg-white dark:text-brand-navy font-bold rounded-xl text-sm transition-transform hover:scale-105 duration-200"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      id="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. John Doe"
                      className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:border-brand-blue focus:ring-1 focus:ring-brand-blue rounded-xl px-4 py-3 text-slate-900 dark:text-white text-sm outline-none transition-all duration-200"
                    />
                  </div>
                  {/* Email field */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. john@company.com"
                      className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:border-brand-blue focus:ring-1 focus:ring-brand-blue rounded-xl px-4 py-3 text-slate-900 dark:text-white text-sm outline-none transition-all duration-200"
                    />
                  </div>
                </div>

                {/* Phone field */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    id="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. +91 98765 43210"
                    className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:border-brand-blue focus:ring-1 focus:ring-brand-blue rounded-xl px-4 py-3 text-slate-900 dark:text-white text-sm outline-none transition-all duration-200"
                  />
                </div>

                {/* Message field */}
                <div>
                  <label htmlFor="message" className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                    Project Requirements
                  </label>
                  <textarea
                    name="message"
                    id="message"
                    rows="4"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your goals, project timeline, or system specs..."
                    className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:border-brand-blue focus:ring-1 focus:ring-brand-blue rounded-xl px-4 py-3 text-slate-900 dark:text-white text-sm outline-none transition-all duration-200 resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center px-8 py-4 rounded-xl text-base font-bold text-white bg-gradient-to-r from-brand-blue to-brand-teal hover:opacity-95 shadow-md disabled:opacity-70 transition-all duration-300 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      Send Inquiry
                      <Send className="h-4 w-4" />
                    </span>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Contact Info & Map Mock */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8 reveal-hidden">
            
            {/* Contact Information Details */}
            <div className="bg-slate-50 dark:bg-slate-950 p-8 rounded-[2rem] border border-slate-150/60 dark:border-slate-800/80 shadow-md space-y-6">
              <h3 className="text-xl font-bold text-brand-navy dark:text-white">
                Contact Details
              </h3>
              
              <div className="space-y-4">
                
                {/* Item: Address */}
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-blue-50 dark:bg-blue-950/20 text-brand-blue rounded-xl">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-navy dark:text-white text-sm">Office Location</h4>
                    <p className="text-sm text-slate-655 dark:text-slate-400 mt-1 leading-relaxed">
                      Chikmagalur, Karnataka, India
                    </p>
                  </div>
                </div>

                {/* Item: Phone */}
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-orange-50 dark:bg-orange-950/20 text-brand-coral rounded-xl">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-navy dark:text-white text-sm">Phone Line</h4>
                    <p className="text-sm text-slate-655 dark:text-slate-400 mt-1">
                      +91 89511 80155
                    </p>
                  </div>
                </div>

                {/* Item: Email */}
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-teal-50 dark:bg-teal-950/20 text-brand-teal rounded-xl">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-navy dark:text-white text-sm">Email Address</h4>
                    <p className="text-sm text-slate-655 dark:text-slate-400 mt-1">
                      info@astratechsolutions.com
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Embedded Google Map (Sector 62 Noida as Center) */}
            <div className="flex-1 min-h-[250px] relative rounded-[2rem] overflow-hidden border border-slate-150 dark:border-slate-800 shadow-md">
              <iframe
                title="Astra Tech Solutions Office Map"
                src="https://maps.google.com/maps?q=Chikmagalur,%20Karnataka,%20India&t=&z=13&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full"
              ></iframe>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
