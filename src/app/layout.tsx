import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Analytics } from '@vercel/analytics/react';

export const metadata: Metadata = {
  title: "FINLIFT - L'excellence verticale à votre service",
  description: 'Votre partenaire de confiance pour des ascenseurs sûrs, efficaces et innovants en Algérie.',
  keywords: "ascenseur, monte-charge, élévateur, maintenance ascenseur, réparation ascenseur, modernisation ascenseur, installation ascenseur, sécurité ascenseur, ascenseur PMR, ascenseur panoramique, dépannage ascenseur, entreprise ascenseur, installation vertical, mobilité verticale, ascenseur Algérie, ascensoriste Alger, maintenance ascenseur Alger, installation ascenseur Algérie, dépannage ascenseur Alger, entreprise ascenseur Algérie"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark !scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@200..800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
          {children}
        <Toaster />
        <Analytics />
      </body>
    </html>
  );
}
