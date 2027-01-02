import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";

const BW_SVG_DIR = "/tmp/sabjab_phy_ch06_bw_svg";
const BW_PNG_DIR = "/tmp/sabjab_phy_ch06_bw";
const SOL_SVG_DIR = "/tmp/sabjab_phy_ch06_sol_svg";
const SOL_PNG_DIR = "/tmp/sabjab_phy_ch06_sol";

fs.mkdirSync(BW_SVG_DIR, { recursive: true });
fs.mkdirSync(BW_PNG_DIR, { recursive: true });
fs.mkdirSync(SOL_SVG_DIR, { recursive: true });
fs.mkdirSync(SOL_PNG_DIR, { recursive: true });

// Pure B&W wrapper — zero color, zero banners, zero spoilers.
const bwWrap = (w, h, body, caption = "") => `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family="Helvetica, Arial, sans-serif">
  <defs>
    <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#111111"/>
    </marker>
    <marker id="arr-sm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#111111"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="${w}" height="${h}" fill="#ffffff"/>
  <rect x="6" y="6" width="${w - 12}" height="${h - 12}" rx="8" fill="#ffffff" stroke="#d4d4d8" stroke-width="1.2"/>
  ${body}
  ${caption ? `<text x="${w / 2}" y="${h - 16}" font-size="13" fill="#333333" text-anchor="middle">${caption}</text>` : ""}
</svg>`;

// Colored SabJab.com wrapper strictly for solution diagrams (answerOnlyDiagram: true).
const solWrap = (w, h, title, body, footer = "") => `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family="Helvetica, Arial, sans-serif">
  <defs>
    <marker id="sarr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#2563eb"/>
    </marker>
    <marker id="sarr-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#dc2626"/>
    </marker>
    <marker id="sarr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#059669"/>
    </marker>
    <marker id="sarr-k" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#1e293b"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="${w}" height="${h}" fill="#ffffff"/>
  <rect x="4" y="4" width="${w - 8}" height="${h - 8}" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
  <path d="M 4 16 Q 4 4 16 4 L ${w - 16} 4 Q ${w - 4} 4 ${w - 4} 16 L ${w - 4} 46 L 4 46 Z" fill="#0f2544"/>
  <text x="20" y="31" font-size="16" font-weight="700" fill="#ffffff">${title}</text>
  <text x="${w - 18}" y="31" font-size="13" font-weight="700" fill="#f5b700" text-anchor="end">SabJab.com</text>
  ${body}
  ${footer ? `<text x="${w / 2}" y="${h - 14}" font-size="12.5" font-weight="600" fill="#334155" text-anchor="middle">${footer}</text>` : ""}
</svg>`;

const crosses = (x0, y0, cols, rows, dx, dy, sz = 7, color = "#222222") => {
  let out = "";
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cx = x0 + c * dx;
      const cy = y0 + r * dy;
      out += `<line x1="${cx - sz}" y1="${cy - sz}" x2="${cx + sz}" y2="${cy + sz}" stroke="${color}" stroke-width="1.5"/>`;
      out += `<line x1="${cx - sz}" y1="${cy + sz}" x2="${cx + sz}" y2="${cy - sz}" stroke="${color}" stroke-width="1.5"/>`;
    }
  }
  return out;
};

const barMagnetV = (x, y, w, h, top = "N", bot = "S") => `
  <rect x="${x}" y="${y}" width="${w}" height="${h / 2}" fill="#e5e5e5" stroke="#111111" stroke-width="2"/>
  <rect x="${x}" y="${y + h / 2}" width="${w}" height="${h / 2}" fill="#ffffff" stroke="#111111" stroke-width="2"/>
  <text x="${x + w / 2}" y="${y + h / 4 + 6}" font-size="18" font-weight="700" fill="#111111" text-anchor="middle">${top}</text>
  <text x="${x + w / 2}" y="${y + (3 * h) / 4 + 6}" font-size="18" font-weight="700" fill="#111111" text-anchor="middle">${bot}</text>
`;

const barMagnetH = (x, y, w, h, left = "N", right = "S") => `
  <rect x="${x}" y="${y}" width="${w / 2}" height="${h}" fill="#e5e5e5" stroke="#111111" stroke-width="2"/>
  <rect x="${x + w / 2}" y="${y}" width="${w / 2}" height="${h}" fill="#ffffff" stroke="#111111" stroke-width="2"/>
  <text x="${x + w / 4}" y="${y + h / 2 + 6}" font-size="18" font-weight="700" fill="#111111" text-anchor="middle">${left}</text>
  <text x="${x + (3 * w) / 4}" y="${y + h / 2 + 6}" font-size="18" font-weight="700" fill="#111111" text-anchor="middle">${right}</text>
`;

const bwDiagrams = {
  "c12-phy-ch06-q03-cut-loop": bwWrap(520, 320, `
    ${barMagnetV(235, 34, 50, 96, "S", "N")}
    <line x1="260" y1="138" x2="260" y2="178" stroke="#111111" stroke-width="2.2" marker-end="url(#arr)"/>
    <text x="278" y="164" font-size="15" font-style="italic" fill="#111111">v (falling)</text>
    <path d="M 358 212 A 100 32 0 1 0 362 232" fill="none" stroke="#111111" stroke-width="5"/>
    <text x="380" y="226" font-size="14" font-weight="700" fill="#111111">small cut</text>
    <line x1="374" y1="222" x2="352" y2="222" stroke="#111111" stroke-width="1.3" marker-end="url(#arr-sm)"/>
  `, "Bar magnet falling vertically towards a horizontal ring with a small cut"),

  "c12-phy-ch06-q09-two-rails": bwWrap(560, 300, `
    ${crosses(78, 60, 8, 4, 56, 52, 6, "#555555")}
    <text x="488" y="54" font-size="17" font-weight="700" fill="#111111">B</text>
    <line x1="48" y1="88" x2="512" y2="88" stroke="#111111" stroke-width="3"/>
    <line x1="48" y1="204" x2="512" y2="204" stroke="#111111" stroke-width="3"/>
    <text x="58" y="78" font-size="15" font-weight="700" fill="#111111">R</text>
    <text x="58" y="224" font-size="15" font-weight="700" fill="#111111">S</text>
    <line x1="176" y1="74" x2="176" y2="218" stroke="#111111" stroke-width="5"/>
    <text x="176" y="64" font-size="15" font-weight="700" text-anchor="middle" fill="#111111">Rod 1</text>
    <line x1="176" y1="146" x2="122" y2="146" stroke="#111111" stroke-width="2.2" marker-end="url(#arr)"/>
    <text x="148" y="136" font-size="15" font-style="italic" text-anchor="middle" fill="#111111">v</text>
    <line x1="364" y1="74" x2="364" y2="218" stroke="#111111" stroke-width="5"/>
    <text x="364" y="64" font-size="15" font-weight="700" text-anchor="middle" fill="#111111">Rod 2</text>
    <line x1="364" y1="146" x2="418" y2="146" stroke="#111111" stroke-width="2.2" marker-end="url(#arr)"/>
    <text x="392" y="136" font-size="15" font-style="italic" text-anchor="middle" fill="#111111">v</text>
  `, "Conducting rods 1 and 2 moving apart on parallel rails R and S in uniform inward field B"),

  "c12-phy-ch06-q20-solenoid-pipe": bwWrap(580, 290, `
    ${barMagnetH(58, 108, 118, 44, "S", "N")}
    <line x1="184" y1="130" x2="232" y2="130" stroke="#111111" stroke-width="2.2" marker-end="url(#arr)"/>
    <text x="206" y="118" font-size="14" font-style="italic" text-anchor="middle" fill="#111111">push</text>
    <rect x="255" y="96" width="210" height="68" rx="6" fill="#f3f3f3" stroke="#111111" stroke-width="2"/>
    <text x="360" y="135" font-size="14" fill="#333333" text-anchor="middle">hollow wooden pipe</text>
    ${[275, 300, 325, 350, 375, 400, 425].map(x => `<path d="M ${x} 96 C ${x - 8} 76, ${x + 14} 76, ${x + 12} 96" fill="none" stroke="#111111" stroke-width="2.5"/><path d="M ${x + 12} 164 C ${x + 18} 184, ${x - 2} 184, ${x} 164" fill="none" stroke="#111111" stroke-width="2.5"/>`).join("")}
    <path d="M 275 164 L 275 218 L 437 218 L 437 164" fill="none" stroke="#111111" stroke-width="2"/>
    <text x="356" y="68" font-size="15" font-weight="700" text-anchor="middle" fill="#111111">Coil X</text>
    <text x="266" y="216" font-size="15" font-weight="700" text-anchor="end" fill="#111111">Y</text>
    <text x="447" y="216" font-size="15" font-weight="700" fill="#111111">Z</text>
  `, "Bar magnet pushed into coil X wound over a hollow wooden pipe"),

  "c12-phy-ch06-q23-u-magnet": bwWrap(540, 310, `
    <path d="M 180 96 L 180 220 Q 180 250 210 250 L 330 250 Q 360 250 360 220 L 360 96 L 320 96 L 320 210 Q 320 218 312 218 L 228 218 Q 220 218 220 210 L 220 96 Z" fill="#e5e5e5" stroke="#111111" stroke-width="2"/>
    <text x="200" y="135" font-size="18" font-weight="700" text-anchor="middle" fill="#111111">N</text>
    <text x="340" y="135" font-size="18" font-weight="700" text-anchor="middle" fill="#111111">S</text>
    <rect x="172" y="42" width="196" height="24" rx="3" fill="#ffffff" stroke="#111111" stroke-width="2"/>
    <text x="270" y="59" font-size="14" font-weight="700" text-anchor="middle" fill="#111111">soft iron rod X</text>
    <line x1="270" y1="70" x2="270" y2="96" stroke="#111111" stroke-width="2" marker-end="url(#arr)"/>
    <path d="M 226 218 C 218 192 240 192 238 218 M 244 218 C 236 192 258 192 256 218 M 262 218 C 254 192 276 192 274 218 M 280 218 C 272 192 294 192 292 218 M 298 218 C 290 192 312 192 310 218" fill="none" stroke="#111111" stroke-width="2.2"/>
    <line x1="230" y1="250" x2="230" y2="278" stroke="#111111" stroke-width="2"/>
    <line x1="306" y1="250" x2="306" y2="278" stroke="#111111" stroke-width="2"/>
    <text x="218" y="280" font-size="15" font-weight="700" fill="#111111">Y</text>
    <text x="315" y="280" font-size="15" font-weight="700" fill="#111111">Z</text>
    <text x="380" y="242" font-size="14" fill="#111111">coil</text>
  `, "Soft iron rod X falling onto the poles of a U-shaped magnet"),

  "c12-phy-ch06-q35-b-vs-t": bwWrap(540, 300, `
    <line x1="80" y1="235" x2="480" y2="235" stroke="#111111" stroke-width="2" marker-end="url(#arr)"/>
    <line x1="80" y1="235" x2="80" y2="42" stroke="#111111" stroke-width="2" marker-end="url(#arr)"/>
    <text x="490" y="240" font-size="16" font-style="italic" fill="#111111">t</text>
    <text x="72" y="34" font-size="16" font-style="italic" text-anchor="end" fill="#111111">B</text>
    <text x="68" y="242" font-size="14" text-anchor="end" fill="#111111">0</text>
    <polyline points="80,235 200,115 320,115 410,235" fill="none" stroke="#111111" stroke-width="3"/>
    <line x1="200" y1="115" x2="200" y2="235" stroke="#555555" stroke-width="1.3" stroke-dasharray="5,5"/>
    <line x1="320" y1="115" x2="320" y2="235" stroke="#555555" stroke-width="1.3" stroke-dasharray="5,5"/>
    <text x="200" y="256" font-size="15" text-anchor="middle" fill="#111111">T</text>
    <text x="320" y="256" font-size="15" text-anchor="middle" fill="#111111">2T</text>
    <text x="410" y="256" font-size="15" text-anchor="middle" fill="#111111">3T</text>
    <text x="128" y="160" font-size="14" font-weight="700" fill="#111111">I</text>
    <text x="260" y="102" font-size="14" font-weight="700" text-anchor="middle" fill="#111111">II</text>
    <text x="378" y="168" font-size="14" font-weight="700" fill="#111111">III</text>
  `, "Variation of uniform magnetic field B with time t"),

  "c12-phy-ch06-q45-psrq-rail": bwWrap(560, 300, `
    ${crosses(78, 56, 8, 4, 56, 52, 6, "#555555")}
    <rect x="92" y="84" width="380" height="128" fill="none" stroke="#111111" stroke-width="2.5"/>
    <rect x="92" y="84" width="236" height="128" fill="none" stroke="#111111" stroke-width="2.5"/>
    <line x1="328" y1="70" x2="328" y2="226" stroke="#111111" stroke-width="5"/>
    <line x1="328" y1="148" x2="388" y2="148" stroke="#111111" stroke-width="2.3" marker-end="url(#arr)"/>
    <text x="362" y="136" font-size="15" font-style="italic" fill="#111111">v</text>
    <text x="80" y="76" font-size="16" font-weight="700" fill="#111111">S</text>
    <text x="80" y="232" font-size="16" font-weight="700" fill="#111111">R</text>
    <text x="328" y="62" font-size="16" font-weight="700" text-anchor="middle" fill="#111111">P</text>
    <text x="328" y="246" font-size="16" font-weight="700" text-anchor="middle" fill="#111111">Q</text>
    <text x="342" y="114" font-size="14" fill="#111111">r</text>
    <text x="486" y="66" font-size="17" font-weight="700" fill="#111111">B</text>
  `, "Movable arm PQ of resistance r sliding with velocity v on rails PSRQ"),

  "c12-phy-ch06-q48-tri-loop-wire": bwWrap(540, 300, `
    <line x1="130" y1="36" x2="130" y2="250" stroke="#111111" stroke-width="3.2" marker-end="url(#arr)"/>
    <text x="114" y="68" font-size="17" font-style="italic" font-weight="700" text-anchor="end" fill="#111111">I</text>
    <text x="114" y="90" font-size="13" text-anchor="end" fill="#111111">(increasing)</text>
    <polygon points="260,150 400,72 400,228" fill="#ffffff" stroke="#111111" stroke-width="2.6"/>
    <text x="242" y="156" font-size="16" font-weight="700" fill="#111111">a</text>
    <text x="412" y="76" font-size="16" font-weight="700" fill="#111111">b</text>
    <text x="412" y="232" font-size="16" font-weight="700" fill="#111111">c</text>
  `, "Triangular conducting loop abc near a long straight wire carrying increasing current I"),

  "c12-phy-ch06-q54-rotating-rod-mid": bwWrap(520, 300, `
    ${crosses(74, 52, 7, 4, 62, 54, 6, "#555555")}
    <circle cx="260" cy="148" r="98" fill="none" stroke="#555555" stroke-width="1.3" stroke-dasharray="5,5"/>
    <line x1="168" y1="184" x2="352" y2="112" stroke="#111111" stroke-width="4.5"/>
    <circle cx="260" cy="148" r="5" fill="#111111"/>
    <text x="260" y="172" font-size="15" font-weight="700" text-anchor="middle" fill="#111111">O</text>
    <text x="150" y="194" font-size="16" font-weight="700" fill="#111111">P</text>
    <text x="364" y="114" font-size="16" font-weight="700" fill="#111111">Q</text>
    <path d="M 332 82 A 102 102 0 0 1 358 134" fill="none" stroke="#111111" stroke-width="1.8" marker-end="url(#arr-sm)"/>
    <text x="362" y="88" font-size="16" font-style="italic" fill="#111111">ω</text>
    <text x="456" y="64" font-size="17" font-weight="700" fill="#111111">B</text>
  `, "Metallic rod PQ rotating about its midpoint O in uniform inward magnetic field B"),

  "c12-phy-ch06-q60-cap-two-magnets": bwWrap(580, 290, `
    ${barMagnetH(38, 118, 108, 42, "S", "N")}
    <line x1="154" y1="139" x2="196" y2="139" stroke="#111111" stroke-width="2.2" marker-end="url(#arr)"/>
    ${barMagnetH(434, 118, 108, 42, "S", "N")}
    <line x1="426" y1="139" x2="384" y2="139" stroke="#111111" stroke-width="2.2" marker-end="url(#arr)"/>
    <ellipse cx="290" cy="144" rx="54" ry="82" fill="none" stroke="#111111" stroke-width="3"/>
    <rect x="274" y="128" width="32" height="32" fill="#ffffff" stroke="none"/>
    <line x1="274" y1="134" x2="306" y2="134" stroke="#111111" stroke-width="3"/>
    <line x1="274" y1="154" x2="306" y2="154" stroke="#111111" stroke-width="3"/>
    <line x1="290" y1="100" x2="290" y2="134" stroke="#111111" stroke-width="2"/>
    <line x1="290" y1="154" x2="290" y2="188" stroke="#111111" stroke-width="2"/>
    <text x="315" y="138" font-size="14" font-weight="700" fill="#111111">A</text>
    <text x="315" y="160" font-size="14" font-weight="700" fill="#111111">B</text>
    <text x="290" y="54" font-size="13" text-anchor="middle" fill="#111111">capacitor C</text>
  `, "Two bar magnets approaching a circular metallic loop connected to capacitor plates A and B"),

  "c12-phy-ch06-q61-wire-two-rings": bwWrap(540, 300, `
    <line x1="70" y1="145" x2="470" y2="145" stroke="#111111" stroke-width="3.2" marker-end="url(#arr)"/>
    <text x="270" y="134" font-size="16" font-style="italic" font-weight="700" text-anchor="middle" fill="#111111">I (increasing)</text>
    <circle cx="270" cy="76" r="34" fill="none" stroke="#111111" stroke-width="2.6"/>
    <text x="270" y="82" font-size="16" font-weight="700" text-anchor="middle" fill="#111111">1</text>
    <circle cx="270" cy="214" r="34" fill="none" stroke="#111111" stroke-width="2.6"/>
    <text x="270" y="220" font-size="16" font-weight="700" text-anchor="middle" fill="#111111">2</text>
  `, "Metal rings 1 (above) and 2 (below) near a straight wire carrying increasing current I"),

  "c12-phy-ch06-q63-loop-below-wire": bwWrap(540, 290, `
    <line x1="70" y1="90" x2="470" y2="90" stroke="#111111" stroke-width="3.2" marker-end="url(#arr)"/>
    <text x="64" y="80" font-size="15" font-weight="700" fill="#111111">P</text>
    <text x="476" y="80" font-size="15" font-weight="700" fill="#111111">Q</text>
    <text x="270" y="74" font-size="16" font-style="italic" font-weight="700" text-anchor="middle" fill="#111111">I (increasing)</text>
    <rect x="195" y="132" width="150" height="92" fill="none" stroke="#111111" stroke-width="2.6"/>
    <text x="270" y="182" font-size="14" text-anchor="middle" fill="#333333">conducting loop</text>
  `, "Conducting rectangular loop held below a straight wire PQ carrying increasing current I"),

  "c12-phy-ch06-q66-magnet-two-coils": bwWrap(600, 280, `
    ${barMagnetH(248, 114, 104, 40, "S", "N")}
    <line x1="270" y1="98" x2="338" y2="98" stroke="#111111" stroke-width="2.2" marker-end="url(#arr)"/>
    <text x="304" y="88" font-size="14" font-style="italic" text-anchor="middle" fill="#111111">v</text>
    <rect x="86" y="102" width="112" height="64" fill="#f5f5f5" stroke="#111111" stroke-width="2"/>
    ${[100, 120, 140, 160, 180].map(x => `<line x1="${x}" y1="102" x2="${x + 10}" y2="166" stroke="#111111" stroke-width="2"/>`).join("")}
    <text x="86" y="92" font-size="14" font-weight="700" fill="#111111">P</text>
    <text x="196" y="92" font-size="14" font-weight="700" text-anchor="end" fill="#111111">Q</text>
    <path d="M 86 166 L 86 206 L 122 206 L 128 196 L 136 216 L 144 196 L 152 216 L 160 196 L 166 206 L 198 206 L 198 166" fill="none" stroke="#111111" stroke-width="1.9"/>
    <rect x="402" y="102" width="112" height="64" fill="#f5f5f5" stroke="#111111" stroke-width="2"/>
    ${[416, 436, 456, 476, 496].map(x => `<line x1="${x}" y1="102" x2="${x + 10}" y2="166" stroke="#111111" stroke-width="2"/>`).join("")}
    <text x="402" y="92" font-size="14" font-weight="700" fill="#111111">C</text>
    <text x="514" y="92" font-size="14" font-weight="700" text-anchor="end" fill="#111111">D</text>
    <path d="M 402 166 L 402 206 L 438 206 L 444 196 L 452 216 L 460 196 L 468 216 L 476 196 L 482 206 L 514 206 L 514 166" fill="none" stroke="#111111" stroke-width="1.9"/>
  `, "Bar magnet moving from coil PQ toward coil CD"),

  "c12-phy-ch06-q68-loop-entering-b": bwWrap(560, 290, `
    ${crosses(270, 56, 5, 4, 52, 50, 6, "#555555")}
    <rect x="244" y="34" width="268" height="202" fill="none" stroke="#777777" stroke-width="1.4" stroke-dasharray="5,5"/>
    <text x="488" y="54" font-size="17" font-weight="700" fill="#111111">B</text>
    <rect x="116" y="88" width="128" height="94" fill="none" stroke="#111111" stroke-width="2.8"/>
    <text x="104" y="84" font-size="15" font-weight="700" fill="#111111">P</text>
    <text x="234" y="84" font-size="15" font-weight="700" fill="#111111">Q</text>
    <text x="234" y="200" font-size="15" font-weight="700" fill="#111111">R</text>
    <text x="104" y="200" font-size="15" font-weight="700" fill="#111111">S</text>
    <line x1="150" y1="135" x2="210" y2="135" stroke="#111111" stroke-width="2.2" marker-end="url(#arr)"/>
    <text x="180" y="124" font-size="15" font-style="italic" text-anchor="middle" fill="#111111">v</text>
  `, "Closed rectangular loop PQRS entering a uniform inward magnetic field B"),

  "c12-phy-ch06-q69-ring-toward-wire": bwWrap(540, 290, `
    <line x1="70" y1="204" x2="470" y2="204" stroke="#111111" stroke-width="3.2" marker-end="url(#arr)"/>
    <text x="458" y="226" font-size="16" font-style="italic" font-weight="700" fill="#111111">I</text>
    <circle cx="270" cy="96" r="36" fill="none" stroke="#111111" stroke-width="2.8"/>
    <line x1="270" y1="136" x2="270" y2="180" stroke="#111111" stroke-width="2.2" marker-end="url(#arr)"/>
    <text x="284" y="164" font-size="15" font-style="italic" fill="#111111">v</text>
  `, "Metal ring moving downward toward a straight wire carrying rightward current I"),

  "c12-phy-ch06-q71-phi-vs-i": bwWrap(520, 290, `
    <line x1="88" y1="232" x2="452" y2="232" stroke="#111111" stroke-width="2" marker-end="url(#arr)"/>
    <line x1="88" y1="232" x2="88" y2="44" stroke="#111111" stroke-width="2" marker-end="url(#arr)"/>
    <text x="466" y="237" font-size="16" font-style="italic" fill="#111111">I</text>
    <text x="74" y="42" font-size="16" font-style="italic" text-anchor="end" fill="#111111">φ</text>
    <text x="78" y="246" font-size="14" text-anchor="end" fill="#111111">0</text>
    <line x1="88" y1="232" x2="290" y2="62" stroke="#111111" stroke-width="2.8"/>
    <text x="298" y="64" font-size="16" font-weight="700" fill="#111111">A</text>
    <line x1="88" y1="232" x2="395" y2="148" stroke="#111111" stroke-width="2.8"/>
    <text x="404" y="150" font-size="16" font-weight="700" fill="#111111">B</text>
  `, "Magnetic flux φ versus current I for two inductors A and B"),

  "c12-phy-ch06-q77-phi2-vs-i1": bwWrap(520, 300, `
    <line x1="92" y1="232" x2="456" y2="232" stroke="#111111" stroke-width="2" marker-end="url(#arr)"/>
    <line x1="92" y1="232" x2="92" y2="40" stroke="#111111" stroke-width="2" marker-end="url(#arr)"/>
    <text x="466" y="236" font-size="15" font-style="italic" fill="#111111">I₁ (A)</text>
    <text x="80" y="34" font-size="15" font-style="italic" text-anchor="end" fill="#111111">φ₂ (Wb)</text>
    <line x1="92" y1="232" x2="392" y2="68" stroke="#111111" stroke-width="2.8"/>
    <line x1="392" y1="68" x2="392" y2="232" stroke="#555555" stroke-width="1.3" stroke-dasharray="5,5"/>
    <line x1="92" y1="68" x2="392" y2="68" stroke="#555555" stroke-width="1.3" stroke-dasharray="5,5"/>
    <circle cx="392" cy="68" r="4.5" fill="#111111"/>
    <text x="80" y="74" font-size="14" text-anchor="end" fill="#111111">15</text>
    <text x="80" y="242" font-size="14" text-anchor="end" fill="#111111">0</text>
    <text x="392" y="252" font-size="14" text-anchor="middle" fill="#111111">6</text>
  `, "Variation of magnetic flux φ₂ linked with coil C₂ against current I₁ in coil C₁"),

  "c12-phy-ch06-q84-falling-magnet": bwWrap(500, 310, `
    ${barMagnetV(225, 34, 50, 96, "N", "S")}
    <line x1="250" y1="138" x2="250" y2="178" stroke="#111111" stroke-width="2.2" marker-end="url(#arr)"/>
    <text x="268" y="164" font-size="15" font-style="italic" fill="#111111">g (falling)</text>
    <ellipse cx="250" cy="212" rx="76" ry="20" fill="none" stroke="#111111" stroke-width="2.6"/>
    <ellipse cx="250" cy="222" rx="76" ry="20" fill="none" stroke="#111111" stroke-width="2.6"/>
    <ellipse cx="250" cy="232" rx="76" ry="20" fill="none" stroke="#111111" stroke-width="2.6"/>
    <text x="342" y="228" font-size="15" font-weight="700" fill="#111111">coil C</text>
    <text x="208" y="88" font-size="15" font-weight="700" text-anchor="end" fill="#111111">M</text>
  `, "Bar magnet M falling vertically through an air-cored coil C"),

  "c12-phy-ch06-q97-mnop-exit": bwWrap(580, 290, `
    ${crosses(78, 52, 6, 4, 52, 52, 6, "#555555")}
    <rect x="52" y="34" width="312" height="202" fill="none" stroke="#777777" stroke-width="1.4" stroke-dasharray="5,5"/>
    <text x="208" y="24" font-size="13" text-anchor="middle" fill="#111111">width = 1.0 m</text>
    <rect x="294" y="88" width="94" height="94" fill="none" stroke="#111111" stroke-width="2.8"/>
    <text x="282" y="84" font-size="15" font-weight="700" fill="#111111">M</text>
    <text x="394" y="84" font-size="15" font-weight="700" fill="#111111">N</text>
    <text x="394" y="198" font-size="15" font-weight="700" fill="#111111">O</text>
    <text x="282" y="198" font-size="15" font-weight="700" fill="#111111">P</text>
    <text x="341" y="202" font-size="13" text-anchor="middle" fill="#111111">25 cm</text>
    <line x1="396" y1="135" x2="462" y2="135" stroke="#111111" stroke-width="2.4" marker-end="url(#arr)"/>
    <text x="430" y="122" font-size="14" font-style="italic" text-anchor="middle" fill="#111111">v</text>
    <text x="72" y="54" font-size="16" font-weight="700" fill="#111111">B</text>
  `, "Square loop MNOP of side 25 cm exiting a 1 m wide uniform magnetic field"),

  "c12-phy-ch06-q98-i-vs-t-03": bwWrap(520, 290, `
    <line x1="92" y1="230" x2="452" y2="230" stroke="#111111" stroke-width="2" marker-end="url(#arr)"/>
    <line x1="92" y1="230" x2="92" y2="42" stroke="#111111" stroke-width="2" marker-end="url(#arr)"/>
    <text x="462" y="234" font-size="15" font-style="italic" fill="#111111">t (s)</text>
    <text x="80" y="38" font-size="15" font-style="italic" text-anchor="end" fill="#111111">I (A)</text>
    <polygon points="92,80 392,230 92,230" fill="#e5e5e5" opacity="0.55"/>
    <line x1="92" y1="80" x2="392" y2="230" stroke="#111111" stroke-width="3"/>
    <text x="80" y="86" font-size="14" font-weight="700" text-anchor="end" fill="#111111">0.3</text>
    <text x="80" y="242" font-size="14" text-anchor="end" fill="#111111">0</text>
    <text x="392" y="252" font-size="14" font-weight="700" text-anchor="middle" fill="#111111">0.6</text>
  `, "Induced current I (A) versus time t (s)"),

  "c12-phy-ch06-q103-ac-gen-parts": bwWrap(560, 310, `
    <path d="M 60 80 L 146 80 L 146 184 L 60 184 Z" fill="#e5e5e5" stroke="#111111" stroke-width="2"/>
    <path d="M 414 80 L 500 80 L 500 184 L 414 184 Z" fill="#e5e5e5" stroke="#111111" stroke-width="2"/>
    <polygon points="196,94 364,94 344,172 216,172" fill="none" stroke="#111111" stroke-width="3"/>
    <line x1="216" y1="172" x2="216" y2="214" stroke="#111111" stroke-width="2.5"/>
    <line x1="344" y1="172" x2="344" y2="244" stroke="#111111" stroke-width="2.5"/>
    <ellipse cx="216" cy="214" rx="22" ry="8" fill="none" stroke="#111111" stroke-width="2.5"/>
    <ellipse cx="344" cy="244" rx="22" ry="8" fill="none" stroke="#111111" stroke-width="2.5"/>
    <rect x="178" y="206" width="16" height="16" fill="#222222"/>
    <rect x="366" y="236" width="16" height="16" fill="#222222"/>
    <path d="M 178 214 L 128 214 L 128 262 L 432 262 L 432 244 L 382 244" fill="none" stroke="#111111" stroke-width="1.8"/>
    <line x1="340" y1="112" x2="380" y2="62" stroke="#111111" stroke-width="1.4" marker-end="url(#arr-sm)"/>
    <text x="386" y="62" font-size="16" font-weight="700" fill="#111111">R</text>
    <line x1="238" y1="214" x2="278" y2="224" stroke="#111111" stroke-width="1.4" marker-end="url(#arr-sm)"/>
    <text x="284" y="230" font-size="16" font-weight="700" fill="#111111">Q</text>
    <line x1="178" y1="206" x2="152" y2="196" stroke="#111111" stroke-width="1.4" marker-end="url(#arr-sm)"/>
    <text x="136" y="200" font-size="16" font-weight="700" fill="#111111">P</text>
  `, "Unlabelled machine schematic with parts P, Q and R"),

  "c12-phy-ch06-q104-two-coils": bwWrap(560, 280, `
    <ellipse cx="180" cy="140" rx="28" ry="74" fill="none" stroke="#111111" stroke-width="3"/>
    <text x="180" y="54" font-size="15" font-weight="700" text-anchor="middle" fill="#111111">Coil 1</text>
    <path d="M 208 140 L 208 140" stroke="#111111"/>
    <ellipse cx="360" cy="140" rx="28" ry="74" fill="none" stroke="#111111" stroke-width="3"/>
    <text x="360" y="54" font-size="15" font-weight="700" text-anchor="middle" fill="#111111">Coil 2</text>
    <line x1="360" y1="214" x2="360" y2="238" stroke="#111111" stroke-width="1.8"/>
    <path d="M 388 122 L 388 146" fill="none" stroke="#111111" stroke-width="2.2" marker-end="url(#arr-sm)"/>
    <text x="404" y="142" font-size="15" font-style="italic" font-weight="700" fill="#111111">I₂</text>
    <line x1="220" y1="140" x2="320" y2="140" stroke="#555555" stroke-width="1.4" stroke-dasharray="5,5"/>
  `, "Two coaxial coils 1 and 2 placed close together"),

  "c12-phy-ch06-q106-e-vs-didt": bwWrap(520, 290, `
    <line x1="92" y1="232" x2="452" y2="232" stroke="#111111" stroke-width="2" marker-end="url(#arr)"/>
    <line x1="92" y1="232" x2="92" y2="44" stroke="#111111" stroke-width="2" marker-end="url(#arr)"/>
    <text x="462" y="236" font-size="14" font-style="italic" fill="#111111">dI/dt</text>
    <text x="80" y="42" font-size="16" font-style="italic" text-anchor="end" fill="#111111">|ε|</text>
    <line x1="92" y1="232" x2="292" y2="62" stroke="#111111" stroke-width="2.8"/>
    <text x="302" y="64" font-size="15" font-weight="700" fill="#111111">Coil 1</text>
    <line x1="92" y1="232" x2="404" y2="148" stroke="#111111" stroke-width="2.8"/>
    <text x="412" y="150" font-size="15" font-weight="700" fill="#111111">Coil 2</text>
  `, "Variation of induced emf |ε| with rate of change of current dI/dt"),

  "c12-phy-ch06-q110-mutual-coils": bwWrap(580, 290, `
    <rect x="110" y="72" width="110" height="58" fill="#f5f5f5" stroke="#111111" stroke-width="2"/>
    ${[124, 144, 164, 184, 204].map(x => `<line x1="${x}" y1="72" x2="${x + 10}" y2="130" stroke="#111111" stroke-width="2"/>`).join("")}
    <text x="165" y="60" font-size="15" font-weight="700" text-anchor="middle" fill="#111111">Coil P</text>
    <path d="M 110 130 L 110 218 L 146 218 M 162 218 L 220 218 L 220 130" fill="none" stroke="#111111" stroke-width="2"/>
    <line x1="146" y1="204" x2="146" y2="232" stroke="#111111" stroke-width="2.5"/>
    <line x1="162" y1="210" x2="162" y2="226" stroke="#111111" stroke-width="2.5"/>
    <text x="154" y="248" font-size="12" text-anchor="middle" fill="#111111">B, K, R</text>
    <rect x="360" y="72" width="110" height="58" fill="#f5f5f5" stroke="#111111" stroke-width="2"/>
    ${[374, 394, 414, 434, 454].map(x => `<line x1="${x}" y1="72" x2="${x + 10}" y2="130" stroke="#111111" stroke-width="2"/>`).join("")}
    <text x="415" y="60" font-size="15" font-weight="700" text-anchor="middle" fill="#111111">Coil Q</text>
    <path d="M 360 130 L 360 218 L 395 218 M 435 218 L 470 218 L 470 130" fill="none" stroke="#111111" stroke-width="2"/>
    <circle cx="415" cy="218" r="20" fill="#ffffff" stroke="#111111" stroke-width="2"/>
    <text x="415" y="224" font-size="16" font-weight="700" text-anchor="middle" fill="#111111">G</text>
  `, "Two coaxial coils P (primary) and Q (secondary) with galvanometer G"),

  "c12-phy-ch06-q112-loop-rect-b": bwWrap(580, 290, `
    ${crosses(270, 56, 5, 4, 52, 50, 6, "#555555")}
    <rect x="244" y="34" width="268" height="202" fill="none" stroke="#777777" stroke-width="1.4" stroke-dasharray="5,5"/>
    <text x="488" y="54" font-size="17" font-weight="700" fill="#111111">B = 5 mT</text>
    <rect x="106" y="96" width="110" height="72" fill="none" stroke="#111111" stroke-width="2.8"/>
    <text x="161" y="137" font-size="13" font-weight="700" text-anchor="middle" fill="#111111">10×20 cm</text>
    <line x1="162" y1="82" x2="232" y2="82" stroke="#111111" stroke-width="2.2" marker-end="url(#arr)"/>
    <text x="196" y="72" font-size="14" font-style="italic" text-anchor="middle" fill="#111111">v = 5 cm/s</text>
  `, "Rectangular loop (10 cm × 20 cm) moving right into uniform inward magnetic field B"),

  "c12-phy-ch06-q119-pqrs-rail": bwWrap(560, 290, `
    ${crosses(78, 54, 8, 4, 56, 50, 6, "#555555")}
    <rect x="88" y="82" width="384" height="128" fill="none" stroke="#111111" stroke-width="2.4"/>
    <line x1="312" y1="68" x2="312" y2="224" stroke="#111111" stroke-width="5"/>
    <line x1="312" y1="146" x2="378" y2="146" stroke="#111111" stroke-width="2.3" marker-end="url(#arr)"/>
    <text x="348" y="134" font-size="15" font-style="italic" fill="#111111">v</text>
    <text x="76" y="74" font-size="16" font-weight="700" fill="#111111">S</text>
    <text x="76" y="226" font-size="16" font-weight="700" fill="#111111">R</text>
    <text x="312" y="60" font-size="16" font-weight="700" text-anchor="middle" fill="#111111">P</text>
    <text x="312" y="242" font-size="16" font-weight="700" text-anchor="middle" fill="#111111">Q</text>
    <text x="488" y="62" font-size="17" font-weight="700" fill="#111111">B</text>
  `, "Rectangular conductor PQRS with movable arm PQ sliding right in uniform inward field B"),

  "c12-phy-ch06-q121-sq-loop-enter": bwWrap(580, 290, `
    ${crosses(270, 56, 4, 4, 52, 50, 6, "#555555")}
    <rect x="242" y="34" width="214" height="202" fill="none" stroke="#777777" stroke-width="1.4" stroke-dasharray="5,5"/>
    <text x="349" y="26" font-size="13" text-anchor="middle" fill="#111111">width = 40 cm</text>
    <rect x="88" y="90" width="96" height="96" fill="none" stroke="#111111" stroke-width="2.8"/>
    <text x="136" y="142" font-size="13" font-weight="700" text-anchor="middle" fill="#111111">20 cm</text>
    <line x1="184" y1="204" x2="242" y2="204" stroke="#111111" stroke-width="1.5" marker-start="url(#arr-sm)" marker-end="url(#arr-sm)"/>
    <text x="213" y="220" font-size="12" text-anchor="middle" fill="#111111">10 cm</text>
    <line x1="136" y1="74" x2="208" y2="74" stroke="#111111" stroke-width="2.2" marker-end="url(#arr)"/>
    <text x="172" y="64" font-size="13" font-style="italic" text-anchor="middle" fill="#111111">5 cm/s</text>
  `, "Square loop (side 20 cm) starting 10 cm from a 40 cm wide magnetic field region"),

  "c12-phy-ch06-q128-i-vs-t-04": bwWrap(520, 290, `
    <line x1="92" y1="230" x2="452" y2="230" stroke="#111111" stroke-width="2" marker-end="url(#arr)"/>
    <line x1="92" y1="230" x2="92" y2="42" stroke="#111111" stroke-width="2" marker-end="url(#arr)"/>
    <text x="462" y="234" font-size="15" font-style="italic" fill="#111111">t (s)</text>
    <text x="80" y="38" font-size="15" font-style="italic" text-anchor="end" fill="#111111">I (A)</text>
    <polygon points="92,76 392,230 92,230" fill="#e5e5e5" opacity="0.55"/>
    <line x1="92" y1="76" x2="392" y2="230" stroke="#111111" stroke-width="3"/>
    <text x="80" y="82" font-size="14" font-weight="700" text-anchor="end" fill="#111111">0.4</text>
    <text x="80" y="242" font-size="14" text-anchor="end" fill="#111111">0</text>
    <text x="392" y="252" font-size="14" font-weight="700" text-anchor="middle" fill="#111111">1.0</text>
  `, "Induced current I (A) versus time t (s)"),

  "c12-phy-ch06-q146-jumping-ring": bwWrap(500, 320, `
    <rect x="228" y="64" width="44" height="176" fill="#e5e5e5" stroke="#111111" stroke-width="2"/>
    <text x="250" y="156" font-size="12" text-anchor="middle" fill="#111111" transform="rotate(-90 250 156)">iron core</text>
    <rect x="206" y="138" width="88" height="92" fill="none" stroke="#111111" stroke-width="2.4"/>
    ${[150, 166, 182, 198, 214].map(y => `<line x1="206" y1="${y}" x2="294" y2="${y + 8}" stroke="#111111" stroke-width="2.2"/>`).join("")}
    <ellipse cx="250" cy="108" rx="48" ry="12" fill="none" stroke="#111111" stroke-width="5"/>
    <text x="316" y="112" font-size="14" font-weight="700" fill="#111111">copper ring</text>
    <path d="M 206 230 L 146 230 L 146 266 L 354 266 L 354 230 L 294 230" fill="none" stroke="#111111" stroke-width="2"/>
    <rect x="220" y="254" width="60" height="24" fill="#ffffff" stroke="none"/>
    <text x="250" y="271" font-size="13" font-weight="700" text-anchor="middle" fill="#111111">Battery / K</text>
  `, "Jumping copper ring placed on the iron core of a solenoid"),

  "c12-phy-ch06-q154-half-loop-b": bwWrap(580, 290, `
    ${crosses(270, 56, 4, 4, 52, 50, 6, "#555555")}
    <rect x="242" y="34" width="214" height="202" fill="none" stroke="#777777" stroke-width="1.4" stroke-dasharray="5,5"/>
    <text x="349" y="26" font-size="14" font-weight="700" text-anchor="middle" fill="#111111">width = l</text>
    <rect x="116" y="96" width="84" height="84" fill="none" stroke="#111111" stroke-width="2.8"/>
    <text x="158" y="142" font-size="14" font-weight="700" text-anchor="middle" fill="#111111">l / 2</text>
    <line x1="158" y1="80" x2="226" y2="80" stroke="#111111" stroke-width="2.2" marker-end="url(#arr)"/>
    <text x="192" y="70" font-size="14" font-style="italic" text-anchor="middle" fill="#111111">v</text>
  `, "Square loop of side l/2 moving right through a uniform magnetic field of width l"),

  "c12-phy-ch06-q161-wire-sq-loop": bwWrap(540, 300, `
    <line x1="126" y1="38" x2="126" y2="250" stroke="#111111" stroke-width="3.2" marker-end="url(#arr)"/>
    <text x="108" y="76" font-size="15" font-weight="700" text-anchor="end" fill="#111111">1 A</text>
    <rect x="256" y="88" width="128" height="128" fill="none" stroke="#111111" stroke-width="2.8"/>
    <text x="320" y="158" font-size="14" text-anchor="middle" fill="#111111">5 cm × 5 cm</text>
    <text x="320" y="78" font-size="14" font-weight="700" text-anchor="middle" fill="#111111">I = 0.2 A</text>
    <line x1="256" y1="152" x2="256" y2="120" stroke="#111111" stroke-width="2.2" marker-end="url(#arr-sm)"/>
    <line x1="126" y1="234" x2="256" y2="234" stroke="#111111" stroke-width="1.5" marker-start="url(#arr-sm)" marker-end="url(#arr-sm)"/>
    <text x="191" y="252" font-size="13" text-anchor="middle" fill="#111111">5 cm</text>
  `, "Long straight wire carrying 1 A beside a 5 cm square loop carrying 0.2 A"),

  "c12-phy-ch06-q165-b-vs-t-trapezoid": bwWrap(540, 300, `
    <line x1="88" y1="232" x2="472" y2="232" stroke="#111111" stroke-width="2" marker-end="url(#arr)"/>
    <line x1="88" y1="232" x2="88" y2="42" stroke="#111111" stroke-width="2" marker-end="url(#arr)"/>
    <text x="482" y="236" font-size="15" font-style="italic" fill="#111111">t (s)</text>
    <text x="76" y="38" font-size="15" font-style="italic" text-anchor="end" fill="#111111">B (T)</text>
    <polyline points="88,232 200,92 312,92 424,232" fill="none" stroke="#111111" stroke-width="3"/>
    <line x1="200" y1="92" x2="200" y2="232" stroke="#555555" stroke-width="1.3" stroke-dasharray="5,5"/>
    <line x1="312" y1="92" x2="312" y2="232" stroke="#555555" stroke-width="1.3" stroke-dasharray="5,5"/>
    <line x1="88" y1="92" x2="200" y2="92" stroke="#555555" stroke-width="1.3" stroke-dasharray="5,5"/>
    <text x="76" y="98" font-size="14" font-weight="700" text-anchor="end" fill="#111111">1</text>
    <text x="76" y="242" font-size="14" text-anchor="end" fill="#111111">0</text>
    <text x="200" y="254" font-size="14" font-weight="700" text-anchor="middle" fill="#111111">2</text>
    <text x="312" y="254" font-size="14" font-weight="700" text-anchor="middle" fill="#111111">4</text>
    <text x="424" y="254" font-size="14" font-weight="700" text-anchor="middle" fill="#111111">6</text>
  `, "Variation of magnetic field B (T) with time t (s)"),

  "c12-phy-ch06-q167-rod-osc-b": bwWrap(580, 290, `
    ${crosses(98, 56, 4, 4, 52, 50, 6, "#555555")}
    <rect x="74" y="84" width="420" height="124" fill="none" stroke="#111111" stroke-width="2.4"/>
    <line x1="284" y1="38" x2="284" y2="240" stroke="#777777" stroke-width="1.4" stroke-dasharray="5,5"/>
    <line x1="418" y1="70" x2="418" y2="222" stroke="#111111" stroke-width="5"/>
    <text x="418" y="60" font-size="15" font-weight="700" text-anchor="middle" fill="#111111">P</text>
    <text x="418" y="238" font-size="15" font-weight="700" text-anchor="middle" fill="#111111">Q</text>
    <text x="74" y="242" font-size="13" text-anchor="middle" fill="#111111">x = 0 (A)</text>
    <text x="284" y="256" font-size="13" text-anchor="middle" fill="#111111">x = b (B)</text>
    <text x="494" y="242" font-size="13" text-anchor="middle" fill="#111111">x = 2b (C)</text>
    <line x1="418" y1="146" x2="366" y2="146" stroke="#111111" stroke-width="2.2" marker-end="url(#arr)"/>
    <text x="392" y="135" font-size="14" font-style="italic" text-anchor="middle" fill="#111111">v</text>
  `, "Conducting rod PQ oscillating between x = 0 and x = 2b with magnetic field in 0 ≤ x ≤ b"),
};

// Colored solution-only diagrams (answerOnlyDiagram: true -> uploaded to phy_ch06_diagram_urls.json)
const solDiagrams = {
  "c12-phy-ch06-ac-generator-sol": solWrap(640, 360, "AC Generator — Labelled Schematic", `
    <rect x="44" y="96" width="96" height="128" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="2.5"/>
    <text x="92" y="168" font-size="30" font-weight="800" text-anchor="middle" fill="#b91c1c">N</text>
    <rect x="500" y="96" width="96" height="128" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>
    <text x="548" y="168" font-size="30" font-weight="800" text-anchor="middle" fill="#1d4ed8">S</text>
    <line x1="150" y1="126" x2="490" y2="126" stroke="#059669" stroke-width="1.6" stroke-dasharray="5,5" marker-end="url(#sarr-g)"/>
    <line x1="150" y1="160" x2="490" y2="160" stroke="#059669" stroke-width="1.6" stroke-dasharray="5,5" marker-end="url(#sarr-g)"/>
    <line x1="150" y1="194" x2="490" y2="194" stroke="#059669" stroke-width="1.6" stroke-dasharray="5,5" marker-end="url(#sarr-g)"/>
    <text x="315" y="88" font-size="14" font-weight="700" text-anchor="middle" fill="#047857">Uniform Magnetic Field B</text>
    <line x1="391" y1="73" x2="404" y2="73" stroke="#047857" stroke-width="1.8" marker-end="url(#sarr-g)"/>
    <polygon points="210,112 430,112 406,204 234,204" fill="#fef3c7" fill-opacity="0.7" stroke="#d97706" stroke-width="3.5"/>
    <text x="320" y="164" font-size="15" font-weight="700" text-anchor="middle" fill="#92400e">Armature Coil (ABCD)</text>
    <line x1="234" y1="204" x2="234" y2="250" stroke="#d97706" stroke-width="3"/>
    <line x1="406" y1="204" x2="406" y2="278" stroke="#d97706" stroke-width="3"/>
    <ellipse cx="234" cy="250" rx="28" ry="10" fill="none" stroke="#1e293b" stroke-width="3"/>
    <ellipse cx="406" cy="278" rx="28" ry="10" fill="none" stroke="#1e293b" stroke-width="3"/>
    <text x="272" y="254" font-size="12.5" font-weight="700" fill="#1e293b">Slip Ring R₁</text>
    <text x="444" y="264" font-size="12.5" font-weight="700" fill="#1e293b">Slip Ring R₂</text>
    <rect x="190" y="242" width="16" height="16" rx="2" fill="#334155"/>
    <rect x="362" y="270" width="16" height="16" rx="2" fill="#334155"/>
    <text x="180" y="236" font-size="12" font-weight="700" text-anchor="end" fill="#334155">Brush B₁</text>
    <text x="354" y="278" font-size="12" font-weight="700" text-anchor="end" fill="#334155">Brush B₂</text>
    <path d="M 190 250 L 146 250 L 146 312 L 494 312 L 494 278 L 434 278" fill="none" stroke="#2563eb" stroke-width="2.5"/>
    <rect x="280" y="299" width="80" height="26" rx="4" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
    <text x="320" y="317" font-size="13" font-weight="700" text-anchor="middle" fill="#1d4ed8">Load R</text>
  `, "Induced emf: ε = NBAω sin(ωt)   |   ε₀ = NBAω"),

  "c12-phy-ch06-transformer-sol": solWrap(640, 350, "Step-Up Transformer — Laminated Core", `
    <rect x="180" y="88" width="280" height="186" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="3"/>
    <rect x="234" y="128" width="172" height="106" rx="4" fill="#f8fafc" stroke="#334155" stroke-width="2.2"/>
    ${[186, 192, 198].map(x => `<line x1="${x}" y1="90" x2="${x}" y2="272" stroke="#94a3b8" stroke-width="0.9"/>`).join("")}
    <text x="320" y="114" font-size="13" font-weight="700" text-anchor="middle" fill="#1e293b">Laminated Soft Iron Core</text>
    ${[128, 152, 176, 200, 224].map(y => `<path d="M 164 ${y} Q 205 ${y - 10} 246 ${y}" fill="none" stroke="#2563eb" stroke-width="3.5"/>`).join("")}
    <path d="M 164 128 L 106 128 L 106 232 L 164 232" fill="none" stroke="#2563eb" stroke-width="2.5"/>
    <circle cx="106" cy="180" r="24" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5"/>
    <text x="106" y="185" font-size="14" font-weight="700" text-anchor="middle" fill="#1d4ed8">AC</text>
    <text x="106" y="256" font-size="13" font-weight="700" text-anchor="middle" fill="#1d4ed8">Primary (Nₚ)</text>
    <text x="106" y="274" font-size="12" text-anchor="middle" fill="#1d4ed8">Input Vₚ, Iₚ</text>
    ${[116, 132, 148, 164, 180, 196, 212, 228, 244].map(y => `<path d="M 394 ${y} Q 435 ${y - 8} 476 ${y}" fill="none" stroke="#dc2626" stroke-width="3"/>`).join("")}
    <path d="M 476 116 L 534 116 L 534 244 L 476 244" fill="none" stroke="#dc2626" stroke-width="2.5"/>
    <rect x="520" y="158" width="28" height="44" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
    <text x="534" y="185" font-size="12" font-weight="700" text-anchor="middle" fill="#b91c1c">Rₗ</text>
    <text x="534" y="268" font-size="13" font-weight="700" text-anchor="middle" fill="#b91c1c">Secondary (Nₛ)</text>
    <text x="534" y="286" font-size="12" text-anchor="middle" fill="#b91c1c">Output Vₛ, Iₛ</text>
  `, "Ideal Transformer: Vₛ / Vₚ = Nₛ / Nₚ = Iₚ / Iₛ   (Step-up: Nₛ > Nₚ)"),

  "c12-phy-ch06-inductor-graphs-sol": solWrap(640, 290, "Inductor Characteristic Graphs", `
    <!-- Panel 1: |e| vs dI/dt -->
    <g transform="translate(26,74)">
      <line x1="28" y1="150" x2="176" y2="150" stroke="#1e293b" stroke-width="2" marker-end="url(#sarr-k)"/>
      <line x1="28" y1="150" x2="28" y2="16" stroke="#1e293b" stroke-width="2" marker-end="url(#sarr-k)"/>
      <line x1="28" y1="150" x2="158" y2="32" stroke="#2563eb" stroke-width="3"/>
      <text x="102" y="176" font-size="12.5" font-weight="700" text-anchor="middle" fill="#334155">dI/dt</text>
      <text x="14" y="24" font-size="12.5" font-weight="700" text-anchor="end" fill="#1e293b">|ε|</text>
      <text x="44" y="54" font-size="11.5" font-weight="700" fill="#1d4ed8">slope = L</text>
    </g>
    <!-- Panel 2: Phi vs I -->
    <g transform="translate(228,74)">
      <line x1="28" y1="150" x2="176" y2="150" stroke="#1e293b" stroke-width="2" marker-end="url(#sarr-k)"/>
      <line x1="28" y1="150" x2="28" y2="16" stroke="#1e293b" stroke-width="2" marker-end="url(#sarr-k)"/>
      <line x1="28" y1="150" x2="158" y2="36" stroke="#059669" stroke-width="3"/>
      <text x="102" y="176" font-size="12.5" font-weight="700" text-anchor="middle" fill="#334155">I</text>
      <text x="14" y="24" font-size="12.5" font-weight="700" text-anchor="end" fill="#1e293b">Φ</text>
      <text x="52" y="56" font-size="11.5" font-weight="700" fill="#047857">Φ = LI</text>
    </g>
    <!-- Panel 3: U vs I -->
    <g transform="translate(430,74)">
      <line x1="28" y1="150" x2="176" y2="150" stroke="#1e293b" stroke-width="2" marker-end="url(#sarr-k)"/>
      <line x1="28" y1="150" x2="28" y2="16" stroke="#1e293b" stroke-width="2" marker-end="url(#sarr-k)"/>
      <path d="M 28 150 Q 98 144 156 26" fill="none" stroke="#dc2626" stroke-width="3"/>
      <text x="102" y="176" font-size="12.5" font-weight="700" text-anchor="middle" fill="#334155">I</text>
      <text x="14" y="24" font-size="12.5" font-weight="700" text-anchor="end" fill="#1e293b">U</text>
      <text x="52" y="52" font-size="11.5" font-weight="700" fill="#b91c1c">U = ½LI²</text>
    </g>
  `, "Self-Inductance L:  |ε| = L|dI/dt|  |  Φ = LI  |  Magnetic Energy U = ½LI²"),
};

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const renderSvgToPng = (svg, svgPath, pngPath) => {
  fs.writeFileSync(svgPath, svg, "utf8");
  const vb = svg.match(/viewBox="0 0 (\d+) (\d+)"/);
  const w = vb ? Number(vb[1]) : 540;
  const h = vb ? Number(vb[2]) : 300;
  const htmlPath = pngPath.replace(/\.png$/, ".html");
  fs.writeFileSync(
    htmlPath,
    `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;padding:0;background:#fff;width:${w}px;height:${h}px;overflow:hidden;}</style></head><body>${svg}</body></html>`,
    "utf8"
  );
  execFileSync(
    CHROME,
    [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      `--window-size=${w},${h}`,
      `--screenshot=${pngPath}`,
      `file://${htmlPath}`,
    ],
    { stdio: "ignore" }
  );
  return { w, h };
};

const bwEntries = Object.entries(bwDiagrams);
const solEntries = Object.entries(solDiagrams);
const allRendered = [];

console.log(`Generating ${bwEntries.length} B&W question diagrams...`);
for (const [key, svg] of bwEntries) {
  const svgPath = path.join(BW_SVG_DIR, `${key}.svg`);
  const pngPath = path.join(BW_PNG_DIR, `${key}-bw.png`);
  renderSvgToPng(svg, svgPath, pngPath);
  allRendered.push({ label: `${key}-bw`, pngPath });
}

console.log(`Generating ${solEntries.length} colored solution diagrams...`);
for (const [key, svg] of solEntries) {
  const svgPath = path.join(SOL_SVG_DIR, `${key}.svg`);
  const pngPath = path.join(SOL_PNG_DIR, `${key}.png`);
  renderSvgToPng(svg, svgPath, pngPath);
  allRendered.push({ label: `${key} (SOL)`, pngPath });
}

const sheetHtml = `<!doctype html><html><head><meta charset="utf-8"><style>
body{margin:0;padding:12px;background:#e5e7eb;font-family:-apple-system,BlinkMacSystemFont,Arial,sans-serif;}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;}
.card{background:#fff;border:1px solid #9ca3af;border-radius:6px;padding:5px;}
.lbl{font-size:9px;font-weight:700;color:#111827;margin-bottom:3px;font-family:monospace;}
img{width:100%;height:auto;display:block;}
</style></head><body><div class="grid">${allRendered
  .map((g) => `<div class="card"><div class="lbl">${g.label}</div><img src="file://${g.pngPath}"/></div>`)
  .join("")}</div></body></html>`;
const sheetPath = path.join(BW_PNG_DIR, "_sheet.html");
fs.writeFileSync(sheetPath, sheetHtml, "utf8");
execFileSync(
  CHROME,
  ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--window-size=1440,1850", `--screenshot=${path.join(BW_PNG_DIR, "_sheet.png")}`, `file://${sheetPath}`],
  { stdio: "ignore" }
);

console.log(`DONE: ${bwEntries.length} B&W PNGs in ${BW_PNG_DIR}, ${solEntries.length} colored PNGs in ${SOL_PNG_DIR}`);
