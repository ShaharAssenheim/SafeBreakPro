'use client';

import { useState, useEffect } from 'react';

interface Props {
  label: string;
  compact?: boolean;
}

export default function CountdownTimer({ label, compact = false }: Props) {
  const [time, setTime] = useState({ h: 3, m: 47, s: 23 });

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(prev => {
        let { h, m, s } = prev;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) { h = 23; m = 59; s = 59; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  if (compact) {
    return (
      /* dir=ltr so the clock reads left-to-right in both languages */
      <span className="font-mono font-bold text-red-400 ltr-content">
        {pad(time.h)}:{pad(time.m)}:{pad(time.s)}
      </span>
    );
  }

  const units = [
    { val: time.h, lbl: 'HRS' },
    { val: time.m, lbl: 'MIN' },
    { val: time.s, lbl: 'SEC' },
  ];

  return (
    <div className="flex flex-col items-center gap-2">
      <p className="text-xs text-gray-400 font-medium uppercase tracking-widest">{label}</p>
      {/* dir=ltr so the HH:MM:SS order never flips */}
      <div className="flex items-center gap-1.5" dir="ltr">
        {units.map(({ val, lbl }, i) => (
          <div key={lbl} className="flex items-center gap-1.5">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-black border border-red-800/60 rounded-lg flex items-center justify-center shadow-inner shadow-red-950/50">
                <span className="font-mono text-xl sm:text-2xl font-black text-red-400">
                  {pad(val)}
                </span>
              </div>
              <span className="text-[9px] text-gray-500 mt-1 font-bold tracking-widest">{lbl}</span>
            </div>
            {i < 2 && (
              <span className="text-red-500 font-black text-lg sm:text-xl mb-4">:</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
