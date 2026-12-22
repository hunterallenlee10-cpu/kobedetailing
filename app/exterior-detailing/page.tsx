import { ServicePage } from "@/components/service-page/service-page";
import { JsonLd } from "@/components/site/json-ld";
import { pageMetadata } from "@/lib/seo";
import { exteriorPage } from "@/lib/service-pages";

export const metadata = pageMetadata("/exterior-detailing");

export default function ExteriorDetailing() {
  return (
    <>
      <JsonLd path="/exterior-detailing" />
      <ServicePage page={exteriorPage} />
    </>
  );
}
