export type VisualRxZoneId =
  | 'letterhead'
  | 'demographics'
  | 'exam_reasoning'
  | 'options_matrix'
  | 'rx_education'
  | 'signoff';

export type AnatomicalDiagramType =
  | 'neck_thyroid'
  | 'chest_thorax'
  | 'abdomen'
  | 'limb_joint'
  | 'freehand_only';

export interface DifferentialBranch {
  id: string;
  label: string;
  probabilityNote: string;
}

export interface DiagnosticOptionRow {
  id: string;
  optionName: string;
  benefit: string;
  risk: string;
  cost: string;
  availability: string;
  isRecommended: boolean;
}

export interface EducationBranchItem {
  id: string;
  category: string;
  subItems: string;
  clinicalNote: string;
}

export interface VisualRxData {
  presetId: string;
  facilityAddress: string;
  visitDate: string;
  chiefConcern: string;
  diagramType: AnatomicalDiagramType;
  sketchDataUrl: string | null;
  examBullets: string[];
  vitalsSummary: string;
  primaryImpression: string;
  reasoningQuestion: string;
  differentialBranches: DifferentialBranch[];
  reasoningConclusion: string;
  optionsHeading: string;
  diagnosticOptions: DiagnosticOptionRow[];
  patientPreferenceNote: string;
  educationTitle: string;
  educationBranches: EducationBranchItem[];
  additionalRxNotes: string;
}

export interface VisualRxZoneMeta {
  id: VisualRxZoneId;
  zoneNumber: string;
  title: string;
  subtitle: string;
}
