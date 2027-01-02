import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";

const SVG_DIR = path.resolve(process.cwd(), "scripts/diagrams");
const BW_SVG_DIR = path.resolve(process.cwd(), "scripts/diagrams_bw");
const PNG_DIR = "/tmp/sabjab_phy_bw_diagrams";
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

fs.mkdirSync(BW_SVG_DIR, { recursive: true });
fs.mkdirSync(PNG_DIR, { recursive: true });

// Only diagrams whose questions ACTUALLY give a figure/graph/circuit to read.
// All "draw / sketch / plot" questions keep imageUrl = "" and show their colored diagram in solutionImageUrl!
const QUESTION_BW_DIAGRAMS = [
  "c12-phy-ch01-q07-triangle",
  "c12-phy-ch01-q08-f-vs-invr2",
  "c12-phy-ch01-q09-accel-graphs",
  "c12-phy-ch01-q19-sphere-paths",
  "c12-phy-ch01-q21-f-vs-invr2-angles",
  "c12-phy-ch01-q26-ring-ar",
  "c12-phy-ch01-q44-gaussian-sphere",
  "c12-phy-ch01-q54-induction-spheres",
  "c12-phy-ch01-q59-neg-charge-ab",
  "c12-phy-ch01-q69-irregular-surface",
  "c12-phy-ch01-q75-two-dipoles-axes",
  "c12-phy-ch01-q93-dipoles-120deg",
  "c12-phy-ch01-q101-triangle-eq",
  "c12-phy-ch01-q103-resistor-bridge",
  "c12-phy-ch01-q104-plates-deflection",
  "c12-phy-ch01-q106-parallel-wires",
  "c12-phy-ch01-q108-cube-flux",
  "c12-phy-ch01-q111-sheet-pqr",
  "c12-phy-ch01-q113-cap-network-7v",
  "c12-phy-ch01-q114-cap-network-5v",
  "c12-phy-ch01-q118-square-charges",
  "c12-phy-ch01-q119-triangle-charges",
  "c12-phy-ch01-q126-shell-q-half",
  "c12-phy-ch01-q129-cube-offset",
  "c12-phy-ch01-q136-electron-plates",
  "c12-phy-ch01-q142-two-wires-p",
  "c12-phy-ch01-q144-cube-origin",
  "c12-phy-ch01-q147-square-diagonals",
  "c12-phy-ch01-q169-triangle-10cm",
  "c12-phy-ch08-q11-energy-wavelength",
];

// Explicit per-diagram spoiler removals before monochrome conversion
const stripSpoilers = (name, svg) => {
  let out = svg;

  // 1. Remove header banner (navy bar + title + gold SabJab.com text)
  out = out.replace(/<rect x="0" y="0" width="\d+" height="52"[^>]*\/>/g, "");
  out = out.replace(/<rect x="0" y="34" width="\d+" height="18"[^>]*\/>/g, "");
  out = out.replace(/<text x="22" y="33"[^>]*>[\s\S]*?<\/text>/g, "");
  out = out.replace(/<text x="\d+" y="32" fill="#F5B700"[^>]*>SabJab\.com<\/text>/g, "");

  // 2. Remove bottom subtitle spoiler caption (always last text with font-size="11.5" text-anchor="middle" before </svg>)
  out = out.replace(/<text x="\d+(?:\.\d+)?" y="\d+(?:\.\d+)?" fill="#475569" font-size="11\.5" text-anchor="middle">[\s\S]*?<\/text>\s*(?=<\/svg>)/g, "");

  // 3. Diagram-specific inline spoiler removals
  if (name === "c12-phy-ch01-q07-triangle") {
    // Remove red dashed AM = l answer arrow and label!
    out = out.replace(/<line x1="260" y1="108" x2="260" y2="216"[^>]*\/>/g, "");
    out = out.replace(/<text x="270" y="176"[^>]*>AM = l<\/text>/g, "");
  }
  if (name === "c12-phy-ch08-q11-energy-wavelength") {
    // Remove E = hν = hc / λ hint card!
    out = out.replace(/<rect x="302" y="96"[^>]*\/>/g, "");
    out = out.replace(/<text x="394" y="119"[^>]*>[\s\S]*?<\/text>/g, "");
    out = out.replace(/<text x="394" y="140"[^>]*>[\s\S]*?<\/text>/g, "");
  }
  if (name === "c12-phy-ch01-q147-square-diagonals") {
    out = out.replace(/Side = √2 m \(AO = BO = CO = DO = 1 m\)/g, "Side = √2 m");
  }
  if (name === "c12-phy-ch01-q101-triangle-eq") {
    // Keep only given triangle + M + 20 cm (remove hint wording if any)
    out = out.replace(/20 cm \(equilateral\)/g, "20 cm");
  }
  return out;
};

// Map EVERY chromatic fill/stroke strictly to pure crisp B&W / neutral grayscale exam-paper palette
const toMonochrome = (svg) => {
  let out = svg;

  // Convert outer canvas rect to clean white sheet with subtle thin black border
  out = out.replace(
    /<rect width="(\d+)" height="(\d+)" rx="18" fill="#F8FAFC"\/>/,
    '<rect width="$1" height="$2" rx="14" fill="#FFFFFF" stroke="#D1D5DB" stroke-width="1.5"/>'
  );

  // Convert solid colored charge circles (r="16" / white stroke / colored fill) to crisp B&W outlined circles
  out = out.replace(
    /<circle (cx="[^"]+" cy="[^"]+" r="1[456]") fill="(?:#DC2626|#2563EB|#0D9488|#059669|#D97706|#7C3AED|#0F1F44)" stroke="#FFFFFF" stroke-width="2"\/>\s*<text ([^>]+?)fill="#FFFFFF"/g,
    '<circle $1 fill="#FFFFFF" stroke="#111827" stroke-width="2.2"/>\n  <text $2fill="#111827"'
  );

  // Replace remaining solid colored dot circles (r <= 10)
  out = out.replace(
    /(<circle [^>]*?)fill="(?:#DC2626|#2563EB|#0D9488|#059669|#D97706|#7C3AED)"(\s+stroke="#FFFFFF")?/g,
    '$1fill="#111827"$2'
  );

  // Replace all light tinted fills with neutral grayscale or white
  const lightFillMap = {
    "#EFF6FF": "#F9FAFB",
    "#DBEAFE": "#F3F4F6",
    "#93C5FD": "#E5E7EB",
    "#60A5FA": "#D1D5DB",
    "#FEF2F2": "#F3F4F6",
    "#FEE2E2": "#E5E7EB",
    "#ECFDF5": "#F3F4F6",
    "#D1FAE5": "#E5E7EB",
    "#CCFBF1": "#E5E7EB",
    "#FEF3C7": "#F3F4F6",
    "#FFFBEB": "#F9FAFB",
    "#F5F3FF": "#F3F4F6",
    "#E0E7FF": "#E5E7EB",
    "#F8FAFC": "#FFFFFF",
    "#F1F5F9": "#F3F4F6",
    "#E2E8F0": "#D1D5DB",
  };
  for (const [col, gray] of Object.entries(lightFillMap)) {
    out = out.replace(new RegExp(col, "gi"), gray);
  }

  // Replace all chromatic ink colors (red/blue/teal/emerald/amber/purple/navy/slate/gold) with pure black/dark gray
  const inkColors = ["#DC2626", "#2563EB", "#1D4ED8", "#0D9488", "#0F766E", "#059669", "#15803D", "#D97706", "#B45309", "#7C3AED", "#F5B700", "#0F1F44", "#1E293B", "#334155"];
  for (const col of inkColors) {
    out = out.replace(new RegExp(col, "gi"), "#111827");
  }
  out = out.replace(/#475569/gi, "#374151");
  out = out.replace(/#64748B/gi, "#4B5563");
  out = out.replace(/#CBD5E1/gi, "#9CA3AF");
  out = out.replace(/#94A3B8/gi, "#6B7280");
  out = out.replace(/#BFDBFE/gi, "#9CA3AF");
  out = out.replace(/#FDE68A/gi, "#9CA3AF");
  out = out.replace(/#FCA5A5/gi, "#6B7280");

  // Also replace any remaining marker IDs colors — already turned #111827 above!
  // Slightly tighten top padding by shifting viewBox to trim empty space left by removed header bar
  const vbMatch = out.match(/viewBox="0 0 (\d+) (\d+)"/);
  if (vbMatch) {
    const w = Number(vbMatch[1]);
    const h = Number(vbMatch[2]);
    // Wrap inner content shifted up slightly? Instead keep outer rect crisp and add subtle top-right gray SabJab.com watermark
    const wm = `<text x="${w - 16}" y="22" fill="#9CA3AF" font-size="10" font-weight="600" text-anchor="end">SabJab.com</text>`;
    // Shift headerless white canvas cleanly so top space feels balanced (keep original coords so nothing clips!)
    out = out.replace("</svg>", `  ${wm}\n</svg>`);
    // Ensure outer canvas starts cleanly with thin border matching viewBox
    if (!out.includes(`width="${w}" height="${h}"`)) {
      out = out.replace(/<svg[^>]*>/, (m) => m);
    }
  }
  return out;
};

const generated = [];
for (const name of QUESTION_BW_DIAGRAMS) {
  const srcPath = path.join(SVG_DIR, `${name}.svg`);
  if (!fs.existsSync(srcPath)) {
    console.warn(`MISSING SRC: ${srcPath}`);
    continue;
  }
  const raw = fs.readFileSync(srcPath, "utf8");
  const clean = toMonochrome(stripSpoilers(name, raw));
  const bwName = `${name}-bw`;
  const bwSvgPath = path.join(BW_SVG_DIR, `${bwName}.svg`);
  const bwPngPath = path.join(PNG_DIR, `${bwName}.png`);
  fs.writeFileSync(bwSvgPath, clean, "utf8");

  const vb = clean.match(/viewBox="0 0 (\d+) (\d+)"/);
  const w = vb ? Number(vb[1]) : 560;
  const h = vb ? Number(vb[2]) : 320;
  const htmlPath = path.join(PNG_DIR, `${bwName}.html`);
  fs.writeFileSync(
    htmlPath,
    `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;padding:0;background:#fff;width:${w}px;height:${h}px;overflow:hidden;}</style></head><body>${clean}</body></html>`,
    "utf8"
  );
  execFileSync(
    CHROME,
    [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      `--window-size=${w},${h}`,
      `--screenshot=${bwPngPath}`,
      `file://${htmlPath}`,
    ],
    { stdio: "ignore" }
  );
  generated.push({ bwName, bwPngPath, w, h });
}

console.log(`Generated ${generated.length} B&W Physics question diagrams into ${PNG_DIR}`);

// Build visual contact sheet so we inspect ALL 30 B&W diagrams at once!
const sheetHtml = `<!doctype html><html><head><meta charset="utf-8"><style>
body{margin:0;padding:14px;background:#e5e7eb;font-family:-apple-system,BlinkMacSystemFont,Arial,sans-serif;}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;}
.card{background:#fff;border:1px solid #9ca3af;border-radius:8px;padding:6px;}
.lbl{font-size:10px;font-weight:700;color:#111827;margin-bottom:4px;font-family:monospace;}
img{width:100%;height:auto;display:block;}
</style></head><body><div class="grid">${generated
  .map((g) => `<div class="card"><div class="lbl">${g.bwName}</div><img src="file://${g.bwPngPath}"/></div>`)
  .join("")}</div></body></html>`;
const sheetPath = path.join(PNG_DIR, "_sheet.html");
fs.writeFileSync(sheetPath, sheetHtml, "utf8");
execFileSync(
  CHROME,
  ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--window-size=1280,2250", `--screenshot=${path.join(PNG_DIR, "_sheet.png")}`, `file://${sheetPath}`],
  { stdio: "ignore" }
);
console.log(`Wrote contact sheet: ${path.join(PNG_DIR, "_sheet.png")}`);
