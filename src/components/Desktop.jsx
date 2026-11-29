"use client";

import { useCallback, useEffect, useReducer, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { windows, profile } from "@/data/PortfolioData";
import BootScreen from "./BootScreen";
import DesktopIcon from "./DesktopIcon";
import Window from "./Window";
import HelloWorld from "./HelloWorld";
import Explorer from "./Explorer";
import CareerLog from "./CareerLog";
import SkillsCfg from "./SkillsCfg";
import MailWindow from "./MailWindow";
import RecycleBin from "./RecycleBin";
import Taskbar from "./Taskbar";

// Window id -> body component (the old `tabs` map, moved out of the data file).
const BODIES = {
  about: HelloWorld,
  projects: Explorer,
  career: CareerLog,
  skills: SkillsCfg,
  contact: MailWindow,
  trash: RecycleBin,
};

// state: { status: { [id]: "open" | "min" | "closed" }, focus: id | null }
const initialState = {
  status: Object.fromEntries(windows.map((w) => [w.id, w.closed ? "closed" : "open"])),
  focus: null,
};

function reducer(state, { type, id }) {
  switch (type) {
    case "open": // open, restore, or bring into view
      return { status: { ...state.status, [id]: "open" }, focus: id };
    case "minimize":
      return { ...state, status: { ...state.status, [id]: "min" } };
    case "close":
      return { ...state, status: { ...state.status, [id]: "closed" } };
    case "focused":
      return { ...state, focus: null };
    default:
      return state;
  }
}

export default function Desktop({ stats }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [booting, setBooting] = useState(false);
  const reduce = useReducedMotion();

  // Boot screen: the pre-paint script in layout decides (sessionStorage, reduced motion, bots).
  useEffect(() => {
    if (document.documentElement.dataset.boot) setBooting(true);
  }, []);

  const finishBoot = useCallback(() => {
    try {
      sessionStorage.setItem("jpos-booted", "1");
    } catch {}
    delete document.documentElement.dataset.boot;
    setBooting(false);
  }, []);

  const restart = useCallback(() => {
    window.scrollTo(0, 0);
    document.documentElement.dataset.boot = "1";
    setBooting(true);
  }, []);

  // Scroll to + focus a window after it has been opened/restored.
  useEffect(() => {
    if (!state.focus) return;
    const el = document.getElementById(`win-${state.focus}`);
    el?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    el?.focus({ preventScroll: true });
    dispatch({ type: "focused" });
  }, [state.focus, reduce]);

  const open = useCallback((id) => dispatch({ type: "open", id }), []);

  // Keep keyboard focus somewhere sensible when a window disappears.
  const minimize = (id) => {
    dispatch({ type: "minimize", id });
    requestAnimationFrame(() => document.querySelector(`footer [data-win="${id}"]`)?.focus());
  };
  const close = (id) => {
    dispatch({ type: "close", id });
    const i = windows.findIndex((w) => w.id === id);
    const isOpen = (w) => w.id !== id && state.status[w.id] === "open";
    const next = windows.slice(i + 1).find(isOpen) ?? windows.slice(0, i).reverse().find(isOpen);
    requestAnimationFrame(() =>
      (next ? document.getElementById(`win-${next.id}`) : document.querySelector(`nav[aria-label="Desktop"] [data-win="${id}"]`))?.focus()
    );
  };
  const visibleCount = windows.filter((w) => state.status[w.id] === "open").length;

  return (
    <>
      {booting && <BootScreen onDone={finishBoot} />}

      <div inert={booting || undefined}>
      <div className="mx-auto flex max-w-[1320px] flex-col gap-6 px-4 py-6 min-[761px]:flex-row min-[761px]:gap-10 min-[761px]:px-8 min-[761px]:py-10">
        <nav
          aria-label="Desktop"
          className="flex shrink-0 flex-wrap gap-2 min-[761px]:sticky min-[761px]:top-10 min-[761px]:w-24 min-[761px]:flex-col min-[761px]:self-start"
        >
          {windows.map((w) => (
            <DesktopIcon key={w.id} win={w.id} icon={w.icon} label={w.label} onClick={() => open(w.id)} />
          ))}
          <DesktopIcon icon="pdf" label="Résumé.pdf" href={profile.resume} />
        </nav>

        <main className="grid min-w-0 flex-1 grid-cols-1 content-start gap-6 min-[761px]:gap-10 min-[1100px]:grid-cols-2">
          {windows.map((w) => {
            const status = state.status[w.id];
            if (status === "closed") return null;
            const Body = BODIES[w.id];
            return (
              <Window
                key={w.id}
                id={w.id}
                title={w.title}
                label={w.label}
                color={w.color}
                hidden={status === "min"}
                className={w.wide ? "min-[1100px]:col-span-2" : ""}
                onMinimize={() => minimize(w.id)}
                onClose={() => close(w.id)}
              >
                <Body onOpen={open} stats={stats} />
              </Window>
            );
          })}

          {visibleCount === 0 && (
            <p className="desk-label py-20 text-center font-mono min-[1100px]:col-span-2" role="status">
              Desktop is clean. Tap an icon to reopen a window.
            </p>
          )}
        </main>
      </div>

      <Taskbar status={state.status} onOpen={open} onRestart={restart} />
      </div>
    </>
  );
}
