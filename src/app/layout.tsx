import type { Metadata } from 'next';
import './globals.css';
import { BottomNav } from '@/components/layout/bottom-nav';
import { Toaster } from "@/components/ui/toaster"

export const metadata: Metadata = {
  title: 'iCALL AI Assistant',
  description: 'Advanced Smart AI Auto-Responder App',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <div className="relative min-h-svh bg-background pb-28">
          {children}
          <div className="fixed bottom-16 left-0 right-0 z-10 flex h-12 items-center justify-center border-t border-b border-border bg-card text-xs text-muted-foreground">
            AdMob Banner Placeholder
          </div>
          <BottomNav />
        </div>
        <Toaster />
      </body>
    </html>
  );
}
