import { useRef, useState } from 'react';
import { EMAIL } from '../data';
import { Btn } from './ui';

const FIELDS = [
  ['name', 'Name', 'Enter your name.', { autoComplete: 'name' }],
  ['email', 'Email', 'Enter an email address like name@example.com.', { type: 'email', autoComplete: 'email' }],
  ['message', 'Message', 'Write a short message.', { as: 'textarea', rows: 4 }],
];
const INPUT = 'w-full resize-y rounded-none border-0 border-b border-[#8b948f] bg-transparent py-3 text-white focus:border-b-2 focus:border-acc focus:shadow-none focus:outline-0';
const LABEL = 'text-[15px] leading-[1.5] font-normal tracking-normal text-faint font-stretch-100%';
const LINK = 'block w-fit py-[3px] text-[clamp(22px,2.2vw,30px)] font-bold [overflow-wrap:anywhere] font-stretch-80% hover:text-acc';

export default function Contact() {
  const form = useRef(null);
  const [errors, setErrors] = useState({});

  // Checks the fields, then opens the visitor's email app with a drafted message.
  const submit = e => {
    e.preventDefault();
    const el = form.current.elements, v = k => el[k].value.trim();
    const next = {};
    FIELDS.forEach(([k, , msg]) => { if (!v(k) || !el[k].validity.valid) next[k] = msg; });
    setErrors(next);
    const bad = FIELDS.find(([k]) => next[k]);
    if (bad) return el[bad[0]].focus();
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Hello from ' + v('name'))}&body=${encodeURIComponent(`${v('message')}\n\n${v('name')}\n${v('email')}`)}`;
  };

  return (
    <section id="contact" className="bg-ink pt-28 pb-[88px] text-white">
      <div className="wrap">
        <h2 data-rv className="text-[clamp(84px,17vw,250px)] leading-[.86] font-extrabold text-acc font-stretch-72%">Let’s talk</h2>
        <div className="mt-[72px] grid grid-cols-[1.3fr_1fr] gap-[88px] max-md:grid-cols-1 max-md:gap-[52px]">
          <form ref={form} noValidate onSubmit={submit}>
            {FIELDS.map(([k, label, , { as: Tag = 'input', ...props }]) => (
              <div key={k} className="mb-6">
                <label htmlFor={k} className="block font-semibold">{label}</label>
                <Tag id={k} name={k} className={INPUT} aria-describedby={`${k}-err`} aria-invalid={!!errors[k]} {...props} />
                <p id={`${k}-err`} className="text-[15px] text-[#ffb59c] empty:hidden">{errors[k]}</p>
              </div>
            ))}
            <Btn as="button" type="submit" onDark>Write the email</Btn>
            <p className="mt-3.5 text-[15px] text-faint">Opens your email app with the message filled in.</p>
          </form>
          <div>
            <h3 className={LABEL}>Email</h3>
            <a href={`mailto:${EMAIL}`} className={LINK}>{EMAIL}</a>
            <h3 className={`mt-7 ${LABEL}`}>Elsewhere</h3>
            <a href="https://github.com/Ruthreshj" target="_blank" rel="noopener" className={LINK}>GitHub</a>
            <a href="https://linkedin.com/in/ruthreshj" target="_blank" rel="noopener" className={LINK}>LinkedIn</a>
          </div>
        </div>
      </div>
    </section>
  );
}
