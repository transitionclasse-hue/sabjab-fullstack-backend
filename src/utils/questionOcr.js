let readingPage = false;
function fail(status, message) {
  throw Object.assign(new Error(message), { status });
}

export async function decodeQuestionImage(raw) {
  if (typeof raw !== 'string' || !raw || raw.length > 12 * 1024 * 1024)
    fail(400, 'Choose a JPEG or PNG under 9 MB.');
  const image = Buffer.from(raw.replace(/^data:image\/(png|jpeg);base64,/, ''), 'base64');
  const { imageSize } = await import('image-size');
  try {
    const { width, height, type } = imageSize(image);
    if (!['jpg', 'png'].includes(type) || !width || !height || width * height > 20000000)
      throw Error();
  } catch {
    fail(400, 'Use a cropped JPEG or PNG up to 20 megapixels.');
  }
  return image;
}

export async function readQuestionImage(raw) {
  if (readingPage) fail(429, 'Another page is being scanned. Try again shortly.');
  const image = await decodeQuestionImage(raw);
  return recognizeQuestion(image);
}

export async function recognizeQuestion(image) {
  if (readingPage) fail(429, 'Please retry after the current scan.');
  readingPage = true;
  try {
    const { default: ocr } = await import('tesseract.js');
    const { default: english } = await import('@tesseract.js-data/eng');
    const { data } = await ocr.recognize(image, 'eng', { langPath: english.langPath, cacheMethod: 'none', errorHandler: () => {} });
    const text = data.text.trim();
    if (!text) fail(422, 'No text detected. Crop the page and use better lighting.');
    return text;
  } catch (err) {
    if (err.status === 422) throw err;
    fail(422, 'Could not read this image. Try a clearer photo or paste text.');
  } finally {
    readingPage = false;
  }
}

export async function scanPyqs(req, reply) {
  try {
    return reply.send({ text: await readQuestionImage(req.body?.imageBase64) });
  } catch (err) {
    return reply.code(err.status || 500).send({ message: err.status ? err.message : 'Scan unavailable.' });
  }
}
