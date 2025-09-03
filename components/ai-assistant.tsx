'use client';

import { useState, useRef, useEffect } from 'react';
import { useChat } from '@ai-sdk/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { User, XIcon } from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export function AiAssistant() {
  const [isExpanded, setIsExpanded] = useState(false);
  const { messages, input, handleInputChange, handleSubmit } = useChat({
    api: '/api/chat',
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  return (
    <div className={cn('fixed bottom-4 right-4 z-50', !isExpanded && 'w-16')}>
      {!isExpanded && (
        <Button
          className='w-16 h-16 rounded-full drop-shadow-lg shadow-lg text-right animate-bounce'
          onClick={() => setIsExpanded(true)}
        >
          <Image
            src='/images/Group-5-250x230.png'
            width={48}
            height={48}
            alt='Kamilia logo'
          />
        </Button>
      )}
      <div
        className={`
          ${isExpanded ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'}
          transition-all duration-500 ease-in-out overflow-hidden
          ${!isExpanded && 'pointer-events-none'} // 仅在折叠时禁用事件
        `}
      >
        <Card className='w-96 h-[600px] flex flex-col'>
          <CardHeader className='flex flex-row items-center justify-between'>
            <CardTitle className='flex items-center gap-2'>
              <Image
                src='/images/Group-5-250x230.png'
                width={24}
                height={24}
                alt='Kamilia logo'
                className='invert'
              />
              Kamilia AI Assistant
            </CardTitle>
            <Button
              variant='ghost'
              size='icon'
              onClick={() => setIsExpanded(false)}
            >
              <XIcon size={20} />
            </Button>
          </CardHeader>
          <CardContent className='h-full flex flex-col p-4 relative'>
            <ScrollArea className='pr-4 -mr-4 overflow-y-auto max-h-[450px] pb-[50px]'>
              {messages.map((m) => (
                <div
                  key={m.id}
                  className='flex items-start gap-3 mb-4 flex-shrink-0'
                >
                  <span
                    className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                      m.role === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted'
                    }`}
                  >
                    {m.role === 'user' ? (
                      <User size={18} />
                    ) : (
                      <Image
                        src='/images/Group-5-250x230.png'
                        width={24}
                        height={24}
                        alt='Kamilia logo'
                        className='invert inline'
                      />
                    )}
                  </span>
                  <div className='flex-grow pt-1'>
                    <p className='text-sm whitespace-pre-wrap'>{m.content}</p>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </ScrollArea>
            <form
              onSubmit={handleSubmit}
              className='absolute bottom-0 left-0 right-0 flex items-center gap-2 pt-4 border-t bg-card p-4 flex-shrink-0'
            >
              <Input
                value={input}
                onChange={handleInputChange}
                placeholder='Ask about floor plans, amenities...'
              />
              <Button type='submit'>Send</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
