"use client";

import type { ReactNode } from "react";

/**
 * "Запитване за този модел": fills the form's description with the model and scrolls to the form.
 * Without JavaScript the href (?model=…#zapitvane) reloads the page and the form reads ?model= itself.
 */
export function ModelEnquiryLink({ model, className, children }: { model: string; className?: string; children: ReactNode }) {
  return (
    <a
      href={`?model=${encodeURIComponent(model)}#zapitvane`}
      data-event="offer_model_click"
      data-model={model}
      className={className}
      onClick={(e) => {
        const msg = document.getElementById("qf-message") as HTMLTextAreaElement | null;
        const target = document.getElementById("zapitvane");
        if (!msg || !target) return; // fall back to the plain link
        e.preventDefault();
        const line = `Интересувам се от модел iGarden ${model}.`;
        // Replace an earlier model line, keep anything the visitor wrote after it.
        msg.value = /^Интересувам се от модел iGarden [A-Za-z0-9-]+\.\s*/.test(msg.value)
          ? msg.value.replace(/^Интересувам се от модел iGarden [A-Za-z0-9-]+\./, line)
          : msg.value
            ? `${line}\n${msg.value}`
            : line;
        target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
        (document.getElementById("qf-name") as HTMLInputElement | null)?.focus({ preventScroll: true });
      }}
    >
      {children}
    </a>
  );
}
