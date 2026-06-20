"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ImageUp, PenLine, Upload } from "lucide-react";
import { cn } from "@/lib/utils";

type SignMode = "draw" | "import";

interface SignaturePadProps {
  onSignedChange?: (signed: boolean) => void;
}

interface StrokePoint {
  x: number;
  y: number;
  pressure: number;
  time: number;
}

const ACCEPTED_TYPES = ["image/png", "image/jpeg", "image/jpg", "image/webp"];
const INK_COLOR = "#152a45";
const PAPER_COLOR = "#faf7f2";
const BASE_LINE_Y_OFFSET = 36;

const PEN_CURSOR_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5a2.121 2.121 0 0 1 3-3z" fill="white" stroke="#1e3a5f" stroke-width="1.75" stroke-linejoin="round"/><path d="M15 5l4 4" stroke="#1e3a5f" stroke-width="1.75" stroke-linecap="round"/></svg>`;
const PEN_CURSOR = `url("data:image/svg+xml,${encodeURIComponent(PEN_CURSOR_SVG)}") 4 22, crosshair`;

function getStrokeWidth(pressure: number, velocity: number): number {
  const pressureFactor = pressure > 0 ? 0.4 + pressure * 1.1 : 0.75;
  const velocityFactor = Math.max(0.3, Math.min(1.15, 1.2 - velocity / 28));
  return 1.8 * pressureFactor * velocityFactor;
}

function drawPaperBackground(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  dpr: number
) {
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = PAPER_COLOR;
  ctx.fillRect(0, 0, width * dpr, height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const lineY = height - BASE_LINE_Y_OFFSET;

  ctx.strokeStyle = "#c9c0b3";
  ctx.lineWidth = 1;
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.moveTo(20, lineY);
  ctx.lineTo(width - 20, lineY);
  ctx.stroke();

  ctx.strokeStyle = "#ddd6cb";
  ctx.setLineDash([3, 5]);
  ctx.beginPath();
  ctx.moveTo(20, lineY + 14);
  ctx.lineTo(width - 20, lineY + 14);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = "#b8aea0";
  ctx.font = "10px system-ui, sans-serif";
  ctx.fillText("×", 16, lineY + 4);

  ctx.restore();
}

function stampInk(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number
) {
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
  gradient.addColorStop(0, INK_COLOR);
  gradient.addColorStop(0.65, "rgba(21, 42, 69, 0.92)");
  gradient.addColorStop(1, "rgba(21, 42, 69, 0.15)");

  ctx.beginPath();
  ctx.fillStyle = gradient;
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

function drawInkSegment(
  ctx: CanvasRenderingContext2D,
  from: StrokePoint,
  to: StrokePoint,
  widthFrom: number,
  widthTo: number
) {
  const dist = Math.hypot(to.x - from.x, to.y - from.y);
  const steps = Math.max(1, Math.ceil(dist / 1.2));

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = from.x + (to.x - from.x) * t;
    const y = from.y + (to.y - from.y) * t;
    const w = widthFrom + (widthTo - widthFrom) * t;
    stampInk(ctx, x, y, w / 2);
  }
}

export function SignaturePad({ onSignedChange }: SignaturePadProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const drawing = useRef(false);
  const hasSigned = useRef(false);
  const strokeRef = useRef<{ last: StrokePoint | null; lastWidth: number }>({
    last: null,
    lastWidth: 2.5,
  });

  const [mode, setMode] = useState<SignMode>("draw");
  const [signed, setSigned] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);
  const [importedName, setImportedName] = useState<string | null>(null);
  const [importError, setImportError] = useState("");

  const paintPaper = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return null;

    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    canvas.width = Math.floor(rect.width * dpr);
    canvas.height = Math.floor(rect.height * dpr);

    const ctx = canvas.getContext("2d", { willReadFrequently: false });
    if (!ctx) return null;

    drawPaperBackground(ctx, rect.width, rect.height, dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    return { ctx, rect, dpr };
  }, []);

  useEffect(() => {
    paintPaper();
    const onResize = () => {
      if (!hasSigned.current) paintPaper();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [paintPaper]);

  const markSigned = () => {
    if (hasSigned.current) return;
    hasSigned.current = true;
    setSigned(true);
    onSignedChange?.(true);
  };

  const clearSignature = () => {
    paintPaper();
    drawing.current = false;
    strokeRef.current = { last: null, lastWidth: 2.5 };
    hasSigned.current = false;
    setSigned(false);
    setIsDrawing(false);
    setImportedName(null);
    setImportError("");
    onSignedChange?.(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const switchMode = (next: SignMode) => {
    if (next === mode) return;
    clearSignature();
    setMode(next);
  };

  const getCoords = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return { x: clientX - rect.left, y: clientY - rect.top };
  };

  const beginStroke = (x: number, y: number, pressure: number) => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;

    const point: StrokePoint = {
      x,
      y,
      pressure,
      time: performance.now(),
    };
    const width = getStrokeWidth(pressure, 0);

    stampInk(ctx, x, y, width / 2);
    strokeRef.current = { last: point, lastWidth: width };
    markSigned();
  };

  const extendStroke = (x: number, y: number, pressure: number) => {
    const ctx = canvasRef.current?.getContext("2d");
    const { last, lastWidth } = strokeRef.current;
    if (!ctx || !last) return;

    const now = performance.now();
    const dt = Math.max(now - last.time, 1);
    const dist = Math.hypot(x - last.x, y - last.y);
    const velocity = dist / dt;
    const width = getStrokeWidth(pressure, velocity);

    drawInkSegment(ctx, last, { x, y, pressure, time: now }, lastWidth, width);
    strokeRef.current = {
      last: { x, y, pressure, time: now },
      lastWidth: width,
    };
    markSigned();
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (mode !== "draw") return;
    e.preventDefault();
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.setPointerCapture(e.pointerId);
    drawing.current = true;
    setIsDrawing(true);

    if (typeof navigator !== "undefined" && navigator.vibrate) {
      navigator.vibrate(8);
    }

    const { x, y } = getCoords(e.clientX, e.clientY);
    const pressure = e.pressure > 0 ? e.pressure : 0.6;
    beginStroke(x, y, pressure);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (mode !== "draw" || !drawing.current) return;
    e.preventDefault();

    const { x, y } = getCoords(e.clientX, e.clientY);
    const pressure = e.pressure > 0 ? e.pressure : 0.6;
    extendStroke(x, y, pressure);
  };

  const stopDrawing = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return;
    drawing.current = false;
    strokeRef.current = { last: null, lastWidth: 2.5 };
    setIsDrawing(false);
    canvasRef.current?.releasePointerCapture(e.pointerId);
  };

  const drawImageOnCanvas = (file: File) => {
    const result = paintPaper();
    if (!result) return;

    const { ctx, rect } = result;
    const img = new Image();
    const url = URL.createObjectURL(file);

    img.onload = () => {
      const padding = 12;
      const maxW = rect.width - padding * 2;
      const maxH = rect.height - padding * 2;
      const scale = Math.min(maxW / img.width, maxH / img.height, 1);
      const w = img.width * scale;
      const h = img.height * scale;
      const x = (rect.width - w) / 2;
      const y = (rect.height - h) / 2;

      ctx.drawImage(img, x, y, w, h);
      URL.revokeObjectURL(url);

      setImportedName(file.name);
      hasSigned.current = true;
      setSigned(true);
      onSignedChange?.(true);
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      setImportError("Impossible de charger cette image.");
    };

    img.src = url;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ACCEPTED_TYPES.includes(file.type)) {
      setImportError("Format non supporté. Utilisez PNG, JPG ou WEBP.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setImportError("Fichier trop volumineux (max. 5 Mo).");
      return;
    }

    setImportError("");
    drawImageOnCanvas(file);
  };

  return (
    <div>
      <div className="mb-3 flex gap-2">
        <button
          type="button"
          onClick={() => switchMode("draw")}
          className={cn(
            "inline-flex flex-1 items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition sm:flex-none",
            mode === "draw"
              ? "border-[#1e3a5f] bg-[#1e3a5f]/5 text-[#1e3a5f]"
              : "border-slate-200 text-slate-600 hover:bg-slate-50"
          )}
        >
          <PenLine className="h-4 w-4" />
          À la main
        </button>
        <button
          type="button"
          onClick={() => switchMode("import")}
          className={cn(
            "inline-flex flex-1 items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition sm:flex-none",
            mode === "import"
              ? "border-[#1e3a5f] bg-[#1e3a5f]/5 text-[#1e3a5f]"
              : "border-slate-200 text-slate-600 hover:bg-slate-50"
          )}
        >
          <ImageUp className="h-4 w-4" />
          Importer
        </button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        className="hidden"
        onChange={handleFileChange}
      />

      {mode === "import" && !signed ? (
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="flex h-44 w-full flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-slate-200 bg-[#faf7f2] px-4 text-center transition hover:border-[#1e3a5f]/40 hover:bg-[#1e3a5f]/5"
        >
          <Upload className="h-8 w-8 text-slate-400" />
          <span className="text-sm font-medium text-slate-700">
            Choisir une photo ou un scan de signature
          </span>
          <span className="text-xs text-slate-400">PNG, JPG ou WEBP — max. 5 Mo</span>
        </button>
      ) : (
        <div
          className={cn(
            "relative overflow-hidden rounded-lg border-2 transition-all duration-200",
            isDrawing
              ? "border-[#1e3a5f]/50 bg-[#faf7f2] shadow-[inset_0_2px_12px_rgba(21,42,69,0.06)] ring-2 ring-[#1e3a5f]/15"
              : "border-[#d4cfc4] bg-[#faf7f2] shadow-sm"
          )}
          style={mode === "draw" ? { cursor: PEN_CURSOR } : undefined}
        >
          <canvas
            ref={canvasRef}
            className={cn(
              "h-44 w-full",
              mode === "draw" ? "touch-none" : "pointer-events-none"
            )}
            style={{
              touchAction: mode === "draw" ? "none" : "auto",
              cursor: mode === "draw" ? PEN_CURSOR : "default",
            }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={stopDrawing}
            onPointerLeave={stopDrawing}
            onPointerCancel={stopDrawing}
          />

          {!signed && mode === "draw" && !isDrawing && (
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-1">
              <PenLine className="h-6 w-6 text-[#c9c0b3]" />
              <p className="text-sm text-[#b8aea0]">
                Signez au-dessus de la ligne
              </p>
              <p className="text-xs text-[#c9c0b3]">
                Doigt, stylet ou souris — appuyez plus fort pour un trait plus épais
              </p>
            </div>
          )}

          {isDrawing && (
            <div className="pointer-events-none absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-[#1e3a5f]/90 px-2.5 py-1 text-xs font-medium text-white shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
              </span>
              Signature en cours…
            </div>
          )}
        </div>
      )}

      {importError && (
        <p className="mt-2 text-xs text-red-600">{importError}</p>
      )}

      {importedName && signed && mode === "import" && (
        <p className="mt-2 text-xs text-emerald-700">
          Signature importée : {importedName}
        </p>
      )}

      <div className="mt-2 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={clearSignature}
          className="text-xs text-slate-500 hover:text-slate-700"
        >
          Effacer la signature
        </button>
        {mode === "import" && signed && (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="text-xs font-medium text-[#1e3a5f] hover:underline"
          >
            Changer de fichier
          </button>
        )}
      </div>
    </div>
  );
}
