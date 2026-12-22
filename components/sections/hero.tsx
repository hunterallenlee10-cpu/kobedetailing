import { photos } from "@/lib/photos";
import { CarpetSignature } from "@/components/hero/carpet-signature";
import { BookButton } from "@/components/site/booking";
import { TextLink } from "@/components/site/text-link";
import { Photo, RatingLink } from "@/components/ui/bits";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="on-dark hero carpet-ground relative isolate overflow-hidden">
      <div className="hero-light absolute inset-0 -z-20" aria-hidden="true" />
      <CarpetSignature className="absolute -z-10" />
      <div className="wrap grid lg:min-h-[min(calc(100svh-var(--nav-h)),860px)] lg:grid-cols-12 lg:gap-6">
        <div className="pt-[112px] pb-9 sm:pt-[24vw] lg:col-span-7 lg:self-end lg:pt-40 lg:pb-14">
          <h1 id="hero-title">
            <span className="block text-label font-medium text-cream-muted">Car detailing in Lexington Park, MD</span>
            <span className="display mt-3 block text-display lg:mt-5">
              <span className="block">Clean</span> <span className="block">enough</span>{" "}
              <span className="block">to sign.</span>
            </span>
          </h1>
          <p className="mt-5 max-w-[30ch] text-lead text-cream lg:mt-7">
            Drop your car off with Kobe. Pick it up feeling new again. Interior, exterior or both, starting at $125.
          </p>
          <div data-hero-cta className="mt-6 flex flex-wrap gap-3 lg:mt-8">
            <BookButton className="grow sm:grow-0 sm:!px-8" />
            <TextLink className="btn btn-outline" />
          </div>
          <RatingLink className="mt-3 lg:mt-5" />
        </div>
        <div className="lg:col-span-5 lg:pt-12">
          <div className="hero-photo relative mx-auto max-w-[620px] overflow-hidden rounded-t-card">
            <Photo
              photo={photos.bmwInterior}
              sizes="(min-width: 1312px) 486px, (min-width: 1024px) 38vw, (min-width: 660px) 620px, calc(100vw - 40px)"
              preload
              fetchPriority="high"
              className="size-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
