import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const DIAGRAM_URLS = JSON.parse(
  fs.readFileSync(path.resolve(__dirname, "../../../scripts/phy_ch01_diagram_urls.json"), "utf8")
);
const bwMapPath = path.resolve(__dirname, "../../../scripts/phy_bw_diagram_urls.json");
export const BW_DIAGRAM_URLS = fs.existsSync(bwMapPath)
  ? JSON.parse(fs.readFileSync(bwMapPath, "utf8"))
  : {};

const resolvePhyDiagrams = (extra = {}) => {
  if (!extra.img) return {};
  const colored = DIAGRAM_URLS[extra.img] || "";
  const bw = extra.answerOnlyDiagram ? "" : (BW_DIAGRAM_URLS[extra.img] || "");
  return {
    imageUrl: bw,
    imageAlt: bw ? (extra.alt || "CBSE Class 12 Physics Electric Charges and Fields diagram (black and white)") : "",
    ...(colored
      ? {
          solutionImageUrl: colored,
          solutionImageAlt: extra.alt || "Annotated solution diagram — Electric Charges and Fields",
        }
      : {}),
  };
};

export const CHAPTER = "Electric Charges and Fields";
export const PAPER_ID = "pyq-c12-phy-ch01-electric-charges-and-fields";

// Exact NCERT EduTopic titles seeded in scripts/seedPhyCh01Topics.js
export const T_CHARGE = "Electric Charge";
export const T_COULOMB = "Coulomb's Law";
export const T_FIELD = "Electric Field";
export const T_FLUX = "Electric Flux";
export const T_DIPOLE = "Electric Dipole";
export const T_GAUSS = "Gauss's Law";
export const T_GAUSS_APP = "Applications of Gauss's Law";
export const T_LINK = "Cross-Chapter Linked Questions (Ch. 2, Ch. 3 & Ch. 4)";
export const T_LEGACY = "Pre-Rationalised Syllabus (Van de Graaff Generator)";

// Exact EduTopic subtopics seeded in scripts/seedPhyCh01Topics.js
export const S_IND = "Conductors, Insulators & Charging by Induction/Contact";
export const S_SHIELD = "Electrostatic Equilibrium & Shielding of Conductors";
export const S_COUL_2 = "Force Between Two Point Charges & Vector Form";
export const S_COUL_N = "Forces Between Multiple Charges (Superposition & Equilibrium)";
export const S_FIELD_PT = "Electric Field Due to Point Charges, Rings & Superposition";
export const S_MOTION = "Motion of Charged Particles in Uniform Electric Field";
export const S_LINES = "Electric Field Lines & Properties";
export const S_FLUX = "Flux Formula, Area Vector & SI Units/Dimensions";
export const S_DIP_E = "Dipole Moment, Axial & Equatorial Electric Field";
export const S_DIP_T = "Dipole in Uniform & Non-Uniform Electric Field (Torque, Work & Potential Energy)";
export const S_GAUSS_LAW = "Statement, Proof & Enclosed Charge Calculations";
export const S_GAUSS_NON = "Non-Uniform Field Flux Through Cube & Cylinder";
export const S_WIRE = "Field Due to Infinitely Long Straight Charged Wire";
export const S_SHEET = "Field Due to Uniformly Charged Infinite Plane Sheet & Parallel Sheets";
export const S_SHELL = "Field Due to Uniformly Charged Thin Spherical Shell & Concentric Shells";
export const S_POT_LINK = "Potential, Potential Energy & Equipotential Links";
export const S_CAP_LINK = "Capacitor, Circuit & Crossed-Field OR Branches";
export const S_VDG = "Van de Graaff Generator (Principle, Working & Limitations)";

export const AR_OPTS = [
  "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
  "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
  "Assertion (A) is true, but Reason (R) is false.",
  "Both Assertion (A) and Reason (R) are false.",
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
  questionCode: `c12-phy-ch01-q${String(num).padStart(2, "0")}`,
  exam: "class12",
  examLabel: "Class 12",
  board: "CBSE",
  subject: "Physics",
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
      "class 12 physics",
      "electric charges and fields",
      topic.toLowerCase(),
      subtopic.toLowerCase(),
      ...(extra.kw || []),
    ]),
  ],
  tags: [
    "class12",
    "physics",
    "electric charges and fields",
    "cbse-pyq",
    String(year),
    ...(extra.set ? [`set-${extra.set}`] : []),
    ...(extra.tags || []),
  ],
  ncertRef: extra.ncertRef || "NCERT Class 12 Physics, Ch. 1",
  ...(Array.isArray(extra.topicParts) && extra.topicParts.length
    ? { topicParts: extra.topicParts }
    : {}),
  ...resolvePhyDiagrams(extra),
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
  questionCode: `c12-phy-ch01-q${String(num).padStart(2, "0")}`,
  exam: "class12",
  examLabel: "Class 12",
  board: "CBSE",
  subject: "Physics",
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
      "class 12 physics",
      "electric charges and fields",
      topic.toLowerCase(),
      subtopic.toLowerCase(),
      ...(extra.kw || []),
    ]),
  ],
  tags: [
    "class12",
    "physics",
    "electric charges and fields",
    "cbse-pyq",
    String(year),
    ...(extra.set ? [`set-${extra.set}`] : []),
    ...(extra.tags || []),
  ],
  ncertRef: extra.ncertRef || "NCERT Class 12 Physics, Ch. 1",
  ...(Array.isArray(extra.topicParts) && extra.topicParts.length
    ? { topicParts: extra.topicParts }
    : {}),
  ...resolvePhyDiagrams(extra),
  isPyq: true,
  paperId: PAPER_ID,
});
