import { business } from "@/lib/business";
import { Crown } from "@/components/ui/crown";

// County line simplified from the US Census outline. Towns are placed by their published coordinates.
const outline =
  "M194.5 30.5L210.1 68.5L250.6 113.1L344.2 171.1L369.1 224.3L384.7 258.5L428.3 238.5L453.2 251.8L431.4 296.5L443.9 342.1L500.0 429.5L484.4 450.4L500.0 542.6L471.9 524.5L437.7 469.4L412.7 465.6L397.1 404.8L372.2 413.4L366.0 467.5L344.2 431.4L319.2 434.3L303.6 388.7L266.2 345.9L194.5 324.1L85.5 321.2L60.5 198.6L41.8 190.1L20.0 161.6L66.8 102.7L107.3 20.0L194.5 30.5Z";
const W = 520;
const H = 562.6;
const at = (x: number, y: number) => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` });

export function CountyMap() {
  return (
    <figure>
      <div className="relative mx-auto max-w-[440px]" style={{ aspectRatio: `${W} / ${H}` }}>
        <svg viewBox={`0 0 ${W} ${H}`} className="size-full" role="img" aria-label={`Outline of ${business.county}, Maryland, with ${business.town} marked by a crown`}>
          {/* a wide dashed line with a solid one on top leaves two rows of stitching */}
          <path d={outline} fill="var(--color-leather-raised)" stroke="var(--color-ink-muted)" strokeWidth="9" strokeDasharray="9 6" strokeLinejoin="round" />
          <path d={outline} fill="var(--color-leather-raised)" stroke="var(--color-leather-raised)" strokeWidth="6" strokeLinejoin="round" />
        </svg>
        <span className="absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center" style={at(384.9, 287.9)}>
          <span className="grid size-12 place-items-center rounded-full bg-ink text-crown">
            <Crown className="mb-0.5 h-5 w-auto" />
          </span>
        </span>
        <span className="absolute -translate-x-full -translate-y-1/2 pr-8 font-semibold whitespace-nowrap" style={at(384.9, 287.9)}>
          {business.town}
        </span>
        <span className="muted absolute text-label" style={at(118, 190)}>
          {business.county}
        </span>
      </div>
      <figcaption className="mt-6">
        <span className="block text-lead font-medium">Exact drop-off spot sent when your time is confirmed.</span>
        <span className="muted mt-1 block">By appointment in {business.place}.</span>
      </figcaption>
    </figure>
  );
}
