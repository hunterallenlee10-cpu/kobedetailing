import { DropOff } from "@/components/sections/drop-off";
import { FinalBand } from "@/components/sections/final-band";
import { Hero } from "@/components/sections/hero";
import { PointSection } from "@/components/sections/point-section";
import { ProofStrip } from "@/components/sections/proof-strip";
import { Questions } from "@/components/sections/questions";
import { Reviews } from "@/components/sections/reviews";
import { Services } from "@/components/sections/services";
import { SignsHisWork } from "@/components/sections/signs-his-work";
import { Story } from "@/components/sections/story";
import { Work } from "@/components/sections/work";
import { JsonLd } from "@/components/site/json-ld";
import { homeQuestions } from "@/lib/questions";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/");

export default function Home() {
  return (
    <>
      <JsonLd path="/" />
      <Hero />
      <ProofStrip />
      <PointSection />
      <SignsHisWork />
      <DropOff />
      <Services />
      <Work />
      <Reviews />
      <Story />
      <Questions items={homeQuestions} />
      <FinalBand />
    </>
  );
}
