import { Plus } from "lucide-react";
import Link from "next/link";
import type { Question } from "@/lib/questions";
import type { Prefill } from "@/components/site/booking";
import { BookButton } from "@/components/site/booking";
import { Section, Stitch } from "@/components/ui/bits";

/** Native disclosure widgets, so every answer works without JavaScript and is found by page search. */
export function Questions({
  items,
  title = "Questions.",
  prefill,
}: {
  items: Question[];
  title?: string;
  prefill?: Prefill;
}) {
  return (
    <Section tone="leather" label="questions-title" id="questions">
      <Stitch />
      <div className="wrap grid gap-8 py-section lg:grid-cols-12 lg:gap-6">
        <h2 id="questions-title" className="display text-h2 lg:sticky lg:top-[calc(var(--nav-h)+32px)] lg:col-span-4 lg:self-start">
          {title}
        </h2>
        <div className="border-b border-dashed border-seam-light lg:col-span-7 lg:col-start-6">
          {items.map((item, i) => (
            <details key={item.q} open={i === 0} className="group border-t border-dashed border-seam-light">
              <summary className="flex min-h-[72px] cursor-pointer list-none items-center justify-between gap-6 py-4 [&::-webkit-details-marker]:hidden">
                <h3 className="text-lead leading-snug font-semibold">{item.q}</h3>
                <Plus
                  strokeWidth={1.75}
                  className="shrink-0 text-bronze transition-transform duration-200 group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <div className="max-w-[60ch] pb-7">
                <p>{item.a}</p>
                {(item.links || item.book) && (
                  <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-3">
                    {item.book && <BookButton prefill={prefill} />}
                    {item.links?.map((l) =>
                      l.href.startsWith("/") ? (
                        <Link key={l.href} href={l.href} className="link inline-flex min-h-11 items-center">
                          {l.label}
                        </Link>
                      ) : (
                        <a key={l.href} href={l.href} target="_blank" rel="noopener" className="link inline-flex min-h-11 items-center">
                          {l.label}
                        </a>
                      ),
                    )}
                  </div>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
