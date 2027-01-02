import { EduPyqPath, EduQuestion, pyqExams } from '../models/education.js';

const fields = ['board', 'exam', 'subject', 'chapter'];
export function catalogPath(input) {
  const path = {};
  for (const field of fields) {
    const value = input?.[field] ?? '';
    if (typeof value !== 'string') throw Error('Expected text for ' + field);
    path[field] = value.trim().replace(/\s+/g, ' ');
    if (path[field].length > (field === 'chapter' ? 250 : 100)) throw Error('Shorten the ' + field + ' name.');
  }
  if (!path.board) throw Error('Enter a board.');
  if (path.exam && !Object.hasOwn(pyqExams, path.exam)) throw Error('Choose a class or exam.');
  if (path.subject && !path.exam) throw Error('Select a class before adding a subject.');
  if (path.chapter && !path.subject) throw Error('Select a subject before adding a chapter.');
  return path;
}

export async function listPyqPaths(req, reply) {
  const [saved, published] = await Promise.all([
    EduPyqPath.find({}).select('-_id -__v').lean(),
    EduQuestion.aggregate([
      { $match: { status: 'published' } },
      { $group: { _id: { board: '$board', exam: '$exam', subject: '$subject', chapter: '$chapter' } } },
      { $replaceRoot: { newRoot: '$_id' } },
    ]),
  ]);
  return reply.send({ paths: [...saved, ...published] });
}

export async function savePyqPath(req, reply) {
  let path;
  try { path = catalogPath(req.body); }
  catch (error) { return reply.code(400).send({ message: error.message }); }
  const _id = JSON.stringify(fields.map(field => path[field].toLowerCase()));
  const saved = await EduPyqPath.findOneAndUpdate({ _id }, { $setOnInsert: path },
    { new: true, upsert: true, runValidators: true }).select('-_id -__v').lean();
  return reply.send({ path: saved });
}
