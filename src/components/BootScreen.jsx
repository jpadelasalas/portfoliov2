"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { bootLines } from "@/data/PortfolioData";

const STEP = 450; // ms per line, ~3s total

export default function BootScreen({ onDone }) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(reduce ? bootLines.length : 0);
  const btnRef = useRef(null);

  useEffect(() => {
    btnRef.current?.focus();
    if (reduce) return; // no animation, no auto-dismiss
    const timers = bootLines.map((_, i) => setTimeout(() => setShown(i + 1), (i + 1) * STEP));
    timers.push(setTimeout(onDone, (bootLines.length + 1) * STEP));
    return () => timers.forEach(clearTimeout);
  }, [reduce, onDone]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="JP-OS is starting"
      onKeyDown={(e) => e.key === "Escape" && onDone()}
      className="boot-screen fixed inset-0 z-[100] flex flex-col justify-between bg-boot p-6 font-mono text-[15px] text-[#7CFC9A] sm:p-12"
    >
      <ol className="space-y-1" aria-live="polite">
        {bootLines.slice(0, shown).map((line) => (
          <li key={line}>{line}</li>
        ))}
        {shown < bootLines.length && (
          <li aria-hidden="true">
            <span className="cursor">_</span>
          </li>
        )}
      </ol>
      <button ref={btnRef} type="button" onClick={onDone} className="btn self-center">
        Press to start
      </button>
    </div>
  );
}
