// 32x32 flat icons, drawn inline (no icon library).
const ICONS = {
  about: (
    <>
      <rect x="3" y="4" width="26" height="18" fill="#C0C0C0" stroke="#000" />
      <rect x="6" y="7" width="20" height="12" fill="#0A246A" />
      <path d="M9 11h4M9 14h8" stroke="#7CFC9A" strokeWidth="2" />
      <rect x="10" y="22" width="12" height="3" fill="#808080" stroke="#000" />
      <rect x="6" y="25" width="20" height="3" fill="#C0C0C0" stroke="#000" />
    </>
  ),
  folder: (
    <>
      <path d="M2 8h10l2 3h16v16H2z" fill="#E8C55A" stroke="#000" />
      <path d="M2 13h28" stroke="#9C7A1F" />
    </>
  ),
  terminal: (
    <>
      <rect x="2" y="5" width="28" height="22" fill="#1C1F33" stroke="#000" />
      <rect x="2" y="5" width="28" height="4" fill="#3E9C7A" />
      <path d="M6 14l4 3-4 3M12 21h8" stroke="#7CFC9A" strokeWidth="2" fill="none" />
    </>
  ),
  gear: (
    <>
      <circle cx="16" cy="16" r="9" fill="#C58F22" stroke="#000" strokeWidth="5" strokeDasharray="4 3" />
      <circle cx="16" cy="16" r="7" fill="#C58F22" stroke="#000" />
      <circle cx="16" cy="16" r="3" fill="#fff" stroke="#000" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="8" width="26" height="17" fill="#fff" stroke="#000" />
      <path d="M3 8l13 10L29 8" fill="none" stroke="#8C5AA8" strokeWidth="2" />
    </>
  ),
  pdf: (
    <>
      <path d="M7 3h13l6 6v20H7z" fill="#fff" stroke="#000" />
      <path d="M20 3v6h6" fill="none" stroke="#000" />
      <rect x="9" y="17" width="15" height="7" fill="#B3261E" />
      <path d="M11 19.5h3M17 19.5h5M11 22h9" stroke="#fff" />
    </>
  ),
  file: (
    <>
      <path d="M8 3h11l5 5v21H8z" fill="#fff" stroke="#000" />
      <path d="M19 3v5h5" fill="none" stroke="#000" />
      <path d="M11 14h10M11 18h10M11 22h7" stroke="#808080" />
    </>
  ),
  trash: (
    <>
      <path d="M8 9h16l-2 19H10z" fill="#DFDFDF" stroke="#000" />
      <rect x="6" y="6" width="20" height="3" fill="#C0C0C0" stroke="#000" />
      <path d="M13 12v13M16 12v13M19 12v13" stroke="#808080" />
    </>
  ),
};

export function Icon({ name, size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" shapeRendering="crispEdges">
      {ICONS[name] ?? ICONS.pdf}
    </svg>
  );
}

const cls =
  "desk-label flex w-[84px] flex-col items-center gap-1 p-1 text-center font-mono text-[13px] leading-tight hover:bg-white/10 active:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-dotted focus-visible:outline-white";

export default function DesktopIcon({ icon, label, onClick, href, win }) {
  const inner = (
    <>
      <Icon name={icon} />
      <span>{label}</span>
    </>
  );
  return href ? (
    <a href={href} target="_blank" rel="noopener" className={cls}>
      {inner}
    </a>
  ) : (
    <button type="button" onClick={onClick} className={cls} data-win={win}>
      {inner}
    </button>
  );
}
