import test from 'node:test';
import assert from 'node:assert/strict';
import Fastify from 'fastify';
import jwt from 'jsonwebtoken';
import { EduCourse, EduEnrollment, EduBulletin, EduHomeComponent, EduSchoolItem } from '../src/models/education.js';
import { educationRoutes } from '../src/routes/education.js';
import { managerRoutes } from '../src/routes/manager.js';
import { officialCourses } from '../data/officialCourses.js';

test('six official tracks start free and unrated with counts off', async () => {
  assert.deepEqual(officialCourses.map(c => c.pyqExam), ['class9','class10','class11','class12','jee','neet']);
  for (const c of officialCourses) {
    const row = new EduCourse(c);
    await row.validate();
    assert.ok(row.subtitle && row.outline.length >= 3);
    for (const {subject, chapters} of row.outline) {
      assert.ok(subject && chapters.length);
      assert.equal(new Set(chapters).size, chapters.length);
    }
    assert.ok(row.isFree && row.enrollmentOpen && !row.price && !row.showEnrollmentCount);
    assert.equal(row.rating, null);
    assert.equal(row.studentsLabel, undefined);
  }
});

function chain(data) {
  return { sort() { return this; }, limit() { return this; }, lean: async () => data };
}

async function service(t) {
  const app = Fastify();
  await app.register(educationRoutes);
  await app.register(managerRoutes);
  t.after(() => app.close());
  const previous = process.env.ACCESS_TOKEN_SECRET;
  process.env.ACCESS_TOKEN_SECRET = 'testing-only';
  t.after(() => {
    if (previous === undefined) delete process.env.ACCESS_TOKEN_SECRET;
    else process.env.ACCESS_TOKEN_SECRET = previous;
  });
  const manager = { authorization: 'Bearer manager' };
  t.mock.method(jwt, 'verify', token => ({ userId: token, role: token === 'manager' ? 'Manager' : 'Customer' }));
  const course = { ...officialCourses[0], _id: '123456789012345678901234', price: 99, isFree: false,
    studentsLabel: '1,000+', rating: 4.9, lessonText: 'Only after enrolment', syllabus: ['Lesson'],
    freeNotes: [{ title: 'Notes', url: 'https://example.org/notes' }] };
  // Previously published records have no outline yet.
  delete course.outline;
  delete course.subtitle;
  const records = new Map();
  t.mock.method(EduCourse, 'findOne', filter => chain(filter.courseId === course.courseId && filter.isActive ? course : null));
  t.mock.method(EduCourse, 'find', () => chain([course]));
  t.mock.method(EduCourse, 'findOneAndUpdate', (filter, change) => chain(Object.assign(course, change.$set)));
  t.mock.method(EduHomeComponent, 'find', () => chain([{ type: 'COURSES_SCROLLER' }, { type: 'QUICK_ACTION_GRID', items: ['Courses', 'Orders', 'SchoolStore', 'PYQ'].map(screen => ({ screen })) }]));
  t.mock.method(EduSchoolItem, 'find', () => chain([]));
  t.mock.method(EduBulletin, 'find', () => chain([]));
  t.mock.method(EduEnrollment, 'findOneAndUpdate', ({ courseOwner }, update, options) => {
    assert.ok(options.upsert);
    if (!records.has(courseOwner)) records.set(courseOwner, update.$setOnInsert);
    return chain(records.get(courseOwner));
  });
  t.mock.method(EduEnrollment, 'exists', async filter => [...records.values()].some(r =>
    r.itemType === 'course' && r.itemId === filter.itemId && filter.paymentStatus.$in.includes(r.paymentStatus)
    && (filter.userId ? r.userId === filter.userId : r.courseOwner === filter.courseOwner)));
  t.mock.method(EduEnrollment, 'aggregate', async pipeline => {
    assert.deepEqual(pipeline[0].$match.paymentStatus.$in, ['paid', 'free']);
    return [{ _id: course.courseId, count: records.size }];
  });
  const call = async (url, headers = {}, payload, method = payload ? 'POST' : 'GET') => {
    const res = await app.inject({ url, headers, payload, method });
    return { ...res.json(), code: res.statusCode };
  };
  const detail = headers => call('/courses/' + course.courseId, headers);
  const enroll = (headers, changes) => call('/edu/enroll', headers, { itemId: course.courseId, studentName: 'Student', amount: 299, ...changes });
  return { call, detail, enroll, manager, records, course };
}

test('free enrolment unlocks only the enrolled device or account, with no guest ID bypass', async t => {
  const { detail, enroll, records, course } = await service(t);
  const first = await detail();
  assert.equal(first.course.enrolled, false);
  assert.equal(first.course.lessonText, undefined);
  const device = { 'x-course-key': first.deviceKey };
  assert.equal((await enroll(device, { studentName: '   ' })).code, 400);
  assert.equal((await enroll(device, { itemId: 'unknown' })).code, 404);
  assert.equal((await enroll(device)).enrollment.paymentStatus, 'free');
  await enroll(device);
  assert.equal(records.size, 1);
  assert.equal([...records.values()][0].amount, 0);
  assert.equal((await detail(device)).course.lessonText, course.lessonText);
  assert.equal((await detail({ 'x-guest-id': first.deviceKey })).course.enrolled, false);
  assert.equal((await detail({ authorization: 'Bearer alice', ...device })).course.enrolled, false);
  await enroll({ authorization: 'Bearer alice' });
  assert.equal((await detail({ authorization: 'Bearer alice' })).course.enrolled, true);
  assert.equal((await detail({ authorization: 'Bearer bob' })).course.enrolled, false);
  course.enrollmentOpen = false;
  assert.equal((await enroll({ authorization: 'Bearer bob' })).code, 404);
});

test('home and course catalogue omit lessons and hidden counts. Manager can change visibility', async t => {
  const { call, course, detail, enroll, manager } = await service(t);
  assert.deepEqual((await call('/edu/home-layout')).components[1].items.map(t => t.screen), ['Courses', 'PYQ']);
  const path = '/manager/edu/courses/' + course._id + '/status';
  const device = { 'x-course-key': (await detail()).deviceKey };
  await enroll(device);
  assert.equal((await call(path, {}, { showEnrollmentCount: true }, 'PATCH')).code, 401);
  for (const show of [false, true, false]) {
    const saved = await call(path, manager, { showEnrollmentCount: show, lessonText: 'New lesson' }, 'PATCH');
    assert.equal(saved.course.enrollmentCount, 1);
    assert.equal((await detail(device)).course.lessonText, 'New lesson');
    const views = [(await detail()).course, (await call('/courses')).courses[0],
      (await call('/edu/home-layout')).components[0].resolvedCourses[0]];
    for (const view of views) {
      assert.equal(view.enrollmentCount, show ? 1 : undefined);
      assert.deepEqual(view.outline, officialCourses[0].outline);
      assert.equal(view.subtitle, officialCourses[0].subtitle);
      assert.equal(view.rating, null);
      assert.equal(view.price, 0);
      for (const key of ['studentsLabel','students','lessonText','freeNotes','syllabus']) assert.ok(!(key in view));
    }
  }
});
