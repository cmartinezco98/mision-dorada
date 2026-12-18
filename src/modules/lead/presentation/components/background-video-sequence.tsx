'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/shared/lib/cn';

interface BackgroundVideoSequenceProps {
  readonly sources: readonly string[];
}

/**
 * Fondo de videos en secuencia: reproduce cada video hasta el final y pasa
 * al siguiente en loop. Silenciado, sin controles y pausado con reduced-motion.
 */
export function BackgroundVideoSequence({ sources }: BackgroundVideoSequenceProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const active = videoRefs.current[activeIndex];
    if (!active) return;

    const applyPreference = () => {
      videoRefs.current.forEach((video, index) => {
        if (!video || index === activeIndex) return;
        video.pause();
      });

      if (media.matches) {
        active.pause();
        active.currentTime = 0;
      } else {
        void active.play().catch(() => undefined);
      }
    };

    applyPreference();
    media.addEventListener('change', applyPreference);
    return () => media.removeEventListener('change', applyPreference);
  }, [activeIndex]);

  function handleEnded(index: number) {
    if (index !== activeIndex || sources.length === 0) return;
    const nextIndex = (index + 1) % sources.length;
    const next = videoRefs.current[nextIndex];
    if (next) {
      try {
        next.currentTime = 0;
      } catch {
        // Video aún sin metadata: se reinicia solo al reproducir.
      }
    }
    setActiveIndex(nextIndex);
  }

  return (
    <>
      {sources.map((src, index) => (
        <video
          key={src}
          ref={(element) => {
            videoRefs.current[index] = element;
          }}
          src={src}
          className={cn(
            'absolute inset-0 size-full object-cover transition-opacity duration-1000 ease-soft motion-reduce:transition-none',
            index === activeIndex ? 'opacity-100' : 'opacity-0',
          )}
          autoPlay={index === 0}
          muted
          playsInline
          preload={index === 0 ? 'auto' : 'metadata'}
          aria-hidden="true"
          tabIndex={-1}
          onEnded={() => handleEnded(index)}
        />
      ))}
    </>
  );
}
