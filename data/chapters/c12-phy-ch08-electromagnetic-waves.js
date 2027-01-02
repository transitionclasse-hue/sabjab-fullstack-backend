/**
 * Sabjab Education — Class 12 Physics, Chapter 8: Electromagnetic Waves
 * Complete CBSE Board PYQ Bank (2004–2026) — 171 Official, NCERT-Verified Questions (316 Marks).
 *
 * Every answer, explanation (solutions.board), hint, step ladder, shortcut & Hinglish note
 * is originally authored strictly against NCERT Class 12 Physics Ch. 8 with transparent
 * scientific, official-key & OCR fixes where third-party PDF compilations erred:
 *   - Q11: Fixed PDF key (B) → Option (A) X-rays, microwaves, UV radiation (printed graph labels top→bottom are P, R, Q, NOT P, Q, R!).
 *   - Q24: Cleaned OCR typo '410⁻⁷ m' → '4 × 10⁻⁷ m' across spectrum band references.
 *   - Q27–Q28, Q121–Q170: Restored dropped multiplication signs (e.g., 310¹⁹ → 3 × 10¹⁹, 710⁻⁷ → 7 × 10⁻⁷, 2.110⁻⁸ → 2.1 × 10⁻⁸).
 *   - Q71: Restored OCR '1600 ∘A' → '1600 Å'.
 *   - Q124: Fixed PDF final-answer typo 'i_c = ε₀ dΦ_E/dt' → 'i_d = ε₀ dΦ_E/dt'.
 *   - Q167: Fixed broken OCR formula 'c_m(t) = (A_c + A_m ω_m t) ω_c t' → 'c_m(t) = (A_c + A_m sin ω_m t) sin ω_c t'.
 *   - Generated 8 original SabJab.com SVG→PNG diagrams (Q11 energy-wavelength graph, +x/+z EM waves, Q152 B×E sign diagram,
 *     capacitor displacement-current surfaces, Q167 AM waveforms, Q168 propagation modes, Q171 Hertz apparatus).
 *
 * Import via:
 *   cd Backend && node scripts/importPyqChapter.js data/chapters/c12-phy-ch08-electromagnetic-waves.js
 */

import { CHAPTER, PAPER_ID } from "./phy_ch08_parts/helpers.js";
import { PART1 } from "./phy_ch08_parts/part1_q01_42.js";
import { PART2 } from "./phy_ch08_parts/part2_q43_79.js";
import { PART3 } from "./phy_ch08_parts/part3_q80_118.js";
import { PART4 } from "./phy_ch08_parts/part4_q119_145.js";
import { PART5 } from "./phy_ch08_parts/part5_q146_171.js";

export const CHAPTER_QUESTIONS = [
  ...PART1,
  ...PART2,
  ...PART3,
  ...PART4,
  ...PART5,
];

export const CHAPTER_PAPER = {
  paperId: PAPER_ID,
  title: `Class 12 Physics — Ch 8: ${CHAPTER} (2004–2026 CBSE PYQs)`,
  exam: "class12",
  examLabel: "Class 12",
  subject: "Physics",
  year: "2026",
  questionsCount: CHAPTER_QUESTIONS.length,
  durationMinutes: 180,
  marks: CHAPTER_QUESTIONS.reduce((sum, q) => sum + (q.marks || 0), 0),
};
