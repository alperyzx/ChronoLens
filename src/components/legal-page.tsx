import type { ReactNode } from 'react';
import Link from 'next/link';
import { Footer } from '@/components/navigation';

type LegalSectionLink = {
  id: string;
  title: string;
};

export function LegalPage({
  title,
  intro,
  updated,
  sections,
  children,
}: {
  title: string;
  intro: string;
  updated: string;
  sections: LegalSectionLink[];
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex min-h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="group inline-flex min-w-0 items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600 shadow-sm shadow-indigo-500/20">
              <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </span>
            <span className="truncate text-base font-semibold tracking-tight text-slate-900 transition-colors group-hover:text-indigo-700 dark:text-white dark:group-hover:text-indigo-300">
              ChronoLens
            </span>
          </Link>

          <div className="flex shrink-0 items-center gap-3 sm:gap-5">
            <span className="hidden text-sm text-slate-500 dark:text-slate-400 sm:inline">{title}</span>
            <span className="hidden h-5 w-px bg-slate-200 dark:bg-slate-700 sm:block" aria-hidden="true" />
            <Link href="/" className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-indigo-300">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 10.5 12 3l9 7.5M5.25 9v10.125c0 .621.504 1.125 1.125 1.125h3.75v-5.625h3.75v5.625h3.75c.621 0 1.125-.504 1.125-1.125V9" />
              </svg>
              <span className="hidden sm:inline">Back to app</span>
              <span className="sm:hidden">Home</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 pb-16 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <Link href="/" className="transition-colors hover:text-indigo-700 dark:hover:text-indigo-300">Home</Link>
          <span aria-hidden="true">/</span>
          <span className="text-slate-700 dark:text-slate-200">{title}</span>
        </nav>

        <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-900 px-6 py-8 shadow-xl shadow-indigo-950/10 sm:px-10 sm:py-10 lg:px-12">
          <div className="absolute -right-16 -top-28 -z-10 h-72 w-72 rounded-full bg-blue-400/20 blur-3xl" aria-hidden="true" />
          <div className="absolute -bottom-32 left-1/3 -z-10 h-64 w-64 rounded-full bg-violet-400/15 blur-3xl" aria-hidden="true" />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-200">ChronoLens · Legal</p>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">{title}</h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-indigo-100/90 sm:text-lg sm:leading-8">{intro}</p>
          <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-sm text-indigo-100 backdrop-blur-sm">
            <svg className="h-4 w-4 text-indigo-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 7V3m8 4V3M4 11h16M5 5h14a1 1 0 011 1v13H4V6a1 1 0 011-1z" />
            </svg>
            Updated {updated}
          </div>
        </section>

        <div className="mt-8 grid gap-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:items-start lg:gap-10">
          <aside className="lg:sticky lg:top-24">
            <nav aria-label="On this page" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">On this page</h2>
              <ol className="mt-3 space-y-1 border-l border-slate-200 dark:border-slate-700">
                {sections.map((section, index) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`} className="-ml-px flex gap-2 border-l border-transparent py-1.5 pl-3 text-[0.82rem] leading-5 text-slate-600 transition-colors hover:border-indigo-500 hover:text-indigo-700 dark:text-slate-400 dark:hover:text-indigo-300">
                      <span className="shrink-0 tabular-nums text-slate-400 dark:text-slate-500">{String(index + 1).padStart(2, '0')}</span>
                      <span>{section.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="mt-4 rounded-2xl border border-indigo-100 bg-indigo-50/80 p-5 text-sm leading-6 text-indigo-950 dark:border-indigo-900/60 dark:bg-indigo-950/40 dark:text-indigo-100">
              Questions about this document?{' '}
              <a href="https://github.com/alperyzx" target="_blank" rel="noreferrer" className="font-semibold underline decoration-indigo-400 underline-offset-4 hover:text-indigo-700 dark:hover:text-white">
                Contact the maintainer
              </a>.
            </div>
          </aside>

          <article className="min-w-0 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-5 shadow-sm dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900 sm:px-8 lg:px-10 [&_section]:scroll-mt-28 [&_section]:py-7 first:[&_section]:pt-8 last:[&_section]:pb-8 [&_h2]:mb-3 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-slate-900 dark:[&_h2]:text-white [&_p]:mt-3 [&_p]:text-[0.94rem] [&_p]:leading-7 [&_p]:text-slate-600 dark:[&_p]:text-slate-300 [&_strong]:font-semibold [&_strong]:text-slate-800 dark:[&_strong]:text-slate-100 [&_a]:font-medium [&_a]:text-indigo-700 [&_a]:underline [&_a]:decoration-indigo-300 [&_a]:underline-offset-4 hover:[&_a]:text-indigo-900 dark:[&_a]:text-indigo-300 dark:[&_a]:decoration-indigo-700 dark:hover:[&_a]:text-indigo-100 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_li]:pl-1 [&_li]:text-[0.94rem] [&_li]:leading-7 [&_li]:text-slate-600 dark:[&_li]:text-slate-300">
            {children}
          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
}
