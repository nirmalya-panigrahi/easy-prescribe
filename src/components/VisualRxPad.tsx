import { ArrowRight, CheckCircle2, Pencil, Trash2 } from 'lucide-react';
import { getRegionalText, UI_BILINGUAL_LABELS } from '../data/languages';
import { EncounterDraft, RegionalLanguage } from '../types/clinical';
import { VisualRxData, VisualRxZoneId } from '../types/visualRx';
import { VisualRxCanvas } from './VisualRxCanvas';

interface VisualRxPadProps {
  draft: EncounterDraft;
  rxData: VisualRxData;
  activeZone: VisualRxZoneId | null;
  hiddenZones: VisualRxZoneId[];
  onSelectZone: (zone: VisualRxZoneId) => void;
  onHideZone: (zone: VisualRxZoneId) => void;
}

interface SectionActionsProps {
  label: string;
  onEdit: () => void;
  onDelete: () => void;
}

function SectionActions({ label, onEdit, onDelete }: SectionActionsProps) {
  return (
    <div className="no-print absolute right-2.5 top-2.5 z-10 flex items-center gap-1.5 opacity-95 lg:opacity-75 transition-opacity lg:group-hover:opacity-100">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onEdit();
        }}
        aria-label={`Edit ${label}`}
        title={`Edit ${label}`}
        className="inline-flex h-10 w-10 lg:h-8 lg:w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:border-teal-600 hover:text-teal-800 active:scale-95 transition-transform"
      >
        <Pencil className="h-4 w-4 lg:h-3.5 lg:w-3.5" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onDelete();
        }}
        aria-label={`Delete ${label}`}
        title={`Remove ${label}`}
        className="inline-flex h-10 w-10 lg:h-8 lg:w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 active:scale-95 transition-transform"
      >
        <Trash2 className="h-4 w-4 lg:h-3.5 lg:w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}

export function VisualRxPad({
  draft,
  rxData,
  activeZone,
  hiddenZones,
  onSelectZone,
  onHideZone,
}: VisualRxPadProps) {
  const isVisible = (zone: VisualRxZoneId) => !hiddenZones.includes(zone);

  const sectionClass = (zone: VisualRxZoneId) =>
    `rx-zone-box group relative w-full text-left rounded-lg border transition-colors cursor-pointer p-3.5 sm:p-4 ${
      activeZone === zone
        ? 'border-teal-700 bg-teal-50/20 ring-2 ring-teal-700/15 print:border-transparent print:bg-transparent print:ring-0'
        : 'border-slate-200 hover:border-slate-400 hover:bg-slate-50/60 print:border-transparent print:bg-transparent'
    }`;

  return (
    <article
      aria-label="Visual Prescription Pad"
      className="rx-pad-card rounded-xl border border-slate-300 bg-white p-4 sm:p-6 md:p-8 text-slate-900 space-y-3.5"
    >
      {/* Clinic Letterhead */}
      {isVisible('letterhead') && (
        <section
          onClick={() => onSelectZone('letterhead')}
          className={sectionClass('letterhead')}
        >
          <SectionActions
            label="Clinic Letterhead"
            onEdit={() => onSelectZone('letterhead')}
            onDelete={() => onHideZone('letterhead')}
          />
          <div className="text-center space-y-0.5 px-20">
            <h2 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900">
              {draft.clinician.doctorName || 'Dr. Attending Clinician'},{' '}
              <span className="font-semibold text-slate-700">
                {draft.clinician.qualification || 'M.D.'}
              </span>
            </h2>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-800">
              {draft.clinician.facilityName || 'Hospital / Medical Center'}
            </p>
            <p className="text-xs text-slate-600">{rxData.facilityAddress}</p>
            <p className="text-xs text-slate-600 tabular-nums">
              Tel / Emergency: {draft.clinician.emergencyPhone || '108'}
            </p>
          </div>
          <div className="mt-3 border-t-2 border-b border-slate-900 py-[1px]" />
        </section>
      )}

      {/* Patient Demographics & Concern */}
      {isVisible('demographics') && (
        <section
          onClick={() => onSelectZone('demographics')}
          className={sectionClass('demographics')}
        >
          <SectionActions
            label="Patient Demographics"
            onEdit={() => onSelectZone('demographics')}
            onDelete={() => onHideZone('demographics')}
          />
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-12 print:grid-cols-12 text-sm pr-24 print:pr-0">
            <div className="sm:col-span-7 print:col-span-8">
              <span className="text-xs font-semibold text-slate-500">Patient: </span>
              <span className="font-bold text-slate-900">
                {draft.patient.fullName || 'Enter Patient Name'}
              </span>
              <span className="ml-2 font-mono text-xs font-semibold text-slate-700 tabular-nums">
                {draft.patient.age ? `${draft.patient.age} / ${draft.patient.sex[0]}` : draft.patient.sex}
              </span>
              {draft.patient.uhid && (
                <span className="ml-2 font-mono text-xs text-slate-500">
                  ({draft.patient.uhid})
                </span>
              )}
            </div>
            <div className="sm:col-span-5 print:col-span-4 sm:text-right print:text-right font-mono text-xs text-slate-700 tabular-nums">
              Date: {rxData.visitDate}
            </div>
          </div>
          <div className="mt-2 text-sm pr-24 sm:pr-0">
            <span className="font-semibold text-slate-800">Concern: </span>
            <span className="text-slate-900">{rxData.chiefConcern}</span>
          </div>
        </section>
      )}

      {/* Physical Exam Sketch & Differential Branching */}
      {isVisible('exam_reasoning') && (
        <section
          onClick={() => onSelectZone('exam_reasoning')}
          className={sectionClass('exam_reasoning')}
        >
          <SectionActions
            label="Physical Exam Findings"
            onEdit={() => onSelectZone('exam_reasoning')}
            onDelete={() => onHideZone('exam_reasoning')}
          />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 print:grid-cols-12 pt-1">
            <div className="md:col-span-6 print:col-span-6 space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 pr-24 md:pr-0">
                Physical Exam Findings
              </h3>
              <VisualRxCanvas
                diagramType={rxData.diagramType}
                sketchDataUrl={rxData.sketchDataUrl}
                interactive={false}
              />
              <ul className="list-disc pl-4 text-xs text-slate-800 space-y-0.5">
                {rxData.examBullets.map((b, idx) => (
                  <li key={`${idx}-${b}`}>{b}</li>
                ))}
              </ul>
              {rxData.vitalsSummary && (
                <p className="font-mono text-xs font-semibold text-slate-800 tabular-nums pt-0.5">
                  {rxData.vitalsSummary}
                </p>
              )}
            </div>

            <div className="rx-inner-box md:col-span-6 print:col-span-6 flex flex-col justify-center rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 space-y-3">
              <div className="text-center space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900">
                  <ArrowRight className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                  <span>{rxData.primaryImpression}</span>
                </div>
                <div className="mx-auto flex h-7 w-7 items-center justify-center rounded-full border border-slate-400 bg-white font-bold text-xs text-slate-800">
                  {rxData.reasoningQuestion}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 border-t border-slate-300 pt-2.5">
                {rxData.differentialBranches.map((branch) => (
                  <div
                    key={branch.id}
                    className="rx-inner-box rounded-md border border-slate-300 bg-white p-2 text-center"
                  >
                    <div className="text-xs font-bold text-slate-900">{branch.label}</div>
                    <div className="mt-0.5 font-mono text-[11px] text-slate-600 tabular-nums">
                      {branch.probabilityNote}
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-slate-300 pt-2 text-center text-xs font-bold text-teal-900">
                {rxData.reasoningConclusion}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Diagnostic / Treatment Options Matrix */}
      {isVisible('options_matrix') && (
        <section
          onClick={() => onSelectZone('options_matrix')}
          className={sectionClass('options_matrix')}
        >
          <SectionActions
            label="Diagnostic Options"
            onEdit={() => onSelectZone('options_matrix')}
            onDelete={() => onHideZone('options_matrix')}
          />

          <div className="space-y-2.5 pt-1">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 pr-24">
              {rxData.optionsHeading}
            </h3>

            <div className="rx-inner-box rounded-md border border-slate-200 overflow-hidden">
              <div className="hidden sm:grid sm:grid-cols-12 print:grid print:grid-cols-12 gap-2 bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700 border-b border-slate-200">
                <div className="sm:col-span-3 print:col-span-3">Option</div>
                <div className="sm:col-span-3 print:col-span-3">Benefit</div>
                <div className="sm:col-span-2 print:col-span-2">Risk</div>
                <div className="sm:col-span-2 print:col-span-2">Cost</div>
                <div className="sm:col-span-2 print:col-span-2">Availability</div>
              </div>
              <div className="divide-y divide-slate-200">
                {rxData.diagnosticOptions.map((opt) => (
                  <div
                    key={opt.id}
                    className={`grid grid-cols-1 gap-1.5 px-3 py-2.5 text-xs sm:grid-cols-12 sm:items-start sm:gap-2 sm:py-2 print:grid-cols-12 print:items-start print:gap-2 print:py-1.5 ${
                      opt.isRecommended ? 'bg-teal-50/40 print:bg-transparent' : 'bg-white'
                    }`}
                  >
                    <div className="sm:col-span-3 print:col-span-3 font-semibold text-slate-900">
                      <span className="inline-flex items-center gap-1.5">
                        {opt.isRecommended && (
                          <CheckCircle2
                            className="h-3.5 w-3.5 shrink-0 text-teal-700"
                            aria-label="Recommended"
                          />
                        )}
                        <span>{opt.optionName}</span>
                      </span>
                    </div>
                    <div className="sm:col-span-3 print:col-span-3 text-slate-700">
                      <span className="font-semibold text-slate-500 sm:hidden print:hidden">Benefit: </span>
                      {opt.benefit}
                    </div>
                    <div className="sm:col-span-2 print:col-span-2 text-slate-700">
                      <span className="font-semibold text-slate-500 sm:hidden print:hidden">Risk: </span>
                      {opt.risk}
                    </div>
                    <div className="sm:col-span-2 print:col-span-2 text-slate-700 tabular-nums">
                      <span className="font-semibold text-slate-500 sm:hidden print:hidden">Cost: </span>
                      {opt.cost}
                    </div>
                    <div className="sm:col-span-2 print:col-span-2 text-slate-700">
                      <span className="font-semibold text-slate-500 sm:hidden print:hidden">Avail.: </span>
                      {opt.availability}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {rxData.patientPreferenceNote && (
              <p className="text-xs font-medium text-slate-700">
                <span className="font-semibold text-slate-900">Shared Decision Note: </span>
                {rxData.patientPreferenceNote}
              </p>
            )}
          </div>
        </section>
      )}

      {/* Disorder Concept Map & Prescribed Regimen */}
      {isVisible('rx_education') && (
        <section
          onClick={() => onSelectZone('rx_education')}
          className={sectionClass('rx_education')}
        >
          <SectionActions
            label="Prescription and Advice"
            onEdit={() => onSelectZone('rx_education')}
            onDelete={() => onHideZone('rx_education')}
          />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 print:grid-cols-12 pt-1">
            <div className="md:col-span-5 print:col-span-5 space-y-1.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 pr-24 md:pr-0 print:pr-0">
                {rxData.educationTitle}
              </h3>
              <div className="space-y-1.5">
                {rxData.educationBranches.map((ed) => (
                  <div
                    key={ed.id}
                    className="rx-inner-box rounded-md border border-slate-200 bg-slate-50 p-2 text-xs"
                  >
                    <div className="font-bold text-slate-900">{ed.category}</div>
                    <div className="text-slate-700">{ed.subItems}</div>
                    <div className="mt-0.5 font-medium text-teal-800">→ {ed.clinicalNote}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-7 print:col-span-7 space-y-1.5 md:pr-24 lg:pr-20 print:pr-0">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Rx · Prescribed Medicines &amp; Advice
              </h3>
              {draft.medications.length === 0 ? (
                <p className="text-xs italic text-slate-500">
                  No oral medicines prescribed at this visit (diagnostic workup / observation only).
                </p>
              ) : (
                <ul className="space-y-1 text-xs text-slate-800">
                  {draft.medications.map((med, idx) => (
                    <li
                      key={med.id}
                      className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-1"
                    >
                      <div>
                        <span className="font-semibold text-slate-900">
                          {idx + 1}. {med.name || 'Medicine'}
                        </span>{' '}
                        <span className="text-slate-600">({med.dose})</span>
                      </div>
                      <span className="font-mono text-[11px] text-slate-700 tabular-nums whitespace-nowrap">
                        {med.morning ? '1' : '0'}-{med.afternoon ? '1' : '0'}-{med.night ? '1' : '0'} ·{' '}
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
                <p className="pt-1 text-xs font-medium text-slate-800">
                  Note: {rxData.additionalRxNotes}
                </p>
              )}
              {draft.language !== RegionalLanguage.ENGLISH && (
                <div className="mt-2 rounded border border-teal-200 bg-teal-50/50 p-2 text-xs text-slate-800 space-y-0.5">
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
          </div>
        </section>
      )}

      {/* Clinician Sign-Off & License Footer */}
      {isVisible('signoff') && (
        <section
          onClick={() => onSelectZone('signoff')}
          className={sectionClass('signoff')}
        >
          <SectionActions
            label="Clinician Sign-Off"
            onEdit={() => onSelectZone('signoff')}
            onDelete={() => onHideZone('signoff')}
          />
          <div className="flex flex-col items-end text-right pt-10 md:pt-2 md:pr-24">
            <div className="flex h-12 w-48 items-center justify-center border-b border-slate-400">
              {draft.signatures.clinicianSig ? (
                <img
                  src={draft.signatures.clinicianSig}
                  alt="Clinician signature"
                  className="max-h-11 object-contain"
                />
              ) : (
                <span className="text-[11px] text-slate-400">Clinician Signature</span>
              )}
            </div>
            <div className="mt-1 text-xs font-bold text-slate-900">
              {draft.clinician.doctorName || 'Doctor'}, {draft.clinician.qualification || 'M.D.'}
            </div>
            <div className="font-mono text-xs text-slate-600 tabular-nums">
              Lic. / Reg. # {draft.clinician.nmcRegNumber || 'Pending'}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
