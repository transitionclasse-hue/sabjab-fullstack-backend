import { createHash, randomBytes } from 'node:crypto';
import { EduEnrollment } from '../models/education.js';
import { officialCourses } from '../../data/officialCourses.js';

export const liveCourses = { isActive: true, $or: [{ status: 'published' }, { status: { $exists: false } }] };
export const freeTrack = course => officialCourses.some(c => c.courseId === course.courseId);

// Guest access is tied to a private random device token, never to a name or phone number.
export function courseIdentity(req, courseId, userId) {
  const supplied = req.headers['x-course-key'];
  const key = userId ? null : /^[a-f0-9]{64}$/.test(supplied) ? supplied : randomBytes(32).toString('hex');
  const identity = userId ? 'user:' + userId : 'device:' + key;
  const courseOwner = createHash('sha256').update(JSON.stringify([courseId, identity])).digest('hex');
  return { key, courseOwner };
}

export async function enrolled(course, identity, userId) {
  const where = userId ? { userId } : { courseOwner: identity.courseOwner };
  return !!await EduEnrollment.exists({
    ...where, itemType: 'course', itemId: course.courseId,
    paymentStatus: { $in: freeTrack(course) || course.isFree || !course.price ? ['paid', 'free'] : ['paid'] },
  });
}

// Never include instructor contact details, notes or lessons in a public listing or home block.
export async function courseViews(courses, { manager = false, unlocked = false } = {}) {
  const ids = courses.filter(c => manager || c.showEnrollmentCount === true).map(c => c.courseId);
  const totals = ids.length ? await EduEnrollment.aggregate([
    { $match: { itemType: 'course', itemId: { $in: ids }, paymentStatus: { $in: ['paid', 'free'] } } },
    { $group: { _id: { course: '$itemId', student: { $ifNull: ['$userId', '$courseOwner', '$guestId'] } } } },
    { $group: { _id: '$_id.course', count: { $sum: 1 } } },
  ]) : [];
  const counts = new Map(totals.map(row => [row._id, row.count]));
  return courses.map(c => {
    const result = { ...c, id: c.courseId, status: c.status || 'published', rating: null };
    delete result.studentsLabel;
    delete result.students;
    delete result.enrollmentCount;
    const official = officialCourses.find(row => row.courseId === c.courseId);
    if (official) {
      Object.assign(result, { price: 0, isFree: true, originalPrice: null, discount: '' });
      if (!result.outline?.length) result.outline = official.outline;
      if (!result.subtitle) result.subtitle = official.subtitle;
    }
    if (manager || c.showEnrollmentCount === true) result.enrollmentCount = counts.get(c.courseId) || 0;
    if (!manager) {
      delete result.instructorPhone;
      delete result.instructorEmail;
      result.enrolled = unlocked;
      if (!unlocked) {
        for (const field of ['freeNotes', 'lessonText', 'syllabus', 'features', 'instructorBio']) delete result[field];
      }
    }
    return result;
  });
}
