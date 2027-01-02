/**
 * Sabjab Education — Class 12 Physics, Chapter 1: Electric Charges and Fields
 * Complete CBSE Board PYQ Bank (2003–2026) — 169 Official, NCERT-Verified Questions (402 Marks).
 *
 * Every answer, explanation (solutions.board), hint, step ladder, shortcut & Hinglish note
 * is originally authored strictly against NCERT Class 12 Physics Ch. 1 with transparent
 * scientific, official-key & diagram fixes where third-party PDF compilations erred:
 *   - Q3: Exact W = U_f − U_i = 1.27 × 10⁻²³ J; printed option (B) has exponent slip 10⁻²⁴ J (preserved + noted).
 *   - Q7: Fixed wrong PDF key D (Zero) → Option (C) q/(2πε₀l²) along AM (fields of −q at B and C cancel; +2q at A remains).
 *   - Q8: Reconstructed missing F vs 1/r² graph SVG matching key (A) q₂ < q₃ < q₁.
 *   - Q12: Restored OCR-dropped equilateral triangle side l (hollow sphere radius l/4) → E = 0 (D).
 *   - Q14: Exact τ = pE sin θ = 1.2 × 10⁻⁸ N·m; closest printed option (B) 1.0 × 10⁻⁸ N·m preserved + noted.
 *   - Q21: Fixed wrong PDF key C (3/2) → Option (B) 1/3 using printed slopes tan 30° / tan 60° (with discrepancy note).
 *   - Q26: Corrected explanation to match figure (upper semicircle +, lower semicircle − → E along OC, V₀ = 0, Option C).
 *   - Q33: Printed E = 1.8×10⁴ N/C gives 1.0×10⁻⁸ C/m (CBSE 1.8×10⁵ N/C → 1.0×10⁻⁷ C/m, Option D noted).
 *   - Q44: Fixed PDF solution treating q₁ = q₂; exact flux is (q₂ − q₁)/ε₀.
 *   - Q49: Preserved exact exponent N C⁻¹ m (electric potential, Volt — NOT N C⁻¹ m² flux).
 *   - Q70: Noted printed typo '20 × 10⁻⁶ C' for dipole moment (C·m); net flux = 0.
 *   - Q108: Replaced wrong resistor-bridge image with clean cube-flux SVG (E⃗ = 500x î, side 0.1 m).
 *   - Q113: Replaced wrong p–n diode I–V curve with clean two-dipoles-at-120° SVG; added shorted-capacitor OR SVG.
 *   - Q114 (OR): Added shorted-capacitor 5 V network SVG (C_eq = C₃ = 2 μF).
 *   - Q142 (OR b ii): Solved with exact diagram distances r₁ = 10 cm, r₂ = 20 cm (E_net = −3.6×10⁶ ĵ N/C; F⃗ = +5.76×10⁻¹³ ĵ N).
 *   - Q163 (b): Restored side 'a' from figure (cube on [0, a]³, Φ = 2a³, q_enc = 2ε₀a³).
 *   - Q164 (OR b): Verified S₁ encloses 2Q and S₂ encloses 2Q + 4Q = 6Q → ratio 1 : 3.
 *   - Q169 (b): Fixed charges from PDF solution to exact diagram charges q, −4q, +2q → W_ext = +10kq²/l.
 *   - Fixed OCR artifact where sin θ / cos θ rendered as bare θ throughout solutions.
 *
 * Import via:
 *   cd Backend && node scripts/importPyqChapter.js data/chapters/c12-phy-ch01-electric-charges-and-fields.js
 */

import { CHAPTER, PAPER_ID } from "./phy_ch01_parts/helpers.js";
import { PART1 } from "./phy_ch01_parts/part1_q01_45.js";
import { PART2 } from "./phy_ch01_parts/part2_q46_70.js";
import { PART3 } from "./phy_ch01_parts/part3_q71_102.js";
import { PART4 } from "./phy_ch01_parts/part4_q103_135.js";
import { PART5 } from "./phy_ch01_parts/part5_q136_152.js";
import { PART6 } from "./phy_ch01_parts/part6_q153_169.js";

export const CHAPTER_QUESTIONS = [
  ...PART1,
  ...PART2,
  ...PART3,
  ...PART4,
  ...PART5,
  ...PART6,
];

export const CHAPTER_PAPER = {
  paperId: PAPER_ID,
  title: `Class 12 Physics — Ch 1: ${CHAPTER} (2003–2026 CBSE PYQs)`,
  exam: "class12",
  examLabel: "Class 12",
  subject: "Physics",
  year: "2026",
  questionsCount: CHAPTER_QUESTIONS.length,
  durationMinutes: 180,
  marks: CHAPTER_QUESTIONS.reduce((sum, q) => sum + (q.marks || 0), 0),
};
