"use client";

import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import type { Prefill } from "@/components/site/booking";
import { useScrollLock } from "@/components/ui/use-scroll-lock";
import { Builder } from "./builder";

/** A native modal dialog: the page behind is inert, Esc closes it, and focus goes back where it came from. */
export default function BuilderDialog({ prefill, onClose }: { prefill: Prefill; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const lock = useScrollLock();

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

  return (
    <dialog
      ref={ref}
      aria-label="Book my detail"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      className="builder-dialog"
    >
      <div className="on-leather stitched builder-panel">
        <button
          type="button"
          autoFocus
          onClick={onClose}
          aria-label="Close"
          className="absolute top-6 right-6 z-10 grid size-11 place-items-center rounded-lg hover:bg-leather sm:top-8 sm:right-8"
        >
          <X strokeWidth={1.75} aria-hidden="true" />
        </button>
        <Builder prefill={prefill} onDone={onClose} />
      </div>
    </dialog>
  );
}
