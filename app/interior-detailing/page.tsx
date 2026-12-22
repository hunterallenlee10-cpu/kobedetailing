import { ServicePage } from "@/components/service-page/service-page";
import { JsonLd } from "@/components/site/json-ld";
import { pageMetadata } from "@/lib/seo";
import { interiorPage } from "@/lib/service-pages";

export const metadata = pageMetadata("/interior-detailing");

export default function InteriorDetailing() {
  return (
    <>
      <JsonLd path="/interior-detailing" />
      <ServicePage page={interiorPage} />
    </>
  );
}
