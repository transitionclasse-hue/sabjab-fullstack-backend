import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const DIAGRAM_URLS = JSON.parse(
  fs.readFileSync(path.resolve(__dirname, "../../../scripts/ch05_diagram_urls.json"), "utf8")
);

export const CHAPTER = "Molecular Basis of Inheritance";
export const PAPER_ID = "pyq-c12-bio-ch05-molecular-basis-of-inheritance";

// Exact NCERT EduTopic titles seeded in scripts/seedCh05Topics.js
export const T_DNA = "The DNA";
export const T_SEARCH = "The Search for Genetic Material";
export const T_RNA = "RNA World";
export const T_REP = "Replication";
export const T_TRANS = "Transcription";
export const T_CODE = "Genetic Code";
export const T_TL = "Translation";
export const T_LAC = "Regulation of Gene Expression";
export const T_HGP = "Human Genome Project";
export const T_DFP = "DNA Fingerprinting";
export const T_LINK = "Cross-Chapter Linked Questions (Ch. 4 & Ch. 6)";

// Exact EduTopic subtopics seeded in scripts/seedCh05Topics.js
export const S_POLY = "Structure of Polynucleotide Chain & Double Helix";
export const S_CHARG = "Chargaff's Rule & DNA Length Numericals";
export const S_PACK = "Packaging of DNA Helix (Nucleosome, Histones & Chromatin)";
export const S_GRIFF = "Griffith's Transforming Principle & Avery–MacLeod–McCarty";
export const S_HC = "Hershey–Chase Experiment (Bacteriophage)";
export const S_PROP = "Properties of Genetic Material (DNA vs RNA)";
export const S_RNAW = "RNA World Hypothesis, Ribozyme & Splicing";
export const S_SEMI = "Semi-Conservative Proof (Meselson–Stahl & Taylor)";
export const S_FORK = "Replication Machinery, Enzymes & Fork";
export const S_TU = "Transcription Unit & Strands (Template vs Coding)";
export const S_PROK = "Transcription in Prokaryotes";
export const S_EUK = "Eukaryotic RNA Polymerases & hnRNA Processing";
export const S_CODON = "Codon Features, Reading Frames & Calculations";
export const S_MUT = "Mutations (Point, Sickle-Cell & Frameshift)";
export const S_TRNA = "tRNA – The Adapter Molecule";
export const S_CHRG = "Aminoacylation (Charging of tRNA)";
export const S_RIBO = "Ribosomal Steps, Peptide Bond & UTRs";
export const S_OPER = "The Lac Operon & Negative Inducible Control";
export const S_HGP_M = "Goals & Methodologies (ESTs, Sequence Annotation, BAC/YAC)";
export const S_HGP_F = "Salient Features, SNPs & Chromosome Data";
export const S_VNTR = "VNTR, Polymorphism, Procedure & Applications";
export const S_DIS = "Genetic Disorders & Sex Determination (Ch. 4)";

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
  questionCode: `c12-bio-ch05-q${String(num).padStart(2, "0")}`,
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
      "molecular basis of inheritance",
      topic.toLowerCase(),
      subtopic.toLowerCase(),
      ...(extra.kw || []),
    ]),
  ],
  tags: [
    "class12",
    "biology",
    "molecular basis of inheritance",
    "cbse-pyq",
    String(year),
    ...(extra.tags || []),
  ],
  ncertRef: extra.ncertRef || "NCERT Class 12 Biology, Ch. 5",
  ...(extra.img
    ? {
        imageUrl: DIAGRAM_URLS[extra.img],
        imageAlt: extra.alt || "CBSE Class 12 Biology Molecular Basis of Inheritance diagram",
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
  questionCode: `c12-bio-ch05-q${String(num).padStart(2, "0")}`,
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
      "molecular basis of inheritance",
      topic.toLowerCase(),
      subtopic.toLowerCase(),
      ...(extra.kw || []),
    ]),
  ],
  tags: [
    "class12",
    "biology",
    "molecular basis of inheritance",
    "cbse-pyq",
    String(year),
    ...(extra.tags || []),
  ],
  ncertRef: extra.ncertRef || "NCERT Class 12 Biology, Ch. 5",
  ...(extra.img
    ? {
        imageUrl: DIAGRAM_URLS[extra.img],
        imageAlt: extra.alt || "CBSE Class 12 Biology Molecular Basis of Inheritance diagram",
      }
    : {}),
  isPyq: true,
  paperId: PAPER_ID,
});
