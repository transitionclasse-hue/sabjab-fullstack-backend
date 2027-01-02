import { createHash } from 'node:crypto';
import { v2 as cloudinary } from 'cloudinary';
import { EduQuestion } from '../models/education.js';
import { buildQuestionSlug } from '../utils/eduSlug.js';
import { decodeQuestionImage, recognizeQuestion } from '../utils/questionOcr.js';
import { paperDetails } from './pyqImport.js';

// A photo is the question itself. No OCR guess becomes an answer or a grade.
export async function publishPhotoPyq(req, reply) {
  let paper, image;
  try {
    paper = paperDetails(req.body);
    image = await decodeQuestionImage(req.body.imageBase64);
  } catch (error) {
    return reply.code(400).send({ message: error.message });
  }

  // Stable across retries, even when OCR is busy or produces different text.
  const { exam, board, subject, chapter, year } = paper;
  const digest = createHash('sha256').update(JSON.stringify([exam, board, subject, chapter, year]))
    .update(image).digest('hex').slice(0, 24);
  const questionCode = 'photo-' + digest;
  const result = alreadyPublished => reply.send({ questionCode, practiceOnly: true, alreadyPublished });
  if (await EduQuestion.exists({ questionCode })) return result(true);

  let photo;
  try {
    photo = await cloudinary.uploader.upload('data:image/' + (image[0] === 0xff ? 'jpeg' : 'png') +
      ';base64,' + image.toString('base64'), {
      resource_type: 'image', folder: 'sabjab_edu_pyqs', public_id: questionCode,
      overwrite: false, transformation: [{ width: 2500, height: 2500, crop: 'limit', quality: 90 }],
    });
    if (!photo.secure_url?.startsWith('https://')) throw Error('Missing photo URL');
  } catch {
    return reply.code(502).send({ message: 'Photo upload failed. Check the image and retry.' });
  }

  // Search and accessibility can use English OCR. Formulas and diagrams remain readable in the photo.
  const text = await recognizeQuestion(image).catch(() => '');
  const question = text.slice(0, 12000) || 'Read the question below.';
  const title = [paper.examLabel, subject, chapter, year].join(' · ');
  try {
    await EduQuestion.create({
      ...paper, questionCode, slug: buildQuestionSlug(chapter, questionCode),
      question, ocrText: text.slice(0, 12000), imageUrl: photo.secure_url,
      imageAlt: text.slice(0, 300) || title.slice(0, 300),
      type: 'Subjective', practiceOnly: true, answer: '', options: [], correctOptionIndex: -1,
      marks: 0, negativeMarks: 0, isPyq: true, status: 'published',
      seoTitle: title + ' | PYQ practice', seoDescription: 'Ungraded photo question · ' + title,
    });
    return result(false);
  } catch (error) {
    if (error.code === 11000 && await EduQuestion.exists({ questionCode })) return result(true);
    throw error;
  }
}
