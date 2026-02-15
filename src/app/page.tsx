'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { BotMessageSquare } from 'lucide-react';

export default function Home() {
  const [isActive, setIsActive] = useState(false);

  return (
    <div className="flex h-full flex-col items-center justify-center p-4">
      <div className="text-center">
        <h1 className="text-4xl font-black font-headline tracking-tighter">
          iCALL
        </h1>
        <p className="text-muted-foreground">AI Auto-Responder</p>
      </div>

      <div className="flex flex-1 items-center justify-center">
        <button
          onClick={() => setIsActive(!isActive)}
          className={cn(
            'relative flex h-64 w-64 items-center justify-center rounded-full border-4 transition-all duration-300',
            isActive
              ? 'border-primary bg-primary/10 text-primary neon-pulse'
              : 'border-muted-foreground/50 bg-card text-muted-foreground'
          )}
          aria-label={isActive ? 'Deactivate AI Responder' : 'Activate AI Responder'}
        >
          <div className="text-center">
            <BotMessageSquare className="mx-auto h-20 w-20" strokeWidth={1.5}/>
            <p className="mt-2 text-2xl font-bold">
              {isActive ? 'ACTIVE' : 'INACTIVE'}
            </p>
          </div>
        </button>
      </div>

      <div className="text-center text-sm text-muted-foreground">
        <p>
          {isActive
            ? 'iCALL is protecting your line.'
            : 'Tap to activate the AI responder.'}
        </p>
      </div>
    </div>
  );
}
