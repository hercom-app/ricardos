"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { LegalDocId } from "@/lib/legal-documents";

type LegalModalContextValue = {
  activeId: LegalDocId | null;
  open: (id: LegalDocId) => void;
  close: () => void;
};

const LegalModalContext = createContext<LegalModalContextValue | null>(null);

export function LegalModalProvider({ children }: { children: ReactNode }) {
  const [activeId, setActiveId] = useState<LegalDocId | null>(null);

  const open = useCallback((id: LegalDocId) => setActiveId(id), []);
  const close = useCallback(() => setActiveId(null), []);

  const value = useMemo(() => ({ activeId, open, close }), [activeId, open, close]);

  return <LegalModalContext.Provider value={value}>{children}</LegalModalContext.Provider>;
}

export function useLegalModal() {
  const ctx = useContext(LegalModalContext);
  if (!ctx) throw new Error("useLegalModal debe usarse dentro de LegalModalProvider");
  return ctx;
}