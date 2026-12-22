import { ArrowUpRight, MessageSquare, Phone } from "lucide-react";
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
  "stitched flex min-h-[104px] w-full items-center gap-4 p-7 transition-colors hover:bg-seam-dark lg:min-h-[168px] lg:flex-col lg:items-start lg:justify-between lg:p-8";

export default function Contact() {
  return (
    <>
      <JsonLd path="/contact" />
      <section aria-labelledby="page-title" className="on-dark carpet-ground relative isolate">
        <div className="page-light absolute inset-0 -z-10" aria-hidden="true" />
        <div className="wrap pt-[calc(var(--nav-h)+20px)] pb-section lg:pt-[calc(var(--nav-h)+48px)]">
          <Crumbs name="Contact" />
          <h1 id="page-title" className="display mt-6 max-w-[17ch] text-page lg:mt-10">
            Book car detailing in Lexington Park, MD
          </h1>
          <p className="mt-5 max-w-[40ch] text-lead">
            Text him, call him, or write your request below and send it as a text.
          </p>
          <ul data-hero-cta className="mt-9 grid gap-3 lg:mt-12 lg:grid-cols-3 lg:gap-6">
            <li>
              <TextLink className={tile}>
                <span className="flex items-center gap-4 lg:flex-col lg:items-start lg:gap-8">
                  <MessageSquare size={26} strokeWidth={1.75} className="shrink-0 text-crown" aria-hidden="true" />
                  <span>
                    <span className="display block text-h3">Text Kobe</span>
                    <span className="muted block">{business.phone.display}</span>
                  </span>
                </span>
              </TextLink>
            </li>
            <li>
              <a href={tel} className={tile}>
                <span className="flex items-center gap-4 lg:flex-col lg:items-start lg:gap-8">
                  <Phone size={26} strokeWidth={1.75} className="shrink-0 text-crown" aria-hidden="true" />
                  <span>
                    <span className="display block text-h3">Call Kobe</span>
                    <span className="muted block">{business.phone.display}</span>
                  </span>
                </span>
              </a>
            </li>
            <li>
              <a href={business.links.instagram} target="_blank" rel="noopener" className={tile}>
                <span className="flex items-center gap-4 lg:flex-col lg:items-start lg:gap-8">
                  <SocialIcon name="instagram" className="size-[26px] shrink-0 text-crown" />
                  <span>
                    <span className="display block text-h3">Instagram</span>
                    <span className="muted flex items-center gap-1">
                      @kobesdetailsmd <ArrowUpRight size={17} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                  </span>
                </span>
              </a>
            </li>
          </ul>
          <RatingLink className="mt-6" />
        </div>
      </section>

      <Section tone="leather" label="where-title">
        <Stitch />
        <div className="wrap grid gap-16 py-section lg:grid-cols-12 lg:gap-6">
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
