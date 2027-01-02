import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { EduPyqPath, EduQuestion, pyqExams } from '../src/models/education.js';
import { catalogPath, savePyqPath } from '../src/controllers/pyqCatalog.js';
import { preparePyq } from '../src/controllers/pyqImport.js';
import { exams, newPath, optionsFor, selectLevel } from '../../sabjab-Manager/src/utils/pyqCatalog.js';

const path = { board: 'State Board', exam: 'class7', subject: 'Science', chapter: 'Motion' };
test('the managers and importer agree on classes and exams', async () => {
  assert.deepEqual(exams, pyqExams);
  for (const file of ['utils/pyqCatalog.js', 'screens/PyqImportScreen.js']) {
    const source = dir => readFileSync(new URL('../../' + dir + '/src/' + file, import.meta.url), 'utf8');
    assert.equal(source('sabjab-Manager'), source('manager-website'));
  }
  for (let i = 1; i <= 12; i++) {
    const { exam } = newPath(path, 'exam', 'Class ' + i);
    const q = preparePyq({ ...path, exam, year: '2025', marks: 1, type: 'Subjective', question: 'What is motion?', answer: 'Change in position over time.' });
    assert.equal(q.examLabel, 'Class ' + i);
    await new EduQuestion(q).validate();
  }
  assert.throws(() => newPath(path, 'exam', '13'));
});

test('chapter options are scoped and stale fields reset when switching parents', () => {
  const others = ['board','exam','subject'].map(k => ({ ...path, [k]: 'other', chapter: 'Different' }));
  assert.deepEqual(optionsFor([path, ...others], {...path,chapter:''}, 'chapter'), ['Motion']);
  assert.deepEqual(newPath(path, 'subject', '  Social  science '), {board:path.board,exam:path.exam,subject:'Social science'});
  const next = selectLevel({...path, topic:'Speed',subtopic:'Units'}, 'subject', 'Maths');
  assert.equal(next.chapter + next.topic + next.subtopic, '');
  assert.equal(next.exam, path.exam);
  assert.throws(() => catalogPath({...path, subject:''}));
  assert.throws(() => catalogPath({...path, exam:'class99'}));
});

test('saving a path twice reuses its key, with separate keys across subjects', async t => {
  const keys = [];
  t.mock.method(EduPyqPath, 'findOneAndUpdate', ({_id}, update, opts) => {
    keys.push(_id);
    assert.equal(opts.upsert, true);
    return { select() { return this; }, lean: async () => update.$setOnInsert };
  });
  for (const body of [path, {...path,chapter:' motion '}, {...path,subject:'Physics'}]) {
    await savePyqPath({body}, {send: data => data});
  }
  assert.equal(keys[0],keys[1]);
  assert.notEqual(keys[1],keys[2]);
});
