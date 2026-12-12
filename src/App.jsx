import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { RESUME } from './data';
import { useReveal } from './hooks';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Work from './components/Work';
import About from './components/About';
import Process from './components/Process';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Beyond from './components/Beyond';
import Contact from './components/Contact';

export default function App() {
  const [filter, setFilter] = useState('all');
  useReveal();

  // Shows a project's row in the full list, expanded, and moves focus to it.
  const openProject = (id, push = true) => {
    const row = document.getElementById(`p-${id}`);
    if (!row) return;
    if (push) history.pushState(null, '', `#p-${id}`);
    if (row.hidden) flushSync(() => setFilter('all')); // un-hide the row before scrolling to it
    row.open = true;
    row.scrollIntoView({ block: 'center' });
    row.querySelector('summary').focus({ preventScroll: true });
  };
  // Opens the row named in the URL, on load and when the hash changes.
  useEffect(() => {
    const fromHash = () => { if (location.hash.startsWith('#p-')) openProject(location.hash.slice(3), false); };
    fromHash();
    addEventListener('hashchange', fromHash);
    return () => removeEventListener('hashchange', fromHash);
  }, []);

  return (
    <>
      <a href="#main" className="fixed -top-20 left-4 z-[99] bg-acc px-[18px] py-3 font-bold focus:top-3.5">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <Work onOpen={openProject} />
        <About />
        <Process />
        <Projects filter={filter} setFilter={setFilter} />
        <Skills />
        <Beyond />
        <Contact />
      </main>
      <footer className="bg-ink text-[15px] text-faint">
        <div className="wrap flex gap-8 border-t border-rail py-[22px] max-sm:flex-wrap max-sm:gap-x-6 max-sm:gap-y-1.5">
          <span className="mr-auto max-sm:w-full">© 2026 Ruthresh J</span>
          <a href={RESUME} download className="py-2 hover:text-acc">Resume (PDF)</a>
          <a href="#home" className="py-2 hover:text-acc">Back to top</a>
        </div>
      </footer>
    </>
  );
}
