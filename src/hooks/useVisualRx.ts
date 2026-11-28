import { useCallback, useState } from 'react';
import { VISUAL_RX_PRESETS } from '../data/visualRxPresets';
import type {
  DiagnosticOptionRow as OptRow,
  DifferentialBranch as DiffBranch,
  EducationBranchItem as EdBranch,
  VisualRxData as RxData,
  VisualRxZoneId as ZoneId,
} from '../types/visualRx';

export function createInitialVisualRx(presetId = 'thyroid_neck_mass'): RxData {
  const found =
    VISUAL_RX_PRESETS.find((p) => p.id === presetId) ?? VISUAL_RX_PRESETS[0];
  return structuredClone(found.data);
}

export function useVisualRx() {
  const [rxData, setRxData] = useState<RxData>(() => createInitialVisualRx());
  const [activeZone, setActiveZone] = useState<ZoneId | null>(null);
  const [hiddenZones, setHiddenZones] = useState<ZoneId[]>([]);

  const selectPreset = useCallback((presetId: string) => {
    setRxData(createInitialVisualRx(presetId));
    setHiddenZones([]);
  }, []);

  const hideZone = useCallback((zone: ZoneId) => {
    setHiddenZones((prev) => (prev.includes(zone) ? prev : [...prev, zone]));
    setActiveZone((curr) => (curr === zone ? null : curr));
  }, []);

  const restoreAllZones = useCallback(() => {
    setHiddenZones([]);
  }, []);

  const updateRxField = useCallback(
    <K extends keyof RxData>(field: K, value: RxData[K]) => {
      setRxData((prev) => ({ ...prev, [field]: value }));
    },
    []
  );

  const addExamBullet = useCallback(() => {
    setRxData((prev) => ({
      ...prev,
      examBullets: [...prev.examBullets, 'New clinical finding'],
    }));
  }, []);

  const updateExamBullet = useCallback((index: number, value: string) => {
    setRxData((prev) => ({
      ...prev,
      examBullets: prev.examBullets.map((b, i) => (i === index ? value : b)),
    }));
  }, []);

  const removeExamBullet = useCallback((index: number) => {
    setRxData((prev) => ({
      ...prev,
      examBullets: prev.examBullets.filter((_, i) => i !== index),
    }));
  }, []);

  const updateDifferentialBranch = useCallback(
    (id: string, patch: Partial<DiffBranch>) => {
      setRxData((prev) => ({
        ...prev,
        differentialBranches: prev.differentialBranches.map((b) =>
          b.id === id ? { ...b, ...patch } : b
        ),
      }));
    },
    []
  );

  const addDiagnosticOption = useCallback(() => {
    const newOpt: OptRow = {
      id: `opt_${Date.now()}`,
      optionName: `${rxData.diagnosticOptions.length + 1}. Diagnostic / Treatment Option`,
      benefit: 'Direct / Supportive',
      risk: 'Low',
      cost: 'Moderate',
      availability: 'Available',
      isRecommended: false,
    };
    setRxData((prev) => ({
      ...prev,
      diagnosticOptions: [...prev.diagnosticOptions, newOpt],
    }));
  }, [rxData.diagnosticOptions.length]);

  const updateDiagnosticOption = useCallback(
    (id: string, patch: Partial<OptRow>) => {
      setRxData((prev) => ({
        ...prev,
        diagnosticOptions: prev.diagnosticOptions.map((opt) =>
          opt.id === id ? { ...opt, ...patch } : opt
        ),
      }));
    },
    []
  );

  const removeDiagnosticOption = useCallback((id: string) => {
    setRxData((prev) => ({
      ...prev,
      diagnosticOptions: prev.diagnosticOptions.filter((opt) => opt.id !== id),
    }));
  }, []);

  const updateEducationBranch = useCallback(
    (id: string, patch: Partial<EdBranch>) => {
      setRxData((prev) => ({
        ...prev,
        educationBranches: prev.educationBranches.map((ed) =>
          ed.id === id ? { ...ed, ...patch } : ed
        ),
      }));
    },
    []
  );

  const addEducationBranch = useCallback(() => {
    const newEd: EdBranch = {
      id: `ed_${Date.now()}`,
      category: 'Category',
      subItems: 'Key subtypes',
      clinicalNote: 'Clinical implication',
    };
    setRxData((prev) => ({
      ...prev,
      educationBranches: [...prev.educationBranches, newEd],
    }));
  }, []);

  const removeEducationBranch = useCallback((id: string) => {
    setRxData((prev) => ({
      ...prev,
      educationBranches: prev.educationBranches.filter((ed) => ed.id !== id),
    }));
  }, []);

  return {
    rxData,
    activeZone,
    hiddenZones,
    setActiveZone,
    hideZone,
    restoreAllZones,
    selectPreset,
    updateRxField,
    addExamBullet,
    updateExamBullet,
    removeExamBullet,
    updateDifferentialBranch,
    addDiagnosticOption,
    updateDiagnosticOption,
    removeDiagnosticOption,
    updateEducationBranch,
    addEducationBranch,
    removeEducationBranch,
  };
}
