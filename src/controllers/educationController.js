import { courseIdentity, courseViews, enrolled, freeTrack, liveCourses } from '../utils/courseAccess.js';
import { liveNews } from '../utils/educationNews.js';
import { readQuestionImage } from '../utils/questionOcr.js';
import { rankQuestions, searchTerms } from '../utils/questionMatch.js';
import { normalizeBoards, matchesBoard, entranceOptions } from '../utils/boardSelection.js';
import crypto from "crypto";
import jwt from "jsonwebtoken";
import Razorpay from "razorpay";
import {
  EduCourse,
  EduQuestion,
  pyqExams,
  EduStudyMaterial,
  EduPaper,
  EduTestSeries,
  EduTestAttempt,
  EduMistake,
  EduDoubtRequest,
  EduSharedTest,
  EduParentShare,
  EduSprintLog,
  EduEnrollment,
  EduCenter,
  EduSchoolItem,
  EduInstitute,
  EduInstituteReview,
  EduCounselingLead,
  EduBulletin,
  EduHomeComponent,
  EduTopic,
  EDU_COMPONENT_TYPES,
} from "../models/education.js";
import {
  SITE_URL,
  buildQuestionSlug,
  buildQuestionSeoTitle,
  buildQuestionSeoDescription,
  buildQuestionImageAlt,
} from "../utils/eduSlug.js";
import {
  getEduBranding,
  saveEduBranding,
  renderSabjabBookletHtml,
  DEFAULT_SABJAB_LOGO_SVG,
} from "../utils/eduBranding.js";
import Ticket from "../models/ticket.js";
import SupportMessage from "../models/supportMessage.js";

const STAGE_DAYS = [1, 3, 7, 30];

const getOptionalUser = (req) => {
  try {
    const authHeader = req.headers["authorization"];
    if (!authHeader || !authHeader.startsWith("Bearer ")) return null;
    if (!process.env.ACCESS_TOKEN_SECRET) return null;
    return jwt.verify(authHeader.split(" ")[1], process.env.ACCESS_TOKEN_SECRET);
  } catch {
    return null;
  }
};

const resolveOwner = (req, bodyOrQuery = {}) => {
  const user = getOptionalUser(req);
  const guestId = String(bodyOrQuery.guestId || req.headers["x-guest-id"] || "").trim();
  if (user?.userId) {
    return { userId: user.userId, guestId, ownerKey: `u:${user.userId}` };
  }
  if (guestId) {
    return { userId: null, guestId, ownerKey: `g:${guestId}` };
  }
  return { userId: null, guestId: "", ownerKey: "" };
};

const makeShortCode = (prefix = "SJ") =>
  `${prefix}${crypto.randomBytes(3).toString("hex").toUpperCase()}`;

const escapeRegex = (str = "") => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const todayKey = () => new Date().toISOString().slice(0, 10);

const formatQuestionForClient = (doc) => {
  const slug = doc.slug || buildQuestionSlug(doc.question, doc.questionCode || String(doc._id));
  const examLabel = doc.examLabel || (doc.exam ? doc.exam.toUpperCase() : "EXAM");
  const base = {
    id: doc.questionCode || String(doc._id),
    questionCode: doc.questionCode,
    slug,
    exam: doc.exam,
    examLabel,
    board: doc.board || "All Boards",
    subject: doc.subject,
    chapter: doc.chapter || "General",
    topic: doc.topic || doc.chapter || "General",
    subtopic: doc.subtopic || doc.topic || doc.chapter || "General",
    year: doc.year || "",
    marks: doc.marks ?? 4,
    negativeMarks: doc.negativeMarks ?? 1,
    difficulty: doc.difficulty || "Medium",
    type: doc.type || "MCQ",
    question: doc.question,
    options: doc.options || [],
    correctOptionIndex: doc.correctOptionIndex ?? 0,
    practiceOnly: doc.practiceOnly === true,
    answer: doc.answer,
    keywords: doc.keywords || [],
    tags: doc.tags || [],
    hints: doc.hints || [],
    steps: doc.steps || [],
    solutions: doc.solutions || {},
    ncertRef: doc.ncertRef || "",
    ncertEdition: doc.ncertEdition || "",
    ncertPage: doc.ncertPage || "",
    ncertPara: doc.ncertPara || "",
    ncertLine: doc.ncertLine || "",
    ncertFig: doc.ncertFig || "",
    topicParts: Array.isArray(doc.topicParts) ? doc.topicParts : [],
    videoExplanationUrl: doc.videoExplanationUrl || "",
    liveTeacherUrl: doc.liveTeacherUrl || "",
    imageUrl: doc.imageUrl || "",
    imageAlt: buildQuestionImageAlt({ ...doc, examLabel }),
    solutionImageUrl: doc.solutionImageUrl || "",
    solutionImageAlt: doc.solutionImageAlt || "",
    ocrText: doc.ocrText || "",
    seoTitle: buildQuestionSeoTitle({ ...doc, examLabel }),
    seoDescription: buildQuestionSeoDescription(doc),
    canonicalUrl: `${SITE_URL}/question/${encodeURIComponent(slug)}`,
    cardImageUrl: doc.imageUrl || `${SITE_URL}/question-image/${encodeURIComponent(slug)}.svg`,
    sourceDb: doc.sourceDb || "mongodb",
    views: doc.views || 0,
    isPyq: Boolean(doc.isPyq),
    paperId: doc.paperId || "",
    similarCodes: doc.similarCodes || [],
    askedYears: Array.isArray(doc.askedYears) && doc.askedYears.length ? doc.askedYears : (doc.year ? [String(doc.year)] : []),
    repeatCount: Number(doc.repeatCount) || 1,
    similarMeta: Array.isArray(doc.similarMeta) ? doc.similarMeta : [],
    updatedAt: doc.updatedAt || doc.createdAt || new Date(),
  };
  return base;
};

const fetchMatchingCandidates = async (filter, query, maxLimit = 300) => {
  const terms = searchTerms(query);
  if (!terms.length) return [];
  const cleaned = terms.join(" ");
  const tokens = [...terms].sort((a,b) => b.length - a.length).slice(0,8);

  let docs = [];
  try {
    docs = await EduQuestion.find(
      { ...filter, $text: { $search: cleaned } },
      { score: { $meta: "textScore" } }
    )
      .sort({ score: { $meta: "textScore" } })
      .limit(maxLimit)
      .lean();
  } catch {
    // Text index may not be built yet on a fresh collection — fall through to regex
  }

  if ((docs.length < 15 || /\n\s*\(?[a-d1-4][.)]/i.test(query)) && tokens.length > 0) {
    const rxList = tokens.map((t) => new RegExp(escapeRegex(t), "i"));
    const extra = await EduQuestion.find({
      ...filter,
      $or: [
        { question: { $in: rxList } },
        { ocrText: { $in: rxList } },
        { options: { $in: rxList } },
        { topic: { $in: rxList } },
        { subtopic: { $in: rxList } },
        { keywords: { $in: rxList } },
        { chapter: { $in: rxList } },
      ],
    })
      .limit(maxLimit)
      .lean();
    const seen = new Set(docs.map((d) => String(d._id)));
    for (const e of extra) {
      if (!seen.has(String(e._id))) docs.push(e);
    }
  }

  return docs;
};

/* =====================================================
   PHASE 1 — COURSES, MATERIALS, PAPERS, TEST SERIES
===================================================== */

export const listCourses = async (req, reply) => {
  try {
    const { category, q } = req.query || {};
    const filter = {
      isActive: true,
      $and: [
        { $or: [{ status: "published" }, { status: { $exists: false } }] },
      ],
    };
    if (category && category !== "all") filter.category = category;
    if (q && String(q).trim()) {
      const rx = new RegExp(escapeRegex(String(q).trim()), "i");
      filter.$and.push({
        $or: [{ title: rx }, { subtitle: rx }, { categoryLabel: rx }, { instructor: rx }],
      });
    }
    const courses = await EduCourse.find(filter).sort({ createdAt: -1 }).lean();
    return reply.send({
      success: true,
      courses: await courseViews(courses),
    });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const getCourseById = async (req, reply) => {
  try {
    const { courseId } = req.params;
    const course = await EduCourse.findOne({
      courseId,
      isActive: true,
      $or: [{ status: "published" }, { status: { $exists: false } }],
    }).lean();
    if (!course) {
      return reply.code(404).send({ success: false, message: "Course not found" });
    }
    const userId = getOptionalUser(req)?.userId;
    const identity = courseIdentity(req, courseId, userId);
    const unlocked = await enrolled(course, identity, userId);
    const [view] = await courseViews([course], { unlocked });
    reply.header('Cache-Control', 'private, no-store');
    return reply.send({ success: true, course: view, deviceKey: identity.key });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

const buildCourseSlugId = (title = "") => {
  const base = String(title)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 42);
  const rand = crypto.randomBytes(2).toString("hex");
  return `${base || "course"}-${rand}`;
};

const CATEGORY_LABEL_MAP = {
  boards: "Board Classes",
  jee: "IIT JEE",
  neet: "NEET UG",
  foundation: "Foundation",
};

export const submitTeacherCourse = async (req, reply) => {
  try {
    const b = req.body || {};
    const title = String(b.title || "").trim();
    const instructor = String(b.instructor || "").trim();
    const instructorPhone = String(b.instructorPhone || "").trim();
    if (!title || !instructor || !instructorPhone) {
      return reply.code(400).send({
        success: false,
        message: "Course title, teacher name, and phone number are required.",
      });
    }
    const category = ["boards", "jee", "neet", "foundation"].includes(b.category) ? b.category : "boards";
    const validExams = ["class9", "class10", "class11", "class12", "neet", "jee_main", "jee_adv", "jee", "foundation"];
    const pyqExam = validExams.includes(b.pyqExam) ? b.pyqExam : category === "neet" ? "neet" : category === "jee" ? "jee_main" : "class12";
    const price = b.isFree ? 0 : Math.max(0, Number(b.price) || 0);
    const originalPrice = b.originalPrice ? Math.max(price, Number(b.originalPrice) || 0) : null;
    const syllabus = Array.isArray(b.syllabus)
      ? b.syllabus.map((s) => String(s).trim()).filter(Boolean).slice(0, 30)
      : String(b.syllabus || "")
          .split(/\n|,/)
          .map((s) => s.trim())
          .filter(Boolean)
          .slice(0, 30);
    const features = Array.isArray(b.features)
      ? b.features.map((s) => String(s).trim()).filter(Boolean).slice(0, 15)
      : String(b.features || "")
          .split(/\n|,/)
          .map((s) => s.trim())
          .filter(Boolean)
          .slice(0, 15);
    const freeNotes = Array.isArray(b.freeNotes)
      ? b.freeNotes
          .filter((n) => n && String(n.title || "").trim())
          .slice(0, 20)
          .map((n, i) => ({
            id: `note-${Date.now()}-${i}`,
            title: String(n.title).trim(),
            meta: String(n.meta || "PDF").trim(),
            chapter: String(n.chapter || "").trim(),
            url: String(n.url || "").trim(),
          }))
      : [];

    const courseId = buildCourseSlugId(title);
    const doc = await EduCourse.create({
      courseId,
      title,
      subtitle: String(b.subtitle || "").trim(),
      category,
      categoryLabel: String(b.categoryLabel || CATEGORY_LABEL_MAP[category]).trim(),
      pyqExam,
      mode: String(b.mode || "Live + Recorded").trim(),
      language: String(b.language || "Hinglish").trim(),
      instructor,
      instructorPhone,
      instructorEmail: String(b.instructorEmail || "").trim(),
      instructorBio: String(b.instructorBio || "").trim(),
      city: String(b.city || "").trim(),
      state: String(b.state || "").trim(),
      thumbnailUrl: String(b.thumbnailUrl || "").trim(),
      duration: String(b.duration || "6 Months").trim(),
      badge: "TEACHER COURSE",
      price,
      originalPrice,
      isFree: Boolean(b.isFree) || price === 0,
      features: features.length ? features : ["Teacher-led Classes", "Solved Notes & PYQs", "Doubt Support"],
      syllabus,
      freeNotes,
      source: "teacher",
      status: "pending",
      enrollmentOpen: true,
      isActive: true,
    });

    return reply.send({
      success: true,
      message: "Course submitted! It will go live on Sabjab after quick verification in Sabjab Manager.",
      course: { ...doc.toObject(), id: doc.courseId },
    });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const listStudyMaterials = async (req, reply) => {
  try {
    const { exam, subject, type, q } = req.query || {};
    const filter = { isActive: true };
    if (exam && exam !== "all") filter.exam = { $in: [exam, "all"] };
    if (subject && subject !== "All" && subject !== "all") {
      filter.subject = new RegExp(`^${escapeRegex(subject)}$`, "i");
    }
    if (type && type !== "all") filter.type = type;
    if (q && String(q).trim()) {
      const rx = new RegExp(escapeRegex(String(q).trim()), "i");
      filter.$or = [{ title: rx }, { category: rx }, { chapter: rx }];
    }
    const materials = await EduStudyMaterial.find(filter).sort({ createdAt: -1 }).lean();
    return reply.send({
      success: true,
      materials: materials.map((m) => ({ ...m, id: m.materialId })),
    });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const trackMaterialDownload = async (req, reply) => {
  try {
    const { materialId } = req.params;
    const material = await EduStudyMaterial.findOneAndUpdate(
      { materialId, isActive: true },
      { $inc: { downloads: 1 } },
      { new: true }
    ).lean();
    if (!material) {
      return reply.code(404).send({ success: false, message: "Material not found" });
    }
    return reply.send({
      success: true,
      material: { ...material, id: material.materialId },
    });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const listPapers = async (req, reply) => {
  try {
    const { exam, subject, year, q } = req.query || {};
    const filter = { isActive: true };
    if (exam && exam !== "all") {
      if (exam === "jee_main") filter.exam = { $in: ["jee_main", "jee"] };
      else if (exam === "jee") filter.exam = { $in: ["jee", "jee_main", "jee_adv"] };
      else filter.exam = exam;
    }
    if (subject && subject !== "All" && subject !== "all") {
      filter.$or = [
        { subject: "All Subjects" },
        { subject: new RegExp(`^${escapeRegex(subject)}$`, "i") },
      ];
    }
    if (year && year !== "all") filter.year = String(year);
    if (q && String(q).trim()) {
      const rx = new RegExp(escapeRegex(String(q).trim()), "i");
      filter.title = rx;
    }
    const papers = await EduPaper.find(filter).sort({ year: -1, createdAt: -1 }).lean();
    return reply.send({
      success: true,
      papers: papers.map((p) => ({
        ...p,
        id: p.paperId,
        questions: p.questionsCount,
        duration: `${p.durationMinutes} mins`,
      })),
    });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const listTestSeries = async (req, reply) => {
  try {
    const { exam } = req.query || {};
    const filter = { isActive: true };
    if (exam && exam !== "all") {
      if (exam === "jee_main") filter.exam = { $in: ["jee_main", "jee"] };
      else if (exam === "jee") filter.exam = { $in: ["jee", "jee_main", "jee_adv"] };
      else filter.exam = exam;
    }
    const testSeries = await EduTestSeries.find(filter).sort({ createdAt: 1 }).lean();
    return reply.send({
      success: true,
      testSeries: testSeries.map((t) => ({ ...t, id: t.seriesId })),
    });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

/* =====================================================
   PHASE 1 — QUESTIONS, SEARCH, OCR SCAN & DOUBT FLYWHEEL
===================================================== */

// Match the stored board labels before limiting, ranking or grouping questions.
async function applyBoardFilter(filter, boards) {
  const ids = normalizeBoards(boards);
  if (!ids.length) return;
  const exams = entranceOptions.filter(o => ids.includes(o.id)).flatMap(o => o.exams);
  const choices = [];
  if (exams.length) choices.push({ exam: { $in: exams } });
  if (ids.some(id => !entranceOptions.some(o => o.id === id))) {
    const labels = await EduQuestion.distinct("board", { status: "published" });
    const hidden = labels.filter(board => !matchesBoard({ board }, ids));
    choices.push({ exam: { $nin: entranceOptions.flatMap(o => o.exams) }, board: { $nin: hidden } });
  }
  filter.$and = [...(filter.$and || []), { $or: choices }];
}

export const listQuestions = async (req, reply) => {
  try {
    const {
      exam,
      subject,
      chapter,
      topic,
      subtopic,
      year,
      marks,
      difficulty,
      type,
      pyqOnly,
      paperId,
      codes,
      limit = 50,
      skip = 0,
      page = 0,
    } = req.query || {};

    const filter = { status: "published" };
    if (exam && exam !== "all") {
      if (exam === "jee_main") filter.exam = { $in: ["jee_main", "jee"] };
      else if (exam === "jee") filter.exam = { $in: ["jee", "jee_main", "jee_adv"] };
      else filter.exam = exam;
    }
    if (subject && subject !== "All" && subject !== "all") {
      filter.subject = new RegExp(`^${escapeRegex(subject)}$`, "i");
    }
    if (chapter && chapter !== "all") {
      filter.chapter = new RegExp(escapeRegex(chapter), "i");
    }
    if (req.query?.exactChapter === "1" && chapter && subject && exam) {
      Object.assign(filter, { exam: String(exam), subject: String(subject), chapter: String(chapter) });
    }
    if (topic && topic !== "all") {
      filter.topic = new RegExp(escapeRegex(topic), "i");
    }
    if (subtopic && subtopic !== "all") {
      filter.subtopic = new RegExp(escapeRegex(subtopic), "i");
    }
    if (year && year !== "all") filter.year = String(year);
    if (marks && marks !== "all") filter.marks = Number(marks);
    if (difficulty && difficulty !== "all") filter.difficulty = difficulty;
    if (type && type !== "all") filter.type = type;
    if (pyqOnly === "true" || pyqOnly === "1") {
      filter.isPyq = true;
      if (!filter.exam) filter.exam = { $nin: ["class9", "class11"] };
    } else if (req.query?.practiceOnly === "true" || req.query?.practiceOnly === "1") {
      filter.$or = [
        ...(filter.$or || []),
        { exam: { $in: ["class9", "class11"] } },
        { isPyq: { $ne: true } },
      ];
    }
    if (paperId) filter.paperId = paperId;
    if (codes) {
      const codeList = String(codes)
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      if (codeList.length > 0) filter.questionCode = { $in: codeList };
    }

    await applyBoardFilter(filter, req.query?.boards);
    const cap = Math.min(Math.max(Number(limit) || 50, 1), 5000);
    const pageNum = Math.max(Number(page) || 0, 0);
    const offset = pageNum > 0 ? (pageNum - 1) * cap : Math.max(Number(skip) || 0, 0);
    const [docs, total] = await Promise.all([
      EduQuestion.find(filter)
        .sort({ year: -1, marks: 1, questionCode: 1 })
        .skip(offset)
        .limit(cap)
        .lean(),
      EduQuestion.countDocuments(filter),
    ]);
    return reply.send({
      success: true,
      total,
      hasMore: offset + docs.length < total,
      questions: docs.map(formatQuestionForClient),
    });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

/* ---------- PYQ Facets (Chapter / Topic / Subchapter / Year / Marks / Type) ---------- */
const buildQuestionFilter = (q = {}) => {
  const filter = { status: "published" };
  if (q.exam && q.exam !== "all") {
    if (q.exam === "jee_main") filter.exam = { $in: ["jee_main", "jee"] };
    else if (q.exam === "jee") filter.exam = { $in: ["jee", "jee_main", "jee_adv"] };
    else filter.exam = q.exam;
  }
  if (q.subject && q.subject !== "All" && q.subject !== "all") {
    filter.subject = new RegExp(`^${escapeRegex(q.subject)}$`, "i");
  }
  if (q.chapter && q.chapter !== "all") filter.chapter = new RegExp(escapeRegex(q.chapter), "i");
  if (q.topic && q.topic !== "all") filter.topic = new RegExp(escapeRegex(q.topic), "i");
  if (q.subtopic && q.subtopic !== "all") filter.subtopic = new RegExp(escapeRegex(q.subtopic), "i");
  if (q.year && q.year !== "all") filter.year = String(q.year);
  if (q.marks && q.marks !== "all") filter.marks = Number(q.marks);
  if (q.type && q.type !== "all") filter.type = q.type;
  if (q.difficulty && q.difficulty !== "all") filter.difficulty = q.difficulty;
  if (q.paperId) filter.paperId = q.paperId;
  if (q.pyqOnly === "true" || q.pyqOnly === "1") {
    filter.isPyq = true;
    if (!filter.exam) filter.exam = { $nin: ["class9", "class11"] };
  } else if (q.practiceOnly === "true" || q.practiceOnly === "1") {
    filter.$or = [
      ...(filter.$or || []),
      { exam: { $in: ["class9", "class11"] } },
      { isPyq: { $ne: true } },
    ];
  }
  if (q.q && String(q.q).trim()) {
    const rx = new RegExp(escapeRegex(String(q.q).trim()), "i");
    filter.$or = [
      { question: rx },
      { answer: rx },
      { chapter: rx },
      { topic: rx },
      { subtopic: rx },
      { subject: rx },
      { keywords: rx },
    ];
  }
  return filter;
};

export const getQuestionFacets = async (req, reply) => {
  try {
    const filter = buildQuestionFilter(req.query || {});
    await applyBoardFilter(filter, req.query?.boards);
    // Send one revision per published chapter without transferring question bodies.
    if (req.query?.summary === "chapters") {
      const byBoard = req.query.byBoard === "1";
      const chapters = await EduQuestion.aggregate([
        { $match: filter },
        { $group: {
          _id: { exam: "$exam", subject: "$subject", chapter: { $ifNull: ["$chapter", "General"] }, ...(byBoard && { board: "$board" }) },
          count: { $sum: 1 },
          updatedAt: { $max: "$updatedAt" },
        } },
        { $project: { _id: 0, exam: "$_id.exam", subject: "$_id.subject", chapter: "$_id.chapter", ...(byBoard && { board: "$_id.board" }), count: 1, updatedAt: 1 } },
      ]);
      return reply.send({ success: true, chapters, total: chapters.reduce((n, row) => n + row.count, 0) });
    }
    const docs = await EduQuestion.find(filter)
      .select("exam examLabel subject chapter topic subtopic year marks type difficulty")
      .lean();

    const incMap = (obj, key, meta = {}) => {
      if (!key) return;
      if (!obj[key]) obj[key] = { ...meta, key, count: 0 };
      obj[key].count += 1;
    };

    const chapters = {};
    const topics = {};
    const subtopics = {};
    const years = {};
    const marks = {};
    const types = {};
    const difficulties = {};

    for (const d of docs) {
      const ch = d.chapter || "General";
      const tp = d.topic || ch;
      const st = d.subtopic || tp;
      incMap(chapters, `${d.exam}::${d.subject}::${ch}`, { exam: d.exam, examLabel: d.examLabel, subject: d.subject, chapter: ch });
      incMap(topics, `${ch}::${tp}`, { exam: d.exam, subject: d.subject, chapter: ch, topic: tp });
      incMap(subtopics, `${ch}::${tp}::${st}`, { exam: d.exam, subject: d.subject, chapter: ch, topic: tp, subtopic: st });
      if (d.year) incMap(years, String(d.year), { year: String(d.year) });
      incMap(marks, String(d.marks ?? 1), { marks: Number(d.marks ?? 1) });
      incMap(types, d.type || "MCQ", { type: d.type || "MCQ" });
      incMap(difficulties, d.difficulty || "Medium", { difficulty: d.difficulty || "Medium" });
    }

    return reply.send({
      success: true,
      total: docs.length,
      chapters: Object.values(chapters).sort((a, b) => b.count - a.count || a.chapter.localeCompare(b.chapter)),
      topics: Object.values(topics).sort((a, b) => b.count - a.count || a.topic.localeCompare(b.topic)),
      subtopics: Object.values(subtopics).sort((a, b) => b.count - a.count || a.subtopic.localeCompare(b.subtopic)),
      years: Object.values(years).sort((a, b) => Number(b.year) - Number(a.year)),
      marks: Object.values(marks).sort((a, b) => a.marks - b.marks),
      types: Object.values(types),
      difficulties: Object.values(difficulties),
    });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

const escHtml = (s = "") =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const csvCellExport = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;

export const exportQuestions = async (req, reply) => {
  try {
    const q = req.query || {};
    const format = String(q.format || "html").toLowerCase(); // html | csv | json | txt | md
    const rawMode = String(q.mode || "full").toLowerCase();
    const mode = rawMode === "key" ? "answerkey" : rawMode; // full | questions | answerkey
    const groupBy = String(q.group || "marks").toLowerCase(); // marks | year | topic | subtopic | chapter
    const filter = { ...buildQuestionFilter(q), practiceOnly: { $ne: true } };
    await applyBoardFilter(filter, q.boards);

    const sortSpec =
      groupBy === "year"
        ? { year: -1, marks: 1, questionCode: 1 }
        : groupBy === "topic"
          ? { topic: 1, subtopic: 1, marks: 1, year: -1, questionCode: 1 }
          : groupBy === "subtopic"
            ? { subtopic: 1, marks: 1, year: -1, questionCode: 1 }
            : groupBy === "chapter"
              ? { chapter: 1, topic: 1, marks: 1, year: -1, questionCode: 1 }
              : { marks: 1, year: -1, questionCode: 1 };

    const docs = await EduQuestion.find(filter).sort(sortSpec).limit(5000).lean();
    const items = docs.map(formatQuestionForClient);

    const labelParts = [
      q.exam && q.exam !== "all" ? q.exam.toUpperCase() : "All Exams",
      q.subject && q.subject !== "All" && q.subject !== "all" ? q.subject : "All Subjects",
      q.chapter && q.chapter !== "all" ? q.chapter : "",
      q.topic && q.topic !== "all" ? q.topic : "",
      q.subtopic && q.subtopic !== "all" ? q.subtopic : "",
      q.year && q.year !== "all" ? `Year ${q.year}` : "",
      q.marks && q.marks !== "all" ? `${q.marks}-Mark` : "",
      q.type && q.type !== "all" ? q.type : "",
      q.difficulty && q.difficulty !== "all" ? q.difficulty : "",
    ].filter(Boolean);
    const totalMarks = items.reduce((sum, it) => sum + (Number(it.marks) || 1), 0);
    const docTitle = `Sabjab Education PYQ Booklet — ${labelParts.join(" • ")}`;
    const safeFile =
      `${labelParts.join("-")}-${mode}`
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")
        .slice(0, 68) || "sabjab-pyqs";

    if (format === "json") {
      reply.header("Content-Disposition", `attachment; filename="${safeFile}.json"`);
      return reply.send({
        success: true,
        title: docTitle,
        mode,
        groupBy,
        count: items.length,
        totalMarks,
        questions: items,
      });
    }

    if (format === "csv") {
      const headers = [
        "Question Code",
        "Exam",
        "Subject",
        "Chapter",
        "Topic",
        "Subchapter",
        "Year",
        "Marks",
        "Type",
        "Difficulty",
        "Question",
        "Options",
        "Answer",
        "Shortcut",
        "Hinglish",
        "NCERT Ref",
      ];
      const lines = [headers.join(",")];
      for (const it of items) {
        lines.push(
          [
            it.questionCode,
            it.examLabel,
            it.subject,
            it.chapter,
            it.topic,
            it.subtopic,
            it.year,
            it.marks,
            it.type,
            it.difficulty,
            it.question,
            (it.options || [])
              .map((o, i) => `${String.fromCharCode(65 + i)}) ${o}`)
              .join(" | "),
            mode === "questions" ? "" : it.answer,
            mode === "questions" ? "" : it.solutions?.shortcut || "",
            mode === "questions" ? "" : it.solutions?.hinglish || "",
            it.ncertRef || "",
          ]
            .map(csvCellExport)
            .join(",")
        );
      }
      reply.header("Content-Type", "text/csv; charset=utf-8");
      reply.header("Content-Disposition", `attachment; filename="${safeFile}.csv"`);
      return reply.send(lines.join("\n"));
    }

    const fmtExamYear = (it) => {
      const b = it.board && it.board !== "All Boards" ? it.board : (it.examLabel || "PYQ");
      return [b, it.year].filter(Boolean).join(" ").trim() || "PYQ";
    };

    if (format === "txt" || format === "md") {
      const isMd = format === "md";
      const out = [
        isMd ? `# ${docTitle}` : docTitle,
        `${items.length} Questions | ${totalMarks} Total Marks | Mode: ${mode.toUpperCase()} | sabjab.com`,
        "",
      ];
      if (mode !== "answerkey") {
        items.forEach((it, idx) => {
          out.push(
            isMd
              ? `### Q${idx + 1}. [${fmtExamYear(it)} • ${it.marks}M] ${it.chapter} › ${it.topic} › ${it.subtopic}`
              : `Q${idx + 1}. [${fmtExamYear(it)} | ${it.marks}M] ${it.chapter} > ${it.topic} > ${it.subtopic}`
          );
          out.push(it.question);
          if (Array.isArray(it.options) && it.options.length > 0) {
            it.options.forEach((o, oi) => out.push(`  (${String.fromCharCode(65 + oi)}) ${o}`));
          }
          if (mode === "full") {
            out.push(isMd ? `**Answer:** ${it.answer}` : `Answer: ${it.answer}`);
            if (it.solutions?.shortcut) out.push(`Quick Trick: ${it.solutions.shortcut}`);
            if (it.solutions?.hinglish) out.push(`Hinglish: ${it.solutions.hinglish}`);
          }
          out.push("");
        });
      }
      if (mode === "answerkey") {
        out.push(isMd ? "## Answer Key" : "--- ANSWER KEY ---");
        items.forEach((it, idx) => {
          const letter =
            it.type === "MCQ" && Array.isArray(it.options) && it.options.length
              ? `(${String.fromCharCode(65 + (it.correctOptionIndex ?? 0))}) `
              : "";
          out.push(`Q${idx + 1}: ${letter}${it.answer}`);
        });
      }
      reply.header(
        "Content-Type",
        isMd ? "text/markdown; charset=utf-8" : "text/plain; charset=utf-8"
      );
      reply.header("Content-Disposition", `attachment; filename="${safeFile}.${format}"`);
      return reply.send(out.join("\n"));
    }

    // Print-ready A4 Sabjab HTML/PDF Booklet grouped by marks/year/topic/subtopic/chapter
    const getGroupHeading = (it) => {
      if (groupBy === "year") return `Year ${it.year || "Practice"}`;
      if (groupBy === "topic") return it.topic || it.chapter || "General";
      if (groupBy === "subtopic") return `${it.topic || "General"} › ${it.subtopic || it.topic || "General"}`;
      if (groupBy === "chapter") return `${it.subject || "Subject"} — ${it.chapter || "General"}`;
      return `${it.marks || 1}-Mark ${
        it.type === "MCQ"
          ? "MCQs"
          : it.marks >= 5
            ? "Long Answer"
            : it.marks === 4
              ? "Case Study"
              : it.marks === 3
                ? "Short Answer (SA)"
                : "Very Short Answer (VSA)"
      }`;
    };

    const buildSwitchUrl = (overrides = {}) => {
      const sp = new URLSearchParams();
      Object.entries({ ...q, ...overrides }).forEach(([k, v]) => {
        if (v !== undefined && v !== null && String(v) !== "") sp.set(k, String(v));
      });
      return `/api/questions/export?${sp.toString()}`;
    };

    const staffLinksHtml =
      String(q.staff || "") === "1"
        ? `<a class="btn btn-alt" href="${escHtml(buildSwitchUrl({ format: "html", mode: "questions" }))}">Q-Only</a>
      <a class="btn btn-alt" href="${escHtml(buildSwitchUrl({ format: "html", mode: "answerkey" }))}">Key Only</a>
      <a class="btn btn-alt" href="${escHtml(buildSwitchUrl({ format: "html", mode: "full" }))}">Full Booklet</a>
      <a class="btn btn-alt" href="${escHtml(buildSwitchUrl({ format: "csv" }))}">CSV</a>
      <a class="btn btn-alt" href="${escHtml(buildSwitchUrl({ format: "txt" }))}">TXT</a>
      <a class="btn btn-alt" href="${escHtml(buildSwitchUrl({ format: "md" }))}">Markdown</a>
      <a class="btn btn-alt" href="${escHtml(buildSwitchUrl({ format: "json" }))}">JSON</a>`
        : "";

    const branding = await getEduBranding();
    const html = renderSabjabBookletHtml({
      docTitle,
      headline: labelParts.join(" — "),
      items,
      totalMarks,
      mode,
      groupBy,
      branding,
      staffLinksHtml,
      getGroupHeading,
      fmtExamYear,
      escHtml,
    });

    reply.header("Content-Type", "text/html; charset=utf-8");
    return reply.send(html);
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

async function findSolutions(params, extractedText, reply) {
  const { subject = 'all', exam = 'all', boards } = params;
  if (typeof subject !== 'string' || typeof exam !== 'string' || typeof extractedText !== 'string'
      || subject.length > 100 || exam.length > 40 || !extractedText.trim() || extractedText.length > 12000) {
    return reply.code(400).send({ message: 'Enter one question of up to 12,000 characters.' });
  }
  const filter = { status: 'published', practiceOnly: { $ne: true } };
  if (subject.toLowerCase() !== 'all') {
    filter.subject = /^(maths|mathematics)$/i.test(subject) ? /^(maths|mathematics)$/i : new RegExp('^' + escapeRegex(subject) + '$', 'i');
  }
  if (exam !== 'all') filter.exam = exam === 'jee' ? { $in: ['jee','jee_main','jee_adv'] }
    : exam === 'jee_main' ? { $in: ['jee','jee_main'] } : exam;
  await applyBoardFilter(filter, boards);
  const candidates = await fetchMatchingCandidates(filter, extractedText);
  const results = rankQuestions(candidates, extractedText).map(q => ({
    ...formatQuestionForClient(q), matchKind: q.matchKind,
  }));
  return reply.send({ success: true, extractedText, results });
}

export const searchQuestions = (req, reply) => findSolutions(req.query, req.query.q, reply);

export const scanQuestion = async (req, reply) => {
  const params = req.body || {};
  let text = params.questionText;
  if (params.imageBase64) {
    try {
      text = await readQuestionImage(params.imageBase64);
    } catch (err) {
      return reply.code(err.status || 500).send({ message: err.status ? err.message : 'Scan unavailable.' });
    }
  }
  return findSolutions(params, text, reply);
};

export const createDoubtRequest = async (req, reply) => {
  try {
    const { questionText, subject = "All", exam = "all", chapter = "", imageUrl = "", studentName = "Student", contactInfo = "" } =
      req.body || {};

    if (!questionText || !String(questionText).trim()) {
      return reply.code(400).send({ success: false, message: "questionText is required" });
    }

    const owner = resolveOwner(req, req.body || {});
    let linkedTicketId = "";

    // Reuse existing Ticket system additively when a logged-in customer submits a doubt
    if (owner.userId) {
      try {
        const ticket = await Ticket.create({
          customer: owner.userId,
          category: "General",
          subject: `[Edu Doubt] ${subject}: ${String(questionText).slice(0, 60)}`,
          description: `Exam: ${exam}\nSubject: ${subject}\nChapter: ${chapter || "General"}\n\nQuestion:\n${questionText}${imageUrl ? `\n\nImage: ${imageUrl}` : ""}`,
        });
        await SupportMessage.create({
          customer: owner.userId,
          ticket: ticket._id,
          sender: "customer",
          message: String(questionText),
        });
        linkedTicketId = ticket.ticketId || String(ticket._id);
      } catch (tErr) {
        console.warn("Could not link doubt to Ticket:", tErr.message);
      }
    }

    const doubt = await EduDoubtRequest.create({
      userId: owner.userId || undefined,
      guestId: owner.guestId,
      studentName: String(studentName || "Student").trim(),
      contactInfo: String(contactInfo || "").trim(),
      exam,
      subject,
      chapter,
      questionText: String(questionText).trim(),
      imageUrl,
      ticketId: linkedTicketId,
      status: "open",
    });

    return reply.send({
      success: true,
      message: "Doubt submitted! Once answered, it will be added to the Sabjab Question Bank.",
      doubtRequest: doubt,
    });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

/* =====================================================
   PHASE 2 — CBT ATTEMPTS & SPACED-REPETITION MISTAKE VAULT
===================================================== */

export const submitTestAttempt = async (req, reply) => {
  try {
    const body = req.body || {};
    const owner = resolveOwner(req, body);
    const answers = Array.isArray(body.answers) ? body.answers : [];
    if (answers.some(a => /^(?:photo-[0-9a-f]{24}|pdf-[0-9a-f]{20})$/.test(a.questionCode))) {
      return reply.code(400).send({ message: "Ungraded questions cannot be submitted for scoring." });
    }
    const correctCount = answers.filter((a) => a.isCorrect).length;
    const wrongCount = answers.filter((a) => !a.isCorrect && !a.isSkipped).length;
    const skippedCount = answers.filter((a) => a.isSkipped).length;
    const attempted = correctCount + wrongCount;
    const accuracy = attempted > 0 ? Math.round((correctCount / attempted) * 100) : 0;

    // Identify weak chapters
    const chapterMisses = {};
    for (const a of answers) {
      if (!a.isCorrect && a.chapter) {
        chapterMisses[a.chapter] = (chapterMisses[a.chapter] || 0) + 1;
      }
    }
    const weakChapters = Object.entries(chapterMisses)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([ch]) => ch);

    const attempt = await EduTestAttempt.create({
      userId: owner.userId || undefined,
      guestId: owner.guestId,
      studentName: String(body.studentName || "Student"),
      shareCode: String(body.shareCode || ""),
      testId: String(body.testId || "practice"),
      title: String(body.title || "Practice Test"),
      exam: String(body.exam || "all"),
      mode: body.mode || "cbt",
      score: Number(body.score ?? correctCount),
      maxScore: Number(body.maxScore ?? answers.length),
      correctCount,
      wrongCount,
      skippedCount,
      accuracy,
      timeSpentSeconds: Number(body.timeSpentSeconds || 0),
      answers,
      weakChapters,
    });

    // Auto-upsert wrong/skipped questions into Mistake Vault (spaced repetition Day 1)
    if (owner.ownerKey) {
      for (const a of answers) {
        if (!a.questionCode) continue;
        if (!a.isCorrect && !a.isSkipped) {
          await EduMistake.findOneAndUpdate(
            { ownerKey: owner.ownerKey, questionCode: a.questionCode },
            {
              $inc: { wrongCount: 1 },
              $set: {
                userId: owner.userId || undefined,
                guestId: owner.guestId,
                subject: a.subject || "",
                chapter: a.chapter || "",
                exam: a.exam || body.exam || "",
                stage: 0,
                correctStreak: 0,
                lastWrongAt: new Date(),
                nextReviewAt: new Date(Date.now() + STAGE_DAYS[0] * 86400000),
              },
            },
            { upsert: true, new: true }
          );
        } else if (a.isCorrect) {
          const existing = await EduMistake.findOne({
            ownerKey: owner.ownerKey,
            questionCode: a.questionCode,
          });
          if (existing) {
            const nextStage = Math.min((existing.stage || 0) + 1, 3);
            existing.stage = nextStage;
            existing.correctStreak = (existing.correctStreak || 0) + 1;
            existing.nextReviewAt = new Date(
              Date.now() + STAGE_DAYS[nextStage] * 86400000
            );
            await existing.save();
          }
        }
      }
    }

    // Increment shared test attempts & broadcast live result via Socket.IO for Teacher Mode
    if (body.shareCode) {
      await EduSharedTest.findOneAndUpdate(
        { shareCode: body.shareCode },
        { $inc: { attemptsCount: 1 } }
      );
      if (req.server?.io) {
        req.server.io.emit("edu:shared-test-submission", {
          shareCode: body.shareCode,
          studentName: attempt.studentName,
          score: attempt.score,
          maxScore: attempt.maxScore,
          accuracy: attempt.accuracy,
          submittedAt: attempt.createdAt,
        });
      }
    }

    return reply.send({ success: true, attempt });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const listTestAttempts = async (req, reply) => {
  try {
    const owner = resolveOwner(req, req.query || {});
    if (!owner.ownerKey) return reply.send({ success: true, attempts: [] });
    const filter = owner.userId ? { userId: owner.userId } : { guestId: owner.guestId };
    const attempts = await EduTestAttempt.find(filter)
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();
    return reply.send({ success: true, attempts });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const getMistakeVault = async (req, reply) => {
  try {
    const owner = resolveOwner(req, req.query || {});
    if (!owner.ownerKey) return reply.send({ success: true, mistakes: [] });
    const docs = await EduMistake.find({ ownerKey: owner.ownerKey })
      .sort({ nextReviewAt: 1, updatedAt: -1 })
      .lean();
    const codes = docs.map((d) => d.questionCode);
    const questions = await EduQuestion.find({ questionCode: { $in: codes } }).lean();
    const qMap = Object.fromEntries(
      questions.map((q) => [q.questionCode, formatQuestionForClient(q)])
    );
    return reply.send({
      success: true,
      mistakes: docs.map((d) => ({
        ...d,
        question: qMap[d.questionCode] || null,
      })),
    });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const reviewMistake = async (req, reply) => {
  try {
    const body = req.body || {};
    const owner = resolveOwner(req, body);
    if (!owner.ownerKey || !body.questionCode) {
      return reply.code(400).send({ success: false, message: "owner and questionCode required" });
    }
    const recalled = Boolean(body.recalled);
    const existing = await EduMistake.findOne({
      ownerKey: owner.ownerKey,
      questionCode: body.questionCode,
    });
    if (!existing) {
      const created = await EduMistake.create({
        ownerKey: owner.ownerKey,
        userId: owner.userId || undefined,
        guestId: owner.guestId,
        questionCode: body.questionCode,
        subject: body.subject || "",
        chapter: body.chapter || "",
        exam: body.exam || "",
        stage: recalled ? 1 : 0,
        nextReviewAt: new Date(
          Date.now() + STAGE_DAYS[recalled ? 1 : 0] * 86400000
        ),
        note: body.note || "",
      });
      return reply.send({ success: true, mistake: created });
    }
    const nextStage = recalled ? Math.min((existing.stage || 0) + 1, 3) : 0;
    existing.stage = nextStage;
    existing.correctStreak = recalled ? (existing.correctStreak || 0) + 1 : 0;
    if (!recalled) existing.wrongCount = (existing.wrongCount || 0) + 1;
    existing.nextReviewAt = new Date(
      Date.now() + STAGE_DAYS[nextStage] * 86400000
    );
    if (body.note !== undefined) existing.note = body.note;
    await existing.save();
    return reply.send({ success: true, mistake: existing });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const toggleMistakeBookmark = async (req, reply) => {
  try {
    const body = req.body || {};
    const owner = resolveOwner(req, body);
    if (!owner.ownerKey || !body.questionCode) {
      return reply.code(400).send({ success: false, message: "owner and questionCode required" });
    }
    const existing = await EduMistake.findOne({
      ownerKey: owner.ownerKey,
      questionCode: body.questionCode,
    });
    if (!existing && body.bookmarked === false) {
      return reply.send({ success: true, mistake: null });
    }
    if (!existing) {
      const created = await EduMistake.create({
        ownerKey: owner.ownerKey,
        userId: owner.userId || undefined,
        guestId: owner.guestId,
        questionCode: body.questionCode,
        subject: body.subject || "",
        chapter: body.chapter || "",
        exam: body.exam || "",
        bookmarked: true,
        wrongCount: 0,
        stage: 0,
      });
      return reply.send({ success: true, mistake: created });
    }
    existing.bookmarked = typeof body.bookmarked === "boolean" ? body.bookmarked : !existing.bookmarked;
    await existing.save();
    return reply.send({ success: true, mistake: existing });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

/* =====================================================
   PHASE 3 — PYQ DNA, DAILY SPRINT, PAPER GENERATOR,
             TEACHER SHARED TESTS, PARENT SNAPSHOT & ENROLLMENT
===================================================== */

export const getPyqDna = async (req, reply) => {
  try {
    const { exam = "all" } = req.query || {};
    const match = { status: "published" };
    if (exam && exam !== "all") match.exam = exam;

    await applyBoardFilter(match, req.query?.boards);
    const docs = await EduQuestion.find(match).lean();
    const map = {};
    for (const q of docs) {
      const key = `${q.subject}::${q.chapter || "General"}`;
      if (!map[key]) {
        map[key] = {
          subject: q.subject,
          chapter: q.chapter || "General",
          count: 0,
          pyqCount: 0,
          totalMarks: 0,
          years: new Set(),
          questionCodes: [],
        };
      }
      map[key].count += 1;
      if (q.isPyq) map[key].pyqCount += 1;
      map[key].totalMarks += q.marks ?? 4;
      if (q.year) map[key].years.add(String(q.year));
      map[key].questionCodes.push(q.questionCode);
    }

    const totalQuestions = docs.length || 1;
    const chapters = Object.values(map)
      .map((entry) => ({
        subject: entry.subject,
        chapter: entry.chapter,
        count: entry.count,
        pyqCount: entry.pyqCount,
        avgMarks: Math.round((entry.totalMarks / entry.count) * 10) / 10,
        weightagePct: Math.round((entry.count / totalQuestions) * 100),
        years: Array.from(entry.years).sort().reverse(),
        priority: entry.count >= 3 || entry.pyqCount >= 2 ? "High Yield" : entry.count >= 2 ? "Medium" : "Focus",
        questionCodes: entry.questionCodes,
      }))
      .sort((a, b) => b.count - a.count || b.pyqCount - a.pyqCount);

    return reply.send({ success: true, exam, totalQuestions: docs.length, chapters });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const getDailySprint = async (req, reply) => {
  try {
    const { exam = "all" } = req.query || {};
    const dateKey = todayKey();
    const filter = { status: "published", type: "MCQ" };
    if (exam && exam !== "all") {
      if (exam === "jee_main") filter.exam = { $in: ["jee_main", "jee"] };
      else if (exam === "jee") filter.exam = { $in: ["jee", "jee_main", "jee_adv"] };
      else filter.exam = exam;
    }

    await applyBoardFilter(filter, req.query?.boards);
    const all = await EduQuestion.find(filter).lean();
    // Deterministic daily shuffle seeded by dateKey + exam
    const seedNum = Array.from(`${dateKey}:${exam}`).reduce(
      (acc, ch) => acc + ch.charCodeAt(0),
      0
    );
    const ordered = [...all].sort((a, b) => {
      const ha = ((a.questionCode || "").charCodeAt(0) + seedNum) % 97;
      const hb = ((b.questionCode || "").charCodeAt(0) + seedNum) % 97;
      return ha - hb;
    });
    const questions = ordered.slice(0, 5).map(formatQuestionForClient);

    const leaders = await EduSprintLog.find({ dateKey })
      .sort({ score: -1, streakCount: -1 })
      .limit(10)
      .lean();

    return reply.send({
      success: true,
      dateKey,
      exam,
      questions,
      leaderboard: leaders.map((l, idx) => ({
        rank: idx + 1,
        studentName: l.studentName,
        score: l.score,
        maxScore: l.maxScore,
        streakCount: l.streakCount,
      })),
    });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const submitDailySprint = async (req, reply) => {
  try {
    const body = req.body || {};
    const owner = resolveOwner(req, body);
    const dateKey = todayKey();
    const exam = body.exam || "all";

    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    let prevStreak = 0;
    if (owner.ownerKey) {
      const prev = await EduSprintLog.findOne({
        ownerKey: owner.ownerKey,
        dateKey: yesterday,
      }).lean();
      if (prev) prevStreak = prev.streakCount || 0;
    }

    const streakCount = prevStreak + 1;
    const score = Number(body.score || 0);
    const maxScore = Number(body.maxScore || 5);
    const coinsEarned = 10 + score * 2;

    const ownerKey = owner.ownerKey || `anon:${Date.now()}`;
    const log = await EduSprintLog.findOneAndUpdate(
      { ownerKey, dateKey, exam },
      {
        $set: {
          userId: owner.userId || undefined,
          guestId: owner.guestId,
          studentName: String(body.studentName || "Student"),
          score,
          maxScore,
          streakCount,
          coinsEarned,
        },
      },
      { upsert: true, new: true }
    );

    return reply.send({ success: true, log });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const generatePaper = async (req, reply) => {
  try {
    const {
      exam = "all",
      subject = "All",
      chapters = [],
      difficulty = "All",
      questionCount = 10,
      instituteName = "Sabjab Education",
      teacherName = "",
      title = "",
    } = req.body || {};

    const filter = { status: "published" };
    if (exam && exam !== "all") {
      if (exam === "jee_main") filter.exam = { $in: ["jee_main", "jee"] };
      else if (exam === "jee") filter.exam = { $in: ["jee", "jee_main", "jee_adv"] };
      else filter.exam = exam;
    }
    if (subject && subject !== "All" && subject !== "all") {
      filter.subject = new RegExp(`^${escapeRegex(subject)}$`, "i");
    }
    filter.practiceOnly = { $ne: true };
    if (Array.isArray(chapters) && chapters.length > 0) {
      filter.chapter = { $in: chapters };
    }
    if (difficulty && difficulty !== "All" && difficulty !== "all") {
      filter.difficulty = difficulty;
    }

    await applyBoardFilter(filter, req.body?.boards);
    let docs = await EduQuestion.find(filter).lean();
    // Shuffle
    for (let i = docs.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [docs[i], docs[j]] = [docs[j], docs[i]];
    }
    const count = Math.min(Math.max(Number(questionCount) || 10, 1), 60);
    const selected = docs.slice(0, count).map(formatQuestionForClient);
    const totalMarks = selected.reduce((sum, q) => sum + (q.marks || 4), 0);

    return reply.send({
      success: true,
      paper: {
        title:
          title ||
          `${exam === "all" ? "Mixed" : exam.toUpperCase()} ${subject} Practice Paper`,
        instituteName,
        teacherName,
        exam,
        subject,
        difficulty,
        totalMarks,
        durationMinutes: Math.max(15, selected.length * 3),
        questions: selected,
        createdAt: new Date().toISOString(),
      },
    });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const createSharedTest = async (req, reply) => {
  try {
    const body = req.body || {};
    const owner = resolveOwner(req, body);
    const shareCode = makeShortCode("TST");
    const doc = await EduSharedTest.create({
      shareCode,
      createdBy: owner.userId || undefined,
      guestId: owner.guestId,
      teacherName: String(body.teacherName || "Teacher"),
      instituteName: String(body.instituteName || "Sabjab Study Group"),
      instituteLogoUrl: String(body.instituteLogoUrl || ""),
      title: String(body.title || "Custom Chapter Test"),
      exam: String(body.exam || "all"),
      subject: String(body.subject || "All"),
      difficulty: String(body.difficulty || "Medium"),
      durationMinutes: Number(body.durationMinutes || 30),
      totalMarks: Number(body.totalMarks || 40),
      instructions: String(body.instructions || ""),
      questionCodes: Array.isArray(body.questionCodes) ? body.questionCodes : [],
    });
    return reply.send({ success: true, sharedTest: doc });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const getSharedTest = async (req, reply) => {
  try {
    const { shareCode } = req.params;
    const sharedTest = await EduSharedTest.findOne({
      shareCode: String(shareCode).toUpperCase(),
      isActive: true,
    }).lean();
    if (!sharedTest) {
      return reply.code(404).send({ success: false, message: "Shared test not found" });
    }
    const questions = await EduQuestion.find({
      practiceOnly: { $ne: true },
      questionCode: { $in: sharedTest.questionCodes || [] },
    }).lean();
    return reply.send({
      success: true,
      sharedTest,
      questions: questions.map(formatQuestionForClient),
    });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const getSharedTestResults = async (req, reply) => {
  try {
    const { shareCode } = req.params;
    const code = String(shareCode).toUpperCase();
    const sharedTest = await EduSharedTest.findOne({ shareCode: code }).lean();
    if (!sharedTest) {
      return reply.code(404).send({ success: false, message: "Shared test not found" });
    }
    const attempts = await EduTestAttempt.find({ shareCode: code })
      .sort({ score: -1, createdAt: -1 })
      .limit(100)
      .lean();
    return reply.send({ success: true, sharedTest, results: attempts });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const createParentSnapshot = async (req, reply) => {
  try {
    const body = req.body || {};
    const owner = resolveOwner(req, body);
    const shareCode = makeShortCode("PAR");
    const doc = await EduParentShare.create({
      shareCode,
      ownerKey: owner.ownerKey || `anon:${Date.now()}`,
      userId: owner.userId || undefined,
      guestId: owner.guestId,
      studentName: String(body.studentName || "Student"),
      targetExam: String(body.targetExam || "Board Classes"),
      examDate: String(body.examDate || ""),
      summary: body.summary || {},
    });
    return reply.send({ success: true, snapshot: doc });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const getParentSnapshot = async (req, reply) => {
  try {
    const { shareCode } = req.params;
    const snapshot = await EduParentShare.findOne({
      shareCode: String(shareCode).toUpperCase(),
      isActive: true,
    }).lean();
    if (!snapshot) {
      return reply.code(404).send({ success: false, message: "Snapshot not found" });
    }
    return reply.send({ success: true, snapshot });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const createEnrollment = async (req, reply) => {
  try {
    const body = req.body || {};
    const owner = resolveOwner(req, body);
    const { itemType = "course", itemId, itemTitle, studentName, phone = "", email = "" } = body;

    if (!itemId || !studentName) {
      return reply
        .code(400)
        .send({ success: false, message: "itemId and studentName are required" });
    }

    // Look up authoritative server price if available
    let amount = Number(body.amount || 0);
    let title = itemTitle || itemId;
    let isFree = false;

    if (itemType === "course") {
      if (typeof itemId !== 'string' || typeof studentName !== 'string' || !studentName.trim())
        return reply.code(400).send({ message: 'Choose a course and enter your name.' });
      const course = await EduCourse.findOne({ ...liveCourses, courseId: itemId }).lean();
      if (!course || course.enrollmentOpen === false)
        return reply.code(404).send({ message: 'This course is unavailable for enrolment.' });
      amount = course.isFree || freeTrack(course) ? 0 : course.price;
      title = course.title;
      if (amount === 0) {
        const { courseOwner, key } = courseIdentity(req, itemId, owner.userId);
        const record = await EduEnrollment.findOneAndUpdate({ courseOwner }, { $setOnInsert: {
          courseOwner, itemType, itemId, itemTitle: title, enrollmentCode: makeShortCode('ENR'),
          userId: owner.userId || undefined, studentName: studentName.trim(), phone: String(phone).trim(),
          email: String(email).trim(), amount: 0, paymentStatus: 'free',
        } }, { upsert: true, new: true, runValidators: true }).lean();
        return reply.send({ success: true, deviceKey: key,
          enrollment: { enrollmentCode: record.enrollmentCode, itemId, paymentStatus: record.paymentStatus } });
      }
    } else if (itemType === "test_series") {
      const series = await EduTestSeries.findOne({ seriesId: itemId }).lean();
      if (series) {
        amount = series.isFree ? 0 : series.price;
        isFree = Boolean(series.isFree || amount === 0);
        title = series.title;
      }
    } else if (itemType === "teacher_plan") {
      amount = 299;
      title = title || "Sabjab Teacher Pro Monthly";
    }

    const enrollmentCode = makeShortCode("ENR");
    let razorpayOrderId = "";

    if (!isFree && amount > 0 && process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
      try {
        const rzp = new Razorpay({
          key_id: process.env.RAZORPAY_KEY_ID,
          key_secret: process.env.RAZORPAY_KEY_SECRET,
        });
        const order = await rzp.orders.create({
          amount: Math.round(amount * 100),
          currency: "INR",
          receipt: enrollmentCode,
          notes: { itemType, itemId, enrollmentCode },
        });
        razorpayOrderId = order.id;
      } catch (rErr) {
        console.warn("Razorpay order creation skipped:", rErr.message);
      }
    }

    const enrollment = await EduEnrollment.create({
      enrollmentCode,
      userId: owner.userId || undefined,
      guestId: owner.guestId,
      studentName: String(studentName).trim(),
      phone: String(phone).trim(),
      email: String(email).trim(),
      itemType,
      itemId,
      itemTitle: title,
      amount: isFree ? 0 : amount,
      paymentStatus: isFree ? "free" : "pending",
      razorpayOrderId,
    });

    return reply.send({
      success: true,
      enrollment,
      razorpayKeyId: razorpayOrderId ? process.env.RAZORPAY_KEY_ID : null,
      razorpayOrderId: razorpayOrderId || null,
    });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const verifyEnrollmentPayment = async (req, reply) => {
  try {
    const {
      enrollmentCode,
      razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
    } = req.body || {};

    if (!enrollmentCode || !razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
      return reply.code(400).send({ success: false, message: "Missing payment fields" });
    }

    if (!process.env.RAZORPAY_KEY_SECRET) {
      return reply.code(503).send({ success: false, message: "Payment verification not configured" });
    }

    const expected = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpayOrderId}|${razorpayPaymentId}`)
      .digest("hex");

    if (expected !== razorpaySignature) {
      return reply.code(400).send({ success: false, message: "Invalid payment signature" });
    }

    const enrollment = await EduEnrollment.findOneAndUpdate(
      { enrollmentCode },
      { $set: { paymentStatus: "paid", razorpayPaymentId } },
      { new: true }
    );

    if (!enrollment) {
      return reply.code(404).send({ success: false, message: "Enrollment not found" });
    }

    return reply.send({ success: true, enrollment });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

/* =====================================================
   OFFLINE STUDY & TEST CENTRES (Foreground Location + City/State)
===================================================== */

const haversineKm = (lat1, lon1, lat2, lon2) => {
  const toRad = (v) => (v * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * 10) / 10;
};

export const listOfflineCenters = async (req, reply) => {
  try {
    const { state, city, pincode, q, lat, lng } = req.query || {};
    const filter = { isActive: true };
    if (state && state !== "all" && state !== "All India") {
      filter.state = new RegExp(`^${escapeRegex(String(state).trim())}$`, "i");
    }
    if (city && String(city).trim()) {
      filter.city = new RegExp(escapeRegex(String(city).trim()), "i");
    }
    if (pincode && String(pincode).trim()) {
      filter.pincode = new RegExp(`^${escapeRegex(String(pincode).trim())}`);
    }
    if (q && String(q).trim()) {
      const rx = new RegExp(escapeRegex(String(q).trim()), "i");
      filter.$or = [{ name: rx }, { city: rx }, { state: rx }, { address: rx }, { pincode: rx }];
    }

    const docs = await EduCenter.find(filter).lean();
    const userLat = lat !== undefined && lat !== "" ? Number(lat) : NaN;
    const userLng = lng !== undefined && lng !== "" ? Number(lng) : NaN;
    const hasCoords = Number.isFinite(userLat) && Number.isFinite(userLng);

    const centers = docs
      .map((c) => {
        const distanceKm = hasCoords
          ? haversineKm(userLat, userLng, c.latitude, c.longitude)
          : null;
        return { ...c, id: c.centerId, distanceKm };
      })
      .sort((a, b) => {
        if (hasCoords) return (a.distanceKm ?? 99999) - (b.distanceKm ?? 99999);
        return (a.name || "").localeCompare(b.name || "");
      });

    return reply.send({ success: true, centers });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

/* =====================================================
   NEARBY SCHOOL STORE (Books, Uniforms, Stationery & Lab Kits)
===================================================== */

export const listSchoolStoreItems = async (req, reply) => {
  try {
    const { itemType, state, city, pincode, classLabel, school, q, lat, lng } =
      req.query || {};
    const filter = { isActive: true };
    if (itemType && itemType !== "all") filter.itemType = itemType;
    if (state && state !== "all" && state !== "All India") {
      filter.$or = [
        { state: new RegExp(`^${escapeRegex(String(state).trim())}$`, "i") },
        { state: "All India" },
      ];
    }
    if (city && String(city).trim()) {
      filter.city = new RegExp(escapeRegex(String(city).trim()), "i");
    }
    if (pincode && String(pincode).trim()) {
      filter.pincode = new RegExp(`^${escapeRegex(String(pincode).trim())}`);
    }
    if (classLabel && classLabel !== "All Classes" && classLabel !== "all") {
      filter.classLabel = new RegExp(escapeRegex(String(classLabel).trim()), "i");
    }
    if (school && String(school).trim()) {
      filter.schoolName = new RegExp(escapeRegex(String(school).trim()), "i");
    }
    if (q && String(q).trim()) {
      const rx = new RegExp(escapeRegex(String(q).trim()), "i");
      filter.$and = [
        ...(filter.$and || []),
        {
          $or: [
            { name: rx },
            { schoolName: rx },
            { board: rx },
            { classLabel: rx },
            { city: rx },
            { pincode: rx },
            { description: rx },
          ],
        },
      ];
    }

    const docs = await EduSchoolItem.find(filter).sort({ createdAt: -1 }).lean();
    const userLat = lat !== undefined && lat !== "" ? Number(lat) : NaN;
    const userLng = lng !== undefined && lng !== "" ? Number(lng) : NaN;
    const hasCoords = Number.isFinite(userLat) && Number.isFinite(userLng);

    const items = docs
      .map((item) => {
        const distanceKm =
          hasCoords && Number.isFinite(item.latitude) && Number.isFinite(item.longitude)
            ? haversineKm(userLat, userLng, item.latitude, item.longitude)
            : null;
        return {
          ...item,
          id: item.productRef ? String(item.productRef) : item.itemId,
          _id: item.productRef ? String(item.productRef) : String(item._id),
          distanceKm,
        };
      })
      .sort((a, b) => {
        if (hasCoords) return (a.distanceKm ?? 99999) - (b.distanceKm ?? 99999);
        return (a.name || "").localeCompare(b.name || "");
      });

    return reply.send({ success: true, items });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

/* =====================================================
   SEO / GOOGLE LENS QUESTION PAGES & DUAL-DB SYNC
===================================================== */

const escapeXml = (str = "") =>
  String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

const wrapSvgLines = (text = "", maxChars = 48, maxLines = 7) => {
  const words = String(text || "").replace(/\s+/g, " ").trim().split(" ");
  const lines = [];
  let line = "";
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (candidate.length <= maxChars) {
      line = candidate;
    } else {
      if (line) lines.push(line);
      line = word.length > maxChars ? `${word.slice(0, maxChars - 1)}…` : word;
      if (lines.length >= maxLines - 1) break;
    }
  }
  if (line && lines.length < maxLines) lines.push(line);
  return lines;
};

export const getQuestionBySlug = async (req, reply) => {
  try {
    const raw = String(req.params?.slug || "").trim().toLowerCase();
    if (!raw) {
      return reply.code(400).send({ success: false, message: "slug is required" });
    }
    const filter = {
      status: "published",
      $or: [{ slug: raw }, { questionCode: raw }],
    };
    let doc = await EduQuestion.findOneAndUpdate(
      filter,
      { $inc: { views: 1 } },
      { new: true }
    ).lean();

    if (!doc) {
      // Fallback: match computed slug suffix (e.g. legacy seeded question without slug saved yet)
      const tail = raw.split("-").slice(-3).join("-");
      const maybe = await EduQuestion.findOne({
        status: "published",
        questionCode: new RegExp(`${escapeRegex(tail)}$`, "i"),
      }).lean();
      if (maybe && buildQuestionSlug(maybe.question, maybe.questionCode) === raw) {
        doc = maybe;
      }
    }

    if (!doc) {
      return reply.code(404).send({ success: false, message: "Question not found" });
    }

    let similarQuestions = [];
    if (Array.isArray(doc.similarCodes) && doc.similarCodes.length > 0) {
      const metaMap = new Map(
        (doc.similarMeta || []).map((m) => [m.code, m])
      );
      const simDocs = await EduQuestion.find({
        status: "published",
        questionCode: { $in: doc.similarCodes },
      }).lean();
      const byCode = new Map(simDocs.map((d) => [d.questionCode, d]));
      similarQuestions = doc.similarCodes
        .map((code) => {
          const sd = byCode.get(code);
          if (!sd) return null;
          const m = metaMap.get(code);
          return {
            ...formatQuestionForClient(sd),
            matchKind: m?.kind || "similar",
            matchScore: m?.score ?? 0,
          };
        })
        .filter(Boolean);
    }

    const relatedDocs = await EduQuestion.find({
      status: "published",
      _id: { $ne: doc._id },
      ...(doc.similarCodes?.length ? { questionCode: { $nin: doc.similarCodes } } : {}),
      $or: [
        { chapter: doc.chapter, subject: doc.subject },
        { subject: doc.subject, exam: doc.exam },
      ],
    })
      .sort({ views: -1, updatedAt: -1 })
      .limit(6)
      .lean();

    return reply.send({
      success: true,
      question: formatQuestionForClient(doc),
      similarQuestions,
      relatedQuestions: relatedDocs.map(formatQuestionForClient),
    });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const getQuestionsSeoFeed = async (req, reply) => {
  try {
    const page = Math.max(1, Number(req.query?.page) || 1);
    const limit = Math.min(200, Math.max(1, Number(req.query?.limit) || 100));
    const updatedSince = req.query?.updatedSince ? new Date(String(req.query.updatedSince)) : null;

    const filter = { status: "published" };
    if (updatedSince && !Number.isNaN(updatedSince.getTime())) {
      filter.updatedAt = { $gte: updatedSince };
    }

    const [total, docs] = await Promise.all([
      EduQuestion.countDocuments(filter),
      EduQuestion.find(filter)
        .sort({ updatedAt: 1, _id: 1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
    ]);

    return reply.send({
      success: true,
      page,
      limit,
      total,
      totalPages: Math.max(1, Math.ceil(total / limit)),
      questions: docs.map(formatQuestionForClient),
    });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const getQuestionsSitemapXml = async (req, reply) => {
  try {
    const docs = await EduQuestion.find({ status: "published" })
      .sort({ updatedAt: -1 })
      .limit(10000)
      .select("questionCode slug question exam examLabel subject imageUrl imageAlt updatedAt createdAt")
      .lean();

    const urls = docs.map((d) => {
      const slug = d.slug || buildQuestionSlug(d.question, d.questionCode || String(d._id));
      const loc = `${SITE_URL}/question/${encodeURIComponent(slug)}`;
      const lastmod = new Date(d.updatedAt || d.createdAt || Date.now()).toISOString().slice(0, 10);
      const imgLoc = d.imageUrl || `${SITE_URL}/question-image/${encodeURIComponent(slug)}.svg`;
      const imgTitle = escapeXml(buildQuestionImageAlt(d));
      return `  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.80</priority>
    <image:image>
      <image:loc>${escapeXml(imgLoc)}</image:loc>
      <image:title>${imgTitle}</image:title>
    </image:image>
  </url>`;
    });

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join("\n")}
</urlset>`;

    reply.header("Content-Type", "application/xml; charset=utf-8");
    reply.header("Cache-Control", "public, max-age=1800");
    return reply.send(xml);
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const getQuestionCardSvg = async (req, reply) => {
  try {
    const raw = String(req.params?.slug || "").replace(/\.(svg|png)$/i, "").trim().toLowerCase();
    const doc = await EduQuestion.findOne({
      status: "published",
      $or: [{ slug: raw }, { questionCode: raw }],
    }).lean();

    if (!doc) {
      return reply.code(404).send("Question not found");
    }

    const qLines = wrapSvgLines(doc.question, 50, 6);
    const badge = `${doc.examLabel || (doc.exam || "").toUpperCase()} • ${doc.subject || "Education"}`;
    const optLabels = ["A", "B", "C", "D"];
    const options = Array.isArray(doc.options) ? doc.options.slice(0, 4) : [];

    let y = 175;
    const qTextEls = qLines
      .map((ln) => {
        const el = `<text x="64" y="${y}" font-family="Arial, sans-serif" font-size="30" font-weight="700" fill="#0F172A">${escapeXml(ln)}</text>`;
        y += 42;
        return el;
      })
      .join("\n  ");

    let optY = Math.max(y + 24, 340);
    const optEls = options
      .map((opt, idx) => {
        const txt = `${optLabels[idx]}. ${String(opt).slice(0, 68)}`;
        const el = `<rect x="64" y="${optY - 30}" width="1072" height="44" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
  <text x="82" y="${optY}" font-family="Arial, sans-serif" font-size="22" font-weight="600" fill="#1E293B">${escapeXml(txt)}</text>`;
        optY += 56;
        return el;
      })
      .join("\n  ");

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#EFF6FF"/>
  <rect x="28" y="28" width="1144" height="574" rx="28" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="3"/>
  <rect x="64" y="64" width="380" height="46" rx="23" fill="#1D4ED8"/>
  <text x="88" y="95" font-family="Arial, sans-serif" font-size="20" font-weight="700" fill="#FFFFFF">${escapeXml(badge.slice(0, 32))}</text>
  <text x="1136" y="95" text-anchor="end" font-family="Arial, sans-serif" font-size="22" font-weight="800" fill="#1D4ED8">Sabjab Education</text>
  ${qTextEls}
  ${optEls}
  <line x1="64" y1="538" x2="1136" y2="538" stroke="#E2E8F0" stroke-width="2"/>
  <text x="64" y="574" font-family="Arial, sans-serif" font-size="21" font-weight="700" fill="#047857">Free 3-Step Hints &amp; Full Answer → sabjab.com</text>
</svg>`;

    reply.header("Content-Type", "image/svg+xml; charset=utf-8");
    reply.header("Cache-Control", "public, max-age=86400");
    return reply.send(svg);
  } catch (error) {
    return reply.code(500).send(error.message);
  }
};

export const syncQuestionsFromHostinger = async (req, reply) => {
  try {
    const expectedKey = process.env.EDU_SYNC_KEY;
    if (!expectedKey) {
      return reply.code(503).send({
        success: false,
        message: "EDU_SYNC_KEY is not configured on the backend server.",
      });
    }
    const provided = String(req.headers["x-sync-key"] || "");
    const a = Buffer.from(provided);
    const b = Buffer.from(expectedKey);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      return reply.code(401).send({ success: false, message: "Invalid sync key" });
    }

    const incoming = Array.isArray(req.body?.questions) ? req.body.questions.slice(0, 200) : [];
    if (incoming.length === 0) {
      return reply.code(400).send({ success: false, message: "questions array is required" });
    }

    const validExams = new Set(Object.keys(pyqExams));
    const validTypes = new Set(["MCQ", "Subjective", "Numerical"]);
    let upserted = 0;

    for (const raw of incoming) {
      if (!raw?.question || !raw?.answer) continue;
      const questionCode = String(raw.questionCode || raw.question_code || `hm-${Date.now()}-${upserted}`).trim();
      const exam = validExams.has(raw.exam) ? raw.exam : "class12";
      const slug = raw.slug || buildQuestionSlug(raw.question, questionCode);

      await EduQuestion.findOneAndUpdate(
        { questionCode },
        {
          $set: {
            questionCode,
            slug: slug.toLowerCase(),
            exam,
            examLabel: raw.examLabel || raw.exam_label || exam.toUpperCase(),
            board: raw.board || "All Boards",
            subject: String(raw.subject || "General").trim(),
            chapter: String(raw.chapter || "General").trim(),
            topic: String(raw.topic || "").trim(),
            year: String(raw.year || ""),
            marks: Number(raw.marks) || 4,
            // Keep manager edits when the incoming question has no difficulty.
            ...(["Easy", "Simple", "Medium", "Hard"].includes(raw.difficulty)
              ? { difficulty: raw.difficulty === "Simple" ? "Easy" : raw.difficulty }
              : {}),
            type: validTypes.has(raw.type) ? raw.type : "Subjective",
            question: String(raw.question).trim(),
            options: Array.isArray(raw.options) ? raw.options : [],
            correctOptionIndex: Number(raw.correctOptionIndex ?? raw.correct_option_index) || 0,
            answer: String(raw.answer).trim(),
            keywords: Array.isArray(raw.keywords) ? raw.keywords : [],
            tags: Array.isArray(raw.tags) ? raw.tags : [],
            hints: Array.isArray(raw.hints) ? raw.hints : [],
            steps: Array.isArray(raw.steps) ? raw.steps : [],
            solutions: raw.solutions && typeof raw.solutions === "object" ? raw.solutions : {},
            ncertRef: String(raw.ncertRef || raw.ncert_ref || ""),
            imageUrl: String(raw.imageUrl || raw.image_url || ""),
            imageAlt: buildQuestionImageAlt(raw),
            ocrText: String(raw.ocrText || raw.ocr_text || raw.question || ""),
            seoTitle: buildQuestionSeoTitle(raw),
            seoDescription: buildQuestionSeoDescription(raw),
            sourceDb: "hostinger_mysql",
            status: raw.status === "draft" ? "draft" : "published",
          },
        },
        { upsert: true }
      );
      upserted += 1;
    }

    return reply.send({ success: true, upserted });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

/* =====================================================
   LOCATION-BASED RANKINGS (COACHING, SCHOOLS, COLLEGES)
   & STUDENT COUNSELING LEADS
===================================================== */

const computeWeightedScore = (scores = {}) => {
  const academics = Number(scores.academics ?? 80);
  const faculty = Number(scores.faculty ?? 80);
  const results = Number(scores.results ?? 78);
  const infra = Number(scores.infrastructure ?? 75);
  const feesValue = Number(scores.feesValue ?? 80);
  return (
    Math.round((academics * 0.25 + faculty * 0.25 + results * 0.25 + infra * 0.15 + feesValue * 0.1) * 10) /
    10
  );
};

export const listInstitutes = async (req, reply) => {
  try {
    const {
      city,
      state,
      pincode,
      instituteType,
      track,
      q,
      sort = "rank",
      lat,
      lng,
    } = req.query || {};

    const filter = { isActive: true };
    if (instituteType && instituteType !== "all") filter.instituteType = instituteType;
    if (state && state !== "all" && state !== "All India") {
      filter.state = new RegExp(`^${escapeRegex(String(state).trim())}$`, "i");
    }
    if (city && city !== "all" && city !== "All Cities") {
      filter.city = new RegExp(`^${escapeRegex(String(city).trim())}$`, "i");
    }
    if (pincode && String(pincode).trim()) {
      filter.pincode = new RegExp(`^${escapeRegex(String(pincode).trim())}`);
    }
    if (track && track !== "all" && track !== "All") {
      const tRx = new RegExp(escapeRegex(String(track).trim()), "i");
      filter.$or = [{ examTracks: tRx }, { streams: tRx }, { boardOrAffiliation: tRx }];
    }
    if (q && String(q).trim()) {
      const qRx = new RegExp(escapeRegex(String(q).trim()), "i");
      filter.$and = [
        ...(filter.$and || []),
        {
          $or: [
            { name: qRx },
            { city: qRx },
            { state: qRx },
            { area: qRx },
            { pincode: qRx },
            { boardOrAffiliation: qRx },
            { examTracks: qRx },
            { streams: qRx },
          ],
        },
      ];
    }

    const [docs, cityList] = await Promise.all([
      EduInstitute.find(filter).limit(200).lean(),
      EduInstitute.distinct("city", { isActive: true }),
    ]);

    const userLat = lat !== undefined && lat !== "" ? Number(lat) : NaN;
    const userLng = lng !== undefined && lng !== "" ? Number(lng) : NaN;
    const hasCoords = Number.isFinite(userLat) && Number.isFinite(userLng);

    const enriched = docs.map((inst) => {
      const overallScore = inst.overallScore || computeWeightedScore(inst.scores);
      const distanceKm =
        hasCoords && Number.isFinite(inst.latitude) && Number.isFinite(inst.longitude)
          ? haversineKm(userLat, userLng, inst.latitude, inst.longitude)
          : null;
      return {
        ...inst,
        id: inst.instituteId,
        overallScore,
        distanceKm,
      };
    });

    enriched.sort((a, b) => {
      if (sort === "nearest" && hasCoords) {
        return (a.distanceKm ?? 99999) - (b.distanceKm ?? 99999);
      }
      if (sort === "rating") return (b.rating || 0) - (a.rating || 0);
      if (sort === "fees_low") return (a.feesMin || 9999999) - (b.feesMin || 9999999);
      if (a.rankOverride && b.rankOverride) return a.rankOverride - b.rankOverride;
      if (a.rankOverride && !b.rankOverride) return -1;
      if (!a.rankOverride && b.rankOverride) return 1;
      if (b.overallScore !== a.overallScore) return b.overallScore - a.overallScore;
      return (b.verified ? 1 : 0) - (a.verified ? 1 : 0);
    });

    const ranked = enriched.map((inst, idx) => ({ ...inst, rank: idx + 1 }));

    return reply.send({
      success: true,
      total: ranked.length,
      cities: cityList.filter(Boolean).sort(),
      institutes: ranked,
    });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const getInstituteBySlug = async (req, reply) => {
  try {
    const raw = String(req.params?.slug || "").trim().toLowerCase();
    const doc = await EduInstitute.findOne({
      isActive: true,
      $or: [{ slug: raw }, { instituteId: raw }],
    }).lean();
    if (!doc) {
      return reply.code(404).send({ success: false, message: "Institute not found" });
    }
    const [reviews, peers] = await Promise.all([
      EduInstituteReview.find({ instituteId: doc.instituteId, status: "approved" })
        .sort({ createdAt: -1 })
        .limit(20)
        .lean(),
      EduInstitute.find({
        isActive: true,
        _id: { $ne: doc._id },
        city: doc.city,
        instituteType: doc.instituteType,
      })
        .sort({ overallScore: -1 })
        .limit(4)
        .lean(),
    ]);

    return reply.send({
      success: true,
      institute: {
        ...doc,
        id: doc.instituteId,
        overallScore: doc.overallScore || computeWeightedScore(doc.scores),
      },
      reviews,
      alternatives: peers.map((p) => ({ ...p, id: p.instituteId })),
    });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const submitInstituteReview = async (req, reply) => {
  try {
    const raw = String(req.params?.slug || "").trim().toLowerCase();
    const doc = await EduInstitute.findOne({
      isActive: true,
      $or: [{ slug: raw }, { instituteId: raw }],
    }).lean();
    if (!doc) {
      return reply.code(404).send({ success: false, message: "Institute not found" });
    }
    const { studentName, role = "Student", rating, examOrClass = "", comment } = req.body || {};
    if (!studentName || !comment || !Number(rating)) {
      return reply.code(400).send({
        success: false,
        message: "studentName, rating (1-5), and comment are required",
      });
    }
    const review = await EduInstituteReview.create({
      instituteId: doc.instituteId,
      instituteSlug: doc.slug,
      studentName: String(studentName).trim(),
      role: ["Student", "Parent", "Alumni"].includes(role) ? role : "Student",
      rating: Math.min(5, Math.max(1, Math.round(Number(rating)))),
      examOrClass: String(examOrClass).trim(),
      comment: String(comment).trim(),
      status: "pending",
    });
    return reply.send({
      success: true,
      message: "Thank you! Your review has been submitted for verification before publishing.",
      reviewId: review._id,
    });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const createCounselingLead = async (req, reply) => {
  try {
    const b = req.body || {};
    if (!b.studentName || !b.phone) {
      return reply.code(400).send({
        success: false,
        message: "Student name and phone number are required",
      });
    }
    const lead = await EduCounselingLead.create({
      studentName: String(b.studentName).trim(),
      phone: String(b.phone).trim(),
      email: String(b.email || "").trim(),
      city: String(b.city || "").trim(),
      state: String(b.state || "").trim(),
      currentClass: String(b.currentClass || "").trim(),
      targetExamOrStream: String(b.targetExamOrStream || "").trim(),
      instituteId: String(b.instituteId || "").trim(),
      instituteName: String(b.instituteName || "").trim(),
      preferredMode: ["Call", "WhatsApp", "Visit Centre"].includes(b.preferredMode)
        ? b.preferredMode
        : "Call",
      notes: String(b.notes || "").trim(),
    });
    return reply.send({
      success: true,
      message: "Counseling request received! Our academic counselor will reach out shortly.",
      leadId: lead._id,
    });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const getRankingsSitemapXml = async (req, reply) => {
  try {
    const docs = await EduInstitute.find({ isActive: true })
      .select("slug city instituteType updatedAt")
      .lean();
    const cityTypes = new Set();
    const urls = [
      `  <url><loc>${SITE_URL}/rankings</loc><changefreq>weekly</changefreq><priority>0.90</priority></url>`,
    ];
    for (const d of docs) {
      const citySlug = String(d.city || "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      if (citySlug && d.instituteType) {
        cityTypes.add(`${citySlug}/${d.instituteType}`);
      }
      const lm = new Date(d.updatedAt || Date.now()).toISOString().slice(0, 10);
      urls.push(
        `  <url><loc>${SITE_URL}/institute/${encodeURIComponent(d.slug)}</loc><lastmod>${lm}</lastmod><changefreq>weekly</changefreq><priority>0.80</priority></url>`
      );
    }
    for (const ct of cityTypes) {
      urls.push(
        `  <url><loc>${SITE_URL}/rankings/${ct}</loc><changefreq>weekly</changefreq><priority>0.85</priority></url>`
      );
    }
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>`;
    reply.header("Content-Type", "application/xml; charset=utf-8");
    reply.header("Cache-Control", "public, max-age=1800");
    return reply.send(xml);
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

/* =====================================================
   DYNAMIC EDUCATION HOME COMPONENTS & NEWS/RESULTS BULLETINS
   (Controlled from Sabjab Manager & Manager Website)
===================================================== */

export const listEduBulletins = async (req, reply) => {
  try {
    const { category, exam, breaking, platform, limit = 20 } = req.query || {};
    const filter = liveNews();
    if (category && category !== "all") filter.category = category;
    if (exam && exam !== "all") filter.examTag = { $in: [exam, "all"] };
    if (breaking === "true" || breaking === "1") filter.isBreaking = true;
    if (platform === "app" || platform === "web") {
      filter.targetPlatform = { $in: [platform, "all"] };
    }
    const cap = Math.min(Math.max(Number(limit) || 20, 1), 100);
    const bulletins = await EduBulletin.find(filter)
      .sort({ isPinned: -1, priority: 1, createdAt: -1 })
      .limit(cap)
      .lean();
    return reply.send({
      success: true,
      bulletins: bulletins.map((b) => ({ ...b, id: b.bulletinId || String(b._id) })),
    });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const getEduHomeLayout = async (req, reply) => {
  try {
    const platform = req.query?.platform === "web" ? "web" : req.query?.platform === "app" ? "app" : "all";
    const platformFilter = platform === "all" ? {} : { targetPlatform: { $in: [platform, "all"] } };

    const [components, bulletins, courses] = await Promise.all([
      EduHomeComponent.find({ isActive: true, ...platformFilter })
        .sort({ order: 1, createdAt: 1 })
        .lean(),
      EduBulletin.find({ ...liveNews(), ...platformFilter })
        .sort({ isPinned: -1, priority: 1, createdAt: -1 })
        .limit(40)
        .lean(),
      EduCourse.find({ isActive: true, $or: [{ status: "published" }, { status: { $exists: false } }] })
        .sort({ createdAt: -1 })
        .limit(8)
        .lean(),
    ]);

    const normBulletins = bulletins.map((b) => ({ ...b, id: b.bulletinId || String(b._id) }));
    const breakingBulletins = normBulletins.filter((b) => b.isBreaking);
    const storeItems = components.some(comp => comp.type === 'SCHOOL_STORE_SCROLLER')
      ? await EduSchoolItem.find({ isActive: true }).sort({ createdAt: -1 }).limit(12).lean() : [];
    const normStore = storeItems.map((i) => ({
      ...i,
      id: i.productRef ? String(i.productRef) : i.itemId,
      _id: i.productRef ? String(i.productRef) : String(i._id),
    }));
    const normCourses = await courseViews(courses);

    const hydrated = components.map((comp) => {
      const lim = Math.min(Math.max(Number(comp.limit) || 6, 1), 20);
      const out = { ...comp, id: comp.componentKey || String(comp._id) };
      if (comp.type === 'QUICK_ACTION_GRID') {
        out.items = (comp.items || []).filter(tile => !['SchoolStore', 'Orders', 'Cart', 'Checkout'].includes(tile.screen));
      }
      if (comp.type === "BREAKING_TICKER") {
        out.resolvedBulletins = (breakingBulletins.length ? breakingBulletins : normBulletins).slice(0, lim);
      } else if (comp.type === "RESULTS_BULLETIN_BOARD" || comp.type === "NEWS_CAROUSEL") {
        const filtered = normBulletins.filter(
          (b) =>
            (!comp.categoryFilter || comp.categoryFilter === "all" || b.category === comp.categoryFilter) &&
            (!comp.examFilter || comp.examFilter === "all" || b.examTag === comp.examFilter || b.examTag === "all")
        );
        out.resolvedBulletins = filtered.slice(0, lim);
      } else if (comp.type === "IMPORTANT_DATES_BOARD") {
        out.resolvedBulletins = normBulletins
          .filter((b) => b.category === "exam_date" || b.category === "admit_card" || (b.importantDates || []).length > 0)
          .slice(0, lim);
      } else if (comp.type === "SCHOOL_STORE_SCROLLER") {
        out.resolvedStoreItems = normStore.slice(0, lim);
      } else if (comp.type === "COURSES_SCROLLER") {
        out.resolvedCourses = normCourses.slice(0, lim);
      }
      return out;
    });

    return reply.send({
      success: true,
      componentTypes: EDU_COMPONENT_TYPES,
      breakingBulletins: breakingBulletins.slice(0, 10),
      components: hydrated,
      bulletins: normBulletins,
    });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

/* ---------- Manager CRUD for Education Control Center ---------- */
export const getManagerEduOverview = async (req, reply) => {
  try {
    const [
      bulletinsCount,
      breakingCount,
      componentsCount,
      activeComponentsCount,
      questionsCount,
      papersCount,
      coursesCount,
      storeCount,
      institutesCount,
      openDoubtsCount,
      newLeadsCount,
      pendingCoursesCount,
    ] = await Promise.all([
      EduBulletin.countDocuments(liveNews()),
      EduBulletin.countDocuments({ ...liveNews(), isBreaking: true }),
      EduHomeComponent.countDocuments({}),
      EduHomeComponent.countDocuments({ isActive: true }),
      EduQuestion.countDocuments({ status: "published" }),
      EduPaper.countDocuments({ isActive: true }),
      EduCourse.countDocuments({ isActive: true, $or: [{ status: "published" }, { status: { $exists: false } }] }),
      EduSchoolItem.countDocuments({ isActive: true }),
      EduInstitute.countDocuments({ isActive: true }),
      EduDoubtRequest.countDocuments({ status: "open" }),
      EduCounselingLead.countDocuments({ status: "new" }),
      EduCourse.countDocuments({ status: "pending" }),
    ]);
    return reply.send({
      success: true,
      overview: {
        bulletinsCount,
        breakingCount,
        componentsCount,
        activeComponentsCount,
        questionsCount,
        papersCount,
        coursesCount,
        pendingCoursesCount,
        storeCount,
        institutesCount,
        openDoubtsCount,
        newLeadsCount,
      },
      componentTypes: EDU_COMPONENT_TYPES,
    });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const listManagerEduHomeComponents = async (req, reply) => {
  try {
    const components = await EduHomeComponent.find({}).sort({ order: 1, createdAt: 1 }).lean();
    return reply.send({ success: true, componentTypes: EDU_COMPONENT_TYPES, components });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const createManagerEduHomeComponent = async (req, reply) => {
  try {
    const b = req.body || {};
    if (!b.title || !b.type || !EDU_COMPONENT_TYPES.includes(b.type)) {
      return reply.code(400).send({ success: false, message: "Valid title and Education component type are required" });
    }
    const componentKey =
      String(b.componentKey || "").trim() ||
      `${b.type.toLowerCase()}-${Date.now()}`;
    const doc = await EduHomeComponent.create({
      ...b,
      componentKey,
      order: Number.isFinite(Number(b.order)) ? Number(b.order) : 50,
    });
    return reply.send({ success: true, component: doc });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const updateManagerEduHomeComponent = async (req, reply) => {
  try {
    const { id } = req.params;
    const b = req.body || {};
    if (b.type && !EDU_COMPONENT_TYPES.includes(b.type)) {
      return reply.code(400).send({ success: false, message: "Invalid Education component type" });
    }
    const doc = await EduHomeComponent.findByIdAndUpdate(id, { $set: b }, { new: true }).lean();
    if (!doc) return reply.code(404).send({ success: false, message: "Component not found" });
    return reply.send({ success: true, component: doc });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const reorderManagerEduHomeComponent = async (req, reply) => {
  try {
    const { id } = req.params;
    const { direction } = req.body || {};
    const list = await EduHomeComponent.find({}).sort({ order: 1, createdAt: 1 });
    const idx = list.findIndex((c) => String(c._id) === String(id));
    if (idx === -1) return reply.code(404).send({ success: false, message: "Component not found" });
    const swapIdx = direction === "up" ? idx - 1 : idx + 1;
    if (swapIdx >= 0 && swapIdx < list.length) {
      const tmp = list[idx];
      list[idx] = list[swapIdx];
      list[swapIdx] = tmp;
    }
    for (let i = 0; i < list.length; i += 1) {
      list[i].order = (i + 1) * 10;
      await list[i].save();
    }
    return reply.send({ success: true, components: list });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const deleteManagerEduHomeComponent = async (req, reply) => {
  try {
    const { id } = req.params;
    await EduHomeComponent.findByIdAndDelete(id);
    return reply.send({ success: true });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const listManagerEduBulletins = async (req, reply) => {
  try {
    const bulletins = await EduBulletin.find({ archived: { $ne: true } }).sort({ isPinned: -1, priority: 1, createdAt: -1 }).lean();
    return reply.send({ success: true, bulletins });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

function validNotice(body) {
  if (body.expiresAt && !Number.isFinite(Date.parse(body.expiresAt))) return false;
  if (!body.officialUrl) return true;
  try {
    const link = new URL(body.officialUrl);
    return link.protocol === 'https:' && !link.username && !link.password;
  } catch { return false; }
}

export const createManagerEduBulletin = async (req, reply) => {
  try {
    const b = req.body || {};
    if (!b.title?.trim()) return reply.code(400).send({ success: false, message: "Bulletin title is required" });
    if (!validNotice(b)) return reply.code(400).send({ message: 'Check the expiry date and HTTPS link.' });
    const bulletinId = String(b.bulletinId || "").trim() || `bul-${Date.now()}`;
    const doc = await EduBulletin.create({
      ...b,
      bulletinId,
      dateLabel: b.dateLabel || new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
    });
    return reply.send({ success: true, bulletin: doc });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const updateManagerEduBulletin = async (req, reply) => {
  try {
    const { id } = req.params;
    if (!validNotice(req.body || {})) return reply.code(400).send({ message: 'Check the expiry date and HTTPS link.' });
    const doc = await EduBulletin.findByIdAndUpdate(id, { $set: req.body || {} }, { new: true, runValidators: true }).lean();
    if (!doc) return reply.code(404).send({ success: false, message: "Bulletin not found" });
    return reply.send({ success: true, bulletin: doc });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const deleteManagerEduBulletin = async (req, reply) => {
  try {
    // Retain a tombstone for imported URLs so the next refresh respects deletion.
    await EduBulletin.findByIdAndUpdate(req.params.id, { $set: { archived: true, status: 'draft' } });
    return reply.send({ success: true });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const listManagerEduLeads = async (req, reply) => {
  try {
    const [leads, doubts] = await Promise.all([
      EduCounselingLead.find({}).sort({ createdAt: -1 }).limit(50).lean(),
      EduDoubtRequest.find({}).sort({ createdAt: -1 }).limit(50).lean(),
    ]);
    return reply.send({ success: true, leads, doubts });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const listManagerEduCourses = async (req, reply) => {
  try {
    const { status } = req.query || {};
    const filter = { retiredSeed: { $ne: true } };
    if (status && status !== "all") filter.status = status;
    const courses = await EduCourse.find(filter).sort({ createdAt: -1 }).lean();
    return reply.send({
      success: true,
      courses: await courseViews(courses, { manager: true }),
    });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const updateManagerEduCourseStatus = async (req, reply) => {
  try {
    const { id } = req.params;
    const { status, isActive } = req.body || {};
    const allowed = ["published", "pending", "draft", "rejected"];
    const patch = {};
    if (status && allowed.includes(status)) patch.status = status;
    if (typeof isActive === "boolean") patch.isActive = isActive;
    if (typeof req.body?.showEnrollmentCount === 'boolean') patch.showEnrollmentCount = req.body.showEnrollmentCount;
    if (typeof req.body?.lessonText === 'string') {
      if (req.body.lessonText.length > 100000) return reply.code(400).send({ message: 'Course text is too long.' });
      patch.lessonText = req.body.lessonText.trim();
    }
    if (!Object.keys(patch).length) return reply.code(400).send({ message: 'No valid course changes.' });
    const doc = await EduCourse.findOneAndUpdate({ _id: id, retiredSeed: { $ne: true } }, { $set: patch }, { new: true, runValidators: true }).lean();
    if (!doc) return reply.code(404).send({ success: false, message: "Course not found" });
    return reply.send({ success: true, course: (await courseViews([doc], { manager: true }))[0] });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const deleteManagerEduCourse = async (req, reply) => {
  try {
    await EduCourse.findByIdAndDelete(req.params.id);
    return reply.send({ success: true });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const getPublicEduBranding = async (req, reply) => {
  try {
    const branding = await getEduBranding();
    return reply.send({ success: true, branding });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const getPublicEduLogoSvg = async (req, reply) => {
  reply.header("Content-Type", "image/svg+xml; charset=utf-8");
  reply.header("Cache-Control", "public, max-age=86400");
  return reply.send(DEFAULT_SABJAB_LOGO_SVG);
};

export const getManagerEduBranding = async (req, reply) => {
  try {
    const branding = await getEduBranding();
    return reply.send({ success: true, branding });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const updateManagerEduBranding = async (req, reply) => {
  try {
    const b = req.body || {};
    const branding = await saveEduBranding({
      brandName: b.brandName,
      tagline: b.tagline,
      logoUrl: b.logoUrl,
      website: b.website,
      footerNote: b.footerNote,
      watermarkText: b.watermarkText,
      showWatermark: b.showWatermark,
      primaryColor: b.primaryColor,
      accentColor: b.accentColor,
    });
    return reply.send({
      success: true,
      message: "PDF logo & branding updated. All exported PDFs now use this brand identity!",
      branding,
    });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

/* =====================================================
   OFFICIAL NCERT TOPICS & MANAGER-CURATED SUBTOPICS
===================================================== */

const buildTopicFilter = (q = {}) => {
  const filter = {};
  if (q.exam && q.exam !== "all") filter.exam = String(q.exam).trim().toLowerCase();
  if (q.subject && q.subject !== "all" && q.subject !== "All") {
    filter.subject = new RegExp(`^${escapeRegex(String(q.subject).trim())}$`, "i");
  }
  if (q.chapter && q.chapter !== "all") {
    filter.chapter = new RegExp(`^${escapeRegex(String(q.chapter).trim())}$`, "i");
  }
  return filter;
};

export const listPublicEduTopics = async (req, reply) => {
  try {
    const filter = { ...buildTopicFilter(req.query || {}), isActive: true };
    const topics = await EduTopic.find(filter).sort({ order: 1, code: 1, title: 1 }).lean();
    return reply.send({ success: true, topics });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

const enrichTopicsWithCounts = async (topics = []) => {
  const qDocs = await EduQuestion.find({ status: "published" })
    .select("exam subject chapter topic subtopic topicParts")
    .lean();

  const topicTotalMap = {};
  const subCountsByTopic = {};
  const bump = (exam, subject, chapter, topic, subtopic) => {
    const tk = `${String(exam || "").toLowerCase()}::${String(subject || "").toLowerCase()}::${String(chapter || "").toLowerCase()}::${String(topic || "").toLowerCase()}`;
    topicTotalMap[tk] = (topicTotalMap[tk] || 0) + 1;
    const subName = String(subtopic || "").trim();
    if (!subName) return;
    if (!subCountsByTopic[tk]) subCountsByTopic[tk] = {};
    subCountsByTopic[tk][subName] = (subCountsByTopic[tk][subName] || 0) + 1;
  };

  for (const d of qDocs) {
    if (Array.isArray(d.topicParts) && d.topicParts.length > 0) {
      for (const pt of d.topicParts) {
        bump(d.exam, d.subject, d.chapter, pt.topic || d.topic, pt.subtopic || pt.topic || d.subtopic);
      }
    } else {
      bump(d.exam, d.subject, d.chapter, d.topic, d.subtopic);
    }
  }

  return topics.map((t) => {
    const tk = `${String(t.exam).toLowerCase()}::${String(t.subject).toLowerCase()}::${String(t.chapter).toLowerCase()}::${String(t.title).toLowerCase()}`;
    const rawSubCounts = subCountsByTopic[tk] || {};
    const trackedLower = new Set((t.subtopics || []).map((s) => String(s || "").trim().toLowerCase()));
    const subtopicCounts = {};
    const unlistedSubtopics = [];
    for (const st of t.subtopics || []) {
      const exactKey = Object.keys(rawSubCounts).find((k) => k.toLowerCase() === String(st).toLowerCase());
      subtopicCounts[st] = exactKey ? rawSubCounts[exactKey] : 0;
    }
    for (const [k, cnt] of Object.entries(rawSubCounts)) {
      if (!trackedLower.has(k.toLowerCase()) && k.toLowerCase() !== String(t.title || "").toLowerCase()) {
        unlistedSubtopics.push({ name: k, count: cnt });
      }
    }
    unlistedSubtopics.sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
    return {
      ...t,
      questionsCount: topicTotalMap[tk] || 0,
      subtopicCounts,
      unlistedSubtopics,
    };
  });
};

export const listManagerEduTopics = async (req, reply) => {
  try {
    const filter = buildTopicFilter(req.query || {});
    const topics = await EduTopic.find(filter)
      .sort({ exam: 1, subject: 1, chapter: 1, order: 1, code: 1, title: 1 })
      .lean();
    const enriched = await enrichTopicsWithCounts(topics);
    return reply.send({ success: true, topics: enriched });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const createManagerEduTopic = async (req, reply) => {
  try {
    const b = req.body || {};
    const exam = String(b.exam || "").trim().toLowerCase();
    const subject = String(b.subject || "").trim();
    const chapter = String(b.chapter || "").trim();
    const title = String(b.title || "").trim();
    if (!exam || !subject || !chapter || !title) {
      return reply.code(400).send({
        success: false,
        message: "exam, subject, chapter and topic headline are required.",
      });
    }
    const subtopics = Array.isArray(b.subtopics)
      ? Array.from(new Set(b.subtopics.map((s) => String(s || "").trim()).filter(Boolean)))
      : String(b.subtopics || "")
          .split(/[,\n]/)
          .map((s) => s.trim())
          .filter(Boolean);
    const doc = await EduTopic.create({
      exam,
      subject,
      chapter,
      code: String(b.code || "").trim(),
      title,
      order: Number.isFinite(Number(b.order)) ? Number(b.order) : 100,
      subtopics: Array.from(new Set(subtopics)),
      source: b.source === "ncert" ? "ncert" : "manager",
      isActive: b.isActive !== false,
    });
    return reply.send({ success: true, topic: doc });
  } catch (error) {
    if (error?.code === 11000) {
      return reply.code(409).send({
        success: false,
        message: "A topic with this headline already exists in this chapter.",
      });
    }
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const updateManagerEduTopic = async (req, reply) => {
  try {
    const { id } = req.params;
    const b = req.body || {};
    const existing = await EduTopic.findById(id);
    if (!existing) return reply.code(404).send({ success: false, message: "Topic not found." });

    const oldTitle = existing.title;
    const oldChapter = existing.chapter;
    if (b.chapter !== undefined && String(b.chapter).trim()) existing.chapter = String(b.chapter).trim();
    if (b.title !== undefined) existing.title = String(b.title).trim() || existing.title;
    if (b.code !== undefined) existing.code = String(b.code).trim();
    if (b.order !== undefined && Number.isFinite(Number(b.order))) existing.order = Number(b.order);
    if (b.source === "ncert" || b.source === "manager") existing.source = b.source;
    if (typeof b.isActive === "boolean") existing.isActive = b.isActive;
    if (Array.isArray(b.subtopics)) {
      const seen = new Set();
      existing.subtopics = b.subtopics
        .map((s) => String(s || "").trim())
        .filter((s) => {
          if (!s) return false;
          const k = s.toLowerCase();
          if (seen.has(k)) return false;
          seen.add(k);
          return true;
        });
    }
    await existing.save();

    if (b.renameInQuestions && (oldTitle !== existing.title || oldChapter !== existing.chapter)) {
      await EduQuestion.updateMany(
        {
          exam: existing.exam,
          subject: new RegExp(`^${escapeRegex(existing.subject)}$`, "i"),
          chapter: new RegExp(`^${escapeRegex(oldChapter)}$`, "i"),
          topic: oldTitle,
        },
        { $set: { topic: existing.title, chapter: existing.chapter } }
      );
    }

    const [enriched] = await enrichTopicsWithCounts([existing.toObject()]);
    return reply.send({ success: true, topic: enriched });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const reorderManagerEduTopics = async (req, reply) => {
  try {
    const orderedIds = Array.isArray(req.body?.orderedIds)
      ? req.body.orderedIds.map((id) => String(id || "").trim()).filter((id) => /^[0-9a-fA-F]{24}$/.test(id))
      : [];
    if (!orderedIds.length) {
      return reply.code(400).send({ success: false, message: "orderedIds array is required." });
    }
    const ops = orderedIds.map((id, idx) => ({
      updateOne: {
        filter: { _id: id },
        update: { $set: { order: idx + 1 } },
      },
    }));
    await EduTopic.bulkWrite(ops);
    return reply.send({ success: true, count: ops.length });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const addManagerEduSubtopic = async (req, reply) => {
  try {
    const { id } = req.params;
    const name = String(req.body?.name || req.body?.subtopic || "").trim();
    const beforeSubtopic = String(req.body?.beforeSubtopic || "").trim();
    if (!name) return reply.code(400).send({ success: false, message: "Subtopic name is required." });

    const doc = await EduTopic.findById(id);
    if (!doc) return reply.code(404).send({ success: false, message: "Topic not found." });

    const list = (doc.subtopics || []).map((s) => String(s || "").trim()).filter(Boolean);
    const existingIdx = list.findIndex((s) => s.toLowerCase() === name.toLowerCase());
    if (existingIdx > -1) {
      if (beforeSubtopic && beforeSubtopic.toLowerCase() !== name.toLowerCase()) {
        const [item] = list.splice(existingIdx, 1);
        const targetIdx = list.findIndex((s) => s.toLowerCase() === beforeSubtopic.toLowerCase());
        if (targetIdx > -1) list.splice(targetIdx, 0, item);
        else list.push(item);
      }
    } else if (beforeSubtopic) {
      const targetIdx = list.findIndex((s) => s.toLowerCase() === beforeSubtopic.toLowerCase());
      if (targetIdx > -1) list.splice(targetIdx, 0, name);
      else list.push(name);
    } else {
      list.push(name);
    }

    doc.subtopics = list;
    await doc.save();
    const [enriched] = await enrichTopicsWithCounts([doc.toObject()]);
    return reply.send({ success: true, topic: enriched });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const renameManagerEduSubtopic = async (req, reply) => {
  try {
    const { id } = req.params;
    const oldName = String(req.body?.oldName || "").trim();
    const newName = String(req.body?.newName || "").trim();
    const renameInQuestions = req.body?.renameInQuestions !== false;
    if (!oldName || !newName) {
      return reply.code(400).send({ success: false, message: "oldName and newName are required." });
    }
    const doc = await EduTopic.findById(id);
    if (!doc) return reply.code(404).send({ success: false, message: "Topic not found." });

    const seen = new Set();
    const updatedList = [];
    let replaced = false;
    for (const raw of doc.subtopics || []) {
      const s = String(raw || "").trim();
      if (!s) continue;
      const mapped = s.toLowerCase() === oldName.toLowerCase() ? ((replaced = true), newName) : s;
      const k = mapped.toLowerCase();
      if (!seen.has(k)) {
        seen.add(k);
        updatedList.push(mapped);
      }
    }
    if (!replaced && !seen.has(newName.toLowerCase())) updatedList.push(newName);
    doc.subtopics = updatedList;
    await doc.save();

    let updatedQuestions = 0;
    if (renameInQuestions && oldName !== newName) {
      const res = await EduQuestion.updateMany(
        {
          exam: doc.exam,
          subject: new RegExp(`^${escapeRegex(doc.subject)}$`, "i"),
          chapter: new RegExp(`^${escapeRegex(doc.chapter)}$`, "i"),
          topic: doc.title,
          subtopic: new RegExp(`^${escapeRegex(oldName)}$`, "i"),
        },
        { $set: { subtopic: newName } }
      );
      updatedQuestions = res.modifiedCount || 0;
    }

    const [enriched] = await enrichTopicsWithCounts([doc.toObject()]);
    return reply.send({ success: true, topic: enriched, updatedQuestions });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const reorderManagerEduSubtopics = async (req, reply) => {
  try {
    const { id } = req.params;
    const rawList = Array.isArray(req.body?.subtopics) ? req.body.subtopics : null;
    if (!rawList) {
      return reply.code(400).send({ success: false, message: "subtopics array is required." });
    }
    const seen = new Set();
    const cleaned = rawList
      .map((s) => String(s || "").trim())
      .filter((s) => {
        if (!s) return false;
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      });
    const doc = await EduTopic.findByIdAndUpdate(
      id,
      { $set: { subtopics: cleaned } },
      { new: true }
    ).lean();
    if (!doc) return reply.code(404).send({ success: false, message: "Topic not found." });
    const [enriched] = await enrichTopicsWithCounts([doc]);
    return reply.send({ success: true, topic: enriched });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const removeManagerEduSubtopic = async (req, reply) => {
  try {
    const { id } = req.params;
    const name = String(req.query?.name || req.body?.name || "").trim();
    if (!name) return reply.code(400).send({ success: false, message: "Subtopic name is required." });
    const doc = await EduTopic.findByIdAndUpdate(
      id,
      { $pull: { subtopics: name } },
      { new: true }
    ).lean();
    if (!doc) return reply.code(404).send({ success: false, message: "Topic not found." });
    const [enriched] = await enrichTopicsWithCounts([doc]);
    return reply.send({ success: true, topic: enriched });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const deleteManagerEduTopic = async (req, reply) => {
  try {
    await EduTopic.findByIdAndDelete(req.params.id);
    return reply.send({ success: true });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

/* =====================================================
   MANAGER — QUESTION DIAGRAMS & MEDIA
===================================================== */

const sanitizeDiagramUrl = (raw) => {
  const s = String(raw || "").trim();
  if (!s) return "";
  if (/^https?:\/\//i.test(s)) return s.slice(0, 1200);
  return "";
};

export const listManagerEduQuestions = async (req, reply) => {
  try {
    const q = req.query || {};
    const filter = {};
    if (q.exam && q.exam !== "all") filter.exam = String(q.exam).trim().toLowerCase();
    if (q.subject && q.subject !== "all" && q.subject !== "All") {
      filter.subject = new RegExp(`^${escapeRegex(String(q.subject).trim())}$`, "i");
    }
    if (q.chapter && q.chapter !== "all") {
      filter.chapter = new RegExp(`^${escapeRegex(String(q.chapter).trim())}$`, "i");
    }
    if (q.topic && q.topic !== "all") {
      filter.topic = new RegExp(`^${escapeRegex(String(q.topic).trim())}$`, "i");
    }
    if (q.subtopic && q.subtopic !== "all") {
      filter.subtopic = new RegExp(`^${escapeRegex(String(q.subtopic).trim())}$`, "i");
    }
    if (q.status && q.status !== "all") {
      filter.status = String(q.status).trim();
    } else {
      filter.status = "published";
    }
    if (q.hasDiagram === "1" || q.hasDiagram === "true") {
      filter.imageUrl = { $ne: "" };
    } else if (q.hasDiagram === "needs") {
      filter.$or = [
        { imageUrl: { $in: ["", null] } },
        { imageUrl: { $exists: false } },
      ];
      filter.$and = [
        {
          $or: [
            { question: /diagram|schematic|figure|labelled|shown below/i },
            { keywords: { $in: ["diagram", "figure"] } },
          ],
        },
      ];
    }
    const search = String(q.q || "").trim();
    if (search) {
      const rx = new RegExp(escapeRegex(search), "i");
      const searchOr = [
        { questionCode: rx },
        { question: rx },
        { topic: rx },
        { subtopic: rx },
        { chapter: rx },
      ];
      if (filter.$and) filter.$and.push({ $or: searchOr });
      else filter.$and = [{ $or: searchOr }];
    }
    const limit = Math.min(300, Math.max(1, Number(q.limit) || 120));
    const questions = await EduQuestion.find(filter)
      .sort({ imageUrl: -1, updatedAt: -1, questionCode: 1 })
      .limit(limit)
      .select(
        "questionCode exam examLabel board subject chapter topic subtopic year marks type difficulty practiceOnly question videoExplanationUrl liveTeacherUrl imageUrl imageAlt ncertFig status"
      )
      .lean();
    return reply.send({ success: true, questions });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

const ensureTaxonomyEntry = async ({ exam, subject, chapter, topic, subtopic, beforeSubtopic }) => {
  if (!exam || !subject || !chapter || !topic) return;
  let tpDoc = await EduTopic.findOne({
    exam: String(exam).trim().toLowerCase(),
    subject: new RegExp(`^${escapeRegex(String(subject).trim())}$`, "i"),
    chapter: new RegExp(`^${escapeRegex(String(chapter).trim())}$`, "i"),
    title: new RegExp(`^${escapeRegex(String(topic).trim())}$`, "i"),
  });
  if (!tpDoc) {
    const count = await EduTopic.countDocuments({
      exam: String(exam).trim().toLowerCase(),
      subject: new RegExp(`^${escapeRegex(String(subject).trim())}$`, "i"),
      chapter: new RegExp(`^${escapeRegex(String(chapter).trim())}$`, "i"),
    });
    tpDoc = await EduTopic.create({
      exam: String(exam).trim().toLowerCase(),
      subject: String(subject).trim(),
      chapter: String(chapter).trim(),
      title: String(topic).trim(),
      order: count + 1,
      subtopics: subtopic ? [String(subtopic).trim()] : [],
      source: "manager",
      isActive: true,
    });
    return;
  }
  const cleanSub = String(subtopic || "").trim();
  if (!cleanSub) return;
  const list = (tpDoc.subtopics || []).map((s) => String(s || "").trim()).filter(Boolean);
  if (list.some((s) => s.toLowerCase() === cleanSub.toLowerCase())) return;
  if (beforeSubtopic) {
    const idx = list.findIndex((s) => s.toLowerCase() === String(beforeSubtopic).trim().toLowerCase());
    if (idx > -1) list.splice(idx, 0, cleanSub);
    else list.push(cleanSub);
  } else {
    list.push(cleanSub);
  }
  tpDoc.subtopics = list;
  await tpDoc.save();
};

export const updateManagerEduQuestionDiagram = async (req, reply) => {
  try {
    const { id } = req.params;
    const b = req.body || {};
    const patch = {};
    if (b.chapter !== undefined) {
      const val = String(b.chapter || "").trim().slice(0, 200);
      if (!val) return reply.code(400).send({ success: false, message: "Chapter cannot be empty." });
      patch.chapter = val;
    }
    if (b.topic !== undefined) {
      const val = String(b.topic || "").trim().slice(0, 200);
      if (!val) return reply.code(400).send({ success: false, message: "Topic cannot be empty." });
      patch.topic = val;
    }
    if (b.subtopic !== undefined) {
      const val = String(b.subtopic || "").trim().slice(0, 200);
      patch.subtopic = val;
    }
    if (b.difficulty !== undefined) {
      const difficulty = b.difficulty === "Simple" ? "Easy" : b.difficulty;
      if (!["Easy", "Medium", "Hard"].includes(difficulty)) {
        return reply.code(400).send({ success: false, message: "Choose Simple, Medium or Hard." });
      }
      patch.difficulty = difficulty;
    }
    if (b.imageUrl !== undefined) patch.imageUrl = sanitizeDiagramUrl(b.imageUrl);
    for (const [field, label] of [["videoExplanationUrl", "Video"], ["liveTeacherUrl", "Live teacher"]]) {
      if (b[field] === undefined) continue;
      const value = typeof b[field] === "string" ? b[field].trim() : null;
      if (value === "") {
        patch[field] = "";
        continue;
      }
      try {
        const link = new URL(value);
        if (link.protocol !== "https:" || link.username || link.password || link.href.length > 2048) throw new Error();
        patch[field] = link.href;
      } catch {
        return reply.code(400).send({ success: false, message: label + " link must be a valid HTTPS URL." });
      }
    }
    if (b.imageAlt !== undefined) patch.imageAlt = String(b.imageAlt || "").trim().slice(0, 300);
    if (b.ncertFig !== undefined) patch.ncertFig = String(b.ncertFig || "").trim().slice(0, 100);

    const query = /^[0-9a-fA-F]{24}$/.test(id)
      ? { _id: id }
      : { questionCode: String(id).trim() };

    if (patch.imageUrl === "") query.$or = [{ practiceOnly: { $ne: true } }, { questionCode: /^pdf-/ }];
    const doc = await EduQuestion.findOneAndUpdate(query, { $set: patch }, { new: true })
      .select("questionCode exam subject chapter topic subtopic year marks type difficulty practiceOnly question videoExplanationUrl liveTeacherUrl imageUrl imageAlt ncertFig")
      .lean();
    if (!doc) return reply.code(404).send({ success: false, message: "Question not found." });

    if (b.addToTaxonomy !== false && (patch.chapter !== undefined || patch.topic !== undefined || patch.subtopic !== undefined)) {
      await ensureTaxonomyEntry({
        exam: doc.exam,
        subject: doc.subject,
        chapter: doc.chapter,
        topic: doc.topic,
        subtopic: doc.subtopic,
        beforeSubtopic: b.beforeSubtopic,
      }).catch(() => {});
    }

    return reply.send({
      success: true,
      message: "Question settings saved.",
      question: doc,
    });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const bulkMoveManagerEduQuestions = async (req, reply) => {
  try {
    const b = req.body || {};
    const ids = Array.isArray(b.ids) ? b.ids.map((v) => String(v || "").trim()).filter(Boolean) : [];
    const topic = String(b.topic || "").trim().slice(0, 200);
    const chapter = b.chapter !== undefined ? String(b.chapter || "").trim().slice(0, 200) : "";
    const subtopic = b.subtopic !== undefined ? String(b.subtopic || "").trim().slice(0, 200) : "";
    if (!ids.length || !topic) {
      return reply.code(400).send({ success: false, message: "Select at least one question and a target topic." });
    }
    const objIds = ids.filter((v) => /^[0-9a-fA-F]{24}$/.test(v));
    const codes = ids.filter((v) => !/^[0-9a-fA-F]{24}$/.test(v));
    const filter = {
      $or: [
        ...(objIds.length ? [{ _id: { $in: objIds } }] : []),
        ...(codes.length ? [{ questionCode: { $in: codes } }] : []),
      ],
    };
    const setFields = { topic };
    if (chapter) setFields.chapter = chapter;
    if (subtopic !== "") setFields.subtopic = subtopic;
    else setFields.subtopic = topic;

    const sample = await EduQuestion.findOne(filter).select("exam subject chapter").lean();
    if (!sample) return reply.code(404).send({ success: false, message: "No matching questions found." });

    const res = await EduQuestion.updateMany(filter, { $set: setFields });
    if (b.addToTaxonomy !== false) {
      await ensureTaxonomyEntry({
        exam: sample.exam,
        subject: sample.subject,
        chapter: chapter || sample.chapter,
        topic,
        subtopic: setFields.subtopic,
        beforeSubtopic: b.beforeSubtopic,
      }).catch(() => {});
    }
    return reply.send({
      success: true,
      modifiedCount: res.modifiedCount || 0,
      message: `Moved ${res.modifiedCount || 0} question${res.modifiedCount === 1 ? "" : "s"} to ${topic}${setFields.subtopic && setFields.subtopic !== topic ? ` › ${setFields.subtopic}` : ""}.`,
    });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};
