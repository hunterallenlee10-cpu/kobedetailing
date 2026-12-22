"use client";

import { CalendarCheck, MessageSquare, Phone } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { tel } from "@/lib/business";
import { useBooking } from "./booking";
import { TextLink } from "./text-link";

/** Text, Call, Book. Waits until the hero buttons have scrolled away so the first screen stays clean. */
export function MobileBar() {
  const { open, isOpen } = useBooking();
  const pathname = usePathname();
  const [past, setPast] = useState(false);

  useEffect(() => {
    const target = document.querySelector("[data-hero-cta]");
    if (!target) return;
    const io = new IntersectionObserver(([e]) => setPast(!e.isIntersecting && e.boundingClientRect.top < 200));
    io.observe(target);
    return () => io.disconnect();
  }, [pathname]);

  const shown = past && !isOpen;
  const item = "flex min-h-[56px] flex-1 items-center justify-center gap-2 rounded-[10px] text-[1rem] font-semibold";
  return (
    <div
      data-mobile-bar
      inert={!shown}
      className={`on-dark fixed inset-x-0 bottom-0 z-30 border-t border-seam-dark px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] transition-transform duration-200 lg:hidden ${shown ? "translate-y-0" : "translate-y-full"}`}
    >
      <div className="mx-auto flex max-w-xl gap-1.5">
        <TextLink className={item}>
          <span className="flex items-center gap-2">
            <MessageSquare size={19} strokeWidth={1.75} aria-hidden="true" /> Text
          </span>
        </TextLink>
        <a href={tel} className={item}>
          <Phone size={19} strokeWidth={1.75} aria-hidden="true" /> Call
        </a>
        <button type="button" className={`${item} btn-gold flex-[1.25]`} onClick={() => open()}>
          <CalendarCheck size={19} strokeWidth={1.75} aria-hidden="true" /> Book
        </button>
      </div>
    </div>
  );
}
