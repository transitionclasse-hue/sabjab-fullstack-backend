import { courseOutline } from './courseOutlines.js';

const tracks = [
  ...[9, 10, 11, 12].map(n => ['class' + n, 'Class ' + n, 'boards', 'School']),
  ['jee', 'IIT JEE', 'jee', 'Engineering entrance'],
  ['neet', 'NEET', 'neet', 'Medical entrance'],
];

export const officialCourses = tracks.map(([pyqExam, title, category, categoryLabel]) => ({
  ...courseOutline(pyqExam),
  courseId: 'sabjab-' + pyqExam, title, category, categoryLabel, pyqExam,
  source: 'official', status: 'published', isActive: true, enrollmentOpen: true,
  price: 0, isFree: true, originalPrice: null, discount: '', rating: null,
  showEnrollmentCount: false, instructor: 'Sabjab Education', mode: '', duration: '', language: '',
  features: [], syllabus: [], freeNotes: [],
}));
