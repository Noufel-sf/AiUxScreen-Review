"use client";

import React, { useCallback, useRef, useState } from "react";
import { AlertCircle, FileImage, Upload } from "lucide-react";
import { useAudit } from "@/components/providers/AuditProvider";

const ACCEPTED_MIME_TYPES = [
  "image/png",
  "image/jpeg",
  "image/jpg",
  "image/webp",
];
const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

interface ScreenshotUploadProps {
  onFileSelected: (file: {
    name: string;
    size: number;
    dataUrl: string;
  }) => void;
  onUseSample?: (sample: { name: string; imageUrl: string }) => void;
}

const SAMPLE_SCREENS = [
  { name: "AcmePay Checkout", imageUrl: "/mockups/fintech-checkout.svg" },
  { name: "MetricFlow Analytics", imageUrl: "/mockups/saas-analytics.svg" },
  { name: "HabitTrack Mobile", imageUrl: "/mockups/mobile-onboarding.svg" },
];

export function ScreenshotUpload({
  onFileSelected,
  onUseSample,
}: ScreenshotUploadProps) {
  const { addToast } = useAudit();
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validateAndReadFile = useCallback(
    (file: File) => {
      setError(null);

      if (!ACCEPTED_MIME_TYPES.includes(file.type)) {
        const msg =
          "Unsupported file format. Please upload a PNG, JPG, JPEG, or WEBP image.";
        setError(msg);
        addToast("Invalid file type", msg, "error");
        return;
      }

      if (file.size > MAX_FILE_SIZE_BYTES) {
        const msg = `File is too large (${(file.size / (1024 * 1024)).toFixed(
          1
        )} MB). Maximum allowed size is 10 MB.`;
        setError(msg);
        addToast("File exceeds 10 MB limit", msg, "error");
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          onFileSelected({
            name: file.name,
            size: file.size,
            dataUrl: reader.result,
          });
          addToast(
            "Screenshot loaded",
            `${file.name} is ready for UI/UX analysis.`,
            "success"
          );
        }
      };
      reader.onerror = () => {
        const msg = "Could not read the selected image file. Please try again.";
        setError(msg);
        addToast("Upload failed", msg, "error");
      };
      reader.readAsDataURL(file);
    },
    [addToast, onFileSelected]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);

      const file = e.dataTransfer.files?.[0];
      if (file) {
        validateAndReadFile(file);
      }
    },
    [validateAndReadFile]
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      validateAndReadFile(file);
    }
    e.target.value = "";
  };

  return (
    <div className="space-y-4">
      <div
        role="button"
        tabIndex={0}
        aria-label="Upload interface screenshot"
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          setIsDragging(false);
        }}
        onDrop={handleDrop}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-14 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
          isDragging
            ? "border-[#2563EB] bg-blue-50/50"
            : "border-[#D4D4D4] bg-white hover:border-neutral-400 hover:bg-neutral-50/50"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".png,.jpg,.jpeg,.webp,image/png,image/jpeg,image/webp"
          onChange={handleChange}
          className="sr-only"
          aria-hidden="true"
        />

        <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#E5E5E5] bg-[#FAFAFA] text-[#171717]">
          <Upload className="h-5 w-5" />
        </div>

        <p className="mt-4 text-sm font-semibold text-[#171717]">
          Drop your interface screenshot here, or{" "}
          <span className="text-[#2563EB]">browse files</span>
        </p>
        <p className="mt-1.5 text-xs text-[#737373]">
          Supports PNG, JPG, JPEG, and WEBP up to 10 MB
        </p>

        {error && (
          <div
            role="alert"
            className="mt-4 inline-flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Quick sample screens */}
      {onUseSample && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E5E5E5] bg-white px-4 py-3">
          <span className="flex items-center gap-2 text-xs font-medium text-[#737373]">
            <FileImage className="h-3.5 w-3.5" />
            Or try with a sample interface:
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {SAMPLE_SCREENS.map((sample) => (
              <button
                key={sample.name}
                type="button"
                onClick={() => onUseSample(sample)}
                className="rounded-md border border-[#E5E5E5] bg-[#FAFAFA] px-2.5 py-1 text-xs font-medium text-[#171717] hover:bg-neutral-100 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                {sample.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
