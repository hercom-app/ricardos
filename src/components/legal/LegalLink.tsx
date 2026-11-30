"use client";

import type { ReactNode } from "react";
import type { LegalDocId } from "@/lib/legal-documents";
import { useLegalModal } from "./LegalModalContext";

type LegalLinkProps = {
  docId: LegalDocId;
  children: ReactNode;
  className?: string;
};

export function LegalLink({ docId, children, className }: LegalLinkProps) {
  const { open } = useLegalModal();

  return (
    <button
      type="button"
      onClick={() => open(docId)}
      className={
        className ??
        "text-left underline underline-offset-2 transition hover:text-ink focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400"
      }
    >
      {children}
    </button>
  );
}