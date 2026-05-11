'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export default function HowItWorks() {
  const { t, isRTL } = useLanguage();
  const ref           = useRef(null);
  const inView        = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="how-it-works" ref={ref} className="relative py-16 sm:py-20 lg:py-24 bg-[#0A0A0A]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(255,101,0,0.05),transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* ── Header ── */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <motion.div
            className="section-tag section-tag-orange"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
          >
            {t.howItWorks.sectionTag}
          </motion.div>

          <motion.h2
            className="text-3xl sm:text-4xl lg:text-5xl text-white mb-4 uppercase tracking-wide"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
          >
            {t.howItWorks.headline}
          </motion.h2>

          <motion.p
            className="text-[#7A7570] text-base sm:text-lg max-w-xl font-light"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            {t.howItWorks.subheadline}
          </motion.p>
        </div>

        {/* ── Steps ── */}
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-[31px] start-[calc(16.6%+2rem)] end-[calc(16.6%+2rem)] h-px bg-gradient-to-r from-red-800/35 via-red-600/45 to-red-800/35 rtl:bg-gradient-to-l" />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4 lg:gap-8">
            {t.howItWorks.steps.map((step, i) => (
              <motion.div
                key={i}
                className="flex flex-col items-start rtl:items-end text-start"
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
              >
                {/* Step number badge */}
                <div className="relative mb-5 sm:mb-6">
                  <div
                    className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center shadow-2xl shadow-red-950/60"
                    style={{ borderRadius: '4px' }}
                  >
                    <span className="text-white text-lg sm:text-xl ltr-content" style={{ fontFamily: 'Anton, sans-serif', letterSpacing: '0.02em' }}>
                      {step.number}
                    </span>
                  </div>
                  {/* Pulse ring */}
                  <motion.div
                    className="absolute inset-0 border-2 border-red-500/20"
                    style={{ borderRadius: '4px' }}
                    animate={{ scale: [1, 1.38, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.6 }}
                  />
                </div>

                {/* Content card */}
                <div
                  className="w-full p-5 sm:p-6 bg-[#0E0E0E] border border-[#222]"
                  style={{ borderRadius: '4px' }}
                >
                  <h3 className="text-white text-xl sm:text-2xl mb-2 sm:mb-3 uppercase tracking-wide">{step.title}</h3>
                  <p className="text-[#7A7570] text-sm leading-relaxed font-light">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Note */}
        <motion.p
          className="mt-10 text-center text-[#555] text-sm italic font-light"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.75 }}
        >
          {t.howItWorks.note}
        </motion.p>
      </div>
    </section>
  );
}
