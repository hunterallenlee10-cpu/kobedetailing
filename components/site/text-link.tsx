"use client";

import { useState, type ReactNode } from "react";
import { business, sms } from "@/lib/business";

/**
 * Opens the visitor's messages app. A desktop with no messages app would do nothing,
 * so there the number is copied and the link says so.
 */
export function TextLink({ className = "", children = "Text Kobe" }: { className?: string; children?: ReactNode }) {
  const [copied, setCopied] = useState(false);
  return (
    <a
      href={sms}
      className={className}
      onClick={async (event) => {
        if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
        event.preventDefault();
        try {
          await navigator.clipboard.writeText(business.phone.display);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 4000);
        } catch {
          window.location.href = sms;
        }
      }}
    >
      <span aria-live="polite">{copied ? "Number copied" : children}</span>
    </a>
  );
}
