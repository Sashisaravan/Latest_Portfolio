import { navLinks } from './data/portfolio';
import useTheme from './hooks/useTheme';
import useScrollSpy from './hooks/useScrollSpy';
import ScrollProgress from './components/ScrollProgress';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Highlights from './components/Highlights';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

const ids = navLinks.map((l) => l.id);

export default function App() {
  const [, toggleTheme] = useTheme();
  const active = useScrollSpy(ids);
  return (
    <>
      <ScrollProgress />
      <CustomCursor />
      <Navbar active={active} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <Experience />
        <Highlights />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
