'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Hammer, Scissors, Package, Shield, Zap, Star } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const iconMap: Record<string, React.ReactNode> = {
  hammer:   <Hammer   size={22} />,
  scissors: <Scissors size={22} />,
  package:  <Package  size={22} />,
  shield:   <Shield   size={22} />,
  zap:      <Zap      size={22} />,
  star:     <Star     size={22} />,
};

const cardStyles = [
  { bg: 'from-red-950/55 to-red-900/10',    icon: 'text-red-400    bg-red-950/50    border-red-900/35'    },
  { bg: 'from-orange-950/55 to-orange-900/10', icon: 'text-orange-400 bg-orange-950/50 border-orange-900/35' },
  { bg: 'from-red-950/55 to-red-900/10',    icon: 'text-red-400    bg-red-950/50    border-red-900/35'    },
  { bg: 'from-orange-950/55 to-orange-900/10', icon: 'text-orange-400 bg-orange-950/50 border-orange-900/35' },
  { bg: 'from-red-950/55 to-red-900/10',    icon: 'text-red-400    bg-red-950/50    border-red-900/35'    },
  { bg: 'from-orange-950/55 to-orange-900/10', icon: 'text-orange-400 bg-orange-950/50 border-orange-900/35' },
];

export default function Features() {
  const { t } = useLanguage();
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="features" ref={ref} className="relative py-16 sm:py-20 lg:py-24 bg-[#060606]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(255,32,32,0.04),transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* ── Header ── */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <motion.div
            className="section-tag"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
          >
            {t.features.sectionTag}
          </motion.div>

          <motion.h2
            className="text-3xl sm:text-4xl lg:text-5xl text-white mb-4 max-w-2xl uppercase tracking-wide"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
          >
            {t.features.headline}
          </motion.h2>

          <motion.p
            className="text-[#7A7570] text-base sm:text-lg max-w-xl font-light"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            {t.features.subheadline}
          </motion.p>
        </div>

        {/* ── Feature grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {t.features.items.map((item, i) => (
            <motion.div
              key={i}
              className={`group relative overflow-hidden bg-gradient-to-br ${cardStyles[i].bg} border border-[#1E1E1E] p-5 sm:p-6 feature-card text-start`}
              style={{ borderRadius: '4px' }}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
            >
              {/* Decorative number */}
              <div
                className="absolute top-4 end-4 text-5xl sm:text-6xl text-white/[0.025] select-none leading-none ltr-content"
                style={{ fontFamily: 'Anton, sans-serif' }}
              >
                {String(i + 1).padStart(2, '0')}
              </div>

              {/* Icon */}
              <div
                className={`w-11 h-11 sm:w-12 sm:h-12 border flex items-center justify-center mb-4 transition-all group-hover:scale-110 ${cardStyles[i].icon}`}
                style={{ borderRadius: '3px' }}
              >
                {iconMap[item.icon]}
              </div>

              <h3 className="text-white text-base sm:text-lg mb-2 leading-snug pe-8 uppercase tracking-wide">
                {item.title}
              </h3>
              <p className="text-[#7A7570] text-sm leading-relaxed font-light">
                {item.description}
              </p>

              {/* Bottom accent on hover */}
              <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-red-500/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
