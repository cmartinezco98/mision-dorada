'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { cn } from '@/shared/lib/cn';

interface IntroRevealProps {
  readonly children: ReactNode;
  readonly className?: string;
  readonly delayMs?: number;
}

const DEFAULT_DELAY_MS = 2200;

/**
 * Deja ver primero el video de fondo y, tras unos segundos, revela el
 * contenido con una entrada suave. Con reduced-motion aparece de inmediato.
 */
export function IntroReveal({ children, className, delayMs = DEFAULT_DELAY_MS }: IntroRevealProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches) {
      setVisible(true);
      return;
    }

    const timer = window.setTimeout(() => setVisible(true), delayMs);
    return () => window.clearTimeout(timer);
  }, [delayMs]);

  return (
    <div className={cn('intro-content', visible && 'is-visible', className)}>
      {children}
    </div>
  );
}
