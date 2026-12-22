import { PointItOut } from "@/components/point-it-out/point-it-out";
import { Section } from "@/components/ui/bits";
import type { Side } from "@/lib/points";

const both: Side[] = ["inside", "outside"];

export function PointSection({ sides = both }: { sides?: Side[] }) {
  return (
    <Section tone="dark" label="point-title" id="point-it-out" className="py-section">
      <PointItOut sides={sides} />
    </Section>
  );
}
