import type { ReactNode } from 'react';

type PageLayoutProps = {
  title: string;
  children: ReactNode;
  action?: ReactNode;
};

export function PageLayout({ title, children, action }: PageLayoutProps) {
  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center justify-between p-4">
        <h1 className="text-2xl font-bold font-headline">{title}</h1>
        {action}
      </header>
      <main className="flex-1 overflow-y-auto px-4">{children}</main>
    </div>
  );
}
