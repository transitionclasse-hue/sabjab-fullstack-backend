import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";

const SVG_DIR = path.resolve(process.cwd(), "scripts/diagrams");
const PNG_DIR = "/tmp/sabjab_ch05_diagrams";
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
  <rect x="0" y="0" width="${w}" height="54" rx="18" fill="${NAVY}"/>
  <rect x="0" y="34" width="${w}" height="20" fill="${NAVY}"/>
  <text x="26" y="34" fill="#FFFFFF" font-size="17" font-weight="700">${escXml(title)}</text>
  <text x="${w - 24}" y="33" fill="${GOLD}" font-size="13" font-weight="700" text-anchor="end">SabJab.com</text>
  <defs>
    <marker id="arr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="${NAVY}"/>
    </marker>
    <marker id="arrBlue" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="${BLUE}"/>
    </marker>
    <marker id="arrRose" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="${ROSE}"/>
    </marker>
  </defs>
  ${body}
  ${subtitle ? `<text x="${w / 2}" y="${h - 14}" fill="${SLATE}" font-size="12" text-anchor="middle">${escXml(subtitle)}</text>` : ""}
</svg>`;

const drawTU = (x, y, label, leftLbl, rightLbl, topPol, topRole, botPol, botRole) => {
  const basesTop = "TACGACTACGCT".split("");
  const basesBot = "ATGCTGATGCGA".split("");
  let ticks = "";
  for (let i = 0; i < basesTop.length; i++) {
    const bx = x + 122 + i * 22;
    ticks += `<line x1="${bx}" y1="${y + 24}" x2="${bx}" y2="${y + 34}" stroke="${SLATE}" stroke-width="1.2"/>
    <text x="${bx}" y="${y + 47}" fill="${NAVY}" font-size="11.5" font-weight="700" text-anchor="middle">${basesTop[i]}</text>
    <text x="${bx}" y="${y + 62}" fill="${BLUE}" font-size="11.5" font-weight="700" text-anchor="middle">${basesBot[i]}</text>
    <line x1="${bx}" y1="${y + 66}" x2="${bx}" y2="${y + 76}" stroke="${SLATE}" stroke-width="1.2"/>`;
  }
  return `
  <g>
    <rect x="${x}" y="${y - 12}" width="600" height="106" rx="12" fill="#FFFFFF" stroke="${BORDER}" stroke-width="1.8"/>
    <circle cx="${x + 28}" cy="${y + 41}" r="16" fill="#EFF6FF" stroke="${BLUE}" stroke-width="2"/>
    <text x="${x + 28}" y="${y + 46}" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="middle">${label}</text>
    <text x="${x + 112}" y="${y + 10}" fill="${NAVY}" font-size="11.5" font-weight="700" text-anchor="middle">${leftLbl}</text>
    <text x="${x + 246}" y="${y + 10}" fill="${SLATE}" font-size="11" font-weight="600" text-anchor="middle">Structural gene</text>
    <text x="${x + 404}" y="${y + 10}" fill="${NAVY}" font-size="11.5" font-weight="700" text-anchor="middle">${rightLbl}</text>
    <rect x="${x + 84}" y="${y + 16}" width="54" height="68" rx="4" fill="#FEF3C7" stroke="${GOLD}" stroke-width="1.6"/>
    <rect x="${x + 378}" y="${y + 16}" width="54" height="68" rx="4" fill="#DCFCE7" stroke="${EMERALD}" stroke-width="1.6"/>
    <line x1="${x + 74}" y1="${y + 24}" x2="${x + 444}" y2="${y + 24}" stroke="${NAVY}" stroke-width="2.2"/>
    <line x1="${x + 74}" y1="${y + 76}" x2="${x + 444}" y2="${y + 76}" stroke="${NAVY}" stroke-width="2.2"/>
    <text x="${x + 68}" y="${y + 28}" fill="${NAVY}" font-size="12" font-weight="700" text-anchor="end">${topPol.split("-")[0]}</text>
    <text x="${x + 452}" y="${y + 28}" fill="${NAVY}" font-size="12" font-weight="700">${topPol.split("-")[1]}</text>
    <text x="${x + 68}" y="${y + 80}" fill="${NAVY}" font-size="12" font-weight="700" text-anchor="end">${botPol.split("-")[0]}</text>
    <text x="${x + 452}" y="${y + 80}" fill="${NAVY}" font-size="12" font-weight="700">${botPol.split("-")[1]}</text>
    <text x="${x + 482}" y="${y + 42}" fill="${SLATE}" font-size="10.5" font-weight="700">${topRole}</text>
    <text x="${x + 482}" y="${y + 62}" fill="${BLUE}" font-size="10.5" font-weight="700">${botRole}</text>
    ${ticks}
  </g>`;
};

const drawTube = (x, y, label, bands) => {
  // bands: array of { pos: 'light'|'hybrid'|'heavy', w }
  const yMap = { light: y + 48, hybrid: y + 98, heavy: y + 148 };
  const colorMap = { light: "#0EA5E9", hybrid: "#7C3AED", heavy: NAVY };
  const bandSvg = bands
    .map(
      (b) =>
        `<rect x="${x + 12}" y="${yMap[b.pos]}" width="72" height="${b.h || 14}" rx="3" fill="${colorMap[b.pos]}"/>`
    )
    .join("");
  return `
  <g>
    <text x="${x + 48}" y="${y - 10}" fill="${NAVY}" font-size="16" font-weight="800" text-anchor="middle">(${label})</text>
    <rect x="${x + 28}" y="${y}" width="40" height="10" rx="3" fill="#E2E8F0" stroke="${NAVY}" stroke-width="2"/>
    <path d="M ${x + 10} ${y + 10} L ${x + 86} ${y + 10} L ${x + 86} ${y + 165} Q ${x + 86} ${y + 200} ${x + 48} ${y + 200} Q ${x + 10} ${y + 200} ${x + 10} ${y + 165} Z" fill="#FFFFFF" stroke="${NAVY}" stroke-width="2.5"/>
    <line x1="${x + 12}" y1="${y + 55}" x2="${x + 84}" y2="${y + 55}" stroke="#E2E8F0" stroke-dasharray="3,3" stroke-width="1"/>
    <line x1="${x + 12}" y1="${y + 105}" x2="${x + 84}" y2="${y + 105}" stroke="#E2E8F0" stroke-dasharray="3,3" stroke-width="1"/>
    <line x1="${x + 12}" y1="${y + 155}" x2="${x + 84}" y2="${y + 155}" stroke="#E2E8F0" stroke-dasharray="3,3" stroke-width="1"/>
    ${bandSvg}
  </g>`;
};

const drawForkPanel = (cx, y, lbl, topL, topR, botL, botR, leftArrow, rightArrow) => {
  // leftArrow/rightArrow: 'up' (toward fork) or 'down' (away from fork)
  const la =
    leftArrow === "up"
      ? `<line x1="${cx - 44}" y1="${y + 148}" x2="${cx - 10}" y2="${y + 94}" stroke="${BLUE}" stroke-width="3" marker-end="url(#arrBlue)"/>`
      : `<line x1="${cx - 10}" y1="${y + 94}" x2="${cx - 44}" y2="${y + 148}" stroke="${BLUE}" stroke-width="3" marker-end="url(#arrBlue)"/>`;
  const ra =
    rightArrow === "up"
      ? `<line x1="${cx + 44}" y1="${y + 148}" x2="${cx + 10}" y2="${y + 94}" stroke="${BLUE}" stroke-width="3" marker-end="url(#arrBlue)"/>`
      : `<line x1="${cx + 10}" y1="${y + 94}" x2="${cx + 44}" y2="${y + 148}" stroke="${BLUE}" stroke-width="3" marker-end="url(#arrBlue)"/>`;
  const dashL = `<line x1="${cx - 44}" y1="${y + 148}" x2="${cx - 10}" y2="${y + 94}" stroke="${BLUE}" stroke-width="3" stroke-dasharray="8,5"/>`;
  return `
  <g>
    <rect x="${cx - 95}" y="${y}" width="190" height="205" rx="14" fill="#FFFFFF" stroke="${BORDER}" stroke-width="1.8"/>
    <text x="${cx - 24}" y="${y + 28}" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="end">${topL}</text>
    <text x="${cx + 24}" y="${y + 28}" fill="${NAVY}" font-size="14" font-weight="800">${topR}</text>
    <path d="M ${cx - 16} ${y + 24} L ${cx - 16} ${y + 84} L ${cx - 60} ${y + 156}" fill="none" stroke="${NAVY}" stroke-width="3"/>
    <path d="M ${cx + 16} ${y + 24} L ${cx + 16} ${y + 84} L ${cx + 60} ${y + 156}" fill="none" stroke="${NAVY}" stroke-width="3"/>
    <line x1="${cx - 13}" y1="${y + 38}" x2="${cx + 13}" y2="${y + 38}" stroke="${SLATE}" stroke-width="1.6"/>
    <line x1="${cx - 13}" y1="${y + 52}" x2="${cx + 13}" y2="${y + 52}" stroke="${SLATE}" stroke-width="1.6"/>
    <line x1="${cx - 13}" y1="${y + 66}" x2="${cx + 13}" y2="${y + 66}" stroke="${SLATE}" stroke-width="1.6"/>
    <line x1="${cx - 13}" y1="${y + 80}" x2="${cx + 13}" y2="${y + 80}" stroke="${SLATE}" stroke-width="1.6"/>
    <text x="${cx - 66}" y="${y + 170}" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="middle">${botL}</text>
    <text x="${cx + 66}" y="${y + 170}" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="middle">${botR}</text>
    ${la}
    ${ra}
    <text x="${cx}" y="${y + 194}" fill="${NAVY}" font-size="14" font-weight="700" text-anchor="middle">${lbl}</text>
  </g>`;
};

const drawLacOperon = (title, showXLabel = false, subtitle = "") => {
  const genes = [
    { name: "i", x: 64, w: 72, fill: "#EDE9FE", stroke: "#7C3AED" },
    { name: "p", x: 158, w: 56, fill: "#FEF3C7", stroke: "#D97706" },
    { name: "o", x: 224, w: 58, fill: "#FEE2E2", stroke: ROSE },
    { name: "z", x: 292, w: 120, fill: "#DBEAFE", stroke: BLUE },
    { name: "y", x: 422, w: 105, fill: "#DCFCE7", stroke: EMERALD },
    { name: "a", x: 537, w: 105, fill: "#CCFBF1", stroke: TEAL },
  ];
  const gSvg = genes
    .map(
      (g) => `
      <rect x="${g.x}" y="126" width="${g.w}" height="52" rx="6" fill="${g.fill}" stroke="${g.stroke}" stroke-width="2.4"/>
      <text x="${g.x + g.w / 2}" y="159" fill="${NAVY}" font-size="22" font-weight="800" text-anchor="middle">${g.name}</text>`
    )
    .join("");
  const xPart = showXLabel
    ? `
      <line x1="100" y1="184" x2="100" y2="232" stroke="${NAVY}" stroke-width="2.4" marker-end="url(#arr)"/>
      <text x="112" y="212" fill="${SLATE}" font-size="12" font-weight="600">transcription &amp; translation</text>
      <rect x="44" y="240" width="116" height="44" rx="10" fill="#FEF3C7" stroke="${GOLD}" stroke-width="2.5"/>
      <text x="102" y="268" fill="${NAVY}" font-size="18" font-weight="800" text-anchor="middle">‘X’</text>
      <path d="M 160 262 L 253 262 L 253 190" fill="none" stroke="${ROSE}" stroke-width="2.4" stroke-dasharray="6,4" marker-end="url(#arrRose)"/>
      <text x="206" y="253" fill="${ROSE}" font-size="11.5" font-weight="700" text-anchor="middle">binds operator</text>
      <rect x="292" y="232" width="350" height="58" rx="10" fill="#FFFFFF" stroke="${BORDER}" stroke-width="1.8"/>
      <text x="467" y="258" fill="${NAVY}" font-size="13.5" font-weight="700" text-anchor="middle">Structural Genes (Polycistronic mRNA)</text>
      <text x="467" y="278" fill="${SLATE}" font-size="12" text-anchor="middle">z, y &amp; a transcribed when operator is free</text>`
    : `
      <rect x="292" y="218" width="350" height="50" rx="10" fill="#FFFFFF" stroke="${BORDER}" stroke-width="1.8"/>
      <text x="467" y="248" fill="${NAVY}" font-size="13.5" font-weight="700" text-anchor="middle">Structural Genes (z, y, a)</text>
      <line x1="292" y1="200" x2="642" y2="200" stroke="${BLUE}" stroke-width="2"/>
      <line x1="292" y1="194" x2="292" y2="206" stroke="${BLUE}" stroke-width="2"/>
      <line x1="642" y1="194" x2="642" y2="206" stroke="${BLUE}" stroke-width="2"/>`;
  return wrap(
    710,
    showXLabel ? 330 : 300,
    title,
    `
    <line x1="40" y1="156" x2="670" y2="156" stroke="${NAVY}" stroke-width="3"/>
    <text x="34" y="160" fill="${NAVY}" font-size="13" font-weight="800" text-anchor="end">5'</text>
    <text x="676" y="160" fill="${NAVY}" font-size="13" font-weight="800">3'</text>
    <rect x="136" y="130" width="22" height="52" fill="#FFFFFF" stroke="none"/>
    <text x="147" y="162" fill="${NAVY}" font-size="14" font-weight="700" text-anchor="middle">…</text>
    ${gSvg}
    ${xPart}`,
    subtitle
  );
};

const drawNucleosome = (title, labelMode) => {
  // labelMode: 'pq' (Q120: P=DNA, Q=H1 histone) | 'abc' (Q154: a=DNA, b=Histone octamer, c=H1 histone / linker)
  const labels =
    labelMode === "pq"
      ? `
      <line x1="206" y1="138" x2="122" y2="112" stroke="${NAVY}" stroke-width="2.4"/>
      <circle cx="104" cy="108" r="18" fill="#FEF3C7" stroke="${GOLD}" stroke-width="2.5"/>
      <text x="104" y="114" fill="${NAVY}" font-size="17" font-weight="800" text-anchor="middle">P</text>
      <line x1="448" y1="186" x2="528" y2="186" stroke="${NAVY}" stroke-width="2.4"/>
      <circle cx="546" cy="186" r="18" fill="#FEF3C7" stroke="${GOLD}" stroke-width="2.5"/>
      <text x="546" y="192" fill="${NAVY}" font-size="17" font-weight="800" text-anchor="middle">Q</text>`
      : `
      <line x1="206" y1="138" x2="122" y2="112" stroke="${NAVY}" stroke-width="2.4"/>
      <circle cx="104" cy="108" r="18" fill="#FEF3C7" stroke="${GOLD}" stroke-width="2.5"/>
      <text x="104" y="114" fill="${NAVY}" font-size="17" font-weight="800" text-anchor="middle">a</text>
      <line x1="304" y1="184" x2="290" y2="278" stroke="${NAVY}" stroke-width="2.4"/>
      <circle cx="290" cy="296" r="18" fill="#FEF3C7" stroke="${GOLD}" stroke-width="2.5"/>
      <text x="290" y="302" fill="${NAVY}" font-size="17" font-weight="800" text-anchor="middle">b</text>
      <line x1="448" y1="186" x2="528" y2="186" stroke="${NAVY}" stroke-width="2.4"/>
      <circle cx="546" cy="186" r="18" fill="#FEF3C7" stroke="${GOLD}" stroke-width="2.5"/>
      <text x="546" y="192" fill="${NAVY}" font-size="17" font-weight="800" text-anchor="middle">c</text>`;
  return wrap(
    650,
    340,
    title,
    `
    <defs>
      <radialGradient id="octGrad" cx="38%" cy="35%" r="68%">
        <stop offset="0%" stop-color="#DBEAFE"/>
        <stop offset="60%" stop-color="#60A5FA"/>
        <stop offset="100%" stop-color="#1E3A8A"/>
      </radialGradient>
    </defs>
    <!-- Back DNA arc -->
    <path d="M 155 215 Q 210 120 430 135" fill="none" stroke="#94A3B8" stroke-width="11" stroke-linecap="round"/>
    <!-- Histone octamer sphere -->
    <circle cx="315" cy="175" r="78" fill="url(#octGrad)" stroke="${NAVY}" stroke-width="2.5"/>
    <!-- Wrapped DNA double turns in front -->
    <path d="M 140 165 Q 210 132 396 150 Q 430 154 452 178" fill="none" stroke="#FDE68A" stroke-width="12" stroke-linecap="round"/>
    <path d="M 140 165 Q 210 132 396 150 Q 430 154 452 178" fill="none" stroke="${NAVY}" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M 192 204 Q 260 228 416 196 Q 444 190 478 228" fill="none" stroke="#FDE68A" stroke-width="12" stroke-linecap="round"/>
    <path d="M 192 204 Q 260 228 416 196 Q 444 190 478 228" fill="none" stroke="${NAVY}" stroke-width="1.8" stroke-linecap="round"/>
    <!-- H1 linker histone cylinder -->
    <rect x="424" y="138" width="24" height="96" rx="12" fill="#FBCFE8" stroke="${ROSE}" stroke-width="2.4"/>
    ${labels}`,
    "Eukaryotic chromatin repeating unit — identify the labelled parts"
  );
};

const DIAGRAMS = {
  "c12-bio-ch05-q06-transcription-units": wrap(
    660,
    530,
    "Transcription Unit Diagrams — Choose the Correct One",
    drawTU(30, 74, "A", "Terminator", "Promoter", "3'-5'", "Template strand", "5'-3'", "Coding strand") +
      drawTU(30, 186, "B", "Promoter", "Terminator", "5'-3'", "Template strand", "3'-5'", "Coding strand") +
      drawTU(30, 298, "C", "Promoter", "Terminator", "3'-5'", "Template strand", "5'-3'", "Coding strand") +
      drawTU(30, 410, "D", "Promoter", "Terminator", "3'-5'", "Coding strand", "5'-3'", "Template strand")
  ),

  "c12-bio-ch05-q18-hnrna-introns-exons": wrap(
    780,
    250,
    "Heterogeneous Nuclear RNA (hnRNA) — Count Introns & Exons",
    `
    <text x="48" y="148" fill="${NAVY}" font-size="22" font-weight="800">5'</text>
    <text x="724" y="148" fill="${NAVY}" font-size="22" font-weight="800">3'</text>
    <line x1="78" y1="142" x2="714" y2="142" stroke="${NAVY}" stroke-width="3.2"/>
    ${Array.from({ length: 8 })
      .map((_, i) => {
        const cx = 112 + i * 78;
        const dir = i % 2 === 0 ? -1 : 1;
        return `<path d="M ${cx - 18} 142 C ${cx - 18} ${142 + dir * 68}, ${cx + 18} ${142 + dir * 68}, ${cx + 18} 142" fill="#FEF3C7" stroke="#D97706" stroke-width="2.6"/>`;
      })
      .join("")}
    ${Array.from({ length: 7 })
      .map((_, i) => {
        const ex = 132 + i * 78;
        return `<rect x="${ex}" y="135" width="38" height="14" rx="4" fill="${BLUE}" stroke="${NAVY}" stroke-width="1.4"/>`;
      })
      .join("")}
    <rect x="200" y="210" width="16" height="12" rx="3" fill="#FEF3C7" stroke="#D97706" stroke-width="1.8"/>
    <text x="224" y="221" fill="${SLATE}" font-size="12.5" font-weight="600">Loop segment</text>
    <rect x="390" y="210" width="22" height="12" rx="3" fill="${BLUE}" stroke="${NAVY}" stroke-width="1.2"/>
    <text x="420" y="221" fill="${SLATE}" font-size="12.5" font-weight="600">Straight coding segment</text>`
  ),

  "c12-bio-ch05-q22-meselson-40min": wrap(
    700,
    330,
    "Meselson & Stahl — CsCl Gradient Bands After 40 Minutes",
    drawTube(140, 88, "A", [{ pos: "hybrid" }, { pos: "heavy" }]) +
      drawTube(270, 88, "B", [{ pos: "light" }, { pos: "hybrid" }]) +
      drawTube(400, 88, "C", [{ pos: "light" }, { pos: "heavy" }]) +
      drawTube(530, 88, "D", [{ pos: "hybrid" }]) +
      `
      <text x="122" y="148" fill="#0EA5E9" font-size="12" font-weight="700" text-anchor="end">Light (¹⁴N)</text>
      <text x="122" y="198" fill="#7C3AED" font-size="12" font-weight="700" text-anchor="end">Hybrid (¹⁴N/¹⁵N)</text>
      <text x="122" y="248" fill="${NAVY}" font-size="12" font-weight="700" text-anchor="end">Heavy (¹⁵N)</text>`,
    "Tubes show density bands top (light) to bottom (heavy) after 2 generations in ¹⁴N medium"
  ),

  "c12-bio-ch05-q31-hershey-chase-tubes": (() => {
    const cell = (x, y, lbl, sPel, sSup, pPel, pSup) => `
      <rect x="${x}" y="${y}" width="320" height="140" rx="12" fill="#FFFFFF" stroke="${BORDER}" stroke-width="1.8"/>
      <circle cx="${x + 26}" cy="${y + 24}" r="14" fill="#EFF6FF" stroke="${BLUE}" stroke-width="2"/>
      <text x="${x + 26}" y="${y + 29}" fill="${NAVY}" font-size="13" font-weight="800" text-anchor="middle">${lbl}</text>
      <text x="${x + 108}" y="${y + 24}" fill="${NAVY}" font-size="12" font-weight="700" text-anchor="middle">³⁵S Batch</text>
      <text x="${x + 248}" y="${y + 24}" fill="${NAVY}" font-size="12" font-weight="700" text-anchor="middle">³²P Batch</text>
      <rect x="${x + 48}" y="${y + 36}" width="120" height="40" rx="6" fill="#F1F5F9" stroke="${BORDER}"/>
      <text x="${x + 108}" y="${y + 53}" fill="${SLATE}" font-size="10.5" font-weight="700" text-anchor="middle">Supernatant</text>
      <text x="${x + 108}" y="${y + 68}" fill="${sSup ? ROSE : EMERALD}" font-size="10.5" font-weight="700" text-anchor="middle">${sSup ? "Radioactive (³⁵S)" : "No radioactivity"}</text>
      <rect x="${x + 48}" y="${y + 82}" width="120" height="40" rx="6" fill="#E2E8F0" stroke="${BORDER}"/>
      <text x="${x + 108}" y="${y + 99}" fill="${SLATE}" font-size="10.5" font-weight="700" text-anchor="middle">Bacterial Pellet</text>
      <text x="${x + 108}" y="${y + 114}" fill="${sPel ? ROSE : EMERALD}" font-size="10.5" font-weight="700" text-anchor="middle">${sPel ? "Radioactive (³⁵S)" : "No radioactivity"}</text>
      <rect x="${x + 188}" y="${y + 36}" width="120" height="40" rx="6" fill="#F1F5F9" stroke="${BORDER}"/>
      <text x="${x + 248}" y="${y + 53}" fill="${SLATE}" font-size="10.5" font-weight="700" text-anchor="middle">Supernatant</text>
      <text x="${x + 248}" y="${y + 68}" fill="${pSup ? ROSE : EMERALD}" font-size="10.5" font-weight="700" text-anchor="middle">${pSup ? "Radioactive (³²P)" : "No radioactivity"}</text>
      <rect x="${x + 188}" y="${y + 82}" width="120" height="40" rx="6" fill="#E2E8F0" stroke="${BORDER}"/>
      <text x="${x + 248}" y="${y + 99}" fill="${SLATE}" font-size="10.5" font-weight="700" text-anchor="middle">Bacterial Pellet</text>
      <text x="${x + 248}" y="${y + 114}" fill="${pPel ? ROSE : EMERALD}" font-size="10.5" font-weight="700" text-anchor="middle">${pPel ? "Radioactive (³²P)" : "No radioactivity"}</text>`;
    return wrap(
      700,
      390,
      "Hershey–Chase Centrifugation Results — Choose Correct Option",
      cell(22, 74, "A", true, false, false, true) +
        cell(358, 74, "B", true, true, false, false) +
        cell(22, 226, "C", false, false, true, true) +
        cell(358, 226, "D", false, true, true, false)
    );
  })(),

  "c12-bio-ch05-q50-dna-insertion": wrap(
    720,
    250,
    "DNA Strand — Candidate Thymine (T) Insertion Positions",
    `
    <text x="64" y="158" fill="${NAVY}" font-size="26" font-weight="800">3'</text>
    <text x="652" y="158" fill="${NAVY}" font-size="26" font-weight="800">5'</text>
    ${"TCCACCCGATGC"
      .split("")
      .map(
        (ch, i) => `
      <rect x="${108 + i * 44}" y="124" width="38" height="46" rx="7" fill="#FFFFFF" stroke="${BORDER}" stroke-width="1.8"/>
      <text x="${127 + i * 44}" y="156" fill="${NAVY}" font-size="23" font-weight="800" text-anchor="middle">${ch}</text>`
      )
      .join("")}
    ${[
      { lbl: "A", idx: 3 },
      { lbl: "B", idx: 6 },
      { lbl: "C", idx: 8 },
      { lbl: "D", idx: 10 },
    ]
      .map((p) => {
        const ax = 105 + p.idx * 44;
        return `
        <line x1="${ax}" y1="90" x2="${ax}" y2="120" stroke="${ROSE}" stroke-width="2.6" marker-end="url(#arrRose)"/>
        <circle cx="${ax}" cy="78" r="14" fill="#FEF3C7" stroke="${GOLD}" stroke-width="2.2"/>
        <text x="${ax}" y="83" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="middle">${p.lbl}</text>`;
      })
      .join("")}`,
    "Positions A, B, C and D show where a single thymine (T) nucleotide could be inserted"
  ),

  "c12-bio-ch05-q52-polynucleotide-bond": wrap(
    540,
    330,
    "Schematic DNA Polynucleotide Chain — Identify Dotted Bond",
    `
    ${[0, 1, 2, 3]
      .map((i) => {
        const y = 98 + i * 54;
        return `
        <text x="148" y="${y + 6}" fill="${NAVY}" font-size="20" font-weight="800" text-anchor="middle">S</text>
        <text x="214" y="${y + 6}" fill="${BLUE}" font-size="20" font-weight="800" text-anchor="middle">B</text>
        <line x1="164" y1="${y}" x2="198" y2="${y}" stroke="${NAVY}" stroke-width="2.2"/>
        <line x1="232" y1="${y}" x2="308" y2="${y}" stroke="${ROSE}" stroke-width="3" stroke-dasharray="7,6"/>
        <text x="326" y="${y + 6}" fill="${BLUE}" font-size="20" font-weight="800" text-anchor="middle">B</text>
        <line x1="342" y1="${y}" x2="376" y2="${y}" stroke="${NAVY}" stroke-width="2.2"/>
        <text x="392" y="${y + 6}" fill="${NAVY}" font-size="20" font-weight="800" text-anchor="middle">S</text>
        ${
          i < 3
            ? `<line x1="138" y1="${y + 8}" x2="110" y2="${y + 27}" stroke="${NAVY}" stroke-width="2.2"/>
               <line x1="110" y1="${y + 27}" x2="138" y2="${y + 46}" stroke="${NAVY}" stroke-width="2.2"/>
               <text x="96" y="${y + 33}" fill="${TEAL}" font-size="18" font-weight="800" text-anchor="middle">P</text>
               <line x1="402" y1="${y + 8}" x2="430" y2="${y + 27}" stroke="${NAVY}" stroke-width="2.2"/>
               <line x1="430" y1="${y + 27}" x2="402" y2="${y + 46}" stroke="${NAVY}" stroke-width="2.2"/>
               <text x="444" y="${y + 33}" fill="${TEAL}" font-size="18" font-weight="800" text-anchor="middle">P</text>`
            : ""
        }`;
      })
      .join("")}`,
    "S = Sugar, P = Phosphate, B = Nitrogenous base (identify the dashed bond between complementary bases)"
  ),

  "c12-bio-ch05-q62-central-dogma": wrap(
    760,
    250,
    "Central Dogma of Molecular Biology — Identify P, Q and R",
    `
    <path d="M 100 112 C 62 62, 168 62, 132 112" fill="none" stroke="${BLUE}" stroke-width="3" marker-end="url(#arrBlue)"/>
    <circle cx="115" cy="70" r="16" fill="#FEF3C7" stroke="${GOLD}" stroke-width="2.5"/>
    <text x="115" y="76" fill="${NAVY}" font-size="16" font-weight="800" text-anchor="middle">P</text>
    <rect x="64" y="118" width="110" height="58" rx="12" fill="#DBEAFE" stroke="${BLUE}" stroke-width="2.5"/>
    <text x="119" y="154" fill="${NAVY}" font-size="22" font-weight="800" text-anchor="middle">DNA</text>

    <line x1="176" y1="147" x2="314" y2="147" stroke="${NAVY}" stroke-width="3" marker-end="url(#arr)"/>
    <text x="245" y="136" fill="${SLATE}" font-size="13" font-weight="700" text-anchor="middle">Transcription</text>

    <rect x="322" y="118" width="114" height="58" rx="12" fill="#FEF3C7" stroke="${GOLD}" stroke-width="2.5"/>
    <text x="379" y="155" fill="${NAVY}" font-size="24" font-weight="800" text-anchor="middle">Q</text>

    <line x1="438" y1="147" x2="578" y2="147" stroke="${NAVY}" stroke-width="3" marker-end="url(#arr)"/>
    <circle cx="508" cy="122" r="16" fill="#FEF3C7" stroke="${GOLD}" stroke-width="2.5"/>
    <text x="508" y="128" fill="${NAVY}" font-size="16" font-weight="800" text-anchor="middle">R</text>

    <rect x="586" y="118" width="128" height="58" rx="12" fill="#DCFCE7" stroke="${EMERALD}" stroke-width="2.5"/>
    <text x="650" y="154" fill="${NAVY}" font-size="21" font-weight="800" text-anchor="middle">Protein</text>`,
    "Flow of genetic information proposed by Francis Crick"
  ),

  "c12-bio-ch05-q68-prokaryote-transcription": wrap(
    760,
    310,
    "Transcription Initiation in Prokaryotes — Identify X, Y and Z",
    `
    <text x="48" y="142" fill="${NAVY}" font-size="16" font-weight="800">3'</text>
    <text x="48" y="182" fill="${NAVY}" font-size="16" font-weight="800">5'</text>
    <text x="708" y="142" fill="${NAVY}" font-size="16" font-weight="800">5'</text>
    <text x="708" y="182" fill="${NAVY}" font-size="16" font-weight="800">3'</text>
    <path d="M 76 138 Q 120 112 164 138 Q 220 110 296 138 Q 370 162 430 138 Q 520 114 600 138 L 700 138" fill="none" stroke="${NAVY}" stroke-width="2.6"/>
    <path d="M 76 176 Q 120 202 164 176 Q 220 204 296 176 Q 370 152 430 176 Q 520 200 600 176 L 700 176" fill="none" stroke="${NAVY}" stroke-width="2.6"/>
    <!-- Transcription bubble highlight -->
    <ellipse cx="228" cy="158" rx="76" ry="38" fill="#EFF6FF" stroke="${BLUE}" stroke-width="2.2"/>
    <ellipse cx="232" cy="176" rx="46" ry="24" fill="#DBEAFE" stroke="${BLUE}" stroke-width="2.4"/>
    <circle cx="206" cy="178" r="10" fill="${GOLD}" stroke="${NAVY}" stroke-width="2"/>
    <!-- Labels -->
    <line x1="226" y1="120" x2="226" y2="88" stroke="${NAVY}" stroke-width="2.2"/>
    <circle cx="226" cy="76" r="15" fill="#FEF3C7" stroke="${GOLD}" stroke-width="2.2"/>
    <text x="226" y="81" fill="${NAVY}" font-size="15" font-weight="800" text-anchor="middle">X</text>
    <line x1="206" y1="188" x2="178" y2="250" stroke="${NAVY}" stroke-width="2.2"/>
    <circle cx="170" cy="264" r="15" fill="#FEF3C7" stroke="${GOLD}" stroke-width="2.2"/>
    <text x="170" y="269" fill="${NAVY}" font-size="15" font-weight="800" text-anchor="middle">Y</text>
    <line x1="266" y1="194" x2="316" y2="250" stroke="${NAVY}" stroke-width="2.2"/>
    <circle cx="328" cy="264" r="15" fill="#FEF3C7" stroke="${GOLD}" stroke-width="2.2"/>
    <text x="328" y="269" fill="${NAVY}" font-size="15" font-weight="800" text-anchor="middle">Z</text>`,
    "Identify region X, initiation factor Y and enzyme Z"
  ),

  "c12-bio-ch05-q70-dna-fingerprinting": (() => {
    const lane = (x, title, ys, bg) => `
      <rect x="${x}" y="82" width="110" height="260" rx="8" fill="${bg}" stroke="${NAVY}" stroke-width="2"/>
      <text x="${x + 55}" y="106" fill="${NAVY}" font-size="13.5" font-weight="800" text-anchor="middle">${title}</text>
      <line x1="${x + 12}" y1="116" x2="${x + 98}" y2="116" stroke="${BORDER}" stroke-width="1.4"/>
      ${ys.map((by) => `<rect x="${x + 18}" y="${by}" width="74" height="10" rx="2" fill="${NAVY}"/>`).join("")}`;
    // Child X has 6 bands: 3 shared with Ind 1 (134, 198, 266) and 3 shared with Ind 3 (166, 232, 304); Ind 2 shares 0.
    return wrap(
      620,
      380,
      "DNA Fingerprinting (VNTR) Gel — Paternity Match",
      lane(52, "Child X", [134, 166, 198, 232, 266, 304], "#EFF6FF") +
        lane(188, "Individual 1", [134, 150, 198, 266, 286, 322], "#FFFFFF") +
        lane(324, "Individual 2", [148, 182, 216, 250, 290, 320], "#FFFFFF") +
        lane(460, "Individual 3", [122, 166, 232, 276, 304, 324], "#FFFFFF"),
      "Compare bands of Child X against Individuals 1, 2 & 3"
    );
  })(),

  "c12-bio-ch05-q80-transcription-unit-xy": wrap(
    720,
    240,
    "Schematic Transcription Unit — Identify ‘X’ and ‘Y’",
    `
    <rect x="110" y="102" width="110" height="72" rx="8" fill="#FEF3C7" stroke="#D97706" stroke-width="2.4"/>
    <text x="165" y="146" fill="${NAVY}" font-size="24" font-weight="800" text-anchor="middle">‘X’</text>
    <rect x="224" y="102" width="272" height="72" rx="8" fill="#DBEAFE" stroke="${BLUE}" stroke-width="2.4"/>
    <text x="360" y="144" fill="${NAVY}" font-size="18" font-weight="700" text-anchor="middle">Structural Gene</text>
    <rect x="500" y="102" width="110" height="72" rx="8" fill="#DCFCE7" stroke="${EMERALD}" stroke-width="2.4"/>
    <text x="555" y="146" fill="${NAVY}" font-size="24" font-weight="800" text-anchor="middle">‘Y’</text>
    <line x1="68" y1="122" x2="652" y2="122" stroke="${NAVY}" stroke-width="2.4"/>
    <line x1="68" y1="154" x2="652" y2="154" stroke="${NAVY}" stroke-width="2.4"/>
    <text x="56" y="127" fill="${NAVY}" font-size="15" font-weight="800" text-anchor="end">3'</text>
    <text x="664" y="127" fill="${NAVY}" font-size="15" font-weight="800">5'</text>
    <text x="56" y="159" fill="${NAVY}" font-size="15" font-weight="800" text-anchor="end">5'</text>
    <text x="664" y="159" fill="${NAVY}" font-size="15" font-weight="800">3'</text>`
  ),

  "c12-bio-ch05-q90-replication-fork-ab-cd": wrap(
    640,
    310,
    "Replicating Fork — Identify Polarity of Strands a–b & c–d",
    `
    <text x="292" y="96" fill="${NAVY}" font-size="18" font-weight="800" text-anchor="end">b</text>
    <text x="348" y="96" fill="${NAVY}" font-size="18" font-weight="800">c</text>
    <path d="M 304 90 L 304 176 L 210 264" fill="none" stroke="${NAVY}" stroke-width="3.5"/>
    <path d="M 336 90 L 336 176 L 430 264" fill="none" stroke="${NAVY}" stroke-width="3.5"/>
    <line x1="306" y1="110" x2="334" y2="110" stroke="${SLATE}" stroke-width="1.8"/>
    <line x1="306" y1="128" x2="334" y2="128" stroke="${SLATE}" stroke-width="1.8"/>
    <line x1="306" y1="146" x2="334" y2="146" stroke="${SLATE}" stroke-width="1.8"/>
    <line x1="306" y1="164" x2="334" y2="164" stroke="${SLATE}" stroke-width="1.8"/>
    <text x="196" y="274" fill="${NAVY}" font-size="18" font-weight="800" text-anchor="end">a</text>
    <text x="444" y="274" fill="${NAVY}" font-size="18" font-weight="800">d</text>
    <!-- Continuous strand on left template (3'->5') -->
    <line x1="234" y1="262" x2="306" y2="194" stroke="${EMERALD}" stroke-width="3.5" marker-end="url(#arr)"/>
    <text x="180" y="220" fill="${EMERALD}" font-size="12.5" font-weight="700" text-anchor="middle">Continuous</text>
    <!-- Discontinuous strand on right template (5'->3') -->
    <line x1="358" y1="214" x2="338" y2="194" stroke="${BLUE}" stroke-width="3.5"/>
    <line x1="386" y1="242" x2="366" y2="222" stroke="${BLUE}" stroke-width="3.5"/>
    <line x1="412" y1="268" x2="394" y2="250" stroke="${BLUE}" stroke-width="3.5"/>
    <text x="468" y="220" fill="${BLUE}" font-size="12.5" font-weight="700" text-anchor="middle">Discontinuous</text>`
  ),

  "c12-bio-ch05-q91-sickle-cell-hb": (() => {
    const aas = ["Val", "His", "Leu", "Thr", "Pro", "Glu", "Glu"];
    const dnas = ["CAT", "GTA", "AAT", "TGA", "GGA", "CTT", "CTC"];
    return wrap(
      760,
      280,
      "Part of β-Globin Haemoglobin Chain & DNA Strand",
      aas
        .map((aa, i) => {
          const cx = 112 + i * 84;
          const hl = i === 5;
          return `
          <rect x="${cx - 32}" y="86" width="64" height="36" rx="8" fill="${hl ? "#FEE2E2" : "#EFF6FF"}" stroke="${hl ? ROSE : BLUE}" stroke-width="2"/>
          <text x="${cx}" y="110" fill="${NAVY}" font-size="16" font-weight="800" text-anchor="middle">${aa}</text>
          <line x1="${cx}" y1="122" x2="${cx}" y2="178" stroke="${SLATE}" stroke-width="2" stroke-dasharray="3,3"/>
          <rect x="${cx - 32}" y="178" width="64" height="36" rx="8" fill="${hl ? "#FEF3C7" : "#FFFFFF"}" stroke="${hl ? GOLD : BORDER}" stroke-width="2"/>
          <text x="${cx}" y="202" fill="${NAVY}" font-size="16" font-weight="800" text-anchor="middle">${dnas[i]}</text>
          ${hl ? `<text x="${cx}" y="232" fill="${ROSE}" font-size="16" font-weight="800" text-anchor="middle">*</text>` : ""}`;
        })
        .join("") +
        `<line x1="64" y1="150" x2="660" y2="150" stroke="${NAVY}" stroke-width="2.6"/>
         <text x="676" y="109" fill="${SLATE}" font-size="12" font-weight="700">Hb chain</text>
         <text x="676" y="155" fill="${SLATE}" font-size="12" font-weight="700">mRNA</text>
         <text x="676" y="201" fill="${SLATE}" font-size="12" font-weight="700">DNA</text>`,
      "Key: Val = valine, His = histidine, Leu = leucine, Thr = threonine, Pro = proline, Glu = glutamic acid"
    );
  })(),

  "c12-bio-ch05-q94-three-forks": wrap(
    680,
    310,
    "Replicating Forks of DNA in E. coli — (i), (ii) and (iii)",
    drawForkPanel(122, 74, "(i)", "3'", "5'", "5'", "3'", "up", "down") +
      drawForkPanel(340, 74, "(ii)", "5'", "3'", "3'", "5'", "up", "down") +
      drawForkPanel(558, 74, "(iii)", "3'", "5'", "5'", "3'", "down", "down")
  ),

  "c12-bio-ch05-q95-ds-polynucleotide": (() => {
    const pairs = [
      ["A", "T", 2],
      ["T", "A", 2],
      ["G", "C", 3],
      ["C", "G", 3],
    ];
    return wrap(
      760,
      330,
      "Double-Stranded Polynucleotide Chain of DNA (4 Base Pairs)",
      `
      <text x="66" y="114" fill="${NAVY}" font-size="16" font-weight="800">5'</text>
      <text x="688" y="114" fill="${NAVY}" font-size="16" font-weight="800">3'-OH</text>
      <text x="66" y="264" fill="${NAVY}" font-size="16" font-weight="800">3'-OH</text>
      <text x="688" y="264" fill="${NAVY}" font-size="16" font-weight="800">5'</text>
      <line x1="112" y1="108" x2="660" y2="108" stroke="${NAVY}" stroke-width="2.6"/>
      <line x1="112" y1="258" x2="660" y2="258" stroke="${NAVY}" stroke-width="2.6"/>
      ${pairs
        .map(([t, b, h], i) => {
          const cx = 176 + i * 136;
          const hLines = Array.from({ length: h })
            .map((_, k) => {
              const ox = (k - (h - 1) / 2) * 8;
              return `<line x1="${cx + ox}" y1="168" x2="${cx + ox}" y2="198" stroke="${ROSE}" stroke-width="2" stroke-dasharray="4,3"/>`;
            })
            .join("");
          return `
          <circle cx="${cx - 52}" cy="108" r="14" fill="#CCFBF1" stroke="${TEAL}" stroke-width="2"/>
          <text x="${cx - 52}" y="113" fill="${NAVY}" font-size="13" font-weight="800" text-anchor="middle">P</text>
          <polygon points="${cx - 18},104 ${cx + 18},104 ${cx + 14},126 ${cx - 14},126" fill="#DBEAFE" stroke="${BLUE}" stroke-width="2"/>
          <text x="${cx}" y="120" fill="${NAVY}" font-size="11" font-weight="700" text-anchor="middle">S</text>
          <rect x="${cx - 16}" y="132" width="32" height="32" rx="6" fill="#FEF3C7" stroke="${GOLD}" stroke-width="2"/>
          <text x="${cx}" y="154" fill="${NAVY}" font-size="17" font-weight="800" text-anchor="middle">${t}</text>
          ${hLines}
          <rect x="${cx - 16}" y="202" width="32" height="32" rx="6" fill="#FEF3C7" stroke="${GOLD}" stroke-width="2"/>
          <text x="${cx}" y="224" fill="${NAVY}" font-size="17" font-weight="800" text-anchor="middle">${b}</text>
          <polygon points="${cx - 14},240 ${cx + 14},240 ${cx + 18},262 ${cx - 18},262" fill="#DBEAFE" stroke="${BLUE}" stroke-width="2"/>
          <text x="${cx}" y="256" fill="${NAVY}" font-size="11" font-weight="700" text-anchor="middle">S</text>
          <circle cx="${cx + 52}" cy="258" r="14" fill="#CCFBF1" stroke="${TEAL}" stroke-width="2"/>
          <text x="${cx + 52}" y="263" fill="${NAVY}" font-size="13" font-weight="800" text-anchor="middle">P</text>`;
        })
        .join("")}`,
      "Each strand has 4 nucleotides (S = deoxyribose sugar, P = phosphate, A/T/G/C = bases)"
    );
  })(),

  "c12-bio-ch05-q115-lac-operon-x": drawLacOperon(
    "The lac Operon in E. coli — Identify Molecule ‘X’",
    true,
    "Diagrammatic representation of the lac operon in the absence of inducer"
  ),

  "c12-bio-ch05-q120-nucleosome-pq": drawNucleosome("Nucleosome Structure — Identify Labels P and Q", "pq"),

  "c12-bio-ch05-q121-dna-stick": wrap(
    700,
    300,
    "Single Strand of DNA (‘Stick’ Diagram) — Bonds (a) & (b)",
    `
    <!-- Vertical sugar sticks -->
    <line x1="200" y1="120" x2="200" y2="232" stroke="${NAVY}" stroke-width="3.5"/>
    <line x1="360" y1="120" x2="360" y2="232" stroke="${NAVY}" stroke-width="3.5"/>
    <line x1="520" y1="120" x2="520" y2="232" stroke="${NAVY}" stroke-width="3.5"/>
    <!-- Bases A, T, G -->
    <rect x="180" y="76" width="40" height="38" rx="6" fill="#FEF3C7" stroke="${GOLD}" stroke-width="2.2"/>
    <text x="200" y="102" fill="${NAVY}" font-size="20" font-weight="800" text-anchor="middle">A</text>
    <rect x="340" y="76" width="40" height="38" rx="6" fill="#FEF3C7" stroke="${GOLD}" stroke-width="2.2"/>
    <text x="360" y="102" fill="${NAVY}" font-size="20" font-weight="800" text-anchor="middle">T</text>
    <rect x="500" y="76" width="40" height="38" rx="6" fill="#FEF3C7" stroke="${GOLD}" stroke-width="2.2"/>
    <text x="520" y="102" fill="${NAVY}" font-size="20" font-weight="800" text-anchor="middle">G</text>
    <!-- Slanting bond (a): P to 5' -->
    <line x1="122" y1="168" x2="200" y2="232" stroke="${ROSE}" stroke-width="3"/>
    <circle cx="110" cy="160" r="20" fill="#CCFBF1" stroke="${TEAL}" stroke-width="2.4"/>
    <text x="110" y="167" fill="${NAVY}" font-size="18" font-weight="800" text-anchor="middle">P</text>
    <text x="148" y="218" fill="${ROSE}" font-size="15" font-weight="800">(a)</text>
    <!-- Slanting bond (b): 3' to 5' -->
    <line x1="200" y1="158" x2="360" y2="232" stroke="${BLUE}" stroke-width="3"/>
    <text x="276" y="220" fill="${BLUE}" font-size="15" font-weight="800">(b)</text>
    <line x1="360" y1="158" x2="520" y2="232" stroke="${BLUE}" stroke-width="3"/>
    <!-- Terminal 3'-OH -->
    <line x1="520" y1="158" x2="594" y2="204" stroke="${NAVY}" stroke-width="2.6"/>
    <circle cx="614" cy="212" r="22" fill="#DCFCE7" stroke="${EMERALD}" stroke-width="2.4"/>
    <text x="614" y="218" fill="${NAVY}" font-size="15" font-weight="800" text-anchor="middle">OH</text>
    <!-- Polarity marks -->
    <text x="210" y="152" fill="${SLATE}" font-size="14" font-weight="700">3'</text>
    <text x="370" y="152" fill="${SLATE}" font-size="14" font-weight="700">3'</text>
    <text x="530" y="152" fill="${SLATE}" font-size="14" font-weight="700">3'</text>
    <text x="196" y="254" fill="${SLATE}" font-size="14" font-weight="700" text-anchor="middle">5'</text>
    <text x="360" y="254" fill="${SLATE}" font-size="14" font-weight="700" text-anchor="middle">5'</text>
    <text x="520" y="254" fill="${SLATE}" font-size="14" font-weight="700" text-anchor="middle">5'</text>
    <text x="614" y="254" fill="${SLATE}" font-size="14" font-weight="700" text-anchor="middle">3'</text>`
  ),

  "c12-bio-ch05-q127-beads-on-string": wrap(
    740,
    240,
    "Electron Micrograph Schematic — Chromatin Fibres",
    `
    <rect x="44" y="76" width="652" height="122" rx="14" fill="#E2E8F0" stroke="${BORDER}" stroke-width="1.8"/>
    <path d="M 68 156 Q 112 96 154 148 Q 198 188 242 128 Q 288 86 336 150 Q 386 190 434 126 Q 482 88 530 148 Q 578 188 624 124 Q 652 98 672 132" fill="none" stroke="#334155" stroke-width="2.6"/>
    ${[
      [84, 138],
      [124, 114],
      [164, 158],
      [206, 166],
      [246, 124],
      [290, 102],
      [330, 144],
      [374, 170],
      [414, 144],
      [454, 108],
      [498, 118],
      [538, 156],
      [584, 164],
      [626, 122],
      [662, 118],
    ]
      .map(
        ([bx, by]) => `<circle cx="${bx}" cy="${by}" r="11" fill="${NAVY}" stroke="#F8FAFC" stroke-width="2"/>`
      )
      .join("")}`,
    "High-magnification schematic showing dark spherical bodies linked along a thin thread"
  ),

  "c12-bio-ch05-q154-nucleosome-abc": drawNucleosome(
    "DNA Packaging Unit — Identify Parts a, b and c",
    "abc"
  ),

  "c12-bio-ch05-q156-mrna-ab": wrap(
    720,
    220,
    "mRNA Segment Ready for Translation — Codons ‘a’ & ‘b’",
    `
    <text x="58" y="138" fill="${NAVY}" font-size="20" font-weight="800">5'</text>
    <text x="662" y="138" fill="${NAVY}" font-size="20" font-weight="800">3'</text>
    <line x1="88" y1="132" x2="646" y2="132" stroke="${NAVY}" stroke-width="4"/>
    <rect x="116" y="102" width="110" height="58" rx="10" fill="#DCFCE7" stroke="${EMERALD}" stroke-width="2.5"/>
    <text x="171" y="139" fill="${NAVY}" font-size="22" font-weight="800" text-anchor="middle">AUG</text>
    <rect x="492" y="102" width="110" height="58" rx="10" fill="#FEE2E2" stroke="${ROSE}" stroke-width="2.5"/>
    <text x="547" y="139" fill="${NAVY}" font-size="22" font-weight="800" text-anchor="middle">UAA</text>
    <text x="358" y="122" fill="${SLATE}" font-size="14" font-weight="700" text-anchor="middle">Coding codons (polypeptide)</text>
    <text x="171" y="88" fill="${EMERALD}" font-size="16" font-weight="800" text-anchor="middle">‘a’</text>
    <text x="547" y="88" fill="${ROSE}" font-size="16" font-weight="800" text-anchor="middle">‘b’</text>`
  ),

  "c12-bio-ch05-q159-transcription-unit-cd": wrap(
    740,
    270,
    "Complete Transcription Unit — Strands A, B & Regions (C), (D)",
    `
    <rect x="116" y="108" width="108" height="72" rx="8" fill="#FEF3C7" stroke="#D97706" stroke-width="2.4"/>
    <text x="170" y="152" fill="${NAVY}" font-size="22" font-weight="800" text-anchor="middle">(C)</text>
    <rect x="228" y="108" width="284" height="72" rx="8" fill="#DBEAFE" stroke="${BLUE}" stroke-width="2.4"/>
    <text x="370" y="149" fill="${NAVY}" font-size="18" font-weight="700" text-anchor="middle">Structural Gene</text>
    <rect x="516" y="108" width="108" height="72" rx="8" fill="#DCFCE7" stroke="${EMERALD}" stroke-width="2.4"/>
    <text x="570" y="152" fill="${NAVY}" font-size="22" font-weight="800" text-anchor="middle">(D)</text>
    <line x1="72" y1="126" x2="668" y2="126" stroke="${NAVY}" stroke-width="2.6"/>
    <line x1="72" y1="162" x2="668" y2="162" stroke="${NAVY}" stroke-width="2.6"/>
    <text x="60" y="131" fill="${NAVY}" font-size="16" font-weight="800" text-anchor="end">3'</text>
    <text x="680" y="131" fill="${NAVY}" font-size="16" font-weight="800">5'</text>
    <text x="60" y="167" fill="${NAVY}" font-size="16" font-weight="800" text-anchor="end">5'</text>
    <text x="680" y="167" fill="${NAVY}" font-size="16" font-weight="800">3'</text>
    <text x="370" y="92" fill="${BLUE}" font-size="14" font-weight="800" text-anchor="middle">Strand A (3' → 5')</text>
    <text x="370" y="210" fill="${SLATE}" font-size="14" font-weight="800" text-anchor="middle">Strand B (5' → 3')</text>`
  ),

  "c12-bio-ch05-q164-hnrna-intron-exon": wrap(
    760,
    240,
    "Primary Transcript (hnRNA) — Alternating Exons & Introns",
    `
    <text x="58" y="168" fill="${NAVY}" font-size="20" font-weight="800">5'</text>
    <text x="688" y="114" fill="${NAVY}" font-size="20" font-weight="800">3'</text>
    <path d="M 92 162 Q 260 120 420 124 T 676 108" fill="none" stroke="${BORDER}" stroke-width="14" stroke-linecap="round"/>
    <!-- Dark exons -->
    <path d="M 92 162 Q 140 150 184 141" fill="none" stroke="${NAVY}" stroke-width="14" stroke-linecap="round"/>
    <path d="M 248 131 Q 296 126 342 124" fill="none" stroke="${NAVY}" stroke-width="14" stroke-linecap="round"/>
    <path d="M 412 124 Q 460 123 506 119" fill="none" stroke="${NAVY}" stroke-width="14" stroke-linecap="round"/>
    <path d="M 578 113 Q 626 110 676 108" fill="none" stroke="${NAVY}" stroke-width="14" stroke-linecap="round"/>
    <line x1="142" y1="146" x2="112" y2="108" stroke="${NAVY}" stroke-width="2"/>
    <text x="108" y="100" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="middle">Exon</text>
    <line x1="216" y1="136" x2="216" y2="96" stroke="${SLATE}" stroke-width="2"/>
    <text x="216" y="88" fill="${SLATE}" font-size="14" font-weight="800" text-anchor="middle">Intron</text>`,
    "Eukaryotic primary transcript (hnRNA) before post-transcriptional processing"
  ),

  "c12-bio-ch05-q165-blank-fork": wrap(
    540,
    310,
    "Template DNA Replicating Fork (Complete & Label)",
    `
    <text x="228" y="96" fill="${NAVY}" font-size="20" font-weight="800" text-anchor="end">5'</text>
    <text x="312" y="96" fill="${NAVY}" font-size="20" font-weight="800">3'</text>
    <path d="M 246 84 L 246 184 L 156 268" fill="none" stroke="${NAVY}" stroke-width="4"/>
    <path d="M 294 84 L 294 184 L 384 268" fill="none" stroke="${NAVY}" stroke-width="4"/>
    <text x="142" y="278" fill="${NAVY}" font-size="20" font-weight="800" text-anchor="end">3'</text>
    <text x="398" y="278" fill="${NAVY}" font-size="20" font-weight="800">5'</text>`,
    "Identify the structure and polarity-dependent synthesis on both template strands"
  ),

  "c12-bio-ch05-q172-translation-xx": wrap(
    760,
    320,
    "Schematic Representation of Translation — Polarity ‘X’ to ‘X’",
    `
    <!-- Ribosome large subunit -->
    <path d="M 236 180 C 236 96, 514 96, 514 180 Z" fill="#DBEAFE" stroke="${BLUE}" stroke-width="2.6"/>
    <text x="320" y="160" fill="${NAVY}" font-size="12" font-weight="700" text-anchor="middle">Large subunit</text>
    <!-- Ribosome small subunit -->
    <ellipse cx="375" cy="212" rx="134" ry="34" fill="#EFF6FF" stroke="${BLUE}" stroke-width="2.4"/>
    <!-- mRNA ribbon -->
    <rect x="92" y="182" width="576" height="32" rx="8" fill="#FEF3C7" stroke="#D97706" stroke-width="2.2"/>
    <circle cx="62" cy="198" r="18" fill="#FEF3C7" stroke="${GOLD}" stroke-width="2.5"/>
    <text x="62" y="204" fill="${NAVY}" font-size="17" font-weight="800" text-anchor="middle">X</text>
    <circle cx="698" cy="198" r="18" fill="#FEF3C7" stroke="${GOLD}" stroke-width="2.5"/>
    <text x="698" y="204" fill="${NAVY}" font-size="17" font-weight="800" text-anchor="middle">X</text>
    <!-- Codons on mRNA -->
    <text x="150" y="204" fill="${NAVY}" font-size="15" font-weight="800" text-anchor="middle">AUG</text>
    <text x="234" y="204" fill="${NAVY}" font-size="15" font-weight="800" text-anchor="middle">CUU</text>
    <text x="320" y="204" fill="${NAVY}" font-size="15" font-weight="800" text-anchor="middle">GGA</text>
    <text x="410" y="204" fill="${NAVY}" font-size="15" font-weight="800" text-anchor="middle">UAC</text>
    <rect x="466" y="186" width="66" height="24" rx="5" fill="#FEE2E2" stroke="${ROSE}" stroke-width="2"/>
    <text x="499" y="203" fill="${ROSE}" font-size="15" font-weight="800" text-anchor="middle">UAA</text>
    <text x="598" y="204" fill="${SLATE}" font-size="16" font-weight="700" text-anchor="middle">• • •</text>
    <!-- Growing polypeptide beads -->
    <line x1="410" y1="182" x2="410" y2="146" stroke="${NAVY}" stroke-width="2.4"/>
    ${[
      [410, 146, "Tyr"],
      [446, 130, "Gly"],
      [476, 102, "Leu"],
      [446, 78, "Met"],
    ]
      .map(
        ([cx, cy, lbl]) => `
        <circle cx="${cx}" cy="${cy}" r="16" fill="#DCFCE7" stroke="${EMERALD}" stroke-width="2.2"/>
        <text x="${cx}" y="${cy + 5}" fill="${NAVY}" font-size="11" font-weight="800" text-anchor="middle">${lbl}</text>`
      )
      .join("")}`,
    "Ribosome positioned on mRNA segment during translation"
  ),

  "c12-bio-ch05-q192-lac-operon-full": drawLacOperon(
    "Schematic Representation of the Genes of the lac Operon",
    false,
    "Genes labelled i, p, o, z, y and a along the E. coli DNA segment"
  ),
};

const names = Object.keys(DIAGRAMS);
for (const name of names) {
  const svg = DIAGRAMS[name];
  const m = svg.match(/viewBox="0 0 (\d+) (\d+)"/);
  const w = m ? Number(m[1]) : 760;
  const h = m ? Number(m[2]) : 360;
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
