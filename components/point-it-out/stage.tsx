"use client";

import * as m from "motion/react-m";
import Image from "next/image";
import { Crown } from "@/components/ui/crown";
import { photos } from "@/lib/photos";
import { points, type Side } from "@/lib/points";

const base = {
  inside: { photo: photos.bmwInterior, width: 660 },
  outside: { photo: photos.bmwExterior, width: 690 },
};

/** The photo with its tap points. The photo is never cropped here, so the percentages stay true. */
export function Stage({
  side,
  picked,
  sweep,
  onToggle,
}: {
  side: Side;
  picked: string[];
  sweep: { id: string; key: number } | null;
  onToggle: (id: string) => void;
}) {
  const { photo, width } = base[side];
  const lit = sweep && points.find((p) => p.id === sweep.id && p.side === side);

  return (
    <div className="relative" style={{ maxWidth: width }}>
      <div className="overflow-hidden rounded-card">
        <Image
          key={side}
          src={photo.src}
          alt={photo.alt}
          sizes={`(min-width: 1312px) ${width}px, (min-width: 1024px) 54vw, (min-width: 740px) ${width}px, calc(100vw - 40px)`}
          className="h-auto w-full"
        />
        {lit && (
          <span
            key={sweep.key}
            aria-hidden="true"
            className="pointer-events-none absolute size-[42%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full [mask-image:radial-gradient(closest-side,#000_35%,transparent)]"
            style={{ left: `${lit.x}%`, top: `${lit.y}%`, aspectRatio: 1, height: "auto" }}
          >
            <m.span
              className="absolute inset-y-0 left-0 w-full bg-[linear-gradient(105deg,transparent_30%,oklch(97%_0.03_85/0.55)_50%,transparent_70%)]"
              initial={{ x: "-90%" }}
              animate={{ x: "90%" }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
            />
          </span>
        )}
      </div>
      {points
        .filter((p) => p.side === side)
        .map((p) => {
          const on = picked.includes(p.id);
          const align = p.x > 68 ? "right-0" : p.x < 24 ? "left-0" : "left-1/2 -translate-x-1/2";
          const below = p.y < 78;
          return (
            <button
              key={p.id}
              type="button"
              aria-pressed={on}
              aria-label={p.label}
              onClick={() => onToggle(p.id)}
              className="group absolute grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full"
              style={{ left: `clamp(22px, ${p.x}%, calc(100% - 22px))`, top: `clamp(22px, ${p.y}%, calc(100% - 22px))` }}
            >
              {on ? (
                <m.span
                  className="grid size-10 place-items-center rounded-full bg-carpet text-crown shadow-[0_6px_16px_oklch(0%_0_0/0.45)] ring-1 ring-crown/60"
                  initial={{ y: -30, scale: 0.7, opacity: 0 }}
                  animate={{ y: 0, scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 620, damping: 24, opacity: { duration: 0.08 } }}
                >
                  <Crown className="mb-0.5 h-[18px] w-auto" />
                </m.span>
              ) : (
                <span className="grid size-8 place-items-center rounded-full bg-carpet/45 ring-1 ring-cream/70 transition-transform duration-150 group-hover:scale-110">
                  <span className="size-3 rounded-full bg-cream" />
                </span>
              )}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute z-10 rounded-md bg-carpet px-2 py-1 text-label font-medium whitespace-nowrap text-cream transition-opacity duration-150 ${align} ${below ? "top-[calc(100%+2px)]" : "bottom-[calc(100%+2px)]"} ${on ? "opacity-100" : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"}`}
              >
                {p.label}
              </span>
            </button>
          );
        })}
    </div>
  );
}
