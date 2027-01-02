import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";

const SVG_DIR = path.resolve(process.cwd(), "scripts/diagrams");
const PNG_DIR = "/tmp/sabjab_ch04_diagrams";
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

fs.mkdirSync(SVG_DIR, { recursive: true });
fs.mkdirSync(PNG_DIR, { recursive: true });

const NAVY = "#0F1F44";
const GOLD = "#F5B700";
const BLUE = "#2563EB";
const TEAL = "#0D9488";
const ROSE = "#DC2626";
const EMERALD = "#059669";
const SLATE = "#475569";
const BORDER = "#CBD5E1";

const escXml = (s) => String(s || "").replace(/&(?!amp;|lt;|gt;|quot;|apos;)/g, "&amp;");
const wrap = (w, h, title, body, subtitle = "") => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif">
  <rect width="${w}" height="${h}" rx="18" fill="#F8FAFC"/>
  <rect x="0" y="0" width="${w}" height="52" rx="18" fill="${NAVY}"/>
  <rect x="0" y="34" width="${w}" height="18" fill="${NAVY}"/>
  <text x="24" y="33" fill="#FFFFFF" font-size="16.5" font-weight="700">${escXml(title)}</text>
  <text x="${w - 22}" y="32" fill="${GOLD}" font-size="12.5" font-weight="700" text-anchor="end">SabJab.com</text>
  <defs>
    <marker id="arr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="${NAVY}"/>
    </marker>
    <marker id="arrBlue" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="${BLUE}"/>
    </marker>
  </defs>
  ${body}
  ${subtitle ? `<text x="${w / 2}" y="${h - 14}" fill="${SLATE}" font-size="11.5" text-anchor="middle">${escXml(subtitle)}</text>` : ""}
</svg>`;

const sq = (x, y, s = 32, filled = false, lbl = "", sub = "") => `
  <rect x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s}" rx="3" fill="${filled ? NAVY : "#FFFFFF"}" stroke="${NAVY}" stroke-width="2.4"/>
  ${lbl ? `<text x="${x}" y="${y + 5}" fill="${filled ? "#FFFFFF" : NAVY}" font-size="13" font-weight="800" text-anchor="middle">${escXml(lbl)}</text>` : ""}
  ${sub ? `<text x="${x}" y="${y + s / 2 + 16}" fill="${SLATE}" font-size="12" font-weight="700" text-anchor="middle">${escXml(sub)}</text>` : ""}`;

const ci = (x, y, r = 16, filled = false, lbl = "", sub = "") => `
  <circle cx="${x}" cy="${y}" r="${r}" fill="${filled ? NAVY : "#FFFFFF"}" stroke="${NAVY}" stroke-width="2.4"/>
  ${lbl ? `<text x="${x}" y="${y + 5}" fill="${filled ? "#FFFFFF" : NAVY}" font-size="13" font-weight="800" text-anchor="middle">${escXml(lbl)}</text>` : ""}
  ${sub ? `<text x="${x}" y="${y + r + 16}" fill="${SLATE}" font-size="12" font-weight="700" text-anchor="middle">${escXml(sub)}</text>` : ""}`;

const ln = (x1, y1, x2, y2, w = 2.2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${NAVY}" stroke-width="${w}"/>`;

const drawAutosomalRecessivePedigree = (title, subtitle = "Square = male, Circle = female, Filled = affected") => wrap(
  560, 320, title,
  `
  <!-- Gen I -->
  ${sq(240, 96, 32, false)} ${ln(256, 96, 304, 96)} ${ci(320, 96, 16, false)}
  ${ln(280, 96, 280, 134)}
  ${ln(90, 134, 470, 134)}
  <!-- Gen II -->
  ${ln(90, 134, 90, 158)} ${sq(90, 174, 32, false)}
  ${ln(180, 134, 180, 158)} ${sq(180, 174, 32, true)}
  ${ln(260, 134, 260, 158)} ${sq(260, 174, 32, false)} ${ln(276, 174, 314, 174)} ${ci(330, 174, 16, false)}
  ${ln(390, 134, 390, 158)} ${ci(390, 174, 16, true)}
  ${ln(470, 134, 470, 158)} ${sq(470, 174, 32, false)}
  <!-- Gen III -->
  ${ln(295, 174, 295, 214)} ${ln(225, 214, 365, 214)}
  ${ln(225, 214, 225, 238)} ${sq(225, 254, 32, true)}
  ${ln(295, 214, 295, 238)} ${ci(295, 254, 16, false)}
  ${ln(365, 214, 365, 238)} ${ci(365, 254, 16, false)}`,
  subtitle
);

const drawXLinkedPedigree = (title, subtitle = "Square = male, Circle = female, Filled = affected") => wrap(
  520, 310, title,
  `
  ${sq(210, 96, 32, false)} ${ln(226, 96, 294, 96)} ${ci(310, 96, 16, false)}
  ${ln(260, 96, 260, 134)} ${ln(160, 134, 360, 134)}
  ${ln(160, 134, 160, 158)} ${sq(160, 174, 32, true)}
  ${ln(360, 134, 360, 158)} ${ci(360, 174, 16, false)} ${ln(376, 174, 414, 174)} ${sq(430, 174, 32, false)}
  ${ln(395, 174, 395, 238)} ${sq(395, 254, 32, true)}`,
  subtitle
);

const drawHoneyBee = (title, showC = true) => wrap(
  660, 340, title,
  `
  <rect x="82" y="76" width="186" height="52" rx="10" fill="#EFF6FF" stroke="${BLUE}" stroke-width="2.2"/>
  <text x="175" y="99" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="middle">Female (Queen)</text>
  <text x="175" y="117" fill="${SLATE}" font-size="12" font-weight="700" text-anchor="middle">32 chromosomes (2n)</text>

  <rect x="392" y="76" width="186" height="52" rx="10" fill="#FEF3C7" stroke="${GOLD}" stroke-width="2.2"/>
  <text x="485" y="99" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="middle">Male (Drone)</text>
  <text x="485" y="117" fill="${SLATE}" font-size="12" font-weight="700" text-anchor="middle">16 chromosomes (n)</text>

  <!-- Arrows A and B to gametes -->
  <line x1="175" y1="128" x2="175" y2="178" stroke="${NAVY}" stroke-width="2.4" marker-end="url(#arr)"/>
  <circle cx="132" cy="153" r="15" fill="#FEF3C7" stroke="${GOLD}" stroke-width="2.2"/>
  <text x="132" y="158" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="middle">A</text>

  <line x1="485" y1="128" x2="485" y2="178" stroke="${NAVY}" stroke-width="2.4" marker-end="url(#arr)"/>
  <circle cx="528" cy="153" r="15" fill="#FEF3C7" stroke="${GOLD}" stroke-width="2.2"/>
  <text x="528" y="158" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="middle">B</text>

  <rect x="108" y="182" width="134" height="36" rx="8" fill="#FFFFFF" stroke="${BORDER}" stroke-width="2"/>
  <text x="175" y="205" fill="${NAVY}" font-size="13" font-weight="700" text-anchor="middle">Eggs (n = 16)</text>

  <rect x="418" y="182" width="134" height="36" rx="8" fill="#FFFFFF" stroke="${BORDER}" stroke-width="2"/>
  <text x="485" y="205" fill="${NAVY}" font-size="13" font-weight="700" text-anchor="middle">Sperms (n = 16)</text>

  <!-- Process C (unfertilised) -->
  <line x1="150" y1="218" x2="150" y2="264" stroke="${BLUE}" stroke-width="2.4" marker-end="url(#arrBlue)"/>
  ${showC ? `<circle cx="114" cy="242" r="15" fill="#DBEAFE" stroke="${BLUE}" stroke-width="2.2"/>
  <text x="114" y="247" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="middle">C</text>` : ""}

  <!-- Fertilisation -->
  <line x1="216" y1="218" x2="365" y2="264" stroke="${NAVY}" stroke-width="2.4" marker-end="url(#arr)"/>
  <line x1="485" y1="218" x2="405" y2="264" stroke="${NAVY}" stroke-width="2.4" marker-end="url(#arr)"/>
  <text x="342" y="240" fill="${EMERALD}" font-size="12" font-weight="800" text-anchor="middle">Fertilisation</text>

  <rect x="70" y="268" width="166" height="44" rx="10" fill="#FEF3C7" stroke="${GOLD}" stroke-width="2.2"/>
  <text x="153" y="290" fill="${NAVY}" font-size="13" font-weight="800" text-anchor="middle">Male honey bee</text>
  <text x="153" y="305" fill="${SLATE}" font-size="11.5" font-weight="700" text-anchor="middle">(16 chromosomes)</text>

  <rect x="304" y="268" width="196" height="44" rx="10" fill="#DCFCE7" stroke="${EMERALD}" stroke-width="2.2"/>
  <text x="402" y="290" fill="${NAVY}" font-size="13" font-weight="800" text-anchor="middle">Female honey bee</text>
  <text x="402" y="305" fill="${SLATE}" font-size="11.5" font-weight="700" text-anchor="middle">(32 chromosomes)</text>`
);

const drawNonDisjunctionCross = (title, p1, p2, g1, g2, g3, g4, pair1Idx, pair2Idx) => {
  // pair1Idx = [leftIdx, rightIdx] (0..3)
  const xs = [120, 260, 420, 560];
  const gLabels = [g1, g2, g3, g4];
  const off1X = 210;
  const off2X = 470;
  const lines = `
    <line x1="${xs[pair1Idx[0]]}" y1="184" x2="${off1X}" y2="236" stroke="${BLUE}" stroke-width="2.4"/>
    <line x1="${xs[pair1Idx[1]]}" y1="184" x2="${off1X}" y2="236" stroke="${BLUE}" stroke-width="2.4"/>
    <line x1="${xs[pair2Idx[0]]}" y1="184" x2="${off2X}" y2="236" stroke="${ROSE}" stroke-width="2.4"/>
    <line x1="${xs[pair2Idx[1]]}" y1="184" x2="${off2X}" y2="236" stroke="${ROSE}" stroke-width="2.4"/>`;
  return wrap(
    680, 318, title,
    `
    <text x="190" y="96" fill="${NAVY}" font-size="15" font-weight="800" text-anchor="middle">${escXml(p1)}</text>
    <text x="340" y="96" fill="${ROSE}" font-size="18" font-weight="800" text-anchor="middle">×</text>
    <text x="490" y="96" fill="${NAVY}" font-size="15" font-weight="800" text-anchor="middle">${escXml(p2)}</text>
    <line x1="175" y1="108" x2="120" y2="146" stroke="${NAVY}" stroke-width="2"/>
    <line x1="205" y1="108" x2="260" y2="146" stroke="${NAVY}" stroke-width="2"/>
    <line x1="475" y1="108" x2="420" y2="146" stroke="${NAVY}" stroke-width="2"/>
    <line x1="505" y1="108" x2="560" y2="146" stroke="${NAVY}" stroke-width="2"/>
    ${gLabels.map((gl, i) => `
      <rect x="${xs[i] - 54}" y="148" width="108" height="36" rx="8" fill="#FFFFFF" stroke="${BORDER}" stroke-width="2"/>
      <text x="${xs[i]}" y="171" fill="${NAVY}" font-size="13.5" font-weight="800" text-anchor="middle">${escXml(gl)}</text>`).join("")}
    ${lines}
    <rect x="${off1X - 58}" y="236" width="116" height="40" rx="10" fill="#DBEAFE" stroke="${BLUE}" stroke-width="2.2"/>
    <text x="${off1X}" y="262" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="middle">Offspring ‘1’</text>
    <rect x="${off2X - 58}" y="236" width="116" height="40" rx="10" fill="#FEE2E2" stroke="${ROSE}" stroke-width="2.2"/>
    <text x="${off2X}" y="262" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="middle">Offspring ‘2’</text>`,
    "Identify chromosomal abnormalities ‘1’ and ‘2’ formed by the linked gametes"
  );
};

const DIAGRAMS = {
  "c12-bio-ch04-q01-meiosis-alignment": wrap(
    720, 350, "Two Arrangements of Homologous Chromosomes at Metaphase I",
    `
    <rect x="30" y="72" width="315" height="238" rx="14" fill="#FFFFFF" stroke="${BORDER}" stroke-width="2"/>
    <text x="187" y="96" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="middle">Possibility 1</text>
    <circle cx="187" cy="148" r="38" fill="#EFF6FF" stroke="${BLUE}" stroke-width="2"/>
    <text x="172" y="142" fill="${NAVY}" font-size="12" font-weight="800">A</text><text x="197" y="142" fill="${ROSE}" font-size="12" font-weight="800">a</text>
    <text x="172" y="164" fill="${EMERALD}" font-size="12" font-weight="800">B</text><text x="197" y="164" fill="#7C3AED" font-size="12" font-weight="800">b</text>
    <line x1="168" y1="184" x2="115" y2="218" stroke="${NAVY}" stroke-width="2" marker-end="url(#arr)"/>
    <line x1="206" y1="184" x2="259" y2="218" stroke="${NAVY}" stroke-width="2" marker-end="url(#arr)"/>
    <rect x="64" y="222" width="102" height="32" rx="7" fill="#DBEAFE" stroke="${BLUE}" stroke-width="1.8"/>
    <text x="115" y="243" fill="${NAVY}" font-size="12.5" font-weight="800" text-anchor="middle">A + B</text>
    <rect x="208" y="222" width="102" height="32" rx="7" fill="#FEE2E2" stroke="${ROSE}" stroke-width="1.8"/>
    <text x="259" y="243" fill="${NAVY}" font-size="12.5" font-weight="800" text-anchor="middle">a + b</text>
    <text x="115" y="280" fill="${SLATE}" font-size="11.5" font-weight="700" text-anchor="middle">Gametes: A, B</text>
    <text x="259" y="280" fill="${SLATE}" font-size="11.5" font-weight="700" text-anchor="middle">Gametes: a, b</text>

    <rect x="375" y="72" width="315" height="238" rx="14" fill="#FFFFFF" stroke="${BORDER}" stroke-width="2"/>
    <text x="532" y="96" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="middle">Possibility 2</text>
    <circle cx="532" cy="148" r="38" fill="#EFF6FF" stroke="${BLUE}" stroke-width="2"/>
    <text x="517" y="142" fill="${NAVY}" font-size="12" font-weight="800">A</text><text x="542" y="142" fill="${ROSE}" font-size="12" font-weight="800">a</text>
    <text x="517" y="164" fill="#7C3AED" font-size="12" font-weight="800">b</text><text x="542" y="164" fill="${EMERALD}" font-size="12" font-weight="800">B</text>
    <line x1="513" y1="184" x2="460" y2="218" stroke="${NAVY}" stroke-width="2" marker-end="url(#arr)"/>
    <line x1="551" y1="184" x2="604" y2="218" stroke="${NAVY}" stroke-width="2" marker-end="url(#arr)"/>
    <rect x="409" y="222" width="102" height="32" rx="7" fill="#EDE9FE" stroke="#7C3AED" stroke-width="1.8"/>
    <text x="460" y="243" fill="${NAVY}" font-size="12.5" font-weight="800" text-anchor="middle">A + b</text>
    <rect x="553" y="222" width="102" height="32" rx="7" fill="#DCFCE7" stroke="${EMERALD}" stroke-width="1.8"/>
    <text x="604" y="243" fill="${NAVY}" font-size="12.5" font-weight="800" text-anchor="middle">a + B</text>
    <text x="460" y="280" fill="${SLATE}" font-size="11.5" font-weight="700" text-anchor="middle">Gametes: A, b</text>
    <text x="604" y="280" fill="${SLATE}" font-size="11.5" font-weight="700" text-anchor="middle">Gametes: a, B</text>`,
    "Two equally probable metaphase I chromosome orientations producing 4 gamete combinations"
  ),

  // Q5: Accurate X-linked recessive pedigree (Queen Victoria pattern — no affected daughter from unaffected father!)
  "c12-bio-ch04-q05-xlinked-pedigree": wrap(
    540, 320, "Family Pedigree Chart — Identify the Disorder",
    `
    ${ci(220, 96, 16, false)} ${ln(236, 96, 304, 96)} ${sq(320, 96, 32, false)}
    ${ln(270, 96, 270, 134)} ${ln(110, 134, 430, 134)}
    ${ln(110, 134, 110, 158)} ${sq(110, 174, 32, true)}
    ${ln(210, 134, 210, 158)} ${sq(210, 174, 32, false)}
    ${ln(310, 134, 310, 158)} ${ci(310, 174, 16, false)} ${ln(326, 174, 364, 174)} ${sq(380, 174, 32, false)}
    ${ln(430, 134, 430, 158)} ${ci(430, 174, 16, false)}
    ${ln(345, 174, 345, 216)} ${ln(295, 216, 395, 216)}
    ${ln(295, 216, 295, 238)} ${sq(295, 254, 32, true)}
    ${ln(395, 216, 395, 238)} ${ci(395, 254, 16, false)}`,
    "Only males are affected across generations, transmitted through unaffected daughters"
  ),

  "c12-bio-ch04-q17-consanguineous-symbol": wrap(
    460, 200, "Standard Human Pedigree Symbol",
    `
    <rect x="90" y="76" width="280" height="88" rx="14" fill="#FFFFFF" stroke="${BORDER}" stroke-width="2"/>
    ${ci(182, 120, 24, false)}
    <line x1="206" y1="113" x2="262" y2="113" stroke="${NAVY}" stroke-width="3.2"/>
    <line x1="206" y1="127" x2="262" y2="127" stroke="${NAVY}" stroke-width="3.2"/>
    ${sq(286, 120, 48, false)}`,
    "Identify the relationship represented by the double horizontal line"
  ),

  "c12-bio-ch04-q23-xlinked-pedigree": drawXLinkedPedigree("Pedigree Chart — Inheritance Pattern"),

  "c12-bio-ch04-q28-dominant-pedigree": wrap(
    620, 320, "Pedigree Chart — Generation I Genotypes",
    `
    <text x="580" y="100" fill="${SLATE}" font-size="11.5" font-weight="700" text-anchor="end">Gen I</text>
    <text x="580" y="178" fill="${SLATE}" font-size="11.5" font-weight="700" text-anchor="end">Gen II</text>
    <text x="580" y="258" fill="${SLATE}" font-size="11.5" font-weight="700" text-anchor="end">Gen III</text>
    ${ci(210, 96, 16, true)} ${ln(226, 96, 294, 96)} ${sq(310, 96, 32, false)}
    ${ln(260, 96, 260, 134)} ${ln(160, 134, 360, 134)}
    ${ln(160, 134, 160, 158)} ${ci(160, 174, 16, true)} ${ln(176, 174, 214, 174)} ${sq(230, 174, 32, false)}
    ${ln(360, 134, 360, 158)} ${sq(360, 174, 32, true)} ${ln(376, 174, 414, 174)} ${ci(430, 174, 16, false)}
    ${ln(195, 174, 195, 216)} ${ln(90, 216, 270, 216)}
    ${ln(90, 216, 90, 238)} ${ci(90, 254, 15, false)}
    ${ln(150, 216, 150, 238)} ${ci(150, 254, 15, false)}
    ${ln(210, 216, 210, 238)} ${ci(210, 254, 15, false)}
    ${ln(270, 216, 270, 238)} ${ci(270, 254, 15, true)}
    ${ln(395, 174, 395, 216)} ${ln(330, 216, 510, 216)}
    ${ln(330, 216, 330, 238)} ${sq(330, 254, 30, true)}
    ${ln(390, 216, 390, 238)} ${ci(390, 254, 15, true)}
    ${ln(450, 216, 450, 238)} ${sq(450, 254, 30, false)}
    ${ln(510, 216, 510, 238)} ${ci(510, 254, 15, false)}`
  ),

  "c12-bio-ch04-q32-pedigree-question-mark": wrap(
    560, 325, "Pedigree Chart — Genotype of Indicated Member (?)",
    `
    ${sq(240, 96, 32, false)} ${ln(256, 96, 304, 96)} ${ci(320, 96, 16, false)}
    ${ln(280, 96, 280, 134)} ${ln(90, 134, 470, 134)}
    ${ln(90, 134, 90, 158)} ${sq(90, 174, 32, false)}
    ${ln(180, 134, 180, 158)} ${sq(180, 174, 32, true)}
    ${ln(260, 134, 260, 158)} ${sq(260, 174, 32, false)} ${ln(276, 174, 314, 174)} ${ci(330, 174, 16, false)}
    ${ln(390, 134, 390, 158)} ${ci(390, 174, 16, true, "", "?")}
    ${ln(470, 134, 470, 158)} ${sq(470, 174, 32, false)}
    ${ln(295, 174, 295, 214)} ${ln(225, 214, 365, 214)}
    ${ln(225, 214, 225, 238)} ${sq(225, 254, 32, true)}
    ${ln(295, 214, 295, 238)} ${ci(295, 254, 16, false)}
    ${ln(365, 214, 365, 238)} ${ci(365, 254, 16, false)}`,
    "Identify the genotype of the affected female indicated by ‘?’"
  ),

  "c12-bio-ch04-q35-myotonic-pedigree": wrap(
    560, 320, "Pedigree of Myotonic Dystrophy",
    `
    ${ci(240, 96, 16, true)} ${ln(256, 96, 304, 96)} ${sq(320, 96, 32, false)}
    ${ln(280, 96, 280, 134)} ${ln(110, 134, 410, 134)}
    ${ln(110, 134, 110, 158)} ${ci(110, 174, 16, false)}
    ${ln(200, 134, 200, 158)} ${sq(200, 174, 32, true)}
    ${ln(290, 134, 290, 158)} ${sq(290, 174, 32, false)} ${ln(306, 174, 344, 174)} ${ci(360, 174, 16, false)}
    ${ln(410, 134, 410, 158)} ${ci(410, 174, 16, true)} ${ln(426, 174, 464, 174)} ${sq(480, 174, 32, false)}
    ${ln(325, 174, 325, 214)} ${ln(265, 214, 385, 214)}
    ${ln(265, 214, 265, 238)} ${ci(265, 254, 15, false)}
    ${ln(325, 214, 325, 238)} ${ci(325, 254, 15, false)}
    ${ln(385, 214, 385, 238)} ${sq(385, 254, 30, false)}
    ${ln(445, 174, 445, 214)} ${ln(415, 214, 515, 214)}
    ${ln(415, 214, 415, 238)} ${sq(415, 254, 30, false)}
    ${ln(465, 214, 465, 238)} ${ci(465, 254, 15, true)}
    ${ln(515, 214, 515, 238)} ${sq(515, 254, 30, false)}`
  ),

  "c12-bio-ch04-q37-sickle-cell-pedigree": drawAutosomalRecessivePedigree("Pedigree Chart — Sickle-Cell Anaemia"),

  "c12-bio-ch04-q40-carrier-cross": wrap(
    640, 260, "Inheritance Cross — Identify the Pattern",
    `
    <rect x="130" y="78" width="144" height="48" rx="10" fill="#EFF6FF" stroke="${BLUE}" stroke-width="2"/>
    <text x="202" y="99" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="middle">XY</text>
    <text x="202" y="117" fill="${SLATE}" font-size="11.5" font-weight="600" text-anchor="middle">(Normal man)</text>
    ${ln(274, 102, 366, 102)}
    <rect x="366" y="78" width="144" height="48" rx="10" fill="#FEF3C7" stroke="${GOLD}" stroke-width="2"/>
    <text x="438" y="99" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="middle">XXᶜ</text>
    <text x="438" y="117" fill="${SLATE}" font-size="11.5" font-weight="600" text-anchor="middle">(Carrier woman)</text>
    ${ln(320, 102, 320, 148)} ${ln(95, 148, 545, 148)}
    ${[
      [95, "XXᶜ", "Carrier daughter", "#FEF3C7", GOLD],
      [245, "XX", "Normal daughter", "#DCFCE7", EMERALD],
      [395, "XY", "Normal son", "#DCFCE7", EMERALD],
      [545, "XᶜY", "Affected son", "#FEE2E2", ROSE],
    ].map(([cx, g, d, bg, st]) => `
      <line x1="${cx}" y1="148" x2="${cx}" y2="178" stroke="${NAVY}" stroke-width="2" marker-end="url(#arr)"/>
      <rect x="${cx - 64}" y="182" width="128" height="48" rx="10" fill="${bg}" stroke="${st}" stroke-width="2"/>
      <text x="${cx}" y="203" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="middle">${g}</text>
      <text x="${cx}" y="220" fill="${SLATE}" font-size="11" font-weight="700" text-anchor="middle">${d}</text>`).join("")}`
  ),

  "c12-bio-ch04-q51-pedigree-symbols-abcd": wrap(
    640, 260, "Human Pedigree Symbols — Mating Between Relatives",
    `
    ${[
      [40, 80, "A", `<line x1="150" y1="118" x2="210" y2="118" stroke="${NAVY}" stroke-width="2.6"/>`],
      [330, 80, "B", `<line x1="440" y1="112" x2="500" y2="112" stroke="${NAVY}" stroke-width="2.6"/><line x1="470" y1="112" x2="470" y2="128" stroke="${NAVY}" stroke-width="2.2"/><circle cx="470" cy="136" r="7.5" fill="#E2E8F0" stroke="${NAVY}" stroke-width="2"/>`],
      [40, 174, "C", `<line x1="150" y1="212" x2="210" y2="212" stroke="${NAVY}" stroke-width="2.6"/><rect x="200" y="198" width="28" height="28" fill="#CBD5E1" stroke="${NAVY}" stroke-width="2"/>`],
      [330, 174, "D", `<line x1="440" y1="206" x2="500" y2="206" stroke="${NAVY}" stroke-width="2.8"/><line x1="440" y1="218" x2="500" y2="218" stroke="${NAVY}" stroke-width="2.8"/>`],
    ].map(([bx, by, lbl, mid]) => `
      <rect x="${bx}" y="${by}" width="270" height="72" rx="12" fill="#FFFFFF" stroke="${BORDER}" stroke-width="2"/>
      <circle cx="${bx + 32}" cy="${by + 36}" r="15" fill="#EFF6FF" stroke="${BLUE}" stroke-width="2"/>
      <text x="${bx + 32}" y="${by + 41}" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="middle">${lbl}</text>
      <circle cx="${bx + 94}" cy="${by + 38}" r="15" fill="#FFFFFF" stroke="${NAVY}" stroke-width="2.4"/>
      ${mid}
      ${lbl === "C" ? "" : `<rect x="${bx + 170}" y="${by + 23}" width="30" height="30" rx="2" fill="#FFFFFF" stroke="${NAVY}" stroke-width="2.4"/>`}`).join("")}`
  ),

  "c12-bio-ch04-q58-xlinked-pedigree": drawXLinkedPedigree("Pedigree Chart — Identify Category of Disorder"),

  "c12-bio-ch04-q64-autosomal-recessive": drawAutosomalRecessivePedigree("Pedigree Chart — Identify Nature of Trait"),

  // Missing pedigree reconstructed for Q70–Q73 (X-linked recessive matching B carrier, D affected female, C, H)
  "c12-bio-ch04-q70-73-pedigree": wrap(
    600, 320, "Family Pedigree Chart (Individuals A–H)",
    `
    ${sq(220, 94, 32, true, "A")} ${ln(236, 94, 314, 94)} ${ci(330, 94, 16, false, "B")}
    ${ln(275, 94, 275, 134)} ${ln(110, 134, 430, 134)}
    ${ln(110, 134, 110, 158)} ${sq(110, 174, 32, false, "C")}
    ${ln(210, 134, 210, 158)} ${ci(210, 174, 16, true, "D")}
    ${ln(310, 134, 310, 158)} ${ci(310, 174, 16, false, "E")} ${ln(326, 174, 374, 174)} ${sq(390, 174, 32, false, "G")}
    ${ln(430, 134, 430, 158)} ${sq(430, 174, 32, true, "F")}
    ${ln(350, 174, 350, 236)} ${sq(350, 252, 32, true, "H")}`,
    "Reference pedigree chart for Q70–Q73 (filled = affected, open = unaffected)"
  ),

  "c12-bio-ch04-q91-honeybee": drawHoneyBee("Sex Determination in Honey Bee — A, B & C", true),

  "c12-bio-ch04-q92-morgan-crosses": wrap(
    660, 318, "Morgan's Dihybrid Crosses in Drosophila (X Chromosome)",
    `
    <rect x="30" y="72" width="600" height="96" rx="12" fill="#FFFFFF" stroke="${BORDER}" stroke-width="2"/>
    <text x="52" y="96" fill="${NAVY}" font-size="13.5" font-weight="800">Cross A (yellow, white)</text>
    <rect x="64" y="112" width="210" height="16" rx="4" fill="#DBEAFE" stroke="${BLUE}" stroke-width="2"/>
    <rect x="86" y="112" width="12" height="16" fill="${GOLD}"/><text x="92" y="144" fill="${NAVY}" font-size="12" font-weight="800" text-anchor="middle">y</text>
    <rect x="108" y="112" width="12" height="16" fill="${ROSE}"/><text x="114" y="144" fill="${NAVY}" font-size="12" font-weight="800" text-anchor="middle">w</text>
    <text x="330" y="125" fill="${SLATE}" font-size="18" font-weight="800" text-anchor="middle">×</text>
    <rect x="380" y="112" width="210" height="16" rx="4" fill="#E2E8F0" stroke="${NAVY}" stroke-width="2"/>
    <rect x="402" y="112" width="12" height="16" fill="${EMERALD}"/><text x="408" y="144" fill="${NAVY}" font-size="12" font-weight="800" text-anchor="middle">y⁺</text>
    <rect x="424" y="112" width="12" height="16" fill="${TEAL}"/><text x="430" y="144" fill="${NAVY}" font-size="12" font-weight="800" text-anchor="middle">w⁺</text>
    <text x="520" y="96" fill="${SLATE}" font-size="12" font-weight="700" text-anchor="middle">Wild type</text>

    <rect x="30" y="182" width="600" height="96" rx="12" fill="#FFFFFF" stroke="${BORDER}" stroke-width="2"/>
    <text x="52" y="206" fill="${NAVY}" font-size="13.5" font-weight="800">Cross B (white, miniature)</text>
    <rect x="64" y="222" width="210" height="16" rx="4" fill="#DBEAFE" stroke="${BLUE}" stroke-width="2"/>
    <rect x="92" y="222" width="12" height="16" fill="${ROSE}"/><text x="98" y="254" fill="${NAVY}" font-size="12" font-weight="800" text-anchor="middle">w</text>
    <rect x="206" y="222" width="12" height="16" fill="#7C3AED"/><text x="212" y="254" fill="${NAVY}" font-size="12" font-weight="800" text-anchor="middle">m</text>
    <text x="330" y="235" fill="${SLATE}" font-size="18" font-weight="800" text-anchor="middle">×</text>
    <rect x="380" y="222" width="210" height="16" rx="4" fill="#E2E8F0" stroke="${NAVY}" stroke-width="2"/>
    <rect x="408" y="222" width="12" height="16" fill="${TEAL}"/><text x="414" y="254" fill="${NAVY}" font-size="12" font-weight="800" text-anchor="middle">w⁺</text>
    <rect x="522" y="222" width="12" height="16" fill="${EMERALD}"/><text x="528" y="254" fill="${NAVY}" font-size="12" font-weight="800" text-anchor="middle">m⁺</text>
    <text x="520" y="206" fill="${SLATE}" font-size="12" font-weight="700" text-anchor="middle">Wild type</text>`,
    "Compare relative distance between gene pairs (y, w) and (w, m) on the X chromosome"
  ),

  "c12-bio-ch04-q93-nondisjunction": drawNonDisjunctionCross(
    "Non-Disjunction Cross — Offsprings ‘1’ and ‘2’",
    "44 + XY", "44 + XX", "22 + XY", "22 + 0", "22 + X", "22 + X",
    [0, 2], [1, 3]
  ),

  "c12-bio-ch04-q94-blood-pedigree": wrap(
    600, 325, "Blood Group Inheritance Pedigree (Individuals 1–9)",
    `
    <text x="48" y="100" fill="${SLATE}" font-size="11.5" font-weight="700">Parents</text>
    <text x="48" y="178" fill="${SLATE}" font-size="11.5" font-weight="700">Gen I</text>
    <text x="48" y="258" fill="${SLATE}" font-size="11.5" font-weight="700">Gen II</text>
    ${sq(240, 96, 34, false, "B", "1")} ${ln(257, 96, 333, 96)} ${ci(350, 96, 17, false, "A", "2")}
    ${ln(295, 96, 295, 134)} ${ln(140, 134, 490, 134)}
    ${ln(140, 134, 140, 157)} ${ci(140, 174, 17, false, "B", "3")} ${ln(157, 174, 213, 174)} ${sq(230, 174, 34, false, "A", "4")}
    ${ln(320, 134, 320, 157)} ${sq(320, 174, 34, false, "AB", "5")}
    ${ln(405, 134, 405, 157)} ${ci(405, 174, 17, false, "B", "6")}
    ${ln(490, 134, 490, 157)} ${sq(490, 174, 34, false, "A", "7")}
    ${ln(185, 174, 185, 216)} ${ln(145, 216, 225, 216)}
    ${ln(145, 216, 145, 237)} ${ci(145, 254, 17, false, "O", "8")}
    ${ln(225, 216, 225, 237)} ${sq(225, 254, 34, false, "B", "9")}`
  ),

  "c12-bio-ch04-q95-two-crosses": wrap(
    680, 350, "Two Non-Disjunction Crosses — Offspring 1 & 2",
    `
    <text x="340" y="76" fill="${BLUE}" font-size="13.5" font-weight="800" text-anchor="middle">Cross I</text>
    <text x="210" y="96" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="middle">44 + XX</text>
    <text x="340" y="96" fill="${ROSE}" font-size="16" font-weight="800" text-anchor="middle">×</text>
    <text x="470" y="96" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="middle">44 + XY</text>
    <text x="130" y="130" fill="${NAVY}" font-size="13" font-weight="700" text-anchor="middle">23 + X</text>
    <text x="260" y="130" fill="${NAVY}" font-size="13" font-weight="700" text-anchor="middle">21 + X</text>
    <text x="420" y="130" fill="${NAVY}" font-size="13" font-weight="700" text-anchor="middle">22 + X</text>
    <text x="550" y="130" fill="${NAVY}" font-size="13" font-weight="700" text-anchor="middle">22 + Y</text>
    <path d="M 130 138 L 130 162 L 420 162 L 420 138" fill="none" stroke="${BLUE}" stroke-width="2.4"/>
    <rect x="215" y="164" width="120" height="28" rx="7" fill="#DBEAFE" stroke="${BLUE}" stroke-width="1.8"/>
    <text x="275" y="182" fill="${NAVY}" font-size="12.5" font-weight="800" text-anchor="middle">Offspring 1</text>

    <line x1="60" y1="206" x2="620" y2="206" stroke="${BORDER}" stroke-dasharray="6,4" stroke-width="1.6"/>
    <text x="340" y="226" fill="${ROSE}" font-size="13.5" font-weight="800" text-anchor="middle">Cross II</text>
    <text x="210" y="246" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="middle">44 + XX</text>
    <text x="340" y="246" fill="${ROSE}" font-size="16" font-weight="800" text-anchor="middle">×</text>
    <text x="470" y="246" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="middle">44 + XY</text>
    <text x="130" y="280" fill="${NAVY}" font-size="13" font-weight="700" text-anchor="middle">22 + XX</text>
    <text x="260" y="280" fill="${NAVY}" font-size="13" font-weight="700" text-anchor="middle">22 + 0</text>
    <text x="420" y="280" fill="${NAVY}" font-size="13" font-weight="700" text-anchor="middle">22 + X</text>
    <text x="550" y="280" fill="${NAVY}" font-size="13" font-weight="700" text-anchor="middle">22 + Y</text>
    <path d="M 260 288 L 260 310 L 420 310 L 420 288" fill="none" stroke="${ROSE}" stroke-width="2.4"/>
    <rect x="280" y="312" width="120" height="28" rx="7" fill="#FEE2E2" stroke="${ROSE}" stroke-width="1.8"/>
    <text x="340" y="330" fill="${NAVY}" font-size="12.5" font-weight="800" text-anchor="middle">Offspring 2</text>`
  ),

  "c12-bio-ch04-q96-myotonic-abcd": wrap(
    640, 320, "Myotonic Dystrophy Pedigree — A, B, C & D",
    `
    <text x="52" y="100" fill="${SLATE}" font-size="11.5" font-weight="700">Parents</text>
    <text x="52" y="178" fill="${SLATE}" font-size="11.5" font-weight="700">Gen I</text>
    <text x="52" y="256" fill="${SLATE}" font-size="11.5" font-weight="700">Gen II</text>
    ${ci(270, 96, 16, true, "A")} ${ln(286, 96, 334, 96)} ${sq(350, 96, 32, false, "B")}
    ${ln(310, 96, 310, 134)} ${ln(160, 134, 480, 134)}
    ${ln(160, 134, 160, 158)} ${ci(160, 174, 16, false)}
    ${ln(235, 134, 235, 158)} ${sq(235, 174, 32, true, "C")}
    ${ln(310, 134, 310, 158)} ${sq(310, 174, 32, false)} ${ln(326, 174, 368, 174)} ${ci(384, 174, 16, false)}
    ${ln(480, 134, 480, 158)} ${ci(480, 174, 16, true)} ${ln(496, 174, 538, 174)} ${sq(554, 174, 32, false)}
    ${ln(347, 174, 347, 214)} ${ln(285, 214, 405, 214)}
    ${ln(285, 214, 285, 236)} ${ci(285, 252, 16, false)}
    ${ln(345, 214, 345, 236)} ${ci(345, 252, 16, false, "D")}
    ${ln(405, 214, 405, 236)} ${sq(405, 252, 32, false)}
    ${ln(517, 174, 517, 214)} ${ln(485, 214, 549, 214)}
    ${ln(485, 214, 485, 236)} ${ci(485, 252, 16, true)}
    ${ln(549, 214, 549, 236)} ${sq(549, 252, 32, false)}`
  ),

  "c12-bio-ch04-q97-two-crosses": wrap(
    680, 350, "Two Non-Disjunction Crosses — Offsprings ‘1’ & ‘2’",
    `
    <text x="340" y="76" fill="${BLUE}" font-size="13.5" font-weight="800" text-anchor="middle">Cross I</text>
    <text x="210" y="96" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="middle">44 + XX</text>
    <text x="340" y="96" fill="${ROSE}" font-size="16" font-weight="800" text-anchor="middle">×</text>
    <text x="470" y="96" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="middle">44 + XY</text>
    <text x="130" y="130" fill="${NAVY}" font-size="13" font-weight="700" text-anchor="middle">22 + 0</text>
    <text x="260" y="130" fill="${NAVY}" font-size="13" font-weight="700" text-anchor="middle">22 + XX</text>
    <text x="420" y="130" fill="${NAVY}" font-size="13" font-weight="700" text-anchor="middle">22 + X</text>
    <text x="550" y="130" fill="${NAVY}" font-size="13" font-weight="700" text-anchor="middle">22 + Y</text>
    <path d="M 130 138 L 130 162 L 420 162 L 420 138" fill="none" stroke="${BLUE}" stroke-width="2.4"/>
    <rect x="215" y="164" width="120" height="28" rx="7" fill="#DBEAFE" stroke="${BLUE}" stroke-width="1.8"/>
    <text x="275" y="182" fill="${NAVY}" font-size="12.5" font-weight="800" text-anchor="middle">Offspring ‘1’</text>

    <line x1="60" y1="206" x2="620" y2="206" stroke="${BORDER}" stroke-dasharray="6,4" stroke-width="1.6"/>
    <text x="340" y="226" fill="${ROSE}" font-size="13.5" font-weight="800" text-anchor="middle">Cross II</text>
    <text x="210" y="246" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="middle">44 + XY</text>
    <text x="340" y="246" fill="${ROSE}" font-size="16" font-weight="800" text-anchor="middle">×</text>
    <text x="470" y="246" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="middle">44 + XX</text>
    <text x="130" y="280" fill="${NAVY}" font-size="13" font-weight="700" text-anchor="middle">22 + Y</text>
    <text x="260" y="280" fill="${NAVY}" font-size="13" font-weight="700" text-anchor="middle">22 + X</text>
    <text x="420" y="280" fill="${NAVY}" font-size="13" font-weight="700" text-anchor="middle">23 + X</text>
    <text x="550" y="280" fill="${NAVY}" font-size="13" font-weight="700" text-anchor="middle">21 + X</text>
    <path d="M 260 288 L 260 310 L 420 310 L 420 288" fill="none" stroke="${ROSE}" stroke-width="2.4"/>
    <rect x="280" y="312" width="120" height="28" rx="7" fill="#FEE2E2" stroke="${ROSE}" stroke-width="1.8"/>
    <text x="340" y="330" fill="${NAVY}" font-size="12.5" font-weight="800" text-anchor="middle">Offspring ‘2’</text>`
  ),

  "c12-bio-ch04-q98-recessive-pedigree": wrap(
    540, 260, "Pedigree Chart — Family Inheritance",
    `
    <text x="80" y="102" fill="${SLATE}" font-size="12" font-weight="700">Parents</text>
    <text x="80" y="196" fill="${SLATE}" font-size="12" font-weight="700">Gen I</text>
    ${ci(250, 98, 17, false)} ${ln(267, 98, 333, 98)} ${sq(350, 98, 34, false)}
    ${ln(300, 98, 300, 144)} ${ln(160, 144, 480, 144)}
    ${ln(160, 144, 160, 176)} ${ci(160, 193, 17, false)}
    ${ln(240, 144, 240, 176)} ${sq(240, 193, 34, true)}
    ${ln(320, 144, 320, 176)} ${ci(320, 193, 17, true)}
    ${ln(400, 144, 400, 176)} ${sq(400, 193, 34, false)}
    ${ln(480, 144, 480, 176)} ${sq(480, 193, 34, false)}`,
    "Neither parent shows the trait, yet both a son and a daughter are affected"
  ),

  "c12-bio-ch04-q100-karyotype-xxy": (() => {
    const chrom = (x, y, h, w = 8) => `<rect x="${x - w / 2}" y="${y}" width="${w}" height="${h}" rx="4" fill="${NAVY}"/>`;
    const pair = (x, y, h, num, extra = 0) => `
      ${chrom(x - 6, y, h)} ${chrom(x + 6, y, h)} ${extra ? chrom(x + 18, y, extra) : ""}
      <text x="${x + (extra ? 6 : 0)}" y="${y + h + 14}" fill="${SLATE}" font-size="10.5" font-weight="700" text-anchor="middle">${num}</text>`;
    return wrap(
      660, 344, "Human Karyotype — Identify the Chromosomal Disorder",
      `
      <rect x="40" y="70" width="580" height="238" rx="14" fill="#FFFFFF" stroke="${BORDER}" stroke-width="2"/>
      ${[1, 2, 3, 4, 5].map((n, i) => pair(100 + i * 112, 86, 40 - i * 2, String(n))).join("")}
      ${[6, 7, 8, 9, 10, 11, 12].map((n, i) => pair(84 + i * 80, 148, 30, String(n))).join("")}
      ${[13, 14, 15, 16, 17, 18].map((n, i) => pair(84 + i * 80, 200, 24, String(n))).join("")}
      ${pair(100, 264, 18, "19")} ${pair(172, 264, 18, "20")} ${pair(244, 264, 14, "21")} ${pair(316, 264, 14, "22")}
      <rect x="388" y="250" width="110" height="50" rx="8" fill="#FEE2E2" stroke="${ROSE}" stroke-width="2"/>
      ${chrom(412, 256, 28)} ${chrom(434, 256, 28)} ${chrom(462, 266, 18, 7)}
      <text x="412" y="296" fill="${ROSE}" font-size="11" font-weight="800" text-anchor="middle">X</text>
      <text x="434" y="296" fill="${ROSE}" font-size="11" font-weight="800" text-anchor="middle">X</text>
      <text x="462" y="296" fill="${ROSE}" font-size="11" font-weight="800" text-anchor="middle">Y</text>`,
      "22 normal autosome pairs + sex chromosomes highlighted in red box"
    );
  })(),

  "c12-bio-ch04-q135-abo-table": (() => {
    const rows = [
      ["IᴬIᴬ", "A", "A"],
      ["Iᴬi", "A", "A"],
      ["IᴮIᴮ", "B", "B"],
      ["Iᴮi", "B", "B"],
      ["IᴬIᴮ", "A & B", "AB"],
      ["ii", "None", "O"],
    ];
    return wrap(
      540, 290, "ABO Blood Group — Genotype & Phenotype",
      `
      <rect x="52" y="72" width="436" height="32" rx="6" fill="${NAVY}"/>
      <text x="128" y="93" fill="#FFFFFF" font-size="13" font-weight="800" text-anchor="middle">Genotype</text>
      <text x="270" y="93" fill="#FFFFFF" font-size="13" font-weight="800" text-anchor="middle">RBC Surface Antigen</text>
      <text x="412" y="93" fill="#FFFFFF" font-size="13" font-weight="800" text-anchor="middle">Phenotype</text>
      ${rows.map(([g, ag, ph], i) => {
        const y = 104 + i * 28;
        return `<rect x="52" y="${y}" width="436" height="28" fill="${i % 2 === 0 ? "#FFFFFF" : "#F1F5F9"}" stroke="${BORDER}" stroke-width="1"/>
        <text x="128" y="${y + 19}" fill="${NAVY}" font-size="13" font-weight="800" text-anchor="middle">${escXml(g)}</text>
        <text x="270" y="${y + 19}" fill="${BLUE}" font-size="12.5" font-weight="700" text-anchor="middle">${escXml(ag)}</text>
        <text x="412" y="${y + 19}" fill="${NAVY}" font-size="13" font-weight="800" text-anchor="middle">${escXml(ph)}</text>`;
      }).join("")}`
    );
  })(),

  "c12-bio-ch04-q142-sickle-smear": wrap(
    600, 260, "Magnified Blood Smear Schematic — Identify the Disease",
    `
    <rect x="44" y="70" width="512" height="156" rx="14" fill="#FFF1F2" stroke="${ROSE}" stroke-width="2"/>
    ${[
      [110, 120], [190, 175], [320, 118], [460, 130], [490, 188], [130, 190], [370, 195],
    ].map(([cx, cy]) => `<ellipse cx="${cx}" cy="${cy}" rx="20" ry="18" fill="#FCA5A5" stroke="${ROSE}" stroke-width="2"/><ellipse cx="${cx}" cy="${cy}" rx="9" ry="7" fill="#FEE2E2"/>`).join("")}
    ${[
      "M 230 110 C 260 112, 262 152, 232 162 C 252 142, 248 122, 230 110 Z",
      "M 285 162 C 322 158, 336 196, 304 210 C 318 188, 308 172, 285 162 Z",
      "M 390 100 C 425 98, 434 134, 405 148 C 418 128, 412 110, 390 100 Z",
      "M 150 132 C 178 134, 182 166, 156 176 C 170 158, 166 144, 150 132 Z",
    ].map((d) => `<path d="${d}" fill="${ROSE}" stroke="#7F1D1D" stroke-width="1.8"/>`).join("")}`,
    "Blood smear showing normal biconcave discs mixed with crescent-shaped RBCs"
  ),

  "c12-bio-ch04-q152-pedigree-1to9": wrap(
    540, 320, "Pedigree Chart (Individuals 1–9)",
    `
    ${sq(210, 96, 32, false, "1")} ${ln(226, 96, 294, 96)} ${ci(310, 96, 16, true, "2")}
    ${ln(260, 96, 260, 134)} ${ln(160, 134, 360, 134)}
    ${ln(160, 134, 160, 158)} ${sq(160, 174, 32, false, "3")} ${ln(176, 174, 214, 174)} ${ci(230, 174, 16, false, "4")}
    ${ln(360, 134, 360, 158)} ${sq(360, 174, 32, true, "5")} ${ln(376, 174, 414, 174)} ${ci(430, 174, 16, false, "6")}
    ${ln(195, 174, 195, 216)} ${ln(160, 216, 230, 216)}
    ${ln(160, 216, 160, 236)} ${sq(160, 252, 32, true, "7")}
    ${ln(230, 216, 230, 236)} ${ci(230, 252, 16, false, "8")}
    ${ln(395, 174, 395, 236)} ${sq(395, 252, 32, true, "9")}`
  ),

  "c12-bio-ch04-q153-pedigree-1to8": wrap(
    520, 320, "Pedigree Chart (Individuals 1–8)",
    `
    ${ci(180, 96, 16, false, "1")} ${ln(196, 96, 264, 96)} ${sq(280, 96, 32, false, "2")}
    ${ln(230, 96, 230, 134)} ${ln(160, 134, 290, 134)}
    ${ln(160, 134, 160, 158)} ${ci(160, 174, 16, true, "3")}
    ${ln(290, 134, 290, 158)} ${ci(290, 174, 16, false, "4")} ${ln(306, 174, 374, 174)} ${sq(390, 174, 32, false, "5")}
    ${ln(340, 174, 340, 216)} ${ln(230, 216, 440, 216)}
    ${ln(230, 216, 230, 236)} ${sq(230, 252, 32, true, "6")}
    ${ln(340, 216, 340, 236)} ${sq(340, 252, 32, false, "7")}
    ${ln(440, 216, 440, 236)} ${ci(440, 252, 16, false, "8")}`
  ),

  // Q156: Replacement for wrongly pasted pedigree — accurate honey bee haplodiploidy schematic!
  "c12-bio-ch04-q156-honeybee": drawHoneyBee("Honey Bee Sex Determination — Divisions A, B & Process C", true),

  // Q168: Normal HbA Peptide (Glu at position 6!)
  "c12-bio-ch04-q168-hba-peptide": (() => {
    const aas = ["Val", "His", "Leu", "Thr", "Pro", "Glu", "Glu"];
    return wrap(
      680, 270, "β-Globin Haemoglobin Chain (HbA Peptide)",
      `
      <rect x="44" y="72" width="592" height="162" rx="14" fill="#FFFFFF" stroke="${BORDER}" stroke-width="2"/>
      <text x="456" y="96" fill="${NAVY}" font-size="13" font-weight="800" text-anchor="middle">Gene: …CTC… / …GAG…</text>
      <line x1="456" y1="102" x2="456" y2="118" stroke="${NAVY}" stroke-width="2" marker-end="url(#arr)"/>
      <text x="456" y="134" fill="${BLUE}" font-size="13" font-weight="800" text-anchor="middle">mRNA: …GAG…</text>
      <line x1="456" y1="140" x2="456" y2="156" stroke="${BLUE}" stroke-width="2" marker-end="url(#arrBlue)"/>
      ${aas.map((aa, i) => {
        const cx = 104 + i * 70;
        const hl = i === 5;
        return `
        ${i > 0 ? `<line x1="${cx - 48}" y1="184" x2="${cx - 22}" y2="184" stroke="${NAVY}" stroke-width="2"/>` : ""}
        <circle cx="${cx}" cy="184" r="22" fill="${hl ? "#DCFCE7" : "#EFF6FF"}" stroke="${hl ? EMERALD : BLUE}" stroke-width="2.2"/>
        <text x="${cx}" y="189" fill="${NAVY}" font-size="12.5" font-weight="800" text-anchor="middle">${aa}</text>
        <text x="${cx}" y="220" fill="${SLATE}" font-size="11.5" font-weight="700" text-anchor="middle">${i + 1}</text>`;
      }).join("")}`,
      "Amino acids 1 to 7 of the β-globin chain with corresponding gene and mRNA triplet"
    );
  })(),

  // Q184: Classic NCERT Fig 4.14(b) autosomal recessive pedigree (missing in PDF)
  "c12-bio-ch04-q184-recessive-pedigree": wrap(
    540, 290, "Pedigree Analysis — Generation I & Generation II",
    `
    <text x="64" y="102" fill="${SLATE}" font-size="12" font-weight="700">Gen I</text>
    <text x="64" y="198" fill="${SLATE}" font-size="12" font-weight="700">Gen II</text>
    ${sq(240, 98, 32, false, "1")} ${ln(256, 98, 324, 98)} ${ci(340, 98, 16, false, "2")}
    ${ln(290, 98, 290, 146)} ${ln(160, 146, 420, 146)}
    ${ln(160, 146, 160, 176)} ${sq(160, 193, 32, false, "1")}
    ${ln(248, 146, 248, 176)} ${ci(248, 193, 16, false, "2")}
    ${ln(336, 146, 336, 176)} ${ci(336, 193, 16, true, "3")}
    ${ln(420, 146, 420, 176)} ${sq(420, 193, 32, true, "4")}`,
    "Unaffected parents in Gen I producing affected 3rd (daughter) & 4th (son) children in Gen II"
  ),

  // Q186: Exact bar graph from p.58 (I: 500/0, II: 375/125, III: 250/250!)
  "c12-bio-ch04-q186-bar-graph": wrap(
    640, 320, "Phenotypic Progeny Counts in Crosses I, II & III",
    `
    <rect x="66" y="70" width="520" height="206" rx="10" fill="#FFFFFF" stroke="${BORDER}" stroke-width="1.8"/>
    <line x1="120" y1="242" x2="540" y2="242" stroke="${NAVY}" stroke-width="2.2"/>
    <line x1="120" y1="90" x2="120" y2="242" stroke="${NAVY}" stroke-width="2.2"/>
    ${[0, 100, 200, 300, 400, 500].map((v) => {
      const y = 242 - (v / 550) * 148;
      return `<line x1="114" y1="${y}" x2="540" y2="${y}" stroke="#E2E8F0" stroke-width="1"/>
      <text x="108" y="${y + 4}" fill="${SLATE}" font-size="11" font-weight="700" text-anchor="end">${v}</text>`;
    }).join("")}
    <!-- Cross I: 500 Tall, 0 Dwarf -->
    <rect x="160" y="${242 - (500 / 550) * 148}" width="38" height="${(500 / 550) * 148}" fill="${NAVY}"/>
    <text x="179" y="${236 - (500 / 550) * 148}" fill="${NAVY}" font-size="11.5" font-weight="800" text-anchor="middle">500</text>
    <text x="199" y="262" fill="${NAVY}" font-size="13" font-weight="800" text-anchor="middle">I</text>
    <!-- Cross II: 375 Tall, 125 Dwarf -->
    <rect x="292" y="${242 - (375 / 550) * 148}" width="38" height="${(375 / 550) * 148}" fill="${NAVY}"/>
    <text x="311" y="${236 - (375 / 550) * 148}" fill="${NAVY}" font-size="11.5" font-weight="800" text-anchor="middle">375</text>
    <rect x="332" y="${242 - (125 / 550) * 148}" width="38" height="${(125 / 550) * 148}" fill="#F8FAFC" stroke="${NAVY}" stroke-width="2"/>
    <text x="351" y="${236 - (125 / 550) * 148}" fill="${NAVY}" font-size="11.5" font-weight="800" text-anchor="middle">125</text>
    <text x="331" y="262" fill="${NAVY}" font-size="13" font-weight="800" text-anchor="middle">II</text>
    <!-- Cross III: 250 Tall, 250 Dwarf -->
    <rect x="424" y="${242 - (250 / 550) * 148}" width="38" height="${(250 / 550) * 148}" fill="${NAVY}"/>
    <text x="443" y="${236 - (250 / 550) * 148}" fill="${NAVY}" font-size="11.5" font-weight="800" text-anchor="middle">250</text>
    <rect x="464" y="${242 - (250 / 550) * 148}" width="38" height="${(250 / 550) * 148}" fill="#F8FAFC" stroke="${NAVY}" stroke-width="2"/>
    <text x="483" y="${236 - (250 / 550) * 148}" fill="${NAVY}" font-size="11.5" font-weight="800" text-anchor="middle">250</text>
    <text x="463" y="262" fill="${NAVY}" font-size="13" font-weight="800" text-anchor="middle">III</text>
    <!-- Legend -->
    <rect x="420" y="84" width="14" height="14" fill="${NAVY}"/>
    <text x="440" y="96" fill="${NAVY}" font-size="12" font-weight="700">Tall</text>
    <rect x="486" y="84" width="14" height="14" fill="#FFFFFF" stroke="${NAVY}" stroke-width="2"/>
    <text x="506" y="96" fill="${NAVY}" font-size="12" font-weight="700">Dwarf</text>`
  ),

  // Q187: Replacement for wrongly pasted nicotine graph!
  "c12-bio-ch04-q187-pedigree-3gen": drawAutosomalRecessivePedigree(
    "Three-Generation Family Pedigree (A, B, C)",
    "Three-generation pedigree chart (filled = affected, open = unaffected)"
  ),

  // Q193(b): Gene → Primary Transcript → Mature mRNA → Protein (events a, b, c)
  "c12-bio-ch04-q193-gene-expression": wrap(
    730, 310, "Eukaryotic Gene Expression — Events ‘a’, ‘b’ and ‘c’",
    `
    <!-- Gene DNA -->
    <rect x="110" y="76" width="84" height="22" rx="4" fill="#FEF3C7" stroke="${GOLD}" stroke-width="1.8"/>
    <text x="152" y="91" fill="${NAVY}" font-size="11" font-weight="700" text-anchor="middle">Promoter</text>
    ${[0, 1, 2, 3].map((i) => `
      <rect x="${194 + i * 94}" y="76" width="54" height="22" fill="${BLUE}"/>
      <text x="${221 + i * 94}" y="91" fill="#FFFFFF" font-size="10.5" font-weight="700" text-anchor="middle">Exon ${i + 1}</text>
      ${i < 3 ? `<rect x="${248 + i * 94}" y="76" width="40" height="22" fill="#CBD5E1"/>` : ""}`).join("")}
    <text x="582" y="91" fill="${SLATE}" font-size="12" font-weight="700">Gene (DNA)</text>

    <line x1="340" y1="102" x2="340" y2="128" stroke="${NAVY}" stroke-width="2.6" marker-end="url(#arr)"/>
    <circle cx="310" cy="116" r="13" fill="#FEF3C7" stroke="${GOLD}" stroke-width="2"/>
    <text x="310" y="121" fill="${NAVY}" font-size="13" font-weight="800" text-anchor="middle">a</text>

    <!-- Primary Transcript -->
    ${[0, 1, 2, 3].map((i) => `
      <rect x="${194 + i * 94}" y="136" width="54" height="22" fill="${NAVY}"/>
      ${i < 3 ? `<rect x="${248 + i * 94}" y="136" width="40" height="22" fill="#E2E8F0" stroke="${SLATE}" stroke-width="1"/>` : ""}`).join("")}
    <text x="582" y="151" fill="${SLATE}" font-size="12" font-weight="700">Primary Transcript</text>

    <line x1="340" y1="162" x2="340" y2="188" stroke="${NAVY}" stroke-width="2.6" marker-end="url(#arr)"/>
    <circle cx="310" cy="176" r="13" fill="#FEF3C7" stroke="${GOLD}" stroke-width="2"/>
    <text x="310" y="181" fill="${NAVY}" font-size="13" font-weight="800" text-anchor="middle">b</text>

    <!-- Mature mRNA -->
    ${[0, 1, 2, 3].map((i) => `<rect x="${232 + i * 54}" y="196" width="54" height="22" fill="${EMERALD}" stroke="#FFFFFF" stroke-width="1"/>`).join("")}
    <text x="466" y="211" fill="${SLATE}" font-size="12" font-weight="700">Mature Transcript (mRNA)</text>

    <line x1="340" y1="222" x2="340" y2="248" stroke="${NAVY}" stroke-width="2.6" marker-end="url(#arr)"/>
    <circle cx="310" cy="236" r="13" fill="#FEF3C7" stroke="${GOLD}" stroke-width="2"/>
    <text x="310" y="241" fill="${NAVY}" font-size="13" font-weight="800" text-anchor="middle">c</text>

    <!-- Protein -->
    ${Array.from({ length: 12 }).map((_, i) => `<circle cx="${254 + i * 16}" cy="268" r="7" fill="${TEAL}" stroke="${NAVY}" stroke-width="1.2"/>`).join("")}
    <text x="466" y="272" fill="${SLATE}" font-size="12" font-weight="700">Protein</text>`
  ),
};

const names = Object.keys(DIAGRAMS);
for (const name of names) {
  const svg = DIAGRAMS[name];
  const m = svg.match(/viewBox="0 0 (\d+) (\d+)"/);
  const w = m ? Number(m[1]) : 640;
  const h = m ? Number(m[2]) : 320;
  const svgPath = path.join(SVG_DIR, `${name}.svg`);
  const pngPath = path.join(PNG_DIR, `${name}.png`);
  fs.writeFileSync(svgPath, svg, "utf8");
  execFileSync(
    CHROME,
    [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--screenshot=" + pngPath,
      `--window-size=${w},${h}`,
      "file://" + svgPath,
    ],
    { stdio: "ignore" }
  );
  console.log(`Rendered ${name}.svg (${w}x${h}) -> ${name}.png`);
}
console.log(`Done: ${names.length} SVG/PNG pairs.`);
