import { photos } from "@/lib/photos";
import { Photo, Section } from "@/components/ui/bits";

export function SignsHisWork() {
  return (
    <Section tone="dark" label="signs-title" className="pb-section">
      <div className="wrap grid items-end gap-8 lg:grid-cols-12 lg:gap-6">
        <figure className="reveal max-w-[560px] lg:col-span-6">
          <Photo
            photo={photos.signature}
            sizes="(min-width: 620px) 560px, calc(100vw - 40px)"
            className="aspect-[5/6] w-full rounded-card object-cover object-[50%_52%]"
          />
          {/* DRAFT: confirm whose car this is and that it was after the detail */}
          <figcaption className="muted mt-3 text-label">Posted by Kobe, December 2026.</figcaption>
        </figure>
        <div className="lg:col-span-5 lg:col-start-8 lg:pb-14">
          <h2 id="signs-title" className="display text-h2">
            He signs his work.
          </h2>
          <p className="mt-5 max-w-[34ch] text-lead">
            That is the name Kobe&apos;s Details, brushed by hand into fresh carpet. You only do that when you are proud
            of the floor.
          </p>
        </div>
      </div>
    </Section>
  );
}
