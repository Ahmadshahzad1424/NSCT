import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'NSCT 2027 Command Center — National Skill Competency Test Preparation',
  description: 'The definitive high-yield preparation terminal for the Pakistan HEC/Virtual University NSCT 2027. 2,144+ verified MCQs, 1:1 CBT simulation, 149-topic Knowledge Graph, and Common Trap diagnostics.',
  icons: {
    icon: '/icon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark overflow-x-hidden" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col antialiased bg-[#090d16] text-slate-100 selection:bg-emerald-500/30 selection:text-emerald-300 overflow-x-hidden w-full max-w-full">
        <Navbar />
        <main className="flex-1 w-full max-w-full overflow-x-hidden">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
