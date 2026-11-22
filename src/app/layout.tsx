import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'NSCT 2027 — National Skill Competency Test Preparation System',
  description: 'Enterprise preparation platform for the Pakistan HEC / Virtual University National Skill Competency Test. 2,144 syllabus-verified MCQs, 1:1 Computer-Based Test simulation, 149-topic Knowledge Graph, and misconception diagnostics.',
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
      <body className="min-h-screen flex flex-col antialiased bg-[#09090b] text-zinc-100 selection:bg-emerald-500/20 selection:text-emerald-300 overflow-x-hidden w-full max-w-full">
        <Navbar />
        <main className="flex-1 w-full max-w-full overflow-x-hidden">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
