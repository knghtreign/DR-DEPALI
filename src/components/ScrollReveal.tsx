import React, { useEffect, useRef } from 'react';

type RevealType = 'fade-up' | 'slide-left' | 'slide-right' | 'glass-card' | 'img-mask';

interface ScrollRevealProps {
  children: React.ReactNode;
  type?: RevealType;
  delay?: 0 | 90 | 100 | 180 | 200 | 260 | 300 | 400;
  className?: string;
  id?: string;
  threshold?: number;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  type = 'fade-up',
  delay = 0,
  className = '',
  id,
  threshold = 0.18,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-revealed');
          observer.unobserve(el);
        }
      },
      { threshold }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, [threshold]);

  const typeClass = {
    'fade-up': 'reveal-fade-up',
    'slide-left': 'reveal-slide-left',
    'slide-right': 'reveal-slide-right',
    'glass-card': 'reveal-glass-card',
    'img-mask': 'reveal-img-mask',
  }[type];

  const delayClass = `delay-${delay}`;

  return (
    <div
      ref={ref}
      id={id}
      className={`${typeClass} ${delayClass} ${className}`}
    >
      {children}
    </div>
  );
};
