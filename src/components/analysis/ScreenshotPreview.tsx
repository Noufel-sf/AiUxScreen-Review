"use client";

import React, { useState } from "react";
import {
  Eye,
  EyeOff,
  Loader2,
  Maximize2,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { SEVERITY_META } from "@/lib/severity";
import { AuditIssue } from "@/types/audit";

interface ScreenshotPreviewProps {
  imageUrl: string;
  imageAlt: string;
  issues?: AuditIssue[];
  selectedIssueId?: string | null;
  onSelectIssue?: (issueId: string) => void;
  isAnalyzing?: boolean;
}

const ZOOM_STEPS = [50, 75, 100, 125, 150];

export function ScreenshotPreview({
  imageUrl,
  imageAlt,
  issues = [],
  selectedIssueId = null,
  onSelectIssue,
  isAnalyzing = false,
}: ScreenshotPreviewProps) {
  const [zoom, setZoom] = useState<number>(100);
  const [showMarkers, setShowMarkers] = useState<boolean>(true);

  const handleZoomOut = () => {
    const idx = ZOOM_STEPS.indexOf(zoom);
    if (idx > 0) setZoom(ZOOM_STEPS[idx - 1]);
  };

  const handleZoomIn = () => {
    const idx = ZOOM_STEPS.indexOf(zoom);
    if (idx < ZOOM_STEPS.length - 1) setZoom(ZOOM_STEPS[idx + 1]);
  };

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-[#E5E5E5] bg-white">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E5E5] bg-[#FAFAFA] px-3.5 py-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleZoomOut}
            disabled={zoom <= ZOOM_STEPS[0]}
            aria-label="Zoom out"
            className="rounded-md p-1.5 text-[#737373] hover:bg-neutral-200/60 hover:text-[#171717] disabled:opacity-40 disabled:pointer-events-none transition-colors"
          >
            <ZoomOut className="h-3.5 w-3.5" />
          </button>
          <span className="min-w-[3.25rem] text-center font-mono text-xs font-medium text-[#171717]">
            {zoom}%
          </span>
          <button
            type="button"
            onClick={handleZoomIn}
            disabled={zoom >= ZOOM_STEPS[ZOOM_STEPS.length - 1]}
            aria-label="Zoom in"
            className="rounded-md p-1.5 text-[#737373] hover:bg-neutral-200/60 hover:text-[#171717] disabled:opacity-40 disabled:pointer-events-none transition-colors"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>
          {zoom !== 100 && (
            <button
              type="button"
              onClick={() => setZoom(100)}
              aria-label="Reset zoom to 100%"
              className="ml-1 inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium text-[#737373] hover:bg-neutral-200/60 hover:text-[#171717] transition-colors"
            >
              <Maximize2 className="h-3 w-3" />
              Reset
            </button>
          )}
        </div>

        {issues.length > 0 && (
          <button
            type="button"
            onClick={() => setShowMarkers((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#E5E5E5] bg-white px-2.5 py-1 text-xs font-medium text-[#171717] hover:bg-neutral-50 transition-colors"
          >
            {showMarkers ? (
              <>
                <EyeOff className="h-3.5 w-3.5 text-[#737373]" />
                <span>Hide markers</span>
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5 text-[#737373]" />
                <span>Show markers ({issues.length})</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* Canvas Container */}
      <div className="relative flex-1 overflow-auto bg-[#F5F5F5] p-4 sm:p-6 min-h-[380px] max-h-[72vh] flex items-start justify-center">
        <div
          className="relative inline-block transition-all duration-150 ease-out shadow-sm rounded-lg overflow-hidden border border-[#E5E5E5] bg-white"
          style={{
            width: `${zoom}%`,
            maxWidth: zoom === 100 ? "100%" : "none",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageUrl}
            alt={imageAlt}
            className="block w-full h-auto select-none"
          />

          {/* Issue Markers */}
          {showMarkers &&
            !isAnalyzing &&
            issues.map((issue) => {
              const meta = SEVERITY_META[issue.severity];
              const isSelected = selectedIssueId === issue.id;

              return (
                <button
                  key={issue.id}
                  type="button"
                  onClick={() => onSelectIssue?.(issue.id)}
                  aria-label={`Issue ${issue.number}: ${issue.title} (${meta.label})`}
                  aria-pressed={isSelected}
                  style={{
                    left: `${issue.marker.x}%`,
                    top: `${issue.marker.y}%`,
                  }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full font-mono text-xs font-semibold shadow-md transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                    meta.markerBg
                  } ${
                    isSelected
                      ? `scale-125 ring-4 ${meta.markerRing} z-20`
                      : "hover:scale-110 z-10 ring-2 ring-white"
                  }`}
                >
                  {issue.number}
                </button>
              );
            })}

          {/* Analyzing Overlay */}
          {isAnalyzing && (
            <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-white/85 backdrop-blur-[2px]">
              <div className="flex items-center gap-2.5 rounded-lg border border-[#E5E5E5] bg-white px-4 py-3 shadow-sm">
                <Loader2 className="h-4 w-4 animate-spin text-[#2563EB]" />
                <div className="text-left">
                  <p className="text-xs font-semibold text-[#171717]">
                    Analyzing interface hierarchy &amp; contrast...
                  </p>
                  <p className="text-[11px] text-[#737373]">
                    Inspecting typography, spacing, and accessibility
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
