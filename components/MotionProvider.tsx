'use client';

import React from 'react';
import { MotionConfig } from 'motion/react';

export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ type: 'spring', bounce: 0, duration: 0.38 }}>
      {children}
    </MotionConfig>
  );
}
