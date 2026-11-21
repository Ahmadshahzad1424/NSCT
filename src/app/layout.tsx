import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'NSCT Prep Master — National Skill Competency Test 2027',
  description: 'The definitive preparation platform for Pakistan HEC/VU National Skill Competency Test (NSCT). 2,144+ verified MCQs, 100-Q CBT exam simulator, 149-topic Knowledge Graph, and Common Trap alerts.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col antialiased">
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
