import { Camera, Eraser, PenLine, Trash2 } from 'lucide-react';
import React, { useRef, useState } from 'react';
import { SignatureBundle } from '../types/clinical';

interface SingleCanvasPadProps {
  label: string;
  value: string | null;
  onChange: (dataUrl: string | null) => void;
}

function SingleCanvasPad({ label, value, onChange }: SingleCanvasPadProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  const getCoordinates = (
    e: React.PointerEvent<HTMLCanvasElement>
  ): { x: number; y: number } => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.setPointerCapture(e.pointerId);
    const { x, y } = getCoordinates(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = e.pointerType === 'pen' && e.pressure > 0 ? Math.max(1.4, e.pressure * 3.4) : 2.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    setIsDrawing(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const { x, y } = getCoordinates(e);
    if (e.pointerType === 'pen' && e.pressure > 0) {
      ctx.lineWidth = Math.max(1.4, e.pressure * 3.4);
    }
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const handlePointerUp = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    const canvas = canvasRef.current;
    if (!canvas) return;
    onChange(canvas.toDataURL('image/png'));
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
    }
    onChange(null);
  };

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-3 space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800">
          <PenLine className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
          <span>{label}</span>
        </span>
        <button
          type="button"
          onClick={clearCanvas}
          className="inline-flex min-h-[44px] lg:min-h-[34px] cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100"
        >
          <Eraser className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Clear</span>
        </button>
      </div>

      {value && !isDrawing ? (
        <div className="relative flex h-28 sm:h-32 items-center justify-center rounded border border-slate-200 bg-slate-50 p-1">
          <img
            src={value}
            alt={`${label} preview`}
            className="max-h-24 sm:max-h-28 object-contain"
          />
        </div>
      ) : (
        <canvas
          ref={canvasRef}
          width={420}
          height={128}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          aria-label={`${label} signature canvas`}
          className="h-28 sm:h-32 w-full touch-none rounded border border-dashed border-slate-300 bg-slate-50 cursor-crosshair"
        />
      )}
      <p className="text-[11px] text-slate-500">
        Sign with Apple Pencil, finger, or mouse. Embedded in PDF &amp; encrypted archive.
      </p>
    </div>
  );
}

interface SignaturePadProps {
  signatures: SignatureBundle;
  showWitness: boolean;
  onUpdateSignature: (patch: Partial<SignatureBundle>) => void;
}

export function SignaturePad({
  signatures,
  showWitness,
  onUpdateSignature,
}: SignaturePadProps) {
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpdateSignature({ signedSheetPhoto: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <SingleCanvasPad
          label="Patient / Attendant Signature"
          value={signatures.patientOrAttendantSig}
          onChange={(sig) => onUpdateSignature({ patientOrAttendantSig: sig })}
        />
        <SingleCanvasPad
          label="Clinician Signature"
          value={signatures.clinicianSig}
          onChange={(sig) => onUpdateSignature({ clinicianSig: sig })}
        />
      </div>

      {showWitness && (
        <SingleCanvasPad
          label="Independent Witness Signature"
          value={signatures.witnessSig}
          onChange={(sig) => onUpdateSignature({ witnessSig: sig })}
        />
      )}

      <div className="rounded-lg border border-slate-200 bg-white p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="text-xs font-semibold text-slate-800">
              Physical Signed Consent / DAMA Sheet Photo (Optional)
            </h4>
            <p className="text-xs text-slate-500">
              Capture or upload a photo of the wet-ink signed paper copy for the encrypted audit trail.
            </p>
          </div>
          <label className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 whitespace-nowrap shrink-0">
            <Camera className="h-4 w-4 text-slate-600" aria-hidden="true" />
            <span>{signatures.signedSheetPhoto ? 'Replace Photo' : 'Upload Photo'}</span>
            <input
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handlePhotoUpload}
              className="sr-only"
            />
          </label>
        </div>

        {signatures.signedSheetPhoto && (
          <div className="mt-3 flex items-start gap-3 rounded-md border border-slate-200 bg-slate-50 p-2.5">
            <img
              src={signatures.signedSheetPhoto}
              alt="Uploaded physical signed sheet"
              className="h-24 w-24 rounded border border-slate-200 object-cover"
            />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-slate-800">
                Physical wet-ink sheet attached
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                Stored encrypted locally upon archiving.
              </p>
              <button
                type="button"
                onClick={() => onUpdateSignature({ signedSheetPhoto: null })}
                className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-rose-700 hover:underline cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Remove Attachment</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
