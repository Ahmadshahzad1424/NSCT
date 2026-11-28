import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'NSCT Prep — National Skill Competency Test',
  description: 'Clean, focused test preparation platform for Pakistan HEC and Virtual University NSCT. 2,144 syllabus-verified MCQs, authentic 100-question CBT exam simulation, and Common Trap diagnostics.',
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
    <html lang="en" className="overflow-x-clip" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col antialiased bg-[#fafbfc] text-slate-900 selection:bg-emerald-100 selection:text-emerald-900 overflow-x-clip w-full">
        <Navbar />
        <main className="flex-1 w-full">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
