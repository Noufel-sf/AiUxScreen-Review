"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { INITIAL_ANALYSES } from "@/data/mockAnalyses";
import { AuditAnalysis, ToastItem, ToastVariant } from "@/types/audit";

interface AuditContextValue {
  analyses: AuditAnalysis[];
  addAnalysis: (analysis: AuditAnalysis) => void;
  deleteAnalysis: (id: string) => void;
  clearAnalyses: () => void;
  restoreDemoData: () => void;
  getAnalysisById: (id: string) => AuditAnalysis | undefined;
  toasts: ToastItem[];
  addToast: (title: string, description?: string, variant?: ToastVariant) => void;
  dismissToast: (id: string) => void;
}

const AuditContext = createContext<AuditContextValue | null>(null);

export function AuditProvider({ children }: { children: React.ReactNode }) {
  const [analyses, setAnalyses] = useState<AuditAnalysis[]>(INITIAL_ANALYSES);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (title: string, description?: string, variant: ToastVariant = "info") => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, title, description, variant }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4000);
    },
    []
  );

  const addAnalysis = useCallback((analysis: AuditAnalysis) => {
    setAnalyses((prev) => [analysis, ...prev]);
  }, []);

  const deleteAnalysis = useCallback(
    (id: string) => {
      setAnalyses((prev) => prev.filter((item) => item.id !== id));
      addToast("Analysis removed", "The audit was removed from your history.", "info");
    },
    [addToast]
  );

  const clearAnalyses = useCallback(() => {
    setAnalyses([]);
    addToast("History cleared", "All mock analyses have been cleared.", "info");
  }, [addToast]);

  const restoreDemoData = useCallback(() => {
    setAnalyses(INITIAL_ANALYSES);
    addToast("Demo data restored", "Sample UI audits are ready to inspect.", "success");
  }, [addToast]);

  const getAnalysisById = useCallback(
    (id: string) => analyses.find((item) => item.id === id),
    [analyses]
  );

  return (
    <AuditContext.Provider
      value={{
        analyses,
        addAnalysis,
        deleteAnalysis,
        clearAnalyses,
        restoreDemoData,
        getAnalysisById,
        toasts,
        addToast,
        dismissToast,
      }}
    >
      {children}
    </AuditContext.Provider>
  );
}

export function useAudit() {
  const ctx = useContext(AuditContext);
  if (!ctx) {
    throw new Error("useAudit must be used within an AuditProvider");
  }
  return ctx;
}
