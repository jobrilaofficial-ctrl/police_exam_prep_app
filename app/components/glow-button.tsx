'use client';

import { motion } from 'framer-motion';
import clsx from 'clsx';
import type { ButtonHTMLAttributes } from 'react';

interface GlowButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
}

export function GlowButton({ label, className, ...props }: GlowButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      className={clsx('cta-glow transition-all', className)}
      {...props}
    >
      {label}
    </motion.button>
  );
}
