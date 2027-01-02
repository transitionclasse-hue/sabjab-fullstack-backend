import { createHash } from 'node:crypto';
import { EduQuestion, pyqExams as exams } from '../models/education.js';
import { buildQuestionSlug, buildQuestionSeoTitle, buildQuestionSeoDescription } from '../utils/eduSlug.js';

function text(value, label, max = 200, required = false) {
  if (value != null && typeof value !== 'string') throw Error(label + ' must be text.');
  const clean = (value || '').trim();
  if (required && !clean) throw Error('Enter ' + label + '.');
  if (clean.length > max) throw Error(label + ' exceeds ' + max + ' characters.');
  return clean;
}

function link(value, label) {
  const raw = text(value, label, 2048);
  if (!raw) return '';
  let url;
  try { url = new URL(raw); } catch { throw Error(label + ' must be a valid HTTPS link.'); }
  if (!url || url.protocol !== 'https:' || url.username || url.password || url.href.length > 2048)
    throw Error(label + ' must be a valid HTTPS link.');
  return url.href;
}

function number(value, label, min, max) {
  if (!['number', 'string'].includes(typeof value) || !String(value).trim() ||
      !Number.isFinite(Number(value)) || Number(value) < min || Number(value) > max)
    throw Error('Enter ' + label + ' between ' + min + ' and ' + max + '.');
  return Number(value);
}

// Keep the same question in different years. A retry of the same paper has the same unique code.
function codeFor(q) {
  const identity = [q.exam, q.board, q.subject, q.chapter, q.year, q.question, ...(q.options || [])]
    .map(v => String(v || '').normalize('NFC').trim().replace(/\s+/g, ' '));
  return 'pyq-' + createHash('sha256').update(JSON.stringify(identity)).digest('hex').slice(0, 20);
}

export function paperDetails(row) {
  if (!row || typeof row !== 'object' || Array.isArray(row)) throw Error('Expected a question object.');
  const exam = text(row.exam, 'exam', 30, true);
  if (!Object.hasOwn(exams, exam)) throw Error('Choose an exam.');
  const difficulty = row.difficulty === 'Simple' ? 'Easy' : row.difficulty || 'Medium';
  if (!['Easy', 'Medium', 'Hard'].includes(difficulty)) throw Error('Choose Simple, Medium or Hard.');
  const year = number(row.year, 'year', 1900, new Date().getFullYear());
  if (!Number.isInteger(year)) throw Error('Enter a four-digit year.');
  return {
    exam, examLabel: exams[exam], year: String(year), difficulty,
    board: text(row.board, 'board', 100, true),
    subject: text(row.subject, 'subject', 100, true),
    chapter: text(row.chapter, 'chapter', 250, true),
    topic: text(row.topic, 'topic', 250), subtopic: text(row.subtopic, 'subtopic', 250),
  };
}

export function preparePyq(row) {
  const details = paperDetails(row);
  const type = row.type || 'MCQ';
  if (!['MCQ', 'Subjective', 'Numerical'].includes(type)) throw Error('Choose a valid question type.');
  const doc = {
    ...details, type,
    marks: number(row.marks, 'marks', 0.25, 100),
    negativeMarks: number(row.negativeMarks ?? 0, 'negative marks', 0, 100),
    question: text(row.question, 'question', 12000, true),
    options: [], correctOptionIndex: -1, answer: text(row.answer, 'answer', 12000),
    solutions: {
      board: text(row.explanation || row.solutions?.board, 'explanation', 20000),
      shortcut: text(row.solutions?.shortcut, 'shortcut', 4000),
      hinglish: text(row.solutions?.hinglish, 'Hinglish explanation', 12000),
    },
    ncertRef: text(row.ncertRef, 'NCERT reference', 500),
    imageUrl: link(row.imageUrl, 'Diagram'), imageAlt: text(row.imageAlt, 'diagram description', 300),
    videoExplanationUrl: link(row.videoExplanationUrl, 'Video'), liveTeacherUrl: link(row.liveTeacherUrl, 'Teacher'),
    isPyq: true, status: 'published', sourceDb: 'mongodb',
  };
  if (type === 'MCQ') {
    if (!Array.isArray(row.options) || row.options.length !== 4) throw Error('Provide four options.');
    doc.options = row.options.map((opt, i) => text(opt, 'option ' + 'ABCD'[i], 3000, true));
    if (new Set(doc.options).size !== 4) throw Error('Check for identical options.');
    const index = row.correctOptionIndex;
    if (!Number.isInteger(index) || index < 0 || index > 3) throw Error('Select the correct option.');
    doc.correctOptionIndex = index;
    if (!doc.answer) doc.answer = doc.options[index];
  } else {
    if (row.options != null && (!Array.isArray(row.options) || row.options.some(o => o))) throw Error('Only MCQs can have options.');
    if (!doc.answer) throw Error('Enter the answer.');
  }
  doc.questionCode = codeFor(doc);
  doc.slug = buildQuestionSlug(doc.question, doc.questionCode);
  doc.seoTitle = buildQuestionSeoTitle(doc);
  doc.seoDescription = buildQuestionSeoDescription(doc);
  return doc;
}

export async function importPyqs(req, reply) {
  const { questions, publish } = req.body || {};
  if (!Array.isArray(questions) || !questions.length || questions.length > 100)
    return reply.code(400).send({ message: 'Send 1 to 100 questions per batch.' });
  const issues = [], docs = [], seen = new Map();
  questions.forEach((row, index) => {
    try {
      const doc = preparePyq(row);
      if (seen.has(doc.questionCode)) throw Error('Duplicate of question ' + (seen.get(doc.questionCode) + 1) + '.');
      seen.set(doc.questionCode, index);
      docs.push(doc);
    } catch (e) { issues.push({ index, message: e.message }); }
  });
  if (docs.length) {
    const scopes = new Map();
    for (const { exam, subject, chapter, year } of docs) {
      const scope = { exam, subject, chapter, year };
      scopes.set(JSON.stringify(scope), scope);
    }
    // Older chapter imports have manually assigned codes.
    const existing = await EduQuestion.find({ $or: [
      { questionCode: { $in: [...seen.keys()] } }, ...scopes.values(),
    ] }).select('questionCode exam board subject chapter year question options').lean();
    for (const q of existing) {
      const index = seen.get(q.questionCode) ?? seen.get(codeFor(q));
      if (index !== undefined) issues.push({ index, message: 'Already exists as ' + q.questionCode + '.' });
    }
  }
  if (issues.length || publish !== true) return reply.send({ published: 0, issues });
  try {
    const created = await EduQuestion.insertMany(docs, { ordered: true });
    return reply.send({ published: created.length, codes: created.map(q => q.questionCode), issues: [] });
  } catch (error) {
    req.log?.error({ err: error }, 'PYQ import interrupted');
    return reply.code(409).send({ message: 'Import interrupted. Review again to identify any rows already saved before retrying.' });
  }
}

export { scanPyqs } from '../utils/questionOcr.js';

// Keep unverified text out of scored tests. Options, if printed, are part of the prompt.
export async function publishPdfPyqs(req, reply) {
  const { paper, questions } = req.body || {};
  if (!Array.isArray(questions) || !questions.length || questions.length > 100)
    return reply.code(400).send({ message: 'Select 1 to 100 questions per batch.' });
  const docs = new Map();
  try {
    const defaults = paperDetails(paper);
    for (const [index, row] of questions.entries()) {
      const chapter = text(row?.chapter ?? defaults.chapter, 'chapter', 250, true);
      const question = text(row?.question, 'question ' + (index + 1), 12000, true);
      const doc = { ...defaults, chapter, question };
      const code = codeFor(doc);
      const questionCode = code.replace(/^pyq-/, 'pdf-');
      const title = [defaults.examLabel, defaults.subject, chapter, defaults.year].join(' · ');
      docs.set(code, {
        ...doc, questionCode, slug: buildQuestionSlug(question, questionCode),
        type: 'Subjective', practiceOnly: true, answer: '', options: [], correctOptionIndex: -1,
        marks: 0, negativeMarks: 0, isPyq: true, status: 'published',
        seoTitle: title + ' | PYQ practice', seoDescription: 'Ungraded practice · ' + title,
      });
    }
  } catch (e) {
    return reply.code(400).send({ message: e.message });
  }
  const codes = [...docs.values()].flatMap(doc => [doc.questionCode, codeFor(doc)]);
  const existing = await EduQuestion.find({ questionCode: { $in: codes } }).select('questionCode').lean();
  for (const row of existing) docs.delete(row.questionCode.replace(/^pdf-/, 'pyq-'));
  try {
    const created = docs.size ? await EduQuestion.insertMany([...docs.values()], { ordered: true }) : [];
    return reply.send({ published: created.length, skipped: questions.length - created.length });
  } catch {
    return reply.code(409).send({ message: 'Import interrupted. Retry to skip previously saved questions.' });
  }
}
