// Run in a short-lived process. A malformed document must not block the API event loop.
import { getDocument, PasswordResponses } from 'pdfjs-dist/legacy/build/pdf.mjs';
import { fileURLToPath } from 'node:url';
import { recognizeQuestion } from './questionOcr.js';

const assets = fileURLToPath(new URL('../../', import.meta.resolve('pdfjs-dist/legacy/build/pdf.mjs')));

function readLines(items) {
  let previous, line = '';
  const lines = [];
  for (const item of items) {
    if (typeof item.str !== 'string') continue;
    const [x, y] = item.transform.slice(4);
    if (previous && Math.abs(previous.y - y) > Math.max(3, item.height * 0.65)) {
      lines.push(line);
      line = '';
    }
    if (line && previous && x - previous.end > item.height * 0.15) line += ' ';
    line += item.str;
    previous = { y, end: x + item.width };
    if (item.hasEOL) {
      lines.push(line);
      line = '';
      previous = null;
    }
  }
  return [...lines, line].join('\n').replace(/\0/g, '').trim();
}

async function scanImage(pdf, page) {
  const { width, height } = page.getViewport({ scale: 1 });
  const scale = Math.min(2400 / Math.max(width, height), Math.sqrt(4000000 / (width * height)));
  const viewport = page.getViewport({ scale });
  const surface = pdf.canvasFactory.create(Math.ceil(viewport.width), Math.ceil(viewport.height));
  try {
    await page.render({ canvas: surface.canvas, canvasContext: surface.context, viewport }).promise;
    return await recognizeQuestion(surface.canvas.toBuffer('image/png'));
  } finally {
    pdf.canvasFactory.destroy(surface);
  }
}

async function extract({ buffer, start }) {
  const job = getDocument({
    data: new Uint8Array(buffer), isEvalSupported: false, useSystemFonts: false,
    standardFontDataUrl: assets + 'standard_fonts/', cMapUrl: assets + 'cmaps/', cMapPacked: true,
    wasmUrl: assets + 'wasm/', maxImageSize: 25000000, verbosity: 0,
  });
  try {
    const pdf = await job.promise;
    const total = pdf.numPages;
    if (!total || total > 100) return { error: 'Choose a paper with 1–100 pages. Split longer files first.' };
    if (start > total) return { error: 'Page number exceeds the length of this PDF.' };
    const pages = [];
    let scans = 0, length = 0;
    // Bound each request even for image-only papers. The manager continues from the next page.
    for (let n = start; n <= total && pages.length < 25 && scans < 4; n++) {
      const page = await pdf.getPage(n);
      let text = '', ocr = false;
      try {
        text = readLines((await page.getTextContent()).items);
      } catch { /* Retry as a scan. */ }
      if (text.replace(/[^\p{L}\p{N}]/gu, '').length < 24 || text.includes('\uFFFD')) {
        scans++;
        try {
          const scanned = await scanImage(pdf, page);
          if (!text || text.includes('\uFFFD') || scanned.length > text.length + 8) {
            text = scanned;
            ocr = true;
          }
        } catch { /* Keep any usable embedded text and report unreadable pages. */ }
      }
      page.cleanup();
      if (text.length > 60000 || (length += text.length) > 500000) {
        return { error: 'Too much text on these pages. Split the paper into smaller PDFs.' };
      }
      pages.push({ number: n, text, ocr });
    }
    return { total, pages };
  } catch (e) {
    return { error: e.code === PasswordResponses.NEED_PASSWORD
      ? 'Please unlock the PDF before uploading it.' : 'Could not open this PDF. Check the file and try again.' };
  } finally {
    await job.destroy();
  }
}

process.once('message', async input => {
  const result = await extract(input);
  process.send(result, () => process.disconnect());
});
