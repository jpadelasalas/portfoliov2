"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { windows } from "@/data/PortfolioData";
import { Icon } from "./DesktopIcon";
import StartMenu from "./StartMenu";

function Clock() {
  const [now, setNow] = useState(null); // null on server: avoids hydration mismatch
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);
  return (
    <time
      dateTime={now?.toISOString()}
      className="sunken hidden h-8 w-[88px] shrink-0 items-center justify-center font-mono text-sm sm:flex"
    >
      {now?.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}
    </time>
  );
}

export default function Taskbar({ status, onOpen, onRestart }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const startRef = useRef(null);
  const openWindows = windows.filter((w) => status[w.id] !== "closed");
  const closeMenu = useCallback((refocus) => {
    setMenuOpen(false);
    if (refocus) startRef.current?.focus();
  }, []);

  return (
    <footer
      className="fixed inset-x-0 bottom-0 z-50 flex items-center gap-2 bg-silver px-1 py-1"
      style={{
        height: "calc(48px + env(safe-area-inset-bottom))",
        paddingBottom: "calc(4px + env(safe-area-inset-bottom))",
        paddingLeft: "calc(4px + env(safe-area-inset-left))",
        paddingRight: "calc(4px + env(safe-area-inset-right))",
        borderTop: "2px solid #fff",
        boxShadow: "inset 0 1px #DFDFDF",
      }}
    >
      <button
        ref={startRef}
        type="button"
        className="btn h-9 shrink-0 font-pixel text-base"
        aria-expanded={menuOpen}
        aria-controls={menuOpen ? "start-menu" : undefined}
        onClick={() => setMenuOpen((v) => !v)}
      >
        <span className="grid grid-cols-2 gap-[1px]" aria-hidden="true">
          <span className="size-[7px] bg-[#D9363E]" />
          <span className="size-[7px] bg-[#2E9E4F]" />
          <span className="size-[7px] bg-[#2A5DB0]" />
          <span className="size-[7px] bg-[#F2B705]" />
        </span>
        Start
      </button>

      {menuOpen && (
        <StartMenu
          onClose={closeMenu}
          onOpen={onOpen}
          onRestart={onRestart}
          startRef={startRef}
        />
      )}

      <nav aria-label="Open windows" className="-my-1 flex min-w-0 flex-1 items-center gap-1 self-stretch overflow-x-auto">
        {openWindows.map((w) => (
          <button
            key={w.id}
            data-win={w.id}
            type="button"
            className="btn h-9 max-w-48 shrink-0 justify-start font-mono text-sm"
            aria-pressed={status[w.id] === "open"}
            onClick={() => onOpen(w.id)}
          >
            <Icon name={w.icon} size={16} />
            <span className="truncate">{w.title}</span>
          </button>
        ))}
      </nav>

      <Clock />
    </footer>
  );
}
