import { CheckCircle2, XCircle } from 'lucide-react';
import { ClinicianMedicoLegalDocument, SignatureBundle } from '../types/clinical';

interface ClinicianRecordViewProps {
  doc: ClinicianMedicoLegalDocument;
  signatures: SignatureBundle;
  recordId?: string;
  integrityHash?: string;
}

export function ClinicianRecordView({
  doc,
  signatures,
  recordId,
  integrityHash,
}: ClinicianRecordViewProps) {
  return (
    <article className="rounded-xl border border-slate-300 bg-white p-6 text-slate-900 space-y-5">
      {/* Header Block */}
      <header className="border-b border-slate-300 pb-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {doc.facilityHeader}
            </p>
            <h2 className="mt-1 text-lg font-bold text-slate-900">
              {doc.documentTitle}
            </h2>
          </div>
          <div className="text-left sm:text-right font-mono text-[11px] text-slate-600 tabular-nums space-y-0.5">
            <div>Timestamp: {doc.timestampIst}</div>
            {recordId && <div>Record ID: {recordId}</div>}
          </div>
        </div>
        <div className="mt-3 space-y-1 text-xs text-slate-700">
          <div>
            <span className="font-semibold text-slate-900">Patient:</span>{' '}
            {doc.patientSummaryLine}
          </div>
          <div>
            <span className="font-semibold text-slate-900">Attendant / Witness:</span>{' '}
            {doc.attendantSummaryLine}
          </div>
        </div>
      </header>

      {/* Clinical Diagnosis & Assessment */}
      <section className="space-y-1.5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
          1. Condition / Procedure &amp; Clinical Summary
        </h3>
        <p className="text-sm font-semibold text-slate-900">{doc.diagnosisOrProcedure}</p>
        <p className="text-xs leading-relaxed text-slate-700">{doc.clinicalAssessment}</p>
      </section>

      {/* Risk Modifier Audit */}
      <section className="space-y-2 border-t border-slate-200 pt-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
          2. Co-Morbidities &amp; Medico-Legal Risk Modifiers
        </h3>
        {doc.riskModifierAudit.length === 0 ? (
          <p className="text-xs text-slate-500">
            No additional high-risk modifiers (anticoagulants, CKD, allergy, etc.) flagged.
          </p>
        ) : (
          <ul className="space-y-1.5">
            {doc.riskModifierAudit.map((rm) => (
              <li
                key={rm.label}
                className="rounded-md border border-slate-200 bg-slate-50 p-2.5 text-xs"
              >
                <div className="font-semibold text-slate-900">{rm.label}</div>
                <div className="mt-0.5 text-slate-700">{rm.legalImpact}</div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Pre-Procedure & Disclosures Verification */}
      {(doc.preProcedureVerification.length > 0 ||
        doc.disclosuresDocumented.length > 0) && (
        <section className="space-y-3 border-t border-slate-200 pt-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            3. Verification &amp; Informed Consent / DAMA Audit Log
          </h3>

          {doc.preProcedureVerification.length > 0 && (
            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-800">
                Pre-Procedure Safety Verification:
              </p>
              <ul className="space-y-1">
                {doc.preProcedureVerification.map((check) => (
                  <li
                    key={check.item}
                    className="flex items-start gap-2 text-xs text-slate-700"
                  >
                    {check.verified ? (
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-700"
                        aria-hidden="true"
                      />
                    ) : (
                      <XCircle
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600"
                        aria-hidden="true"
                      />
                    )}
                    <span>
                      [{check.verified ? 'VERIFIED' : 'PENDING'}] {check.item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {doc.disclosuresDocumented.length > 0 && (
            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-800">
                Mandatory Legal Disclosures Confirmed:
              </p>
              <ul className="space-y-1">
                {doc.disclosuresDocumented.map((disc) => (
                  <li
                    key={disc.item}
                    className="flex items-start gap-2 text-xs text-slate-700"
                  >
                    {disc.confirmed ? (
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-700"
                        aria-hidden="true"
                      />
                    ) : (
                      <XCircle
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600"
                        aria-hidden="true"
                      />
                    )}
                    <span>
                      [{disc.confirmed ? 'CONFIRMED' : 'PENDING'}] {disc.item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {/* Specific Risks & Alternatives */}
      {(doc.specificRisksCommunicated.length > 0 ||
        doc.alternativesCommunicated.length > 0) && (
        <section className="space-y-2 border-t border-slate-200 pt-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            4. Material Risks &amp; Alternatives Documented
          </h3>
          {doc.specificRisksCommunicated.length > 0 && (
            <ul className="list-disc pl-4 text-xs text-slate-700 space-y-1">
              {doc.specificRisksCommunicated.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          )}
          {doc.alternativesCommunicated.length > 0 && (
            <p className="text-xs text-slate-700">
              <span className="font-semibold text-slate-900">Alternatives Discussed:</span>{' '}
              {doc.alternativesCommunicated.join('; ')}
            </p>
          )}
        </section>
      )}

      {/* Safety-Net Red Flags & Regimen */}
      <section className="space-y-2 border-t border-slate-200 pt-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
          5. Safety-Net Warning Signs &amp; Prescribed Regimen
        </h3>
        <div className="space-y-1">
          <p className="text-xs font-semibold text-slate-800">
            Return-to-Casualty Triggers Explained:
          </p>
          <ul className="list-disc pl-4 text-xs text-slate-700 space-y-0.5">
            {doc.redFlagsExplained.map((rf) => (
              <li key={rf}>{rf}</li>
            ))}
          </ul>
        </div>
        {doc.regimenSummary.length > 0 && (
          <div className="space-y-1 pt-1">
            <p className="text-xs font-semibold text-slate-800">Prescribed Regimen:</p>
            <ul className="list-disc pl-4 text-xs font-mono text-slate-700 space-y-0.5">
              {doc.regimenSummary.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        )}
        <p className="text-xs text-slate-700 pt-1">
          <span className="font-semibold text-slate-900">Follow-up Plan:</span>{' '}
          {doc.followUpPlan}
        </p>
      </section>

      {/* Medico-Legal Attestation & Signatures */}
      <section className="space-y-3 border-t border-slate-300 pt-3">
        <p className="rounded-md border border-slate-200 bg-slate-50 p-2.5 text-[11px] leading-relaxed text-slate-700">
          {doc.attestationClause}
        </p>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 pt-1">
          <div className="rounded border border-slate-200 p-2.5 text-xs">
            <div className="h-12 flex items-center justify-center border-b border-slate-200 mb-1.5">
              {signatures.clinicianSig ? (
                <img
                  src={signatures.clinicianSig}
                  alt="Clinician signature"
                  className="max-h-11 object-contain"
                />
              ) : (
                <span className="text-[10px] text-slate-400">Clinician Wet-Ink / Digital Sign</span>
              )}
            </div>
            <div className="font-semibold text-slate-900">Clinician</div>
            <div className="text-[11px] text-slate-600">{doc.signatoryBlock.clinician}</div>
          </div>

          <div className="rounded border border-slate-200 p-2.5 text-xs">
            <div className="h-12 flex items-center justify-center border-b border-slate-200 mb-1.5">
              {signatures.patientOrAttendantSig ? (
                <img
                  src={signatures.patientOrAttendantSig}
                  alt="Patient or attendant signature"
                  className="max-h-11 object-contain"
                />
              ) : (
                <span className="text-[10px] text-slate-400">Patient / Attendant Sign</span>
              )}
            </div>
            <div className="font-semibold text-slate-900">Patient / Attendant</div>
            <div className="text-[11px] text-slate-600">
              {doc.signatoryBlock.patientOrAttendant}
            </div>
          </div>

          <div className="rounded border border-slate-200 p-2.5 text-xs">
            <div className="h-12 flex items-center justify-center border-b border-slate-200 mb-1.5">
              {signatures.witnessSig ? (
                <img
                  src={signatures.witnessSig}
                  alt="Witness signature"
                  className="max-h-11 object-contain"
                />
              ) : (
                <span className="text-[10px] text-slate-400">Witness Sign (if applicable)</span>
              )}
            </div>
            <div className="font-semibold text-slate-900">Witness</div>
            <div className="text-[11px] text-slate-600">{doc.signatoryBlock.witness}</div>
          </div>
        </div>

        {signatures.signedSheetPhoto && (
          <div className="rounded-md border border-slate-200 p-2.5">
            <p className="text-[11px] font-semibold text-slate-700 mb-1.5">
              Attached Physical Signed Sheet Capture:
            </p>
            <img
              src={signatures.signedSheetPhoto}
              alt="Signed physical sheet audit capture"
              className="max-h-40 rounded border border-slate-200 object-contain"
            />
          </div>
        )}

        {integrityHash && (
          <div className="font-mono text-[10px] text-slate-500 break-all pt-1">
            SHA-256 Record Digest: {integrityHash}
          </div>
        )}
      </section>
    </article>
  );
}
