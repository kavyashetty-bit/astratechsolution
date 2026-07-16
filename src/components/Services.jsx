"use client";

import {
  Laptop,
  ShoppingBag,
  Search,
  Smartphone,
  Palette,
  Users,
  ArrowRight
} from "lucide-react";

export default function Services() {
  const serviceList = [
    {
      title: "Website Development",
      description: "Custom, responsive, and ultra-fast loading websites engineered to deliver a seamless user experience across all devices.",
      icon: Laptop,
      color: "from-brand-blue to-indigo-600",
      lightBg: "bg-blue-50 dark:bg-blue-950/20",
      iconColor: "text-brand-blue"
    },
    {
      title: "Ecommerce Development",
      description: "Online storefronts engineered for high conversion rates, secure checkouts, and seamless scaling as your inventories expand.",
      icon: ShoppingBag,
      color: "from-brand-teal to-emerald-500",
      lightBg: "bg-teal-50 dark:bg-teal-950/20",
      iconColor: "text-brand-teal"
    },
    {
      title: "SEO Services",
      description: "On-page and off-page search engine optimizations designed to accelerate your search rank, organic traffic, and lead acquisition.",
      icon: Search,
      color: "from-brand-coral to-orange-600",
      lightBg: "bg-orange-50 dark:bg-orange-950/20",
      iconColor: "text-brand-coral"
    },
    {
      title: "Mobile App Development",
      description: "Tailored native iOS & Android applications designed from scratch to connect your business workflows with users on the go.",
      icon: Smartphone,
      color: "from-purple-500 to-indigo-500",
      lightBg: "bg-purple-50 dark:bg-purple-950/20",
      iconColor: "text-purple-600 dark:text-purple-400"
    },
    {
      title: "Graphic Design",
      description: "Custom logos, complete brand identity packages, and marketing creatives that differentiate your brand from the competition.",
      icon: Palette,
      color: "from-rose-500 to-red-500",
      lightBg: "bg-rose-50 dark:bg-rose-950/20",
      iconColor: "text-rose-600 dark:text-rose-400"
    },
    {
      title: "Custom CRM Software",
      description: "Bespoke Customer Relationship Management systems built to manage your leads, track client communication, and automate follow-ups.",
      icon: Users,
      color: "from-brand-blue via-brand-teal to-indigo-500",
      lightBg: "bg-slate-100 dark:bg-slate-900/60",
      iconColor: "text-brand-navy dark:text-brand-teal"
    }
  ];

  return (
    <section id="services" className="py-24 bg-white dark:bg-slate-900 relative">
      {/* Background decorations */}
      <div className="mesh-glow mesh-teal bottom-10 left-1/4" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 reveal-hidden">
          <h2 className="text-base font-semibold text-brand-blue dark:text-brand-teal tracking-wider uppercase">
            Our Services
          </h2>
          <p className="mt-2 text-3xl sm:text-4xl font-extrabold text-brand-navy dark:text-white tracking-tight">
            Innovative Technical Solutions for Any Scale
          </p>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-350">
            We deliver state-of-the-art software systems, user experience designs, and scaling strategies to automate and grow your operation.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {serviceList.map((service) => {
            const IconComponent = service.icon;
            return (
              <div
                key={service.title}
                className="group relative bg-slate-50 dark:bg-slate-950 rounded-3xl p-8 border border-slate-150/60 dark:border-slate-800/80 hover:border-slate-250 dark:hover:border-slate-700/80 shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between reveal-hidden"
              >
                <div>
                  {/* Icon Wrapper */}
                  <div className={`inline-flex p-3 rounded-2xl ${service.lightBg} ${service.iconColor} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="h-6 w-6" />
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-xl font-bold text-brand-navy dark:text-white mb-3">
                    {service.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-slate-655 dark:text-slate-400 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                {/* Read More link */}
                <div>
                  <a
                    href="#contact"
                    className="inline-flex items-center text-sm font-bold text-brand-navy dark:text-brand-teal group-hover:text-brand-blue hover:underline transition-colors duration-200"
                  >
                    Read More
                    <ArrowRight className="ml-1.5 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </div>
                
                {/* Accent line effect */}
                <div className={`absolute bottom-0 left-8 right-8 h-1 rounded-t-full bg-gradient-to-r ${service.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center`} />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
