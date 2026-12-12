import { PROJECTS } from '../data';
import { SectionHead } from './ui';

const FILTERS = [['all', 'All'], ['team', 'With the team'], ['own', 'Internship']];
const PLUS = 'relative size-4 before:absolute before:top-[7px] before:left-0 before:h-0.5 before:w-4 before:bg-ink after:absolute after:top-[7px] after:left-0 after:h-0.5 after:w-4 after:rotate-90 after:bg-ink after:transition-transform group-open:after:rotate-0';
const BULLET = 'relative mb-2 pl-[22px] before:absolute before:top-[9px] before:left-0 before:size-[9px] before:rounded-full before:border-[2.5px] before:border-acc';

export default function Projects({ filter, setFilter }) {
  return (
    <section id="projects" className="py-32 max-sm:py-[88px]">
      <div className="wrap">
        <SectionHead title="All projects">
          <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
            {FILTERS.map(([id, label]) => (
              <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}
                className="min-h-11 cursor-pointer border border-line px-4 text-[15px] font-semibold hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white">{label}</button>
            ))}
          </div>
        </SectionHead>
        {PROJECTS.map(p => (
          <details key={p.id} id={`p-${p.id}`} hidden={filter !== 'all' && p.kind !== filter} className="group border-t border-line last:border-b">
            <summary className="grid cursor-pointer list-none grid-cols-[1fr_1.25fr_170px_20px] items-center gap-7 py-[26px] transition-[padding,background-color] duration-350 ease-soft group-open:bg-soft group-open:px-5 hover:bg-soft hover:px-5 max-md:grid-cols-[1fr_20px] max-md:gap-x-5 max-md:gap-y-2 [&::-webkit-details-marker]:hidden">
              <h3 className="text-[27px]">{p.title}</h3>
              <p className="text-muted max-md:col-start-1">{p.summary}</p>
              <span className="text-[14px] text-muted max-md:col-start-1">{p.label}</span>
              <b aria-hidden="true" className={`${PLUS} max-md:col-start-2 max-md:row-start-1`} />
            </summary>
            <div className="grid grid-cols-[1fr_1.25fr_190px] gap-7 bg-soft px-5 pt-1 pb-7 max-md:grid-cols-1 max-md:gap-3.5">
              <ul className="col-start-2 max-md:col-start-1">{p.points.map(pt => <li key={pt} className={BULLET}>{pt}</li>)}</ul>
              <p className="text-[14px] text-muted">{p.tech}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
