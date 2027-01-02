/**
 * Sabjab Education — Class 12 Physics, Chapter 6: Electromagnetic Induction
 * Complete CBSE Board PYQ Bank (2003–2026) — 177 Official, NCERT-Verified Questions.
 *
 * Every answer, explanation, hint, step ladder, shortcut & Hinglish note is originally
 * authored strictly against NCERT Class 12 Physics Ch. 6 with transparent fixes where
 * third-party PDF compilations had OCR drops, mispasted images, or key discrepancies:
 *   - Q5 (2026): Direct Faraday gives 2.5 V; official key marks (D) 1.0 V (noted transparently).
 *   - Q14 (2026): PDF key/text erroneously printed (C) 8×10⁻² Wb while computing 8×10⁻³ Wb → fixed to (D).
 *   - Q15 (2026): Printed B = 0.4 T gives 0.25 V; key (C) 2.5 V matches B = 4.0 T (noted transparently).
 *   - Q28 (2025): Restored dropped sin/cos → (A) BA sin α, (B) BA cos α.
 *   - Q35 (2024): Steepest slope in interval 2T→3T, flat in T→2T → (C) ε₃ > ε₁ > ε₂.
 *   - Q40 (2024): Maxima of |sin(2πt/T)| at odd multiples of T/4 → (B) t = nT/4 (odd n).
 *   - Q44 (2023): Strict A = πr² gives 0.60 V; PDF key (C) 0.19 V uses A = r² (noted transparently).
 *   - Q45, Q48, Q63, Q66, Q84, Q104, Q131: Replaced wrong pasted PDF images with clean B&W question diagrams.
 *   - Q145, Q150–Q175: Restored dropped cos/sin in generator & flux formulas (cos ωt, sin ωt).
 *   - Q154 (2025): Handled loop side l/2 accurately in flux & emf plots.
 *
 * Import via:
 *   cd Backend && node scripts/importPyqChapter.js data/chapters/c12-phy-ch06-electromagnetic-induction.js
 */

import { CHAPTER, PAPER_ID } from "./phy_ch06_parts/helpers.js";
import { PART1 } from "./phy_ch06_parts/part1_q01_49.js";
import { PART2 } from "./phy_ch06_parts/part2_q50_94.js";
import { PART3 } from "./phy_ch06_parts/part3_q95_125.js";
import { PART4 } from "./phy_ch06_parts/part4_q126_148.js";
import { PART5 } from "./phy_ch06_parts/part5_q149_177.js";

export const CHAPTER_QUESTIONS = [
  ...PART1,
  ...PART2,
  ...PART3,
  ...PART4,
  ...PART5,
];

export const CHAPTER_PAPER = {
  paperId: PAPER_ID,
  title: `Class 12 Physics — Ch 6: ${CHAPTER} (2003–2026 CBSE PYQs)`,
  exam: "class12",
  examLabel: "Class 12",
  subject: "Physics",
  year: "2026",
  questionsCount: CHAPTER_QUESTIONS.length,
  durationMinutes: 180,
  marks: CHAPTER_QUESTIONS.reduce((sum, q) => sum + (q.marks || 0), 0),
};
