/**
 * Sabjab Education — Class 12 Biology, Chapter 5: Molecular Basis of Inheritance
 * Complete CBSE Board PYQ Bank (2008–2026) — 201 Official, NCERT-Verified Questions (483 Marks).
 *
 * Every answer, explanation (solutions.board), hint, step ladder, shortcut & Hinglish note
 * is originally authored strictly against NCERT Class 12 Biology Ch. 5 with transparent
 * scientific & official-key fixes where third-party PDF compilations had mistakes or wrong images:
 *   - Q16: Preserves printed '80 minutes (till III generation)' stem with explicit IV-gen vs III-gen note (0:1:3 keyed).
 *   - Q18: Clean original hnRNA SVG showing 8 intron loops + 7 exon segments unambiguously (B: 8, 7).
 *   - Q22: Clean vertical CsCl tubes SVG where (B) shows equal Light + Hybrid bands (zero heavy).
 *   - Q31: Clean 4-panel Hershey–Chase SVG where (D) shows ³⁵S supernatant / ³²P bacterial pellet (PDF swapped A/D).
 *   - Q48: Fixed misprinted PDF key B → (D) 5' end (before start codon) & 3' end (after stop codon).
 *   - Q50: Preserves official stem + key (C) with transparent template 3'-ATC-5' polarity note.
 *   - Q51: Fixed PDF math (used 12 bases & 96 AA: 12² = 144 ≥ 96 → 2, Option C).
 *   - Q52: Accurate B ----- B base-pair H-bond SVG matching official key (A) Hydrogen bond (PDF drew S-----B).
 *   - Q53: Fixed misprinted PDF key B → (A) CGT GCT TTC AAA (UUU pairs with AAA, not TTT).
 *   - Q59: Fixed PDF solution mixing ¹⁴N/¹⁵N (start ¹⁴N → 6 gen ¹⁵N = 2 hybrid : 62 heavy = 1:31, Option C).
 *   - Q62: Replaced crushed black-box PDF image with original Central Dogma SVG.
 *   - Q70: Replaced wrongly pasted population-density graph with original VNTR gel SVG (Ind 1 & 3, Option A).
 *   - Q75: Kept official key (A) Phe, Met with transparent left-to-right vs 5'→3' reading caveat.
 *   - Q80: Replaced misplaced ICSI sperm-injection image with original Transcription Unit SVG.
 *   - Q90, Q115, Q154, Q156: Added missing original SVGs (fork, lac operon, nucleosome, mRNA AUG...UAA).
 *   - Q120: Fixed P/Q labels (P = DNA, Q = H1 histone) and answered omitted subpart (c) nature of histones.
 *   - Q123: Transparently flagged board-print discrepancy (TTG→AAC Asn vs printed Lysine).
 *   - Q159: Replaced misplaced pond-ecosystem diagram with original Transcription Unit SVG.
 *   - Q172: Replaced crushed black-box PDF image with original spoiler-free Translation schematic SVG.
 *   - Q192: Replaced misplaced wind-pollinated flower diagram with original lac operon SVG.
 *
 * Import via:
 *   cd Backend && node scripts/importPyqChapter.js data/chapters/c12-bio-ch05-molecular-basis-of-inheritance.js
 */

import { CHAPTER, PAPER_ID } from "./ch05_parts/helpers.js";
import { PART1 } from "./ch05_parts/part1_q01_40.js";
import { PART2 } from "./ch05_parts/part2_q41_78.js";
import { PART3 } from "./ch05_parts/part3_q79_115.js";
import { PART4 } from "./ch05_parts/part4_q116_156.js";
import { PART5 } from "./ch05_parts/part5_q157_180.js";
import { PART6 } from "./ch05_parts/part6_q181_201.js";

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
  title: `Class 12 Biology — Ch 5: ${CHAPTER} (2008–2026 CBSE PYQs)`,
  exam: "class12",
  examLabel: "Class 12",
  subject: "Biology",
  year: "2026",
  questionsCount: CHAPTER_QUESTIONS.length,
  durationMinutes: 180,
  marks: CHAPTER_QUESTIONS.reduce((sum, q) => sum + (q.marks || 0), 0),
};
