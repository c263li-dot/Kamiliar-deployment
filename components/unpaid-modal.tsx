'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';

export function UnpaidModal() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <div
      className={cn(
        'fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-sm',
        'pointer-events-auto'
      )}
    >
      <Card className='w-[90%] max-w-xl p-6 text-center shadow-lg font-mono'>
        <CardHeader>
          <CardTitle className='text-2xl font-bold text-red-500'>
            Notice
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className='text-lg text-gray-800 text-left'>
            This website is temporarily unavailable due to unresolved
            contractual matters.
          </p>
          <p className='mt-4 text-lg text-gray-800 text-left'>
            We apologize for the inconvenience and appreciate your
            understanding.
          </p>
          <p className='mt-4 text-lg text-gray-800 text-left mb-4'>
            For more information, please contact the website administrator.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
