"use client";
import type { Prefill } from "@/components/site/booking";
export default function BuilderDialog({ onClose }: { prefill: Prefill; onClose: () => void }) {
  return <button type="button" onClick={onClose}>Close</button>;
}
