// Targeted, repeatable catalogue migration. No broad education seeding or deletions.
// Run from Backend without arguments to preview, or pass --apply to commit.
import 'dotenv/config';
import mongoose from 'mongoose';
import { EduCourse, EduBulletin, EduHomeComponent } from '../src/models/education.js';
import { officialCourses } from '../data/officialCourses.js';
import { EDU_DEFAULT_BULLETINS } from '../data/homeBulletinSeed.js';
import { sampleCourses, sampleBulletins } from '../data/retiredEducationSeeds.js';

const oldCourses = { source: 'official', isActive: true, $or: sampleCourses };
const oldNews = { status: 'published', $or: sampleBulletins };
const sampleBlocks = { isActive: true, $or: [
  { componentKey: 'edu-hero-banner', title: 'Crack Boards, NEET & IIT JEE Faster', badge: 'SABJAB EDUCATION v2.0' },
  { componentKey: 'edu-school-store', title: 'Books & Uniforms Near You', subtitle: 'NCERT sets, uniforms & stationery • Razorpay, UPI & COD' },
] };
const oldHeading = { componentKey: 'edu-courses-scroller', title: 'Featured Courses & Teacher Batches',
  subtitle: 'Learn from top teachers — or build & publish your own course on Sabjab' };
const notices = EDU_DEFAULT_BULLETINS.filter(b => b.expiresAt > new Date());
try {
  await mongoose.connect(process.env.MONGO_URI, { autoIndex: false, autoCreate: false, serverSelectionTimeoutMS: 12000 });
  for (const c of officialCourses) await new EduCourse(c).validate();
  for (const b of notices) await new EduBulletin(b).validate();
  const courses = EduCourse.collection;
  const blocks = EduHomeComponent.collection;
  const news = EduBulletin.collection;
  const missing = async (collection, key, rows) => rows.length - await collection.countDocuments({ [key]: { $in: rows.map(r => r[key]) } });
  console.log({
    hideSampleBlocks: await blocks.countDocuments(sampleBlocks),
    renameCourseBlock: await blocks.countDocuments(oldHeading),
    archiveSampleCourses: await courses.countDocuments(oldCourses),
    archivePortalCards: await news.countDocuments(oldNews),
    newFreeCourses: await missing(courses, 'courseId', officialCourses),
    newNotices: await missing(news, 'bulletinId', notices),
  });
  if (process.argv.includes('--apply')) {
    await mongoose.connection.transaction(async session => {
      const now = new Date();
      for (const course of officialCourses) {
        await courses.updateOne({ courseId: course.courseId },
          { $setOnInsert: { ...course, createdAt: now, updatedAt: now } }, { upsert: true, session });
      }
      for (const notice of notices) {
        await news.updateOne({ bulletinId: notice.bulletinId },
          { $setOnInsert: { ...notice, createdAt: now, updatedAt: now } }, { upsert: true, session });
      }
      await blocks.updateMany(sampleBlocks, { $set: { isActive: false } }, { session });
      await blocks.updateOne(oldHeading, { $set: { title: 'Courses', subtitle: 'Enrol for free to open a Sabjab course' } }, { session });
      await courses.updateMany(oldCourses, { $set: { retiredSeed: true, isActive: false, status: 'draft' } }, { session });
      await news.updateMany(oldNews, { $set: { archived: true, status: 'draft' } }, { session });
    });
    console.log('Education home updated.');
  }
} catch (error) {
  console.error('Education home update failed.', error.name, error.code);
  process.exitCode = 1;
} finally { await mongoose.disconnect(); }
