import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";

const SVG_DIR = path.resolve(process.cwd(), "scripts/diagrams");
const PNG_DIR = "/tmp/sabjab_phy_ch01_diagrams";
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

const escXml = (s) =>
  String(s || "")
    .replace(/&(?!amp;|lt;|gt;|quot;|apos;)/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
const wrap = (w, h, title, body, subtitle = "") => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif">
  <rect width="${w}" height="${h}" rx="18" fill="#F8FAFC"/>
  <rect x="0" y="0" width="${w}" height="52" rx="18" fill="${NAVY}"/>
  <rect x="0" y="34" width="${w}" height="18" fill="${NAVY}"/>
  <text x="22" y="33" fill="#FFFFFF" font-size="15" font-weight="700">${escXml(title)}</text>
  <text x="${w - 20}" y="32" fill="${GOLD}" font-size="12" font-weight="700" text-anchor="end">SabJab.com</text>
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
    <marker id="arrTeal" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="${TEAL}"/>
    </marker>
  </defs>
  ${body}
  ${subtitle ? `<text x="${w / 2}" y="${h - 14}" fill="${SLATE}" font-size="11.5" text-anchor="middle">${escXml(subtitle)}</text>` : ""}
</svg>`;

const pt = (x, y, r = 5, fill = NAVY) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const charge = (x, y, lbl, fill = BLUE) => `
  <circle cx="${x}" cy="${y}" r="16" fill="${fill}" stroke="#FFFFFF" stroke-width="2"/>
  <text x="${x}" y="${y + 5}" fill="#FFFFFF" font-size="12.5" font-weight="800" text-anchor="middle">${escXml(lbl)}</text>`;

const drawCubeAtOrigin = (title, sideLbl, fieldLbl, offset = false) => wrap(
  560, 320, title,
  offset
    ? `
    <!-- 3D axes -->
    <line x1="115" y1="228" x2="115" y2="74" stroke="${NAVY}" stroke-width="2.2" marker-end="url(#arr)"/>
    <text x="102" y="84" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="end">y</text>
    <line x1="115" y1="228" x2="465" y2="228" stroke="${NAVY}" stroke-width="2.2" marker-end="url(#arr)"/>
    <text x="475" y="233" fill="${NAVY}" font-size="14" font-weight="800">x</text>
    <line x1="115" y1="228" x2="55" y2="274" stroke="${NAVY}" stroke-width="2.2" marker-end="url(#arr)"/>
    <text x="42" y="284" fill="${NAVY}" font-size="14" font-weight="800">z</text>
    <text x="104" y="220" fill="${SLATE}" font-size="13" font-weight="700" text-anchor="end">O</text>
    <!-- Offset cube: left face at x = a, right face at x = 2a -->
    <polygon points="215,128 315,128 315,228 215,228" fill="#EFF6FF" fill-opacity="0.55" stroke="${BLUE}" stroke-width="2.2"/>
    <polygon points="255,96 355,96 355,196 255,196" fill="#DBEAFE" fill-opacity="0.35" stroke="${BLUE}" stroke-width="2" stroke-dasharray="5,4"/>
    <line x1="215" y1="128" x2="255" y2="96" stroke="${BLUE}" stroke-width="2"/>
    <line x1="315" y1="128" x2="355" y2="96" stroke="${BLUE}" stroke-width="2"/>
    <line x1="315" y1="228" x2="355" y2="196" stroke="${BLUE}" stroke-width="2"/>
    <line x1="215" y1="228" x2="255" y2="196" stroke="${BLUE}" stroke-width="1.8" stroke-dasharray="5,4"/>
    <!-- Left and right shaded faces -->
    <polygon points="215,128 255,96 255,196 215,228" fill="#93C5FD" fill-opacity="0.32" stroke="${BLUE}" stroke-width="2"/>
    <polygon points="315,128 355,96 355,196 315,228" fill="#60A5FA" fill-opacity="0.38" stroke="${BLUE}" stroke-width="2"/>
    <!-- Dimension arrows -->
    <line x1="115" y1="252" x2="215" y2="252" stroke="${SLATE}" stroke-width="1.8" marker-start="url(#arr)" marker-end="url(#arr)"/>
    <text x="165" y="270" fill="${NAVY}" font-size="13.5" font-weight="800" text-anchor="middle">${escXml(sideLbl)}</text>
    <line x1="215" y1="252" x2="315" y2="252" stroke="${SLATE}" stroke-width="1.8" marker-start="url(#arr)" marker-end="url(#arr)"/>
    <text x="265" y="270" fill="${NAVY}" font-size="13.5" font-weight="800" text-anchor="middle">${escXml(sideLbl)}</text>
    <!-- Electric field arrow -->
    <line x1="382" y1="150" x2="462" y2="150" stroke="${ROSE}" stroke-width="2.8" marker-end="url(#arrRose)"/>
    <text x="422" y="138" fill="${ROSE}" font-size="13.5" font-weight="800" text-anchor="middle">${escXml(fieldLbl)}</text>`
    : `
    <!-- 3D axes -->
    <line x1="190" y1="226" x2="190" y2="72" stroke="${NAVY}" stroke-width="2.2" marker-end="url(#arr)"/>
    <text x="176" y="82" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="end">y</text>
    <line x1="190" y1="226" x2="455" y2="226" stroke="${NAVY}" stroke-width="2.2" marker-end="url(#arr)"/>
    <text x="466" y="231" fill="${NAVY}" font-size="14" font-weight="800">x</text>
    <line x1="190" y1="226" x2="112" y2="278" stroke="${NAVY}" stroke-width="2.2" marker-end="url(#arr)"/>
    <text x="98" y="286" fill="${NAVY}" font-size="14" font-weight="800">z</text>
    <text x="178" y="218" fill="${SLATE}" font-size="13" font-weight="700" text-anchor="end">O</text>
    <!-- Back face -->
    <rect x="190" y="114" width="112" height="112" fill="#EFF6FF" fill-opacity="0.4" stroke="${BLUE}" stroke-width="1.8" stroke-dasharray="5,4"/>
    <!-- Front face -->
    <rect x="150" y="144" width="112" height="112" fill="#DBEAFE" fill-opacity="0.35" stroke="${BLUE}" stroke-width="2.2"/>
    <!-- Edges -->
    <line x1="190" y1="114" x2="150" y2="144" stroke="${BLUE}" stroke-width="2.2"/>
    <line x1="302" y1="114" x2="262" y2="144" stroke="${BLUE}" stroke-width="2.2"/>
    <line x1="302" y1="226" x2="262" y2="256" stroke="${BLUE}" stroke-width="2.2"/>
    <line x1="190" y1="226" x2="150" y2="256" stroke="${BLUE}" stroke-width="1.8" stroke-dasharray="5,4"/>
    <!-- Right face highlight -->
    <polygon points="302,114 302,226 262,256 262,144" fill="#60A5FA" fill-opacity="0.38" stroke="${BLUE}" stroke-width="2"/>
    <!-- Side label -->
    <line x1="322" y1="114" x2="322" y2="226" stroke="${SLATE}" stroke-width="1.8" marker-start="url(#arr)" marker-end="url(#arr)"/>
    <text x="334" y="175" fill="${NAVY}" font-size="13.5" font-weight="800">${escXml(sideLbl)}</text>
    <!-- E arrow -->
    <line x1="378" y1="146" x2="462" y2="146" stroke="${ROSE}" stroke-width="2.8" marker-end="url(#arrRose)"/>
    <text x="420" y="132" fill="${ROSE}" font-size="13.5" font-weight="800" text-anchor="middle">${escXml(fieldLbl)}</text>`,
  offset ? "Left face at x = a, right face at x = 2a" : "Cube placed with one corner at the origin O (0 ≤ x ≤ side)"
);

const drawCapShortedNetwork = (title, voltage) => wrap(
  620, 310, title,
  `
  <!-- Main horizontal wire -->
  <line x1="56" y1="130" x2="564" y2="130" stroke="${NAVY}" stroke-width="2.4"/>
  <!-- Left vertical to battery -->
  <line x1="56" y1="130" x2="56" y2="236" stroke="${NAVY}" stroke-width="2.4"/>
  <line x1="56" y1="236" x2="298" y2="236" stroke="${NAVY}" stroke-width="2.4"/>
  <line x1="322" y1="236" x2="564" y2="236" stroke="${NAVY}" stroke-width="2.4"/>
  <line x1="564" y1="130" x2="564" y2="236" stroke="${NAVY}" stroke-width="2.4"/>
  <!-- Battery symbol -->
  <line x1="298" y1="214" x2="298" y2="258" stroke="${NAVY}" stroke-width="3"/>
  <line x1="322" y1="224" x2="322" y2="248" stroke="${NAVY}" stroke-width="4.5"/>
  <text x="284" y="218" fill="${ROSE}" font-size="14" font-weight="800" text-anchor="end">+</text>
  <text x="336" y="218" fill="${BLUE}" font-size="15" font-weight="800">−</text>
  <text x="310" y="278" fill="${NAVY}" font-size="15" font-weight="800" text-anchor="middle">${escXml(voltage)}</text>

  <!-- Clear gaps and draw capacitor plates -->
  ${[140, 206, 310, 414, 480].map((cx, i) => `
    <rect x="${cx - 7}" y="108" width="14" height="44" fill="#F8FAFC"/>
    <line x1="${cx - 6}" y1="110" x2="${cx - 6}" y2="150" stroke="${BLUE}" stroke-width="3.2"/>
    <line x1="${cx + 6}" y1="110" x2="${cx + 6}" y2="150" stroke="${BLUE}" stroke-width="3.2"/>
    <text x="${cx}" y="${i >= 3 ? 174 : 98}" fill="${NAVY}" font-size="13.5" font-weight="800" text-anchor="middle">C${i + 1}</text>
  `).join("")}

  <!-- Shorting wire 1 across C1 & C2 (below) -->
  <path d="M 96 130 L 96 178 L 248 178 L 248 130" fill="none" stroke="${ROSE}" stroke-width="2.4"/>
  <!-- Shorting wire 2 across C4 & C5 (above) -->
  <path d="M 372 130 L 372 82 L 524 82 L 524 130" fill="none" stroke="${ROSE}" stroke-width="2.4"/>

  ${pt(96, 130, 4.5)} ${pt(248, 130, 4.5)} ${pt(372, 130, 4.5)} ${pt(524, 130, 4.5)}
  <text x="80" y="120" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="middle">A</text>
  <text x="540" y="120" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="middle">B</text>`,
  "Red bypass wires short-circuit (C₁, C₂) and (C₄, C₅) — only C₃ carries charge!"
);

const DIAGRAMS = {
  "c12-phy-ch01-q07-triangle": wrap(
    520, 320, "Q7 · Isosceles Triangle Charge System",
    `
    <polygon points="260,88 140,248 380,248" fill="#EFF6FF" stroke="${NAVY}" stroke-width="2.5"/>
    ${charge(260, 88, "2q", ROSE)}
    <text x="284" y="88" fill="${NAVY}" font-size="15" font-weight="800">A</text>
    ${charge(140, 248, "−q", BLUE)}
    <text x="114" y="274" fill="${NAVY}" font-size="15" font-weight="800" text-anchor="middle">B</text>
    ${charge(380, 248, "−q", BLUE)}
    <text x="406" y="274" fill="${NAVY}" font-size="15" font-weight="800" text-anchor="middle">C</text>
    ${pt(260, 248, 5, TEAL)}
    <text x="260" y="236" fill="${TEAL}" font-size="14" font-weight="800" text-anchor="middle">M</text>
    <text x="176" y="164" fill="${NAVY}" font-size="14" font-weight="700" text-anchor="end">l√2</text>
    <text x="344" y="164" fill="${NAVY}" font-size="14" font-weight="700">l√2</text>
    <line x1="148" y1="278" x2="372" y2="278" stroke="${SLATE}" stroke-width="1.8" marker-start="url(#arr)" marker-end="url(#arr)"/>
    <text x="260" y="294" fill="${NAVY}" font-size="13.5" font-weight="800" text-anchor="middle">2l</text>
    <line x1="260" y1="108" x2="260" y2="216" stroke="${ROSE}" stroke-width="2" stroke-dasharray="5,4" marker-end="url(#arrRose)"/>
    <text x="270" y="176" fill="${ROSE}" font-size="12" font-weight="700">AM = l</text>`,
    "Net field at midpoint M of BC points along AM (from +2q)"
  ),

  "c12-phy-ch01-q08-f-vs-invr2": wrap(
    520, 320, "Q8 · Force F vs 1/r² Graph",
    `
    <line x1="100" y1="258" x2="450" y2="258" stroke="${NAVY}" stroke-width="2.4" marker-end="url(#arr)"/>
    <line x1="100" y1="258" x2="100" y2="76" stroke="${NAVY}" stroke-width="2.4" marker-end="url(#arr)"/>
    <text x="86" y="88" fill="${NAVY}" font-size="15" font-weight="800" text-anchor="end">F</text>
    <text x="456" y="264" fill="${NAVY}" font-size="14" font-weight="800">1/r²</text>
    <text x="88" y="272" fill="${SLATE}" font-size="12" font-weight="700">O</text>
    <!-- Steeper line: (q1, q2) -->
    <line x1="100" y1="258" x2="290" y2="96" stroke="${ROSE}" stroke-width="3"/>
    <text x="300" y="102" fill="${ROSE}" font-size="14" font-weight="800">(q₁, q₂)</text>
    <!-- Gentler line: (q2, q3) -->
    <line x1="100" y1="258" x2="395" y2="162" stroke="${BLUE}" stroke-width="3"/>
    <text x="404" y="166" fill="${BLUE}" font-size="14" font-weight="800">(q₂, q₃)</text>`,
    "Slope = k |qₐ·q_b| → steeper line (q₁, q₂) has larger product"
  ),

  "c12-phy-ch01-q09-accel-graphs": wrap(
    640, 380, "Q9 · Acceleration (a) vs Distance (r) Graphs",
    `
    ${[
      { lx: 34, ty: 78, lbl: "(A)", path: "M 92 92 Q 108 176 238 188" },
      { lx: 334, ty: 78, lbl: "(B)", path: "M 382 104 C 460 104 452 145 466 164 C 478 180 498 186 538 188" },
      { lx: 34, ty: 228, lbl: "(C)", path: "M 94 246 L 236 334" },
      { lx: 334, ty: 228, lbl: "(D)", path: "M 384 338 C 424 338 434 246 462 246 C 490 246 502 328 544 336" },
    ].map((g) => `
      <rect x="${g.lx}" y="${g.ty - 6}" width="268" height="132" rx="12" fill="#FFFFFF" stroke="${BORDER}" stroke-width="1.6"/>
      <text x="${g.lx + 18}" y="${g.ty + 22}" fill="${NAVY}" font-size="15" font-weight="800">${g.lbl}</text>
      <line x1="${g.lx + 52}" y1="${g.ty + 114}" x2="${g.lx + 236}" y2="${g.ty + 114}" stroke="${NAVY}" stroke-width="2" marker-end="url(#arr)"/>
      <line x1="${g.lx + 52}" y1="${g.ty + 114}" x2="${g.lx + 52}" y2="${g.ty + 12}" stroke="${NAVY}" stroke-width="2" marker-end="url(#arr)"/>
      <text x="${g.lx + 42}" y="${g.ty + 24}" fill="${NAVY}" font-size="13" font-weight="700" text-anchor="end">a</text>
      <text x="${g.lx + 242}" y="${g.ty + 118}" fill="${NAVY}" font-size="13" font-weight="700">r</text>
      <path d="${g.path}" fill="none" stroke="${BLUE}" stroke-width="2.8" stroke-linecap="round"/>
    `).join("")}`,
    "Since a = kQq/(mr²), acceleration decays inversely with r²"
  ),

  "c12-phy-ch01-q19-sphere-paths": wrap(
    520, 320, "Q19 · Three Charged Spheres X, Y, Z (Equilateral)",
    `
    <!-- Paths from X -->
    <line x1="260" y1="112" x2="108" y2="112" stroke="${SLATE}" stroke-width="2.2" stroke-dasharray="6,5" marker-end="url(#arr)"/>
    <text x="90" y="117" fill="${NAVY}" font-size="15" font-weight="800">A</text>
    <line x1="260" y1="112" x2="412" y2="112" stroke="${SLATE}" stroke-width="2.2" stroke-dasharray="6,5" marker-end="url(#arr)"/>
    <text x="424" y="117" fill="${NAVY}" font-size="15" font-weight="800">C</text>
    <path d="M 260 112 Q 186 112 152 162" fill="none" stroke="${BLUE}" stroke-width="2.6" stroke-dasharray="6,5" marker-end="url(#arrBlue)"/>
    <text x="132" y="176" fill="${BLUE}" font-size="15" font-weight="800">B</text>
    <path d="M 260 112 Q 334 112 372 192" fill="none" stroke="${SLATE}" stroke-width="2.2" stroke-dasharray="6,5" marker-end="url(#arr)"/>
    <text x="386" y="206" fill="${NAVY}" font-size="15" font-weight="800">D</text>
    <!-- Charges -->
    ${charge(260, 112, "+q", ROSE)}
    <text x="260" y="86" fill="${NAVY}" font-size="15" font-weight="800" text-anchor="middle">X</text>
    ${charge(170, 246, "−q", BLUE)}
    <text x="170" y="280" fill="${NAVY}" font-size="15" font-weight="800" text-anchor="middle">Y</text>
    ${charge(350, 246, "+q", ROSE)}
    <text x="350" y="280" fill="${NAVY}" font-size="15" font-weight="800" text-anchor="middle">Z</text>`,
    "Y (−q) attracts X toward bottom-left; Z (+q) repels X toward top-left → net initially along A, curving to B"
  ),

  "c12-phy-ch01-q21-f-vs-invr2-angles": wrap(
    540, 340, "Q21 · Force (F) vs 1/r² Graph (30° and 60°)",
    `
    <!-- Vertical F axis -->
    <line x1="120" y1="306" x2="120" y2="74" stroke="${NAVY}" stroke-width="2.4" marker-end="url(#arr)"/>
    <text x="104" y="86" fill="${NAVY}" font-size="15" font-weight="800" text-anchor="end">F</text>
    <!-- Horizontal 1/r^2 axis -->
    <line x1="120" y1="184" x2="466" y2="184" stroke="${NAVY}" stroke-width="2.4" marker-end="url(#arr)"/>
    <text x="472" y="190" fill="${NAVY}" font-size="14" font-weight="800">1/r²</text>
    <!-- 30 deg line (q1, q2) -->
    <line x1="120" y1="184" x2="320" y2="69" stroke="${EMERALD}" stroke-width="3"/>
    <path d="M 170 184 A 50 50 0 0 0 163 159" fill="none" stroke="${EMERALD}" stroke-width="2"/>
    <text x="178" y="172" fill="${EMERALD}" font-size="13" font-weight="800">30°</text>
    <text x="330" y="86" fill="${EMERALD}" font-size="14" font-weight="800">(q₁, q₂)</text>
    <!-- 60 deg line (q2, q3) -->
    <line x1="120" y1="184" x2="192" y2="308" stroke="${ROSE}" stroke-width="3"/>
    <path d="M 164 184 A 44 44 0 0 1 142 222" fill="none" stroke="${ROSE}" stroke-width="2"/>
    <text x="166" y="218" fill="${ROSE}" font-size="13" font-weight="800">60°</text>
    <text x="206" y="302" fill="${ROSE}" font-size="14" font-weight="800">(q₂, q₃)</text>`,
    "Printed figure labels: (q₁, q₂) at 30° above axis, (q₂, q₃) at 60° below axis"
  ),

  "c12-phy-ch01-q26-ring-ar": wrap(
    500, 340, "Q26 · Uniformly Charged Two-Half Circular Ring",
    `
    <circle cx="250" cy="186" r="96" fill="none" stroke="${NAVY}" stroke-width="2.6"/>
    <!-- Vertical & Horizontal dashed diameters -->
    <line x1="250" y1="90" x2="250" y2="282" stroke="${SLATE}" stroke-width="2" stroke-dasharray="6,5"/>
    <line x1="154" y1="186" x2="346" y2="186" stroke="${SLATE}" stroke-width="2" stroke-dasharray="6,5"/>
    ${pt(250, 186, 5, NAVY)}
    <text x="262" y="178" fill="${NAVY}" font-size="14" font-weight="800">O</text>
    <text x="250" y="76" fill="${NAVY}" font-size="15" font-weight="800" text-anchor="middle">A</text>
    <text x="250" y="308" fill="${NAVY}" font-size="15" font-weight="800" text-anchor="middle">C</text>
    <text x="132" y="191" fill="${NAVY}" font-size="15" font-weight="800" text-anchor="end">B</text>
    <text x="368" y="191" fill="${NAVY}" font-size="15" font-weight="800">D</text>
    <!-- + signs on upper semicircle ABD -->
    ${[-160, -140, -120, -100, -80, -60, -40, -20].map((deg) => {
      const a = (deg * Math.PI) / 180;
      const x = 250 + 112 * Math.cos(a);
      const y = 186 + 112 * Math.sin(a);
      return `<text x="${x.toFixed(1)}" y="${(y + 5).toFixed(1)}" fill="${ROSE}" font-size="16" font-weight="800" text-anchor="middle">+</text>`;
    }).join("")}
    <!-- - signs on lower semicircle BCD -->
    ${[20, 40, 60, 80, 100, 120, 140, 160].map((deg) => {
      const a = (deg * Math.PI) / 180;
      const x = 250 + 112 * Math.cos(a);
      const y = 186 + 112 * Math.sin(a);
      return `<text x="${x.toFixed(1)}" y="${(y + 5).toFixed(1)}" fill="${BLUE}" font-size="18" font-weight="800" text-anchor="middle">−</text>`;
    }).join("")}
    <!-- Field vector along OC -->
    <line x1="250" y1="194" x2="250" y2="256" stroke="${EMERALD}" stroke-width="3" marker-end="url(#arr)"/>
    <text x="262" y="242" fill="${EMERALD}" font-size="14" font-weight="800" font-style="italic">E</text>`,
    "Upper half (+) and lower half (−) produce net field downward along OC; potential V₀ = 0"
  ),

  "c12-phy-ch01-q44-gaussian-sphere": wrap(
    500, 290, "Q44 · Gaussian Sphere Enclosing Point Charges",
    `
    <circle cx="220" cy="166" r="88" fill="#EFF6FF" fill-opacity="0.55" stroke="${BLUE}" stroke-width="2.6" stroke-dasharray="7,4"/>
    ${pt(196, 134, 5.5, BLUE)}
    <text x="210" y="140" fill="${BLUE}" font-size="16" font-weight="800">−q₁</text>
    ${pt(196, 196, 5.5, ROSE)}
    <text x="210" y="202" fill="${ROSE}" font-size="16" font-weight="800">+q₂</text>
    ${pt(342, 166, 5.5, ROSE)}
    <text x="356" y="172" fill="${ROSE}" font-size="16" font-weight="800">+q₃</text>
    <text x="150" y="96" fill="${BLUE}" font-size="12" font-weight="700">Gaussian</text>
    <text x="150" y="110" fill="${BLUE}" font-size="12" font-weight="700">surface</text>`,
    "Only enclosed charges (−q₁ and +q₂) contribute: Φ = (q₂ − q₁)/ε₀"
  ),

  "c12-phy-ch01-q51-charge-near-plate": wrap(
    520, 300, "Q51 · Field Lines: −Q Near Plate",
    `
    <rect x="296" y="78" width="38" height="178" fill="#E2E8F0" stroke="${NAVY}" stroke-width="2.4"/>
    <text x="315" y="274" fill="${NAVY}" font-size="12" font-weight="700" text-anchor="middle">Plate</text>
    <!-- Induced charges -->
    ${[96, 130, 166, 202, 236].map((y) => `
      <text x="288" y="${y + 5}" fill="${ROSE}" font-size="14" font-weight="800" text-anchor="end">+</text>
      <text x="342" y="${y + 5}" fill="${BLUE}" font-size="15" font-weight="800">−</text>
    `).join("")}
    ${charge(146, 167, "−Q", BLUE)}
    <!-- Field lines ending normally on plate & going to -Q -->
    <line x1="296" y1="167" x2="165" y2="167" stroke="${BLUE}" stroke-width="2" marker-end="url(#arrBlue)"/>
    <path d="M 296 130 Q 225 130 162 156" fill="none" stroke="${BLUE}" stroke-width="2" marker-end="url(#arrBlue)"/>
    <path d="M 296 204 Q 225 204 162 178" fill="none" stroke="${BLUE}" stroke-width="2" marker-end="url(#arrBlue)"/>
    <path d="M 296 96 Q 210 92 154 150" fill="none" stroke="${BLUE}" stroke-width="2" marker-end="url(#arrBlue)"/>
    <path d="M 296 238 Q 210 242 154 184" fill="none" stroke="${BLUE}" stroke-width="2" marker-end="url(#arrBlue)"/>
    <!-- Lines terminating normally on far (−) side from infinity -->
    ${[96, 132, 167, 202, 238].map((y) => `<line x1="438" y1="${y}" x2="336" y2="${y}" stroke="${BLUE}" stroke-width="2" marker-end="url(#arrBlue)"/>`).join("")}`,
    "Lines meet the conducting plate normally; zero field inside the plate"
  ),

  "c12-phy-ch01-q52-dipole-field-lines": wrap(
    540, 300, "Q52 · Electric Field Lines Due to a Dipole",
    `
    <line x1="196" y1="166" x2="344" y2="166" stroke="${BLUE}" stroke-width="2.2" marker-end="url(#arrBlue)"/>
    <path d="M 188 152 Q 270 92 352 152" fill="none" stroke="${BLUE}" stroke-width="2.1" marker-end="url(#arrBlue)"/>
    <path d="M 182 148 Q 270 36 358 148" fill="none" stroke="${BLUE}" stroke-width="2.1" marker-end="url(#arrBlue)"/>
    <path d="M 188 180 Q 270 240 352 180" fill="none" stroke="${BLUE}" stroke-width="2.1" marker-end="url(#arrBlue)"/>
    <path d="M 182 184 Q 270 296 358 184" fill="none" stroke="${BLUE}" stroke-width="2.1" marker-end="url(#arrBlue)"/>
    <line x1="162" y1="166" x2="86" y2="166" stroke="${BLUE}" stroke-width="2" marker-end="url(#arrBlue)"/>
    <line x1="454" y1="166" x2="378" y2="166" stroke="${BLUE}" stroke-width="2" marker-end="url(#arrBlue)"/>
    <path d="M 168 152 L 106 104" fill="none" stroke="${BLUE}" stroke-width="1.9" marker-end="url(#arrBlue)"/>
    <path d="M 168 180 L 106 228" fill="none" stroke="${BLUE}" stroke-width="1.9" marker-end="url(#arrBlue)"/>
    <path d="M 434 104 L 372 152" fill="none" stroke="${BLUE}" stroke-width="1.9" marker-end="url(#arrBlue)"/>
    <path d="M 434 228 L 372 180" fill="none" stroke="${BLUE}" stroke-width="1.9" marker-end="url(#arrBlue)"/>
    ${charge(180, 166, "+q", ROSE)}
    ${charge(360, 166, "−q", BLUE)}`,
    "Field lines originate from +q and terminate smoothly on −q without intersecting"
  ),

  "c12-phy-ch01-q53-two-pos-field-lines": wrap(
    540, 300, "Q53 · Field Lines Due to Two Equal Positive Charges",
    `
    ${[
      "M 176 148 Q 252 138 256 76",
      "M 176 184 Q 252 194 256 256",
      "M 364 148 Q 288 138 284 76",
      "M 364 184 Q 288 194 284 256",
      "M 166 146 L 106 96",
      "M 166 186 L 106 236",
      "M 160 166 L 78 166",
      "M 374 146 L 434 96",
      "M 374 186 L 434 236",
      "M 380 166 L 462 166",
    ].map((d) => `<path d="${d}" fill="none" stroke="${ROSE}" stroke-width="2.1" marker-end="url(#arrRose)"/>`).join("")}
    ${pt(270, 166, 5, TEAL)}
    <text x="270" y="188" fill="${TEAL}" font-size="12" font-weight="800" text-anchor="middle">N (E = 0)</text>
    ${charge(180, 166, "+q", ROSE)}
    ${charge(360, 166, "+q", ROSE)}`,
    "Repulsive curving leaves neutral point N midway between the two +q charges"
  ),

  "c12-phy-ch01-q54-induction-spheres": wrap(
    640, 270, "Q54 · Electrostatic Induction (Main & OR Setups)",
    `
    <!-- Main: two spheres A, B + positive rod P -->
    <text x="160" y="76" fill="${NAVY}" font-size="13" font-weight="800" text-anchor="middle">(Main) Touching Spheres A &amp; B</text>
    <g transform="translate(86,184) rotate(-28)">
      <rect x="-42" y="-12" width="84" height="24" rx="12" fill="#FEE2E2" stroke="${ROSE}" stroke-width="2"/>
      <text x="0" y="5" fill="${ROSE}" font-size="12" font-weight="800" text-anchor="middle">+ + + +</text>
    </g>
    <text x="58" y="150" fill="${NAVY}" font-size="14" font-weight="800">P</text>
    <circle cx="178" cy="146" r="30" fill="#EFF6FF" stroke="${NAVY}" stroke-width="2.2"/>
    <text x="178" y="151" fill="${NAVY}" font-size="15" font-weight="800" text-anchor="middle">A</text>
    <rect x="171" y="176" width="14" height="44" fill="${NAVY}"/>
    <rect x="150" y="220" width="56" height="10" rx="3" fill="${NAVY}"/>
    <circle cx="238" cy="146" r="30" fill="#EFF6FF" stroke="${NAVY}" stroke-width="2.2"/>
    <text x="238" y="151" fill="${NAVY}" font-size="15" font-weight="800" text-anchor="middle">B</text>
    <rect x="231" y="176" width="14" height="44" fill="${NAVY}"/>
    <rect x="210" y="220" width="56" height="10" rx="3" fill="${NAVY}"/>

    <line x1="320" y1="68" x2="320" y2="238" stroke="${BORDER}" stroke-width="1.6"/>

    <!-- OR: single earthed sphere + negative rod -->
    <text x="480" y="76" fill="${NAVY}" font-size="13" font-weight="800" text-anchor="middle">(OR) Earthed Sphere</text>
    <g transform="translate(396,184) rotate(-28)">
      <rect x="-42" y="-12" width="84" height="24" rx="12" fill="#DBEAFE" stroke="${BLUE}" stroke-width="2"/>
      <text x="0" y="5" fill="${BLUE}" font-size="13" font-weight="800" text-anchor="middle">− − − −</text>
    </g>
    <circle cx="486" cy="146" r="30" fill="#EFF6FF" stroke="${NAVY}" stroke-width="2.2"/>
    <rect x="479" y="176" width="14" height="44" fill="${NAVY}"/>
    <rect x="458" y="220" width="56" height="10" rx="3" fill="${NAVY}"/>
    <!-- Earth connection -->
    <polyline points="516,146 566,146 566,174" fill="none" stroke="${NAVY}" stroke-width="2.2"/>
    <line x1="546" y1="174" x2="586" y2="174" stroke="${NAVY}" stroke-width="2.2"/>
    <line x1="554" y1="183" x2="578" y2="183" stroke="${NAVY}" stroke-width="2.2"/>
    <line x1="561" y1="192" x2="571" y2="192" stroke="${NAVY}" stroke-width="2.2"/>
    <text x="566" y="212" fill="${SLATE}" font-size="12" font-weight="700" text-anchor="middle">Ground</text>`,
    "Main: A becomes (−), B becomes (+). OR: sphere becomes (+)."
  ),

  "c12-phy-ch01-q58-dipole-equatorial": wrap(
    500, 290, "Q58 · Charge on Equatorial Line",
    `
    <line x1="100" y1="162" x2="400" y2="162" stroke="${SLATE}" stroke-width="2" stroke-dasharray="6,5"/>
    <line x1="250" y1="78" x2="250" y2="246" stroke="${BLUE}" stroke-width="2" stroke-dasharray="6,5"/>
    ${charge(124, 162, "−q", BLUE)}
    ${charge(376, 162, "+q", ROSE)}
    ${pt(250, 92, 5, TEAL)}
    <text x="234" y="96" fill="${NAVY}" font-size="15" font-weight="800" text-anchor="end">A</text>
    ${pt(250, 232, 5, TEAL)}
    <text x="234" y="238" fill="${NAVY}" font-size="15" font-weight="800" text-anchor="end">B</text>`,
    "Every point on the equatorial line has V = 0 → Work done W_AB = 0"
  ),

  "c12-phy-ch01-q59-neg-charge-ab": wrap(
    520, 300, "Q59 · Field Lines of a Negative Point Charge",
    `
    ${[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
      const a = (deg * Math.PI) / 180;
      const x1 = 216 + 104 * Math.cos(a);
      const y1 = 172 + 104 * Math.sin(a);
      const x2 = 216 + 22 * Math.cos(a);
      const y2 = 172 + 22 * Math.sin(a);
      return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${BLUE}" stroke-width="2.1" marker-end="url(#arrBlue)"/>`;
    }).join("")}
    ${charge(216, 172, "−q", BLUE)}
    ${pt(340, 152, 5, NAVY)}
    <text x="340" y="138" fill="${NAVY}" font-size="15" font-weight="800" text-anchor="middle">A</text>
    ${pt(404, 134, 5, NAVY)}
    <text x="418" y="139" fill="${NAVY}" font-size="15" font-weight="800">B</text>`,
    "Moving negative charge from B → A opposes repulsive force → KE decreases"
  ),

  "c12-phy-ch01-q69-irregular-surface": wrap(
    520, 280, "Q69 · Irregular Closed Surface S Enclosing Charges",
    `
    <path d="M 156 168 C 156 96 290 78 360 118 C 392 136 426 118 432 162 C 436 196 392 204 378 214 C 314 252 156 244 156 168 Z" fill="#EFF6FF" fill-opacity="0.6" stroke="${NAVY}" stroke-width="2.4"/>
    <text x="404" y="218" fill="${NAVY}" font-size="16" font-weight="800">S</text>
    ${pt(222, 146, 5, ROSE)}
    <text x="222" y="134" fill="${ROSE}" font-size="15" font-weight="800" text-anchor="middle">+2q</text>
    ${pt(338, 192, 5, BLUE)}
    <text x="322" y="198" fill="${BLUE}" font-size="15" font-weight="800" text-anchor="end">−q</text>
    ${pt(108, 182, 5, ROSE)}
    <text x="96" y="188" fill="${ROSE}" font-size="15" font-weight="800" text-anchor="end">+3q</text>`,
    "Only +2q and −q are inside S → Φ = (+2q − q)/ε₀ = q/ε₀"
  ),

  "c12-phy-ch01-q75-two-dipoles-axes": wrap(
    520, 320, "Q75 · Two Identical Dipoles on x and y Axes",
    `
    <line x1="90" y1="176" x2="310" y2="176" stroke="${NAVY}" stroke-width="2.2"/>
    <line x1="200" y1="76" x2="200" y2="276" stroke="${NAVY}" stroke-width="2.2"/>
    ${charge(90, 176, "−q", BLUE)}
    ${charge(310, 176, "+q", ROSE)}
    ${charge(200, 76, "+q", ROSE)}
    ${charge(200, 276, "−q", BLUE)}
    <text x="184" y="196" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="end">O</text>
    <text x="212" y="130" fill="${SLATE}" font-size="14" font-weight="700">a</text>
    <text x="212" y="232" fill="${SLATE}" font-size="14" font-weight="700">a</text>
    <text x="145" y="168" fill="${SLATE}" font-size="14" font-weight="700">a</text>
    <text x="255" y="168" fill="${SLATE}" font-size="14" font-weight="700">a</text>
    <!-- Mini coordinate axes -->
    <line x1="382" y1="200" x2="458" y2="200" stroke="${TEAL}" stroke-width="2.4" marker-end="url(#arrTeal)"/>
    <line x1="382" y1="200" x2="382" y2="124" stroke="${TEAL}" stroke-width="2.4" marker-end="url(#arrTeal)"/>
    <text x="466" y="205" fill="${TEAL}" font-size="14" font-weight="800">x</text>
    <text x="382" y="114" fill="${TEAL}" font-size="14" font-weight="800" text-anchor="middle">y</text>`,
    "Resultant electric field at O: (2√2 kq / a²) pointing at 225° (third quadrant, −î − ĵ)"
  ),

  "c12-phy-ch01-q79-dipole-equilibrium": wrap(
    600, 260, "Q79 · Dipole Equilibrium Orientations in Uniform Field",
    `
    <!-- Stable -->
    <text x="155" y="76" fill="${EMERALD}" font-size="13.5" font-weight="800" text-anchor="middle">(a) Stable (θ = 0°, U = −pE)</text>
    ${[112, 168, 212].map((y) => `<line x1="58" y1="${y}" x2="252" y2="${y}" stroke="${BORDER}" stroke-width="2" marker-end="url(#arr)"/>`).join("")}
    <text x="256" y="116" fill="${SLATE}" font-size="12.5" font-weight="800" font-style="italic">E</text>
    <line x1="104" y1="142" x2="206" y2="142" stroke="${NAVY}" stroke-width="3.2"/>
    ${charge(104, 142, "−q", BLUE)}
    ${charge(206, 142, "+q", ROSE)}
    <line x1="126" y1="192" x2="188" y2="192" stroke="${EMERALD}" stroke-width="2.5" marker-end="url(#arr)"/>
    <text x="157" y="210" fill="${EMERALD}" font-size="12.5" font-weight="800" text-anchor="middle">p ∥ E</text>

    <line x1="300" y1="68" x2="300" y2="232" stroke="${BORDER}" stroke-width="1.6"/>

    <!-- Unstable -->
    <text x="448" y="76" fill="${ROSE}" font-size="13.5" font-weight="800" text-anchor="middle">(b) Unstable (θ = 180°, U = +pE)</text>
    ${[112, 168, 212].map((y) => `<line x1="350" y1="${y}" x2="544" y2="${y}" stroke="${BORDER}" stroke-width="2" marker-end="url(#arr)"/>`).join("")}
    <text x="548" y="116" fill="${SLATE}" font-size="12.5" font-weight="800" font-style="italic">E</text>
    <line x1="396" y1="142" x2="498" y2="142" stroke="${NAVY}" stroke-width="3.2"/>
    ${charge(396, 142, "+q", ROSE)}
    ${charge(498, 142, "−q", BLUE)}
    <line x1="478" y1="192" x2="416" y2="192" stroke="${ROSE}" stroke-width="2.5" marker-end="url(#arrRose)"/>
    <text x="447" y="210" fill="${ROSE}" font-size="12.5" font-weight="800" text-anchor="middle">p antiparallel to E</text>`,
    "Torque τ = 0 in both orientations; minimum U gives stable equilibrium"
  ),

  "c12-phy-ch01-q80-torque-vs-theta": wrap(
    520, 290, "Q80 · Torque (τ = pE sin θ) vs Angle θ",
    `
    <line x1="92" y1="226" x2="452" y2="226" stroke="${NAVY}" stroke-width="2.4" marker-end="url(#arr)"/>
    <line x1="92" y1="226" x2="92" y2="76" stroke="${NAVY}" stroke-width="2.4" marker-end="url(#arr)"/>
    <text x="78" y="88" fill="${NAVY}" font-size="15" font-weight="800" text-anchor="end">τ</text>
    <text x="458" y="232" fill="${NAVY}" font-size="14" font-weight="800">θ</text>
    <line x1="92" y1="104" x2="256" y2="104" stroke="${SLATE}" stroke-width="1.6" stroke-dasharray="5,4"/>
    <text x="82" y="109" fill="${ROSE}" font-size="13" font-weight="800" text-anchor="end">pE</text>
    <path d="M 92 226 C 142 226 184 104 256 104 C 328 104 370 226 420 226" fill="none" stroke="${BLUE}" stroke-width="3.2"/>
    <line x1="256" y1="104" x2="256" y2="226" stroke="${SLATE}" stroke-width="1.6" stroke-dasharray="5,4"/>
    <text x="92" y="246" fill="${NAVY}" font-size="12.5" font-weight="700" text-anchor="middle">0°</text>
    <text x="256" y="246" fill="${NAVY}" font-size="12.5" font-weight="700" text-anchor="middle">90°</text>
    <text x="420" y="246" fill="${NAVY}" font-size="12.5" font-weight="700" text-anchor="middle">180°</text>`,
    "Zero torque at θ = 0°, 180°; maximum torque τ_max = pE at θ = 90°"
  ),

  "c12-phy-ch01-q93-dipoles-120deg": wrap(
    540, 340, "Q93 & Q113 · Two Identical Dipoles at 120°",
    `
    <!-- Axes -->
    <line x1="94" y1="186" x2="414" y2="186" stroke="${NAVY}" stroke-width="2.4" marker-end="url(#arr)"/>
    <text x="78" y="191" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="end">X′</text>
    <text x="424" y="191" fill="${NAVY}" font-size="14" font-weight="800">X (E)</text>
    <line x1="256" y1="86" x2="256" y2="278" stroke="${NAVY}" stroke-width="2" stroke-dasharray="6,5"/>
    <text x="256" y="78" fill="${NAVY}" font-size="13.5" font-weight="800" text-anchor="middle">Y</text>
    <text x="256" y="298" fill="${NAVY}" font-size="13.5" font-weight="800" text-anchor="middle">Y′</text>
    <!-- Dipole AB on Y-axis -->
    ${charge(256, 112, "+q", ROSE)}
    <text x="280" y="117" fill="${NAVY}" font-size="14" font-weight="800">A</text>
    ${charge(256, 256, "−q", BLUE)}
    <text x="280" y="260" fill="${NAVY}" font-size="14" font-weight="800">B</text>
    <!-- Dipole CD at 120 deg from Y -->
    <line x1="204" y1="120" x2="308" y2="252" stroke="${BLUE}" stroke-width="2.8"/>
    ${charge(204, 120, "−q", BLUE)}
    <text x="176" y="116" fill="${NAVY}" font-size="14" font-weight="800">D</text>
    ${charge(308, 252, "+q", ROSE)}
    <text x="332" y="260" fill="${NAVY}" font-size="14" font-weight="800">C</text>
    <!-- 120° arc -->
    <path d="M 256 146 A 40 40 0 0 1 282 217" fill="none" stroke="${ROSE}" stroke-width="2.2"/>
    <text x="304" y="172" fill="${ROSE}" font-size="13.5" font-weight="800">120°</text>`,
    "Dipoles AB and CD at 120° in external electric field E along +X"
  ),

  "c12-phy-ch01-q101-triangle-eq": wrap(
    500, 300, "Q101 · Equilateral Triangle Charge Equilibrium",
    `
    <polygon points="250,82 146,238 354,238" fill="#EFF6FF" stroke="${NAVY}" stroke-width="2.4"/>
    ${charge(250, 82, "+2", ROSE)}
    <text x="276" y="84" fill="${NAVY}" font-size="14" font-weight="800">A (+2 μC)</text>
    ${charge(146, 238, "−3", BLUE)}
    <text x="116" y="242" fill="${NAVY}" font-size="13.5" font-weight="800" text-anchor="end">B (−3 μC)</text>
    ${charge(354, 238, "−3", BLUE)}
    <text x="382" y="242" fill="${NAVY}" font-size="13.5" font-weight="800">C (−3 μC)</text>
    ${pt(250, 238, 5, TEAL)}
    <text x="250" y="226" fill="${TEAL}" font-size="14" font-weight="800" text-anchor="middle">M</text>
    <line x1="164" y1="264" x2="336" y2="264" stroke="${SLATE}" stroke-width="1.8" marker-start="url(#arr)" marker-end="url(#arr)"/>
    <text x="250" y="280" fill="${NAVY}" font-size="13" font-weight="800" text-anchor="middle">20 cm (equilateral)</text>`,
    "Place q_M = +(9√3/4) μC ≈ +3.90 μC at midpoint M to balance A"
  ),

  "c12-phy-ch01-q103-resistor-bridge": wrap(
    620, 260, "Q103 (OR) · Resistor Network Between A and B",
    `
    <line x1="56" y1="142" x2="564" y2="142" stroke="${NAVY}" stroke-width="2.4"/>
    <!-- Zigzag resistor helper -->
    ${[
      { x: 112, y: 142, lbl: "2R", ly: 124 },
      { x: 214, y: 142, lbl: "R", ly: 168 },
      { x: 310, y: 142, lbl: "R", ly: 168 },
      { x: 406, y: 142, lbl: "R", ly: 168 },
      { x: 506, y: 142, lbl: "3R", ly: 124 },
    ].map((r) => `
      <rect x="${r.x - 24}" y="${r.y - 10}" width="48" height="20" fill="#F8FAFC"/>
      <polyline points="${r.x - 24},${r.y} ${r.x - 18},${r.y - 8} ${r.x - 10},${r.y + 8} ${r.x - 2},${r.y - 8} ${r.x + 6},${r.y + 8} ${r.x + 14},${r.y - 8} ${r.x + 20},${r.y + 8} ${r.x + 24},${r.y}" fill="none" stroke="${NAVY}" stroke-width="2.2"/>
      <text x="${r.x}" y="${r.ly}" fill="${NAVY}" font-size="13.5" font-weight="800" text-anchor="middle">${r.lbl}</text>
    `).join("")}
    <!-- Top bypass M-P with R -->
    <polyline points="168,142 168,86 356,86 356,142" fill="none" stroke="${BLUE}" stroke-width="2.2"/>
    <rect x="238" y="76" width="48" height="20" fill="#F8FAFC"/>
    <polyline points="238,86 244,78 252,94 260,78 268,94 276,78 282,94 286,86" fill="none" stroke="${BLUE}" stroke-width="2.2"/>
    <text x="262" y="72" fill="${BLUE}" font-size="13.5" font-weight="800" text-anchor="middle">R</text>
    <!-- Bottom bypass O-N with R -->
    <polyline points="262,142 262,202 454,202 454,142" fill="none" stroke="${ROSE}" stroke-width="2.2"/>
    <rect x="334" y="192" width="48" height="20" fill="#F8FAFC"/>
    <polyline points="334,202 340,194 348,210 356,194 364,210 372,194 378,210 382,202" fill="none" stroke="${ROSE}" stroke-width="2.2"/>
    <text x="358" y="226" fill="${ROSE}" font-size="13.5" font-weight="800" text-anchor="middle">R</text>
    ${pt(56, 142, 5)} ${pt(168, 142, 4.5)} ${pt(262, 142, 4.5)} ${pt(356, 142, 4.5)} ${pt(454, 142, 4.5)} ${pt(564, 142, 5)}
    <text x="56" y="168" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="middle">A</text>
    <text x="168" y="166" fill="${NAVY}" font-size="13" font-weight="800" text-anchor="middle">M</text>
    <text x="262" y="128" fill="${NAVY}" font-size="13" font-weight="800" text-anchor="middle">O</text>
    <text x="356" y="166" fill="${NAVY}" font-size="13" font-weight="800" text-anchor="middle">P</text>
    <text x="454" y="128" fill="${NAVY}" font-size="13" font-weight="800" text-anchor="middle">N</text>
    <text x="564" y="168" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="middle">B</text>`,
    "Balanced Wheatstone bridge between M and N has equivalent resistance R → R_AB = 6R"
  ),

  "c12-phy-ch01-q104-plates-deflection": wrap(
    560, 290, "Q104 · Electron Beam Between Parallel Plates",
    `
    <line x1="120" y1="92" x2="430" y2="92" stroke="${NAVY}" stroke-width="3.6"/>
    <line x1="275" y1="92" x2="275" y2="66" stroke="${NAVY}" stroke-width="2"/>
    <text x="286" y="80" fill="${NAVY}" font-size="13.5" font-weight="800">V</text>
    <text x="108" y="97" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="end">P₁</text>
    <text x="440" y="97" fill="${NAVY}" font-size="14" font-weight="800">P₁′</text>
    <line x1="120" y1="224" x2="430" y2="224" stroke="${NAVY}" stroke-width="3.6"/>
    <line x1="275" y1="224" x2="275" y2="248" stroke="${NAVY}" stroke-width="2"/>
    <text x="108" y="229" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="end">P₂</text>
    <text x="438" y="236" fill="${NAVY}" font-size="14" font-weight="800">P₂′</text>
    <!-- Midline & parabola -->
    <line x1="120" y1="158" x2="430" y2="158" stroke="${SLATE}" stroke-width="1.8" stroke-dasharray="6,5"/>
    <circle cx="104" cy="158" r="5" fill="${BLUE}"/>
    <text x="90" y="146" fill="${BLUE}" font-size="12.5" font-weight="800" text-anchor="end">−e, m</text>
    <line x1="110" y1="158" x2="154" y2="158" stroke="${BLUE}" stroke-width="2.4" marker-end="url(#arrBlue)"/>
    <path d="M 154 158 Q 290 158 430 224" fill="none" stroke="${ROSE}" stroke-width="2.8" stroke-dasharray="7,4" marker-end="url(#arrRose)"/>
    <text x="466" y="162" fill="${SLATE}" font-size="12.5" font-weight="700">d = 2 cm</text>
    <line x1="454" y1="96" x2="454" y2="220" stroke="${SLATE}" stroke-width="1.5" marker-start="url(#arr)" marker-end="url(#arr)"/>
    <text x="275" y="266" fill="${NAVY}" font-size="13" font-weight="700" text-anchor="middle">L = 3 cm</text>`,
    "Electron enters at v₀ = 3×10⁷ m/s midway and just strikes edge P₂′"
  ),

  "c12-phy-ch01-q106-parallel-wires": wrap(
    520, 310, "Q106 (OR) · Parallel Infinitely Long Charged Wires",
    `
    <line x1="184" y1="88" x2="184" y2="248" stroke="${ROSE}" stroke-width="3.2"/>
    <text x="184" y="78" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="middle">1</text>
    <text x="172" y="206" fill="${ROSE}" font-size="15" font-weight="800" text-anchor="end">+λ</text>
    <line x1="316" y1="88" x2="316" y2="248" stroke="${BLUE}" stroke-width="3.2"/>
    <text x="316" y="78" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="middle">2</text>
    <text x="328" y="206" fill="${BLUE}" font-size="15" font-weight="800">−λ/2</text>
    <text x="112" y="148" fill="${SLATE}" font-size="13.5" font-weight="700" text-anchor="middle">Region A</text>
    <text x="250" y="148" fill="${SLATE}" font-size="13.5" font-weight="700" text-anchor="middle">Region B</text>
    <text x="388" y="148" fill="${SLATE}" font-size="13.5" font-weight="700" text-anchor="middle">Region C</text>
    <line x1="190" y1="264" x2="310" y2="264" stroke="${SLATE}" stroke-width="1.8" marker-start="url(#arr)" marker-end="url(#arr)"/>
    <text x="250" y="280" fill="${NAVY}" font-size="13.5" font-weight="800" text-anchor="middle">d</text>`,
    "Zero electric field lies in Region C at distance 2d from wire 1"
  ),

  "c12-phy-ch01-q108-cube-flux": drawCubeAtOrigin("Q108 · Cube in E = 500x î", "0.1 m", "E = 500x î"),

  "c12-phy-ch01-q111-sheet-pqr": wrap(
    580, 300, "Q111 · Uniformly Charged Plane Sheet (σ) & Line PQR",
    `
    <!-- Sheet perspective -->
    <polygon points="248,108 320,76 320,214 248,246" fill="#DBEAFE" fill-opacity="0.7" stroke="${BLUE}" stroke-width="2.4"/>
    <text x="284" y="76" fill="${BLUE}" font-size="15" font-weight="800" text-anchor="middle">σ</text>
    <text x="284" y="166" fill="${NAVY}" font-size="12.5" font-weight="700" text-anchor="middle">10 cm</text>
    <text x="284" y="264" fill="${NAVY}" font-size="12.5" font-weight="700" text-anchor="middle">10 cm</text>
    <!-- Point A left -->
    ${pt(82, 166, 5, ROSE)}
    <text x="82" y="152" fill="${NAVY}" font-size="15" font-weight="800" text-anchor="middle">A</text>
    <line x1="90" y1="166" x2="244" y2="166" stroke="${SLATE}" stroke-width="1.8" marker-start="url(#arr)" marker-end="url(#arr)"/>
    <text x="167" y="156" fill="${NAVY}" font-size="13" font-weight="700" text-anchor="middle">50 cm</text>
    <!-- Line PQR right -->
    <line x1="498" y1="88" x2="498" y2="236" stroke="${NAVY}" stroke-width="2.2"/>
    ${pt(498, 102, 5, TEAL)} <text x="512" y="107" fill="${NAVY}" font-size="14" font-weight="800">P</text>
    ${pt(498, 166, 5, TEAL)} <text x="512" y="171" fill="${NAVY}" font-size="14" font-weight="800">Q</text>
    ${pt(498, 222, 5, TEAL)} <text x="512" y="227" fill="${NAVY}" font-size="14" font-weight="800">R</text>
    <line x1="324" y1="166" x2="492" y2="166" stroke="${SLATE}" stroke-width="1.8" marker-start="url(#arr)" marker-end="url(#arr)"/>
    <text x="408" y="156" fill="${NAVY}" font-size="13" font-weight="700" text-anchor="middle">50 cm</text>`,
    "For an infinite/large sheet E = σ/(2ε₀) is uniform — point Q (symmetric to A) has exact same |E|"
  ),

  "c12-phy-ch01-q113-cap-network-7v": drawCapShortedNetwork("Q113 (OR) · Capacitor Network (7 V Battery)", "7 V"),
  "c12-phy-ch01-q114-cap-network-5v": drawCapShortedNetwork("Q114 (OR) · Capacitor Network (5 V Battery)", "5 V"),

  "c12-phy-ch01-q118-square-charges": wrap(
    460, 300, "Q118 & Q120 · Square Charges",
    `
    <rect x="148" y="96" width="164" height="156" fill="#EFF6FF" stroke="${NAVY}" stroke-width="2.5"/>
    ${charge(148, 96, "Q", ROSE)}
    ${charge(312, 96, "q", BLUE)}
    ${charge(148, 252, "q", BLUE)}
    ${charge(312, 252, "Q", ROSE)}
    <text x="230" y="276" fill="${NAVY}" font-size="15" font-weight="800" text-anchor="middle">a</text>
    <line x1="148" y1="96" x2="312" y2="252" stroke="${SLATE}" stroke-width="1.5" stroke-dasharray="5,4"/>`,
    "Square of side a with Q at opposite corners and q at the other two"
  ),

  "c12-phy-ch01-q119-triangle-charges": wrap(
    480, 300, "Q119 & Q120 · Triangle Charges",
    `
    <polygon points="240,86 140,242 340,242" fill="#EFF6FF" stroke="${NAVY}" stroke-width="2.5"/>
    ${charge(240, 86, "q", ROSE)}
    <text x="266" y="86" fill="${NAVY}" font-size="14" font-weight="800">A</text>
    ${charge(140, 242, "−4q", BLUE)}
    <text x="114" y="266" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="middle">B</text>
    ${charge(340, 242, "2q", ROSE)}
    <text x="366" y="266" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="middle">C</text>
    <line x1="154" y1="268" x2="326" y2="268" stroke="${SLATE}" stroke-width="1.8" marker-start="url(#arr)" marker-end="url(#arr)"/>
    <text x="240" y="284" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="middle">l</text>`,
    "Side l equilateral triangle with A(q), B(−4q), C(2q)"
  ),

  "c12-phy-ch01-q126-shell-q-half": wrap(
    560, 300, "Q126 · Spherical Shell (Q) & Charges",
    `
    <circle cx="176" cy="186" r="82" fill="#EFF6FF" stroke="${NAVY}" stroke-width="2.8"/>
    <text x="116" y="108" fill="${NAVY}" font-size="15" font-weight="800">Q</text>
    ${pt(176, 186, 5, ROSE)}
    <text x="164" y="176" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="end">C</text>
    <text x="176" y="208" fill="${ROSE}" font-size="14" font-weight="800" text-anchor="middle">Q/2</text>
    ${pt(444, 108, 5.5, ROSE)}
    <text x="458" y="108" fill="${NAVY}" font-size="14" font-weight="800">A</text>
    <text x="444" y="130" fill="${ROSE}" font-size="14" font-weight="800" text-anchor="middle">+2Q</text>
    <line x1="184" y1="184" x2="438" y2="110" stroke="${SLATE}" stroke-width="1.8" stroke-dasharray="6,4" marker-start="url(#arr)" marker-end="url(#arr)"/>
    <text x="314" y="138" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="middle">x</text>`,
    "Force at C = 0 (shielded); Force at A = (1/4πε₀)(3Q²/x²)"
  ),

  "c12-phy-ch01-q127-shell-e-vs-r": wrap(
    520, 300, "Electric Field E(r) vs r — Thin Spherical Shell",
    `
    <line x1="92" y1="234" x2="452" y2="234" stroke="${NAVY}" stroke-width="2.4" marker-end="url(#arr)"/>
    <line x1="92" y1="234" x2="92" y2="76" stroke="${NAVY}" stroke-width="2.4" marker-end="url(#arr)"/>
    <text x="76" y="88" fill="${NAVY}" font-size="15" font-weight="800" text-anchor="end">|E|</text>
    <text x="458" y="239" fill="${NAVY}" font-size="14" font-weight="800">r</text>
    <line x1="92" y1="234" x2="206" y2="234" stroke="${BLUE}" stroke-width="3.6"/>
    <line x1="206" y1="234" x2="206" y2="108" stroke="${BLUE}" stroke-width="2" stroke-dasharray="5,4"/>
    <circle cx="206" cy="108" r="4.5" fill="${ROSE}"/>
    <path d="M 206 108 Q 254 196 426 222" fill="none" stroke="${ROSE}" stroke-width="3.2"/>
    <line x1="92" y1="108" x2="206" y2="108" stroke="${SLATE}" stroke-width="1.5" stroke-dasharray="4,4"/>
    <text x="82" y="112" fill="${ROSE}" font-size="12" font-weight="800" text-anchor="end">σ/ε₀</text>
    <text x="206" y="254" fill="${NAVY}" font-size="13" font-weight="800" text-anchor="middle">R</text>
    <text x="308" y="254" fill="${SLATE}" font-size="12.5" font-weight="700" text-anchor="middle">2R</text>
    <text x="410" y="254" fill="${SLATE}" font-size="12.5" font-weight="700" text-anchor="middle">3R</text>
    <text x="148" y="218" fill="${BLUE}" font-size="12" font-weight="700" text-anchor="middle">E = 0</text>
    <text x="326" y="168" fill="${ROSE}" font-size="12.5" font-weight="800">E ∝ 1/r²</text>`,
    "Inside shell (r < R): E = 0; Outside (r ≥ R): E = kQ/r²"
  ),

  "c12-phy-ch01-q129-cube-offset": drawCubeAtOrigin("Q129 · Cube of Side a at x = a", "a", "E = Cx î", true),

  "c12-phy-ch01-q136-electron-plates": wrap(
    540, 270, "Q136 · Electron Beam Entering Parallel Plates",
    `
    <line x1="120" y1="98" x2="390" y2="98" stroke="${NAVY}" stroke-width="3.6"/>
    <line x1="120" y1="194" x2="390" y2="194" stroke="${NAVY}" stroke-width="3.6"/>
    <circle cx="96" cy="146" r="5" fill="${BLUE}"/>
    <line x1="102" y1="146" x2="174" y2="146" stroke="${BLUE}" stroke-width="2.6" marker-end="url(#arrBlue)"/>
    <text x="72" y="150" fill="${BLUE}" font-size="12.5" font-weight="800" text-anchor="end">v₀</text>
    <path d="M 174 146 Q 290 148 390 194" fill="none" stroke="${ROSE}" stroke-width="2.2" stroke-dasharray="6,4"/>
    <line x1="420" y1="102" x2="420" y2="190" stroke="${SLATE}" stroke-width="1.8" marker-start="url(#arr)" marker-end="url(#arr)"/>
    <text x="432" y="150" fill="${NAVY}" font-size="13.5" font-weight="800">1 cm</text>
    <line x1="124" y1="224" x2="386" y2="224" stroke="${SLATE}" stroke-width="1.8" marker-start="url(#arr)" marker-end="url(#arr)"/>
    <text x="255" y="242" fill="${NAVY}" font-size="13.5" font-weight="800" text-anchor="middle">3 cm</text>`,
    "Plate length L = 3 cm, separation d = 1 cm, electron v₀ = 3×10⁷ m/s"
  ),

  "c12-phy-ch01-q142-two-wires-p": wrap(
    600, 300, "Q142 (OR b ii) · Two Long Parallel Wires & Point P",
    `
    <!-- Wire 1 -->
    <line x1="130" y1="96" x2="400" y2="96" stroke="${ROSE}" stroke-width="3.2"/>
    <text x="118" y="101" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="end">1</text>
    <text x="412" y="101" fill="${ROSE}" font-size="14" font-weight="800">λ₁ = +10 μC/m</text>
    <!-- Wire 2 -->
    <line x1="130" y1="234" x2="400" y2="234" stroke="${BLUE}" stroke-width="3.2"/>
    <text x="118" y="239" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="end">2</text>
    <text x="412" y="239" fill="${BLUE}" font-size="14" font-weight="800">λ₂ = −20 μC/m</text>
    <!-- 30 cm bracket -->
    <line x1="76" y1="98" x2="76" y2="232" stroke="${SLATE}" stroke-width="1.8" marker-start="url(#arr)" marker-end="url(#arr)"/>
    <text x="66" y="170" fill="${NAVY}" font-size="13" font-weight="800" text-anchor="end">30 cm</text>
    <!-- Point P at 10 cm below wire 1 -->
    ${pt(254, 142, 5.5, NAVY)}
    <text x="238" y="147" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="end">P (e⁻)</text>
    <line x1="274" y1="98" x2="274" y2="140" stroke="${SLATE}" stroke-width="1.8" marker-start="url(#arr)" marker-end="url(#arr)"/>
    <text x="286" y="124" fill="${NAVY}" font-size="12.5" font-weight="800">10 cm</text>
    <!-- Axes -->
    <line x1="482" y1="208" x2="554" y2="208" stroke="${TEAL}" stroke-width="2.4" marker-end="url(#arrTeal)"/>
    <line x1="482" y1="208" x2="482" y2="146" stroke="${TEAL}" stroke-width="2.4" marker-end="url(#arrTeal)"/>
    <text x="562" y="213" fill="${TEAL}" font-size="14" font-weight="800">î</text>
    <text x="482" y="138" fill="${TEAL}" font-size="14" font-weight="800" text-anchor="middle">ĵ</text>`,
    "r₁ = 10 cm (0.1 m) and r₂ = 20 cm (0.2 m) → E_net = −3.6×10⁶ ĵ N/C"
  ),

  "c12-phy-ch01-q144-cube-origin": drawCubeAtOrigin("Cube at Origin O (Q144, Q149, Q152, Q163)", "side", "E(x) î"),

  "c12-phy-ch01-q147-square-diagonals": wrap(
    480, 310, "Q147 · Dipoles on Square Diagonals",
    `
    <rect x="152" y="96" width="176" height="176" fill="#EFF6FF" fill-opacity="0.45" stroke="${NAVY}" stroke-width="2" stroke-dasharray="6,5"/>
    <line x1="152" y1="96" x2="328" y2="272" stroke="${NAVY}" stroke-width="2.4"/>
    <line x1="328" y1="96" x2="152" y2="272" stroke="${NAVY}" stroke-width="2.4"/>
    ${charge(152, 96, "+q", ROSE)} <text x="126" y="100" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="end">A</text>
    ${charge(328, 96, "−q", BLUE)} <text x="354" y="100" fill="${NAVY}" font-size="14" font-weight="800">B</text>
    ${charge(328, 272, "−q", BLUE)} <text x="354" y="276" fill="${NAVY}" font-size="14" font-weight="800">C</text>
    ${charge(152, 272, "+q", ROSE)} <text x="126" y="276" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="end">D</text>
    ${pt(240, 184, 5, TEAL)}
    <text x="240" y="168" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="middle">O</text>
    <text x="240" y="294" fill="${SLATE}" font-size="12.5" font-weight="700" text-anchor="middle">Side = √2 m (AO = BO = CO = DO = 1 m)</text>`,
    "Net field at O points horizontally from AD toward BC (+x)"
  ),

  "c12-phy-ch01-q157-charge-above-square": wrap(
    500, 300, "Q157 · Point Charge q at Height d/2 Above Square",
    `
    <polygon points="168,144 364,144 316,246 120,246" fill="#EFF6FF" stroke="${NAVY}" stroke-width="2.4"/>
    <line x1="242" y1="195" x2="242" y2="96" stroke="${SLATE}" stroke-width="2" stroke-dasharray="5,4"/>
    ${pt(242, 195, 4.5, NAVY)}
    ${charge(242, 96, "+q", ROSE)}
    <text x="256" y="152" fill="${NAVY}" font-size="14" font-weight="800">d/2</text>
    <line x1="126" y1="264" x2="310" y2="264" stroke="${SLATE}" stroke-width="1.8" marker-start="url(#arr)" marker-end="url(#arr)"/>
    <text x="218" y="280" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="middle">d</text>
    <line x1="330" y1="242" x2="376" y2="148" stroke="${SLATE}" stroke-width="1.8" marker-start="url(#arr)" marker-end="url(#arr)"/>
    <text x="368" y="204" fill="${NAVY}" font-size="14" font-weight="800">d</text>`,
    "Square forms one face of an imaginary cube of side d enclosing q → Φ = q/(6ε₀)"
  ),

  "c12-phy-ch01-q164-concentric-spheres": wrap(
    480, 310, "Q164 (OR) · Concentric Spheres S₁, S₂",
    `
    <circle cx="240" cy="182" r="106" fill="#EFF6FF" fill-opacity="0.5" stroke="${BLUE}" stroke-width="2.6"/>
    <circle cx="240" cy="182" r="62" fill="#FFFFFF" stroke="${NAVY}" stroke-width="2.6"/>
    <text x="240" y="186" fill="${ROSE}" font-size="16" font-weight="800" text-anchor="middle">2Q</text>
    <text x="240" y="106" fill="${ROSE}" font-size="16" font-weight="800" text-anchor="middle">4Q</text>
    <text x="240" y="262" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="middle">S₁</text>
    <text x="362" y="186" fill="${BLUE}" font-size="14" font-weight="800">S₂</text>`,
    "S₁ encloses 2Q; S₂ encloses 2Q + 4Q = 6Q → Φ₁ : Φ₂ = 1 : 3"
  ),

  "c12-phy-ch01-q169-triangle-10cm": wrap(
    480, 300, "Q169 (b) · Equilateral Triangle Charges",
    `
    <polygon points="240,86 144,238 336,238" fill="#EFF6FF" stroke="${NAVY}" stroke-width="2.5"/>
    ${charge(240, 86, "q", ROSE)}
    ${charge(144, 238, "−4q", BLUE)}
    ${charge(336, 238, "+2q", ROSE)}
    <text x="174" y="160" fill="${NAVY}" font-size="13.5" font-weight="800" text-anchor="end">10 cm</text>
    <text x="306" y="160" fill="${NAVY}" font-size="13.5" font-weight="800">10 cm</text>
    <text x="240" y="260" fill="${NAVY}" font-size="13.5" font-weight="800" text-anchor="middle">10 cm</text>`,
    "Corrected from PDF solution: uses exact charges q, −4q, +2q → W_ext = +10kq²/l"
  ),

  "c12-phy-ch01-wire-e-vs-r": wrap(
    500, 280, "E vs r — Infinite Line Charge",
    `
    <line x1="92" y1="226" x2="438" y2="226" stroke="${NAVY}" stroke-width="2.4" marker-end="url(#arr)"/>
    <line x1="92" y1="226" x2="92" y2="76" stroke="${NAVY}" stroke-width="2.4" marker-end="url(#arr)"/>
    <text x="76" y="88" fill="${NAVY}" font-size="15" font-weight="800" text-anchor="end">E</text>
    <text x="444" y="232" fill="${NAVY}" font-size="14" font-weight="800">r</text>
    <path d="M 118 86 Q 158 198 416 214" fill="none" stroke="${TEAL}" stroke-width="3.2"/>
    <text x="280" y="148" fill="${TEAL}" font-size="14" font-weight="800">E = λ / (2πε₀r) ∝ 1/r</text>`,
    "Hyperbolic inverse decay with perpendicular distance r from the wire"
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
