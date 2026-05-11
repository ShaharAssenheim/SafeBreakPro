'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Star, Quote } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" dir="ltr">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={12} className="text-orange-400 fill-orange-400" />
      ))}
    </div>
  );
}

const avatarColors = [
  'from-red-700 to-red-900',
  'from-orange-700 to-orange-900',
  'from-red-800 to-orange-800',
  'from-orange-600 to-red-700',
];

export default function Testimonials() {
  const { t } = useLanguage();
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="testimonials" ref={ref} className="relative py-16 sm:py-20 lg:py-24 bg-[#0A0A0A]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(255,101,0,0.04),transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* ── Header ── */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <motion.div
            className="section-tag section-tag-orange"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
          >
            {t.testimonials.sectionTag}
          </motion.div>

          <motion.h2
            className="text-3xl sm:text-4xl lg:text-5xl text-white max-w-2xl uppercase tracking-wide"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
          >
            {t.testimonials.headline}
          </motion.h2>
        </div>

        {/* ── Review cards ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          {t.testimonials.items.map((item, i) => (
            <motion.div
              key={i}
              className="relative bg-[#0E0E0E] border border-[#222] p-5 sm:p-6 feature-card text-start"
              style={{ borderRadius: '4px' }}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
            >
              {/* Corner quote icon */}
              <Quote size={28} className="absolute top-4 end-4 text-red-800/20" />

              {/* Stars */}
              <div className="mb-3">
                <StarRating count={item.rating} />
              </div>

              {/* Review text */}
              <p className="text-[#BCBAB5] text-sm leading-relaxed mb-5 italic pe-6 font-light">
                &ldquo;{item.text}&rdquo;
              </p>

              {/* Author row */}
              <div className="flex items-center gap-3">
                <div
                  className={`w-9 h-9 sm:w-10 sm:h-10 bg-gradient-to-br ${avatarColors[i]} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}
                  style={{ borderRadius: '3px' }}
                >
                  {item.name.charAt(0)}
                </div>

                <div className="flex-1 min-w-0 text-start">
                  <p className="text-white font-semibold text-sm truncate">{item.name}</p>
                  <p className="text-[#555] text-xs">{item.location}</p>
                </div>

                <div className="flex-shrink-0">
                  <span
                    className="text-xs px-2 py-1 bg-green-950/50 border border-green-800/25 text-green-400 font-medium whitespace-nowrap"
                    style={{ borderRadius: '2px' }}
                  >
                    ✓ {t.testimonials.verified}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Trust bar ── */}
        <motion.div
          className="mt-10 sm:mt-12 flex flex-wrap items-center justify-center gap-3 sm:gap-5 text-[#555] text-sm"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          dir="ltr"
        >
          <div className="flex items-center gap-2">
            <Star size={14} className="text-orange-400 fill-orange-400" />
            <span className="text-white font-bold text-lg" style={{ fontFamily: 'Anton, sans-serif', letterSpacing: '0.02em' }}>
              {t.testimonials.trustBar.rating}
            </span>
            <span>{t.testimonials.trustBar.outOf}</span>
          </div>
          <span className="text-[#333] hidden sm:inline">|</span>
          <span>{t.testimonials.trustBar.reviews}</span>
          <span className="text-[#333] hidden sm:inline">|</span>
          <span>{t.testimonials.trustBar.sold}</span>
        </motion.div>
      </div>
    </section>
  );
}
