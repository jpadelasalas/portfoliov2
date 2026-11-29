"use client";

import { useEffect, useRef } from "react";
import Screenshot from "./Screenshot";

// Native <dialog>.showModal(): focus trap, Escape, inert background and top layer for free.
export default function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const d = ref.current;
    if (project && !d.open) d.showModal();
    if (!project && d.open) d.close();
  }, [project]);

  const live = project?.url && project.url !== "#";

  return (
    <dialog
      ref={ref}
      aria-label={project ? `Properties — ${project.file}` : "Properties"}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && ref.current.close()}
      className="win m-auto max-h-[calc(100dvh-16px)] w-[min(760px,calc(100vw-16px))] max-w-none overflow-visible p-[3px]"
    >
      {project && (
        <div className="flex max-h-[calc(100dvh-30px)] flex-col">
          <header className="titlebar" style={{ background: "linear-gradient(90deg, #0A246A, #3A6EA5)" }}>
            <h2 className="truncate text-base font-medium">Properties — {project.file}</h2>
            <button type="button" className="btn btn-icon shrink-0" aria-label="Close properties" onClick={() => ref.current.close()}>
              ×
            </button>
          </header>
          <div className="pane overflow-y-auto p-6 sm:p-8">
            <Screenshot key={project.key} src={project.image} file={project.file} sizes="(max-width: 760px) 100vw, 700px" />
            <h3 className="mt-6 font-pixel text-2xl">{project.title}</h3>
            <p className="font-mono text-sm text-[#404040]">
              {project.type} · {project.role}
            </p>
            <p className="mt-4 max-w-[65ch]">{project.label}</p>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Stack">
              {project.stack.map((s) => (
                <li key={s} className="chip">
                  {s}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              {live ? (
                <a className="btn" href={project.url} target="_blank" rel="noopener noreferrer">
                  {project.url.includes("github.com") ? "View source on GitHub ↗" : "Open live demo ↗"}
                </a>
              ) : (
                <p className="sunken bg-[#F4F4F4] px-3 py-2 font-mono text-sm">
                  On-premise system for a private client — no public demo.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
