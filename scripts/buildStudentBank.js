// Run with node Backend/scripts/buildStudentBank.js after publishing chapter changes.
// Only public API responses are bundled. Optional directory accepts facets.json and 0.json, 1.json, ... in facet order.
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { computeSimilarClusters } from '../src/utils/pyqSimilarity.js';

async function read(file, path) {
    if (process.argv[2]) return JSON.parse(readFileSync(process.argv[2] + '/' + file + '.json'));
    const response = await fetch('https://api.sabjab.com/api/questions' + path);
    if (!response.ok) throw Error(response.statusText);
    return response.json();
}

const { chapters, total } = await read('facets', '/facets');
const fields = ('id questionCode slug exam examLabel board subject chapter topic subtopic year marks negativeMarks difficulty type question options correctOptionIndex practiceOnly answer keywords tags hints steps solutions ncertRef ncertEdition ncertPage ncertPara ncertLine ncertFig imageUrl imageAlt canonicalUrl cardImageUrl isPyq paperId similarCodes videoExplanationUrl liveTeacherUrl updatedAt').split(' ');
const questions = [], counts = [], versions = {};
for (const [i, { exam, subject, chapter, count, key }] of chapters.entries()) {
    const params = new URLSearchParams({ exam, subject, chapter, limit: 500, exactChapter: '1' });
    const rows = [];
    while (rows.length < count) {
        params.set('skip', rows.length);
        const page = await read(i, '?' + params);
        if (!page.questions?.length) break;
        rows.push(...page.questions);
        if (process.argv[2]) break;
    }
    if (rows.length !== count || rows.some(q => !q.questionCode || q.exam !== exam || q.subject !== subject || q.chapter !== chapter || !q.updatedAt)) throw Error('Incomplete chapter ' + key);
    versions[key] = rows.map(q => q.updatedAt).sort().pop();
    for (const board of new Set(rows.map(q => q.board))) {
        counts.push({ exam, subject, chapter, board, count: rows.filter(q => q.board === board).length });
    }
    for (const q of rows) questions.push(Object.fromEntries(fields.filter(k => q[k] != null && q[k] !== '').map(k => [k, q[k]])));
}
if (!total || questions.length !== total || new Set(questions.map(q => q.questionCode)).size !== total) throw Error('Invalid bank totals');
const clusters = [...computeSimilarClusters(questions)].filter(([, info]) => info.matches.length);
for (const root of ['Frontend-website/src', 'SabjabEducation/src', 'webview-sabjab/src/edu']) {
    const dir = new URL('../../' + root + '/data/published/', import.meta.url);
    mkdirSync(dir, { recursive: true });
    writeFileSync(new URL('catalog.json', dir), JSON.stringify({ counts, versions }, null, 2) + '\n');
    writeFileSync(new URL('bank.json', dir), JSON.stringify({ questions, clusters }) + '\n');
}
console.log({ total, chapters: chapters.length, linked: clusters.length });
