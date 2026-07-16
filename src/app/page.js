"use client";

import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import WhyChooseUs from "@/components/WhyChooseUs";

import Testimonials from "@/components/Testimonials";
import CtaBanner from "@/components/CtaBanner";
import Contact from "@/components/Contact";
import useIntersectionObserver from "@/hooks/useIntersectionObserver";

export default function Home() {
  // Initialize the scroll reveal animations hook
  useIntersectionObserver();

  return (
    <div className="flex flex-col w-full">
      <Hero />
      <Services />
      <About />
      <WhyChooseUs />

      <Testimonials />
      <CtaBanner />
      <Contact />
    </div>
  );
}
