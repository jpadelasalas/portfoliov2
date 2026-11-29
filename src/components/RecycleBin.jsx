"use client";

import { useState } from "react";
import { recycleBin } from "@/data/PortfolioData";
import { Icon } from "./DesktopIcon";

export default function RecycleBin() {
  const [denied, setDenied] = useState(false);
  return (
    <div className="space-y-4 p-6 sm:p-8">
      <ul className="space-y-1 font-mono text-sm">
        {recycleBin.files.map((f) => (
          <li key={f} className="flex items-center gap-2">
            <Icon name="file" size={16} />
            <span className="line-through decoration-[#808080]">{f}</span>
          </li>
        ))}
      </ul>
      <button type="button" className="btn" onClick={() => setDenied(true)}>
        {recycleBin.restoreLabel}
      </button>
      <p role="status" className="min-h-6 font-mono text-sm text-[#8B0000]">
        {denied && recycleBin.denied}
      </p>
    </div>
  );
}
