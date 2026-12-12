import { useEffect, useLayoutEffect, useRef } from 'react';

export const prefersCalm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Adds `in` to every [data-rv] element once it scrolls into view.
export function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.08 });
    document.querySelectorAll('[data-rv]').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

// Runs fn at most once per animation frame while the page scrolls or resizes.
export function useScroll(fn) {
  const cb = useRef(fn);
  cb.current = fn;
  useEffect(() => {
    let t = 0;
    const run = () => { t = 0; cb.current(); };
    const on = () => { if (!t) t = requestAnimationFrame(run); };
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    run();
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(t); };
  }, []);
}

// Sizes the box's font so its one line of text fills the box width exactly.
export function useFitText() {
  const box = useRef(null);
  useLayoutEffect(() => {
    const el = box.current, line = el.firstElementChild;
    const fit = () => { el.style.fontSize = '100px'; el.style.fontSize = (100 * el.clientWidth) / line.offsetWidth + 'px'; };
    fit();
    document.fonts?.ready.then(fit);
    addEventListener('resize', fit);
    return () => removeEventListener('resize', fit);
  }, []);
  return box;
}
