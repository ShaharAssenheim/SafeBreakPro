'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Droplets, Scissors, Flame, ZapOff } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const iconMap: Record<string, React.ReactNode> = {
  droplets:  <Droplets size={26} />,
  scissors:  <Scissors size={26} />,
  flame:     <Flame    size={26} />,
  'zap-off': <ZapOff   size={26} />,
};

export default function Problem() {
  const { t } = useLanguage();
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="relative py-16 sm:py-20 lg:py-24 bg-[#0A0A0A]">
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#060606] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Header ── */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <motion.div
            className="section-tag"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
          >
            {t.problem.sectionTag}
          </motion.div>

          <motion.h2
            className="text-3xl sm:text-4xl lg:text-5xl text-white mb-4 max-w-2xl uppercase tracking-wide"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
          >
            {t.problem.headline}
          </motion.h2>

          <motion.p
            className="text-[#7A7570] text-base sm:text-lg max-w-2xl leading-relaxed font-light"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            {t.problem.subheadline}
          </motion.p>
        </div>

        {/* ── Scenario cards ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-10 sm:mb-12">
          {t.problem.scenarios.map((scenario, i) => (
            <motion.div
              key={i}
              className="group p-5 sm:p-6 bg-[#0E0E0E] border border-[#222] feature-card text-start"
              style={{ borderRadius: '4px' }}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
            >
              {/* Icon */}
              <div
                className="w-12 h-12 sm:w-14 sm:h-14 bg-red-950/40 border border-red-900/35 flex items-center justify-center text-red-400 mb-4 group-hover:bg-red-900/35 transition-colors"
                style={{ borderRadius: '3px' }}
              >
                {iconMap[scenario.icon]}
              </div>

              {/* Background number */}
              <div className="text-red-600/25 font-black text-3xl leading-none mb-2 select-none ltr-content" style={{ fontFamily: 'Anton, sans-serif' }}>
                {String(i + 1).padStart(2, '0')}
              </div>

              <h3 className="text-white text-base sm:text-lg mb-2 leading-snug uppercase tracking-wide">
                {scenario.title}
              </h3>
              <p className="text-[#7A7570] text-sm leading-relaxed font-light">
                {scenario.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* ── Callout banner ── */}
        <motion.div
          className="relative overflow-hidden bg-gradient-to-r from-red-950/70 via-red-900/20 to-red-950/70 border border-red-800/30 p-6 sm:p-8"
          style={{ borderRadius: '4px' }}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          {/* Warning stripe top edge */}
          <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-red-500/60 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,32,32,0.1),transparent_70%)] pointer-events-none" />
          <p className="relative text-base sm:text-lg lg:text-xl font-semibold text-white leading-relaxed text-center">
            {t.problem.callout}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
