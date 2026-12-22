import Image from "next/image";
import Link from "next/link";
import logo from "@/public/images/ui/kobes-details-logo.png";
import { business, tel } from "@/lib/business";
import { SocialIcon } from "@/components/ui/social-icons";
import { Stitch } from "@/components/ui/bits";
import { TextLink } from "./text-link";

const pages = [
  { href: "/interior-detailing", label: "Interior detailing" },
  { href: "/exterior-detailing", label: "Exterior detailing" },
  { href: "/#services", label: "Full detail" },
  { href: "/contact", label: "Contact and booking" },
];

const social = [
  { href: business.links.instagram, label: "Instagram", icon: "instagram" },
  { href: business.links.tiktok, label: "TikTok", icon: "tiktok" },
  { href: business.links.google, label: "Google reviews", icon: "google" },
] as const;

export function Footer() {
  const item = "inline-flex min-h-11 items-center gap-3 text-cream-muted min-[360px]:whitespace-nowrap transition-colors hover:text-cream";
  return (
    <footer className="on-dark pb-[calc(var(--bar-h)+env(safe-area-inset-bottom))]">
      <Stitch />
      <div className="wrap grid gap-12 py-16 md:grid-cols-2 lg:py-20 xl:grid-cols-12">
        <div className="xl:col-span-4">
          <Image
            src={logo}
            alt="Kobe's Details logo: a gold and chrome crown over the brushed name, with the words Premium Auto Detailing"
            sizes="300px"
            className="h-auto w-[min(300px,80vw)]"
          />
        </div>
        <div className="xl:col-span-3">
          <p className="display text-h3">
            <a href={tel} className="inline-flex min-h-12 items-center whitespace-nowrap hover:text-crown">
              {business.phone.display}
            </a>
          </p>
          <TextLink className="link inline-flex min-h-11 items-center" />
          <p className="muted mt-3 max-w-[26ch]">{business.footerPlace}</p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-[auto_auto] justify-between gap-5 sm:justify-start sm:gap-16 md:col-span-2 xl:justify-end xl:gap-20 xl:col-span-5">
          <ul>
            {pages.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className={item}>
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul>
            {social.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener" className={item}>
                  <SocialIcon name={s.icon} className="size-[18px]" />
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="wrap pb-10 text-label text-cream-muted">
        <p>© 2026 {business.name}</p>
        <p className="mt-1">{business.credit}</p>
      </div>
    </footer>
  );
}
