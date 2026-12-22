import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { reels } from "@/lib/gallery";
import { Section } from "@/components/ui/bits";
import { SocialIcon } from "@/components/ui/social-icons";
import { Gallery } from "@/components/gallery/gallery";

export function Work() {
  return (
    <Section tone="leather" label="work-title" id="work" className="pb-section">
      <div className="wrap">
        <h2 id="work-title" className="display text-h2">
          Recent cars.
        </h2>
        <Gallery />

        <h3 className="display mt-20 text-h3 lg:mt-28">Watch him work</h3>
        <ul className="-mx-5 mt-6 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:thin] sm:mx-0 sm:px-0 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible">
          {reels.map((r, i) => (
            <li key={r.href} className={`w-[64vw] max-w-[270px] shrink-0 snap-start lg:w-auto lg:max-w-none ${i % 2 ? "lg:mt-12" : ""}`}>
              <a href={r.href} target="_blank" rel="noopener" className="group block">
                <span className="relative block overflow-hidden rounded-card">
                  <Image
                    src={r.photo.src}
                    alt={r.photo.alt}
                    sizes={`(min-width: 1312px) ${Math.round(r.wide * 282)}px, (min-width: 1024px) ${Math.round(r.wide * 23)}vw, ${Math.round(r.wide * 270)}px`}
                    className="aspect-[9/16] w-full object-cover"
                    style={{ objectPosition: r.focus }}
                  />
                  <span className="absolute right-3 bottom-3 grid size-11 place-items-center rounded-full bg-carpet text-cream transition-colors group-hover:bg-crown group-hover:text-ink">
                    <SocialIcon name="instagram" className="size-5" />
                  </span>
                </span>
                <span className="mt-3 block leading-snug font-semibold group-hover:underline">{r.caption}</span>
                <span className="muted mt-0.5 block text-[1rem]">
                  {r.car}.{" "}
                  <span className="whitespace-nowrap">
                    Watch the reel{" "}
                    <ArrowUpRight size={17} strokeWidth={1.75} className="inline align-[-3px]" aria-hidden="true" />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
