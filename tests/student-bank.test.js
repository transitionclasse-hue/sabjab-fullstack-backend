import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { EduQuestion } from '../src/models/education.js';
import { getQuestionFacets } from '../src/controllers/educationController.js';
import { computeSimilarClusters } from '../src/utils/pyqSimilarity.js';

test('chapter summary uses published revisions and returns only chapter totals', async t => {
    const chapters = [{ exam: 'class12', subject: 'Biology', chapter: 'Example', count: 20, updatedAt: new Date() }];
    t.mock.method(EduQuestion, 'aggregate', async pipeline => {
        assert.deepEqual(pipeline[0], { $match: { status: 'published' } });
        assert.deepEqual(pipeline[1].$group.updatedAt, { $max: '$updatedAt' });
        return chapters;
    });
    const result = await getQuestionFacets({ query: { summary: 'chapters' } }, { send: data => data });
    assert.deepEqual(result, { success: true, total: 20, chapters });
});

test('all student builds carry matching counts, distinct codes and current similarity links', () => {
    const roots = ['Frontend-website/src', 'SabjabEducation/src', 'webview-sabjab/src/edu'];
    function read(name) {
        const files = roots.map(root => readFileSync(new URL('../../' + root + '/data/published/' + name + '.json', import.meta.url), 'utf8'));
        assert.ok(files.every(file => file === files[0]), 'Student bundles differ. Run node Backend/scripts/buildStudentBank.js');
        return JSON.parse(files[0]);
    }
    const { counts, versions } = read('catalog');
    const { questions, clusters } = read('bank');
    assert.equal(questions.length, new Set(questions.map(q => q.questionCode)).size);
    assert.equal(questions.length, counts.reduce((n, row) => n + row.count, 0));
    for (const { exam, subject, chapter, board, count } of counts) {
        const rows = questions.filter(q => q.exam === exam && q.subject === subject && q.chapter === chapter);
        assert.equal(rows.filter(q => q.board === board).length, count);
        assert.equal(rows.map(q => q.updatedAt).sort().pop(), versions[[exam, subject, chapter].join('::')]);
    }
    assert.deepEqual(clusters, [...computeSimilarClusters(questions)].filter(([, info]) => info.matches.length));
});
