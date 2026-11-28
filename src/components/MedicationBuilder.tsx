import { Moon, Plus, Sun, Sunrise, Trash2 } from 'lucide-react';
import { MealTiming, MedicationEntry } from '../types/clinical';

interface MedicationBuilderProps {
  medications: MedicationEntry[];
  onAdd: () => void;
  onUpdate: (id: string, patch: Partial<MedicationEntry>) => void;
  onRemove: (id: string) => void;
}

export function MedicationBuilder({
  medications,
  onAdd,
  onUpdate,
  onRemove,
}: MedicationBuilderProps) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Prescribed Regimen &amp; Visual Dosing Schedule
          </h3>
          <p className="text-xs text-slate-500">
            Auto-populates both clinician chart summary and bilingual meal-timing grid.
          </p>
        </div>
        <button
          type="button"
          onClick={onAdd}
          className="inline-flex min-h-[44px] lg:min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Add Medicine</span>
        </button>
      </div>

      {medications.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-4 text-center text-xs text-slate-600">
          No medications added for this encounter. Click &ldquo;Add Medicine&rdquo; if prescribing
          take-home drugs.
        </div>
      ) : (
        <div className="space-y-3">
          {medications.map((med, idx) => (
            <div
              key={med.id}
              className="rounded-lg border border-slate-200 bg-white p-3.5 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-500 tabular-nums">
                  Item {idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() => onRemove(med.id)}
                  aria-label={`Remove medication ${med.name || idx + 1}`}
                  className="inline-flex min-h-[44px] min-w-[44px] lg:min-h-[36px] lg:min-w-[36px] cursor-pointer items-center justify-center rounded-md text-slate-400 hover:bg-rose-50 hover:text-rose-700"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                <div className="sm:col-span-6">
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Drug Name &amp; Strength
                  </label>
                  <input
                    type="text"
                    value={med.name}
                    onChange={(e) => onUpdate(med.id, { name: e.target.value })}
                    placeholder="e.g., Tab. Paracetamol 650 mg"
                    className="w-full rounded-md border border-slate-300 px-2.5 py-2 text-base lg:text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Dose
                  </label>
                  <input
                    type="text"
                    value={med.dose}
                    onChange={(e) => onUpdate(med.id, { dose: e.target.value })}
                    placeholder="1 Tablet"
                    className="w-full rounded-md border border-slate-300 px-2.5 py-2 text-base lg:text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Days
                  </label>
                  <input
                    type="text"
                    value={med.durationDays}
                    onChange={(e) => onUpdate(med.id, { durationDays: e.target.value })}
                    placeholder="5"
                    className="w-full rounded-md border border-slate-300 px-2.5 py-2 text-base lg:text-sm text-slate-900 tabular-nums focus:border-teal-700 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-medium text-slate-600 mr-1">Schedule:</span>
                  <button
                    type="button"
                    onClick={() => onUpdate(med.id, { morning: !med.morning })}
                    className={`inline-flex min-h-[44px] lg:min-h-[38px] cursor-pointer items-center gap-1.5 rounded-md border px-3 py-1 text-xs font-medium transition-colors ${
                      med.morning
                        ? 'border-teal-700 bg-teal-50 text-teal-900'
                        : 'border-slate-200 bg-slate-50 text-slate-500'
                    }`}
                  >
                    <Sunrise className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Morning</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onUpdate(med.id, { afternoon: !med.afternoon })}
                    className={`inline-flex min-h-[44px] lg:min-h-[38px] cursor-pointer items-center gap-1.5 rounded-md border px-3 py-1 text-xs font-medium transition-colors ${
                      med.afternoon
                        ? 'border-teal-700 bg-teal-50 text-teal-900'
                        : 'border-slate-200 bg-slate-50 text-slate-500'
                    }`}
                  >
                    <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Afternoon</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onUpdate(med.id, { night: !med.night })}
                    className={`inline-flex min-h-[44px] lg:min-h-[38px] cursor-pointer items-center gap-1.5 rounded-md border px-3 py-1 text-xs font-medium transition-colors ${
                      med.night
                        ? 'border-teal-700 bg-teal-50 text-teal-900'
                        : 'border-slate-200 bg-slate-50 text-slate-500'
                    }`}
                  >
                    <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Night</span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <label className="text-xs font-medium text-slate-600">Food Rule:</label>
                  <select
                    value={med.mealTiming}
                    onChange={(e) =>
                      onUpdate(med.id, { mealTiming: e.target.value as MealTiming })
                    }
                    className="min-h-[44px] lg:min-h-[38px] rounded-md border border-slate-300 bg-white px-2.5 py-1 text-sm lg:text-xs font-medium text-slate-800 focus:border-teal-700 focus:outline-none"
                  >
                    <option value={MealTiming.AFTER_FOOD}>After Food</option>
                    <option value={MealTiming.BEFORE_FOOD}>Before Food</option>
                    <option value={MealTiming.WITH_FOOD}>With Food</option>
                    <option value={MealTiming.ANYTIME}>Anytime</option>
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
