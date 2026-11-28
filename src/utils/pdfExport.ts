import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';

function addElementImageToPdf(
  pdf: jsPDF,
  imgDataUrl: string,
  imgWidthPx: number,
  imgHeightPx: number,
  isFirstSection: boolean,
  fitSinglePage: boolean
): void {
  const pageWidthMm = pdf.internal.pageSize.getWidth();
  const pageHeightMm = pdf.internal.pageSize.getHeight();
  const marginMm = 8;
  const printableWidthMm = pageWidthMm - marginMm * 2;
  const printableHeightMm = pageHeightMm - marginMm * 2;

  if (!isFirstSection) {
    pdf.addPage();
  }

  if (fitSinglePage) {
    const scale = Math.min(printableWidthMm / imgWidthPx, printableHeightMm / imgHeightPx);
    const drawWidthMm = imgWidthPx * scale;
    const drawHeightMm = imgHeightPx * scale;
    const offsetX = marginMm + (printableWidthMm - drawWidthMm) / 2;
    pdf.addImage(imgDataUrl, 'PNG', offsetX, marginMm, drawWidthMm, drawHeightMm);
    return;
  }

  const renderedHeightMm = (imgHeightPx * printableWidthMm) / imgWidthPx;
  let heightLeft = renderedHeightMm;
  let positionMm = marginMm;

  pdf.addImage(imgDataUrl, 'PNG', marginMm, positionMm, printableWidthMm, renderedHeightMm);
  heightLeft -= printableHeightMm;

  while (heightLeft > 1) {
    positionMm = marginMm - (renderedHeightMm - heightLeft);
    pdf.addPage();
    pdf.addImage(imgDataUrl, 'PNG', marginMm, positionMm, printableWidthMm, renderedHeightMm);
    heightLeft -= printableHeightMm;
  }
}

async function waitForNextPaint(): Promise<void> {
  if (typeof requestAnimationFrame !== 'function') return;
  await new Promise<void>((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
  });
}

async function waitForImagesReady(element: HTMLElement): Promise<void> {
  const images = Array.from(element.querySelectorAll('img'));
  if (images.length === 0) return;

  await Promise.all(
    images.map(
      (img) =>
        new Promise<void>((resolve) => {
          if (img.complete) {
            resolve();
            return;
          }
          const timer = setTimeout(resolve, 400);
          const done = () => {
            clearTimeout(timer);
            resolve();
          };
          img.addEventListener('load', done, { once: true });
          img.addEventListener('error', done, { once: true });
        })
    )
  );
}

async function captureCleanElementPng(element: HTMLElement): Promise<{
  dataUrl: string;
  width: number;
  height: number;
}> {
  element.classList.add('pdf-exporting');
  try {
    await waitForNextPaint();
    await waitForImagesReady(element);
    const rect = element.getBoundingClientRect();
    const captureWidth = Math.max(Math.round(rect.width), element.scrollWidth, 794);
    const captureHeight = Math.max(Math.round(rect.height), element.scrollHeight, 400);

    const dataUrl = await toPng(element, {
      backgroundColor: '#ffffff',
      pixelRatio: 2,
      cacheBust: true,
      skipFonts: true,
      width: captureWidth,
      height: captureHeight,
      filter: (node) => {
        if (node instanceof HTMLElement && node.classList.contains('no-print')) {
          return false;
        }
        return true;
      },
    });

    return {
      dataUrl,
      width: captureWidth,
      height: captureHeight,
    };
  } finally {
    element.classList.remove('pdf-exporting');
  }
}

export async function exportDualDocumentsToPdf(params: {
  clinicianElement: HTMLElement | null;
  patientElement: HTMLElement | null;
  fileName: string;
  fitSinglePage?: boolean;
}): Promise<void> {
  const { clinicianElement, patientElement, fileName, fitSinglePage = !patientElement } = params;

  if (!clinicianElement && !patientElement) {
    throw new Error('Printable document elements are not mounted.');
  }

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  let isFirstSection = true;

  if (clinicianElement) {
    const { dataUrl, width, height } = await captureCleanElementPng(clinicianElement);
    addElementImageToPdf(pdf, dataUrl, width, height, isFirstSection, fitSinglePage);
    isFirstSection = false;
  }

  if (patientElement) {
    const { dataUrl, width, height } = await captureCleanElementPng(patientElement);
    addElementImageToPdf(pdf, dataUrl, width, height, isFirstSection, fitSinglePage);
  }

  pdf.save(fileName);
}
