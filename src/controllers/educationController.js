import crypto from "crypto";
import jwt from "jsonwebtoken";
import Razorpay from "razorpay";
import {
  EduCourse,
  EduQuestion,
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
} from "../models/education.js";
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

const formatQuestionForClient = (doc) => ({
  id: doc.questionCode || String(doc._id),
  questionCode: doc.questionCode,
  exam: doc.exam,
  examLabel: doc.examLabel || doc.exam.toUpperCase(),
  subject: doc.subject,
  chapter: doc.chapter || "General",
  topic: doc.topic || "",
  year: doc.year || "",
  marks: doc.marks ?? 4,
  negativeMarks: doc.negativeMarks ?? 1,
  difficulty: doc.difficulty || "Medium",
  type: doc.type || "MCQ",
  question: doc.question,
  options: doc.options || [],
  correctOptionIndex: doc.correctOptionIndex ?? 0,
  answer: doc.answer,
  hints: doc.hints || [],
  steps: doc.steps || [],
  solutions: doc.solutions || {},
  ncertRef: doc.ncertRef || "",
  isPyq: Boolean(doc.isPyq),
  paperId: doc.paperId || "",
  similarCodes: doc.similarCodes || [],
});

const scoreQuestionsByQuery = (questions, query) => {
  const cleaned = String(query || "").toLowerCase().trim();
  if (!cleaned) return questions;
  const tokens = cleaned.split(/\s+/).filter((t) => t.length > 1);
  return questions
    .map((q) => {
      const hay = [
        q.question,
        q.answer,
        q.subject,
        q.chapter,
        q.topic,
        q.examLabel,
        ...(q.keywords || []),
      ]
        .join(" ")
        .toLowerCase();
      let score = 0;
      if (hay.includes(cleaned)) score += 10;
      for (const token of tokens) {
        if ((q.keywords || []).some((k) => k.toLowerCase().includes(token))) score += 4;
        if (q.question.toLowerCase().includes(token)) score += 3;
        if ((q.chapter || "").toLowerCase().includes(token)) score += 2;
        if (q.answer.toLowerCase().includes(token)) score += 1;
      }
      return { q, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.q);
};

/* =====================================================
   PHASE 1 — COURSES, MATERIALS, PAPERS, TEST SERIES
===================================================== */

export const listCourses = async (req, reply) => {
  try {
    const { category, q } = req.query || {};
    const filter = { isActive: true };
    if (category && category !== "all") filter.category = category;
    if (q && String(q).trim()) {
      const rx = new RegExp(escapeRegex(String(q).trim()), "i");
      filter.$or = [{ title: rx }, { subtitle: rx }, { categoryLabel: rx }];
    }
    const courses = await EduCourse.find(filter).sort({ createdAt: 1 }).lean();
    return reply.send({
      success: true,
      courses: courses.map((c) => ({
        ...c,
        id: c.courseId,
        students: c.studentsLabel,
      })),
    });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const getCourseById = async (req, reply) => {
  try {
    const { courseId } = req.params;
    const course = await EduCourse.findOne({ courseId, isActive: true }).lean();
    if (!course) {
      return reply.code(404).send({ success: false, message: "Course not found" });
    }
    return reply.send({
      success: true,
      course: {
        ...course,
        id: course.courseId,
        students: course.studentsLabel,
      },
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
    if (exam && exam !== "all") filter.exam = exam;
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
    if (exam && exam !== "all") filter.exam = exam;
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

export const listQuestions = async (req, reply) => {
  try {
    const {
      exam,
      subject,
      chapter,
      year,
      difficulty,
      type,
      pyqOnly,
      paperId,
      codes,
      limit = 50,
    } = req.query || {};

    const filter = { status: "published" };
    if (exam && exam !== "all") filter.exam = exam;
    if (subject && subject !== "All" && subject !== "all") {
      filter.subject = new RegExp(`^${escapeRegex(subject)}$`, "i");
    }
    if (chapter && chapter !== "all") {
      filter.chapter = new RegExp(escapeRegex(chapter), "i");
    }
    if (year && year !== "all") filter.year = String(year);
    if (difficulty && difficulty !== "all") filter.difficulty = difficulty;
    if (type && type !== "all") filter.type = type;
    if (pyqOnly === "true" || pyqOnly === "1") filter.isPyq = true;
    if (paperId) filter.paperId = paperId;
    if (codes) {
      const codeList = String(codes)
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      if (codeList.length > 0) filter.questionCode = { $in: codeList };
    }

    const cap = Math.min(Math.max(Number(limit) || 50, 1), 200);
    const docs = await EduQuestion.find(filter).limit(cap).lean();
    return reply.send({
      success: true,
      questions: docs.map(formatQuestionForClient),
    });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const searchQuestions = async (req, reply) => {
  try {
    const { q = "", subject = "all", exam = "all" } = req.query || {};
    const filter = { status: "published" };
    if (subject && subject !== "all" && subject !== "All") {
      filter.subject = new RegExp(`^${escapeRegex(subject)}$`, "i");
    }
    if (exam && exam !== "all") filter.exam = exam;

    const candidates = await EduQuestion.find(filter).limit(300).lean();
    const ranked = scoreQuestionsByQuery(candidates, q).slice(0, 15);
    return reply.send({
      success: true,
      extractedText: String(q || ""),
      results: ranked.map(formatQuestionForClient),
    });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
};

export const scanQuestion = async (req, reply) => {
  try {
    const { imageBase64 = "", questionText = "", subject = "all", exam = "all" } =
      req.body || {};
    let extractedText = String(questionText || "").trim();

    if (imageBase64) {
      try {
        const cleanedB64 = String(imageBase64).replace(/^data:image\/\w+;base64,/, "");
        const buffer = Buffer.from(cleanedB64, "base64");
        if (buffer.length > 0) {
          const { default: Tesseract } = await import("tesseract.js");
          const {
            data: { text },
          } = await Tesseract.recognize(buffer, "eng");
          const ocrText = String(text || "")
            .replace(/\s+/g, " ")
            .trim();
          if (ocrText) {
            extractedText = extractedText ? `${extractedText} ${ocrText}` : ocrText;
          }
        }
      } catch (ocrErr) {
        console.warn("Edu OCR fallback to typed query:", ocrErr.message);
      }
    }

    const filter = { status: "published" };
    if (subject && subject !== "all" && subject !== "All") {
      filter.subject = new RegExp(`^${escapeRegex(subject)}$`, "i");
    }
    if (exam && exam !== "all") filter.exam = exam;

    const candidates = await EduQuestion.find(filter).limit(300).lean();
    const ranked = scoreQuestionsByQuery(candidates, extractedText).slice(0, 10);

    return reply.send({
      success: true,
      extractedText,
      results: ranked.map(formatQuestionForClient),
    });
  } catch (error) {
    return reply.code(500).send({ success: false, message: error.message });
  }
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
    existing.bookmarked = !existing.bookmarked;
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
      map[key].totalMarks += q.marks || 4;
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
    if (exam && exam !== "all") filter.exam = exam;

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
    if (exam && exam !== "all") filter.exam = exam;
    if (subject && subject !== "All" && subject !== "all") {
      filter.subject = new RegExp(`^${escapeRegex(subject)}$`, "i");
    }
    if (Array.isArray(chapters) && chapters.length > 0) {
      filter.chapter = { $in: chapters };
    }
    if (difficulty && difficulty !== "All" && difficulty !== "all") {
      filter.difficulty = difficulty;
    }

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
      const course = await EduCourse.findOne({ courseId: itemId }).lean();
      if (course) {
        amount = course.isFree ? 0 : course.price;
        isFree = Boolean(course.isFree || amount === 0);
        title = course.title;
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
