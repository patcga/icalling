'use client';

import { useState } from 'react';
import Image from 'next/image';
import { formatDistanceToNow } from 'date-fns';
import {
  PhoneMissed,
  PhoneOutgoing,
  PhoneOff,
  Trash2,
  RefreshCw,
} from 'lucide-react';
import { PageLayout } from '@/components/layout/page-layout';
import { callLogs as initialCallLogs, type CallLog } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const callTypeIcons: Record<CallLog['type'], React.ElementType> = {
  missed: PhoneMissed,
  rejected: PhoneOff,
  outgoing: PhoneOutgoing,
};

const callTypeColors: Record<CallLog['type'], string> = {
    missed: 'text-yellow-400',
    rejected: 'text-red-500',
    outgoing: 'text-green-500'
}

export default function CallLogPage() {
  const [logs, setLogs] = useState<CallLog[]>(initialCallLogs);
  const { toast } = useToast();

  const handleDelete = (id: string) => {
    setLogs((prevLogs) => prevLogs.filter((log) => log.id !== id));
    toast({
      description: "Log entry deleted.",
    });
  };

  const handleRefresh = () => {
    toast({
      description: "Call log refreshed.",
    });
    // In a real app, you would re-fetch data here.
    // For simulation, we can just re-set the initial data.
    setLogs(initialCallLogs);
  };

  return (
    <PageLayout
      title="Call Log"
      action={
        <Button variant="ghost" size="icon" onClick={handleRefresh} aria-label="Refresh Call Log">
          <RefreshCw className="h-5 w-5" />
        </Button>
      }
    >
      <div className="space-y-3">
        {logs.map((log) => {
          const Icon = callTypeIcons[log.type];
          return (
            <Card key={log.id} className="flex items-center p-3">
              <Avatar className="h-11 w-11">
                <AvatarImage src={log.avatarUrl} alt={log.name} data-ai-hint="person portrait" />
                <AvatarFallback>{log.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="ml-4 flex-1">
                <p className="font-semibold">{log.name}</p>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                   <Icon className={cn("h-4 w-4", callTypeColors[log.type])}/>
                   <span>{log.number}</span>
                </div>
              </div>
              <div className="text-right text-xs text-muted-foreground">
                <p>{formatDistanceToNow(log.timestamp, { addSuffix: true })}</p>
                <p className="capitalize">{log.type} Call</p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="ml-2 h-11 w-11 text-muted-foreground hover:text-destructive"
                onClick={() => handleDelete(log.id)}
                aria-label={`Delete log for ${log.name}`}
              >
                <Trash2 className="h-5 w-5" />
              </Button>
            </Card>
          );
        })}
      </div>
    </PageLayout>
  );
}
