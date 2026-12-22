"use client";

import { X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { business, services, type ServiceId } from "@/lib/business";
import { rides, times, vehicles, type DetailRequest } from "@/lib/message";
import { pointById } from "@/lib/points";

export type Errors = Partial<Record<"service" | "vehicle" | "when" | "name", string>>;
export type StepProps = {
  uid: string;
  request: DetailRequest;
  errors: Errors;
  /** true when the service arrived already chosen, so it is not asked again */
  settled: boolean;
  set: (change: Partial<DetailRequest>) => void;
};

function ErrorText({ id, children }: { id: string; children?: ReactNode }) {
  return (
    <p id={id} role="alert" className={children ? "mt-2 font-medium text-error" : "sr-only"}>
      {children}
    </p>
  );
}

function Choices<T extends string>({
  legend,
  name,
  options,
  value,
  onPick,
  error,
  className,
}: {
  legend: string;
  name: string;
  options: readonly (readonly [T, string])[];
  value?: T;
  onPick: (v: T) => void;
  error?: string;
  className: string;
}) {
  return (
    <fieldset aria-describedby={`${name}-error`}>
      <legend className="font-semibold">{legend}</legend>
      <div className={`mt-3 grid gap-2.5 ${className}`}>
        {options.map(([id, label]) => (
          <label key={id} className="choice">
            <input type="radio" name={name} value={id} checked={value === id} onChange={() => onPick(id)} />
            {label}
          </label>
        ))}
      </div>
      <ErrorText id={`${name}-error`}>{error}</ErrorText>
    </fieldset>
  );
}

const pairs = <T extends string>(o: Record<T, string>) => Object.entries(o) as [T, string][];

export function StepCar({ uid, request: r, errors, settled, set }: StepProps) {
  const [changing, setChanging] = useState(!settled);
  const tags = [
    ...r.points.map((id) => ({
      key: id,
      label: pointById(id)?.listLabel ?? pointById(id)?.label ?? id,
      remove: () => set({ points: r.points.filter((p) => p !== id) }),
    })),
    ...r.chips.map((c) => ({ key: c, label: c, remove: () => set({ chips: r.chips.filter((x) => x !== c) }) })),
  ];

  return (
    <div className="grid gap-7">
      {changing || !r.service ? (
        <Choices
          legend="What does it need?"
          name={`${uid}-service`}
          options={(Object.keys(services) as ServiceId[]).map((id) => [id, services[id].name.replace(" detail", "")] as const)}
          value={r.service}
          onPick={(service) => set({ service })}
          error={errors.service}
          className="grid-cols-3"
        />
      ) : (
        <div className="flex items-center justify-between gap-4 border-y border-dashed border-seam-light py-3">
          <p>
            <span className="block font-semibold">{services[r.service].name}</span>
            <span className="muted text-[1rem]">Starting at {business.startingPrice}</span>
          </p>
          <button type="button" className="link min-h-11 px-1" onClick={() => setChanging(true)}>
            Change<span className="sr-only"> the kind of detail</span>
          </button>
        </div>
      )}

      {tags.length > 0 && (
        <div>
          <p className="font-semibold">What you pointed out</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {tags.map((t) => (
              <li key={t.key}>
                <button
                  type="button"
                  onClick={t.remove}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-dashed border-ink-muted pr-3 pl-4 text-[1rem] hover:border-solid hover:border-ink"
                >
                  <span className="sr-only">Remove </span>
                  {t.label}
                  <X size={16} strokeWidth={1.75} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <Choices
        legend="What do you drive?"
        name={`${uid}-vehicle`}
        options={pairs(vehicles)}
        value={r.vehicle}
        onPick={(vehicle) => set({ vehicle })}
        error={errors.vehicle}
        className="grid-cols-3"
      />
      <div>
        <label htmlFor={`${uid}-model`} className="font-semibold">
          Make and model <span className="muted font-normal">(optional)</span>
        </label>
        <input
          id={`${uid}-model`}
          className="field mt-2"
          value={r.model}
          maxLength={60}
          onChange={(e) => set({ model: e.target.value })}
          autoComplete="off"
          enterKeyHint="next"
        />
      </div>
    </div>
  );
}

export function StepWhen({ uid, request: r, errors, set }: StepProps) {
  return (
    <div className="grid gap-8">
      <Choices
        legend="Best time for you"
        name={`${uid}-when`}
        options={pairs(times as unknown as Record<keyof typeof times, never>).map(([id]) => [id, times[id].label] as const)}
        value={r.when}
        onPick={(when) => set({ when })}
        error={errors.when}
        className="grid-cols-2"
      />
      <Choices
        legend="Do you have a ride while he works?"
        name={`${uid}-ride`}
        options={pairs(rides)}
        value={r.ride}
        onPick={(ride) => set({ ride })}
        className="grid-cols-2"
      />
    </div>
  );
}

export function StepName({ uid, request: r, errors, set, message }: StepProps & { message: string }) {
  return (
    <div className="grid gap-6">
      <div>
        <label htmlFor={`${uid}-name`} className="font-semibold">
          First name
        </label>
        <input
          id={`${uid}-name`}
          className="field mt-2"
          value={r.name}
          maxLength={40}
          onChange={(e) => set({ name: e.target.value })}
          autoComplete="given-name"
          autoCapitalize="words"
          required
          aria-invalid={Boolean(errors.name)}
          aria-describedby={`${uid}-name-error`}
        />
        <ErrorText id={`${uid}-name-error`}>{errors.name}</ErrorText>
      </div>
      <div>
        <label htmlFor={`${uid}-note`} className="font-semibold">
          Anything else? <span className="muted font-normal">(optional)</span>
        </label>
        <textarea
          id={`${uid}-note`}
          className="field mt-2 resize-none"
          rows={2}
          maxLength={280}
          value={r.note}
          onChange={(e) => set({ note: e.target.value })}
        />
      </div>
      <div>
        <p className="font-semibold">Your text to Kobe</p>
        <p
          data-message
          className="mt-3 rounded-[18px] rounded-br-[5px] bg-ink px-5 py-4 leading-relaxed text-cream [overflow-wrap:anywhere] select-text"
        >
          {message}
        </p>
      </div>
    </div>
  );
}
