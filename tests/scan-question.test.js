import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { EduQuestion } from '../src/models/education.js';
import { scanQuestion, searchQuestions } from '../src/controllers/educationController.js';
import { rankQuestions } from '../src/utils/questionMatch.js';

const { questions } = JSON.parse(readFileSync(new URL('../../SabjabEducation/src/data/published/bank.json', import.meta.url)));
const reply = { code(status) { return { send: body => ({ status, ...body }) }; }, send: body => body };
const sample = questions.find(q => q.questionCode === 'c12-bio-ch01-q01') || questions[0];

test('blank and invalid scans never fetch recent questions', async t => {
    const find = t.mock.method(EduQuestion,'find', () => { throw Error('Unexpected query'); });
    assert.equal((await scanQuestion({body:{}}, reply)).status,400);
    assert.equal((await scanQuestion({body:{imageBase64:'broken'}}, reply)).status,400);
    assert.equal(find.mock.callCount(),0);
});

test('same-stem search returns a full solution from published papers within the selected scope', async t => {
    t.mock.method(EduQuestion,'find', filter => {
        assert.equal(filter.status,'published');
        assert.equal(filter.exam,sample.exam);
        assert.ok(filter.subject.test(sample.subject));
        return { sort(){return this;},limit(){return this;},lean:async()=>questions };
    });
    const { results } = await searchQuestions({query:{q:sample.question,subject:sample.subject,exam:sample.exam}}, reply);
    assert.equal(results[0].questionCode,sample.questionCode);
    assert.equal(results[0].matchKind,'same-stem');
    assert.equal(results[0].answer,sample.answer);
    assert.deepEqual(results[0].solutions,sample.solutions);
    assert.ok(results[0].canonicalUrl.startsWith('https://sabjab.com/question/'));
});

test('unrelated and ambiguous queries cannot return arbitrary sample solutions', () => {
    const bank = [sample];
    assert.deepEqual(rankQuestions(bank,'Which of the following is correct?'),[]);
    assert.deepEqual(rankQuestions(bank,'What is the square root of 4?'),[]);
    assert.deepEqual(rankQuestions(bank,'   '),[]);
    const generic = { question: 'Which of the following is correct?', options: ['red','green','blue','yellow'], answer:'green' };
    assert.equal(rankQuestions([generic], generic.question+'\nA. red\nB. green\nC. blue\nD. yellow').length,1);
    assert.equal(rankQuestions([generic], generic.question+'\nA. plum\nB. apple\nC. cherry\nD. pear').length,0);
});

test('OCR line breaks, question numbers and spelling differences preserve the intended match', () => {
    const row = { question:'Identify the plant in which emasculation is not required for artificial hybridization.', answer:'Papaya' };
    assert.equal(rankQuestions([row], 'Q1. Identify the plant in which emasculation is not\nrequired for artificial hybridisation.\nA. Rice\nB. Wheat')[0].answer, 'Papaya');
});
