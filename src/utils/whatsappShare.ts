import { UI_BILINGUAL_LABELS } from '../data/languages';
import { PatientBilingualDocument } from '../types/clinical';

export function formatWhatsAppSummary(
  patientDoc: PatientBilingualDocument,
  recordId: string
): string {
  const lines: string[] = [];
  const titleEn = patientDoc.title.en;
  const titleReg = patientDoc.title[patientDoc.language];

  lines.push(`*${titleEn}*`);
  lines.push(`${titleReg}`);
  lines.push(`Ref: ${recordId} | ${patientDoc.timestampDisplay}`);
  lines.push(`Patient: ${patientDoc.patientLine}`);
  lines.push('');
  lines.push(`*${patientDoc.conditionOrProcedure.en}*`);
  lines.push(`${patientDoc.conditionOrProcedure[patientDoc.language]}`);
  lines.push('');
  lines.push(`*${patientDoc.redFlagHeading.en}*`);
  patientDoc.redFlags.forEach((rf, idx) => {
    lines.push(`${idx + 1}. ${rf.en}`);
    lines.push(`   ${rf.regional}`);
  });

  if (patientDoc.medications.length > 0) {
    lines.push('');
    lines.push('*Medicines:*');
    patientDoc.medications.forEach((med) => {
      const slot = `${med.morning ? 'M' : '-'}/${med.afternoon ? 'A' : '-'}/${
        med.night ? 'N' : '-'
      }`;
      const meal = UI_BILINGUAL_LABELS.mealTiming[med.mealTiming].en;
      lines.push(`- ${med.name} (${med.dose}) | ${slot} | ${meal} | ${med.durationDays}d`);
    });
  }

  lines.push('');
  lines.push(`Follow-up: ${patientDoc.followUp.en}`);
  lines.push(`Emergency Contact: ${patientDoc.emergencyContact}`);

  return lines.join('\n');
}
