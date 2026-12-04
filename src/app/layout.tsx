import type { Metadata } from 'next';
import { ReactNode } from 'react';
import Footer from '@/components/Footer';
import NavBar from '@/components/NavBar';
import { AppProvider } from '@/lib/AppContext';
import './globals.css';

export const metadata: Metadata = { title: 'Ugo.com | Places to eat and visit, by travel time', description: 'Find restaurants, cafés, parks and sights within a short walk, cycle or drive of where you are.' };
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700&family=DM+Sans:wght@400;500;700&display=swap" />
      </head>
      <body>
        <AppProvider><NavBar /><main>{children}</main><Footer /></AppProvider>
      </body>
    </html>
  );
}

