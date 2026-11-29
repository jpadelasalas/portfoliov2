"use client";

import { useEffect, useRef } from "react";
import { windows, profile, socialLinks, site } from "@/data/PortfolioData";
import { Icon } from "./DesktopIcon";

const item = "flex w-full items-center gap-3 px-3 py-2 text-left pointer-coarse:py-2.5 text-[15px] text-black no-underline hover:bg-[#0A246A] hover:text-white focus-visible:bg-[#0A246A] focus-visible:text-white focus-visible:outline-none";

export default function StartMenu({ onClose, onOpen, onRestart, startRef }) {
  const ref = useRef(null);

  useEffect(() => {
    ref.current?.querySelector("button, a")?.focus();
    const onKey = (e) => e.key === "Escape" && onClose(true);
    const onDown = (e) => {
      if (!ref.current?.contains(e.target) && !startRef.current?.contains(e.target)) onClose(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [onClose, startRef]);

  const run = (fn) => () => {
    onClose(false);
    fn();
  };

  const links = [
    { label: "Résumé.pdf", href: profile.resume, icon: "pdf" },
    ...socialLinks.map((s) => ({ label: s.name, href: s.url, icon: "about" })),
  ];

  return (
    <div
      id="start-menu"
      ref={ref}
      onBlur={(e) => !ref.current?.contains(e.relatedTarget) && e.relatedTarget !== startRef.current && onClose(false)}
      className="win absolute bottom-[calc(100%+2px)] left-1 flex max-h-[calc(100dvh-60px-env(safe-area-inset-bottom))] w-64 max-w-[calc(100vw-8px)] p-[2px]"
    >
      <div
        className="flex w-8 shrink-0 items-end justify-center pb-3"
        style={{ background: "linear-gradient(0deg, #0A246A, #3A6EA5)" }}
        aria-hidden="true"
      >
        <span className="font-pixel text-lg whitespace-nowrap text-white [writing-mode:vertical-rl] rotate-180">{site.version}</span>
      </div>
      <nav aria-label="Start menu" className="flex-1 overflow-y-auto py-1">
        <ul>
          {windows.map((w) => (
            <li key={w.id}>
              <button type="button" className={item} onClick={run(() => onOpen(w.id))}>
                <Icon name={w.icon} size={20} />
                {w.label}
              </button>
            </li>
          ))}
          <li role="separator" className="mx-2 my-1 border-t border-b border-t-[#808080] border-b-white" />
          {links.map((l) => (
            <li key={l.label}>
              <a className={item} href={l.href} target="_blank" rel="noopener noreferrer" onClick={() => onClose(false)}>
                <Icon name={l.icon} size={20} />
                {l.label}
              </a>
            </li>
          ))}
          <li role="separator" className="mx-2 my-1 border-t border-b border-t-[#808080] border-b-white" />
          <li>
            <button type="button" className={item} onClick={run(onRestart)}>
              <Icon name="terminal" size={20} />
              Restart…
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
}
