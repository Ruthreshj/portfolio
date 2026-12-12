import { BEYOND } from '../data';
import { List, SectionHead } from './ui';

export default function Beyond() {
  return (
    <section id="beyond" className="pb-32 max-sm:pb-[88px]">
      <div className="wrap">
        <SectionHead title="Beyond the job" />
        <div className="grid grid-cols-3 gap-12 max-md:grid-cols-1 max-md:gap-[52px]">
          {BEYOND.map(([title, items]) => (
            <div key={title} data-rv><h3 className="mb-[18px] text-[26px]">{title}</h3><List items={items} /></div>
          ))}
        </div>
      </div>
    </section>
  );
}
