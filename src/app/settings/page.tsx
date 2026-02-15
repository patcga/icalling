'use client';

import { useState } from 'react';
import { PageLayout } from '@/components/layout/page-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';

export default function SettingsPage() {
  const [isFrequentCallActive, setIsFrequentCallActive] = useState(true);

  return (
    <PageLayout title="Settings">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>AI Response Rules</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between space-x-2">
              <div className="flex-1">
                <Label htmlFor="silence-mode">Respond on Silence Mode</Label>
                <p className="text-sm text-muted-foreground">
                  When your phone is on silent, AI will inform callers you are indisposed and ask for the reason.
                </p>
              </div>
              <Switch id="silence-mode" defaultChecked />
            </div>

            <div className="flex items-center justify-between space-x-2">
               <div className="flex-1">
                <Label htmlFor="frequent-calls">Respond on Frequent Calls</Label>
                 <p className="text-sm text-muted-foreground">
                  If someone calls repeatedly, AI will use a firm tone to discourage them.
                </p>
              </div>
              <Switch
                id="frequent-calls"
                checked={isFrequentCallActive}
                onCheckedChange={setIsFrequentCallActive}
              />
            </div>
            
            {isFrequentCallActive && (
              <div className="space-y-2 pl-4 border-l-2 border-primary">
                <Label htmlFor="calls-per-hour">Number of calls per hour</Label>
                <div className="flex items-center gap-2">
                   <Input id="calls-per-hour" type="number" defaultValue={3} className="w-24" />
                   <p className="text-sm text-muted-foreground">calls/hr triggers the AI.</p>
                </div>
                <p className="text-xs text-muted-foreground">
                  Set how many calls from the same number within an hour triggers the "Persistent Caller" response.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  );
}
