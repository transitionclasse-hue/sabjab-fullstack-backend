import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const urlMapPath = path.resolve(__dirname, "../../../scripts/phy_ch06_diagram_urls.json");
export const DIAGRAM_URLS = fs.existsSync(urlMapPath)
  ? JSON.parse(fs.readFileSync(urlMapPath, "utf8"))
  : {};
const bwMapPath = path.resolve(__dirname, "../../../scripts/phy_ch06_bw_diagram_urls.json");
export const BW_DIAGRAM_URLS = fs.existsSync(bwMapPath)
  ? JSON.parse(fs.readFileSync(bwMapPath, "utf8"))
  : {};

const resolvePhyDiagrams = (extra = {}) => {
  if (!extra.img) return {};
  const colored = DIAGRAM_URLS[extra.img] || "";
  const bw = extra.answerOnlyDiagram ? "" : (BW_DIAGRAM_URLS[extra.img] || "");
  return {
    imageUrl: bw,
    imageAlt: bw ? (extra.alt || "CBSE Class 12 Physics Electromagnetic Induction diagram (black and white)") : "",
    ...(colored
      ? {
          solutionImageUrl: colored,
          solutionImageAlt: extra.alt || "Annotated solution diagram — Electromagnetic Induction",
        }
      : {}),
  };
};

export const CHAPTER = "Electromagnetic Induction";
export const PAPER_ID = "pyq-c12-phy-ch06-electromagnetic-induction";

// Exact NCERT EduTopic titles seeded in scripts/seedPhyCh06Topics.js
export const T_EXP = "The Experiments of Faraday and Henry";
export const T_FLUX = "Magnetic Flux";
export const T_FAR = "Faraday's Law of Induction";
export const T_LENZ = "Lenz's Law and Conservation of Energy";
export const T_MOT = "Motional Electromotive Force";
export const T_IND = "Inductance";
export const T_GEN = "AC Generator";
export const T_LINK = "Cross-Chapter Linked Questions (Ch. 4, 7 & Eddy Currents)";

// Exact EduTopic subtopics seeded in scripts/seedPhyCh06Topics.js
export const S_EXP = "Coil–Magnet & Coil–Coil Experiments";
export const S_FLUX = "Definition, Units & Dot Product (ΦB = B⃗·A⃗ = BA cos θ)";
export const S_FAR_LAW = "Statement, Rate of Change of Flux & Induced Charge";
export const S_FAR_GRAPH = "Time-Varying Fields & Graphical Problems (B–t, Φ–t, I–t)";
export const S_LENZ_DIR = "Direction of Induced Current (Loops, Coils, Magnets & Capacitor Polarity)";
export const S_LENZ_ENERGY = "Conservation of Energy & Cut/Open Ring Cases";
export const S_MOT_ROD = "Straight Conductor / Sliding Arm (ε = Blv, Force & Power)";
export const S_MOT_ROT = "Rotating Rod, Disc & Wheel Spoke (ε = ½Bωl²)";
export const S_MOT_EARTH = "Earth's Magnetic Field (Falling Rods & Aircraft Wings)";
export const S_SELF = "Self-Inductance, Solenoid Formula & Dimensions";
export const S_MUTUAL = "Mutual Inductance (Coaxial Solenoids & Concentric Coils)";
export const S_ENERGY = "Energy Stored in an Inductor & Magnetic Energy Density";
export const S_GEN = "Principle, Construction, Working & Induced EMF (ε = NBAω sin ωt)";
export const S_EDDY = "Eddy Currents & Electromagnetic Damping (Legacy / NCERT Box)";
export const S_TRANS = "Transformers (Step-Up, Step-Down & Energy Losses)";
export const S_AC_LINK = "AC Circuits, Reactance & Magnetic Moment";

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
  questionCode: `c12-phy-ch06-q${String(num).padStart(2, "0")}`,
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
      "electromagnetic induction",
      topic.toLowerCase(),
      subtopic.toLowerCase(),
      ...(extra.kw || []),
    ]),
  ],
  tags: [
    "class12",
    "physics",
    "electromagnetic induction",
    "cbse-pyq",
    String(year),
    ...(extra.set ? [`set-${extra.set}`] : []),
    ...(extra.tags || []),
  ],
  ncertRef: extra.ncertRef || "NCERT Class 12 Physics, Ch. 6",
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
  questionCode: `c12-phy-ch06-q${String(num).padStart(2, "0")}`,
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
      "electromagnetic induction",
      topic.toLowerCase(),
      subtopic.toLowerCase(),
      ...(extra.kw || []),
    ]),
  ],
  tags: [
    "class12",
    "physics",
    "electromagnetic induction",
    "cbse-pyq",
    String(year),
    ...(extra.set ? [`set-${extra.set}`] : []),
    ...(extra.tags || []),
  ],
  ncertRef: extra.ncertRef || "NCERT Class 12 Physics, Ch. 6",
  ...resolvePhyDiagrams(extra),
  isPyq: true,
  paperId: PAPER_ID,
});
