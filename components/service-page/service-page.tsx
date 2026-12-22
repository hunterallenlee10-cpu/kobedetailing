import Link from "next/link";
import { FinalBand } from "@/components/sections/final-band";
import { PointSection } from "@/components/sections/point-section";
import { Questions } from "@/components/sections/questions";
import { Quote } from "@/components/sections/reviews";
import { BookButton } from "@/components/site/booking";
import { Crumbs } from "@/components/site/crumbs";
import { TextLink } from "@/components/site/text-link";
import { Photo, RatingLink, Section, Stitch } from "@/components/ui/bits";
import { business } from "@/lib/business";
import type { Figure, ServicePageData } from "@/lib/service-pages";

/** One template for both service pages. Everything that differs lives in lib/service-pages.ts. */
export function ServicePage({ page }: { page: ServicePageData }) {
  const prefill = { service: page.id };
  return (
    <>
      <section aria-labelledby="page-title" className="on-dark carpet-ground relative isolate overflow-hidden">
        <div className="page-light absolute inset-0 -z-10" aria-hidden="true" />
        <div className="wrap grid gap-10 pt-3 lg:grid-cols-12 lg:gap-6 lg:pt-10">
          <div className="lg:col-span-6">
            <div className="flex h-full flex-col">
              <Crumbs name={page.crumb} />
              <div className="mt-4 lg:mt-auto lg:pt-16 lg:pb-16">
                <h1 id="page-title" className="display text-page">
                  {page.h1}
                </h1>
                <p className="mt-5 max-w-[34ch] text-lead">{page.intro}</p>
                <p className="muted mt-2 text-lead">Starting at {business.startingPrice}.</p>
                <div data-hero-cta className="mt-7 flex flex-wrap gap-3">
                  <BookButton prefill={prefill} className="grow sm:grow-0 sm:!px-8" />
                  <TextLink className="btn btn-outline" />
                </div>
                <RatingLink className="mt-3 lg:mt-5" />
              </div>
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 lg:self-end">
            {/* Runs off the bottom edge like the home hero. The hairline keeps a dark car off a dark ground. */}
            <div className="relative max-w-[540px] overflow-hidden rounded-t-card lg:h-[min(calc(100svh-var(--nav-h)-40px),660px)]">
              <Photo
                photo={page.hero.photo}
                sizes={page.hero.sizes}
                preload
                fetchPriority="high"
                className={`w-full object-cover ${page.hero.phone} lg:absolute lg:inset-0 lg:aspect-auto lg:h-full`}
                style={{ objectPosition: page.hero.focus }}
              />
              <div className="absolute inset-0 rounded-t-card border border-b-0 border-cream/20" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      <Section tone="leather" label="covers-title">
        <Stitch />
        <div className="wrap grid gap-10 py-section lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <h2 id="covers-title" className="display text-h2">
              {page.coversTitle}
            </h2>
            <p className="mt-6">
              {page.other.lead}{" "}
              <Link href={page.other.href} className="link inline-flex min-h-11 items-center">
                {page.other.label}
              </Link>
            </p>
          </div>
          <ol className="border-b border-dashed border-seam-light lg:col-span-6 lg:col-start-7">
            {page.covers.map((c) => (
              <li key={c.name} className="border-t border-dashed border-seam-light py-6">
                <h3 className="display text-h3">{c.name}</h3>
                <p className="muted mt-1.5">{c.line}</p>
              </li>
            ))}
          </ol>
        </div>
        <Figures figures={page.figures} />
      </Section>

      <Feature page={page} />
      <PointSection sides={page.sides} />
      {page.quote && (
        <Section tone="dark" className="pb-section">
          <div className="wrap">
            <Quote review={page.quote} size="display text-h2 !leading-[1.08]" className="lg:max-w-[1000px]" />
          </div>
        </Section>
      )}
      <Questions items={page.questions} prefill={prefill} />
      <FinalBand photo={page.final.photo} focus={page.final.focus} prefill={prefill} />
    </>
  );
}

function Figures({ figures }: { figures: Figure[] }) {
  // Widths follow each photo's own shape, so the row steps instead of lining up like a grid.
  const three = figures.length === 3;
  const spans = three ? ["lg:col-span-4", "lg:col-span-3 lg:pt-28", "lg:col-span-5 lg:pt-10"] : ["lg:col-span-5", "lg:col-span-4 lg:col-start-8 lg:pt-24"];
  return (
    <div className="wrap grid grid-cols-2 gap-x-3 gap-y-7 pb-section lg:grid-cols-12 lg:gap-6">
      {figures.map(({ photo, caption, crop, focus, wide }, i) => (
        <figure key={photo.src.src} className={`reveal ${spans[i]} ${three ? (i === 2 ? "max-lg:col-span-2" : "") : i === 0 ? "max-lg:col-span-2" : "max-lg:col-span-2 max-lg:max-w-[70%]"}`}>
          <Photo
            photo={photo}
            sizes={`(min-width: 1312px) ${wide ?? [384, 284, 486][three ? i : 0]}px, (min-width: 1024px) ${wide ?? 440}px, (min-width: 640px) 690px, ${wide ? 160 : 100}vw`}
            className={`w-full rounded-card object-cover ${crop ?? `max-w-[690px] ${three && i < 2 ? "max-lg:aspect-[4/5]" : ""}`}`}
            style={{ objectPosition: focus }}
          />
          {caption && <figcaption className="muted mt-2 text-label">{caption}</figcaption>}
        </figure>
      ))}
    </div>
  );
}

function Feature({ page }: { page: ServicePageData }) {
  const f = page.feature;
  return (
    <Section tone="leather" label="feature-title" className="pb-section">
      <div className="wrap">
        <div className="stitched grid gap-10 p-8 sm:p-12 lg:grid-cols-12 lg:gap-6 lg:p-[72px]">
          <div className={f.quotes ? "lg:col-span-5" : "lg:col-span-5 lg:self-end"}>
            <h2 id="feature-title" className="display text-h2">
              {f.title}
            </h2>
            <p className="mt-5 max-w-[40ch] text-lead">{f.body}</p>
            <BookButton prefill={f.prefill} className="mt-7 w-full sm:w-auto" />
            {f.small && (
              <figure className="mt-12 max-w-[210px]">
                <Photo photo={f.small.photo} sizes="210px" className="aspect-[4/5] w-full rounded-[10px] object-cover" />
                <figcaption className="muted mt-2 text-label">{f.small.caption}</figcaption>
              </figure>
            )}
          </div>
          {f.quotes && (
            <div className="grid content-center gap-9 lg:col-span-6 lg:col-start-7">
              <Quote review={f.quotes[0]} size="display text-h2 !leading-[1.08]" />
              <div className="stitch-line" aria-hidden="true" />
              <Quote review={f.quotes[1]} size="text-lead" />
            </div>
          )}
          {f.big && (
            <figure className="max-lg:order-first lg:col-span-6 lg:col-start-7">
              <Photo
                photo={f.big.photo}
                sizes="(min-width: 1312px) 516px, (min-width: 1024px) 40vw, calc(100vw - 104px)"
                className="aspect-[4/5] w-full rounded-[10px] object-cover"
              />
              <figcaption className="muted mt-2 text-label">{f.big.caption}</figcaption>
            </figure>
          )}
        </div>
      </div>
    </Section>
  );
}
