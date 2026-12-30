import "dotenv/config";
import fs from "fs";
import path from "path";
import { pathToFileURL } from "url";
import mongoose from "mongoose";
import { connectDB } from "../src/config/connect.js";
import { EduPaper, EduQuestion } from "../src/models/education.js";
import {
  buildQuestionSlug,
  buildQuestionSeoTitle,
  buildQuestionSeoDescription,
  buildQuestionImageAlt,
} from "../src/utils/eduSlug.js";

/**
 * Reusable PYQ Chapter Importer & Hostinger SEO CSV Generator.
 *
 * Usage (from Backend/):
 *   node scripts/importPyqChapter.js data/chapters/c12-bio-ch3-reproductive-health.js
 *   node scripts/importPyqChapter.js data/chapters/c12-bio-ch3-reproductive-health.js --dry-run
 */

const csvCell = (val) => {
  const s = val === null || val === undefined ? "" : String(val);
  return `"${s.replace(/"/g, '""')}"`;
};

const VALID_EXAMS = new Set([
  "class9",
  "class10",
  "class11",
  "class12",
  "neet",
  "jee_main",
  "jee_adv",
  "jee",
  "foundation",
]);
const VALID_TYPES = new Set(["MCQ", "Subjective", "Numerical"]);
const VALID_DIFF = new Set(["Easy", "Medium", "Hard"]);

const validate = (paper, questions) => {
  if (!paper?.paperId || !paper?.title || !VALID_EXAMS.has(paper.exam)) {
    throw new Error("Invalid PAPER metadata (paperId, title, valid exam required).");
  }
  const seen = new Set();
  for (const [i, item] of questions.entries()) {
    const tag = item.questionCode || `index ${i}`;
    if (!item.questionCode || seen.has(item.questionCode)) {
      throw new Error(`Duplicate or missing questionCode: ${tag}`);
    }
    seen.add(item.questionCode);
    if (!VALID_EXAMS.has(item.exam)) throw new Error(`Invalid exam on ${tag}`);
    if (!VALID_TYPES.has(item.type)) throw new Error(`Invalid type on ${tag}`);
    if (!VALID_DIFF.has(item.difficulty)) throw new Error(`Invalid difficulty on ${tag}`);
    if (!item.question?.trim() || !item.answer?.trim()) {
      throw new Error(`Missing question or answer text on ${tag}`);
    }
    if (item.type === "MCQ") {
      if (!Array.isArray(item.options) || item.options.length !== 4) {
        throw new Error(`MCQ ${tag} must have exactly 4 options.`);
      }
      if (
        !Number.isInteger(item.correctOptionIndex) ||
        item.correctOptionIndex < 0 ||
        item.correctOptionIndex > 3
      ) {
        throw new Error(`MCQ ${tag} has invalid correctOptionIndex: ${item.correctOptionIndex}`);
      }
    }
    const blob = JSON.stringify(item).toLowerCase();
    if (blob.includes("collegedunia")) {
      throw new Error(`Third-party branding found in ${tag} — remove before importing!`);
    }
  }
};

const writeCsv = (outPath, rows) => {
  const header = [
    "question_code",
    "slug",
    "exam",
    "exam_label",
    "board",
    "subject",
    "chapter",
    "topic",
    "year",
    "marks",
    "difficulty",
    "q_type",
    "question_text",
    "ocr_text",
    "options_json",
    "correct_option_index",
    "answer_text",
    "hints_json",
    "steps_json",
    "solutions_json",
    "keywords",
    "tags",
    "ncert_ref",
    "image_url",
    "image_alt",
    "seo_title",
    "seo_description",
    "status",
  ];
  const lines = [header.join(",")];
  for (const r of rows) {
    lines.push(
      [
        r.questionCode,
        r.slug,
        r.exam,
        r.examLabel,
        r.board,
        r.subject,
        r.chapter,
        r.topic,
        r.year,
        r.marks,
        r.difficulty,
        r.type,
        r.question,
        r.ocrText || r.question,
        JSON.stringify(r.options || []),
        r.correctOptionIndex ?? 0,
        r.answer,
        JSON.stringify(r.hints || []),
        JSON.stringify(r.steps || []),
        JSON.stringify(r.solutions || {}),
        (r.keywords || []).join(", "),
        (r.tags || []).join(", "),
        r.ncertRef || "",
        r.imageUrl || "",
        r.imageAlt || "",
        r.seoTitle || "",
        r.seoDescription || "",
        r.status || "published",
      ]
        .map(csvCell)
        .join(",")
    );
  }
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, lines.join("\n") + "\n", "utf8");
};

const run = async () => {
  const relFile = process.argv[2];
  const dryRun = process.argv.includes("--dry-run");
  if (!relFile) {
    console.error("Usage: node scripts/importPyqChapter.js <path-to-chapter-module.js> [--dry-run]");
    process.exit(1);
  }

  const fullPath = path.resolve(process.cwd(), relFile);
  const mod = await import(pathToFileURL(fullPath).href);
  const paper = mod.CHAPTER_PAPER;
  const rawQuestions = mod.CHAPTER_QUESTIONS || [];

  validate(paper, rawQuestions);

  const enriched = rawQuestions.map((item) => {
    const slug = (item.slug || buildQuestionSlug(item.question, item.questionCode)).toLowerCase();
    return {
      ...item,
      slug,
      seoTitle: buildQuestionSeoTitle(item),
      seoDescription: buildQuestionSeoDescription(item),
      imageAlt: item.imageAlt || buildQuestionImageAlt(item),
      ocrText: item.ocrText || item.question,
      sourceDb: "mongodb",
      status: "published",
    };
  });

  const baseName = path.basename(fullPath, ".js");
  const csvPath = path.resolve(process.cwd(), "..", "hostinger-seo", `${baseName}.csv`);
  writeCsv(csvPath, enriched);

  const counts = enriched.reduce((acc, q) => {
    acc[q.type] = (acc[q.type] || 0) + 1;
    return acc;
  }, {});
  const topicCount = new Set(enriched.map((q) => q.topic).filter(Boolean)).size;
  const subtopicCount = new Set(enriched.map((q) => q.subtopic).filter(Boolean)).size;
  console.log(
    `✅ Validated ${enriched.length} questions for "${paper.title}"`,
    counts,
    `(${topicCount} topics, ${subtopicCount} subchapters)`
  );
  console.log(`📄 Generated Hostinger SEO CSV: ${csvPath}`);

  if (dryRun) {
    console.log("ℹ️ Dry run complete — skipped MongoDB write.");
    return;
  }

  await connectDB(process.env.MONGO_URI);

  await EduPaper.findOneAndUpdate(
    { paperId: paper.paperId },
    {
      $set: {
        ...paper,
        questionsCount: enriched.length,
        questionCodes: enriched.map((q) => q.questionCode),
        isActive: true,
      },
    },
    { upsert: true }
  );

  for (const doc of enriched) {
    await EduQuestion.findOneAndUpdate(
      { questionCode: doc.questionCode },
      { $set: doc },
      { upsert: true }
    );
  }

  console.log(`🚀 Upserted 1 EduPaper + ${enriched.length} EduQuestions into MongoDB Atlas.`);
  await mongoose.disconnect();
};

run().catch((err) => {
  console.error("Chapter import failed:", err);
  process.exit(1);
});
