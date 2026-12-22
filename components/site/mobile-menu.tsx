"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useRef } from "react";
import { business, tel } from "@/lib/business";
import { useScrollLock } from "@/components/ui/use-scroll-lock";
import { Crown } from "@/components/ui/crown";
import { BookButton } from "./booking";
import { TextLink } from "./text-link";

export function MobileMenu({ links }: { links: { href: string; label: string }[] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const lock = useScrollLock();
  const close = () => ref.current?.close();

  return (
    <div className="lg:hidden">
      <button
        type="button"
        className="-mr-2 grid size-12 place-items-center rounded-lg"
        aria-label="Open menu"
        aria-haspopup="dialog"
        onClick={() => {
          ref.current?.showModal();
          lock(true);
        }}
      >
        <Menu strokeWidth={1.75} aria-hidden="true" />
      </button>
      <dialog
        ref={ref}
        aria-label="Menu"
        onClose={() => lock(false)}
        className="on-dark m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto"
      >
        <div className="wrap flex h-[var(--nav-h)] items-center justify-between">
          <Crown className="h-[26px] w-auto text-crown" />
          <button type="button" className="-mr-2 grid size-12 place-items-center rounded-lg" aria-label="Close menu" onClick={close}>
            <X strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
        <div className="wrap flex min-h-[calc(100dvh-var(--nav-h))] flex-col pt-6 pb-10">
          <nav aria-label="Menu">
            <ul>
              {links.map((l) => (
                <li key={l.href} className="border-b border-seam-dark">
                  <Link href={l.href} onClick={close} className="display flex min-h-16 items-center text-[1.75rem] leading-none">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li className="border-b border-seam-dark">
                <Link href="/contact" onClick={close} className="display flex min-h-16 items-center text-[1.75rem] leading-none">
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
          <div className="mt-auto grid gap-3 pt-10" onClick={close}>
            <BookButton />
            <TextLink className="btn btn-outline" />
            <a href={tel} className="btn">
              Call {business.phone.display}
            </a>
          </div>
        </div>
      </dialog>
    </div>
  );
}
