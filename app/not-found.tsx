import type { Metadata } from "next";
import Link from "next/link";
import { BookButton } from "@/components/site/booking";
import { TextLink } from "@/components/site/text-link";
import { business } from "@/lib/business";

export const metadata: Metadata = { title: `Page not found | ${business.name}` };

export default function NotFound() {
  return (
    <section aria-labelledby="page-title" className="on-dark carpet-ground relative isolate">
      <div className="page-light absolute inset-0 -z-10" aria-hidden="true" />
      <div className="wrap flex min-h-[78svh] flex-col justify-center py-section">
        <p className="text-label font-medium text-cream-muted">Page not found</p>
        <h1 id="page-title" className="display mt-3 max-w-[12ch] text-page">
          This one is spotless. Nothing here.
        </h1>
        <p className="mt-5 max-w-[40ch] text-lead">The page you wanted has moved or never existed. These ones are real.</p>
        <ul className="mt-5 flex flex-wrap gap-x-7">
          {[
            ["/", "Home"],
            ["/interior-detailing", "Interior detailing"],
            ["/exterior-detailing", "Exterior detailing"],
            ["/contact", "Contact and booking"],
          ].map(([href, label]) => (
            <li key={href}>
              <Link href={href} className="link inline-flex min-h-11 items-center">
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <div data-hero-cta className="mt-7 flex flex-wrap gap-3">
          <BookButton />
          <TextLink className="btn btn-outline" />
        </div>
      </div>
    </section>
  );
}
