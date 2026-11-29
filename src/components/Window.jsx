"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function Window({ id, title, label, color, onMinimize, onClose, hidden, className = "", children }) {
  const ref = useRef(null);
  // Server HTML is always fully visible, so slow, blocked or disabled JS never hides content.
  // After hydration, only windows still below the fold are hidden, then fade/rise in on scroll.
  // Windows already on screen are never hidden (no flash).
  const [shown, setShown] = useState(true);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (ref.current.getBoundingClientRect().top > innerHeight) setShown(false);
  }, []);

  const titleId = `${id}-title`;
  return (
    <motion.section
      ref={ref}
      id={`win-${id}`}
      aria-labelledby={titleId}
      tabIndex={-1}
      hidden={hidden}
      className={`win flex min-w-0 flex-col ${className}`}
      initial={false}
      animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={shown ? { duration: 0.3, ease: "easeOut" } : { duration: 0 }}
      onViewportEnter={() => setShown(true)}
      viewport={{ once: true, amount: 0.1 }}
    >
      <header className="titlebar" style={{ background: `linear-gradient(90deg, ${color[0]}, ${color[1]})` }}>
        <h2 id={titleId} className="min-w-0 truncate text-base font-medium">
          {title}
        </h2>
        <div className="flex shrink-0 gap-[2px] pointer-coarse:gap-[14px]">
          <button type="button" className="btn btn-icon" aria-label={`Minimize ${label}`} onClick={onMinimize}>
            _
          </button>
          <button type="button" className="btn btn-icon" aria-label={`Close ${label}`} onClick={onClose}>
            ×
          </button>
        </div>
      </header>
      <div className="pane min-w-0 flex-1">{children}</div>
    </motion.section>
  );
}
