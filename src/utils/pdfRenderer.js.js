import * as pdfjsLib from "pdfjs-dist";
import pdfWorker from "pdfjs-dist/build/pdf.worker?url";

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

export async function renderPdfToCanvas(file) {
  const fileUrl = URL.createObjectURL(file);

  const pdfDoc = await pdfjsLib.getDocument(fileUrl).promise;
  const firstPage = await pdfDoc.getPage(1);

  const view = firstPage.getViewport({ scale: 2 });

  const pageCanvas = document.createElement("canvas");
  pageCanvas.width = view.width;
  pageCanvas.height = view.height;

  const ctx = pageCanvas.getContext("2d");

  await firstPage.render({
    canvasContext: ctx,
    viewport: view,
  }).promise;

  return pageCanvas;
}
