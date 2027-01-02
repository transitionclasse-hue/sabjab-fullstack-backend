import test from 'node:test';
import assert from 'node:assert/strict';
import { EduQuestion, EduMistake } from '../src/models/education.js';
import { listManagerEduQuestions, listQuestions, updateManagerEduQuestionDiagram, toggleMistakeBookmark } from '../src/controllers/educationController.js';

function reply() {
    return {
        status: 200,
        code(status) { this.status = status; return this; },
        send(data) { return { ...data, statusCode: this.status }; },
    };
}

test('manager media can be added and removed independently of the diagram', async t => {
    const question = { questionCode: 'QA1', question: 'Example?', exam: 'neet', subject: 'Physics', imageUrl: 'https://example.org/photo.jpg' };
    t.mock.method(EduQuestion, 'findOneAndUpdate', (query, update) => {
        assert.equal(query.questionCode, 'QA1');
        Object.assign(question, update.$set);
        return { select(fields) {
            assert.match(fields, /videoExplanationUrl liveTeacherUrl/);
            return { lean: async () => question };
        } };
    });
    t.mock.method(EduQuestion, 'countDocuments', async () => 1);
    t.mock.method(EduQuestion, 'find', () => ({
        sort() { return this; },
        skip() { return this; },
        limit() { return this; },
        lean: async () => [question],
    }));
    const save = body => updateManagerEduQuestionDiagram({ params: { id: 'QA1' }, body }, reply());
    const videoExplanationUrl = 'https://example.org/video?v=12';
    const liveTeacherUrl = 'https://example.org/room';
    assert.equal((await save({ videoExplanationUrl, liveTeacherUrl })).success, true);
    const result = await listQuestions({ query: { codes: 'QA1' } }, reply());
    assert.equal(result.questions[0].videoExplanationUrl, videoExplanationUrl);
    assert.equal(result.questions[0].liveTeacherUrl, liveTeacherUrl);
    for (const url of ['javascript:alert(0)', 'http://insecure.example', 'invalid', 'https://name:pass@example.org']) {
        assert.equal((await save({ videoExplanationUrl: url })).statusCode, 400);
    }
    assert.equal(question.videoExplanationUrl, videoExplanationUrl);
    await save({ videoExplanationUrl: '' });
    assert.equal(question.videoExplanationUrl, '');
    assert.equal(question.liveTeacherUrl, liveTeacherUrl);
    assert.equal(question.imageUrl, 'https://example.org/photo.jpg');
});

test('bookmark writes are idempotent and preserve review history', async t => {
    let entry;
    t.mock.method(EduMistake, 'findOne', async () => entry);
    t.mock.method(EduMistake, 'create', async data => (entry = { ...data, save: async () => {} }));
    const save = bookmarked => toggleMistakeBookmark({
        headers: {}, body: { guestId: 'test', questionCode: 'QA1', bookmarked },
    }, reply());
    await save(false);
    assert.equal(entry, undefined);
    await save(true);
    entry.stage = 2;
    await save(true);
    assert.equal(entry.bookmarked, true);
    await save(false);
    await save(false);
    assert.equal(entry.bookmarked, false);
    assert.equal(entry.stage, 2);
    await save(undefined);
    assert.equal(entry.bookmarked, true);
});

test('manager difficulty persists in both question lists and survives media edits', async t => {
    const question = { questionCode: 'Q2', question: 'Example?', exam: 'neet', subject: 'Physics', difficulty: 'Medium' };
    t.mock.method(EduQuestion, 'countDocuments', async () => 1);
    const chain = {
        skip() { return this; },
        sort() { return this; },
        limit() { return this; },
        select(fields) {
            assert.ok(fields.split(' ').includes('difficulty'));
            return this;
        },
        lean: async () => [question],
    };
    t.mock.method(EduQuestion, 'find', () => chain);
    t.mock.method(EduQuestion, 'findOneAndUpdate', (query, update) => {
        assert.equal(query.questionCode, question.questionCode);
        Object.assign(question, update.$set);
        return { ...chain, lean: async () => question };
    });
    const save = body => updateManagerEduQuestionDiagram({ params: { id: 'Q2' }, body }, reply());
    for (const difficulty of ['Easy', 'Medium', 'Simple', 'Hard']) {
        const expected = difficulty === 'Simple' ? 'Easy' : difficulty;
        assert.equal((await save({ difficulty })).question.difficulty, expected);
        const manager = await listManagerEduQuestions({ query: {} }, reply());
        assert.equal(manager.questions[0].difficulty, expected);
        const student = await listQuestions({ query: { codes: 'Q2' } }, reply());
        assert.equal(student.questions[0].difficulty, expected);
    }
    for (const difficulty of ['Unknown', null, ['Hard']]) {
        assert.equal((await save({ difficulty })).statusCode, 400);
    }
    assert.equal((await save({ imageAlt: 'Diagram' })).question.difficulty, 'Hard');
});
