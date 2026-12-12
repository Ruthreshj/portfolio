import { RESUME } from '../data';
import { useFitText } from '../hooks';
import { Btn, Download } from './ui';

export default function Hero() {
  const name = useFitText();
  return (
    <section id="home" className="overflow-hidden bg-ink pt-[72px] text-white">
      <div className="wrap flex min-h-[calc(100svh-72px)] flex-col max-md:min-h-0">
        <div className="grid flex-1 grid-cols-[1fr_auto] items-center gap-[clamp(24px,5vw,80px)] py-9 max-md:grid-cols-1 max-md:pt-14 max-md:pb-16">
          <div>
            <h1 className="max-w-[9.5em] text-[clamp(44px,min(6vw,9.6vh),88px)] leading-[.96] font-extrabold font-stretch-72%">
              Junior software developer <em className="block text-acc not-italic">building ERP and CRM products</em>
            </h1>
            <p className="mt-6 mb-[30px] max-w-[430px] text-[17px] text-[#c3cac6]">I’m Ruthresh. I work at Aavoraa on software for client businesses, and I build with React, Next.js and Node.js.</p>
            <div className="flex flex-wrap gap-3.5">
              <Btn href="#work" onDark>View my work</Btn>
              <Btn href={RESUME} download onDark icon={<Download />}>Download resume</Btn>
            </div>
          </div>
          <div className="relative mr-[3%] aspect-square w-[min(40vw,500px,56vh)] max-md:mx-auto max-md:mt-4 max-md:w-[min(76vw,440px)]">
            <img src="/assets/ruthresh.jpg" width="960" height="960" alt="Ruthresh J, wearing a dark suit and white shirt" fetchPriority="high"
              className="size-full rounded-full border-[clamp(18px,2.4vw,34px)] border-acc object-cover motion-safe:animate-pop" />
          </div>
        </div>
        <div ref={name} aria-hidden="true" className="-mb-[.035em] pt-[.04em] text-[17vw] leading-[.76] font-extrabold whitespace-nowrap text-[#eef0ec] font-stretch-72%">
          <span className="inline-block motion-safe:animate-up">RUTHRESH J</span>
        </div>
      </div>
    </section>
  );
}
