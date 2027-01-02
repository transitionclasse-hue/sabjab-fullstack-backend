/**
 * Recompute repeated & similar PYQ clusters across all published EduQuestion docs
 * and persist `similarCodes`, `similarMeta`, `askedYears`, and `repeatCount` in MongoDB Atlas.
 *
 * Usage:
 *   cd Backend && node scripts/computeSimilarPyqs.js [--dry-run]
 */
import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "../src/config/connect.js";
import { EduQuestion } from "../src/models/education.js";
import { computeSimilarClusters } from "../src/utils/pyqSimilarity.js";

const dryRun = process.argv.includes("--dry-run");

const run = async () => {
  await connectDB(process.env.MONGO_URI);
  const docs = await EduQuestion.find({ status: "published" })
    .select("questionCode exam subject chapter topic subtopic year marks question answer keywords")
    .lean();

  const clusters = computeSimilarClusters(docs);
  let withSimilar = 0;
  let withRepeated = 0;
  const ops = [];

  for (const doc of docs) {
    const info = clusters.get(doc.questionCode) || {
      matches: [],
      askedYears: doc.year ? [String(doc.year)] : [],
      repeatCount: doc.year ? 1 : 0,
    };
    if (info.matches.length > 0) withSimilar += 1;
    if (info.matches.some((m) => m.kind === "repeated")) withRepeated += 1;

    ops.push({
      updateOne: {
        filter: { _id: doc._id },
        update: {
          $set: {
            similarCodes: info.matches.map((m) => m.code),
            similarMeta: info.matches.map((m) => ({
              code: m.code,
              year: m.year,
              marks: m.marks,
              score: m.score,
              kind: m.kind,
            })),
            askedYears: info.askedYears,
            repeatCount: Math.max(1, info.repeatCount || 1),
          },
        },
      },
    });
  }

  console.log(
    `Computed similarity across ${docs.length} published questions: ${withSimilar} with similar/repeated matches (${withRepeated} with near-exact repeats).`
  );

  if (!dryRun && ops.length > 0) {
    const res = await EduQuestion.bulkWrite(ops, { ordered: false });
    console.log(`Updated ${res.modifiedCount} documents (matched ${res.matchedCount}).`);
  } else {
    console.log("Dry run — skipped MongoDB write.");
  }

  await mongoose.disconnect();
};

run().catch((err) => {
  console.error("computeSimilarPyqs failed:", err);
  process.exit(1);
});
