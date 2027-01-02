import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";

const SVG_DIR = path.resolve(process.cwd(), "scripts/diagrams");
const PNG_DIR = "/tmp/sabjab_phy_ch08_diagrams";
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

fs.mkdirSync(SVG_DIR, { recursive: true });
fs.mkdirSync(PNG_DIR, { recursive: true });

const NAVY = "#0F1F44";
const GOLD = "#F5B700";
const BLUE = "#2563EB";
const TEAL = "#0D9488";
const ROSE = "#DC2626";
const EMERALD = "#059669";
const AMBER = "#D97706";
const PURPLE = "#7C3AED";
const SLATE = "#475569";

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
    <marker id="arrEmerald" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="${EMERALD}"/>
    </marker>
  </defs>
  ${body}
  ${subtitle ? `<text x="${w / 2}" y="${h - 14}" fill="${SLATE}" font-size="11.5" text-anchor="middle">${escXml(subtitle)}</text>` : ""}
</svg>`;

// Build smooth sinusoidal EM wave paths along horizontal axis
const buildEmWaveSvg = ({
  title,
  propLabel,
  eAxisLabel,
  bAxisLabel,
  eSign = 1,
  bSign = 1,
  subtitle,
  eqE,
  eqB,
}) => {
  const ox = 115;
  const oy = 185;
  const len = 370;
  const ampE = 78;
  const ampB = 50;
  const tiltX = 0.56;
  const tiltY = 0.56;
  const steps = 120;
  const ePts = [];
  const bPts = [];
  let eBars = "";
  let bBars = "";

  for (let i = 0; i <= steps; i++) {
    const u = i / steps; // 0..1 -> 2 full wavelengths
    const s = Math.sin(u * 4 * Math.PI);
    const x = ox + u * len;
    const ex = x;
    const ey = oy - eSign * s * ampE;
    const bx = x - bSign * s * ampB * tiltX;
    const by = oy + bSign * s * ampB * tiltY;
    ePts.push(`${ex.toFixed(1)},${ey.toFixed(1)}`);
    bPts.push(`${bx.toFixed(1)},${by.toFixed(1)}`);
    if (i > 0 && i < steps && i % 6 === 0 && Math.abs(s) > 0.16) {
      eBars += `<line x1="${x.toFixed(1)}" y1="${oy}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="${ROSE}" stroke-width="1.3" opacity="0.65"/>`;
      bBars += `<line x1="${x.toFixed(1)}" y1="${oy}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="${BLUE}" stroke-width="1.3" opacity="0.65"/>`;
    }
  }

  return wrap(
    580, 355, title,
    `
    <!-- Subtle E and B planes -->
    <polygon points="${ox},${oy - 92} ${ox + len},${oy - 92} ${ox + len},${oy + 92} ${ox},${oy + 92}" fill="#FEF2F2" fill-opacity="0.35"/>
    <!-- Axes -->
    <line x1="${ox}" y1="${oy + 102}" x2="${ox}" y2="${oy - 108}" stroke="${NAVY}" stroke-width="2" marker-end="url(#arr)"/>
    <text x="${ox - 10}" y="${oy - 98}" fill="${ROSE}" font-size="14" font-weight="800" text-anchor="end">${escXml(eAxisLabel)}</text>
    <line x1="${ox + 48}" y1="${oy - 48}" x2="${ox - 66}" y2="${oy + 66}" stroke="${NAVY}" stroke-width="2" marker-end="url(#arr)"/>
    <text x="${ox - 70}" y="${oy + 80}" fill="${BLUE}" font-size="14" font-weight="800" text-anchor="end">${escXml(bAxisLabel)}</text>
    <line x1="${ox - 18}" y1="${oy}" x2="${ox + len + 40}" y2="${oy}" stroke="${NAVY}" stroke-width="2.2" marker-end="url(#arr)"/>
    <text x="${ox + len + 44}" y="${oy + 5}" fill="${NAVY}" font-size="14" font-weight="800">${escXml(propLabel)}</text>
    <text x="${ox - 10}" y="${oy + 16}" fill="${SLATE}" font-size="12" font-weight="700" text-anchor="end">O</text>

    <!-- Field arrows -->
    ${eBars}
    ${bBars}

    <!-- B-wave (blue) & E-wave (red) -->
    <polyline points="${bPts.join(" ")}" fill="none" stroke="${BLUE}" stroke-width="2.6" stroke-linejoin="round"/>
    <polyline points="${ePts.join(" ")}" fill="none" stroke="${ROSE}" stroke-width="2.8" stroke-linejoin="round"/>

    <!-- Wavelength brace -->
    <line x1="${ox + len * 0.25}" y1="80" x2="${ox + len * 0.75}" y2="80" stroke="${TEAL}" stroke-width="1.8" marker-start="url(#arrTeal)" marker-end="url(#arrTeal)"/>
    <text x="${ox + len * 0.5}" y="74" fill="${TEAL}" font-size="12.5" font-weight="800" text-anchor="middle">Wavelength λ</text>

    <!-- Propagation velocity arrow -->
    <line x1="${ox + len - 68}" y1="108" x2="${ox + len + 18}" y2="108" stroke="${EMERALD}" stroke-width="2.6" marker-end="url(#arrEmerald)"/>
    <text x="${ox + len - 28}" y="97" fill="${EMERALD}" font-size="11.5" font-weight="800" text-anchor="middle">Direction of c</text>

    <!-- Legend -->
    <rect x="26" y="294" width="528" height="32" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.2"/>
    <line x1="40" y1="310" x2="66" y2="310" stroke="${ROSE}" stroke-width="3"/>
    <text x="74" y="314" fill="${NAVY}" font-size="11.5" font-weight="700">${escXml(eqE)}</text>
    <line x1="300" y1="310" x2="326" y2="310" stroke="${BLUE}" stroke-width="3"/>
    <text x="334" y="314" fill="${NAVY}" font-size="11.5" font-weight="700">${escXml(eqB)}</text>
    `,
    subtitle
  );
};

// 1. Q11: Photon Energy vs Wavelength hyperbola (P top-left, R middle, Q bottom-right)
const q11Svg = wrap(
  540, 340, "Q11 — Photon Energy (E) vs Wavelength (λ)",
  `
  <rect x="44" y="68" width="466" height="232" rx="12" fill="#FFFFFF" stroke="#E2E8F0"/>
  <!-- Axes -->
  <line x1="100" y1="268" x2="470" y2="268" stroke="${NAVY}" stroke-width="2.3" marker-end="url(#arr)"/>
  <line x1="100" y1="268" x2="100" y2="90" stroke="${NAVY}" stroke-width="2.3" marker-end="url(#arr)"/>
  <text x="90" y="96" fill="${NAVY}" font-size="14" font-weight="800" text-anchor="end">E</text>
  <text x="108" y="88" fill="${SLATE}" font-size="12" font-weight="700">Energy</text>
  <text x="466" y="290" fill="${NAVY}" font-size="13.5" font-weight="800" text-anchor="end">Wavelength (λ)</text>
  <text x="275" y="290" fill="${NAVY}" font-size="13" font-weight="700" text-anchor="middle">λ →</text>
  <text x="92" y="280" fill="${SLATE}" font-size="12" text-anchor="end">O</text>

  <!-- E = hc/λ curve: y = 268 - 7000/(x-82) -->
  <path d="M 134 106 Q 160 198 228 228 T 444 252" fill="none" stroke="${BLUE}" stroke-width="3.2" stroke-linecap="round"/>

  <!-- Point P (highest E, shortest λ) -->
  <circle cx="144" cy="134" r="7" fill="${ROSE}" stroke="#FFFFFF" stroke-width="2"/>
  <text x="160" y="138" fill="${NAVY}" font-size="16" font-weight="800">P</text>
  <line x1="144" y1="141" x2="144" y2="268" stroke="#CBD5E1" stroke-dasharray="4,4"/>

  <!-- Point R (middle E, middle λ) -->
  <circle cx="218" cy="218" r="7" fill="${AMBER}" stroke="#FFFFFF" stroke-width="2"/>
  <text x="231" y="210" fill="${NAVY}" font-size="16" font-weight="800">R</text>
  <line x1="218" y1="225" x2="218" y2="268" stroke="#CBD5E1" stroke-dasharray="4,4"/>

  <!-- Point Q (lowest E, longest λ) -->
  <circle cx="386" cy="249" r="7" fill="${EMERALD}" stroke="#FFFFFF" stroke-width="2"/>
  <text x="386" y="236" fill="${NAVY}" font-size="16" font-weight="800" text-anchor="middle">Q</text>
  <line x1="386" y1="256" x2="386" y2="268" stroke="#CBD5E1" stroke-dasharray="4,4"/>

  <rect x="302" y="96" width="184" height="58" rx="10" fill="#EFF6FF" stroke="#BFDBFE"/>
  <text x="394" y="119" fill="${BLUE}" font-size="13.5" font-weight="800" text-anchor="middle">E = hν = hc / λ</text>
  <text x="394" y="140" fill="${SLATE}" font-size="11.5" text-anchor="middle">Smaller λ ⇒ Higher E</text>
  `,
  "Order on graph: P (highest E, shortest λ), R (middle), Q (lowest E, longest λ)."
);

// 2. EM Wave propagating along +x (E along ±y, B along ±z)
const emWaveXSvg = buildEmWaveSvg({
  title: "Plane EM Wave Propagating Along +x Axis",
  propLabel: "+x",
  eAxisLabel: "+y (E)",
  bAxisLabel: "+z (B)",
  eSign: 1,
  bSign: 1,
  eqE: "E = E₀ sin(kx − ωt) ĵ",
  eqB: "B = B₀ sin(kx − ωt) k̂",
  subtitle: "E, B and propagation (+x) are mutually perpendicular and in phase (ĵ × k̂ = î).",
});

// 3. EM Wave propagating along +z (E along ±x, B along ±y)
const emWaveZExBySvg = buildEmWaveSvg({
  title: "Plane EM Wave Propagating Along +z Axis",
  propLabel: "+z",
  eAxisLabel: "+x (E)",
  bAxisLabel: "+y (B)",
  eSign: 1,
  bSign: 1,
  eqE: "E = E₀ sin(kz − ωt) î",
  eqB: "B = B₀ sin(kz − ωt) ĵ",
  subtitle: "Right-handed triad: î × ĵ = k̂ (E in x–z plane, B in y–z plane, both in phase).",
});

// 4. Q152: EM Wave along +z with B along +x ⇒ E along −y
const emWaveZBxESvg = buildEmWaveSvg({
  title: "Q152 — Wave Along +z with B Along +x (E Along −y)",
  propLabel: "+z",
  eAxisLabel: "+y (−E)",
  bAxisLabel: "+x (B)",
  eSign: -1,
  bSign: 1,
  eqE: "E = −E₀ sin(kz − ωt) ĵ",
  eqB: "B = B₀ sin(kz − ωt) î",
  subtitle: "To keep E × B along +z with B along +x, (−ĵ) × î = +k̂ ⇒ E oscillates along −y.",
});

// 5. Parallel Plate Capacitor & Amperian Loop (Displacement Current)
const capacitorIdSvg = wrap(
  580, 340, "Displacement Current & Ampere–Maxwell Surfaces",
  `
  <!-- Wires -->
  <line x1="60" y1="176" x2="215" y2="176" stroke="${NAVY}" stroke-width="4"/>
  <line x1="365" y1="176" x2="520" y2="176" stroke="${NAVY}" stroke-width="4"/>
  <!-- Conduction current arrows -->
  <line x1="78" y1="160" x2="128" y2="160" stroke="${EMERALD}" stroke-width="2.4" marker-end="url(#arrEmerald)"/>
  <text x="103" y="150" fill="${EMERALD}" font-size="12.5" font-weight="800" text-anchor="middle">I_c</text>
  <line x1="452" y1="160" x2="502" y2="160" stroke="${EMERALD}" stroke-width="2.4" marker-end="url(#arrEmerald)"/>
  <text x="477" y="150" fill="${EMERALD}" font-size="12.5" font-weight="800" text-anchor="middle">I_c</text>

  <!-- Left Plate (+q) -->
  <rect x="215" y="102" width="16" height="148" rx="4" fill="#1E3A8A"/>
  <text x="223" y="80" fill="${ROSE}" font-size="13.5" font-weight="800" text-anchor="middle">+q</text>
  <!-- Right Plate (-q) -->
  <rect x="349" y="102" width="16" height="148" rx="4" fill="#1E3A8A"/>
  <text x="357" y="80" fill="${BLUE}" font-size="13.5" font-weight="800" text-anchor="middle">−q</text>

  <!-- Changing Electric Field lines inside gap -->
  <line x1="236" y1="126" x2="344" y2="126" stroke="${ROSE}" stroke-width="2" marker-end="url(#arrRose)"/>
  <line x1="236" y1="158" x2="344" y2="158" stroke="${ROSE}" stroke-width="2" marker-end="url(#arrRose)"/>
  <line x1="236" y1="194" x2="344" y2="194" stroke="${ROSE}" stroke-width="2" marker-end="url(#arrRose)"/>
  <line x1="236" y1="226" x2="344" y2="226" stroke="${ROSE}" stroke-width="2" marker-end="url(#arrRose)"/>
  <rect x="249" y="164" width="82" height="24" rx="6" fill="#FFFFFF" fill-opacity="0.96" stroke="${ROSE}" stroke-width="1.2"/>
  <text x="290" y="180" fill="${ROSE}" font-size="11.5" font-weight="800" text-anchor="middle">E(t), I_d</text>

  <!-- Amperian loop C around left wire -->
  <ellipse cx="162" cy="176" rx="18" ry="56" fill="none" stroke="${BLUE}" stroke-width="2.6"/>
  <text x="150" y="108" fill="${BLUE}" font-size="11.5" font-weight="800" text-anchor="middle">Loop C</text>
  <!-- Surface S1 (flat disc) -->
  <ellipse cx="162" cy="176" rx="15" ry="53" fill="#BFDBFE" fill-opacity="0.38"/>
  <text x="116" y="252" fill="${BLUE}" font-size="11.5" font-weight="700" text-anchor="middle">S₁ (flat): I_c ≠ 0</text>
  <!-- Surface S2 (pot-shaped balloon passing through capacitor gap) -->
  <path d="M 162 120 C 235 84 290 96 290 176 C 290 256 235 268 162 232" fill="#FEF3C7" fill-opacity="0.28" stroke="${AMBER}" stroke-width="2.3" stroke-dasharray="6,4"/>
  <text x="315" y="274" fill="${AMBER}" font-size="11.5" font-weight="700" text-anchor="middle">S₂ (pot-shaped): I_c = 0, I_d = ε₀ dΦE/dt</text>

  <!-- Bottom formula bar -->
  <rect x="44" y="286" width="492" height="28" rx="8" fill="#EFF6FF" stroke="#BFDBFE"/>
  <text x="290" y="304" fill="${NAVY}" font-size="12" font-weight="800" text-anchor="middle">Closed loop: B · dl = μ₀ (I_c + ε₀ dΦE/dt)   |   I_d = I_c = dq/dt</text>
  `,
  "Adding displacement current I_d makes Ampere–Maxwell law identical for S₁ and S₂."
);

// 6. Q167: Amplitude Modulation (Message, Carrier & AM Wave)
const buildWavePath = (x0, y0, w, fn, n = 220) => {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const x = x0 + t * w;
    const y = y0 - fn(t);
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(" ");
};

const amMsg = buildWavePath(95, 102, 430, (t) => 22 * Math.sin(2 * Math.PI * 2 * t));
const amCar = buildWavePath(95, 174, 430, (t) => 20 * Math.sin(2 * Math.PI * 20 * t), 320);
const amMod = buildWavePath(95, 258, 430, (t) => (20 + 11 * Math.sin(2 * Math.PI * 2 * t)) * Math.sin(2 * Math.PI * 20 * t), 360);
const amEnvTop = buildWavePath(95, 258, 430, (t) => 20 + 11 * Math.sin(2 * Math.PI * 2 * t));
const amEnvBot = buildWavePath(95, 258, 430, (t) => -(20 + 11 * Math.sin(2 * Math.PI * 2 * t)));

const q167Svg = wrap(
  560, 340, "Q167 — Amplitude Modulation (AM) Waveforms",
  `
  <!-- Message -->
  <line x1="95" y1="102" x2="528" y2="102" stroke="#CBD5E1" stroke-width="1.2"/>
  <polyline points="${amMsg}" fill="none" stroke="${TEAL}" stroke-width="2.4"/>
  <text x="86" y="96" fill="${TEAL}" font-size="11.5" font-weight="800" text-anchor="end">Message</text>
  <text x="86" y="110" fill="${SLATE}" font-size="10.5" text-anchor="end">m(t)</text>

  <!-- Carrier -->
  <line x1="95" y1="174" x2="528" y2="174" stroke="#CBD5E1" stroke-width="1.2"/>
  <polyline points="${amCar}" fill="none" stroke="${BLUE}" stroke-width="1.7"/>
  <text x="86" y="168" fill="${BLUE}" font-size="11.5" font-weight="800" text-anchor="end">Carrier</text>
  <text x="86" y="182" fill="${SLATE}" font-size="10.5" text-anchor="end">c(t)</text>

  <!-- AM wave -->
  <line x1="95" y1="258" x2="528" y2="258" stroke="#CBD5E1" stroke-width="1.2"/>
  <polyline points="${amEnvTop}" fill="none" stroke="${ROSE}" stroke-width="1.6" stroke-dasharray="5,4"/>
  <polyline points="${amEnvBot}" fill="none" stroke="${ROSE}" stroke-width="1.6" stroke-dasharray="5,4"/>
  <polyline points="${amMod}" fill="none" stroke="${NAVY}" stroke-width="1.5"/>
  <text x="86" y="252" fill="${NAVY}" font-size="11.5" font-weight="800" text-anchor="end">AM Wave</text>
  <text x="86" y="266" fill="${SLATE}" font-size="10.5" text-anchor="end">c_m(t)</text>

  <text x="310" y="302" fill="${NAVY}" font-size="12" font-weight="700" text-anchor="middle">c_m(t) = (A_c + A_m sin ω_m t) sin ω_c t</text>
  `,
  "Dashed envelope traces the low-frequency modulating signal around the high-frequency carrier."
);

// 7. Q168: Ground Wave, Sky Wave & Space Wave Propagation Modes
const q168Svg = wrap(
  580, 345, "Q168 — Ground, Sky & Space Wave Propagation",
  `
  <!-- Ionosphere layer -->
  <path d="M 40 124 Q 290 66 540 124" fill="none" stroke="${PURPLE}" stroke-width="22" opacity="0.16"/>
  <path d="M 40 124 Q 290 66 540 124" fill="none" stroke="${PURPLE}" stroke-width="2" stroke-dasharray="7,5"/>
  <text x="290" y="76" fill="${PURPLE}" font-size="12.5" font-weight="800" text-anchor="middle">Ionosphere (reflects 3–30 MHz Sky Waves)</text>

  <!-- Curved Earth surface -->
  <path d="M 28 292 Q 290 218 552 292" fill="#DCFCE7" stroke="${EMERALD}" stroke-width="3"/>
  <text x="290" y="286" fill="${EMERALD}" font-size="12" font-weight="800" text-anchor="middle">Curved Surface of Earth</text>

  <!-- Transmitting Tower (Tx) -->
  <line x1="112" y1="268" x2="112" y2="205" stroke="${NAVY}" stroke-width="3.5"/>
  <polygon points="103,205 121,205 112,193" fill="${ROSE}"/>
  <text x="112" y="286" fill="${NAVY}" font-size="12" font-weight="800" text-anchor="middle">Tx</text>

  <!-- Receiver 1 (Ground & Space Wave) -->
  <line x1="278" y1="252" x2="278" y2="195" stroke="${NAVY}" stroke-width="3.2"/>
  <polygon points="270,195 286,195 278,184" fill="${BLUE}"/>
  <text x="278" y="268" fill="${NAVY}" font-size="11.5" font-weight="800" text-anchor="middle">Rx₁</text>

  <!-- Receiver 2 (Sky Wave far beyond horizon) -->
  <line x1="472" y1="270" x2="472" y2="215" stroke="${NAVY}" stroke-width="3.2"/>
  <polygon points="464,215 480,215 472,204" fill="${TEAL}"/>
  <text x="472" y="288" fill="${NAVY}" font-size="11.5" font-weight="800" text-anchor="middle">Rx₂</text>

  <!-- (i) Ground Wave hugging Earth -->
  <path d="M 118 262 Q 198 238 272 246" fill="none" stroke="${EMERALD}" stroke-width="2.6" marker-end="url(#arrEmerald)"/>
  <text x="196" y="236" fill="${EMERALD}" font-size="11.2" font-weight="800" text-anchor="middle">(i) Ground wave</text>

  <!-- (ii) Sky Wave bouncing off ionosphere -->
  <path d="M 116 196 L 292 102 L 467 206" fill="none" stroke="${ROSE}" stroke-width="2.6" marker-end="url(#arrRose)"/>
  <text x="158" y="138" fill="${ROSE}" font-size="11.5" font-weight="800" text-anchor="middle">(ii) Sky wave</text>
  <text x="424" y="140" fill="${ROSE}" font-size="11" font-weight="700" text-anchor="middle">Reflected wave</text>

  <!-- (iii) Space Wave straight line-of-sight -->
  <line x1="120" y1="201" x2="270" y2="191" stroke="${BLUE}" stroke-width="2.6" marker-end="url(#arrBlue)"/>
  <rect x="134" y="198" width="122" height="17" rx="5" fill="#F8FAFC" fill-opacity="0.92"/>
  <text x="195" y="210" fill="${BLUE}" font-size="10.8" font-weight="800" text-anchor="middle">(iii) Space wave (LOS)</text>
  `,
  "Legacy syllabus schematic: ground wave (AM), sky wave (short-wave), space wave (TV/satellite)."
);

// 8. Q171: Hertz's Experimental Setup (LC Spark-Gap Oscillator + Receiver Loop)
const q171Svg = wrap(
  580, 340, "Q171 — Hertz's Experimental Setup (1887)",
  `
  <!-- Transmitter plates P1, P2 -->
  <rect x="78" y="80" width="96" height="16" rx="3" fill="#1E3A8A"/>
  <text x="126" y="73" fill="${NAVY}" font-size="12" font-weight="800" text-anchor="middle">Metal Plate P₁</text>
  <rect x="78" y="254" width="96" height="16" rx="3" fill="#1E3A8A"/>
  <text x="126" y="287" fill="${NAVY}" font-size="12" font-weight="800" text-anchor="middle">Metal Plate P₂</text>

  <!-- Connecting rods to spark spheres S1, S2 -->
  <line x1="126" y1="96" x2="126" y2="152" stroke="${NAVY}" stroke-width="3.2"/>
  <line x1="126" y1="254" x2="126" y2="198" stroke="${NAVY}" stroke-width="3.2"/>
  <circle cx="126" cy="158" r="10" fill="${GOLD}" stroke="${NAVY}" stroke-width="2"/>
  <circle cx="126" cy="192" r="10" fill="${GOLD}" stroke="${NAVY}" stroke-width="2"/>
  <text x="148" y="161" fill="${NAVY}" font-size="11.5" font-weight="700">S₁</text>
  <text x="148" y="196" fill="${NAVY}" font-size="11.5" font-weight="700">S₂</text>

  <!-- Spark zigzag across gap -->
  <polyline points="122,169 128,172 121,176 130,180 124,183" fill="none" stroke="${ROSE}" stroke-width="2.2"/>
  <line x1="136" y1="176" x2="174" y2="176" stroke="${ROSE}" stroke-width="1.3" stroke-dasharray="3,2"/>
  <text x="178" y="180" fill="${ROSE}" font-size="11" font-weight="800">Spark gap</text>

  <!-- Induction coil on far left -->
  <rect x="16" y="150" width="68" height="50" rx="8" fill="#EFF6FF" stroke="${BLUE}" stroke-width="2"/>
  <text x="50" y="172" fill="${BLUE}" font-size="10.5" font-weight="800" text-anchor="middle">Induction</text>
  <text x="50" y="186" fill="${BLUE}" font-size="10.5" font-weight="800" text-anchor="middle">Coil</text>
  <path d="M 84 160 L 116 160" stroke="${BLUE}" stroke-width="1.8"/>
  <path d="M 84 190 L 116 190" stroke="${BLUE}" stroke-width="1.8"/>

  <!-- Radiated EM waves moving right -->
  <path d="M 248 130 Q 272 175 248 220" fill="none" stroke="${TEAL}" stroke-width="2.2"/>
  <path d="M 278 112 Q 312 175 278 238" fill="none" stroke="${TEAL}" stroke-width="2.2"/>
  <path d="M 310 96 Q 354 175 310 254" fill="none" stroke="${TEAL}" stroke-width="2.2"/>
  <line x1="258" y1="175" x2="358" y2="175" stroke="${TEAL}" stroke-width="2" marker-end="url(#arrTeal)"/>
  <text x="308" y="84" fill="${TEAL}" font-size="12" font-weight="800" text-anchor="middle">Radiated EM Waves</text>

  <!-- Receiver circular loop -->
  <path d="M 412 162 A 54 54 0 1 1 412 188" fill="none" stroke="${NAVY}" stroke-width="3.6"/>
  <circle cx="412" cy="162" r="7" fill="${GOLD}" stroke="${NAVY}" stroke-width="1.8"/>
  <circle cx="412" cy="188" r="7" fill="${GOLD}" stroke="${NAVY}" stroke-width="1.8"/>
  <polyline points="410,169 415,173 409,177 414,181" fill="none" stroke="${ROSE}" stroke-width="2"/>
  <text x="470" y="254" fill="${NAVY}" font-size="12" font-weight="800" text-anchor="middle">Receiver Loop</text>
  <text x="470" y="270" fill="${SLATE}" font-size="10.8" text-anchor="middle">(Detected spark in gap)</text>

  <text x="126" y="308" fill="${SLATE}" font-size="11.5" font-weight="700" text-anchor="middle">LC Oscillator: ν = 1 / (2π√LC)</text>
  `,
  "Transmitter plates & spheres form an LC spark-gap oscillator; oscillating charges radiate EM waves."
);

const DIAGRAMS = {
  "c12-phy-ch08-q11-energy-wavelength": q11Svg,
  "c12-phy-ch08-em-wave-x": emWaveXSvg,
  "c12-phy-ch08-em-wave-z-exby": emWaveZExBySvg,
  "c12-phy-ch08-em-wave-z-bxe": emWaveZBxESvg,
  "c12-phy-ch08-capacitor-id": capacitorIdSvg,
  "c12-phy-ch08-q167-am-wave": q167Svg,
  "c12-phy-ch08-q168-prop-modes": q168Svg,
  "c12-phy-ch08-q171-hertz-exp": q171Svg,
};

const names = Object.keys(DIAGRAMS);
for (const name of names) {
  const svgPath = path.join(SVG_DIR, `${name}.svg`);
  const pngPath = path.join(PNG_DIR, `${name}.png`);
  fs.writeFileSync(svgPath, DIAGRAMS[name], "utf8");
  const wMatch = DIAGRAMS[name].match(/width="(\d+)"/);
  const hMatch = DIAGRAMS[name].match(/height="(\d+)"/);
  const w = Number(wMatch?.[1] || 580);
  const h = Number(hMatch?.[1] || 345);
  const htmlPath = `/tmp/${name}.html`;
  fs.writeFileSync(
    htmlPath,
    `<!doctype html><html><body style="margin:0;padding:0;background:#F8FAFC;width:${w}px;height:${h}px;overflow:hidden">${DIAGRAMS[name]}</body></html>`,
    "utf8"
  );
  execFileSync(
    CHROME,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      `--window-size=${w},${h}`,
      "--force-device-scale-factor=2",
      "--hide-scrollbars",
      `--screenshot=${pngPath}`,
      `file://${htmlPath}`,
    ],
    { stdio: "ignore" }
  );
  console.log(`✅ Rendered ${name}.png (${fs.statSync(pngPath).size} bytes)`);
}
console.log(`Done: ${names.length} diagrams rendered to ${PNG_DIR}`);
