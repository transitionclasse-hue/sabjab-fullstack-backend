import { fork } from 'node:child_process';
import { createHash } from 'node:crypto';
import { v2 as cloudinary } from 'cloudinary';

export const maxPdfBytes = 10 * 1024 * 1024;
const folder = 'sabjab_pyq_papers/';
const storage = { resource_type: 'raw', type: 'authenticated' };
const validId = id => /^[a-f0-9]{64}$/.test(id);
const publicId = id => folder + id + '.pdf';
const digest = bytes => createHash('sha256').update(bytes).digest('hex');
let scanning = false;
let continuation;

export function readPdf(buffer, start = 1) {
  return new Promise((resolve, reject) => {
    const child = fork(new URL('../utils/pyqPdfWorker.js', import.meta.url), [], {
      serialization: 'advanced', execArgv: ['--max-old-space-size=320'],
      env: { PATH: process.env.PATH }, timeout: 65000, killSignal: 'SIGKILL',
    });
    child.once('error', reject);
    child.once('exit', () => reject(Error('PDF reader stopped')));
    child.once('message', resolve);
    child.send({ buffer, start });
  });
}

function storePdf(id, name, buffer) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream({
      ...storage, public_id: publicId(id), overwrite: false, context: { name },
    }, (err, result) => {
      if (err || result?.public_id !== publicId(id)) reject(Error('PDF storage failed'));
      else resolve();
    });
    stream.on('error', reject);
    stream.end(buffer);
  });
}

async function retrievePdf(id, start) {
  if (start > 1 && continuation?.id === id) return continuation.buffer;
  const url = cloudinary.url(publicId(id), { ...storage, secure: true, sign_url: true });
  const response = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!response.ok || Number(response.headers.get('content-length')) > maxPdfBytes) throw Error();
  const buffer = Buffer.from(await response.arrayBuffer());
  if (buffer.length > maxPdfBytes || digest(buffer) !== id) throw Error();
  return buffer;
}

export async function scanPdf(req, reply) {
  if (scanning) return reply.code(429).send({ message: 'A paper is being scanned. Try again shortly.' });
  scanning = true;
  try {
    let buffer, name, id = req.params.id;
    const start = id ? Number(req.body?.start ?? 1) : 1;
    if (id) {
      if (!validId(id) || !Number.isInteger(start) || start < 1 || start > 100)
        return reply.code(400).send({ message: 'Choose a valid PDF and page.' });
      try { buffer = await retrievePdf(id, start); }
      catch { return reply.code(502).send({ message: 'Could not retrieve the stored PDF. Refresh the list or upload it again.' }); }
    } else {
      const file = req.isMultipart() && await req.file();
      if (!file || file.fieldname !== 'file') return reply.code(400).send({ message: 'Choose a PDF.' });
      buffer = await file.toBuffer();
      if (file.file.truncated || buffer.length > maxPdfBytes)
        return reply.code(413).send({ message: 'Choose a PDF up to 10 MB.' });
      if (!buffer.subarray(0, 5).equals(Buffer.from('%PDF-')))
        return reply.code(400).send({ message: 'Choose a valid PDF file.' });
      name = file.filename?.replace(/[\x00-\x1f|=\\/]/g, '_').slice(0, 160) || 'Paper.pdf';
      id = digest(buffer);
    }
    let result;
    try { result = await readPdf(buffer, start); }
    catch {
      return reply.code(503).send({ message: 'PDF reader unavailable or timed out. Try a smaller paper.' });
    }
    if (result.error) return reply.code(422).send({ message: result.error });
    if (name) {
      try { await storePdf(id, name, buffer); }
      catch { return reply.code(502).send({ message: 'PDF storage failed. Check Cloudinary and retry.' }); }
    }
    // One short-lived buffer avoids downloading the full paper for every OCR batch.
    // Signed downloads also allow continuation on another API instance or a later rescan.
    if (continuation) clearTimeout(continuation.timer);
    continuation = null;
    if (start + result.pages.length <= result.total) {
      continuation = { id, buffer, timer: setTimeout(() => { continuation = null; }, 90000).unref() };
    }
    return reply.send({ id, ...result });
  } finally {
    scanning = false;
  }
}

// File names and sizes live alongside the private originals. MongoDB only holds published PYQs.
export async function listPdfs(req, reply) {
  try {
    const cursor = req.query.cursor;
    const { resources, next_cursor } = await cloudinary.api.resources({
      ...storage, prefix: folder, context: true, max_results: 50,
      ...(typeof cursor === 'string' && cursor && { next_cursor: cursor }),
    });
    const files = resources.map(file => ({
      id: file.public_id.slice(folder.length, -4), name: file.context?.custom?.name || 'Paper.pdf',
      bytes: file.bytes, createdAt: file.created_at,
    })).filter(file => validId(file.id));
    return reply.send({ files, cursor: next_cursor });
  } catch {
    return reply.code(502).send({ message: 'Could not load saved PDFs. Try refreshing.' });
  }
}

export async function deletePdf(req, reply) {
  const { id } = req.params;
  if (!validId(id)) return reply.code(400).send({ message: 'Invalid PDF.' });
  try {
    const { result } = await cloudinary.uploader.destroy(publicId(id), { ...storage, invalidate: true });
    if (!['ok', 'not found'].includes(result)) throw Error();
    if (continuation?.id === id) {
      clearTimeout(continuation.timer);
      continuation = null;
    }
    return reply.send({ deleted: true });
  } catch {
    return reply.code(502).send({ message: 'Could not confirm deletion. Refresh and try again.' });
  }
}
