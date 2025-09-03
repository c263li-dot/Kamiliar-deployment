'use client';

import { useEffect, useRef, useState } from 'react';

type Props = {
  type: 'countup' | 'typewriter';
  text?: string;
  target?: number;
  speed?: number;
  threshold?: number;
  className?: string;
  prefix?: string;
  suffix?: string;
  repeat?: boolean;
  easing?: 'linear' | 'easeOut';
  startWithFirstChar?: boolean;
};

export default function AnimatedText({
  type,
  text = '',
  target = 100,
  speed = 50,
  threshold = 0.5,
  className = '',
  prefix = '',
  suffix = '',
  repeat = false,
  easing = 'linear',
  startWithFirstChar = false,
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const [content, setContent] = useState('');
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!hasAnimated || repeat) {
            if (type === 'countup') {
              startCounting();
            } else {
              startTyping();
            }
            setHasAnimated(true);
          }
          if (!repeat) {
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [repeat]);

  const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

  const startCounting = () => {
    const duration = 1500;
    const frameRate = 16;
    const steps = duration / frameRate;
    let current = 0;
    let count = 0;

    const timer = setInterval(() => {
      current++;
      const progress = Math.min(current / steps, 1);
      const easedProgress = easing === 'easeOut' ? easeOut(progress) : progress;
      count = Math.floor(easedProgress * target);
      setContent(`${prefix}${count}${suffix}`);

      if (progress === 1) clearInterval(timer);
    }, frameRate);
  };

  const startTyping = () => {
    let i = startWithFirstChar ? 1 : 0;
    if (startWithFirstChar) {
      setContent(`${prefix}${text[0]}${suffix}`);
    }

    const interval = setInterval(() => {
      if (i <= text.length) {
        setContent(`${prefix}${text.slice(0, i)}${suffix}`);
        i++;
      } else {
        clearInterval(interval);
      }
    }, speed);
  };

  return (
    <span ref={ref} className={className}>
      {content}
    </span>
  );
}
