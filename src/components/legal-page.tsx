import type { ReactNode } from 'react';
import { Footer, Navigation } from '@/components/navigation';

export function LegalPage({
  title,
  intro,
  updated,
  children,
}: {
  title: string;
  intro: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-slate-50 via-white to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950">
      <Navigation />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 pb-16 pt-24 sm:px-6 lg:px-8">
        <header className="mb-10 border-b border-slate-200 pb-8 dark:border-slate-700">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-400">
            ChronoLens · Legal
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            {title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600 dark:text-slate-300">
            {intro}
          </p>
          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">Last updated: {updated}</p>
        </header>
        <article className="space-y-9 text-[0.95rem] leading-7 text-slate-700 dark:text-slate-300 [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-slate-900 dark:[&_h2]:text-white [&_a]:font-medium [&_a]:text-indigo-700 [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-indigo-900 dark:[&_a]:text-indigo-300 dark:hover:[&_a]:text-indigo-200 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
          {children}
        </article>
      </main>
      <Footer />
    </div>
  );
}
