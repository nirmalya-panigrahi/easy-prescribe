import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const { toPngMock, saveMock, addImageMock } = vi.hoisted(() => ({
  toPngMock: vi.fn(),
  saveMock: vi.fn(),
  addImageMock: vi.fn(),
}));

vi.mock('html-to-image', () => ({
  toPng: toPngMock,
}));

vi.mock('jspdf', () => ({
  jsPDF: class MockJsPDF {
    internal = {
      pageSize: {
        getWidth: () => 210,
        getHeight: () => 297,
      },
    };
    addImage = addImageMock;
    addPage = vi.fn();
    save = saveMock;
  },
}));

import App from '../App';
import { VisualRxA4Sheet } from '../components/VisualRxA4Sheet';
import { VISUAL_RX_PRESETS } from '../data/visualRxPresets';
import { createInitialDraft } from '../hooks/useEncounterDraft';
import { RegionalLanguage } from '../types/clinical';

describe('VisualRxA4Sheet (Screen-Independent Fixed A4 Layout)', () => {
  beforeEach(() => {
    localStorage.clear();
    toPngMock.mockReset();
    saveMock.mockReset();
    addImageMock.mockReset();
  });

  it('Blue Pill: renders fixed 794px width, Arial font, unconditional grid-cols-12, and zero bounding boxes or edit/delete buttons', () => {
    const draft = createInitialDraft();
    draft.patient.fullName = 'Ma. Teresa';
    draft.patient.age = '56';
    draft.patient.sex = 'Female';
    draft.language = RegionalLanguage.HINDI;
    draft.signatures.clinicianSig = 'data:image/png;base64,SIG';
    const rxData = VISUAL_RX_PRESETS[0].data;

    const { container } = render(
      <VisualRxA4Sheet draft={draft} rxData={rxData} hiddenZones={[]} />
    );

    const sheet = screen.getByTestId('a4-export-sheet');
    expect(sheet.style.width).toBe('794px');
    expect(sheet.style.fontFamily).toContain('Arial');

    // Unconditional multi-column grids ensure identical A4 columns regardless of viewport size
    expect(container.querySelectorAll('.grid-cols-12').length).toBeGreaterThanOrEqual(3);

    // Zero interactive buttons, edit/delete icons, or dotted zone bounding boxes
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    expect(container.querySelector('.rx-zone-box')).toBeNull();
    expect(container.querySelector('.no-print')).toBeNull();

    // Renders patient details, table, signature image, and bilingual note
    expect(screen.getByText('Ma. Teresa')).toBeInTheDocument();
    expect(screen.getByAltText('Clinician signature')).toBeInTheDocument();
    expect(screen.getByText(/Paracetamol 650 mg/i)).toBeInTheDocument();
  });

  it('Red Pill: omits hidden zones and handles empty medications and empty patient name safely', () => {
    const draft = createInitialDraft();
    draft.patient.fullName = '';
    draft.medications = [];
    const rxData = VISUAL_RX_PRESETS[0].data;

    render(
      <VisualRxA4Sheet
        draft={draft}
        rxData={rxData}
        hiddenZones={['options_matrix', 'signoff']}
      />
    );

    expect(screen.getByText('Enter Patient Name')).toBeInTheDocument();
    expect(
      screen.getByText(/No oral medicines prescribed at this visit/i)
    ).toBeInTheDocument();
    expect(
      screen.queryByText(/Options for Further Diagnostic Tests/i)
    ).not.toBeInTheDocument();
    expect(screen.queryByText(/Clinician Signature/i)).not.toBeInTheDocument();
  });

  it('Blue Pill: Export PDF in App mounts fixed A4 sheet for capture and unmounts it afterward', async () => {
    const user = userEvent.setup();
    let capturedTestId: string | null = null;
    let capturedWidthStyle: string | null = null;

    toPngMock.mockImplementation(async (el: HTMLElement) => {
      capturedTestId = el.getAttribute('data-testid');
      capturedWidthStyle = el.style.width;
      return 'data:image/png;base64,A4OUT';
    });

    render(<App />);

    expect(screen.queryByTestId('a4-export-sheet')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Export PDF/i }));

    await waitFor(() => {
      expect(saveMock).toHaveBeenCalledTimes(1);
    });

    expect(capturedTestId).toBe('a4-export-sheet');
    expect(capturedWidthStyle).toBe('794px');
    expect(screen.queryByTestId('a4-export-sheet')).not.toBeInTheDocument();
    expect(screen.getByText(/Prescription PDF downloaded/i)).toBeInTheDocument();
  });
});
