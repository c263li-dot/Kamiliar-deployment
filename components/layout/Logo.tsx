'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export default function Logo() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className='relative h-16 w-fit flex items-center justify-start'>
      <Image
        src='/images/Kamilia-horizontal-3.png'
        alt='Kamilia Langley – Luxury Real Estate Logo'
        width={343}
        height={65}
        priority
        className={cn(
          'object-contain duration-500 transition-all min-w-fit w-[237.52px] h-[45px]',
          scrolled
            ? 'opacity-0 md:w-[264px] md:h-[50px]'
            : 'opacity-100 md:w-[264px] md:h-[50px] lg:w-[343px] lg:h-[65px]'
        )}
      />

      <Image
        src='/images/Kamilia-horizontal-1-3.png'
        alt='Kamilia Langley Logo'
        width={264}
        height={50}
        className={cn(
          'object-contain absolute transition-all duration-500 w-[237.52px] h-[45px]',
          scrolled
            ? 'opacity-100 md:w-[264px] md:h-[50px]'
            : 'opacity-0 md:w-[343px] md:h-[65px]'
        )}
      />
    </div>
  );
}
