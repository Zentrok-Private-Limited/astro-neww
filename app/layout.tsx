import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import { company } from '@/lib/company';
import ClientLayout from './ClientLayout';
import './globals.css';
import FloatingCTA from "@/components/floatingCTA";

const cormorant = Cormorant_Garamond({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: `${company.name} | Pooja, Astrology & Sacred Guidance`,
    template: `%s | ${company.name}`,
  },
  description: `${company.name} makes it simple to arrange meaningful Hindu ceremonies, live online poojas, Vedic astrology consultations and temple offerings with trusted priests.`, 
  generator: 'v0.app',
};

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#5f2b24',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`light ${cormorant.variable} ${jakarta.variable}`}>
      <body className="bg-background font-sans antialiased">
        <ClientLayout>{children}</ClientLayout>
        <FloatingCTA />
      </body>
    </html>
  );
}