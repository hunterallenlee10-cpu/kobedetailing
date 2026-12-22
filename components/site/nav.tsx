import Link from "next/link";
import { business, tel } from "@/lib/business";
import { Crown } from "@/components/ui/crown";
import { BookButton } from "./booking";
import { MobileMenu } from "./mobile-menu";

export const navLinks = [
  { href: "/interior-detailing", label: "Interior" },
  { href: "/exterior-detailing", label: "Exterior" },
  { href: "/#work", label: "Work" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/#questions", label: "Questions" },
];

export function Wordmark() {
  return (
    <Link href="/" className="flex min-h-11 items-center gap-2.5" aria-label="Kobe's Details, home page">
      <Crown className="h-[26px] w-auto text-crown" />
      <span className="display text-[1.0625rem] leading-none sm:text-[1.125rem]">{business.name}</span>
    </Link>
  );
}

export function Nav() {
  return (
    <header className="on-dark sticky top-0 z-40 border-b border-seam-dark/70">
      <div className="wrap flex h-[var(--nav-h)] items-center justify-between gap-4">
        <Wordmark />
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1 xl:gap-3">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="flex min-h-11 items-center px-3 text-[1rem] text-cream-muted transition-colors hover:text-cream"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden items-center gap-4 lg:flex xl:gap-6">
          <a href={tel} className="flex min-h-11 items-center text-[1rem] font-medium whitespace-nowrap hover:text-crown">
            {business.phone.display}
          </a>
          <BookButton className="!min-h-11 !px-5 !py-2 text-[1rem]" />
        </div>
        <MobileMenu links={navLinks} />
      </div>
    </header>
  );
}
