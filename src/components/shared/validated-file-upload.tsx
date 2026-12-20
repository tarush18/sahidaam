"use client";

import React, { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  FileText,
  Loader2,
  Paperclip,
  ScanSearch,
  ShieldCheck,
  Sparkles,
  Trash2,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/hooks/use-locale";
import {
  FILE_UPLOAD_LIMITS,
  validateAttachmentBatch,
  type RejectedFileInfo,
} from "@/lib/file-validation";
import { formatFileSize } from "@/lib/format";
import type { UserAttachmentPreview } from "@/types";

interface ValidatedFileUploadProps {
  attachments: UserAttachmentPreview[];
  onAdd: (files: UserAttachmentPreview[]) => void;
  onRemove: (id: string) => void;
  title?: string;
  subtitle?: string;
}

export function ValidatedFileUpload({
  attachments,
  onAdd,
  onRemove,
  title,
  subtitle,
}: ValidatedFileUploadProps) {
  const { locale } = useLocale();
  const [validating, setValidating] = useState(false);
  const [progressText, setProgressText] = useState("");
  const [progressPct, setProgressPct] = useState(0);
  const [rejected, setRejected] = useState<RejectedFileInfo[]>([]);

  const handleSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";
    if (!files.length) return;

    setValidating(true);
    setProgressPct(5);
    setProgressText(
      locale === "hi" ? "फ़ाइल जाँच शुरू हो रही है..." : "Starting validation..."
    );
    setRejected([]);
    try {
      const result = await validateAttachmentBatch(files, attachments, locale, {
        onProgress: (stage) => {
          setProgressText(`${stage.fileName}: ${stage.message}`);
          setProgressPct(stage.percent ?? 50);
        },
      });
      if (result.accepted.length > 0) {
        onAdd(result.accepted);
        const warned = result.accepted.filter((f) => f.validationStatus === "warning").length;
        if (warned > 0) {
          toast.warning(
            locale === "hi"
              ? `${result.accepted.length} फ़ाइलें जुड़ीं (${warned} चेतावनी के साथ)।`
              : `${result.accepted.length} file(s) attached (${warned} with quality warning).`
          );
        } else {
          toast.success(
            locale === "hi"
              ? `${result.accepted.length} फ़ाइल(स) file-type, AI और OCR जाँच में पास हुईं।`
              : `${result.accepted.length} file(s) passed file-type, AI & OCR checks.`
          );
        }
      }
      if (result.rejected.length > 0) {
        setRejected(result.rejected);
        toast.error(
          locale === "hi"
            ? `${result.rejected.length} फ़ाइल(स) अस्वीकार हुईं।`
            : `${result.rejected.length} file(s) rejected by Level 2 check.`
        );
      }
    } finally {
      setValidating(false);
      setProgressText("");
      setProgressPct(0);
    }
  };

  const handleForceAttach = async (item: RejectedFileInfo) => {
    if (!item.rawFile) return;
    setValidating(true);
    setProgressText(
      locale === "hi"
        ? "चेतावनी के साथ फ़ाइल जोड़ रहे हैं..."
        : "Attaching file with override warning..."
    );
    setProgressPct(60);
    try {
      const result = await validateAttachmentBatch([item.rawFile], attachments, locale, {
        forceBypassDocumentCheck: true,
      });
      if (result.accepted.length > 0) {
        onAdd(result.accepted);
        setRejected((prev) => prev.filter((r) => r !== item));
        toast.warning(
          locale === "hi"
            ? "चेतावनी के साथ जोड़ा गया — विशेषज्ञ (Level 3) इसे अलग से जाँचेंगे।"
            : "Attached with warning — our human advisor (Level 3) will review it."
        );
      }
    } finally {
      setValidating(false);
      setProgressText("");
      setProgressPct(0);
    }
  };

  return (
    <div className="space-y-4">
      <label
        className={`flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed p-6 text-center transition-colors ${
          validating
            ? "border-[#11392F] bg-[#EAF6F0]"
            : "border-[#b5ccc0] bg-[#f4faf7] hover:border-[#11392F] cursor-pointer"
        }`}
      >
        {validating ? (
          <Loader2 className="h-6 w-6 animate-spin text-[#11392F]" />
        ) : (
          <Paperclip className="h-6 w-6 text-[#11392F]" />
        )}
        <span className="text-sm font-semibold text-[#11392F]">
          {validating
            ? locale === "hi"
              ? "AI + OCR जाँच चल रही है..."
              : "Running AI + OCR verification..."
            : title ??
              (locale === "hi"
                ? "बिल की फ़ोटो, स्क्रीनशॉट या PDF चुनें"
                : "Select bill photo, WhatsApp screenshot or PDF")}
        </span>
        <span className="text-xs text-[#54665f]">
          {subtitle ??
            (locale === "hi"
              ? `JPG, PNG, WebP, PDF · अधिकतम 10 MB · अधिकतम ${FILE_UPLOAD_LIMITS.maxFiles} फ़ाइलें`
              : `JPG, PNG, WebP, PDF · Max 10 MB each · Up to ${FILE_UPLOAD_LIMITS.maxFiles} files`)}
        </span>
        <div className="flex flex-wrap justify-center gap-1.5 pt-1">
          <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[10.5px] font-medium text-[#11392F] border border-[#d6e4dc]">
            <ShieldCheck className="h-3 w-3 shrink-0" />
            file-type
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[10.5px] font-medium text-[#11392F] border border-[#d6e4dc]">
            <Sparkles className="h-3 w-3 shrink-0" />
            TensorFlow.js MobileNet
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[10.5px] font-medium text-[#11392F] border border-[#d6e4dc]">
            <ScanSearch className="h-3 w-3 shrink-0" />
            Tesseract.js OCR
          </span>
        </div>
        <input
          type="file"
          multiple
          disabled={validating || attachments.length >= FILE_UPLOAD_LIMITS.maxFiles}
          accept=".jpg,.jpeg,.png,.webp,.pdf,image/jpeg,image/png,image/webp,application/pdf"
          onChange={handleSelect}
          className="sr-only"
        />
      </label>

      {/* Live Progress Bar */}
      {validating ? (
        <div className="rounded-xl border border-[#cde3d8] bg-[#EAF6F0] p-3.5 space-y-2">
          <p className="text-xs font-semibold text-[#11392F]">{progressText}</p>
          <div className="h-2 w-full overflow-hidden rounded-full bg-white">
            <div
              className="h-full rounded-full bg-[#11392F] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <p className="text-[10.5px] text-[#4c6159]">
            {locale === "hi"
              ? "पहली बार TensorFlow मॉडल और OCR डेटा डाउनलोड होने में 5–15 सेकंड लग सकते हैं; अगली फ़ाइल तेज़ होगी।"
              : "First check downloads MobileNet & OCR language data inside your browser (~5–15s); subsequent files are faster."}
          </p>
        </div>
      ) : null}

      {/* Rejected Errors with real AI + OCR evidence */}
      {rejected.length > 0 ? (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 space-y-3 text-xs text-red-900"
        >
          <p className="flex items-center gap-1.5 font-bold">
            <XCircle className="h-4 w-4 shrink-0" />
            {locale === "hi"
              ? "ये फ़ाइलें जाँच में अस्वीकार हुईं:"
              : "These files were rejected during validation:"}
          </p>
          <ul className="space-y-2.5">
            {rejected.map((r, i) => (
              <li
                key={`${r.name}-${i}`}
                className="rounded-lg border border-red-200/80 bg-white/90 p-3 space-y-2"
              >
                <p>
                  <strong>[{r.level}] {r.name}:</strong> {r.reason}
                </p>

                {r.detectedMime ? (
                  <p className="text-[11px] text-red-800/90">
                    <strong>file-type:</strong> {r.detectedMime}
                  </p>
                ) : null}

                {r.aiPredictions && r.aiPredictions.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {r.aiPredictions.slice(0, 3).map((p) => (
                      <span
                        key={p.className}
                        className="rounded-md bg-red-100 px-2 py-0.5 text-[10.5px] font-medium text-red-900"
                      >
                        AI: {p.className} ({Math.round(p.probability * 100)}%)
                      </span>
                    ))}
                  </div>
                ) : null}

                {r.ocrWordCount !== undefined ? (
                  <p className="text-[10.5px] text-red-800/85">
                    <strong>OCR:</strong> {r.ocrWordCount} words ·{" "}
                    {r.ocrKeywordsFound?.length ?? 0} billing keywords
                    {r.ocrSnippet ? ` — "${r.ocrSnippet.slice(0, 90)}"` : ""}
                  </p>
                ) : null}

                {r.allowForceAttach ? (
                  <div className="pt-1">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      className="h-7 border-red-300 text-[11px] text-red-900 hover:bg-red-100"
                      onClick={() => handleForceAttach(r)}
                    >
                      {locale === "hi"
                        ? "यह सच में बिल है — फिर भी जोड़ें"
                        : "This really is a bill — attach anyway"}
                    </Button>
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {/* Accepted Previews with full file-type + AI + OCR report */}
      {attachments.length > 0 ? (
        <div className="space-y-3">
          {attachments.map((file) => {
            const hasWarning = file.validationStatus === "warning";
            return (
              <div
                key={file.id}
                className={`rounded-xl border p-3.5 space-y-2.5 ${
                  hasWarning
                    ? "border-amber-200 bg-amber-50/60"
                    : "border-[#c4dfd1] bg-white"
                }`}
              >
                <div className="flex items-start gap-3">
                  {file.previewUrl ? (
                    <img
                      src={file.previewUrl}
                      alt={file.name}
                      className="h-12 w-12 shrink-0 rounded-lg object-cover border border-[#dce4de]"
                    />
                  ) : (
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#F7F1DF] text-[#11392F]">
                      <FileText className="h-5 w-5" />
                    </span>
                  )}

                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="truncate text-xs font-bold text-[#11392F] max-w-[180px] sm:max-w-xs">
                        {file.name}
                      </p>
                      <Badge
                        variant={hasWarning ? "amber" : "green"}
                        className="text-[10px] py-0.5 px-2"
                      >
                        {hasWarning ? (
                          <AlertTriangle className="h-2.5 w-2.5" />
                        ) : (
                          <CheckCircle2 className="h-2.5 w-2.5" />
                        )}
                        {hasWarning
                          ? locale === "hi"
                            ? "चेतावनी के साथ जुड़ा"
                            : "Needs Review"
                          : locale === "hi"
                          ? "AI + OCR सत्यापित (Level 2)"
                          : "AI + OCR Passed (Level 2)"}
                      </Badge>
                    </div>

                    <p className="text-[11px] text-[#54665f]">
                      {formatFileSize(file.size)}
                      {file.detectedMime ? ` · ${file.detectedMime}` : ""}
                      {file.resolutionLabel ? ` · ${file.resolutionLabel}` : ""}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRemove(file.id)}
                    aria-label={`Remove ${file.name}`}
                    className="rounded-lg p-1.5 text-red-700 hover:bg-red-50 cursor-pointer shrink-0"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                {/* AI Predictions */}
                {file.aiPredictions && file.aiPredictions.length > 0 ? (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[10.5px] font-semibold text-[#11392F]">MobileNet:</span>
                    {file.aiPredictions.slice(0, 3).map((p) => (
                      <span
                        key={p.className}
                        className="rounded-md bg-[#EAF6F0] px-2 py-0.5 text-[10.5px] font-medium text-[#11392F]"
                      >
                        {p.className} {Math.round(p.probability * 100)}%
                      </span>
                    ))}
                  </div>
                ) : null}

                {/* OCR Readout */}
                {file.ocrWordCount !== undefined ? (
                  <div className="rounded-lg border border-[#e3eae5] bg-[#f8fbf9] p-2.5 text-[11px] space-y-1 text-[#354b43]">
                    <p>
                      <strong className="text-[#11392F]">Tesseract OCR:</strong>{" "}
                      {file.ocrWordCount} words ·{" "}
                      {file.ocrNumbersFound ?? 0} numbers
                      {file.ocrKeywordsFound && file.ocrKeywordsFound.length > 0 ? (
                        <>
                          {" "}
                          · Keywords:{" "}
                          <span className="font-semibold text-[#11392F]">
                            {file.ocrKeywordsFound.slice(0, 6).join(", ")}
                          </span>
                        </>
                      ) : null}
                    </p>
                    {file.ocrSnippet ? (
                      <p className="italic text-[#54665f] line-clamp-2">
                        &ldquo;{file.ocrSnippet}&rdquo;
                      </p>
                    ) : null}
                  </div>
                ) : null}

                {file.warnings && file.warnings.length > 0 ? (
                  <ul className="space-y-0.5 text-[11px] text-amber-900">
                    {file.warnings.map((w, idx) => (
                      <li key={idx}>⚠ {w}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            );
          })}
        </div>
      ) : null}

      <p className="text-[11px] leading-relaxed text-[#5e726b]">
        {locale === "hi"
          ? "तीनों जाँचें (file-type, TensorFlow.js MobileNet और Tesseract.js OCR) सीधे आपके ब्राउज़र में चलती हैं — फ़ाइल कहीं अपलोड नहीं होती। अंतिम समीक्षा (Level 3) हमारे विशेषज्ञ करेंगे।"
          : "All three checks (file-type, TensorFlow.js MobileNet, and Tesseract.js OCR) run locally in your browser — nothing is uploaded to a server. Final verification (Level 3) is performed by our human advisor."}
      </p>
    </div>
  );
}
