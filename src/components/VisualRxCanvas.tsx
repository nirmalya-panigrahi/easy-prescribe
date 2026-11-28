import { Eraser } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { AnatomicalDiagramType } from '../types/visualRx';

interface VisualRxCanvasProps {
  diagramType: AnatomicalDiagramType;
  sketchDataUrl: string | null;
  onChangeSketch?: (dataUrl: string | null) => void;
  interactive?: boolean;
}

export function AnatomicalBackdrop({ type }: { type: AnatomicalDiagramType }) {
  if (type === 'neck_thyroid') {
    return (
      <svg
        viewBox="0 0 240 140"
        className="h-full w-full pointer-events-none select-none"
        aria-label="Neck and thyroid anatomical diagram"
      >
        {/* Neck shoulders silhouette */}
        <path
          d="M 45 20 Q 70 72 32 115 M 195 20 Q 170 72 208 115"
          fill="none"
          stroke="#475569"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Trachea midline */}
        <path
          d="M 114 28 L 114 115 M 126 28 L 126 115"
          fill="none"
          stroke="#94a3b8"
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />
        {/* Thyroid butterfly lobes */}
        <path
          d="M 114 55 C 92 42, 82 78, 102 92 C 110 95, 114 82, 114 78 L 126 78 C 126 82, 130 95, 138 92 C 158 78, 148 42, 126 55 Z"
          fill="#f1f5f9"
          stroke="#334155"
          strokeWidth="1.8"
        />
        {/* Right lobe marker */}
        <circle cx="98" cy="74" r="9" fill="#fef2f2" stroke="#dc2626" strokeWidth="1.8" />
        <text x="22" y="106" fontSize="11" fontWeight="700" fill="#334155">
          (R)
        </text>
        <text x="196" y="106" fontSize="11" fontWeight="700" fill="#334155">
          (L)
        </text>
      </svg>
    );
  }

  if (type === 'chest_thorax') {
    return (
      <svg
        viewBox="0 0 240 140"
        className="h-full w-full pointer-events-none select-none"
        aria-label="Chest and cardiac anatomical diagram"
      >
        <path
          d="M 55 25 L 40 120 M 185 25 L 200 120 M 120 20 L 120 95"
          fill="none"
          stroke="#64748b"
          strokeWidth="1.8"
        />
        {/* Lungs */}
        <ellipse cx="88" cy="68" rx="26" ry="38" fill="#f8fafc" stroke="#475569" strokeWidth="1.6" />
        <ellipse cx="152" cy="68" rx="26" ry="38" fill="#f8fafc" stroke="#475569" strokeWidth="1.6" />
        {/* Heart silhouette */}
        <path
          d="M 116 58 C 108 52, 104 75, 122 92 C 142 98, 150 75, 134 58 Z"
          fill="#fef2f2"
          stroke="#dc2626"
          strokeWidth="1.8"
        />
        <text x="24" y="118" fontSize="11" fontWeight="700" fill="#334155">
          (R)
        </text>
        <text x="200" y="118" fontSize="11" fontWeight="700" fill="#334155">
          (L)
        </text>
      </svg>
    );
  }

  if (type === 'abdomen') {
    return (
      <svg
        viewBox="0 0 240 140"
        className="h-full w-full pointer-events-none select-none"
        aria-label="Abdomen 4-quadrant diagram"
      >
        <rect
          x="60"
          y="16"
          width="120"
          height="108"
          rx="28"
          fill="#f8fafc"
          stroke="#475569"
          strokeWidth="1.8"
        />
        <line x1="120" y1="20" x2="120" y2="120" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="4 3" />
        <line x1="65" y1="70" x2="175" y2="70" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="4 3" />
        <circle cx="120" cy="70" r="3" fill="#475569" />
        <text x="72" y="38" fontSize="10" fontWeight="600" fill="#64748b">
          RUQ
        </text>
        <text x="144" y="38" fontSize="10" fontWeight="600" fill="#64748b">
          LUQ
        </text>
        <text x="72" y="108" fontSize="10" fontWeight="600" fill="#64748b">
          RLQ
        </text>
        <text x="144" y="108" fontSize="10" fontWeight="600" fill="#64748b">
          LLQ
        </text>
      </svg>
    );
  }

  if (type === 'limb_joint') {
    return (
      <svg
        viewBox="0 0 240 140"
        className="h-full w-full pointer-events-none select-none"
        aria-label="Limb and joint diagram"
      >
        <path
          d="M 80 20 L 105 68 L 95 122 M 160 20 L 135 68 L 145 122"
          fill="none"
          stroke="#475569"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="120" cy="68" r="18" fill="#f1f5f9" stroke="#334155" strokeWidth="1.6" strokeDasharray="4 3" />
        <text x="35" y="72" fontSize="10" fontWeight="600" fill="#475569">
          Joint / Limb
        </text>
      </svg>
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center text-[11px] text-slate-400 pointer-events-none select-none">
      Freehand Clinical Sketch Area
    </div>
  );
}

export function VisualRxCanvas({
  diagramType,
  sketchDataUrl,
  onChangeSketch,
  interactive = false,
}: VisualRxCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  useEffect(() => {
    if (!interactive) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!sketchDataUrl) return;

    const img = new Image();
    img.onload = () => {
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    };
    img.src = sketchDataUrl;
  }, [interactive, sketchDataUrl]);

  const getCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!interactive || !onChangeSketch) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    canvas.setPointerCapture(e.pointerId);
    const { x, y } = getCoords(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.strokeStyle = '#0f766e';
    ctx.lineWidth = e.pointerType === 'pen' && e.pressure > 0 ? Math.max(1.5, e.pressure * 3.5) : 2.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    setIsDrawing(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!interactive || !isDrawing) return;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getCoords(e);
    if (e.pointerType === 'pen' && e.pressure > 0) {
      ctx.lineWidth = Math.max(1.5, e.pressure * 3.5);
    }
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const handlePointerUp = () => {
    if (!interactive || !isDrawing || !onChangeSketch) return;
    setIsDrawing(false);
    const canvas = canvasRef.current;
    if (canvas) {
      onChangeSketch(canvas.toDataURL('image/png'));
    }
  };

  const clearSketch = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    onChangeSketch?.(null);
  };

  return (
    <div className="space-y-1.5">
      <div className="rx-sketch-box relative h-40 sm:h-44 w-full overflow-hidden rounded-lg border border-slate-300 bg-white">
        <AnatomicalBackdrop type={diagramType} />
        {sketchDataUrl && !interactive && (
          <img
            src={sketchDataUrl}
            alt="Clinician anatomical annotation"
            className="absolute inset-0 h-full w-full object-contain pointer-events-none"
          />
        )}
        {interactive && (
          <canvas
            ref={canvasRef}
            width={420}
            height={180}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            aria-label="Anatomical sketch drawing canvas"
            className="absolute inset-0 h-full w-full touch-none cursor-crosshair"
          />
        )}
      </div>

      {interactive && onChangeSketch && (
        <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
          <span>Draw or circle lesion with Apple Pencil, finger, or mouse.</span>
          <button
            type="button"
            onClick={clearSketch}
            className="inline-flex min-h-[44px] lg:min-h-[34px] cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0"
          >
            <Eraser className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Clear Sketch</span>
          </button>
        </div>
      )}
    </div>
  );
}
