'use client';

import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      className="border-b border-[#1E1E1E] last:border-0"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
    >
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center gap-4 py-4 sm:py-5 text-start group"
        aria-expanded={open}
      >
        <span className="flex-1 text-white font-semibold text-sm sm:text-base group-hover:text-red-300 transition-colors leading-snug" style={{ fontFamily: 'Barlow, sans-serif' }}>
          {q}
        </span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="ms-auto flex-shrink-0 text-[#555] group-hover:text-red-400 transition-colors"
        >
          <ChevronDown size={16} />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-[#7A7570] text-sm leading-relaxed text-start font-light">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const { t } = useLanguage();
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="faq" ref={ref} className="relative py-16 sm:py-20 lg:py-24 bg-[#060606]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Header ── */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <motion.div
            className="section-tag"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
          >
            {t.faq.sectionTag}
          </motion.div>

          <motion.h2
            className="text-3xl sm:text-4xl lg:text-5xl text-white uppercase tracking-wide"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
          >
            {t.faq.headline}
          </motion.h2>
        </div>

        {/* ── Accordion ── */}
        <motion.div
          className="bg-[#0E0E0E] border border-[#222] px-5 sm:px-6"
          style={{ borderRadius: '4px' }}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
        >
          {inView &&
            t.faq.items.map((item, i) => (
              <FAQItem key={i} q={item.q} a={item.a} index={i} />
            ))}
        </motion.div>
      </div>
    </section>
  );
}
