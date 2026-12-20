import type { Locale, UserAttachmentPreview } from "@/types";
import type { Worker as TesseractWorker } from "tesseract.js";
import type { MobileNet } from "@tensorflow-models/mobilenet";

export const FILE_UPLOAD_LIMITS = {
  maxFiles: 5,
  maxFileSizeBytes: 10 * 1024 * 1024, // 10 MB
  minImageDimension: 400, // px
  blurVarianceThreshold: 65, // Laplacian variance heuristic
  allowedMimeTypes: [
    "image/jpeg",
    "image/png",
    "image/webp",
    "application/pdf",
  ],
  allowedExtensions: [".jpg", ".jpeg", ".png", ".webp", ".pdf"],
} as const;

export interface RejectedFileInfo {
  name: string;
  reason: string;
  level: "Level 1" | "Level 2";
  metricsLabel?: string;
  detectedMime?: string;
  aiPredictions?: { className: string; probability: number }[];
  ocrWordCount?: number;
  ocrKeywordsFound?: string[];
  ocrSnippet?: string;
  allowForceAttach?: boolean;
  rawFile?: File;
}

export interface FileValidationBatchResult {
  accepted: UserAttachmentPreview[];
  rejected: RejectedFileInfo[];
}

export type ValidationProgressCallback = (stage: {
  fileName: string;
  step: "file-type" | "canvas" | "mobilenet" | "ocr";
  message: string;
  percent?: number;
}) => void;

const DOCUMENT_FRIENDLY_CLASSES = [
  "menu",
  "envelope",
  "book jacket",
  "web site",
  "website",
  "screen",
  "monitor",
  "binder",
  "notebook",
  "crossword puzzle",
  "scoreboard",
  "desktop computer",
  "paper",
  "comic book",
  "packet",
  "television",
  "crt screen",
  "printer",
  "clipboard",
  "magazine",
  "newspaper",
  "receipt",
  "letter",
  "scoreboard",
  "street sign",
  "rule",
  "slide rule",
  "laptop",
  "oscilloscope",
  "cash machine",
  "hand-held computer",
  "cellular telephone",
  "digital clock",
  "rubber eraser",
  "ballpoint",
  "fountain pen",
  "whiteboard",
];

const BILLING_KEYWORDS = [
  "total",
  "subtotal",
  "sub-total",
  "amount",
  "amt",
  "rs",
  "inr",
  "rupee",
  "rupees",
  "gst",
  "cgst",
  "sgst",
  "igst",
  "tax",
  "bill",
  "invoice",
  "receipt",
  "quote",
  "quotation",
  "estimate",
  "proforma",
  "service",
  "servicing",
  "repair",
  "labour",
  "labor",
  "charge",
  "charges",
  "qty",
  "quantity",
  "rate",
  "price",
  "unit",
  "part",
  "parts",
  "warranty",
  "discount",
  "net",
  "payable",
  "paid",
  "balance",
  "advance",
  "cash",
  "upi",
  "date",
  "item",
  "description",
  "mrp",
  "hsn",
  "sac",
  "gas",
  "refill",
  "pcb",
  "compressor",
  "coil",
  "filter",
  "membrane",
  "motor",
  "drum",
  "battery",
  "display",
  "screen",
  "visit",
  "cleaning",
  "installation",
  "oil",
  "brake",
  "amc",
];

// Cached browser-only singletons so repeat uploads run fast without reloading weights
let cachedMobileNetPromise: Promise<MobileNet> | null = null;
let cachedOcrWorkerPromise: Promise<TesseractWorker> | null = null;

async function getMobileNetModel(): Promise<MobileNet> {
  if (!cachedMobileNetPromise) {
    cachedMobileNetPromise = (async () => {
      const tf = await import("@tensorflow/tfjs");
      await tf.ready();
      const mobilenet = await import("@tensorflow-models/mobilenet");
      return mobilenet.load({ version: 2, alpha: 1.0 });
    })();
    cachedMobileNetPromise.catch(() => {
      cachedMobileNetPromise = null;
    });
  }
  return cachedMobileNetPromise;
}

async function getOcrWorker(): Promise<TesseractWorker> {
  if (!cachedOcrWorkerPromise) {
    cachedOcrWorkerPromise = (async () => {
      const { createWorker } = await import("tesseract.js");
      return createWorker("eng");
    })();
    cachedOcrWorkerPromise.catch(() => {
      cachedOcrWorkerPromise = null;
    });
  }
  return cachedOcrWorkerPromise;
}

function getFileExtension(name: string): string {
  const idx = name.lastIndexOf(".");
  return idx >= 0 ? name.slice(idx).toLowerCase() : "";
}

function isDocumentFriendlyLabel(label: string): boolean {
  const lower = label.toLowerCase();
  return DOCUMENT_FRIENDLY_CLASSES.some((cls) => lower.includes(cls));
}

function extractBillingSignals(rawText: string) {
  const normalized = rawText.replace(/\s+/g, " ").trim();
  const lower = normalized.toLowerCase();

  // Alphanumeric words of length >= 2
  const words = lower.match(/[a-z0-9₹]{2,}/g) ?? [];
  const wordCount = words.length;

  // Number tokens that look like prices / quantities (e.g., 500, 3,200, 8000, 18%)
  const numbers = normalized.match(/(?:₹\s*)?\d{1,3}(?:,\d{2,3})+(?:\.\d{1,2})?|\b\d{2,7}(?:\.\d{1,2})?\b/g) ?? [];
  const uniqueKeywords = Array.from(
    new Set(
      BILLING_KEYWORDS.filter((kw) => {
        const regex = new RegExp(`\\b${kw}\\b`, "i");
        return regex.test(lower);
      })
    )
  );
  if (normalized.includes("₹") && !uniqueKeywords.includes("₹")) {
    uniqueKeywords.unshift("₹");
  }

  return {
    wordCount,
    numbersCount: numbers.length,
    keywordsFound: uniqueKeywords,
    snippet: normalized.slice(0, 160),
  };
}

interface CanvasMetrics {
  width: number;
  height: number;
  blurVariance: number;
  lightNeutralRatio: number;
  dominantBgRatio: number;
  colorfulRatio: number;
  textRowRatio: number;
  imageEl: HTMLImageElement;
}

async function loadImageAndCanvasMetrics(objectUrl: string): Promise<CanvasMetrics> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const width = img.naturalWidth;
        const height = img.naturalHeight;
        const maxSampleW = 360;
        const scale = width > maxSampleW ? maxSampleW / width : 1;
        const sw = Math.max(16, Math.round(width * scale));
        const sh = Math.max(16, Math.round(height * scale));

        const canvas = document.createElement("canvas");
        canvas.width = sw;
        canvas.height = sh;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) {
          resolve({
            width,
            height,
            blurVariance: 100,
            lightNeutralRatio: 0.5,
            dominantBgRatio: 0.5,
            colorfulRatio: 0.1,
            textRowRatio: 0.1,
            imageEl: img,
          });
          return;
        }
        ctx.drawImage(img, 0, 0, sw, sh);
        const data = ctx.getImageData(0, 0, sw, sh).data;
        const totalPx = sw * sh;
        const gray = new Float32Array(totalPx);
        const colorBins = new Map<number, number>();
        let lightNeutralCount = 0;
        let colorfulCount = 0;

        for (let i = 0; i < totalPx; i++) {
          const offset = i * 4;
          const r = data[offset];
          const g = data[offset + 1];
          const b = data[offset + 2];
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          gray[i] = lum;
          const maxC = Math.max(r, g, b);
          const minC = Math.min(r, g, b);
          const sat = maxC === 0 ? 0 : (maxC - minC) / maxC;
          if (lum >= 158 && sat <= 0.26) lightNeutralCount++;
          if (sat >= 0.3 && maxC >= 40 && lum <= 238) colorfulCount++;
          const key = (Math.floor(r / 24) << 8) | (Math.floor(g / 24) << 4) | Math.floor(b / 24);
          colorBins.set(key, (colorBins.get(key) ?? 0) + 1);
        }

        const sortedBins = Array.from(colorBins.values()).sort((a, b) => b - a);
        const dominantBgRatio = ((sortedBins[0] ?? 0) + (sortedBins[1] ?? 0) * 0.5) / totalPx;

        let lapSum = 0;
        let lapSumSq = 0;
        let lapCount = 0;
        for (let y = 1; y < sh - 1; y++) {
          for (let x = 1; x < sw - 1; x++) {
            const idx = y * sw + x;
            const lap =
              -4 * gray[idx] +
              gray[idx - 1] +
              gray[idx + 1] +
              gray[idx - sw] +
              gray[idx + sw];
            lapSum += lap;
            lapSumSq += lap * lap;
            lapCount++;
          }
        }
        const lapMean = lapCount > 0 ? lapSum / lapCount : 0;
        const blurVariance =
          lapCount > 0 ? Math.round(Math.max(0, lapSumSq / lapCount - lapMean * lapMean)) : 0;

        let textLikeRows = 0;
        for (let y = 2; y < sh - 2; y++) {
          let transitions = 0;
          const rowStart = y * sw;
          for (let x = 2; x < sw - 2; x += 2) {
            if (Math.abs(gray[rowStart + x] - gray[rowStart + x - 2]) > 42) transitions++;
          }
          if (transitions >= 5 && transitions <= Math.max(85, sw * 0.42)) textLikeRows++;
        }

        resolve({
          width,
          height,
          blurVariance,
          lightNeutralRatio: lightNeutralCount / totalPx,
          dominantBgRatio,
          colorfulRatio: colorfulCount / totalPx,
          textRowRatio: textLikeRows / Math.max(1, sh - 4),
          imageEl: img,
        });
      } catch {
        reject(new Error("CANVAS_ERROR"));
      }
    };
    img.onerror = () => reject(new Error("CORRUPT_IMAGE"));
    img.src = objectUrl;
  });
}

export async function validateAttachmentBatch(
  incomingFiles: File[],
  existingFiles: UserAttachmentPreview[],
  locale: Locale,
  options?: {
    forceBypassDocumentCheck?: boolean;
    onProgress?: ValidationProgressCallback;
  }
): Promise<FileValidationBatchResult> {
  const accepted: UserAttachmentPreview[] = [];
  const rejected: RejectedFileInfo[] = [];
  const remainingSlots = Math.max(0, FILE_UPLOAD_LIMITS.maxFiles - existingFiles.length);

  for (let i = 0; i < incomingFiles.length; i++) {
    const file = incomingFiles[i];

    // ─── LEVEL 1: Basic Guards ───────────────────────────────────────
    if (accepted.length >= remainingSlots) {
      rejected.push({
        name: file.name,
        level: "Level 1",
        reason:
          locale === "hi"
            ? `अधिकतम ${FILE_UPLOAD_LIMITS.maxFiles} फ़ाइलें ही जोड़ी जा सकती हैं।`
            : `Maximum ${FILE_UPLOAD_LIMITS.maxFiles} files allowed per request.`,
      });
      continue;
    }

    if (file.size === 0) {
      rejected.push({
        name: file.name,
        level: "Level 1",
        reason: locale === "hi" ? "फ़ाइल खाली (0 bytes) है।" : "File is empty (0 bytes).",
      });
      continue;
    }

    if (file.size > FILE_UPLOAD_LIMITS.maxFileSizeBytes) {
      rejected.push({
        name: file.name,
        level: "Level 1",
        reason:
          locale === "hi"
            ? "फ़ाइल 10 MB से बड़ी है। कृपया छोटी फ़ाइल चुनें।"
            : "File exceeds 10 MB limit. Please upload a smaller copy.",
      });
      continue;
    }

    const ext = getFileExtension(file.name);
    if (!(FILE_UPLOAD_LIMITS.allowedExtensions as readonly string[]).includes(ext)) {
      rejected.push({
        name: file.name,
        level: "Level 1",
        reason:
          locale === "hi"
            ? "केवल JPG, PNG, WebP या PDF फ़ाइल स्वीकार्य हैं।"
            : "Only JPG, PNG, WebP images or PDF documents are allowed.",
      });
      continue;
    }

    const isDuplicate = [...existingFiles, ...accepted].some(
      (f) => f.name === file.name && f.size === file.size && f.lastModified === file.lastModified
    );
    if (isDuplicate) {
      rejected.push({
        name: file.name,
        level: "Level 1",
        reason:
          locale === "hi"
            ? "यह फ़ाइल पहले ही जोड़ी जा चुकी है (डुप्लीकेट)।"
            : "This file is already attached (duplicate).",
      });
      continue;
    }

    // ─── LEVEL 2A: Real file-type binary inspection ──────────────────
    options?.onProgress?.({
      fileName: file.name,
      step: "file-type",
      message:
        locale === "hi"
          ? "1/3 · file-type से असली बाइनरी फ़ॉर्मैट जाँच रहे हैं..."
          : "1/3 · Identifying actual binary file format (file-type)...",
      percent: 15,
    });

    let detectedMime = "";
    let detectedExt = "";
    try {
      const { fileTypeFromBlob } = await import("file-type");
      const detected = await fileTypeFromBlob(file);
      if (detected) {
        detectedMime = detected.mime;
        detectedExt = detected.ext;
      }
    } catch {
      detectedMime = "";
      detectedExt = "";
    }

    if (
      !detectedMime ||
      !(FILE_UPLOAD_LIMITS.allowedMimeTypes as readonly string[]).includes(detectedMime)
    ) {
      rejected.push({
        name: file.name,
        level: "Level 2",
        detectedMime: detectedMime || "unknown/unrecognized",
        reason:
          locale === "hi"
            ? `file-type जाँच फ़ेल: असली फ़ाइल प्रकार (${detectedMime || "अज्ञात"}) स्वीकार्य JPG/PNG/WebP/PDF नहीं है।`
            : `file-type check failed: actual binary type (${detectedMime || "unknown"}) is not a valid JPG, PNG, WebP, or PDF.`,
      });
      continue;
    }

    const expectsPdf = ext === ".pdf";
    const isPdf = detectedMime === "application/pdf";
    if (expectsPdf !== isPdf) {
      rejected.push({
        name: file.name,
        level: "Level 2",
        detectedMime,
        reason:
          locale === "hi"
            ? `फ़ाइल नाम (${ext}) और असली बाइनरी फ़ॉर्मैट (${detectedMime}) मेल नहीं खाते।`
            : `Extension (${ext}) does not match actual binary format (${detectedMime}).`,
      });
      continue;
    }

    const warnings: string[] = [];
    const checksPassed: string[] = [
      `file-type: ${detectedMime} (.${detectedExt})`,
    ];

    if (isPdf) {
      const pdfSample = await file.slice(0, Math.min(file.size, 65536)).text();
      if (file.size < 800 || (!pdfSample.includes("/Type") && !pdfSample.includes("obj"))) {
        warnings.push(
          locale === "hi"
            ? "यह PDF बहुत छोटी या अधूरी लग रही है — कृपया जाँचें कि पूरा बिल दिख रहा है।"
            : "This PDF looks unusually small — please verify all quotation pages are included."
        );
      } else {
        checksPassed.push("PDF header & object structure verified");
      }

      accepted.push({
        id: `${file.name}-${Date.now()}-${Math.random()}`,
        name: file.name,
        size: file.size,
        type: detectedMime,
        lastModified: file.lastModified,
        validationStatus: warnings.length > 0 ? "warning" : "verified",
        signatureLabel: detectedExt.toUpperCase(),
        detectedMime,
        metricsLabel: "file-type verified PDF · Text review by human advisor (Level 3)",
        warnings,
        checksPassed,
      });
      continue;
    }

    // ─── LEVEL 2B: Decode Image & Sharpness Check ────────────────────
    const previewUrl = URL.createObjectURL(file);
    let canvasMetrics: CanvasMetrics;
    try {
      options?.onProgress?.({
        fileName: file.name,
        step: "canvas",
        message:
          locale === "hi"
            ? "इमेज रेज़ॉल्यूशन और स्पष्टता जाँच रहे हैं..."
            : "Checking image resolution & sharpness...",
        percent: 30,
      });
      canvasMetrics = await loadImageAndCanvasMetrics(previewUrl);
    } catch {
      URL.revokeObjectURL(previewUrl);
      rejected.push({
        name: file.name,
        level: "Level 2",
        detectedMime,
        reason:
          locale === "hi"
            ? "इमेज डिकोड नहीं हो सकी (खराब या अधूरी फ़ाइल)।"
            : "Image could not be decoded (corrupted or truncated file).",
      });
      continue;
    }

    const resolutionLabel = `${canvasMetrics.width}×${canvasMetrics.height}px`;

    // ─── LEVEL 2C: TensorFlow.js MobileNet Classification ────────────
    let aiPredictions: { className: string; probability: number }[] = [];
    let mobileNetLoaded = false;
    try {
      options?.onProgress?.({
        fileName: file.name,
        step: "mobilenet",
        message:
          locale === "hi"
            ? "2/3 · TensorFlow.js MobileNet से इमेज पहचान रहे हैं (पहली बार कुछ सेकंड लग सकते हैं)..."
            : "2/3 · Classifying image with TensorFlow.js MobileNet (first load downloads model)...",
        percent: 52,
      });
      const model = await getMobileNetModel();
      const preds = await model.classify(canvasMetrics.imageEl, 4);
      aiPredictions = preds.map((p) => ({
        className: p.className,
        probability: p.probability,
      }));
      mobileNetLoaded = true;
      checksPassed.push(
        `MobileNet: ${aiPredictions
          .slice(0, 2)
          .map((p) => `${p.className} ${Math.round(p.probability * 100)}%`)
          .join(", ")}`
      );
    } catch {
      warnings.push(
        locale === "hi"
          ? "TensorFlow.js मॉडल लोड नहीं हो सका (नेटवर्क/ब्लॉक)। बाकी जाँचें जारी रखी गईं।"
          : "TensorFlow.js MobileNet model could not load (network/offline). Proceeding with OCR & pixel checks."
      );
    }

    // ─── LEVEL 2D: Tesseract.js In-Browser OCR Text Reading ──────────
    let ocrWordCount = 0;
    let ocrNumbersFound = 0;
    let ocrKeywordsFound: string[] = [];
    let ocrSnippet = "";
    let ocrLoaded = false;

    try {
      options?.onProgress?.({
        fileName: file.name,
        step: "ocr",
        message:
          locale === "hi"
            ? "3/3 · Tesseract.js से इमेज के अंदर का टेक्स्ट पढ़ रहे हैं..."
            : "3/3 · Reading text inside image using Tesseract.js OCR...",
        percent: 78,
      });
      const worker = await getOcrWorker();
      const { data } = await worker.recognize(previewUrl);
      const signals = extractBillingSignals(data.text ?? "");
      ocrWordCount = signals.wordCount;
      ocrNumbersFound = signals.numbersCount;
      ocrKeywordsFound = signals.keywordsFound;
      ocrSnippet = signals.snippet;
      ocrLoaded = true;
      checksPassed.push(
        `Tesseract OCR: ${ocrWordCount} words · ${ocrKeywordsFound.length} bill keywords · ${ocrNumbersFound} numbers`
      );
    } catch {
      warnings.push(
        locale === "hi"
          ? "Tesseract OCR लोड नहीं हो सका (नेटवर्क/ब्लॉक)। बाकी जाँचें जारी रखी गईं।"
          : "Tesseract OCR could not load (network/offline). Proceeding with AI & pixel checks."
      );
    }

    // ─── COMBINED LEVEL 2 VERDICT ────────────────────────────────────
    const topPred = aiPredictions[0];
    const topIsDocFriendly = topPred ? isDocumentFriendlyLabel(topPred.className) : false;
    const aiStronglyNonDoc =
      mobileNetLoaded && !!topPred && !topIsDocFriendly && topPred.probability >= 0.22;

    const canvasStronglyPhoto =
      canvasMetrics.colorfulRatio > 0.26 && canvasMetrics.lightNeutralRatio < 0.45;
    const canvasNoPaper =
      canvasMetrics.lightNeutralRatio < 0.25 && canvasMetrics.dominantBgRatio < 0.3;

    const hasStrongBillText =
      ocrKeywordsFound.length >= 2 ||
      (ocrKeywordsFound.length >= 1 && ocrNumbersFound >= 1) ||
      (ocrWordCount >= 12 && ocrNumbersFound >= 3);

    const hasMinimalReadableText = ocrWordCount >= 5;

    const likelyRandomPhoto =
      (ocrLoaded && !hasMinimalReadableText && !hasStrongBillText) ||
      (aiStronglyNonDoc && !hasStrongBillText) ||
      ((canvasStronglyPhoto || canvasNoPaper) && ocrKeywordsFound.length < 2);

    const aiSummary = topPred
      ? `${topPred.className} (${Math.round(topPred.probability * 100)}%)`
      : "Model unavailable";

    const bgPct = Math.round(
      Math.max(canvasMetrics.lightNeutralRatio, canvasMetrics.dominantBgRatio) * 100
    );
    const metricsLabel = [
      `AI: ${aiSummary}`,
      ocrLoaded ? `OCR: ${ocrWordCount}w, ${ocrKeywordsFound.length} kw` : "OCR: offline",
      `Bg ${bgPct}%`,
      `Sharpness ${canvasMetrics.blurVariance}`,
    ].join(" · ");

    if (likelyRandomPhoto && !options?.forceBypassDocumentCheck) {
      URL.revokeObjectURL(previewUrl);
      const reasons: string[] = [];
      if (aiStronglyNonDoc && topPred) {
        reasons.push(
          locale === "hi"
            ? `AI ने इसे "${topPred.className}" (${Math.round(topPred.probability * 100)}%) पहचाना`
            : `AI classified this as "${topPred.className}" (${Math.round(topPred.probability * 100)}%)`
        );
      }
      if (ocrLoaded && ocrWordCount < 5) {
        reasons.push(
          locale === "hi"
            ? `OCR को केवल ${ocrWordCount} पढ़ने योग्य शब्द मिले`
            : `OCR found only ${ocrWordCount} readable words`
        );
      } else if (ocrLoaded && ocrKeywordsFound.length === 0) {
        reasons.push(
          locale === "hi"
            ? "कोई बिल/कोटेशन शब्द (total, gst, rs, bill, qty आदि) नहीं मिले"
            : "No billing/quotation keywords (total, gst, rs, bill, qty, etc.) found"
        );
      }
      if (canvasStronglyPhoto) {
        reasons.push(
          locale === "hi"
            ? `रंगीन फ़ोटो बैकग्राउंड (${Math.round(canvasMetrics.colorfulRatio * 100)}% vibrant)`
            : `Colorful non-paper photo (${Math.round(canvasMetrics.colorfulRatio * 100)}% vibrant)`
        );
      }

      rejected.push({
        name: file.name,
        level: "Level 2",
        detectedMime,
        metricsLabel,
        aiPredictions,
        ocrWordCount,
        ocrKeywordsFound,
        ocrSnippet,
        allowForceAttach: true,
        rawFile: file,
        reason:
          locale === "hi"
            ? `यह बिल/कोटेशन नहीं लग रहा — ${reasons.join(" · ")}. कृपया साफ़ बिल या estimate स्क्रीनशॉट अपलोड करें।`
            : `Does not look like a bill or quotation — ${reasons.join(" · ")}. Please upload a clear bill photo, screenshot, or PDF.`,
      });
      continue;
    }

    if (likelyRandomPhoto && options?.forceBypassDocumentCheck) {
      warnings.push(
        locale === "hi"
          ? "चेतावनी नज़रअंदाज़ करके जोड़ा गया — हमारे विशेषज्ञ (Level 3) इसे अलग से जाँचेंगे।"
          : "Attached via override — our human advisor (Level 3) will verify this file."
      );
    } else if (ocrLoaded && ocrKeywordsFound.length === 0) {
      warnings.push(
        locale === "hi"
          ? "टेक्स्ट पढ़ा गया, पर बिल/कीमत से जुड़े शब्द साफ नहीं मिले — सुनिश्चित करें कि पूरा कोटेशन दिख रहा है।"
          : "Text was detected, but no billing keywords (Total/GST/Rs/Qty) were clearly matched — check if full quote is visible."
      );
    }

    if (
      canvasMetrics.width < FILE_UPLOAD_LIMITS.minImageDimension ||
      canvasMetrics.height < FILE_UPLOAD_LIMITS.minImageDimension
    ) {
      warnings.push(
        locale === "hi"
          ? `कम रेज़ॉल्यूशन (${resolutionLabel}): बिल पढ़ना मुश्किल हो सकता है।`
          : `Low resolution (${resolutionLabel}): text may be hard to read.`
      );
    }

    if (canvasMetrics.blurVariance < FILE_UPLOAD_LIMITS.blurVarianceThreshold) {
      warnings.push(
        locale === "hi"
          ? "फ़ोटो धुँधली (blurry) लग रही है — बेहतर सलाह के लिए साफ़ फ़ोटो लें।"
          : "Photo appears blurry — a sharper photo helps the advisor verify line items."
      );
    }

    accepted.push({
      id: `${file.name}-${Date.now()}-${Math.random()}`,
      name: file.name,
      size: file.size,
      type: detectedMime,
      lastModified: file.lastModified,
      previewUrl,
      validationStatus: warnings.length > 0 ? "warning" : "verified",
      signatureLabel: detectedExt.toUpperCase(),
      detectedMime,
      resolutionLabel,
      blurScore: canvasMetrics.blurVariance,
      metricsLabel,
      aiPredictions,
      ocrWordCount,
      ocrKeywordsFound,
      ocrSnippet,
      ocrNumbersFound,
      warnings,
      checksPassed,
    });
  }

  return { accepted, rejected };
}
