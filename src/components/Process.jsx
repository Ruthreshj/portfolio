import { useRef } from 'react';
import { STEPS } from '../data';
import { useScroll } from '../hooks';

export default function Process() {
  const list = useRef(null), fill = useRef(null);
  // The amber rail fills as the steps scroll past the middle of the screen.
  useScroll(() => {
    const r = list.current.getBoundingClientRect();
    fill.current.style.transform = `scaleY(${Math.min(1, Math.max(0, (innerHeight * .6 - r.top) / r.height))})`;
  });

  return (
    <section id="process" className="bg-ink py-[120px] text-white">
      <div className="wrap">
        <h2 data-rv className="text-center text-[clamp(76px,14vw,210px)] leading-[.84] font-extrabold">Working<br />process</h2>
        <ol ref={list} className="relative mt-[72px]">
          <li aria-hidden="true" className="absolute inset-y-0 left-1/2 -ml-px w-0.5 bg-rail max-md:left-2">
            <i className="block size-full origin-top scale-y-0 bg-acc" ref={fill} />
          </li>
          {STEPS.map(([title, text], i) => {
            const left = i % 2 === 0; // 1st and 3rd steps sit left of the rail, 2nd and 4th right
            return (
              <li key={title} data-rv className={`relative w-1/2 py-[52px] max-md:ml-0 max-md:w-full max-md:py-8 max-md:pr-0 max-md:pl-12 max-md:text-left ${left ? 'pr-[72px] text-right' : 'ml-[50%] pl-[72px]'}`}>
                <span aria-hidden="true" className={`absolute top-[68px] size-[18px] rounded-full border-4 border-acc bg-ink max-md:top-[44px] max-md:right-auto max-md:-left-px ${left ? '-right-[9px]' : '-left-[9px]'}`} />
                <h3 className="mb-3 text-[clamp(36px,4vw,56px)]">{title}</h3>
                <p className="inline-block max-w-[400px] text-faint">{text}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
