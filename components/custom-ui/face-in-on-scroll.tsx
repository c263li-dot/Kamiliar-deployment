'use client';

import { useEffect, useRef, useState } from 'react';

type Direction = 'up' | 'down' | 'left' | 'right' | 'zoom' | 'none';

export default function FadeInOnScroll({
  children,
  className = '',
  direction = 'none',
  threshold = 0.5,
  repeat = false,
}: {
  children: React.ReactNode;
  className?: string;
  direction?: Direction;
  threshold?: number;
  repeat?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  const getInitialTranslate = () => {
    switch (direction) {
      case 'up':
        return 'translate-y-12';
      case 'down':
        return '-translate-y-12';
      case 'left':
        return 'translate-x-24';
      case 'right':
        return '-translate-x-24';
      case 'zoom':
        return 'scale-0';
      case 'none':
        return '';
      default:
        return '';
    }
  };

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (!repeat) {
            observer.unobserve(entry.target);
          }
        } else if (repeat) {
          setIsVisible(false);
        }
      },
      { threshold }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div
      ref={ref}
      className={`
        transition-all duration-700 ease-out will-change-transform
        ${
          isVisible
            ? 'opacity-100 translate-x-0 translate-y-0 scale-100'
            : `opacity-0 ${getInitialTranslate()}`
        }
        ${className}
      `}
    >
      {children}
    </div>
  );
}
