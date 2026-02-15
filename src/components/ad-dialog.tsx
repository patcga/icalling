'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Film } from 'lucide-react';

type AdDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function AdDialog({ open, onOpenChange }: AdDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Film className="text-primary" />
            <span>Advertisement</span>
          </DialogTitle>
          <DialogDescription className="pt-4 text-center">
            A short video ad would play here.
            <br />
            Upgrade to Pro to remove ads!
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
