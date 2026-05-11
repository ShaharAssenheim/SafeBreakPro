'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { ShieldCheck, Truck, RotateCcw, Lock, ChevronDown, Play } from 'lucide-react';
import CountdownTimer from './CountdownTimer';
import { useLanguage } from '../contexts/LanguageContext';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
});

function VideoPlayer() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative w-full max-w-[480px] mx-auto select-none">
      {/* Ambient glow behind the video */}
      <div className="absolute -inset-4 bg-red-600/8 blur-3xl rounded-full pointer-events-none" />

      {/* Outer frame */}
      <div
        className="relative overflow-hidden border border-[#2A2A2A] shadow-2xl shadow-black/70"
        style={{ borderRadius: '6px' }}
      >
        {/* Top bar — tactical HUD style */}
        <div className="flex items-center gap-2 px-3 py-2 bg-[#0A0A0A] border-b border-[#1E1E1E]">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-600/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#2A2A2A]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#2A2A2A]" />
          </div>
          <span className="flex-1 text-center text-[9px] text-[#444] tracking-[0.2em] uppercase font-bold" style={{ fontFamily: 'Barlow, sans-serif' }}>
            SAFEBREAK PRO — DEMO
          </span>
          <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
        </div>

        {/* Video */}
        <div className="relative bg-[#080808] aspect-video">
          <video
            className="w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            onLoadedData={() => setLoaded(true)}
          >
            <source src="/demo.webm" type="video/webm" />
            <source src="/demo.mp4"  type="video/mp4"  />
          </video>

          {/* Fallback placeholder — hidden once video loads */}
          {!loaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#080808] pointer-events-none">
            <div
              className="w-16 h-16 border border-red-800/50 flex items-center justify-center mb-4"
              style={{ borderRadius: '4px' }}
            >
              <Play size={24} className="text-red-500 ms-1" />
            </div>
            <p className="text-[#444] text-xs tracking-widest uppercase" style={{ fontFamily: 'Barlow, sans-serif' }}>
              Add /demo.mp4 to public/
            </p>
          </div>
          )}

          {/* Scanline overlay for depth */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.04) 2px, rgba(0,0,0,0.04) 4px)',
            }}
          />

          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-5 h-px bg-red-600/60" />
          <div className="absolute top-0 left-0 w-px h-5 bg-red-600/60" />
          <div className="absolute top-0 right-0 w-5 h-px bg-red-600/60" />
          <div className="absolute top-0 right-0 w-px h-5 bg-red-600/60" />
          <div className="absolute bottom-0 left-0 w-5 h-px bg-red-600/40" />
          <div className="absolute bottom-0 left-0 w-px h-5 bg-red-600/40" />
          <div className="absolute bottom-0 right-0 w-5 h-px bg-red-600/40" />
          <div className="absolute bottom-0 right-0 w-px h-5 bg-red-600/40" />
        </div>

        {/* Bottom bar */}
        <div className="flex items-center justify-between px-3 py-2 bg-[#0A0A0A] border-t border-[#1E1E1E]">
          <span className="text-[9px] text-[#3A3A3A] tracking-widest uppercase" style={{ fontFamily: 'Barlow, sans-serif' }}>LIVE DEMO</span>
          <div className="flex items-center gap-1">
            <span className="w-1 h-1 rounded-full bg-red-500 animate-pulse" />
            <span className="text-[9px] text-red-600/70 tracking-wider uppercase" style={{ fontFamily: 'Barlow, sans-serif' }}>REC</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const { t, isRTL } = useLanguage();

  const badges = [
    { icon: <Lock size={12} />,        label: t.hero.trustBadges.secure    },
    { icon: <RotateCcw size={12} />,   label: t.hero.trustBadges.guarantee },
    { icon: <Truck size={12} />,       label: t.hero.trustBadges.shipping  },
    { icon: <ShieldCheck size={12} />, label: t.hero.trustBadges.certified },
  ];

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-[#060606]">
      {/* Diagonal accent slab */}
      <div className="absolute top-0 right-0 w-1/2 h-full pointer-events-none overflow-hidden" aria-hidden="true">
        <div
          className="absolute inset-y-0 -left-32 right-0 bg-gradient-to-br from-red-950/8 to-transparent"
          style={{ transform: 'skewX(-5deg)' }}
        />
      </div>

      {/* Radial red glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_55%_25%,rgba(255,32,32,0.09),transparent_58%)] pointer-events-none" />
      <div className="absolute inset-0 bg-grid opacity-100 pointer-events-none" />

      {/* Subtle vertical accent line */}
      <div className="absolute top-0 left-[7%] w-px h-full bg-gradient-to-b from-transparent via-red-800/18 to-transparent pointer-events-none hidden lg:block" />

      {/* Content */}
      <div className="relative z-10 flex-1 flex items-center pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 w-full">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 xl:gap-16 items-center">

            {/* ── Text column ── */}
            <div className="flex flex-col items-start rtl:items-end">

              {/* Social proof badge */}
              <motion.div {...fadeUp(0.1)}>
                <div className="section-tag mb-5">{t.hero.badge}</div>
              </motion.div>

              {/* Headline */}
              <motion.h1
                className="text-6xl sm:text-7xl md:text-8xl lg:text-6xl xl:text-7xl 2xl:text-8xl text-white leading-[0.94] mb-4 text-start uppercase tracking-wide"
                {...fadeUp(0.18)}
              >
                {t.hero.headline}
                <br />
                <span className="gradient-text">{t.hero.headlineAccent}</span>
              </motion.h1>

              {/* Sub-headline */}
              <motion.p
                className="text-[#9A9690] text-base sm:text-lg max-w-lg leading-relaxed mb-6 text-start font-light"
                {...fadeUp(0.28)}
              >
                {t.hero.subheadline}
              </motion.p>

              {/* Stock alert */}
              <motion.div {...fadeUp(0.33)} className="mb-5">
                <div
                  className="inline-flex items-center gap-2 px-3 py-1.5 bg-orange-950/45 border border-orange-600/30 text-orange-300 text-xs font-bold urgency-pulse"
                  style={{ borderRadius: '2px' }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse flex-shrink-0" />
                  {t.hero.stockAlert}
                </div>
              </motion.div>

              {/* CTA button */}
              <motion.div {...fadeUp(0.38)} className="w-full sm:w-auto mb-3">
                <a
                  href="#buy"
                  className="group flex items-center justify-center gap-3 w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 bg-gradient-to-r from-red-600 to-red-500 hover:from-[#FF2020] hover:to-orange-500 text-white font-black text-base sm:text-lg tracking-wide transition-all duration-200 shadow-2xl shadow-red-950/60 hover:shadow-red-600/50 hover:scale-[1.02] glow-red"
                  style={{ borderRadius: '3px' }}
                >
                  {t.hero.cta}
                  <span className="group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform text-xl leading-none">
                    {isRTL ? '←' : '→'}
                  </span>
                </a>
                <p className="text-[#505050] text-xs mt-2 text-start">{t.hero.ctaSub}</p>
              </motion.div>

              {/* Countdown */}
              <motion.div {...fadeUp(0.44)} className="mb-6 w-full">
                <CountdownTimer label={t.hero.timerLabel} />
              </motion.div>

              {/* Trust badges */}
              <motion.div className="flex flex-wrap gap-2 sm:gap-2.5" {...fadeUp(0.50)}>
                {badges.map(badge => (
                  <div
                    key={badge.label}
                    className="flex items-center gap-1.5 px-2.5 py-1.5 bg-white/[0.04] border border-white/[0.06] text-[#706C68] text-xs font-medium"
                    style={{ borderRadius: '2px' }}
                  >
                    <span className="text-green-500 flex-shrink-0">{badge.icon}</span>
                    {badge.label}
                  </div>
                ))}
              </motion.div>
            </div>

            {/* ── Video column ── */}
            <motion.div
              className="flex items-center justify-center order-first lg:order-none"
              initial={{ opacity: 0, scale: 0.88, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <VideoPlayer />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        className="relative z-10 flex flex-col items-center pb-5 text-[#3A3A3A] text-xs font-medium gap-1.5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
      >
        <span className="tracking-[0.2em] uppercase text-[9px]">{t.hero.scrollHint}</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
          <ChevronDown size={14} />
        </motion.div>
      </motion.div>
    </section>
  );
}
