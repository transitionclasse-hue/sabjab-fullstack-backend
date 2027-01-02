import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Writable } from 'node:stream';
import Fastify from 'fastify';
import jwt from 'jsonwebtoken';
import { v2 as cloudinary } from 'cloudinary';
import { createCanvas } from '@napi-rs/canvas';
import { managerRoutes } from '../src/routes/manager.js';
import { readPdf } from '../src/controllers/pyqPdf.js';
import { submitTestAttempt } from '../src/controllers/educationController.js';
import { EduQuestion } from '../src/models/education.js';
import { extractRows, selectedQuestions } from '../../sabjab-Manager/src/utils/pyqPdf.js';

const paper = { board: 'CBSE', exam: 'class7', subject: 'Science', chapter: 'Motion', year: '2025' };

// Build a small real PDF in memory. No files, language downloads or external services.
function samplePdf(image, count = 1) {
  const stream = (data, props = '') => Buffer.concat([Buffer.from('<< ' + props + ' /Length ' + data.length + ' >>\nstream\n'),
    Buffer.from(data), Buffer.from('\nendstream')]);
  const commands = image ? 'q 640 0 0 350 0 0 cm /I Do Q' :
    'BT /F 14 Tf 60 300 Td (Q1. What is speed?) Tj 0 -25 Td (Q2. What is heat?) Tj ET';
  const resources = image ? '/XObject << /I 4 0 R >>' : '/Font << /F 4 0 R >>';
  const kids = Array.from({ length: count }, (_, i) => (i ? 5 + i : 3) + ' 0 R').join(' ');
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>', '<< /Type /Pages /Count ' + count + ' /Kids [' + kids + '] >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 640 350] /Resources << ' + resources + ' >> /Contents 5 0 R >>',
    image ? stream(image, '/Type /XObject /Subtype /Image /Width 1280 /Height 700 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode')
      : '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>', stream(commands),
  ];
  for (let i = 1; i < count; i++) objects.push(objects[2]);
  const size = objects.length + 1;
  let pdf = Buffer.from('%PDF-1.4\n');
  let xref = 'xref\n0 ' + size + '\n0000000000 65535 f \n';
  objects.forEach((obj, i) => {
    xref += String(pdf.length).padStart(10, '0') + ' 00000 n \n';
    pdf = Buffer.concat([pdf, Buffer.from(i + 1 + ' 0 obj\n'), Buffer.from(obj), Buffer.from('\nendobj\n')]);
  });
  return Buffer.concat([pdf, Buffer.from(xref + 'trailer << /Root 1 0 R /Size ' + size + ' >>\nstartxref\n' + pdf.length + '\n%%EOF')]);
}

test('long papers continue at the next page and enforce the page limit', async () => {
  const pdf = samplePdf(null, 26);
  const first = await readPdf(pdf);
  assert.equal(first.total, 26);
  assert.equal(first.pages.length, 25);
  const last = await readPdf(pdf, 26);
  assert.deepEqual(last.pages.map(p => p.number), [26]);
  assert.match((await readPdf(samplePdf(null, 101))).error, /100 pages/);
});

test('real image-only PDF is rendered and scanned without a text layer', async () => {
  const canvas = createCanvas(1280, 700);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = 'white';
  ctx.fillRect(0, 0, 1280, 700);
  ctx.fillStyle = 'black';
  ctx.font = '42px Arial';
  ctx.fillText('1. What is the capital of India?', 100, 120);
  ctx.fillText('2. When did India become independent?', 100, 220);
  const { pages } = await readPdf(samplePdf(canvas.toBuffer('image/jpeg')));
  assert.ok(pages[0].ocr);
  const { rows } = extractRows(pages);
  assert.equal(rows.length, 2);
  assert.match(rows[0].question, /capital of India/i);
});

test('paper parsing preserves choices and page breaks, stops at keys and supports manual splits', () => {
  const result = extractRows([
    { number: 1, text: 'Section A\nQ.1. Speed of light?\n(1) 1.5\n(2) 3.0\nPage 1 of 2' },
    { number: 2, text: '(3) 3.5\n(4) 4\nQ2: What is force?\nAnswer key\n1. B' },
  ]);
  assert.equal(result.rows.length, 2);
  assert.equal(result.rows[0].question, 'Speed of light?\n(1) 1.5\n(2) 3.0\n(3) 3.5\n(4) 4');
  assert.equal(result.rows[1].question, 'What is force?');
  assert.ok(result.keyFound);
  const numeric = extractRows([{ number: 1, text: '1. First?\n1) Yes\n2) No\nAnswer: Yes\n2. Second?\n3.14' }]);
  assert.deepEqual(numeric.rows.map(row => row.question), ['First?\n1) Yes\n2) No', 'Second?\n3.14']);
  const fallback = extractRows([{ number: 1, text: 'What is speed?\nWhat is force?' }]);
  assert.ok(fallback.fallback);
  assert.deepEqual(selectedQuestions(fallback.rows, 'Motion'), []);
  assert.deepEqual(selectedQuestions([{ question: 'One\n---\nTwo', included: true }], 'Motion'),
    [{ question: 'One', chapter: 'Motion' }, { question: 'Two', chapter: 'Motion' }]);
});

test('manager PDF lifecycle, publication and deletion leave independent, ungraded PYQs', async t => {
  const app = Fastify();
  await app.register(managerRoutes, { prefix: '/api' });
  t.after(() => app.close());
  const path = '/api/manager/edu/pyq-pdfs';
  const request = (method, suffix = '', payload, headers) => app.inject({
    method, url: path + suffix, headers: { authorization: 'Bearer manager', ...headers }, payload,
  });
  t.mock.method(jwt, 'verify', token => ({ role: token === 'manager' ? 'Manager' : 'Customer' }));
  assert.equal((await app.inject({ method: 'GET', url: path })).statusCode, 401);
  assert.equal((await request('DELETE', '/abc', null, { authorization: 'Bearer other' })).statusCode, 403);
  assert.equal((await request('DELETE', '/abc')).statusCode, 400);

  let saved, options;
  const upload = t.mock.method(cloudinary.uploader, 'upload_stream', (opts, callback) => {
    options = opts;
    return new Writable({ write(chunk, encoding, done) { saved = chunk; done(); },
      final(done) { callback(null, { public_id: opts.public_id }); done(); } });
  });
  const send = bytes => request('POST', '', Buffer.concat([
    Buffer.from('--sample\r\nContent-Disposition: form-data; name="file"; filename="Exam.pdf"\r\nContent-Type: application/pdf\r\n\r\n'),
    bytes, Buffer.from('\r\n--sample--\r\n'),
  ]), { 'content-type': 'multipart/form-data; boundary=sample' });
  assert.equal((await send(Buffer.from('no'))).statusCode, 400);
  assert.equal((await send(Buffer.from('%PDF-not-a-document'))).statusCode, 422);
  assert.equal(upload.mock.callCount(), 0);
  const pdf = samplePdf();
  const response = await send(pdf);
  assert.equal(response.statusCode, 200, response.body);
  const { id, pages } = response.json();
  assert.deepEqual(saved, pdf);
  assert.equal(options.type, 'authenticated');
  assert.equal(options.overwrite, false);
  assert.equal(options.resource_type, 'raw');
  assert.equal(options.context.name, 'Exam.pdf');
  assert.equal(pages[0].ocr, false);
  assert.equal(options.public_id, 'sabjab_pyq_papers/' + id + '.pdf');
  t.mock.method(cloudinary.api, 'resources', async opts => {
    assert.equal(opts.type, 'authenticated');
    return { resources: [{ public_id: options.public_id, context: { custom: options.context }, bytes: saved.length }] };
  });
  const listing = (await request('GET')).json();
  assert.equal(listing.files[0].name, 'Exam.pdf');
  assert.equal(listing.files[0].id, id);
  t.mock.method(cloudinary, 'url', (name, opts) => {
    assert.equal(name, options.public_id);
    assert.ok(opts.secure && opts.sign_url);
    return 'https://example.invalid/private';
  });
  t.mock.method(globalThis, 'fetch', async () => new Response(saved));
  assert.deepEqual((await request('POST', '/' + id + '/scan', { start: 1 })).json().pages, pages);

  const bank = [];
  t.mock.method(EduQuestion, 'find', ({ questionCode }) => ({
    select() { return this; }, lean: async () => bank.filter(q => questionCode.$in.includes(q.questionCode)),
  }));
  t.mock.method(EduQuestion, 'insertMany', async docs => {
    for (const doc of docs) await new EduQuestion(doc).validate();
    bank.push(...docs);
    return docs;
  });
  const { rows } = extractRows(pages);
  assert.equal(rows.length, 2);
  rows[1].chapter = 'Heat';
  const questions = selectedQuestions(rows, paper.chapter);
  questions[0].answer = 'made up';
  const publish = list => request('POST', '/publish', { paper, questions: list });
  assert.equal((await publish([...questions, { question: '' }])).statusCode, 400);
  assert.equal(bank.length, 0);
  assert.deepEqual((await publish([...questions, questions[0]])).json(), { published: 2, skipped: 1 });
  assert.deepEqual((await publish(questions)).json(), { published: 0, skipped: 2 });
  assert.deepEqual(bank.map(q => q.chapter), ['Motion', 'Heat']);
  assert.ok(bank.every(q => q.practiceOnly && q.isPyq && !q.answer && !q.marks && q.status === 'published'));
  assert.equal(bank[0].question, 'What is speed?');
  const attempt = await submitTestAttempt({ headers: {}, body: { answers: [bank[0]] } },
    { code: n => ({ send: () => n }) });
  assert.equal(attempt, 400);

  const destroy = t.mock.method(cloudinary.uploader, 'destroy', async () => ({ result: 'failed' }));
  assert.equal((await request('DELETE', '/' + id)).statusCode, 502);
  destroy.mock.mockImplementation(async (key, opts) => {
    assert.equal(key, options.public_id);
    assert.ok(opts.invalidate && opts.type === 'authenticated' && opts.resource_type === 'raw');
    saved = null;
    return { result: 'ok' };
  });
  assert.deepEqual((await request('DELETE', '/' + id)).json(), { deleted: true });
  assert.equal(saved, null);
  assert.equal(bank.length, 2);
});

test('the PDF picker and controls match in both manager clients', () => {
  for (const file of ['components/PyqControls.js', 'components/PyqPdf.js', 'utils/pyqPdf.js']) {
    const read = dir => readFileSync(new URL('../../' + dir + '/src/' + file, import.meta.url), 'utf8');
    assert.equal(read('manager-website'), read('sabjab-Manager'));
  }
});
