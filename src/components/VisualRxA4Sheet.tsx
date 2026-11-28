import { ArrowRight, CheckCircle2 } from 'lucide-react';
import React from 'react';
import { getRegionalText, UI_BILINGUAL_LABELS } from '../data/languages';
import { EncounterDraft, RegionalLanguage } from '../types/clinical';
import { VisualRxData, VisualRxZoneId } from '../types/visualRx';
import { AnatomicalBackdrop } from './VisualRxCanvas';

interface VisualRxA4SheetProps {
  draft: EncounterDraft;
  rxData: VisualRxData;
  hiddenZones: VisualRxZoneId[];
}

/**
 * Fixed-width (794px = A4 @ 96dpi) layout rendered strictly for PDF export.
 * Uses unconditional multi-column grids (no responsive breakpoints), zero edit/delete
 * icons, and zero bounding boxes so every screen size produces identical A4 output.
 */
export const VisualRxA4Sheet = React.forwardRef<HTMLDivElement, VisualRxA4SheetProps>(
  function VisualRxA4Sheet({ draft, rxData, hiddenZones }, ref) {
    const isVisible = (zone: VisualRxZoneId) => !hiddenZones.includes(zone);

    return (
      <div
        ref={ref}
        aria-hidden="true"
        data-testid="a4-export-sheet"
        style={{
          width: '794px',
          fontFamily:
            'Arial, Helvetica, "Noto Sans Devanagari", "Noto Sans Tamil", "Noto Sans Kannada", sans-serif',
        }}
        className="bg-white px-10 py-7 text-slate-900 space-y-4"
      >
        {/* Clinic Letterhead */}
        {isVisible('letterhead') && (
          <header className="text-center space-y-0.5">
            <h2 className="text-[20px] font-bold tracking-tight text-slate-900">
              {draft.clinician.doctorName || 'Dr. Attending Clinician'},{' '}
              <span className="font-semibold text-slate-700">
                {draft.clinician.qualification || 'M.D.'}
              </span>
            </h2>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-800">
              {draft.clinician.facilityName || 'Hospital / Medical Center'}
            </p>
            <p className="text-[11px] text-slate-600">{rxData.facilityAddress}</p>
            <p className="text-[11px] text-slate-600 tabular-nums">
              Tel / Emergency: {draft.clinician.emergencyPhone || '108'}
            </p>
            <div className="pt-2">
              <div className="border-t-2 border-b border-slate-900 py-[1px]" />
            </div>
          </header>
        )}

        {/* Patient Demographics & Concern */}
        {isVisible('demographics') && (
          <section className="border-b border-slate-200 pb-2.5 space-y-1.5">
            <div className="grid grid-cols-12 items-baseline gap-2 text-[13px]">
              <div className="col-span-8">
                <span className="text-[11px] font-semibold text-slate-500">Patient: </span>
                <span className="font-bold text-slate-900">
                  {draft.patient.fullName || 'Enter Patient Name'}
                </span>
                <span className="ml-2 font-mono text-[11px] font-semibold text-slate-700 tabular-nums">
                  {draft.patient.age
                    ? `${draft.patient.age} / ${draft.patient.sex[0]}`
                    : draft.patient.sex}
                </span>
                {draft.patient.uhid && (
                  <span className="ml-2 font-mono text-[11px] text-slate-500">
                    ({draft.patient.uhid})
                  </span>
                )}
              </div>
              <div className="col-span-4 text-right font-mono text-[11px] text-slate-700 tabular-nums">
                Date: {rxData.visitDate}
              </div>
            </div>
            <div className="text-[13px]">
              <span className="font-semibold text-slate-800">Concern: </span>
              <span className="text-slate-900">{rxData.chiefConcern}</span>
            </div>
          </section>
        )}

        {/* Physical Exam Findings & Differential Branching */}
        {isVisible('exam_reasoning') && (
          <section className="grid grid-cols-12 gap-6 items-start">
            <div className="col-span-6 space-y-1.5">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-700">
                Physical Exam Findings
              </h3>
              <div className="relative h-32 w-full bg-white">
                <AnatomicalBackdrop type={rxData.diagramType} />
                {rxData.sketchDataUrl && (
                  <img
                    src={rxData.sketchDataUrl}
                    alt="Clinician anatomical annotation"
                    className="absolute inset-0 h-full w-full object-contain"
                  />
                )}
              </div>
              <ul className="list-disc pl-4 text-[11px] text-slate-800 space-y-0.5">
                {rxData.examBullets.map((b, idx) => (
                  <li key={`${idx}-${b}`}>{b}</li>
                ))}
              </ul>
              {rxData.vitalsSummary && (
                <p className="font-mono text-[11px] font-semibold text-slate-800 tabular-nums pt-0.5">
                  {rxData.vitalsSummary}
                </p>
              )}
            </div>

            <div className="col-span-6 flex flex-col justify-center pt-4 space-y-2.5">
              <div className="text-center space-y-1">
                <div className="inline-flex items-center gap-1.5 text-[12px] font-bold text-slate-900">
                  <ArrowRight className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                  <span>{rxData.primaryImpression}</span>
                </div>
                <div className="mx-auto flex h-6 w-6 items-center justify-center rounded-full border border-slate-500 bg-white font-bold text-[11px] text-slate-800">
                  {rxData.reasoningQuestion}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-slate-400 pt-2">
                {rxData.differentialBranches.map((branch) => (
                  <div key={branch.id} className="text-center space-y-0.5">
                    <div className="text-[11px] font-bold text-slate-900 underline decoration-slate-400 underline-offset-4">
                      {branch.label}
                    </div>
                    <div className="font-mono text-[10px] text-slate-600 tabular-nums pt-0.5">
                      {branch.probabilityNote}
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-slate-300 pt-1.5 text-center text-[11px] font-bold text-teal-900">
                {rxData.reasoningConclusion}
              </div>
            </div>
          </section>
        )}

        {/* Diagnostic / Treatment Options Matrix */}
        {isVisible('options_matrix') && (
          <section className="space-y-1.5 pt-1">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-700">
              {rxData.optionsHeading}
            </h3>
            <table className="w-full border-collapse text-left text-[11px]">
              <thead>
                <tr className="border-b-2 border-slate-700 text-slate-700">
                  <th className="py-1.5 pr-2 font-semibold">Option</th>
                  <th className="py-1.5 px-2 font-semibold">Benefit</th>
                  <th className="py-1.5 px-2 font-semibold">Risk</th>
                  <th className="py-1.5 px-2 font-semibold">Cost</th>
                  <th className="py-1.5 pl-2 font-semibold">Availability</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {rxData.diagnosticOptions.map((opt) => (
                  <tr key={opt.id}>
                    <td className="py-1.5 pr-2 font-semibold text-slate-900">
                      <span className="inline-flex items-center gap-1">
                        {opt.isRecommended && (
                          <CheckCircle2
                            className="h-3 w-3 shrink-0 text-teal-700"
                            aria-hidden="true"
                          />
                        )}
                        <span>{opt.optionName}</span>
                      </span>
                    </td>
                    <td className="py-1.5 px-2 text-slate-700">{opt.benefit}</td>
                    <td className="py-1.5 px-2 text-slate-700">{opt.risk}</td>
                    <td className="py-1.5 px-2 text-slate-700 tabular-nums">{opt.cost}</td>
                    <td className="py-1.5 pl-2 text-slate-700">{opt.availability}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {rxData.patientPreferenceNote && (
              <p className="text-[11px] font-medium text-slate-700 pt-0.5">
                <span className="font-semibold text-slate-900">Shared Decision Note: </span>
                {rxData.patientPreferenceNote}
              </p>
            )}
          </section>
        )}

        {/* Disorder Concept Map & Prescribed Regimen */}
        {isVisible('rx_education') && (
          <section className="grid grid-cols-12 gap-6 items-start pt-1">
            <div className="col-span-5 space-y-1.5">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-700">
                {rxData.educationTitle}
              </h3>
              <div className="divide-y divide-slate-200">
                {rxData.educationBranches.map((ed) => (
                  <div key={ed.id} className="py-1.5 text-[11px]">
                    <div className="font-bold text-slate-900">{ed.category}</div>
                    <div className="text-slate-700">{ed.subItems}</div>
                    <div className="mt-0.5 font-medium text-teal-800">→ {ed.clinicalNote}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-span-7 space-y-1.5">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-700">
                Rx · Prescribed Medicines &amp; Advice
              </h3>
              {draft.medications.length === 0 ? (
                <p className="text-[11px] italic text-slate-500">
                  No oral medicines prescribed at this visit (diagnostic workup / observation only).
                </p>
              ) : (
                <ul className="space-y-1 text-[11px] text-slate-800">
                  {draft.medications.map((med, idx) => (
                    <li
                      key={med.id}
                      className="flex items-start justify-between gap-2 border-b border-slate-200 pb-1"
                    >
                      <div>
                        <span className="font-semibold text-slate-900">
                          {idx + 1}. {med.name || 'Medicine'}
                        </span>{' '}
                        <span className="text-slate-600">({med.dose})</span>
                      </div>
                      <span className="font-mono text-[10px] text-slate-700 tabular-nums whitespace-nowrap">
                        {med.morning ? '1' : '0'}-{med.afternoon ? '1' : '0'}-
                        {med.night ? '1' : '0'} ·{' '}
                        {UI_BILINGUAL_LABELS.mealTiming[med.mealTiming].en}
                        {draft.language !== RegionalLanguage.ENGLISH &&
                          ` (${getRegionalText(UI_BILINGUAL_LABELS.mealTiming[med.mealTiming], draft.language)})`}{' '}
                        · {med.durationDays}d
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              {rxData.additionalRxNotes && (
                <p className="pt-1 text-[11px] font-medium text-slate-800">
                  Note: {rxData.additionalRxNotes}
                </p>
              )}
              {draft.language !== RegionalLanguage.ENGLISH && (
                <div className="mt-1.5 border-t border-b border-teal-200 py-1.5 text-[11px] text-slate-800 space-y-0.5">
                  <p className="font-semibold text-teal-900">
                    {getRegionalText(UI_BILINGUAL_LABELS.redFlagBannerTitle, draft.language)}
                  </p>
                  <p className="text-slate-700">
                    {getRegionalText(
                      UI_BILINGUAL_LABELS.declarations[draft.encounterType],
                      draft.language
                    )}
                  </p>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Clinician Sign-Off & License Footer */}
        {isVisible('signoff') && (
          <footer className="flex flex-col items-end text-right pt-3">
            <div className="flex h-12 w-48 items-center justify-center border-b border-slate-500">
              {draft.signatures.clinicianSig ? (
                <img
                  src={draft.signatures.clinicianSig}
                  alt="Clinician signature"
                  className="max-h-11 object-contain"
                />
              ) : (
                <span className="text-[10px] text-slate-400">Clinician Signature</span>
              )}
            </div>
            <div className="mt-1 text-[11px] font-bold text-slate-900">
              {draft.clinician.doctorName || 'Doctor'}, {draft.clinician.qualification || 'M.D.'}
            </div>
            <div className="font-mono text-[11px] text-slate-600 tabular-nums">
              Lic. / Reg. # {draft.clinician.nmcRegNumber || 'Pending'}
            </div>
          </footer>
        )}
      </div>
    );
  }
);
