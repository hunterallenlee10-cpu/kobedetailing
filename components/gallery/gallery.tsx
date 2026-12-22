"use client";

import Image from "next/image";
import { useState } from "react";
import { gallery } from "@/lib/gallery";
import { Lightbox } from "./lightbox";

// TODO: add before and after slider when Kobe sends a matching pair

// Three uneven columns on desktop, a two-up cluster on phones. Numbers index into lib/gallery.
const columns = [
  { className: "lg:w-[41.5%]", items: [4, 0], width: 486 },
  { className: "lg:w-[25%] lg:pt-32", items: [1, 3], width: 294 },
  { className: "lg:w-[33.5%] lg:pt-8", items: [5, 2, 6], width: 390 },
];
const shape: Record<number, string> = {
  4: "col-span-2 aspect-[21/20]",
  0: "aspect-[4/5]",
  1: "aspect-[4/5] lg:aspect-[3/4]",
  3: "aspect-[4/5] lg:aspect-[3/4]",
  5: "aspect-[4/5] lg:aspect-square",
  2: "col-span-2 aspect-[3/2]",
  6: "col-span-2 aspect-[21/20] max-w-[680px]",
};
const order = columns.flatMap((c) => c.items);

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <>
      <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-6 lg:mt-14 lg:flex lg:items-start lg:gap-6">
        {columns.map((col) => (
          <div key={col.width} className={`contents lg:block lg:space-y-8 ${col.className}`}>
            {col.items.map((n) => {
              const item = gallery[n];
              const wide = shape[n].includes("col-span-2");
              return (
                <figure key={n} className={wide ? "col-span-2" : ""}>
                  <button
                    type="button"
                    onClick={() => setIndex(order.indexOf(n))}
                    aria-label={`Open photo: ${item.caption}`}
                    className="group block w-full overflow-hidden rounded-card"
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      sizes={`(min-width: 1312px) ${col.width}px, (min-width: 1024px) ${Math.round(col.width / 13)}vw, ${wide ? "calc(100vw - 40px)" : "46vw"}`}
                      className={`w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] ${shape[n].replace("col-span-2 ", "")}`}
                    />
                  </button>
                  <figcaption className="muted mt-2 text-label">{item.caption}</figcaption>
                </figure>
              );
            })}
          </div>
        ))}
      </div>
      {index !== null && (
        <Lightbox items={order.map((n) => gallery[n])} index={index} onIndex={setIndex} onClose={() => setIndex(null)} />
      )}
    </>
  );
}
