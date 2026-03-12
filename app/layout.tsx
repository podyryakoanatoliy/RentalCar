import type { Metadata } from 'next';
import { Manrope } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header/Header';
import TanStackProvider from '@/components/TanstackProvider/TanstackProvider';
import { Toaster } from 'react-hot-toast';

const manrope = Manrope({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-manrope',
  weight: ['400', '500', '700'],
});

export const metadata: Metadata = {
  title: 'RentalCar',
  description:
    'Find your perfect car with us. Reliable and budget-friendly rentals for any journey.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable}`}>
        <TanStackProvider>
          <Header />
          <main className="main-content">{children}</main>
        </TanStackProvider>
        <Toaster />
      </body>
    </html>
  );
}
