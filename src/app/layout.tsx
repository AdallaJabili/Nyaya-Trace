import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'NyayaTrace | Digital Citizen Legal Assistance',
  description:
    'Something happened? Let us help you organize your evidence, understand relevant official rules, and prepare your next step.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body
        className={`${inter.className} min-h-full flex flex-col bg-[#fbf8f1] text-[#23160e] antialiased selection:bg-[#2d1810] selection:text-[#fbf8f1]`}
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
