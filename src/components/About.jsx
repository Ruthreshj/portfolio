import { useRef, useState } from 'react';
import { JOBS, STATEMENT, STATS, STUDY } from '../data';
import { prefersCalm, useScroll } from '../hooks';
import { List } from './ui';

const WORDS = STATEMENT.split(' ');

export default function About() {
  const ref = useRef(null);
  const [lit, setLit] = useState(0);
  // Words darken one by one as the statement scrolls up the screen.
  useScroll(() => {
    const r = ref.current.getBoundingClientRect();
    const p = prefersCalm() ? 1 : Math.min(1, Math.max(0, (innerHeight * .85 - r.top) / (r.height + innerHeight * .3)));
    setLit(Math.round(p * WORDS.length));
  });

  return (
    <section id="about">
      <div className="wrap">
        <p ref={ref} className="mb-[88px] max-w-[1080px] text-[clamp(30px,4.2vw,58px)] leading-[1.1] font-bold tracking-[-.015em] font-stretch-80% max-sm:mb-[60px]">
          {WORDS.map((w, i) => <span key={i} className={`transition-colors duration-250 ${i < lit ? 'text-ink' : 'text-[#b9c0bc]'}`}>{w} </span>)}
        </p>
        <div className="grid grid-cols-[1.6fr_1fr] gap-16 max-md:grid-cols-1 max-md:gap-[52px]">
          <div data-rv><h3 className="mb-[18px] text-[26px]">Where I’ve worked</h3><List items={JOBS} /></div>
          <div data-rv><h3 className="mb-[18px] text-[26px]">Where I studied</h3><List items={STUDY} /></div>
        </div>
        <dl data-rv className="mt-[88px] mb-32 grid grid-cols-4 border-y border-ink max-md:grid-cols-2 max-sm:mt-[60px] max-sm:mb-[88px]">
          {STATS.map(([label, value], i) => (
            <div key={label} className={`flex flex-col-reverse justify-end px-6 py-7 max-sm:px-3.5 max-sm:py-[22px] ${i ? 'border-l border-line' : 'pl-0 max-sm:pl-0'} ${i === 2 ? 'max-md:border-l-0 max-md:pl-0 max-sm:pl-0' : ''} ${i > 1 ? 'max-md:border-t max-md:border-line' : ''}`}>
              <dt className="mt-2 text-[15px] text-muted">{label}</dt>
              <dd className="text-[clamp(46px,5.4vw,76px)] leading-none font-extrabold font-stretch-75%">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
