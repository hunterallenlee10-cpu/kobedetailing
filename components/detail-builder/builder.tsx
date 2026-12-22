"use client";

import { ArrowLeft, Check, Copy, MessageSquare } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import type { Prefill } from "@/components/site/booking";
import { TextLink } from "@/components/site/text-link";
import { business, tel } from "@/lib/business";
import { composeMessage, smsLink, type DetailRequest } from "@/lib/message";
import { pointById, serviceFor } from "@/lib/points";
import { StepCar, StepName, StepWhen, type Errors } from "./steps";

const blank: DetailRequest = { model: "", points: [], chips: [], name: "", note: "" };

// Kept in memory only, so closing the panel by accident loses nothing.
let saved: DetailRequest = blank;

function start(prefill: Prefill): DetailRequest {
  const next = { ...saved };
  if (prefill.points) next.points = prefill.points;
  if (prefill.chips) next.chips = prefill.chips;
  if (prefill.service) {
    next.service = prefill.service;
    const side = { interior: "inside", exterior: "outside", full: null }[prefill.service];
    if (side) next.points = next.points.filter((id) => pointById(id)?.side === side);
  }
  return next;
}

const titles = ["What and which car?", "When works for you?", "Who is it from?"];

/** Three steps, then a ready-to-send text. Nothing leaves this page until the visitor sends it. */
export function Builder({ prefill = {}, level = 2, onDone }: { prefill?: Prefill; level?: 2 | 3; onDone?: () => void }) {
  const uid = useId();
  const [request, setRequest] = useState(() => start(prefill));
  const [settled] = useState(() => Boolean(request.service));
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Errors>({});
  const [ready, setReady] = useState<"text" | "copied" | "failed" | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    if (moved.current) heading.current?.focus();
  }, [step]);

  const set = (change: Partial<DetailRequest>) => {
    const next = { ...request, ...change };
    // Taking a tag off can turn a full detail back into an interior or an exterior.
    if (change.points && serviceFor(request.points) === request.service) next.service = serviceFor(next.points) ?? next.service;
    saved = next;
    setRequest(next);
    setErrors({});
    setReady(null);
  };

  const showErrors = (found: Errors) => {
    setErrors(found);
    const first = Object.keys(found)[0];
    if (!first) return true;
    const field = first === "name" ? `#${CSS.escape(`${uid}-name`)}` : `[name="${uid}-${first}"]`;
    panel.current?.querySelector<HTMLElement>(field)?.focus();
    return false;
  };

  const go = (to: number) => {
    if (to > step) {
      const found: Errors = {};
      if (step === 0) {
        if (!request.service) found.service = "Pick one so Kobe knows what to plan for.";
        if (!request.vehicle) found.vehicle = "Pick the closest one.";
      }
      if (step === 1 && !request.when) found.when = "Pick one. Flexible is fine too.";
      if (!showErrors(found)) return;
    }
    moved.current = true;
    setErrors({});
    setReady(null);
    setStep(to);
  };

  const named = () => showErrors(request.name.trim() ? {} : { name: "Kobe needs a first name so he knows who is texting." });
  const message = composeMessage(request);
  const copy = async () => {
    if (!named()) return;
    try {
      await navigator.clipboard.writeText(message);
      setReady("copied");
    } catch {
      setReady("failed");
    }
  };

  const Heading = level === 2 ? "h2" : "h3";
  const props = { uid, request, errors, settled, set };
  return (
    <div ref={panel} data-builder className="flex grow flex-col">
      <div className={onDone ? "pr-12" : ""}>
        <p className="text-label font-medium text-ink-muted">Step {step + 1} of 3</p>
        <Heading ref={heading} data-builder-title tabIndex={-1} className="display mt-1 text-h3 outline-none">
          {titles[step]}
        </Heading>
      </div>
      <div className="relative mt-5" aria-hidden="true">
        <div className="stitch-line" />
        <div
          className="stitch-line absolute top-0 left-0 transition-[width] duration-300 [--seam:var(--color-bronze)]"
          style={{ width: `${((step + 1) / 3) * 100}%` }}
        />
      </div>

      <div className="grow py-7">
        {step === 0 && <StepCar {...props} />}
        {step === 1 && <StepWhen {...props} />}
        {step === 2 && <StepName {...props} message={message} />}
      </div>

      <div className="flex gap-3">
        {step > 0 && (
          <button type="button" className="btn btn-outline !px-4" onClick={() => go(step - 1)}>
            <ArrowLeft size={20} strokeWidth={1.75} aria-hidden="true" />
            <span className="max-sm:sr-only">Back</span>
          </button>
        )}
        {step < 2 ? (
          <button type="button" className="btn btn-primary grow" onClick={() => go(step + 1)}>
            {step === 0 ? "Next, pick a time" : "Next, your name"}
          </button>
        ) : (
          <>
            <a
              href={smsLink(message)}
              className="btn btn-primary grow !px-3 desk:hidden"
              onClick={(e) => (named() ? setReady("text") : e.preventDefault())}
            >
              <MessageSquare size={20} strokeWidth={1.75} className="shrink-0 text-crown max-[430px]:hidden" aria-hidden="true" />
              Text my request to Kobe
            </a>
            <button type="button" className="btn btn-primary hidden grow desk:inline-flex" onClick={copy}>
              <Copy size={20} strokeWidth={1.75} className="text-crown" aria-hidden="true" />
              Copy my request
            </button>
          </>
        )}
      </div>

      {step === 2 && (
        <p className="mt-3 hidden text-center text-ink-muted desk:block">
          Then text it to <strong className="font-semibold whitespace-nowrap text-ink">{business.phone.display}</strong>.
        </p>
      )}
      <div role="status">
        {ready && (
          <div className="mt-4 flex items-start gap-3 font-medium">
            {ready !== "failed" && <Check size={22} strokeWidth={2} className="mt-0.5 shrink-0 text-ok" aria-hidden="true" />}
            {/* DRAFT: confirm Kobe replies with a time */}
            <p className={ready === "failed" ? "text-error" : "text-ok"}>
              {ready === "text" && "Your text is ready. Hit send and Kobe will reply with a time."}
              {ready === "copied" &&
                `Your request is copied. Paste it into a text to ${business.phone.display} and Kobe will reply with a time.`}
              {ready === "failed" && "Your browser blocked the copy. Select the text above and copy it by hand."}
            </p>
          </div>
        )}
      </div>
      {ready && ready !== "failed" && onDone && (
        <button type="button" className="link mt-2 min-h-11 self-start" onClick={onDone}>
          Back to the page
        </button>
      )}

      <p className="mt-6 flex flex-wrap items-center gap-x-1.5 border-t border-dashed border-seam-light pt-3 text-ink-muted">
        Rather talk?
        <a href={tel} className="link inline-flex min-h-11 items-center px-1">
          Call
        </a>
        or
        <TextLink className="link inline-flex min-h-11 items-center px-1">text</TextLink>
      </p>
    </div>
  );
}
