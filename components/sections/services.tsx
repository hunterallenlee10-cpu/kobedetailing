import Link from "next/link";
import { Check } from "lucide-react";
import { business, services, type ServiceId } from "@/lib/business";
import { photos } from "@/lib/photos";
import { BookButton } from "@/components/site/booking";
import { Photo, Section } from "@/components/ui/bits";

export function Checklist({ items, className = "" }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={`grid gap-2 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <Check size={20} strokeWidth={1.75} className="mt-[0.28em] shrink-0 text-[var(--link)]" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function Actions({ id }: { id: ServiceId }) {
  const { href, linkText } = services[id];
  return (
    <div className="mt-6 flex flex-col items-start gap-2">
      <BookButton prefill={{ service: id }} className="w-full sm:w-auto" />
      {href && (
        <Link href={href} className="link inline-flex min-h-11 items-center">
          {linkText}
        </Link>
      )}
    </div>
  );
}

const starting = `Starting at ${business.startingPrice}`;

export function Services() {
  return (
    <Section tone="leather" label="services-title" id="services" className="pb-section">
      <div className="wrap">
        <h2 id="services-title" className="display text-h2">
          Three ways to do it.
        </h2>
        <div className="mt-10 grid gap-5 lg:mt-14 lg:grid-cols-12 lg:gap-6">
          <article className="stitched flex flex-col p-[26px] lg:col-span-5 lg:row-span-2">
            {/* Close on the stitching. The whole seat is in the gallery below. */}
            <div className="aspect-[10/11] w-full max-w-[540px] overflow-hidden rounded-[6px]">
              <Photo
                photo={photos.tucsonSeat}
                sizes="(min-width: 1024px) 760px, (min-width: 640px) 920px, 145vw"
                className="size-full origin-[100%_82%] scale-[1.7] object-cover object-bottom"
              />
            </div>
            <div className="mt-6 flex grow flex-col px-1 pb-1">
              <h3 className="display text-h3">{services.interior.name}</h3>
              <p className="muted mt-1">{starting}</p>
              <Checklist items={services.interior.checklist} className="mt-4" />
              <div className="mt-auto">
                <Actions id="interior" />
              </div>
            </div>
          </article>

          <article className="stitched grid gap-6 p-[26px] sm:grid-cols-[1fr_1.15fr] lg:col-span-7">
            <Photo
              photo={photos.mazda}
              sizes="(min-width: 640px) 400px, calc(100vw - 92px)"
              className="aspect-[4/3] size-full rounded-[6px] object-cover object-[100%_30%] sm:aspect-auto"
            />
            <div className="flex flex-col px-1 pb-1 sm:py-3">
              <h3 className="display text-h3">{services.exterior.name}</h3>
              <p className="muted mt-1">{starting}</p>
              <Checklist items={services.exterior.checklist} className="mt-4" />
              <div className="mt-auto">
                <Actions id="exterior" />
              </div>
            </div>
          </article>

          <article className="on-dark stitched grid content-between gap-8 p-9 sm:p-11 lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-x-10 gap-y-6">
              <h3 className="display text-h2">
                Full <br />detail
              </h3>
              <p>
                <span className="muted block">Starting at</span>
                <span className="display block text-[clamp(3.25rem,2.4rem+3vw,5.25rem)] leading-none">
                  {business.startingPrice}
                </span>
              </p>
            </div>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <Checklist items={services.full.checklist} />
              <BookButton prefill={{ service: "full" }} className="w-full sm:w-auto" />
            </div>
          </article>
        </div>
        {business.winterSpecial.enabled && <p className="mt-7 text-lead font-medium">{business.winterSpecial.line}</p>}
      </div>
    </Section>
  );
}
