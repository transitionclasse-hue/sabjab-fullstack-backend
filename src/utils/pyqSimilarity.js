/**
 * Sabjab Education — PYQ Repeat & Similarity Detection Engine
 *
 * Uses multi-signal TF-IDF cosine similarity across:
 *   1. Primary question stem (OR cross-chapter branches stripped so Ch. 1 questions
 *      don't falsely match on Ch. 2 Human Reproduction OR options)
 *   2. Answer text (catches differently worded questions testing the same concept)
 *   3. Domain keywords (excluding generic exam/chapter/topic labels)
 *   4. Same-subtopic tie-breaker (only when stem/answer similarity already holds)
 *
 * Classifies matches strictly:
 *   - "repeated" (score >= 0.56 or stemCos >= 0.60): near-identical board question
 *   - "similar"  (score >= 0.34): closely related pattern / concept / calculation
 */

const STOP_WORDS = new Set([
  "a", "an", "the", "of", "in", "on", "at", "to", "for", "with", "by", "from", "into", "onto",
  "is", "are", "was", "were", "be", "been", "being", "as", "it", "its", "this", "that", "these",
  "those", "their", "there", "here", "they", "them", "we", "our", "you", "your", "he", "she",
  "and", "or", "but", "not", "no", "nor", "if", "then", "than", "so", "too", "very", "also",
  "both", "either", "neither", "only", "each", "every", "all", "any", "some", "many", "much",
  "more", "most", "less", "few", "same", "other", "such", "own", "between", "among", "during",
  "before", "after", "above", "below", "under", "over", "about", "through", "without", "within",
  "does", "do", "did", "done", "has", "have", "had", "can", "could", "will", "would", "shall",
  "should", "may", "might", "must", "one", "two", "three", "four", "five", "six", "ten", "per",
  // CBSE boilerplate words
  "question", "questions", "answer", "answers", "following", "given", "below", "above", "study",
  "carefully", "observe", "read", "statement", "statements", "assertion", "reason", "reasons",
  "choose", "select", "correct", "incorrect", "wrong", "right", "true", "false", "option",
  "options", "student", "attempt", "explain", "describe", "mention", "write", "state", "name",
  "list", "define", "give", "brief", "briefly", "detail", "draw", "labelled", "labeled",
  "diagram", "diagrammatic", "schematic", "figure", "figures", "fig", "view", "sectional",
  "show", "showing", "shown", "label", "labels", "part", "parts", "type", "types", "kind",
  "how", "why", "what", "which", "when", "where", "who", "whom", "whose", "whether", "explain",
  "help", "helps", "role", "process", "processes", "form", "formed", "forms", "occur", "occurs",
  "occurring", "take", "takes", "place", "case", "cases", "example", "examples", "mark", "marks",
  "column", "match", "pair", "pairs", "identify", "suitable", "technical", "term", "terms",
  "scientific", "respective", "respectively", "number", "numbers", "minimum", "maximum",
  "characteristic", "characteristics", "feature", "features", "differ", "different",
  "difference", "differences", "distinguish", "compare", "comment", "justify", "suggest",
  "appropriate", "refer", "referred", "called", "known", "human", "plants", "plant", "angiosperm",
  "angiosperms", "flowering", "flower", "flowers", "species", "organism", "organisms",
  "class", "biology", "cbse", "ncert", "board", "pyq", "year", "reproduction", "population",
  "populations", "health",
]);

const STEM_MAP = {
  fertilization: "fertilis",
  fertilisation: "fertilis",
  fertilized: "fertilis",
  fertilised: "fertilis",
  megasporogenesis: "megaspor",
  megaspores: "megaspor",
  megaspore: "megaspor",
  microsporogenesis: "microspor",
  microspores: "microspor",
  microspore: "microspor",
  microsporangium: "microsporang",
  microsporangia: "microsporang",
  embryos: "embryo",
  seeds: "seed",
  ovules: "ovule",
  fruits: "fruit",
  gametes: "gamete",
  pollen: "pollen",
  pollens: "pollen",
  anthers: "anther",
  stigmas: "stigma",
  ovaries: "ovary",
  ovary: "ovary",
  synergids: "synergid",
  antipodals: "antipodal",
  cotyledons: "cotyledon",
  integuments: "integument",
  endosperms: "endosperm",
  contraceptives: "contracept",
  contraception: "contracept",
  contraceptive: "contracept",
  cleistogamous: "cleistogam",
  cleistogamy: "cleistogam",
  chasmogamous: "chasmogam",
  chasmogamy: "chasmogam",
  autogamous: "autogam",
  autogamy: "autogam",
  geitonogamy: "geitonogam",
  xenogamy: "xenogam",
  parthenocarpic: "parthenocarp",
  parthenocarpy: "parthenocarp",
  apomictic: "apomix",
  apomixis: "apomix",
  polyembryony: "polyembryo",
  exalbuminous: "exalbumin",
  albuminous: "albumin",
  perisperm: "perisperm",
  dichogamy: "dichogam",
  vasectomy: "vasectom",
  tubectomy: "tubectom",
  amniocentesis: "amniocent",
  infertility: "infertil",
  infertile: "infertil",
  pyramids: "pyramid",
  mutualism: "mutualis",
  mutualistic: "mutualis",
  commensalism: "commensal",
  parasitism: "parasit",
  parasite: "parasit",
  parasites: "parasit",
  predation: "predat",
  predator: "predat",
  predators: "predat",
  competition: "compet",
  competitive: "compet",
  densities: "density",
  natality: "natality",
  mortality: "mortality",
  immigration: "immigrat",
  emigration: "emigrat",
  logistic: "logistic",
  exponential: "exponent",
  verhulst: "verhulst",
  carrying: "carry",
  capacity: "capac",
  sperm: "sperm",
  sperms: "sperm",
  pollination: "pollinat",
  pollinated: "pollinat",
  pollinating: "pollinat",
  pollinator: "pollinat",
  pollinators: "pollinat",
  wind: "wind",
  water: "water",
  insects: "insect",
  insect: "insect",
  dicot: "dicot",
  dicotyledonous: "dicot",
  monocot: "monocot",
  monocotyledonous: "monocot",
  anatropous: "anatrop",
  monosporic: "monospor",
  double: "double",
  triple: "triple",
  fusion: "fusion",
  syngamy: "syngamy",
  viable: "viable",
  dormancy: "dormant",
  dormant: "dormant",
  emasculation: "emascul",
  bagging: "bagging",
  hybridisation: "hybrid",
  hybridization: "hybrid",
  hybrid: "hybrid",
  hybrids: "hybrid",
  dioecious: "dioecious",
  monoecious: "monoecious",
  incompatibility: "incompat",
  incompatible: "incompat",
  lactational: "lactat",
  amenorrhea: "amenorrh",
  amenorrhoea: "amenorrh",
  iuds: "iud",
  iud: "iud",
  copper: "copper",
  cut: "cut",
  lng: "lng",
  mtp: "mtp",
  sti: "sti",
  stis: "sti",
  std: "sti",
  stds: "sti",
  art: "art",
  ivf: "ivf",
  zift: "zift",
  gift: "gift",
  icsi: "icsi",
  iui: "iui",
};

const normToken = (raw) => {
  const w = raw.replace(/[^a-z0-9]/g, "");
  if (!w || w.length < 2) return "";
  if (/^\d+$/.test(w)) return ""; // skip bare numbers like 200, 360, 520 (avoids spurious numeric matches)
  if (STOP_WORDS.has(w)) return "";
  if (STEM_MAP[w]) return STEM_MAP[w];
  if (w.length > 5 && w.endsWith("ies")) return w.slice(0, -3) + "y";
  if (w.length > 5 && w.endsWith("ing")) return w.slice(0, -3);
  if (w.length > 4 && w.endsWith("ed")) return w.slice(0, -2);
  if (w.length > 4 && w.endsWith("s") && !w.endsWith("ss") && !w.endsWith("us")) return w.slice(0, -1);
  return w;
};

/**
 * Strip cross-chapter OR branch (e.g. Ch. 2 Human Reproduction OR Ch. 3 Reproductive Health
 * printed inside Section E of Ch. 1) so similarity stays focused on the chapter's main question.
 */
export const extractPrimaryStem = (text = "") => {
  const s = String(text || "");
  // Keep only the part before standalone "\nOR\n" or " OR " at start of line
  const parts = s.split(/\n\s*OR\s*\n|\s+Or\s+(?=[A-Z(\[])|\n\s*Or\s+(?=[A-Z(\[])/);
  let primary = parts[0] || s;
  // Clean option A/B markers like "Student to attempt either option (A) or (B):"
  primary = primary
    .replace(/student\s+to\s+attempt\s+either\s+option[^:\n]*:/gi, " ")
    .replace(/read\s+the\s+following\s+statement[^:\n]*:/gi, " ")
    .replace(/\(\d+(?:\s*\+\s*[\d½]+)*\)\s*=\s*\d+/g, " ")
    .replace(/\(a\)\s*|\(b\)\s*|\(c\)\s*|\(d\)\s*|\(e\)\s*|\(i+\)\s*/gi, " ");
  return primary.trim();
};

const extractPrimaryAnswer = (text = "") => {
  const s = String(text || "");
  return s.split(/\s+OR\s+(?:\([a-z0-9ivx]+\)|\[ch\.)/i)[0].trim();
};

const tokenize = (text = "") =>
  String(text || "")
    .toLowerCase()
    .replace(/–|—|-/g, " ")
    .split(/[^a-z0-9]+/)
    .map(normToken)
    .filter(Boolean);

const makeTf = (tokens) => {
  const tf = new Map();
  for (const t of tokens) tf.set(t, (tf.get(t) || 0) + 1);
  return tf;
};

const buildIdf = (tfList) => {
  const N = tfList.length || 1;
  const df = new Map();
  for (const tf of tfList) {
    for (const term of tf.keys()) df.set(term, (df.get(term) || 0) + 1);
  }
  const idf = new Map();
  for (const [term, count] of df.entries()) {
    idf.set(term, Math.log((N + 1) / (count + 1)) + 1);
  }
  return idf;
};

const makeWeightedVec = (tf, idf) => {
  const vec = new Map();
  let normSq = 0;
  for (const [term, count] of tf.entries()) {
    const w = (1 + Math.log(count)) * (idf.get(term) || 1);
    vec.set(term, w);
    normSq += w * w;
  }
  return { vec, norm: Math.sqrt(normSq) || 1 };
};

const cosine = (a, b) => {
  let dot = 0;
  const [small, big] = a.vec.size < b.vec.size ? [a, b] : [b, a];
  for (const [term, w] of small.vec.entries()) {
    const bw = big.vec.get(term);
    if (bw) dot += w * bw;
  }
  return dot / (a.norm * b.norm);
};

const jaccard = (setA, setB) => {
  if (!setA.size || !setB.size) return 0;
  let inter = 0;
  for (const v of setA) if (setB.has(v)) inter += 1;
  return inter / (setA.size + setB.size - inter);
};

/**
 * Compute repeated & similar question clusters within each (exam, subject, chapter).
 * Returns Map<questionCode, { matches: Array<{code, year, marks, score, kind}>, askedYears: string[], repeatCount: number }>
 */
export const computeSimilarClusters = (questions = [], options = {}) => {
  const similarThreshold = options.similarThreshold ?? 0.34;
  const repeatThreshold = options.repeatThreshold ?? 0.58;
  const maxMatches = options.maxMatches ?? 8;

  const groups = new Map();
  for (const q of questions) {
    const code = q.questionCode || q.id;
    if (!code) continue;
    const gKey = [
      String(q.exam || "").toLowerCase(),
      String(q.subject || "").toLowerCase(),
      String(q.chapter || "").toLowerCase(),
    ].join("::");
    if (!groups.has(gKey)) groups.set(gKey, []);
    groups.get(gKey).push(q);
  }

  const results = new Map();

  for (const list of groups.values()) {
    if (list.length < 2) {
      for (const q of list) {
        const code = q.questionCode || q.id;
        const yr = String(q.year || "").trim();
        results.set(code, { matches: [], askedYears: yr ? [yr] : [], repeatCount: yr ? 1 : 0 });
      }
      continue;
    }

    const stemTfs = list.map((q) => makeTf(tokenize(extractPrimaryStem(q.question))));
    const ansTfs = list.map((q) => makeTf(tokenize(extractPrimaryAnswer(q.answer))));
    const stemIdf = buildIdf(stemTfs);
    const ansIdf = buildIdf(ansTfs);

    const prepared = list.map((q, i) => {
      const generic = new Set([
        "class 12 biology",
        "class 10 science",
        String(q.subject || "").toLowerCase(),
        String(q.chapter || "").toLowerCase(),
        String(q.topic || "").toLowerCase(),
        String(q.subtopic || "").toLowerCase(),
      ]);
      const kwTokens = new Set();
      for (const kw of q.keywords || []) {
        const lk = String(kw || "").trim().toLowerCase();
        if (!lk || generic.has(lk)) continue;
        for (const t of tokenize(lk)) kwTokens.add(t);
      }
      return {
        q,
        code: q.questionCode || q.id,
        year: String(q.year || "").trim(),
        marks: Number(q.marks) || 1,
        stemVec: makeWeightedVec(stemTfs[i], stemIdf),
        ansVec: makeWeightedVec(ansTfs[i], ansIdf),
        kwSet: kwTokens,
        subtopic: String(q.subtopic || "").toLowerCase(),
      };
    });

    for (let i = 0; i < prepared.length; i++) {
      const a = prepared[i];
      const matches = [];
      for (let j = 0; j < prepared.length; j++) {
        if (i === j) continue;
        const b = prepared[j];
        const stemCos = cosine(a.stemVec, b.stemVec);
        const ansCos = cosine(a.ansVec, b.ansVec);
        const kwJac = jaccard(a.kwSet, b.kwSet);
        const sameSub = a.subtopic && a.subtopic === b.subtopic;
        const bonus = sameSub && (stemCos >= 0.14 || ansCos >= 0.18) ? 0.06 : 0;
        const score = 0.56 * stemCos + 0.22 * ansCos + 0.16 * kwJac + bonus;
        if (score >= similarThreshold || stemCos >= 0.68) {
          const kind = score >= repeatThreshold || stemCos >= 0.68 ? "repeated" : "similar";
          matches.push({
            code: b.code,
            year: b.year,
            marks: b.marks,
            score: Number(score.toFixed(3)),
            stemCos: Number(stemCos.toFixed(3)),
            ansCos: Number(ansCos.toFixed(3)),
            kind,
          });
        }
      }
      matches.sort((x, y) => {
        if (x.kind !== y.kind) return x.kind === "repeated" ? -1 : 1;
        if (y.score !== x.score) return y.score - x.score;
        return (parseInt(y.year, 10) || 0) - (parseInt(x.year, 10) || 0);
      });
      const capped = matches.slice(0, maxMatches);
      const yearSet = new Set();
      if (a.year) yearSet.add(a.year);
      for (const m of capped) if (m.year) yearSet.add(m.year);
      const askedYears = Array.from(yearSet).sort((x, y) => (parseInt(y, 10) || 0) - (parseInt(x, 10) || 0));
      results.set(a.code, {
        matches: capped,
        askedYears,
        repeatCount: askedYears.length,
      });
    }
  }

  return results;
};
