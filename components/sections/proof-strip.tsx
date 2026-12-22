import { reviews } from "@/lib/business";
import { ReviewSource, Stitch } from "@/components/ui/bits";

export function ProofStrip() {
  return (
    <section aria-label="What a customer said" className="on-dark">
      <Stitch />
      <figure className="wrap py-16 lg:py-28">
        <blockquote className="display reveal max-w-[17ch] text-[clamp(2.125rem,1.3rem+3.9vw,4.75rem)] leading-[1.02] text-balance">
          <p>“{reviews.juliet.quote}”</p>
        </blockquote>
        <figcaption className="mt-5">
          <ReviewSource review={reviews.juliet} />
        </figcaption>
      </figure>
    </section>
  );
}
