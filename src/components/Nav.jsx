import { useEffect, useRef, useState } from 'react';
import { NAV } from '../data';
import { Btn } from './ui';

const LINK = 'bg-[linear-gradient(var(--color-acc),var(--color-acc))] bg-size-[0_2px] bg-position-[0_85%] bg-no-repeat py-2.5 text-[15px] font-semibold transition-[background-size] duration-350 ease-soft hover:bg-size-[100%_2px] max-md:py-3.5 max-md:text-2xl max-md:font-bold';

export default function Nav() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  useEffect(() => {
    if (!open) return;
    const onKey = e => { if (e.key === 'Escape') { setOpen(false); toggle.current.focus(); } };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-ink text-white">
      <div className="wrap flex h-[72px] items-center justify-between">
        <a href="#home" className="text-[25px] font-extrabold font-stretch-75%" aria-label="Ruthresh J, home">RUTHR<b className="font-extrabold text-acc">E</b>SH</a>
        <nav id="menu" aria-label="Main" className={`flex gap-[30px] max-md:absolute max-md:inset-x-0 max-md:top-[72px] max-md:h-[calc(100dvh-72px)] max-md:flex-col max-md:gap-0 max-md:bg-ink max-md:px-8 max-md:pt-2 max-md:pb-7 max-sm:px-5 ${open ? '' : 'max-md:hidden'}`}>
          {NAV.map(([id, label]) => <a key={id} href={`#${id}`} className={LINK} onClick={() => setOpen(false)}>{label}</a>)}
        </nav>
        <Btn href="#contact" onDark className="max-md:hidden">Let's talk</Btn>
        <button ref={toggle} type="button" aria-label="Menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(o => !o)}
          className="hidden size-[46px] cursor-pointer flex-col items-center justify-center gap-1.5 max-md:flex">
          <i className={`h-0.5 w-[22px] bg-white transition-transform duration-300 ${open ? 'translate-y-1 rotate-45' : ''}`} />
          <i className={`h-0.5 w-[22px] bg-white transition-transform duration-300 ${open ? '-translate-y-1 -rotate-45' : ''}`} />
        </button>
      </div>
    </header>
  );
}
