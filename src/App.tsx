import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useLenis } from './hooks/useLenis';
import { Background } from './components/primitives/Background';
import { Cursor } from './components/primitives/Cursor';
import { Loader } from './components/primitives/Loader';
import { ScrollProgress } from './components/primitives/ScrollProgress';
import { Separator } from './components/primitives/Separator';
import { Navbar } from './components/Navbar';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Skills } from './components/sections/Skills';
import { Projects } from './components/sections/Projects';
import { Education } from './components/sections/Education';
import { Experience } from './components/sections/Experience';
import { Certificates } from './components/sections/Certificates';
import { Achievements } from './components/sections/Achievements';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/Footer';

function App() {
  const [loading, setLoading] = useState(true);
  useLenis();

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1600);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <AnimatePresence>{loading && <Loader />}</AnimatePresence>

      <Cursor />
      <ScrollProgress />
      <Background />
      <Navbar />

      <main className="relative">
        <Hero />
        <Separator />
        <About />
        <Separator flip />
        <Skills />
        <Separator />
        <Projects />
        <Separator flip />
        <Education />
        <Separator />
        <Experience />
        <Separator flip />
        <Certificates />
        <Separator />
        <Achievements />
        <Separator flip />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;
