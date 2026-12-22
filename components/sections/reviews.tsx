import { ArrowUpRight } from "lucide-react";
import { business, reviews, type Review } from "@/lib/business";
import { ReviewSource, Section } from "@/components/ui/bits";

export function Quote({ review, className = "", size }: { review: Review; className?: string; size: string }) {
  return (
    <figure className={className}>
      <blockquote>
        <p className={`text-balance ${size}`}>“{review.quote}”</p>
      </blockquote>
      <figcaption className="mt-2">
        <ReviewSource review={review} />
      </figcaption>
    </figure>
  );
}

export function Reviews() {
  return (
    <Section tone="leather" label="reviews-title" id="reviews" className="pb-section">
      <div className="wrap">
        <h2 id="reviews-title" className="display text-h2">
          {business.rating.count} reviews. <span className="sm:block">All five stars.</span>
        </h2>
        <div className="stitched mt-10 px-8 py-10 sm:px-12 lg:mt-14 lg:px-[72px] lg:py-[72px]">
          <Quote review={reviews.cynthia} size="display text-h2 !leading-[1.08]" className="lg:max-w-[1000px]" />
          <div className="stitch-line my-9 lg:my-14" aria-hidden="true" />
          <div className="grid gap-9 lg:grid-cols-12 lg:gap-6">
            <Quote review={reviews.alexander} size="display text-h3 !leading-[1.25]" className="lg:col-span-6" />
            <div className="grid content-start gap-9 lg:col-span-5 lg:col-start-8">
              <Quote review={reviews.endia} size="text-lead" />
              <Quote review={reviews.jessica} size="text-lead" />
            </div>
          </div>
        </div>
        <a
          href={business.links.google}
          target="_blank"
          rel="noopener"
          className="link mt-7 inline-flex min-h-11 items-center gap-1.5 text-lead"
        >
          Read all {business.rating.count} reviews on Google
          <ArrowUpRight size={20} strokeWidth={1.75} aria-hidden="true" />
        </a>
      </div>
    </Section>
  );
}
