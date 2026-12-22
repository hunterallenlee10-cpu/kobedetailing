import { business } from "@/lib/business";
import { Crown } from "@/components/ui/crown";
import { Section, Stitch } from "@/components/ui/bits";

const steps = [
  { title: "Text for a time.", body: `Tell him what you drive and what bugs you. ${business.dropOff}` },
  { title: "Hand over the keys.", body: "Walk around the car together and point out anything that matters to you." },
  // DRAFT: confirm he texts when the car is ready
  { title: "Come back to a clean car.", body: "Kobe texts you when it is ready." },
];

export function DropOff() {
  return (
    <Section tone="leather" label="drop-title" id="drop-off">
      <Stitch />
      <div className="wrap py-section">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-6">
          <h2 id="drop-title" className="display text-h2 lg:col-span-6">
            Drop it off. Go live your day.
          </h2>
          <p className="max-w-[44ch] text-lead lg:col-span-5 lg:col-start-8">
            No hose. No extension cord. Nobody working in your driveway. Bring the car to Lexington Park and Kobe takes
            it from there.
          </p>
        </div>

        <div className="relative mt-12 lg:mt-20">
          <div className="stitch-line-v absolute top-2 bottom-0 left-[21px] lg:hidden" aria-hidden="true" />
          <div className="stitch-line absolute inset-x-0 top-[25px] hidden lg:block" aria-hidden="true" />
          <ol className="relative grid gap-10 lg:grid-cols-3 lg:gap-6">
            {steps.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[50px_1fr] gap-x-5 lg:block">
                <span className="display grid size-[50px] place-items-center rounded-full bg-ink text-[1.25rem] text-cream ring-[10px] ring-leather">
                  {i + 1}
                </span>
                <div className="pt-2 lg:pt-7 lg:pr-10">
                  <h3 className="display text-h3">{step.title}</h3>
                  <p className="muted mt-2 max-w-[36ch]">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <aside
          aria-label="A tip from a customer"
          className="stitched mt-14 flex items-start gap-5 p-8 sm:gap-7 sm:p-10 lg:mt-20 lg:ml-auto lg:max-w-[794px]"
        >
          <span className="mt-1 grid size-14 shrink-0 place-items-center rounded-full bg-ink text-crown">
            <Crown className="mb-0.5 h-6 w-auto" />
          </span>
          <p className="text-lead">
            <strong className="font-semibold">Have a ride lined up.</strong> One of Kobe&apos;s customers suggests having
            someone who can pick you up and bring you back while he works.
          </p>
        </aside>
      </div>
    </Section>
  );
}
