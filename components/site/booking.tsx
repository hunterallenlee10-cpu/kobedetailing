"use client";

import dynamic from "next/dynamic";
import { createContext, use, useCallback, useMemo, useState, type ReactNode } from "react";
import type { ServiceId } from "@/lib/business";
import { Crown } from "@/components/ui/crown";

export type Prefill = { service?: ServiceId; points?: string[]; chips?: string[] };

type Booking = { open: (prefill?: Prefill) => void; isOpen: boolean };
const BookingContext = createContext<Booking>({ open: () => {}, isOpen: false });
export const useBooking = () => use(BookingContext);

const loadBuilder = () => import("@/components/detail-builder/builder-dialog");
const BuilderDialog = dynamic(loadBuilder, { ssr: false });

/** Holds one Detail Builder for the whole site. Its code loads the first time someone reaches for it. */
export function BookingProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<{ key: number; prefill: Prefill } | null>(null);
  const open = useCallback((prefill: Prefill = {}) => {
    // The contact page already has the builder on it, so go there instead of opening a second one.
    const inline = document.querySelector("[data-inline-builder]");
    if (inline) {
      inline.scrollIntoView();
      inline.querySelector<HTMLElement>("[data-builder-title]")?.focus({ preventScroll: true });
      return;
    }
    setSession({ key: Date.now(), prefill });
  }, []);
  const value = useMemo(() => ({ open, isOpen: session !== null }), [open, session]);
  return (
    <BookingContext value={value}>
      {children}
      {session && <BuilderDialog key={session.key} prefill={session.prefill} onClose={() => setSession(null)} />}
    </BookingContext>
  );
}

export function BookButton({
  prefill,
  className = "",
  children = "Book my detail",
}: {
  prefill?: Prefill;
  className?: string;
  children?: ReactNode;
}) {
  const { open } = useBooking();
  return (
    <button
      type="button"
      className={`btn btn-primary ${className}`}
      onClick={() => open(prefill)}
      onPointerEnter={loadBuilder}
      onFocus={loadBuilder}
    >
      <Crown className="btn-crown h-4 w-auto" />
      {children}
    </button>
  );
}
