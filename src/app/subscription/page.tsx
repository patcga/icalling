import { PageLayout } from '@/components/layout/page-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';

const features = ['No Ads', 'Premium AI Voices', 'Unlimited AI Summaries'];

export default function SubscriptionPage() {
  return (
    <PageLayout title="Go Pro">
      <div className="space-y-6">
        <div className="text-center">
            <h2 className="text-2xl font-bold font-headline">Unlock Premium Features</h2>
            <p className="text-muted-foreground">Choose a plan that works for you.</p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Monthly Plan */}
          <Card>
            <CardHeader className="text-center">
              <CardTitle>Monthly</CardTitle>
              <CardDescription>Perfect for trying out Pro.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-center text-4xl font-bold">
                $2<span className="text-lg font-normal text-muted-foreground">/month</span>
              </p>
              <ul className="space-y-2 text-sm">
                {features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full h-11" variant="outline">Choose Monthly</Button>
            </CardFooter>
          </Card>

          {/* Yearly Plan */}
          <Card className="border-2 border-primary shadow-lg shadow-primary/20">
             <div className="bg-primary px-3 py-1 text-center text-sm font-bold text-primary-foreground">
                Best Value
             </div>
            <CardHeader className="text-center">
              <CardTitle>Yearly</CardTitle>
              <CardDescription>Save big with an annual plan.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-center text-4xl font-bold">
                $11<span className="text-lg font-normal text-muted-foreground">/year</span>
              </p>
               <ul className="space-y-2 text-sm">
                {features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full h-11">Choose Yearly</Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </PageLayout>
  );
}
