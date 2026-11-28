import { AlertTriangle, BookOpenCheck, Languages, Scale } from 'lucide-react';

export function LegalStandardsView() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
        <div className="flex items-start gap-3">
          <Scale className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" aria-hidden="true" />
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Indian Medico-Legal &amp; Clinical Vetting Standards
            </h2>
            <p className="mt-1 text-sm text-slate-600 leading-relaxed">
              Easy Prescribe structures dual-document encounters around Indian Consumer Protection Act
              (CPA 2019), National Medical Commission (NMC) Registered Medical Practitioner
              Regulations, and Supreme Court principles on real &amp; informed consent (Samira Kohli
              vs. Dr. Prabha Manchanda).
            </p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <BookOpenCheck className="h-4 w-4 text-teal-700" aria-hidden="true" />
            <h3>Informed Consent &amp; DAMA Principles</h3>
          </div>
          <ul className="list-disc pl-5 text-xs text-slate-700 space-y-2 leading-relaxed">
            <li>
              <strong>Real Consent, Not Blanket Signatures:</strong> Generic admission forms do not
              constitute valid procedure consent. Each template documents procedure nature, specific
              material complications, and reasonable alternatives.
            </li>
            <li>
              <strong>Mandatory Friction Gates:</strong> Procedure consents and DAMA/LAMA refusals
              cannot be exported until pre-procedure safety checks (allergies, coagulation, site
              marking) and capacity/risk disclosures are explicitly verified.
            </li>
            <li>
              <strong>DAMA / LAMA Documentation:</strong> Captures independent witness details,
              patient/attendant comprehension, grave consequences explained, and explicit notice of
              unconditional right to return for emergency care.
            </li>
          </ul>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <Languages className="h-4 w-4 text-teal-700" aria-hidden="true" />
            <h3>Regional Language Vetting Protocol</h3>
          </div>
          <ul className="list-disc pl-5 text-xs text-slate-700 space-y-2 leading-relaxed">
            <li>
              <strong>Paired Side-by-Side Layout:</strong> English and regional scripts (Hindi,
              Kannada, Tamil, Marathi) appear side-by-side so patients understand what they sign
              while clinicians and auditors verify exact medical terminology.
            </li>
            <li>
              <strong>No Softened Risk Phrasing:</strong> Regional translations preserve grave
              clinical terms (e.g., hemorrhage, perforation, cardiac arrest, mortality) rather than
              euphemisms.
            </li>
            <li>
              <strong>Visual Medication Literacy:</strong> Morning / Afternoon / Night and meal
              timing cues reduce dosing errors among elderly patients and caregivers.
            </li>
          </ul>
        </section>
      </div>

      <section className="rounded-xl border border-amber-300 bg-amber-50 p-5 flex items-start gap-3">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-800" aria-hidden="true" />
        <div className="space-y-1 text-xs text-amber-950 leading-relaxed">
          <h3 className="font-bold text-sm">Mandatory Pre-Deployment Clinical &amp; Legal Review</h3>
          <p>
            Before deploying these templates in live clinical care, your hospital&apos;s medico-legal
            advisor (familiar with state clinical establishment rules, CPA 2019, and NMC guidelines)
            must review all consent and DAMA clauses, and bilingual medical officers fluent in each
            regional language must clinically vet the translated phrases for local dialect accuracy.
          </p>
        </div>
      </section>
    </div>
  );
}
