"use client";

import { LazyMotion } from "motion/react";
import { X } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useBooking } from "@/components/site/booking";
import { ReviewSource } from "@/components/ui/bits";
import { business, reviews, services } from "@/lib/business";
import { saveList } from "@/lib/draft";
import { chips as allChips, pointById, points, serviceFor, type Side } from "@/lib/points";
import { Stage } from "./stage";

const tabNames: Record<Side, string> = { inside: "Inside", outside: "Outside" };
const loadMotion = () => import("@/components/hero/motion-features").then((f) => f.default);

/** Tap what bugs you, and the list writes itself. */
export function PointItOut({ sides = ["inside", "outside"] }: { sides?: Side[] }) {
  const { open } = useBooking();
  const [side, setSide] = useState<Side>(sides[0]);
  const [picked, setPicked] = useState<string[]>([]);
  const [chips, setChips] = useState<string[]>([]);
  const [demo, setDemo] = useState<string | null>(null);
  const [sweep, setSweep] = useState<{ id: string; key: number } | null>(null);
  const [said, setSaid] = useState("");
  const touched = useRef(false);
  const stage = useRef<HTMLDivElement>(null);

  // The first time the photo is properly in view, one point presses itself to show how this works.
  useEffect(() => {
    const el = stage.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers: number[] = [];
    const first = points.find((p) => p.side === sides[0])!.id;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        timers.push(
          window.setTimeout(() => {
            if (touched.current) return;
            setDemo(first);
            setSweep({ id: first, key: -1 });
          }, 450),
          window.setTimeout(() => setDemo(null), 2500),
        );
      },
      { threshold: 0.55 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [sides]);

  // A service page shows one side only, so its service is known before anything is tapped.
  const only = sides.length === 1 ? (sides[0] === "inside" ? "interior" : "exterior") : undefined;
  const service = serviceFor(picked) ?? only;
  const shown = picked.length ? picked : demo ? [demo] : [];
  const shownService = serviceFor(shown);

  const toggle = (id: string) => {
    touched.current = true;
    setDemo(null);
    const adding = !picked.includes(id);
    const next = adding ? [...picked, id] : picked.filter((p) => p !== id);
    setPicked(next);
    saveList(sides, next, chips);
    if (adding) setSweep((s) => ({ id, key: (s?.key ?? 0) + 1 }));
    const point = pointById(id)!;
    const sum = serviceFor(next);
    setSaid(
      `${point.listLabel ?? point.label} ${adding ? "added" : "removed"}. ${sum ? `Sounds like ${services[sum].word}.` : "Your list is empty."}`,
    );
  };

  const onTabKey = (event: KeyboardEvent) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next = side === "inside" ? "outside" : "inside";
    setSide(next);
    document.getElementById(`tab-${next}`)?.focus();
  };

  return (
    <LazyMotion features={loadMotion} strict>
      <div className="wrap grid gap-x-6 gap-y-6 lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
        <div className="lg:col-span-5 lg:col-start-8 lg:row-start-1">
          <h2 id="point-title" className="display text-h2">
            Point it out.
          </h2>
          <p className="mt-4 max-w-[36ch] text-lead">
            Tap what bugs you about your car. Kobe gets the list before you pull up.
          </p>
          {sides.length > 1 && (
            <div role="tablist" aria-label="Part of the car" className="mt-6 inline-flex rounded-[12px] border border-seam-dark p-1">
              {sides.map((s) => {
                const n = picked.filter((id) => pointById(id)?.side === s).length;
                return (
                  <button
                    key={s}
                    id={`tab-${s}`}
                    type="button"
                    role="tab"
                    aria-selected={side === s}
                    aria-controls="point-stage"
                    tabIndex={side === s ? 0 : -1}
                    onClick={() => {
                      touched.current = true;
                      setDemo(null);
                      setSide(s);
                    }}
                    onKeyDown={onTabKey}
                    className={`min-h-11 rounded-[9px] px-5 text-[1rem] font-semibold transition-colors ${side === s ? "bg-cream text-ink" : "text-cream-muted hover:text-cream"}`}
                  >
                    {tabNames[s]}
                    {n > 0 && <span aria-label={`, ${n} picked`}> ({n})</span>}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div
          ref={stage}
          id="point-stage"
          {...(sides.length > 1 ? { role: "tabpanel", "aria-labelledby": `tab-${side}` } : {})}
          className="lg:sticky lg:top-[calc(var(--nav-h)+20px)] lg:col-span-7 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-start"
        >
          <Stage side={side} picked={shown} sweep={sweep} onToggle={toggle} />
          {/* On a phone the list sits below the screen, so the answer also shows right under the photo. */}
          <p aria-hidden="true" className="flex min-h-9 items-end text-[1rem] leading-snug lg:hidden">
            {shown.length && shownService ? (
              <span>
                <strong className="font-semibold text-crown">{shown.length} picked.</strong> Sounds like {services[shownService].word}.
              </span>
            ) : (
              <span className="muted">Tap a dot to start your list.</span>
            )}
          </p>
        </div>

        <div className="lg:col-span-5 lg:col-start-8 lg:row-start-2">
          <div className="stitched p-7 sm:p-8">
            <h3 className="display text-h3">Your list</h3>
            {shown.length === 0 ? (
              <p className="muted mt-3">Nothing on it yet. Tap a dot on the photo.</p>
            ) : (
              <ul className="mt-3">
                {shown.map((id) => {
                  const p = pointById(id)!;
                  return (
                    <li key={id} className="flex items-start justify-between gap-3 border-b border-dashed border-seam-dark py-3">
                      <div>
                        <p className="font-semibold">{p.listLabel ?? p.label}</p>
                        <p className="muted text-[1rem] leading-snug">{p.covers}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggle(id)}
                        disabled={demo === id && !picked.length}
                        aria-label={`Remove ${p.listLabel ?? p.label}`}
                        className="-mt-1.5 -mr-2 grid size-11 shrink-0 place-items-center rounded-lg text-cream-muted hover:text-cream"
                      >
                        <X size={18} strokeWidth={1.75} aria-hidden="true" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}

            {only !== "exterior" && <fieldset className="mt-6">
              <legend className="font-semibold">Anything in there?</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {allChips.map((c) => {
                  const on = chips.includes(c);
                  return (
                    <button
                      key={c}
                      type="button"
                      aria-pressed={on}
                      onClick={() => {
                        touched.current = true;
                        const next = on ? chips.filter((x) => x !== c) : [...chips, c];
                        setChips(next);
                        saveList(sides, picked, next);
                      }}
                      className={`min-h-11 rounded-full border px-4 text-[1rem] transition-colors ${on ? "border-cream bg-cream text-ink" : "border-seam-dark hover:border-cream-muted"}`}
                    >
                      {c}
                    </button>
                  );
                })}
              </div>
            </fieldset>}

            <p className="mt-6 text-lead leading-snug">
              {shownService ? `Sounds like ${services[shownService].word}.` : only ? `${services[only].name}.` : "Interior, exterior or both."}{" "}
              <span className="block text-cream-muted">Starting at {business.startingPrice}.</span>
            </p>
            <button type="button" className="btn btn-primary mt-4 w-full" onClick={() => open({ service, points: picked, chips })}>
              Send Kobe my list
            </button>
          </div>

          <figure className="mt-7">
            <blockquote>
              <p className="max-w-[34ch]">“{reviews.rachel.quote}”</p>
            </blockquote>
            <figcaption>
              <ReviewSource review={reviews.rachel} />
            </figcaption>
          </figure>
        </div>
      </div>
      <p aria-live="polite" className="sr-only">
        {said}
      </p>
    </LazyMotion>
  );
}
