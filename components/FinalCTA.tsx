'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import CountdownTimer from './CountdownTimer';
import { useLanguage } from '../contexts/LanguageContext';

export default function FinalCTA() {
  const { t, isRTL } = useLanguage();
  const ref           = useRef(null);
  const inView        = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="buy" ref={ref} className="relative py-16 sm:py-20 lg:py-28 overflow-hidden bg-[#0A0A0A]">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(255,32,32,0.13),transparent_65%)] pointer-events-none" />
      <div className="absolute inset-0 bg-grid opacity-[0.35] pointer-events-none" />

      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-24 h-px bg-gradient-to-r from-red-600/50 to-transparent" aria-hidden="true" />
      <div className="absolute top-0 left-0 w-px h-24 bg-gradient-to-b from-red-600/50 to-transparent" aria-hidden="true" />
      <div className="absolute top-0 right-0 w-24 h-px bg-gradient-to-l from-red-600/50 to-transparent" aria-hidden="true" />
      <div className="absolute top-0 right-0 w-px h-24 bg-gradient-to-b from-red-600/50 to-transparent" aria-hidden="true" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="flex flex-col items-center text-center"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          {/* Headline */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white mb-1 leading-tight uppercase tracking-wide">
            {t.finalCta.headline}
          </h2>
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl gradient-text mb-6 leading-tight uppercase tracking-wide">
            {t.finalCta.headlineAccent}
          </h2>

          <p className="text-[#7A7570] text-base sm:text-lg max-w-2xl leading-relaxed mb-7 font-light">
            {t.finalCta.subheadline}
          </p>

          {/* Urgency line */}
          <div
            className="mb-6 px-3 py-1.5 border border-orange-600/30 bg-orange-950/30 text-orange-300 text-sm font-bold urgency-pulse inline-flex items-center gap-2"
            style={{ borderRadius: '2px' }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse flex-shrink-0" />
            {t.finalCta.urgency}
          </div>

          {/* Countdown */}
          <div className="mb-8">
            <CountdownTimer label={t.hero.timerLabel} />
          </div>

          {/* CTA button */}
          <motion.a
            href="#"
            className="group flex items-center gap-3 px-8 sm:px-12 py-4 sm:py-5 bg-gradient-to-r from-red-600 to-red-500 hover:from-[#FF2020] hover:to-orange-500 text-white font-black text-base sm:text-lg lg:text-xl tracking-wider transition-all duration-200 shadow-2xl shadow-red-950/60 hover:shadow-red-600/50 hover:scale-[1.03] glow-red mb-3 w-full sm:w-auto text-center justify-center"
            style={{ borderRadius: '3px' }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            {t.finalCta.cta}
            <span className="text-2xl leading-none group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform">
              {isRTL ? '←' : '→'}
            </span>
          </motion.a>

          <p className="text-[#505050] text-sm mb-8">{t.finalCta.ctaSub}</p>

          {/* Trust badges */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <div
              className="flex items-center gap-2 px-4 py-2.5 bg-green-950/35 border border-green-800/25 text-green-400 text-xs font-semibold"
              style={{ borderRadius: '2px' }}
            >
              <ShieldCheck size={14} />
              {t.finalCta.guarantee}
            </div>
            <div
              className="flex items-center gap-2 px-4 py-2.5 bg-white/[0.04] border border-white/[0.06] text-[#888] text-xs font-semibold"
              style={{ borderRadius: '2px' }}
            >
              <Truck size={14} />
              {t.hero.trustBadges.shipping}
            </div>
            <div
              className="flex items-center gap-2 px-4 py-2.5 bg-white/[0.04] border border-white/[0.06] text-[#888] text-xs font-semibold"
              style={{ borderRadius: '2px' }}
            >
              <RotateCcw size={14} />
              {t.hero.trustBadges.guarantee}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
