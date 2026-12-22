"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { useScrollLock } from "@/components/ui/use-scroll-lock";
import type { GalleryItem } from "@/lib/gallery";

/** Arrow keys, swipe and buttons all move through the photos. Esc closes and focus returns to the photo. */
export function Lightbox({
  items,
  index,
  onIndex,
  onClose,
}: {
  items: GalleryItem[];
  index: number;
  onIndex: (n: number) => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const start = useRef<number | null>(null);
  const lock = useScrollLock();
  const item = items[index];
  const go = (step: number) => onIndex((index + step + items.length) % items.length);

  useEffect(() => {
    const dialog = ref.current;
    const back = document.activeElement as HTMLElement | null;
    dialog?.showModal();
    lock(true);
    return () => {
      lock(false);
      dialog?.close();
      back?.focus({ preventScroll: true });
    };
  }, [lock]);

  const control = "grid size-12 shrink-0 place-items-center rounded-full bg-carpet-raised text-cream hover:bg-seam-dark";
  return (
    <dialog
      ref={ref}
      aria-label={`Photo ${index + 1} of ${items.length}: ${item.caption}`}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="on-dark m-0 h-dvh max-h-none w-full max-w-none p-3 sm:p-6"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-4 pb-3">
          <p aria-live="polite">
            {item.caption} <span className="muted ml-2 text-label">{`${index + 1} of ${items.length}`}</span>
          </p>
          <button type="button" className={control} onClick={onClose} aria-label="Close photos" autoFocus>
            <X strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
        <div
          className="grid min-h-0 grow touch-pan-y place-items-center select-none"
          onPointerDown={(e) => (start.current = e.clientX)}
          onPointerUp={(e) => {
            if (start.current === null) return;
            const dx = e.clientX - start.current;
            start.current = null;
            if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1);
          }}
        >
          <Image
            key={index}
            src={item.src}
            alt={item.alt}
            sizes={`(min-width: ${item.src.width}px) ${item.src.width}px, 100vw`}
            loading="eager"
            placeholder="blur"
            draggable={false}
            className="max-h-full min-h-0 w-auto rounded-card object-contain"
            style={{ maxWidth: `min(100%, ${item.src.width}px)`, maxHeight: "calc(100dvh - 160px)" }}
          />
        </div>
        <div className="flex justify-center gap-4 pt-3">
          <button type="button" className={control} onClick={() => go(-1)} aria-label="Previous photo">
            <ChevronLeft strokeWidth={1.75} aria-hidden="true" />
          </button>
          <button type="button" className={control} onClick={() => go(1)} aria-label="Next photo">
            <ChevronRight strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </div>
    </dialog>
  );
}
