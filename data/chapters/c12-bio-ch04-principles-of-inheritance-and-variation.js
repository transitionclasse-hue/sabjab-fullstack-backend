/**
 * Sabjab Education — Class 12 Biology, Chapter 4: Principles of Inheritance and Variation
 * Complete CBSE Board PYQ Bank (2003–2026) — 218 Official, NCERT-Verified Questions (507 Marks).
 *
 * Every answer, explanation (solutions.board), hint, step ladder, shortcut & Hinglish note
 * is originally authored strictly against NCERT Class 12 Biology Ch. 4 with transparent
 * scientific, official-key & diagram fixes where third-party PDF compilations erred:
 *   - Q3: Official key (A) preserved with transparent XʰXᶜ × XY son-genotype note.
 *   - Q5: Replaced impossible autosomal-recessive PDF image with accurate X-linked recessive pedigree SVG (B: Haemophilia).
 *   - Q28: Fixed misprinted PDF key A → (B) Aa, aa (Gen I affected mother × unaffected father).
 *   - Q32: Fixed misprinted PDF key B → (D) aa ('?' marks an affected female in autosomal recessive pedigree).
 *   - Q46: Fixed PDF solution treating 'pure tall' as Tt (TT × tt = 100% Tall, Option A).
 *   - Q51: Fixed misprinted PDF key B → (D) double horizontal line (consanguineous mating).
 *   - Q63: Corrected (ii) to 'Characteristic palm crease' (still Option D: (i) and (ii)).
 *   - Q68: Used actual stem distances R–S=20%, S–T=15%, R–T=35% → (B) R–S–T.
 *   - Q70–Q73: Reconstructed missing A–H X-linked recessive pedigree SVG; fixed Q72 typo E → H.
 *   - Q75: Corrected solution to male honey bee haplodiploidy (Option A: (i) and (iii) only).
 *   - Q91 & Q156: Accurate honey bee haplodiploidy SVGs (A=Meiosis, B=Mitosis, C=Parthenogenesis).
 *   - Q94, Q95, Q96, Q97, Q100: Fixed missing/ambiguous labels & exact 47,XXY Klinefelter's karyotype.
 *   - Q103: Used green/yellow pod symbols (GG×gg, Gg×gg) matching question stem.
 *   - Q135, Q138, Q139, Q140, Q146, Q147, Q151–Q153, Q155: Completed omitted subparts & exact crosses.
 *   - Q168: Accurate NORMAL HbA β-globin peptide SVG (Glu at position 6, GAG).
 *   - Q184: Reconstructed missing NCERT Fig. 4.14(b) autosomal recessive pedigree SVG.
 *   - Q186: Exact bar graph SVG (I: 500/0, II: 375/125, III: 250/250) replacing scrambled PDF key.
 *   - Q187: Replaced misprinted nicotine graph with clean 3-generation pedigree SVG.
 *   - Q193(b): Exact eukaryotic gene-expression events (a=Transcription, b=hnRNA processing, c=Translation).
 *
 * Import via:
 *   cd Backend && node scripts/importPyqChapter.js data/chapters/c12-bio-ch04-principles-of-inheritance-and-variation.js
 */

import { CHAPTER, PAPER_ID } from "./ch04_parts/helpers.js";
import { PART1 } from "./ch04_parts/part1_q01_45.js";
import { PART2 } from "./ch04_parts/part2_q46_85.js";
import { PART3 } from "./ch04_parts/part3_q86_125.js";
import { PART4 } from "./ch04_parts/part4_q126_160.js";
import { PART5 } from "./ch04_parts/part5_q161_188.js";
import { PART6 } from "./ch04_parts/part6_q189_218.js";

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
  title: `Class 12 Biology — Ch 4: ${CHAPTER} (2003–2026 CBSE PYQs)`,
  exam: "class12",
  examLabel: "Class 12",
  subject: "Biology",
  year: "2026",
  questionsCount: CHAPTER_QUESTIONS.length,
  durationMinutes: 180,
  marks: CHAPTER_QUESTIONS.reduce((sum, q) => sum + (q.marks || 0), 0),
};
