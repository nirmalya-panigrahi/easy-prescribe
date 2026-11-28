import { ChevronDown, ChevronRight } from 'lucide-react';
import React, { useState } from 'react';

interface CollapsibleBoxProps {
  title: string;
  hint?: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

export function CollapsibleBox({
  title,
  hint,
  defaultOpen = false,
  children,
}: CollapsibleBoxProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50/70">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="flex w-full min-h-[44px] cursor-pointer items-center justify-between gap-2 px-3.5 py-2.5 text-left transition-colors hover:bg-slate-100/80"
      >
        <div className="min-w-0">
          <div className="text-xs font-semibold text-slate-800">{title}</div>
          {hint && !isOpen && (
            <div className="text-[11px] text-slate-500 truncate">{hint}</div>
          )}
        </div>
        {isOpen ? (
          <ChevronDown className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
        ) : (
          <ChevronRight className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
        )}
      </button>

      {isOpen && (
        <div className="border-t border-slate-200 bg-white p-3.5 rounded-b-lg space-y-3">
          {children}
        </div>
      )}
    </div>
  );
}
