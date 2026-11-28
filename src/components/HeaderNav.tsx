import { FileDown, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { SUPPORTED_LANGUAGES } from '../data/languages';
import { RegionalLanguage } from '../types/clinical';

export type WorkspaceTab = 'visual_rx' | 'archive';

interface HeaderNavProps {
  activeTab: WorkspaceTab;
  onSelectTab: (tab: WorkspaceTab) => void;
  language: RegionalLanguage;
  onSelectLanguage: (lang: RegionalLanguage) => void;
  onExportPdf: () => void;
  isExporting: boolean;
  archiveCount: number;
}

export function HeaderNav({
  activeTab,
  onSelectTab,
  language,
  onSelectLanguage,
  onExportPdf,
  isExporting,
  archiveCount,
}: HeaderNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id: WorkspaceTab) => {
    onSelectTab(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="no-print sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:gap-8 lg:py-3">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('visual_rx')}
          className="inline-flex min-h-[44px] lg:min-h-[38px] cursor-pointer items-center text-left text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
          Easy Prescribe
        </button>

        {/* Zone 2: Visual Rx, Language Dropdown, and Saved Archive */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-4 lg:gap-6 text-sm font-medium text-slate-600"
        >
          <button
            type="button"
            onClick={() => handleNavClick('visual_rx')}
            className={`min-h-[44px] lg:min-h-[38px] cursor-pointer border-b-2 px-1 py-1 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
              activeTab === 'visual_rx'
                ? 'border-teal-700 text-slate-900 font-semibold'
                : 'border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-900'
            }`}
          >
            Visual Rx
          </button>

          <select
            aria-label="Prescription Language"
            value={language}
            onChange={(e) => onSelectLanguage(e.target.value as RegionalLanguage)}
            className="min-h-[44px] lg:min-h-[38px] cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm lg:text-xs font-semibold text-slate-800 whitespace-nowrap shrink-0 focus:border-teal-700 focus:outline-none"
          >
            {SUPPORTED_LANGUAGES.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.code === RegionalLanguage.ENGLISH
                  ? 'English'
                  : `${lang.englishName} (${lang.nativeName})`}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => handleNavClick('archive')}
            className={`min-h-[44px] lg:min-h-[38px] cursor-pointer border-b-2 px-1 py-1 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
              activeTab === 'archive'
                ? 'border-teal-700 text-slate-900 font-semibold'
                : 'border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-900'
            }`}
          >
            {archiveCount > 0 ? `Saved Archive (${archiveCount})` : 'Saved Archive'}
          </button>
        </nav>

        {/* Zone 3: Single primary Export PDF action + mobile drawer button */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onExportPdf}
            disabled={isExporting}
            className="inline-flex min-h-[44px] lg:min-h-[40px] cursor-pointer items-center gap-2 rounded-lg bg-teal-700 px-4 py-2 text-xs sm:text-sm lg:text-xs font-semibold text-white transition-colors hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            <FileDown className="h-4 w-4" aria-hidden="true" />
            <span>{isExporting ? 'Generating PDF…' : 'Export PDF'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-slate-200 bg-white px-4 py-3 md:hidden space-y-2"
        >
          <button
            type="button"
            onClick={() => handleNavClick('visual_rx')}
            className={`w-full min-h-[44px] rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
              activeTab === 'visual_rx'
                ? 'bg-teal-50 text-teal-800 font-semibold'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            Visual Rx
          </button>

          <div className="px-1">
            <label htmlFor="mobile-lang-select" className="block text-xs font-medium text-slate-600 mb-1">
              Prescription Language
            </label>
            <select
              id="mobile-lang-select"
              value={language}
              onChange={(e) => onSelectLanguage(e.target.value as RegionalLanguage)}
              className="w-full min-h-[42px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900"
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.code === RegionalLanguage.ENGLISH
                    ? 'English'
                    : `${lang.englishName} (${lang.nativeName})`}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={() => handleNavClick('archive')}
            className={`w-full min-h-[44px] rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
              activeTab === 'archive'
                ? 'bg-teal-50 text-teal-800 font-semibold'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            {archiveCount > 0 ? `Saved Archive (${archiveCount})` : 'Saved Archive'}
          </button>
        </nav>
      )}
    </header>
  );
}
