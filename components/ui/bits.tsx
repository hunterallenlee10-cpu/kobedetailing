import Image, { type ImageProps } from "next/image";
import type { ReactNode } from "react";
import { business, type Review } from "@/lib/business";
import type { Photo as PhotoData } from "@/lib/photos";

/** A real photo. `sizes` is required so phones never download the desktop file. */
export function Photo({
  photo,
  sizes,
  ...rest
}: { photo: PhotoData; sizes: string } & Omit<ImageProps, "src" | "alt" | "sizes">) {
  return <Image src={photo.src} alt={photo.alt} sizes={sizes} quality={75} {...rest} />;
}

/** The double stitch, laid flat between a dark and a leather section. */
export function Stitch({ className = "" }: { className?: string }) {
  return <div className={`stitch-line ${className}`} aria-hidden="true" />;
}

export function Stars({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 108 20" fill="currentColor" className={`text-crown ${className}`} aria-hidden="true" focusable="false">
      {[0, 22, 44, 66, 88].map((x) => (
        <path key={x} transform={`translate(${x} 0)`} d="m10 1.6 2.6 5.5 6 .8-4.4 4.2 1.1 6L10 15.2l-5.3 2.9 1.1-6L1.4 7.9l6-.8z" />
      ))}
    </svg>
  );
}

export function RatingLink({ className = "" }: { className?: string }) {
  return (
    <a
      href={business.links.google}
      target="_blank"
      rel="noopener"
      className={`inline-flex min-h-11 items-center gap-3 font-medium underline-offset-4 hover:underline ${className}`}
    >
      <Stars className="h-[18px] w-auto shrink-0" />
      <span>
        {business.rating.value} from {business.rating.count} Google reviews
      </span>
    </a>
  );
}

/** Name, source and month, linked to the Google profile. */
export function ReviewSource({ review, className = "" }: { review: Review; className?: string }) {
  return (
    <a
      href={business.links.google}
      target="_blank"
      rel="noopener"
      className={`muted inline-flex min-h-11 items-center text-[1rem] underline decoration-transparent underline-offset-4 hover:decoration-current ${className}`}
    >
      <span>
        {review.name}, Google review, <span className="whitespace-nowrap">{review.month}</span>
      </span>
    </a>
  );
}

export function Section({
  id,
  tone,
  className = "",
  children,
  label,
}: {
  id?: string;
  tone: "dark" | "leather";
  className?: string;
  children: ReactNode;
  /** id of the heading that names this section */
  label?: string;
}) {
  return (
    <section id={id} aria-labelledby={label} className={`${tone === "dark" ? "on-dark" : "on-leather"} relative ${className}`}>
      {children}
    </section>
  );
}
