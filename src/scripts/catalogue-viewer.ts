import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { EventBus, PDFLinkService, PDFViewer } from 'pdfjs-dist/web/pdf_viewer.mjs';

GlobalWorkerOptions.workerSrc = workerUrl;

const container = document.querySelector<HTMLDivElement>('#catalogue-scroll')!;
const viewer = document.querySelector<HTMLDivElement>('#catalogue-viewer')!;
const status = document.querySelector<HTMLParagraphElement>('#catalogue-status')!;
const eventBus = new EventBus();
const linkService = new PDFLinkService({ eventBus, externalLinkTarget: 2 });
const pdfViewer = new PDFViewer({
  container,
  viewer,
  eventBus,
  linkService,
  // Render only nearby pages and keep memory bounded on long catalogues.
  maxCanvasPixels: 8_388_608,
});
linkService.setViewer(pdfViewer);

eventBus.on('pagesinit', () => {
  status.hidden = true;
  pdfViewer.currentScaleValue = 'page-width';
  // Fitting a PDF normally scrolls to page 1. Start with the site header visible.
  container.scrollTop = 0;
  pdfViewer.update();
});
eventBus.on('pagerendered', ({ error }: { error?: Error }) => {
  if (error) {
    status.hidden = false;
    status.textContent = 'This page could not be displayed. Use Open PDF or Download PDF above.';
  }
});

let resizeTimer: ReturnType<typeof setTimeout>;
new ResizeObserver(() => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    if (pdfViewer.pdfDocument) {
      const atTop = container.scrollTop === 0;
      pdfViewer.currentScaleValue = 'page-width';
      if (atTop) container.scrollTop = 0;
      pdfViewer.update();
    }
  }, 150);
}).observe(container);

async function loadCatalogue() {
  try {
    const pdf = await getDocument({
      url: viewer.dataset.pdf!,
      cMapUrl: '/pdfjs/cmaps/',
      cMapPacked: true,
      standardFontDataUrl: '/pdfjs/standard_fonts/',
      wasmUrl: '/pdfjs/wasm/',
      // Report broken PDF streams instead of silently painting empty pages.
      stopAtErrors: true,
    }).promise;
    pdfViewer.setDocument(pdf);
    linkService.setDocument(pdf);
  } catch (error) {
    console.error('Unable to load catalogue:', error);
    status.hidden = false;
    status.textContent = 'The catalogue could not be loaded. Use Open PDF or Download PDF above.';
  }
}

void loadCatalogue();
