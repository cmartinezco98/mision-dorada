import type { Metadata, Viewport } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Lista Dorada',
  description: 'El secreto se revela muy pronto. Los que entren primero, ganan.',
  openGraph: {
    locale: 'es_CO',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#fff8f6',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${playfair.variable} ${jakarta.variable}`}>
      <body>
        {children}
        <noscript>
          {/* Sin JS no hay intro: mostramos el contenido de inmediato. */}
          <style>{'.intro-content{opacity:1!important;transform:none!important}.intro-veil{opacity:1!important;animation:none!important}'}</style>
        </noscript>
      </body>
    </html>
  );
}
