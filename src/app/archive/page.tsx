'use client';

import { useState } from 'react';
import Image from 'next/image';
import { formatDistanceToNow } from 'date-fns';
import { PageLayout } from '@/components/layout/page-layout';
import { aiArchives as initialAiArchives, type AiArchive } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from '@/components/ui/dialog';
import { AdDialog } from '@/components/ad-dialog';

export default function AiArchivePage() {
  const [archives] = useState<AiArchive[]>(initialAiArchives);
  const [selectedArchive, setSelectedArchive] = useState<AiArchive | null>(null);
  const [viewedCount, setViewedCount] = useState(0);
  const [showAd, setShowAd] = useState(false);

  const handleViewArchive = (archive: AiArchive) => {
    setSelectedArchive(archive);
    const newCount = viewedCount + 1;
    setViewedCount(newCount);
    if (newCount > 0 && newCount % 3 === 0) {
      setShowAd(true);
    }
  };

  return (
    <PageLayout title="AI Archive">
      <div className="space-y-3">
        {archives.map((archive) => (
          <Card
            key={archive.id}
            as="button"
            onClick={() => handleViewArchive(archive)}
            className="w-full text-left transition-transform hover:scale-[1.02]"
          >
            <CardHeader className="flex flex-row items-center gap-4">
              <Avatar className="h-11 w-11">
                <AvatarImage src={archive.avatarUrl} alt={archive.name} data-ai-hint="person portrait" />
                <AvatarFallback>{archive.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <CardTitle className="text-base">{archive.name}</CardTitle>
                <CardDescription className="flex justify-between">
                  <span>{archive.summary}</span>
                  <span className="text-xs">
                    {formatDistanceToNow(archive.timestamp, { addSuffix: true })}
                  </span>
                </CardDescription>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>

      {/* Archive Detail Dialog */}
      <Dialog open={!!selectedArchive} onOpenChange={(open) => !open && setSelectedArchive(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Call Summary: {selectedArchive?.name}</DialogTitle>
            <DialogDescription>
              {selectedArchive && formatDistanceToNow(selectedArchive.timestamp, { addSuffix: true })}
            </DialogDescription>
          </DialogHeader>
          <div className="py-4 text-sm text-foreground">
            {selectedArchive?.fullContent}
          </div>
          <DialogFooter>
             <Button onClick={() => setSelectedArchive(null)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {/* Ad Dialog */}
      <AdDialog open={showAd} onOpenChange={setShowAd} />
    </PageLayout>
  );
}
