'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function FloatingCTA() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-x-0 bottom-0 z-50 md:hidden"
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          transition={{ type: 'spring', damping: 26, stiffness: 300 }}
        >
          {/* Fade-out scrim */}
          <div className="bg-gradient-to-t from-black via-black/95 to-transparent pt-6 pb-4 pb-safe px-4">
            <a
              href="#buy"
              className="flex items-center justify-between gap-3 w-full px-5 py-4 rounded-2xl bg-gradient-to-r from-red-600 to-red-500 text-white shadow-2xl shadow-red-900/60 hover:from-red-500 hover:to-orange-500 transition-all"
            >
              {/*
                dir=rtl makes this flex row flow right-to-left automatically:
                  EN: [Cart icon] [Label + Save] ···· [Price + Original]
                  HE: [Price + Original] ···· [Label + Save] [Cart icon]
              */}

              {/* Start: icon + text */}
              <div className="flex items-center gap-3">
                <ShoppingCart size={19} className="flex-shrink-0" />
                <div className="text-start">
                  <p className="font-black text-base leading-tight">{t.floating.label}</p>
                  <p className="text-red-200 text-xs font-medium">{t.floating.save}</p>
                </div>
              </div>

              {/* End: price display — always LTR so currency symbols read correctly */}
              <div className="text-end" dir="ltr">
                <p className="font-black text-xl leading-tight">{t.floating.price}</p>
                <p className="text-red-200 text-xs line-through">{t.floating.originalPrice}</p>
              </div>
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
