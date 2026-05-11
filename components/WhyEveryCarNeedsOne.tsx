'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function WhyEveryCarNeedsOne() {
  const { t, isRTL } = useLanguage();
  const ref           = useRef(null);
  const inView        = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="relative py-16 sm:py-20 lg:py-24 bg-[#060606] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,rgba(255,32,32,0.06),transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* ── Content column ── */}
          <div className="flex flex-col items-start rtl:items-end">
            <motion.div
              className="section-tag"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
            >
              {t.why.sectionTag}
            </motion.div>

            <motion.h2
              className="text-3xl sm:text-4xl lg:text-5xl text-white mb-4 leading-tight text-start uppercase tracking-wide"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
            >
              {t.why.headline}
            </motion.h2>

            <motion.p
              className="text-[#7A7570] text-base sm:text-lg mb-8 leading-relaxed text-start font-light"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
            >
              {t.why.subheadline}
            </motion.p>

            {/* Bullet points */}
            <div className="space-y-3 mb-8 w-full">
              {t.why.points.map((point, i) => (
                <motion.div
                  key={i}
                  className="flex items-start gap-3 text-start"
                  initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.08 }}
                >
                  <CheckCircle2 size={17} className="text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-[#BCBAB5] text-sm sm:text-base leading-relaxed">{point}</span>
                </motion.div>
              ))}
            </div>

            <motion.a
              href="#buy"
              className="inline-flex items-center gap-2 px-7 sm:px-8 py-3.5 sm:py-4 bg-gradient-to-r from-red-600 to-red-500 hover:from-[#FF2020] hover:to-orange-500 text-white font-black text-sm sm:text-base transition-all duration-200 shadow-xl shadow-red-950/40 hover:scale-[1.03]"
              style={{ borderRadius: '3px' }}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7 }}
            >
              {t.why.cta}
              <span className="text-lg">{isRTL ? '←' : '→'}</span>
            </motion.a>
          </div>

          {/* ── Stats grid ── */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {t.why.stats.map((stat, i) => (
              <motion.div
                key={i}
                className="relative overflow-hidden bg-[#0E0E0E] border border-[#222] p-5 sm:p-6 flex flex-col items-center justify-center text-center aspect-square feature-card"
                style={{ borderRadius: '4px' }}
                initial={{ opacity: 0, scale: 0.82 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
              >
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,32,32,0.06),transparent_70%)] pointer-events-none" />
                {/* Top-left corner accent */}
                <div className="absolute top-0 left-0 w-6 h-px bg-red-600/50" />
                <div className="absolute top-0 left-0 w-px h-6 bg-red-600/50" />

                <span className="relative text-3xl sm:text-4xl gradient-text mb-2 ltr-content" style={{ fontFamily: 'Anton, sans-serif' }}>
                  {stat.value}
                </span>
                <span className="relative text-[#7A7570] text-xs sm:text-sm font-medium tracking-wide uppercase" style={{ fontFamily: 'Barlow, sans-serif' }}>
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
