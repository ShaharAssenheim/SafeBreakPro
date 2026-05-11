'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Navbar() {
  const { t, language, toggleLanguage } = useLanguage();
  const [scrolled, setScrolled]       = useState(false);
  const [mobileOpen, setMobileOpen]   = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMobileOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const navLinks = [
    { label: t.nav.features,     href: '#features'     },
    { label: t.nav.howItWorks,   href: '#how-it-works'  },
    { label: t.nav.testimonials, href: '#testimonials'  },
    { label: t.nav.faq,          href: '#faq'           },
  ];

  return (
    <motion.header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#060606]/95 backdrop-blur-md border-b border-white/[0.05] shadow-2xl shadow-black/50'
          : 'bg-transparent'
      }`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      {/* Red top accent line — visible when scrolled */}
      <div className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-600/50 to-transparent transition-opacity duration-300 ${scrolled ? 'opacity-100' : 'opacity-0'}`} />

      {/* ── Main bar ── */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">

        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group flex-shrink-0">
          <div
            className="w-8 h-8 bg-gradient-to-br from-red-600 to-orange-500 flex items-center justify-center shadow-lg group-hover:shadow-red-500/50 transition-shadow"
            style={{ borderRadius: '3px' }}
          >
            <ShieldCheck size={15} className="text-white" />
          </div>
          <span className="font-black text-white text-sm sm:text-base tracking-tight whitespace-nowrap" style={{ fontFamily: 'Barlow, sans-serif' }}>
            {t.nav.logo}
          </span>
        </a>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-5 lg:gap-7">
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[#7A7570] hover:text-white transition-colors font-medium whitespace-nowrap tracking-wide"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
          {/* Language toggle */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3 border border-white/8 bg-white/[0.04] hover:bg-white/8 transition-all text-xs font-semibold text-[#888] hover:text-white"
            style={{ borderRadius: '2px' }}
            aria-label="Toggle language"
          >
            <span className="text-base leading-none">{language === 'en' ? '🇮🇱' : '🇺🇸'}</span>
            <span className="hidden xs:inline">{language === 'en' ? 'עב' : 'EN'}</span>
          </button>

          {/* Desktop CTA */}
          <a
            href="#buy"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-red-600 to-red-500 hover:from-[#FF2020] hover:to-orange-500 text-white text-xs font-black tracking-wider transition-all duration-200 shadow-lg hover:shadow-red-500/40 whitespace-nowrap"
            style={{ borderRadius: '2px' }}
          >
            {t.nav.buyNow}
          </a>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-1.5 text-[#777] hover:text-white transition-colors"
            onClick={() => setMobileOpen(v => !v)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* ── Mobile menu ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="md:hidden bg-[#060606]/98 border-t border-white/[0.05] overflow-hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 px-2 text-[#888] hover:text-white font-medium border-b border-white/[0.04] last:border-0 transition-colors text-start tracking-wide text-sm"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#buy"
                onClick={() => setMobileOpen(false)}
                className="mt-3 py-3.5 text-center bg-gradient-to-r from-red-600 to-orange-500 text-white font-black text-sm tracking-wider"
                style={{ borderRadius: '2px' }}
              >
                {t.nav.buyNow}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
