"use client";

import { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";
import { legalDocuments } from "@/lib/legal-documents";
import { useLegalModal } from "./LegalModalContext";

export function LegalModal() {
  const { activeId, close } = useLegalModal();
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);

  const doc = activeId ? legalDocuments[activeId] : null;

  useEffect(() => {
    if (!doc) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [doc, close]);

  if (!doc) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[2px]"
      role="presentation"
      onClick={close}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="flex max-h-[min(90vh,720px)] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-5 py-4 sm:px-6">
          <div>
            <h2 id={titleId} className="text-lg font-semibold text-ink sm:text-xl">
              {doc.title}
            </h2>
            <p className="mt-1 text-sm text-slate-500">Actualizado: {doc.updated}</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            className="grid size-10 shrink-0 place-items-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50 hover:text-ink"
            aria-label="Cerrar"
          >
            <X className="size-5" strokeWidth={1.75} aria-hidden />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          <p className="text-base leading-relaxed text-slate-700">{doc.intro}</p>
          {doc.sections.map((section) => (
            <section key={section.title} className="mt-6">
              <h3 className="text-base font-semibold text-ink">{section.title}</h3>
              <div className="mt-2 space-y-2">
                {section.paragraphs.map((p) => (
                  <p key={p} className="text-base leading-relaxed text-slate-600">
                    {p}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="border-t border-slate-100 px-5 py-4 sm:px-6">
          <button
            type="button"
            onClick={close}
            className="min-h-11 w-full rounded-lg bg-ink px-4 py-2.5 text-base font-semibold text-white transition hover:bg-slate-800 sm:w-auto"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}