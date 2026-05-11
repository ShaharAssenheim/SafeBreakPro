'use client';

import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Problem from '../components/Problem';
import Features from '../components/Features';
import HowItWorks from '../components/HowItWorks';
import WhyEveryCarNeedsOne from '../components/WhyEveryCarNeedsOne';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import FinalCTA from '../components/FinalCTA';
import FloatingCTA from '../components/FloatingCTA';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#060606] text-white overflow-x-hidden">
      <Navbar />
      <Hero />

      <div className="h-px bg-gradient-to-r from-transparent via-red-900/30 to-transparent" />
      <Problem />

      <div className="h-px bg-gradient-to-r from-transparent via-red-900/25 to-transparent" />
      <Features />

      <div className="h-px bg-gradient-to-r from-transparent via-orange-900/25 to-transparent" />
      <HowItWorks />

      <div className="h-px bg-gradient-to-r from-transparent via-red-900/25 to-transparent" />
      <WhyEveryCarNeedsOne />

      <div className="h-px bg-gradient-to-r from-transparent via-orange-900/25 to-transparent" />
      <Testimonials />

      <div className="h-px bg-gradient-to-r from-transparent via-red-900/25 to-transparent" />
      <FAQ />

      <div className="h-px bg-gradient-to-r from-transparent via-red-700/40 to-transparent" />
      <FinalCTA />

      <Footer />

      {/* Mobile floating buy button */}
      <FloatingCTA />
    </main>
  );
}
