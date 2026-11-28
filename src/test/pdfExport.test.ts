import { beforeEach, describe, expect, it, vi } from 'vitest';

const { toPngMock, saveMock, addImageMock, addPageMock } = vi.hoisted(() => ({
  toPngMock: vi.fn(),
  saveMock: vi.fn(),
  addImageMock: vi.fn(),
  addPageMock: vi.fn(),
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
    addPage = addPageMock;
    save = saveMock;
  },
}));

import { exportDualDocumentsToPdf } from '../utils/pdfExport';

describe('exportDualDocumentsToPdf clean capture', () => {
  beforeEach(() => {
    toPngMock.mockReset();
    saveMock.mockReset();
    addImageMock.mockReset();
    addPageMock.mockReset();
  });

  it('Blue Pill: toggles pdf-exporting class during capture and filters out .no-print edit/delete controls', async () => {
    const container = document.createElement('div');
    const padCard = document.createElement('article');
    padCard.className = 'rx-pad-card';
    const section = document.createElement('section');
    section.className = 'rx-zone-box';
    const actions = document.createElement('div');
    actions.className = 'no-print';
    const content = document.createElement('p');
    content.textContent = 'Dr. Attending Clinician';

    section.appendChild(actions);
    section.appendChild(content);
    padCard.appendChild(section);
    container.appendChild(padCard);

    let hadExportingClassDuringCapture = false;
    let filtersOutNoPrint = false;
    let keepsContent = false;

    toPngMock.mockImplementation(
      async (
        el: HTMLElement,
        options?: { filter?: (node: HTMLElement) => boolean }
      ) => {
        hadExportingClassDuringCapture = el.classList.contains('pdf-exporting');
        if (options?.filter) {
          filtersOutNoPrint = options.filter(actions) === false;
          keepsContent = options.filter(content) === true;
        }
        return 'data:image/png;base64,AAA';
      }
    );

    vi.spyOn(container, 'getBoundingClientRect').mockReturnValue({
      width: 900,
      height: 1800,
      top: 0,
      left: 0,
      right: 900,
      bottom: 1800,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    });

    await exportDualDocumentsToPdf({
      clinicianElement: container,
      patientElement: null,
      fileName: 'EasyPrescribe_Test.pdf',
      fitSinglePage: true,
    });

    expect(hadExportingClassDuringCapture).toBe(true);
    expect(filtersOutNoPrint).toBe(true);
    expect(keepsContent).toBe(true);
    expect(toPngMock).toHaveBeenCalledWith(
      container,
      expect.objectContaining({ skipFonts: true })
    );
    expect(container.classList.contains('pdf-exporting')).toBe(false);
    expect(addPageMock).not.toHaveBeenCalled();
    expect(addImageMock).toHaveBeenCalledTimes(1);
    const [, , , , drawWidthMm, drawHeightMm] = addImageMock.mock.calls[0];
    expect(drawWidthMm).toBeLessThanOrEqual(210);
    expect(drawHeightMm).toBeLessThanOrEqual(297);
    expect(saveMock).toHaveBeenCalledWith('EasyPrescribe_Test.pdf');
  });

  it('Red Pill: removes pdf-exporting class cleanly even when capture fails', async () => {
    const container = document.createElement('div');
    toPngMock.mockRejectedValue(new Error('Canvas capture error'));

    await expect(
      exportDualDocumentsToPdf({
        clinicianElement: container,
        patientElement: null,
        fileName: 'Fail.pdf',
      })
    ).rejects.toThrow('Canvas capture error');

    expect(container.classList.contains('pdf-exporting')).toBe(false);
  });
});
