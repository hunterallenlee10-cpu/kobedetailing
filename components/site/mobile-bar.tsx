"use client";

import { CalendarCheck, MessageSquare, Phone } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { tel } from "@/lib/business";
import { pickedCount, subscribe } from "@/lib/draft";
import { useBooking } from "./booking";
import { TextLink } from "./text-link";

/** Text, Call, Book. Waits until the hero buttons have scrolled away so the first screen stays clean. */
export function MobileBar() {
  const { open, isOpen } = useBooking();
  const picked = useSyncExternalStore(subscribe, pickedCount, () => 0);
  const pathname = usePathname();
  const [past, setPast] = useState(false);
  const [filling, setFilling] = useState(false);

  useEffect(() => {
    const target = document.querySelector("[data-hero-cta]");
    if (!target) return;
    const io = new IntersectionObserver(([e]) => setPast(!e.isIntersecting && e.boundingClientRect.top < 200));
    io.observe(target);
    // The builder on the contact page has its own buttons, so the bar steps aside while it is on screen.
    const form = document.querySelector("[data-inline-builder]");
    const near = new IntersectionObserver(([e]) => setFilling(e.isIntersecting), { rootMargin: "0px 0px -35% 0px" });
    if (form) near.observe(form);
    return () => {
      io.disconnect();
      near.disconnect();
      setFilling(false);
    };
  }, [pathname]);

  const shown = past && !isOpen && !filling;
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
        <button type="button" className={`${item} btn-gold ${picked > 0 ? "flex-[1.7]" : "flex-[1.25]"} whitespace-nowrap`} onClick={() => open()}>
          {picked > 0 ? (
            `Send my list (${picked})`
          ) : (
            <>
              <CalendarCheck size={19} strokeWidth={1.75} aria-hidden="true" /> Book
            </>
          )}
        </button>
      </div>
    </div>
  );
}
