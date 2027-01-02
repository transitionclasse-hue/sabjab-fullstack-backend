import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { v2 as cloudinary } from 'cloudinary';
import ocr from 'tesseract.js';
import { EduQuestion } from '../src/models/education.js';
import { publishPhotoPyq } from '../src/controllers/pyqPhoto.js';
import { preparePyq } from '../src/controllers/pyqImport.js';
import { listQuestions, generatePaper, submitTestAttempt } from '../src/controllers/educationController.js';

const paper = { board: 'CBSE', exam: 'class7', subject: 'Science', chapter: 'Motion', year: '2025' };
const imageBase64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/aE0AAAAASUVORK5CYII=';
const reply = { send: data => data, code: status => ({ send: data => ({ status, ...data }) }) };
const send = (overrides = {}) => publishPhotoPyq({ body: { ...paper, imageBase64, ...overrides } }, reply);

test('photo publication needs no key, tolerates failed OCR and is idempotent per paper', async t => {
  const bank = new Map();
  t.mock.method(EduQuestion, 'exists', async ({questionCode}) => bank.has(questionCode));
  t.mock.method(EduQuestion, 'create', async data => {
    await new EduQuestion(data).validate();
    bank.set(data.questionCode, data);
  });
  const upload = t.mock.method(cloudinary.uploader, 'upload', async (uri, options) => {
    assert.equal(uri, 'data:image/png;base64,' + imageBase64);
    assert.equal(options.overwrite, false);
    return { secure_url: 'https://example.org/' + options.public_id + '.png' };
  });
  const scan = t.mock.method(ocr, 'recognize', async () => { throw Error('No text'); });
  const first = await send({answer:'fake', type:'MCQ', marks:4, correctOptionIndex:0});
  assert.equal(first.alreadyPublished, false);
  const doc = bank.get(first.questionCode);
  assert.equal(doc.status, 'published');
  assert.ok(doc.isPyq && doc.practiceOnly && doc.imageUrl && doc.question);
  assert.equal(doc.type, 'Subjective');
  assert.equal(doc.answer, '');
  assert.equal(doc.correctOptionIndex, -1);
  assert.equal(doc.marks, 0);
  assert.equal(doc.negativeMarks, 0);
  for (const key of Object.keys(paper)) assert.equal(doc[key], paper[key]);
  assert.equal((await send()).alreadyPublished, true);
  assert.equal(upload.mock.callCount(), 1);
  scan.mock.mockImplementation(async () => ({data: {text: 'Define speed.'}}));
  const next = await send({year: '2024'});
  assert.equal(bank.get(next.questionCode).question, 'Define speed.');
  assert.equal(bank.size, 2);

  t.mock.method(EduQuestion, 'countDocuments', async () => bank.size);
  t.mock.method(EduQuestion, 'find', filter => ({
    sort() { return this; }, skip() { return this; }, limit() { return this; },
    lean: async () => filter.practiceOnly?.$ne ? [] : [...bank.values()],
  }));
  const list = await listQuestions({query: {pyqOnly:'1'}}, reply);
  assert.ok(list.questions.every(q => q.practiceOnly && q.imageUrl && !q.answer && q.marks === 0));
  assert.equal(list.questions.length, 2);
  const generated = await generatePaper({body:{}}, reply);
  assert.deepEqual(generated.paper.questions, []);
  const attempt = await submitTestAttempt({headers:{}, body:{answers:[{questionCode: first.questionCode}]}},reply);
  assert.equal(attempt.status, 400);
});

test('invalid paper, invalid photo and failed storage never publish', async t => {
  t.mock.method(EduQuestion, 'exists', async () => false);
  const insert = t.mock.method(EduQuestion, 'create', async () => {});
  const upload = t.mock.method(cloudinary.uploader, 'upload', async () => { throw Error('Offline'); });
  for (const key of [...Object.keys(paper), 'imageBase64']) assert.equal((await send({[key]:''})).status, 400);
  assert.equal((await send({imageBase64:'invalid'})).status, 400);
  assert.equal(upload.mock.callCount(), 0);
  assert.equal((await send()).status, 502);
  assert.equal(insert.mock.callCount(), 0);
  assert.throws(() => preparePyq({...paper, type:'Subjective', practiceOnly:true, question:'What?', marks:1}), /answer/);
});

test('manager photo entry points match', () => {
  for (const file of ['components/PyqCamera.js','screens/PyqImportScreen.js','utils/pyqCatalog.js']) {
    const read = root => readFileSync(new URL('../../'+root+'/src/'+file, import.meta.url),'utf8');
    assert.equal(read('manager-website'), read('sabjab-Manager'));
  }
});
