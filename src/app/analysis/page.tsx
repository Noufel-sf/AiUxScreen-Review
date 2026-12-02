"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Loader2,
  RefreshCw,
  ScanSearch,
  Trash2,
} from "lucide-react";
import { ScreenshotPreview } from "@/components/analysis/ScreenshotPreview";
import { IssuesPanel } from "@/components/issues/IssuesPanel";
import { useAudit } from "@/components/providers/AuditProvider";
import { ScreenshotUpload } from "@/components/upload/ScreenshotUpload";
import {
  generateMockAnalysisForUpload,
  INITIAL_ANALYSES,
} from "@/data/mockAnalyses";
import { getScoreLabel } from "@/lib/severity";
import { AnalysisPlatform, AuditAnalysis } from "@/types/audit";

export default function NewAnalysisPage() {
  const { addAnalysis, addToast } = useAudit();

  const [draftImage, setDraftImage] = useState<{
    name: string;
    dataUrl: string;
  } | null>(null);
  const [analysisName, setAnalysisName] = useState("");
  const [platform, setPlatform] = useState<AnalysisPlatform>("Web");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [completedAnalysis, setCompletedAnalysis] =
    useState<AuditAnalysis | null>(null);
  const [selectedIssueId, setSelectedIssueId] = useState<string | null>(null);

  const handleFileSelected = (file: {
    name: string;
    size: number;
    dataUrl: string;
  }) => {
    const cleanTitle = file.name
      .replace(/\.[^/.]+$/, "")
      .replace(/[-_]+/g, " ");
    setDraftImage({ name: file.name, dataUrl: file.dataUrl });
    setAnalysisName(cleanTitle || "Untitled Interface");
    setCompletedAnalysis(null);
    setSelectedIssueId(null);
  };

  const handleUseSample = (sample: { name: string; imageUrl: string }) => {
    setDraftImage({ name: sample.name, dataUrl: sample.imageUrl });
    setAnalysisName(sample.name);
    if (sample.imageUrl.includes("mobile")) {
      setPlatform("Mobile");
    } else {
      setPlatform("Web");
    }
    setCompletedAnalysis(null);
    setSelectedIssueId(null);
    addToast("Sample loaded", `${sample.name} is ready to analyze.`, "info");
  };

  const handleReset = () => {
    setDraftImage(null);
    setAnalysisName("");
    setCompletedAnalysis(null);
    setSelectedIssueId(null);
    setIsAnalyzing(false);
  };

  const handleRunAnalysis = () => {
    if (!draftImage || isAnalyzing) return;
    setIsAnalyzing(true);
    setSelectedIssueId(null);

    setTimeout(() => {
      const matchedSample = INITIAL_ANALYSES.find(
        (a) => a.imageUrl === draftImage.dataUrl
      );

      const result: AuditAnalysis = matchedSample
        ? {
            ...matchedSample,
            id: `audit-${Date.now()}`,
            name: analysisName.trim() || matchedSample.name,
            createdAt: new Date().toISOString(),
            platform,
          }
        : generateMockAnalysisForUpload(
            analysisName.trim() || draftImage.name,
            draftImage.dataUrl,
            platform
          );

      addAnalysis(result);
      setCompletedAnalysis(result);
      setSelectedIssueId(result.issues[0]?.id ?? null);
      setIsAnalyzing(false);
      addToast(
        "Analysis complete",
        `Found ${result.issues.length} UI/UX issues (Score: ${result.score}/100).`,
        "success"
      );
    }, 1100);
  };

  const scoreMeta = completedAnalysis
    ? getScoreLabel(completedAnalysis.score)
    : null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#171717]">
            {completedAnalysis ? completedAnalysis.name : "New Analysis"}
          </h1>
          <p className="mt-1 text-sm text-[#737373]">
            {completedAnalysis
              ? "Inspect annotated markers on the left and review actionable UX fixes on the right."
              : "Upload an interface screenshot to inspect layout, typography, contrast, and usability."}
          </p>
        </div>

        {draftImage && (
          <div className="flex flex-wrap items-center gap-2.5">
            {completedAnalysis && scoreMeta && (
              <div
                className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium ${scoreMeta.bgClass} ${scoreMeta.colorClass}`}
              >
                <span>Design score</span>
                <span className="font-mono font-semibold">
                  {completedAnalysis.score}/100
                </span>
              </div>
            )}

            <button
              type="button"
              onClick={handleReset}
              disabled={isAnalyzing}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5E5] bg-white px-3 py-2 text-xs font-medium text-[#171717] hover:bg-neutral-50 disabled:opacity-50 transition-colors"
            >
              {completedAnalysis ? (
                <>
                  <RefreshCw className="h-3.5 w-3.5 text-[#737373]" />
                  <span>New screenshot</span>
                </>
              ) : (
                <>
                  <Trash2 className="h-3.5 w-3.5 text-[#737373]" />
                  <span>Remove</span>
                </>
              )}
            </button>

            {!completedAnalysis && (
              <button
                type="button"
                onClick={handleRunAnalysis}
                disabled={isAnalyzing}
                className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white shadow-xs hover:bg-[#1D4ED8] disabled:opacity-70 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Analyzing...</span>
                  </>
                ) : (
                  <>
                    <ScanSearch className="h-4 w-4" />
                    <span>Analyze Design</span>
                  </>
                )}
              </button>
            )}
          </div>
        )}
      </div>

      {/* Step 1: Upload Area */}
      {!draftImage && (
        <div className="mx-auto max-w-3xl pt-4">
          <ScreenshotUpload
            onFileSelected={handleFileSelected}
            onUseSample={handleUseSample}
          />
        </div>
      )}

      {/* Step 2: Pre-Analysis Controls + Preview */}
      {draftImage && !completedAnalysis && (
        <div className="space-y-5">
          {/* Configuration & Status Bar */}
          <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#E5E5E5] bg-white p-4 sm:grid-cols-12 sm:items-end">
            <div className="sm:col-span-6">
              <label
                htmlFor="analysis-name"
                className="block text-xs font-medium text-[#737373]"
              >
                Analysis name
              </label>
              <input
                id="analysis-name"
                type="text"
                value={analysisName}
                onChange={(e) => setAnalysisName(e.target.value)}
                placeholder="e.g., Checkout Flow v2"
                className="mt-1.5 w-full rounded-lg border border-[#E5E5E5] bg-[#FAFAFA] px-3 py-2 text-sm text-[#171717] focus:border-[#2563EB] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="sm:col-span-3">
              <label
                htmlFor="analysis-platform"
                className="block text-xs font-medium text-[#737373]"
              >
                Target platform
              </label>
              <select
                id="analysis-platform"
                value={platform}
                onChange={(e) =>
                  setPlatform(e.target.value as AnalysisPlatform)
                }
                className="mt-1.5 w-full rounded-lg border border-[#E5E5E5] bg-[#FAFAFA] px-3 py-2 text-sm text-[#171717] focus:border-[#2563EB] focus:bg-white focus:outline-none"
              >
                <option value="Web">Web</option>
                <option value="Mobile">Mobile</option>
                <option value="Tablet">Tablet</option>
              </select>
            </div>

            <div className="sm:col-span-3 flex items-center justify-between sm:justify-end gap-2 rounded-lg border border-[#E5E5E5] bg-[#FAFAFA] px-3 py-2">
              <span className="text-xs text-[#737373]">Status</span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#171717]">
                {isAnalyzing ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-[#2563EB]" />
                    Analyzing
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    Ready
                  </>
                )}
              </span>
            </div>
          </div>

          <ScreenshotPreview
            imageUrl={draftImage.dataUrl}
            imageAlt={analysisName || "Uploaded interface screenshot"}
            isAnalyzing={isAnalyzing}
          />
        </div>
      )}

      {/* Step 3: Two-Column Analysis Results */}
      {completedAnalysis && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7 lg:sticky lg:top-6">
            <ScreenshotPreview
              imageUrl={completedAnalysis.imageUrl}
              imageAlt={completedAnalysis.name}
              issues={completedAnalysis.issues}
              selectedIssueId={selectedIssueId}
              onSelectIssue={(id) => setSelectedIssueId(id)}
            />
          </div>
          <div className="lg:col-span-5">
            <IssuesPanel
              issues={completedAnalysis.issues}
              selectedIssueId={selectedIssueId}
              onSelectIssue={(id) => setSelectedIssueId(id)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
