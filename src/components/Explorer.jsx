"use client";

import { useRef, useState } from "react";
import { projectList, projectNavs } from "@/data/PortfolioData";
import Screenshot from "./Screenshot";
import ProjectDialog from "./ProjectDialog";

const PAGE = 8;
const ALL = Object.entries(projectList).map(([key, p]) => ({ key, file: `${key}.app`, ...p }));

export default function Explorer() {
  const [filter, setFilter] = useState("All");
  const [view, setView] = useState("icons");
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState(null);
  const openerRef = useRef(null);

  const list = filter === "All" ? ALL : ALL.filter((p) => p.type === filter);
  const visible = showAll ? list : list.slice(0, PAGE);

  const pick = (p, e) => {
    openerRef.current = e.currentTarget;
    setSelected(p);
  };
  const changeFilter = (key) => {
    setFilter(key);
    setShowAll(false);
  };

  return (
    <div className="flex flex-col">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#808080] bg-silver px-3 py-2 sm:px-6">
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-1">
          {Object.entries(projectNavs).map(([key, label]) => (
            <button key={key} type="button" className="btn" aria-pressed={filter === key} onClick={() => changeFilter(key)}>
              {label}
            </button>
          ))}
        </div>
        <div role="group" aria-label="View" className="flex items-center gap-1">
          <span className="mr-1 font-mono text-sm" aria-hidden="true">
            View:
          </span>
          <button type="button" className="btn" aria-pressed={view === "icons"} onClick={() => setView("icons")}>
            Large icons
          </button>
          <button type="button" className="btn" aria-pressed={view === "details"} onClick={() => setView("details")}>
            Details
          </button>
        </div>
      </div>

      <div className="p-4 sm:p-8">
        {/* Large icons: stretched button keeps the whole card clickable while the title stays a real heading. */}
        {view === "icons" ? (
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {visible.map((p) => (
              <li key={p.key} className="group relative flex h-full flex-col gap-2 p-2 hover:bg-[#E8EEF8] has-[button:active]:bg-[#DCE4F2]">
                <Screenshot src={p.image} file={p.file} sizes="(max-width: 640px) calc(100vw - 96px), (max-width: 1280px) 40vw, 280px" />
                <span className="tag self-start" data-type={p.type}>
                  {p.type}
                </span>
                <h3 className="font-pixel text-lg leading-tight">
                  <button
                    type="button"
                    onClick={(e) => pick(p, e)}
                    className="text-left group-hover:underline after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-[#0A246A] focus-visible:after:outline-solid"
                  >
                    {p.title}
                  </button>
                </h3>
                <p className="text-base leading-snug text-[#333] sm:text-[15px]">{p.summary}</p>
              </li>
            ))}
          </ul>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-[15px]">
              <thead className="bg-silver font-mono text-sm">
                <tr>
                  {["Name", "Type", "Summary"].map((h) => (
                    <th
                      key={h}
                      scope="col"
                      className="px-2 py-1 font-normal"
                      style={{ border: "2px solid", borderColor: "#fff #404040 #404040 #fff" }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visible.map((p) => (
                  <tr key={p.key} className="border-b border-[#DFDFDF] align-middle">
                    <td className="py-2 pr-4">
                      <button type="button" onClick={(e) => pick(p, e)} className="flex items-center gap-3 text-left hover:underline">
                        <Screenshot src={p.image} file={p.file} sizes="64px" className="w-16 shrink-0" />
                        <span className="font-medium">{p.title}</span>
                      </button>
                    </td>
                    <td className="py-2 pr-4">
                      <span className="tag" data-type={p.type}>
                        {p.type}
                      </span>
                    </td>
                    <td className="min-w-[16rem] py-2 text-[#333]">{p.summary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {list.length > PAGE && (
          <div className="mt-6 text-center">
            <button type="button" className="btn" aria-expanded={showAll} onClick={() => setShowAll((v) => !v)}>
              {showAll ? "Show fewer" : `Show all ${list.length} items`}
            </button>
          </div>
        )}
      </div>

      <p className="sunken bg-silver px-3 py-1 font-mono text-sm" role="status">
        Showing {visible.length} of {list.length} object(s) · click one for details
      </p>

      <ProjectDialog
        project={selected}
        onClose={() => {
          setSelected(null);
          openerRef.current?.focus();
        }}
      />
    </div>
  );
}
