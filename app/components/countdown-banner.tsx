'use client';

import { useMemo } from 'react';

export function CountdownBanner() {
  const daysLeft = useMemo(() => {
    const closing = new Date('2026-12-31').getTime();
    const now = Date.now();
    return Math.max(0, Math.ceil((closing - now) / (1000 * 60 * 60 * 24)));
  }, []);

  return (
    <div className="glow-card p-4 text-center text-sm md:text-base">
      ⏳ Recruitment Won&apos;t Wait. {daysLeft} days until 2026 cycle closes.
    </div>
  );
}
