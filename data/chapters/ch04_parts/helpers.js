import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const DIAGRAM_URLS = JSON.parse(
  fs.readFileSync(path.resolve(__dirname, "../../../scripts/ch04_diagram_urls.json"), "utf8")
);

export const CHAPTER = "Principles of Inheritance and Variation";
export const PAPER_ID = "pyq-c12-bio-ch04-principles-of-inheritance-and-variation";

// Exact NCERT EduTopic titles seeded in scripts/seedCh04Topics.js
export const T_MENDEL = "Mendel's Laws of Inheritance";
export const T_POLY = "Polygenic Inheritance";
export const T_PLEIO = "Pleiotropy";
export const T_CHROM = "Chromosomal Theory of Inheritance";
export const T_SEX = "Sex Determination";
export const T_MUT = "Mutation";
export const T_DIS = "Genetic Disorders";
export const T_LINK = "Cross-Chapter Linked Questions (Ch. 5 & Ch. 6)";

// Exact EduTopic subtopics seeded in scripts/seedCh04Topics.js
export const S_EXP = "Mendel's Experiments & Seven Contrasting Traits";
export const S_MONO = "Inheritance of One Gene (Dominance, Segregation & Test Cross)";
export const S_INCOMP = "Incomplete Dominance, Co-dominance & Multiple Alleles (ABO)";
export const S_DIHYB = "Inheritance of Two Genes (Dihybrid Cross & Independent Assortment)";
export const S_POLY_S = "Additive Traits (Human Skin Colour & Height)";
export const S_PLEIO_S = "Single Gene, Multiple Effects (PKU & Starch Synthesis)";
export const S_SUTTON = "Sutton–Boveri Theory & Drosophila Model";
export const S_LINKAGE = "Linkage, Recombination & Gene Mapping (Morgan & Sturtevant)";
export const S_HETERO = "Heterogamety (XX–XY, XX–XO & ZZ–ZW Mechanisms)";
export const S_BEE = "Haplodiploidy in Honey Bees";
export const S_POINT = "Point Mutations & Molecular Basis (Sickle-Cell & β-Globin)";
export const S_PED = "Pedigree Analysis & Standard Symbols";
export const S_MEND_D = "Mendelian Disorders (Haemophilia, Colour Blindness, Sickle-Cell, Thalassemia & PKU)";
export const S_CHR_D = "Chromosomal Disorders (Down's, Klinefelter's & Turner's Syndromes)";
export const S_LINK_S = "Molecular Basis & Evolution Links (OR Branches)";

export const AR_OPTS = [
  "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
  "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
  "Assertion (A) is true, but Reason (R) is false.",
  "Assertion (A) is false, but Reason (R) is true.",
];

export const mcq = (
  num,
  year,
  diff,
  topic,
  subtopic,
  question,
  options,
  correctOptionIndex,
  answer,
  hints,
  explanation,
  steps,
  shortcut,
  hinglish,
  extra = {}
) => ({
  questionCode: `c12-bio-ch04-q${String(num).padStart(2, "0")}`,
  exam: "class12",
  examLabel: "Class 12",
  board: "CBSE",
  subject: "Biology",
  chapter: CHAPTER,
  topic,
  subtopic,
  year: String(year),
  marks: 1,
  negativeMarks: 0,
  difficulty: diff,
  type: "MCQ",
  question,
  options,
  correctOptionIndex,
  answer,
  hints,
  steps,
  solutions: {
    board: explanation,
    shortcut,
    hinglish,
  },
  keywords: [
    ...new Set([
      "class 12 biology",
      "principles of inheritance and variation",
      topic.toLowerCase(),
      subtopic.toLowerCase(),
      ...(extra.kw || []),
    ]),
  ],
  tags: [
    "class12",
    "biology",
    "principles of inheritance and variation",
    "cbse-pyq",
    String(year),
    ...(extra.tags || []),
  ],
  ncertRef: extra.ncertRef || "NCERT Class 12 Biology, Ch. 4",
  ...(extra.img
    ? {
        imageUrl: DIAGRAM_URLS[extra.img],
        imageAlt: extra.alt || "CBSE Class 12 Biology Principles of Inheritance and Variation diagram",
      }
    : {}),
  isPyq: true,
  paperId: PAPER_ID,
});

export const sub = (
  num,
  marks,
  year,
  diff,
  topic,
  subtopic,
  question,
  answer,
  hints,
  explanation,
  steps,
  shortcut,
  hinglish,
  extra = {}
) => ({
  questionCode: `c12-bio-ch04-q${String(num).padStart(2, "0")}`,
  exam: "class12",
  examLabel: "Class 12",
  board: "CBSE",
  subject: "Biology",
  chapter: CHAPTER,
  topic,
  subtopic,
  year: String(year),
  marks,
  negativeMarks: 0,
  difficulty: diff,
  type: "Subjective",
  question,
  answer,
  hints,
  steps,
  solutions: {
    board: explanation,
    shortcut,
    hinglish,
  },
  keywords: [
    ...new Set([
      "class 12 biology",
      "principles of inheritance and variation",
      topic.toLowerCase(),
      subtopic.toLowerCase(),
      ...(extra.kw || []),
    ]),
  ],
  tags: [
    "class12",
    "biology",
    "principles of inheritance and variation",
    "cbse-pyq",
    String(year),
    ...(extra.tags || []),
  ],
  ncertRef: extra.ncertRef || "NCERT Class 12 Biology, Ch. 4",
  ...(extra.img
    ? {
        imageUrl: DIAGRAM_URLS[extra.img],
        imageAlt: extra.alt || "CBSE Class 12 Biology Principles of Inheritance and Variation diagram",
      }
    : {}),
  isPyq: true,
  paperId: PAPER_ID,
});
