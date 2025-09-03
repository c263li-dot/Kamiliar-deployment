'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';

interface LeadsTableControlsProps {
  currentPage: number;
  totalPages: number;
}

export function LeadsTableControls({
  currentPage,
  totalPages,
}: LeadsTableControlsProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(
    searchParams.get('query') || ''
  );

  useEffect(() => {
    setSearchQuery(searchParams.get('query') || '');
  }, [searchParams]);

  const handleSearch = (value: string) => {
    const newSearchParams = new URLSearchParams(searchParams.toString());
    if (value) {
      newSearchParams.set('query', value);
    } else {
      newSearchParams.delete('query');
    }
    newSearchParams.set('page', '1');
    router.push(`?${newSearchParams.toString()}`);
  };

  const handlePageChange = (newPage: number) => {
    const newSearchParams = new URLSearchParams(searchParams.toString());
    newSearchParams.set('page', newPage.toString());
    router.push(`?${newSearchParams.toString()}`);
  };

  return (
    <div className='flex items-center justify-between py-4'>
      <Input
        placeholder='按姓名、邮箱或电话筛选...'
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            handleSearch(searchQuery);
          }
        }}
        className='max-w-sm'
      />
      <div className='space-x-2'>
        <Button
          variant='outline'
          size='sm'
          disabled={currentPage <= 1}
          onClick={() => handlePageChange(currentPage - 1)}
        >
          上一页
        </Button>
        <Button
          variant='outline'
          size='sm'
          disabled={currentPage >= totalPages}
          onClick={() => handlePageChange(currentPage + 1)}
        >
          下一页
        </Button>
        <span className='text-sm text-muted-foreground'>
          第 {currentPage} 页，共 {totalPages} 页
        </span>
      </div>
    </div>
  );
}
