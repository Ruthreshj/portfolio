export const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const Download = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M12 4v12M6 11l6 6 6-6M5 20h14" /></svg>
);

// Outlined label next to an amber icon square. `onDark` flips the hover fill for dark backgrounds.
export function Btn({ as: Tag = 'a', children, icon = <Arrow />, onDark = false, className = '', ...rest }) {
  return (
    <Tag className={`group inline-flex min-h-[46px] cursor-pointer text-[15px] font-[650] ${className}`} {...rest}>
      <span className={`grid place-items-center border border-r-0 border-current px-5 transition-colors duration-250 ${onDark ? 'group-hover:bg-white group-hover:text-ink' : 'group-hover:bg-ink group-hover:text-white'}`}>{children}</span>
      <i className="grid w-[46px] place-items-center bg-acc text-ink [&>svg]:transition-transform [&>svg]:duration-350 [&>svg]:ease-soft group-hover:[&>svg]:translate-x-[3px]">{icon}</i>
    </Tag>
  );
}

// Bold title over a muted line, with a rule above each item.
export function List({ items }) {
  return (
    <ul>
      {items.map(([title, text]) => (
        <li key={title} className="border-t border-line py-4">
          <b className="block font-[650]">{title}</b>
          <span className="block max-w-[60ch] text-muted">{text}</span>
        </li>
      ))}
    </ul>
  );
}

export const SectionHead = ({ title, children }) => (
  <div className="mb-16 flex items-end justify-between gap-8 max-md:mb-11 max-md:flex-col max-md:items-start">
    <h2 data-rv>{title}</h2>
    {children}
  </div>
);
