import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { EduQuestion } from '../src/models/education.js';
import { preparePyq, importPyqs, scanPyqs } from '../src/controllers/pyqImport.js';
import { sample, parseBatch } from '../../sabjab-Manager/src/utils/pyqPaste.js';

const defaults = { exam:'class12', board:'CBSE', subject:'Biology', chapter:'Human Reproduction', year:'2025', marks:'1' };
const rows = parseBatch(sample, defaults);
const send = (questions, publish) => importPyqs({body:{questions,publish}}, {send: data => data});
function mockBank(t, stored = []) {
  t.mock.method(EduQuestion, 'find', () => ({ select() { return this; }, lean: async () => stored }));
  t.mock.method(EduQuestion, 'insertMany', async docs => {
    for (const doc of docs) await new EduQuestion(doc).validate();
    stored.push(...docs);
    return docs;
  });
  return stored;
}

test('preview never inserts, publication saves compatible PYQs, retries are duplicates', async t => {
  const bank = mockBank(t);
  assert.deepEqual(await send(rows, false), { published: 0, issues: [] });
  assert.equal(bank.length, 0);
  assert.equal((await send(rows, true)).published, 2);
  assert.equal(bank[0].answer, 'Heart');
  assert.equal(bank[0].correctOptionIndex, 0);
  assert.equal(bank[1].type, 'Subjective');
  assert.ok(bank.every(q => q.status === 'published' && q.isPyq && q.slug.endsWith(q.questionCode)));
  assert.equal((await send(rows, true)).issues.length, 2);
  assert.equal(bank.length, 2);
});

test('an invalid or duplicate row prevents writes, including pre-existing chapter codes', async t => {
  const bank = mockBank(t, [{ ...rows[1], questionCode: 'old-chapter-code' }]);
  const result = await send([...rows, rows[0], {...rows[0], correctOptionIndex:-1}],true);
  assert.equal(result.published,0);
  assert.equal(result.issues.length,3);
  assert.equal(bank.length,1);
  assert.equal((await send([{...rows[1], year:2024}], true)).published, 1);
});

test('bulk parser preserves line breaks, handles JSON and rejects unsafe URLs and missing keys', () => {
  const [q] = parseBatch('Q1. Assertion (A)\nReason (R)\n(A) one\n(B) two\n(C) three\n(D) four\nAns: B\nTopic: Genetics', defaults);
  assert.equal(q.question, 'Assertion (A)\nReason (R)');
  assert.equal(q.topic,'Genetics');
  assert.equal(preparePyq(q).answer,'two');
  const [json] = parseBatch(JSON.stringify([{...q, correctOptionIndex:0, year:2023}]), defaults);
  assert.equal(preparePyq(json).answer,'one');
  assert.throws(() => preparePyq({...q,videoExplanationUrl:'javascript:alert(1)'}));
  assert.throws(() => preparePyq({...q,correctOptionIndex:null}));
  assert.throws(() => preparePyq({...q,year:''}));
  assert.throws(() => parseBatch(JSON.stringify(Array(101).fill(q)), defaults));
});

test('scan rejects non-images', async () => {
  const reply = {code(n){this.status=n;return this;}, send(){}};
  await scanPyqs({body:{imageBase64:'invalid'}},reply);
  assert.equal(reply.status,400);
});

test('both manager clients have the same editor and paste rules', () => {
  for(const file of ['utils/pyqPaste.js','screens/PyqImportScreen.js']) {
    const read = root => readFileSync(new URL('../../'+root+'/src/'+file, import.meta.url),'utf8');
    assert.equal(read('sabjab-Manager'),read('manager-website'));
  }
});
