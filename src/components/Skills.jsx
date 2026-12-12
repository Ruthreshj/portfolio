import { SKILLS } from '../data';

// Each card sticks a little lower than the last, so they pile up as you scroll.
const CARD = ['top-[110px] bg-ink text-white', 'top-[134px] bg-acc', 'top-[158px] mb-0! bg-dark2 text-white'];

export default function Skills() {
  return (
    <section id="skills" className="pb-32 max-sm:pb-[88px]">
      <div className="wrap">
        <h2 data-rv className="mb-16 text-center">What I work with</h2>
        <div className="mx-auto max-w-[820px]">
          {SKILLS.map(([title, items], i) => (
            <div key={title} className={`sticky mb-12 flex min-h-[380px] flex-col justify-between gap-12 p-14 max-sm:min-h-[340px] max-sm:px-[26px] max-sm:py-9 ${CARD[i]}`}>
              <h3 className="text-[clamp(44px,6vw,80px)] font-extrabold">{title}</h3>
              <ul className="flex flex-wrap gap-2">
                {items.map(s => <li key={s} className="border border-[color-mix(in_srgb,currentColor_40%,transparent)] px-3.5 py-2 font-semibold">{s}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
