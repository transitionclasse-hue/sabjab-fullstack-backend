import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const urlMapPath = path.resolve(__dirname, "../../../scripts/phy_ch08_diagram_urls.json");
export const DIAGRAM_URLS = fs.existsSync(urlMapPath)
  ? JSON.parse(fs.readFileSync(urlMapPath, "utf8"))
  : {};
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
    imageAlt: bw ? (extra.alt || "CBSE Class 12 Physics Electromagnetic Waves diagram (black and white)") : "",
    ...(colored
      ? {
          solutionImageUrl: colored,
          solutionImageAlt: extra.alt || "Annotated solution diagram — Electromagnetic Waves",
        }
      : {}),
  };
};

export const CHAPTER = "Electromagnetic Waves";
export const PAPER_ID = "pyq-c12-phy-ch08-electromagnetic-waves";

// Exact NCERT EduTopic titles seeded in scripts/seedPhyCh08Topics.js
export const T_DISP = "Displacement Current";
export const T_EMW = "Electromagnetic Waves";
export const T_SPEC = "Electromagnetic Spectrum";
export const T_LINK = "Cross-Chapter Linked Questions (Ch. 5: Magnetism and Matter)";
export const T_LEGACY = "Pre-Rationalised Syllabus (Communication Systems)";

// Exact EduTopic subtopics seeded in scripts/seedPhyCh08Topics.js
export const S_ID_CONCEPT = "Concept, Formula & Changing Electric Flux (Id = ε₀ dΦE/dt)";
export const S_AMPERE_MAX = "Ampere–Maxwell Law & Consistency Across Capacitor Plates";
export const S_IC_VS_ID = "Conduction vs Displacement Current & Steady-State/AC Capacitors";

export const S_SOURCES = "Sources of EM Waves (Accelerating/Oscillating Charges & Historical Experiments)";
export const S_SPEED = "Nature, Speed (c = 1/√μ₀ε₀, E₀/B₀ = c) & Wave Equation";
export const S_GEOM = "Transverse Field Geometry, Phase & Schematic Sketches";
export const S_ENERGY = "Energy Density, Intensity, Momentum & Radiation Pressure";

export const S_ORDER = "Spectrum Ordering, Wavelength/Frequency Bands & Photon Energy";
export const S_RADIO_MW = "Radio Waves & Microwaves (Production, Radar & Communication)";
export const S_IR = "Infrared Waves (Heat Waves, Greenhouse Effect & Remote Sensing)";
export const S_UV = "Visible Light & Ultraviolet Rays (Ozone Layer, Welding & Sterilisation)";
export const S_X_GAMMA = "X-Rays & Gamma Rays (Production, Radiography, Crystals & Radiotherapy)";
export const S_MIXED_SPEC = "Mixed Spectrum Identification & Comparative Properties";

export const S_SUSC = "Magnetic Susceptibility (Diamagnetic & Paramagnetic Materials)";
export const S_PROP = "Ground, Sky & Space Wave Propagation Modes";
export const S_MOD = "Need for Modulation & Amplitude Modulation (AM)";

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
  questionCode: `c12-phy-ch08-q${String(num).padStart(2, "0")}`,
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
      "electromagnetic waves",
      topic.toLowerCase(),
      subtopic.toLowerCase(),
      ...(extra.kw || []),
    ]),
  ],
  tags: [
    "class12",
    "physics",
    "electromagnetic waves",
    "cbse-pyq",
    String(year),
    ...(extra.set ? [`set-${extra.set}`] : []),
    ...(extra.tags || []),
  ],
  ncertRef: extra.ncertRef || "NCERT Class 12 Physics, Ch. 8",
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
  questionCode: `c12-phy-ch08-q${String(num).padStart(2, "0")}`,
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
      "electromagnetic waves",
      topic.toLowerCase(),
      subtopic.toLowerCase(),
      ...(extra.kw || []),
    ]),
  ],
  tags: [
    "class12",
    "physics",
    "electromagnetic waves",
    "cbse-pyq",
    String(year),
    ...(extra.set ? [`set-${extra.set}`] : []),
    ...(extra.tags || []),
  ],
  ncertRef: extra.ncertRef || "NCERT Class 12 Physics, Ch. 8",
  ...resolvePhyDiagrams(extra),
  isPyq: true,
  paperId: PAPER_ID,
});
