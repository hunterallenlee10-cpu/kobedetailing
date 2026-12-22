"use client";

import { LazyMotion } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useState } from "react";
import path from "@/scripts/assets/signature-path.json";

const [W, H] = path.viewBox;
const SRC = "/images/ui/signature.webp";
const stroke = {
  fill: "none",
  stroke: "#fff",
  strokeWidth: path.brush + 46,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/**
 * "Kobe's", brushed into the hero carpet the way he really does it.
 * One hand-drawn path works as a mask over a darker, turned copy of the pile and is drawn once.
 * With reduced motion or no script the finished signature is simply there (see hero.css).
 */
export function CarpetSignature({ className = "" }: { className?: string }) {
  const [state, setState] = useState<"waiting" | "drawing" | "done">("waiting");

  useEffect(() => {
    let live = true;
    const img = new window.Image();
    img.src = SRC;
    img
      .decode()
      .catch(() => {})
      .then(() => live && setState("drawing"));
    return () => {
      live = false;
    };
  }, []);

  const drawn = state === "waiting" ? { pathLength: 0, opacity: 0 } : { pathLength: 1, opacity: 1 };
  return (
    <LazyMotion features={() => import("./motion-features").then((f) => f.default)} strict>
      <svg viewBox={`0 0 ${W} ${H}`} className={`signature ${className}`} aria-hidden="true" focusable="false">
        <mask id="brush" maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
          <m.path
            d={path.word}
            {...stroke}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={drawn}
            transition={{ pathLength: { duration: 1.2, ease: [0.5, 0.1, 0.4, 1] }, opacity: { duration: 0.01 } }}
          />
          <m.path
            d={path.mark}
            {...stroke}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={drawn}
            transition={{ pathLength: { delay: 1.22, duration: 0.18, ease: "easeOut" }, opacity: { delay: 1.22, duration: 0.01 } }}
            onAnimationComplete={() => state === "drawing" && setState("done")}
          />
        </mask>
        <image href={SRC} width={W} height={H} mask={state === "done" ? undefined : "url(#brush)"} />
      </svg>
      <noscript>
        <style>{".signature image{mask:none}"}</style>
      </noscript>
    </LazyMotion>
  );
}
