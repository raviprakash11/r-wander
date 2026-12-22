import { useState } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ProgressBar from '@/components/layout/ProgressBar';
import Cursor from '@/components/layout/Cursor';
import Hero from '@/features/hero/Hero';
import About from '@/features/about/About';
import Story from '@/features/story/Story';
import Journal from '@/features/journal/Journal';
import NextTrip from '@/features/next-trip/NextTrip';
import Community from '@/features/community/Community';
import useReveal from '@/hooks/useReveal';

export default function App() {
  const [cursorOn, setCursorOn] = useState(false);
  useReveal();
  return (
    <>
      <a href="#about" className="skip">Skip to content</a>
      <ProgressBar />
      <Cursor visible={cursorOn} />
      <Header />
      <main>
        <Hero /><About /><Story />
        <Journal onCursor={setCursorOn} />
        <NextTrip /><Community />
      </main>
      <Footer onCredits={() => setCreditsOpen(true)} />
    </>
  );
}
