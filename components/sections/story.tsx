import { business } from "@/lib/business";
import { photos } from "@/lib/photos";
import { Crown } from "@/components/ui/crown";
import { Photo, Section, Stitch } from "@/components/ui/bits";

export function Story() {
  return (
    <Section tone="dark" label="story-title" id="story">
      <Stitch />
      <div className="wrap grid gap-10 py-section lg:grid-cols-12 lg:items-center lg:gap-6">
        <div className="reveal lg:col-span-6">
          <Photo
            photo={photos.kobeAtWork}
            sizes="(min-width: 1312px) 588px, (min-width: 1024px) 46vw, (min-width: 760px) 700px, calc(100vw - 40px)"
            className="aspect-[9/10] w-full max-w-[700px] rounded-card object-cover"
          />
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <h2 id="story-title" className="display text-h2">
            One car at a time.
          </h2>
          <ol className="mt-8 lg:mt-12">
            <Entry date="August 30, 2026" iso="2026-08-30">
              <div className="grid grid-cols-[1fr_auto] items-start gap-5">
                <p>Kobe posts his first detail and asks, how did I do?</p>
                <Photo
                  photo={photos.firstDetail}
                  sizes="150px"
                  className="w-[116px] rounded-[8px] sm:w-[150px]"
                />
              </div>
            </Entry>
            <Entry date="October 17, 2026" iso="2026-10-17">
              <p>Booked out for the rest of the month.</p>
            </Entry>
            <Entry date="December 2026" iso="2026-12">
              <p>{business.rating.count} Google reviews. Every one five stars.</p>
            </Entry>
          </ol>
          <figure className="mt-8 lg:mt-10">
            <blockquote>
              <p className="text-lead">“One car and one customer at a time.”</p>
            </blockquote>
            <figcaption className="mt-3 flex items-center gap-2.5 font-semibold">
              <Crown className="h-5 w-auto text-crown" />
              {business.owner}
            </figcaption>
          </figure>
        </div>
      </div>
    </Section>
  );
}

function Entry({ date, iso, children }: { date: string; iso: string; children: React.ReactNode }) {
  return (
    <li className="border-t border-dashed border-seam-dark py-5 last:border-b">
      <time dateTime={iso} className="mb-1.5 block font-semibold">
        {date}
      </time>
      <div className="text-cream-muted">{children}</div>
    </li>
  );
}
