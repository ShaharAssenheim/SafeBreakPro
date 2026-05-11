'use client';

import { ShieldCheck } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#030303] border-t border-[#161616] py-8 sm:py-10">
      {/* Top accent */}
      <div className="h-px bg-gradient-to-r from-transparent via-red-800/25 to-transparent mb-8 sm:mb-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-5 sm:gap-6">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 flex-shrink-0 group">
            <div
              className="w-7 h-7 bg-gradient-to-br from-red-600 to-orange-500 flex items-center justify-center group-hover:shadow-red-500/30 group-hover:shadow-md transition-shadow"
              style={{ borderRadius: '3px' }}
            >
              <ShieldCheck size={13} className="text-white" />
            </div>
            <span className="font-bold text-white text-sm tracking-tight" style={{ fontFamily: 'Barlow, sans-serif' }}>
              {t.nav.logo}
            </span>
          </a>

          {/* Tagline */}
          <p className="text-[#444] text-xs text-center font-light tracking-wide">{t.footer.tagline}</p>

          {/* Links */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            {t.footer.links.map(link => (
              <a
                key={link}
                href="#"
                className="text-[#444] hover:text-[#888] text-xs transition-colors tracking-wide"
              >
                {link}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-[#111] text-center">
          <p className="text-[#333] text-xs font-light">{t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
}
