"use client";

import type { ReactNode } from "react";
import { LegalModal } from "./LegalModal";
import { LegalModalProvider } from "./LegalModalContext";

export function LegalShell({ children }: { children: ReactNode }) {
  return (
    <LegalModalProvider>
      {children}
      <LegalModal />
    </LegalModalProvider>
  );
}