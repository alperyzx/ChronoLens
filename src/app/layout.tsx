import type {Metadata, Viewport} from 'next';
import './globals.css';
import ClientComponent from './ClientComponent';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'ChronoLens - Historical Events Discovery',
  description: 'Discover significant historical events across different subjects. Explore daily and weekly historical moments in Sociology, Technology, Philosophy, Science, Politics, and Art.',
  keywords: ['history', 'historical events', 'education', 'timeline', 'today in history'],
  authors: [{ name: 'ChronoLens Team' }],
  robots: 'index, follow',
  openGraph: {
    title: 'ChronoLens - Historical Events Discovery',
    description: 'Discover significant historical events across different subjects',
    type: 'website',
    locale: 'en_US',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en" suppressHydrationWarning={true}>
      <body className="antialiased">
        <ClientComponent>{children}</ClientComponent>
      </body>
    </html>
  );
}
