"use client";

import Image from "next/image";
import { useState } from "react";

// Screenshot with a gray placeholder when the image is missing or fails to load.
export default function Screenshot({ src, file, sizes, className = "" }) {
  const [broken, setBroken] = useState(!src);
  return (
    <div className={`sunken relative aspect-[16/9] overflow-hidden bg-[#D4D4D4] ${className}`}>
      {broken ? (
        <span className="absolute inset-0 flex items-center justify-center p-1 text-center font-mono text-xs break-all text-[#404040]">
          {file}
        </span>
      ) : (
        <Image src={src} alt="" fill sizes={sizes} className="object-cover object-top" onError={() => setBroken(true)} />
      )}
    </div>
  );
}
