import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppWidget from "@/components/WhatsAppWidget";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Astra Tech Solutions | Custom Software, E-commerce & CRM Development",
  description: "Astra Tech Solutions builds high-performance websites, e-commerce stores, mobile apps, and custom CRM software to help your business grow.",
  keywords: ["Astra Tech Solutions", "Software Solutions", "E-commerce Development", "CRM Software", "SEO Services", "Mobile App Development", "Graphic Design", "Next.js Developer"],
  openGraph: {
    title: "Astra Tech Solutions | E-commerce, CRM & Custom Software",
    description: "Empowering businesses through scalable custom software development, cloud systems, and native mobile apps.",
    url: "https://astratechsolutions.com",
    siteName: "Astra Tech Solutions",
    type: "website",
    locale: "en_US"
  },
  twitter: {
    card: "summary_large_image",
    title: "Astra Tech Solutions | Custom Software Engineering",
    description: "High-performance websites, e-commerce platforms, mobile apps, and custom CRM systems to scale business operations."
  }
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans">
        <Navbar />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
        <WhatsAppWidget />
      </body>
    </html>
  );
}
