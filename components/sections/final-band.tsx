import { photos, type Photo as PhotoData } from "@/lib/photos";
import { BookButton, type Prefill } from "@/components/site/booking";
import { TextLink } from "@/components/site/text-link";
import { Photo, Section, Stitch } from "@/components/ui/bits";

export function FinalBand({
  photo = photos.volkswagen,
  focus = "50% 30%",
  prefill,
}: {
  photo?: PhotoData;
  focus?: string;
  prefill?: Prefill;
}) {
  return (
    <Section tone="dark" label="final-title" className="isolate overflow-hidden">
      <Stitch />
      <div className="absolute inset-y-0 right-0 -z-10 w-full max-w-[1080px]">
        <Photo
          photo={photo}
          sizes="(min-width: 1080px) 1080px, (min-width: 700px) 100vw, 640px"
          className="size-full object-cover"
          style={{ objectPosition: focus }}
        />
        <div className="final-fade absolute inset-0" />
      </div>
      <div className="wrap flex min-h-[560px] flex-col justify-end py-section lg:min-h-[640px]">
        <h2 id="final-title" className="display max-w-[13ch] text-page">
          Your car deserves its best day in years.
        </h2>
        <div className="mt-8 flex flex-wrap gap-3">
          <BookButton prefill={prefill} className="grow sm:grow-0 sm:!px-8" />
          <TextLink className="btn btn-outline" />
        </div>
      </div>
    </Section>
  );
}
