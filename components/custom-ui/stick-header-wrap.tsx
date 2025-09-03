// components/custom-ui/stick-header-wrap.tsx
'use client';
import { useEffect, useState } from 'react';
import clsx from 'clsx';

export function StickyHeaderWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={clsx(
        'transition-colors duration-300 fixed top-0 left-0 right-0 z-10',
        scrolled ? 'bg-[#93624f] shadow' : 'bg-transparent'
      )}
    >
      {children}
    </div>
  );
}
