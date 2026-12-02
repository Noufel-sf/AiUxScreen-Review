"use client";

import { useState } from "react";
import { RotateCcw, Trash2 } from "lucide-react";
import { useAudit } from "@/components/providers/AuditProvider";

export default function SettingsPage() {
  const { analyses, clearAnalyses, restoreDemoData, addToast } = useAudit();
  const [wcagLevel, setWcagLevel] = useState<"AA" | "AAA">("AA");
  const [defaultPlatform, setDefaultPlatform] = useState<"Web" | "Mobile">(
    "Web"
  );
  const [showMarkersByDefault, setShowMarkersByDefault] = useState(true);

  const handleSave = () => {
    addToast(
      "Preferences saved",
      `WCAG ${wcagLevel} and ${defaultPlatform} defaults applied.`,
      "success"
    );
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-[#171717]">
          Settings
        </h1>
        <p className="mt-1 text-sm text-[#737373]">
          Configure default audit heuristics and manage local session data.
        </p>
      </div>

      {/* Audit Preferences */}
      <section className="rounded-xl border border-[#E5E5E5] bg-white divide-y divide-[#E5E5E5]">
        <div className="p-5">
          <h2 className="text-sm font-semibold text-[#171717]">
            Audit heuristics
          </h2>
          <p className="mt-0.5 text-xs text-[#737373]">
            Customize how new interface screenshots are evaluated.
          </p>
        </div>

        <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-[#171717]">
              Accessibility contrast target
            </p>
            <p className="text-xs text-[#737373]">
              Minimum WCAG 2.1 contrast threshold used when flagging text.
            </p>
          </div>
          <div className="inline-flex rounded-lg border border-[#E5E5E5] bg-[#FAFAFA] p-1 self-start">
            {(["AA", "AAA"] as const).map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setWcagLevel(level)}
                className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                  wcagLevel === level
                    ? "bg-white text-[#171717] shadow-xs"
                    : "text-[#737373] hover:text-[#171717]"
                }`}
              >
                WCAG {level}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-[#171717]">
              Default target platform
            </p>
            <p className="text-xs text-[#737373]">
              Pre-selected device context for newly uploaded screenshots.
            </p>
          </div>
          <select
            value={defaultPlatform}
            onChange={(e) =>
              setDefaultPlatform(e.target.value as "Web" | "Mobile")
            }
            aria-label="Default target platform"
            className="rounded-lg border border-[#E5E5E5] bg-[#FAFAFA] px-3 py-1.5 text-xs font-medium text-[#171717] focus:border-[#2563EB] focus:outline-none self-start sm:self-auto"
          >
            <option value="Web">Web</option>
            <option value="Mobile">Mobile</option>
          </select>
        </div>

        <div className="flex items-center justify-between gap-4 p-5">
          <div>
            <p className="text-sm font-medium text-[#171717]">
              Show issue markers by default
            </p>
            <p className="text-xs text-[#737373]">
              Display numbered severity pins over the screenshot after analysis.
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={showMarkersByDefault}
            onClick={() => setShowMarkersByDefault((prev) => !prev)}
            className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
              showMarkersByDefault ? "bg-[#2563EB]" : "bg-neutral-300"
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-xs transition-transform ${
                showMarkersByDefault ? "translate-x-4" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        <div className="flex justify-end bg-[#FAFAFA] px-5 py-3 rounded-b-xl">
          <button
            type="button"
            onClick={handleSave}
            className="rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white hover:bg-[#1D4ED8] transition-colors"
          >
            Save preferences
          </button>
        </div>
      </section>

      {/* Demo Data Management */}
      <section className="rounded-xl border border-[#E5E5E5] bg-white divide-y divide-[#E5E5E5]">
        <div className="p-5">
          <h2 className="text-sm font-semibold text-[#171717]">
            Workspace data
          </h2>
          <p className="mt-0.5 text-xs text-[#737373]">
            Manage mock analyses in your current session ({analyses.length}{" "}
            active).
          </p>
        </div>

        <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-[#171717]">
              Restore sample audits
            </p>
            <p className="text-xs text-[#737373]">
              Reload the default Web and Mobile UI/UX audit examples.
            </p>
          </div>
          <button
            type="button"
            onClick={restoreDemoData}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5E5] bg-white px-3 py-1.5 text-xs font-medium text-[#171717] hover:bg-neutral-50 transition-colors self-start sm:self-auto"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#737373]" />
            <span>Restore samples</span>
          </button>
        </div>

        <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-[#171717]">
              Clear all analyses
            </p>
            <p className="text-xs text-[#737373]">
              Remove all audits from the dashboard and history to preview empty
              states.
            </p>
          </div>
          <button
            type="button"
            onClick={clearAnalyses}
            disabled={analyses.length === 0}
            className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-100 disabled:opacity-40 disabled:pointer-events-none transition-colors self-start sm:self-auto"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Clear history</span>
          </button>
        </div>
      </section>
    </div>
  );
}
