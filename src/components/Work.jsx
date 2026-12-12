import { FEATURED, PROJECTS } from '../data';
import { Arrow, Btn, SectionHead } from './ui';

// The two columns are staggered: the second card drops, the third rises to meet it.
const OFFSET = ['', 'mt-28', '-mt-28', ''];

export default function Work({ onOpen }) {
  return (
    <section id="work" className="py-32 max-sm:py-[88px]">
      <div className="wrap">
        <SectionHead title="Selected work">
          <p data-rv className="max-w-[380px] text-muted">Client platforms built with the team at Aavoraa, alongside a store from my internship.</p>
        </SectionHead>
        <div className="grid grid-cols-2 gap-x-12 gap-y-16 max-sm:grid-cols-1 max-sm:gap-[52px]">
          {FEATURED.map((id, i) => {
            const p = PROJECTS.find(x => x.id === id);
            return (
              <a key={id} data-rv href={`#p-${id}`} onClick={e => { e.preventDefault(); onOpen(id); }} className={`group block ${OFFSET[i]} max-sm:mt-0`}>
                <div className="overflow-hidden">
                  <img src={`/assets/${id}.svg`} width="1200" height="1000" alt={`Illustration of the ${p.title} interface`} loading="lazy"
                    className="w-full transition-transform duration-1000 ease-soft group-hover:scale-[1.045]" />
                </div>
                <div className="mt-5 flex justify-between gap-5">
                  <div>
                    <p className="text-[14px] text-muted">{p.label}</p>
                    <h3 className="mt-0.5 mb-2 text-[30px]">{p.title}</h3>
                    <p className="max-w-[430px] text-muted">{p.summary}</p>
                  </div>
                  <span className="grid size-[46px] flex-none place-items-center border border-line transition-colors group-hover:border-acc group-hover:bg-acc"><Arrow /></span>
                </div>
              </a>
            );
          })}
        </div>
        <div className="mt-20 flex justify-center"><Btn href="#projects">See all {PROJECTS.length} projects</Btn></div>
      </div>
    </section>
  );
}
