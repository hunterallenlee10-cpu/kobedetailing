import { MessageSquare, Phone } from "lucide-react";
import { Builder } from "@/components/detail-builder/builder";
import { CountyMap } from "@/components/sections/county-map";
import { Crumbs } from "@/components/site/crumbs";
import { JsonLd } from "@/components/site/json-ld";
import { TextLink } from "@/components/site/text-link";
import { RatingLink, Section, Stitch } from "@/components/ui/bits";
import { SocialIcon } from "@/components/ui/social-icons";
import { business, tel } from "@/lib/business";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/contact");

const tile =
  "stitched flex h-full min-h-[92px] w-full flex-col items-center justify-center gap-2 px-2 py-5 text-center transition-colors hover:bg-seam-dark sm:min-h-[104px] sm:flex-row sm:justify-start sm:gap-5 sm:p-8 sm:text-left";

function TileText({ name, detail }: { name: string; detail: React.ReactNode }) {
  return (
    <span>
      <span className="block text-[1rem] leading-tight font-semibold sm:font-display sm:text-h3 sm:font-[780] sm:[font-stretch:125%]">{name}</span>
      <span className="muted hidden sm:block">{detail}</span>
    </span>
  );
}

export default function Contact() {
  return (
    <>
      <JsonLd path="/contact" />
      <section aria-labelledby="page-title" className="on-dark carpet-ground relative isolate">
        <div className="page-light absolute inset-0 -z-10" aria-hidden="true" />
        <div className="wrap pt-3 pb-8 lg:pt-8 lg:pb-14">
          <Crumbs name="Contact" />
          <h1 id="page-title" className="display mt-3 max-w-[19ch] text-page lg:mt-6">
            Book car detailing in Lexington Park, MD
          </h1>
          <p className="mt-4 max-w-[52ch] text-lead">
            Text or call <span className="whitespace-nowrap">{business.phone.display}</span>, or write your request below and send it as a text.
          </p>
          <ul data-hero-cta className="mt-6 grid grid-cols-3 gap-2.5 sm:grid-cols-1 sm:gap-4 lg:mt-9 lg:grid-cols-3 lg:gap-6">
            <li>
              <TextLink className={tile}>
                <span className="contents sm:flex sm:items-center sm:gap-5">
                  <MessageSquare size={26} strokeWidth={1.75} className="mx-auto mb-2 shrink-0 text-crown sm:m-0" aria-hidden="true" />
                  <TileText name="Text" detail={business.phone.display} />
                </span>
              </TextLink>
            </li>
            <li>
              <a href={tel} className={tile}>
                <Phone size={26} strokeWidth={1.75} className="shrink-0 text-crown" aria-hidden="true" />
                <TileText name="Call" detail={business.phone.display} />
              </a>
            </li>
            <li>
              <a href={business.links.instagram} target="_blank" rel="noopener" className={tile}>
                <SocialIcon name="instagram" className="size-[26px] shrink-0 text-crown" />
                <TileText name="Instagram" detail="@kobesdetailsmd" />
              </a>
            </li>
          </ul>
          <RatingLink className="mt-3 lg:mt-5" />
        </div>
      </section>

      <Section tone="leather" label="where-title">
        <Stitch />
        <div className="wrap grid gap-16 pt-8 pb-section lg:grid-cols-12 lg:pt-20 lg:gap-6">
          <div className="lg:col-span-7">
            <div data-inline-builder className="stitched flex flex-col p-8 [--ground:var(--color-leather-raised)] sm:p-12">
              <Builder />
            </div>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <h2 id="where-title" className="display text-h2">
              Where you are headed.
            </h2>
            <div className="mt-8">
              <CountyMap />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
