import { AlertOctagon, Moon, PhoneCall, Sun, Sunrise, Utensils } from 'lucide-react';
import { getRegionalText, SUPPORTED_LANGUAGES, UI_BILINGUAL_LABELS } from '../data/languages';
import { PatientBilingualDocument, SignatureBundle } from '../types/clinical';

interface PatientBilingualSheetProps {
  doc: PatientBilingualDocument;
  signatures: SignatureBundle;
  recordId?: string;
}

export function PatientBilingualSheet({
  doc,
  signatures,
  recordId,
}: PatientBilingualSheetProps) {
  const langMeta = SUPPORTED_LANGUAGES.find((l) => l.code === doc.language);
  const langLabel = langMeta ? `${langMeta.englishName} (${langMeta.nativeName})` : doc.language;

  return (
    <article className="rounded-xl border border-slate-300 bg-white p-5 sm:p-6 text-slate-900 space-y-5">
      {/* Paired Bilingual Header */}
      <header className="border-b border-slate-300 pb-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            Bilingual Patient Sheet · English + {langLabel}
          </span>
          <span className="font-mono tabular-nums">
            {doc.timestampDisplay} {recordId ? `· ${recordId}` : ''}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900 leading-snug">
              {doc.title.en}
            </h2>
            <p className="mt-0.5 text-sm text-slate-700">{doc.subtitle.en}</p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-teal-900 leading-snug">
              {getRegionalText(doc.title, doc.language)}
            </h2>
            <p className="mt-0.5 text-sm text-slate-700">
              {getRegionalText(doc.subtitle, doc.language)}
            </p>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs sm:text-sm text-slate-800 space-y-1">
          <div>
            <span className="font-semibold">Patient:</span> {doc.patientLine}
          </div>
          <div>
            <span className="font-semibold">Attendant:</span> {doc.attendantLine}
          </div>
        </div>
      </header>

      {/* Condition / Procedure Paired Banner */}
      <section className="grid grid-cols-1 gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3.5 sm:grid-cols-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Diagnosis / Procedure (English)
          </p>
          <p className="mt-1 text-base font-bold text-slate-900">
            {doc.conditionOrProcedure.en}
          </p>
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            {langMeta?.nativeName}
          </p>
          <p className="mt-1 text-base font-bold text-slate-900">
            {getRegionalText(doc.conditionOrProcedure, doc.language)}
          </p>
        </div>
      </section>

      {/* Bold Red-Flag Emergency Box */}
      <section className="rounded-xl border-2 border-rose-600 bg-rose-50 p-4 space-y-3">
        <div className="flex items-start gap-2.5">
          <AlertOctagon className="mt-0.5 h-6 w-6 shrink-0 text-rose-700" aria-hidden="true" />
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 flex-1">
            <h3 className="text-sm font-bold text-rose-900">
              {doc.redFlagHeading.en}
            </h3>
            <h3 className="text-sm font-bold text-rose-900">
              {getRegionalText(doc.redFlagHeading, doc.language)}
            </h3>
          </div>
        </div>

        <div className="space-y-2.5">
          {doc.redFlags.map((rf, idx) => (
            <div
              key={rf.en}
              className="grid grid-cols-1 gap-2 rounded-lg border border-rose-200 bg-white p-3 sm:grid-cols-2"
            >
              <p className="text-sm font-semibold text-slate-900 leading-relaxed">
                {idx + 1}. {rf.en}
              </p>
              <p className="text-sm font-semibold text-rose-950 leading-relaxed">
                {idx + 1}. {rf.regional}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1 text-sm font-bold text-rose-900">
          <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>24x7 Casualty / Emergency Helpline: {doc.emergencyContact}</span>
        </div>
      </section>

      {/* Risks & Complications / Risk Modifiers (if present) */}
      {doc.risksExplained.length > 0 && (
        <section className="space-y-2.5">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <h3 className="text-sm font-bold text-slate-900">{doc.risksHeading.en}</h3>
            <h3 className="text-sm font-bold text-slate-900">
              {getRegionalText(doc.risksHeading, doc.language)}
            </h3>
          </div>
          <div className="space-y-2">
            {doc.risksExplained.map((risk) => (
              <div
                key={risk.en}
                className="grid grid-cols-1 gap-2 rounded-lg border border-amber-200 bg-amber-50/50 p-3 sm:grid-cols-2"
              >
                <p className="text-sm text-slate-900 leading-relaxed">{risk.en}</p>
                <p className="text-sm font-medium text-slate-900 leading-relaxed">
                  {risk.regional}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Visual Medication Dosing Schedule */}
      {doc.medications.length > 0 && (
        <section className="space-y-2.5">
          <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
            <h3 className="text-sm font-bold text-slate-900">
              {UI_BILINGUAL_LABELS.medicationScheduleHeading.en}
            </h3>
            <h3 className="text-sm font-bold text-slate-900">
              {getRegionalText(UI_BILINGUAL_LABELS.medicationScheduleHeading, doc.language)}
            </h3>
          </div>

          <div className="overflow-x-auto rounded-lg border border-slate-200">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 text-slate-800">
                <tr>
                  <th className="px-3 py-2.5 font-semibold">Medicine &amp; Dose</th>
                  <th className="px-2 py-2.5 text-center font-semibold">
                    <div className="inline-flex flex-col items-center gap-0.5">
                      <Sunrise className="h-4 w-4 text-amber-600" aria-hidden="true" />
                      <span>{getRegionalText(UI_BILINGUAL_LABELS.slots.morning, doc.language)}</span>
                    </div>
                  </th>
                  <th className="px-2 py-2.5 text-center font-semibold">
                    <div className="inline-flex flex-col items-center gap-0.5">
                      <Sun className="h-4 w-4 text-orange-500" aria-hidden="true" />
                      <span>{getRegionalText(UI_BILINGUAL_LABELS.slots.afternoon, doc.language)}</span>
                    </div>
                  </th>
                  <th className="px-2 py-2.5 text-center font-semibold">
                    <div className="inline-flex flex-col items-center gap-0.5">
                      <Moon className="h-4 w-4 text-indigo-700" aria-hidden="true" />
                      <span>{getRegionalText(UI_BILINGUAL_LABELS.slots.night, doc.language)}</span>
                    </div>
                  </th>
                  <th className="px-3 py-2.5 font-semibold">
                    <span className="inline-flex items-center gap-1">
                      <Utensils className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
                      <span>Food / Days</span>
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {doc.medications.map((med) => (
                  <tr key={med.id} className="bg-white">
                    <td className="px-3 py-2.5">
                      <div className="font-semibold text-slate-900">
                        {med.name || 'Prescribed Medicine'}
                      </div>
                      <div className="text-xs text-slate-600">
                        {med.dose} · {med.route}
                        {med.specialNote ? ` (${med.specialNote})` : ''}
                      </div>
                    </td>
                    <td className="px-2 py-2.5 text-center font-bold tabular-nums">
                      {med.morning ? (
                        <span className="text-teal-800">YES (1)</span>
                      ) : (
                        <span className="text-slate-300">—</span>
                      )}
                    </td>
                    <td className="px-2 py-2.5 text-center font-bold tabular-nums">
                      {med.afternoon ? (
                        <span className="text-teal-800">YES (1)</span>
                      ) : (
                        <span className="text-slate-300">—</span>
                      )}
                    </td>
                    <td className="px-2 py-2.5 text-center font-bold tabular-nums">
                      {med.night ? (
                        <span className="text-teal-800">YES (1)</span>
                      ) : (
                        <span className="text-slate-300">—</span>
                      )}
                    </td>
                    <td className="px-3 py-2.5">
                      <div className="font-medium text-slate-900">
                        {getRegionalText(
                          UI_BILINGUAL_LABELS.mealTiming[med.mealTiming],
                          doc.language
                        )}
                      </div>
                      <div className="text-xs text-slate-600 tabular-nums">
                        {UI_BILINGUAL_LABELS.mealTiming[med.mealTiming].en} · {med.durationDays} days
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Home-Care / Post-Care Paired Instructions */}
      {doc.careInstructions.length > 0 && (
        <section className="space-y-2">
          <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
            <h3 className="text-sm font-bold text-slate-900">
              {doc.careInstructionsHeading.en}
            </h3>
            <h3 className="text-sm font-bold text-slate-900">
              {getRegionalText(doc.careInstructionsHeading, doc.language)}
            </h3>
          </div>
          <div className="space-y-2">
            {doc.careInstructions.map((item) => (
              <div
                key={item.en}
                className="grid grid-cols-1 gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3 sm:grid-cols-2"
              >
                <p className="text-sm text-slate-900 leading-relaxed">{item.en}</p>
                <p className="text-sm font-medium text-slate-900 leading-relaxed">
                  {item.regional}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Follow-Up Paired Box */}
      <section className="grid grid-cols-1 gap-2 rounded-lg border border-teal-200 bg-teal-50/60 p-3.5 sm:grid-cols-2">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-teal-800">
            Follow-Up Plan
          </p>
          <p className="mt-0.5 text-sm font-semibold text-slate-900">{doc.followUp.en}</p>
        </div>
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-teal-800">
            {langMeta?.nativeName}
          </p>
          <p className="mt-0.5 text-sm font-semibold text-slate-900">
            {doc.followUp.regional}
          </p>
        </div>
      </section>

      {/* Bilingual Patient / Attendant Declaration & Sign-Off */}
      <section className="space-y-3 border-t border-slate-300 pt-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-sm leading-relaxed">
          <p className="text-slate-800">{doc.consentDeclaration.en}</p>
          <p className="font-medium text-slate-900">{doc.consentDeclaration.regional}</p>
        </div>

        <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
          <div className="rounded-lg border border-slate-200 p-3">
            <div className="flex h-14 items-center justify-center border-b border-slate-200 mb-2">
              {signatures.patientOrAttendantSig ? (
                <img
                  src={signatures.patientOrAttendantSig}
                  alt="Patient or attendant signature"
                  className="max-h-12 object-contain"
                />
              ) : (
                <span className="text-xs text-slate-400">
                  Patient / Attendant Signature or Thumb Impression
                </span>
              )}
            </div>
            <p className="text-xs font-medium text-slate-700">{doc.attendantLine}</p>
          </div>

          <div className="rounded-lg border border-slate-200 p-3">
            <div className="flex h-14 items-center justify-center border-b border-slate-200 mb-2">
              {signatures.clinicianSig ? (
                <img
                  src={signatures.clinicianSig}
                  alt="Clinician signature"
                  className="max-h-12 object-contain"
                />
              ) : (
                <span className="text-xs text-slate-400">Doctor Signature &amp; Stamp</span>
              )}
            </div>
            <p className="text-xs font-medium text-slate-700">{doc.subtitle.en}</p>
          </div>
        </div>
      </section>
    </article>
  );
}
