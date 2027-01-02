import {
  sub,
  T_CHARGE,
  T_COULOMB,
  T_FIELD,
  T_FLUX,
  T_DIPOLE,
  T_GAUSS,
  T_GAUSS_APP,
  T_LINK,
  S_IND,
  S_COUL_N,
  S_FIELD_PT,
  S_MOTION,
  S_LINES,
  S_FLUX,
  S_DIP_E,
  S_DIP_T,
  S_GAUSS_LAW,
  S_GAUSS_NON,
  S_WIRE,
  S_SHEET,
  S_SHELL,
  S_CAP_LINK,
} from "./helpers.js";

export const PART4 = [
  // Q103 [2026 • Set 55-1-1] — OR: Wheatstone bridge
  sub(
    103, 3, 2026, "Medium", T_LINK, S_CAP_LINK,
    "(a) Using Gauss's law, deduce an expression for electric field at a point due to a uniformly charged infinite plane thin sheet.\n(b) Two large thin plane sheets, each having surface charge density σ, are held close and parallel to each other in air. What is the net electric field at a point (i) inside and (ii) outside, the sheets?\nOR\n(a) Obtain the condition of balance of a Wheatstone bridge.\n(b) Find net resistance of the network of resistors connected between A and B, as shown in figure.",
    "Main: (a) E = σ/(2ε₀); (b)(i) Inside: E = 0; (b)(ii) Outside: E = σ/ε₀ (away from the sheets).\nOR: (a) Balance condition: R₁/R₂ = R₃/R₄ (when I_g = 0); (b) Net resistance R_AB = 6R.",
    [
      "Main: Two identical +σ sheets cancel in the middle and reinforce outside!",
      "OR (b): Redraw nodes M, O, P, N as a balanced Wheatstone bridge with all four outer arms = R and central arm OP = R!",
    ],
    "Main: (a) Take a cylindrical Gaussian pillbox of cap area A piercing the infinite sheet (surface density σ). Flux crosses only the two flat caps: Φ = 2EA = σA/ε₀ ⇒ E = σ/(2ε₀).\n(b) For two parallel identical sheets carrying +σ each:\n(i) Inside (between the sheets): fields σ/(2ε₀) point in opposite directions → E_inside = σ/(2ε₀) − σ/(2ε₀) = 0.\n(ii) Outside (on either side): both fields point in the same outward direction → E_outside = σ/(2ε₀) + σ/(2ε₀) = σ/ε₀.\nOR: (a) In a Wheatstone bridge with resistors R₁, R₂, R₃, R₄ and galvanometer between B and D, applying Kirchhoff's junction & loop rules at balance (I_g = 0, V_B = V_D) gives I₁R₁ = I₂R₃ and I₁R₂ = I₂R₄; dividing yields R₁/R₂ = R₃/R₄.\n(b) Between M and N, the five R resistors form a balanced Wheatstone bridge: upper branch M–P (R) and M–O (R) meet bridge arm O–P (R), then P–N (R) and O–N (R). Since R/R = R/R, no current flows through arm O–P! Removing O–P leaves (R + R = 2R) in parallel with (R + R = 2R), giving R_MN = (2R × 2R)/(2R + 2R) = R. In series with 2R (A–M) and 3R (N–B): R_AB = 2R + R + 3R = 6R.",
    [
      "Main (a): Pillbox flux 2EA = σA/ε₀ ⇒ E = σ/(2ε₀).",
      "Main (b): Two +σ sheets ⇒ E_inside = 0, E_outside = σ/ε₀.",
      "OR (a): Balance condition (I_g = 0): I₁R₁ = I₂R₃, I₁R₂ = I₂R₄ ⇒ R₁/R₂ = R₃/R₄.",
      "OR (b): M–O–P–N is a balanced Wheatstone bridge (central OP removed) ⇒ R_MN = (2R ∥ 2R) = R ⇒ R_AB = 2R + R + 3R = 6R.",
    ],
    "Main: (+σ, +σ) ⇒ 0 inside, σ/ε₀ outside! OR: bridge R_MN = R ⇒ 2R + R + 3R = 6R.",
    "Main: (+σ, +σ) sheets ke beech fields cancel (0) aur bahar add (σ/ε₀). OR: beech ka bridge balanced hai → OP hata do → R_MN = R → total 2R + R + 3R = 6R.",
    {
      set: "55-1-1",
      img: "c12-phy-ch01-q103-resistor-bridge",
      alt: "Resistor network between A and B with 2R, balanced Wheatstone bridge M-O-P-N of R resistors, and 3R",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.10) & Ch. 3 (Sec. 3.12)",
    }
  ),

  // Q104 [2026 • Set 55-1-1]
  sub(
    104, 3, 2026, "Medium", T_FIELD, S_MOTION,
    "Figure shows a narrow beam of electrons entering with a velocity of 3 × 10⁷ m/s, symmetrically through the space between two parallel horizontal plates P₁P₁′ and P₂P₂′ kept 2 cm apart. If each plate is 3 cm long, calculate the potential difference V applied between the plates so that the beam just strikes the end P₂′.",
    "2275 V (≈ 2.28 kV)",
    [
      "Time of flight inside plates: t = L / v₀ = 0.03 / (3 × 10⁷) = 10⁻⁹ s.",
      "Vertical deflection y = d/2 = 1 cm = 0.01 m; use y = (1/2)(eV/md)t².",
    ],
    "Given: v₀ = 3 × 10⁷ m/s, plate length L = 3 cm = 0.03 m, plate separation d = 2 cm = 0.02 m, vertical deflection to hit lower edge P₂′ is y = d/2 = 0.01 m, electron charge e = 1.6 × 10⁻¹⁹ C, mass m = 9.1 × 10⁻³¹ kg.\n1. Horizontal motion (uniform): t = L / v₀ = 0.03 / (3 × 10⁷) = 1.0 × 10⁻⁹ s.\n2. Vertical acceleration: a = eE/m = eV/(md).\n3. Vertical displacement: y = (1/2)at² = (1/2)[eV/(md)]t².\nSolving for V: V = 2myd / (e t²) = [2 × (9.1 × 10⁻³¹) × 0.01 × 0.02] / [(1.6 × 10⁻¹⁹) × (10⁻⁹)²] = (3.64 × 10⁻³⁴) / (1.6 × 10⁻³⁷) = 2275 V (≈ 2.28 kV).",
    [
      "Horizontal time of flight: t = L/v₀ = 0.03 / (3 × 10⁷) = 1.0 × 10⁻⁹ s.",
      "Deflection from midline to P₂′: y = d/2 = 0.01 m.",
      "Use y = (1/2)(eV/md)t² ⇒ V = 2myd / (et²).",
      "Substitute m = 9.1×10⁻³¹ kg, e = 1.6×10⁻¹⁹ C, d = 0.02 m: V = (3.64×10⁻³⁴) / (1.6×10⁻³⁷) = 2275 V (≈ 2.28 kV).",
    ],
    "Formula: V = mv₀²d² / (eL²) = [9.1×10⁻³¹ × 9×10¹⁴ × 4×10⁻⁴] / [1.6×10⁻¹⁹ × 9×10⁻⁴] = (9.1×4/1.6)×10² = 2275 V!",
    "Direct formula (when y = d/2): V = mv₀²d²/(eL²). Values daalo → (9.1×9×4)/(1.6×9) × 100 = 2275 V (≈ 2.28 kV)!",
    {
      set: "55-1-1",
      img: "c12-phy-ch01-q104-plates-deflection",
      alt: "Electron beam entering parallel plates P1P1' and P2P2' separated by 2 cm, length 3 cm, hitting edge P2'",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.6)",
    }
  ),

  // Q105 [2026 • Set 55-5-3]
  sub(
    105, 3, 2026, "Easy", T_DIPOLE, S_DIP_E,
    "Two point charges q₁ = 2.5 × 10⁻⁷ C and q₂ = −2.5 × 10⁻⁷ C are located at points (0, 0, −15 cm) and (0, 0, +15 cm) respectively. Find:\n(a) the electric dipole moment of the system, and\n(b) the magnitude and direction of electric field at the origin (0, 0, 0).",
    "(a) p⃗ = −7.5 × 10⁻⁸ k̂ C·m (magnitude 7.5 × 10⁻⁸ C·m along −z axis).\n(b) E⃗ = +2.0 × 10⁵ k̂ N/C (magnitude 2.0 × 10⁵ N/C along +z axis).",
    [
      "Dipole moment p⃗ points from NEGATIVE charge (+15 cm) to POSITIVE charge (−15 cm) → along −z!",
      "At origin (midpoint), both charges push/pull a +1 test charge toward +z!",
    ],
    "Given q₁ = +2.5 × 10⁻⁷ C at (0, 0, −0.15 m) and q₂ = −2.5 × 10⁻⁷ C at (0, 0, +0.15 m). Total separation 2a = 0.30 m.\n(a) Dipole moment vector points from −q to +q, i.e., from +0.15 m to −0.15 m along −k̂:\np⃗ = q(r⃗₊ − r⃗₋) = (2.5 × 10⁻⁷)(−0.30 k̂) = −7.5 × 10⁻⁸ k̂ C·m.\n(b) At origin (0, 0, 0), distance to each charge is a = 0.15 m:\n• Field from +q₁ (at −0.15 m) pushes away toward +z: E₁ = kq/a² (+k̂).\n• Field from −q₂ (at +0.15 m) pulls toward +z: E₂ = kq/a² (+k̂).\nBoth add along +z: E_net = 2kq/a² = [2 × (9 × 10⁹) × (2.5 × 10⁻⁷)] / (0.15)² = 4500 / 0.0225 = 2.0 × 10⁵ N/C along +z (+k̂).",
    [
      "(a) Separation 2a = 30 cm = 0.30 m; direction −q (+z) → +q (−z) is −k̂.",
      "(a) p⃗ = (2.5 × 10⁻⁷)(−0.30 k̂) = −7.5 × 10⁻⁸ k̂ C·m.",
      "(b) At midpoint O, both E₁ and E₂ point along +k̂: E = 2kq/a² = 4500 / 0.0225 = 2.0 × 10⁵ N/C (+k̂).",
    ],
    "Midpoint between dipole charges: E always points OPPOSITE to p⃗ (+z), magnitude = 2kq/a².",
    "(a) −q (+15 cm) se +q (−15 cm) ki direction −k̂ hai → p⃗ = −7.5×10⁻⁸ k̂ C·m. (b) Origin pe dono fields +k̂ add hoti hain → E = 2kq/a² = 2.0×10⁵ k̂ N/C.",
    { set: "55-5-3", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.6 & 1.8)" }
  ),

  // Q106 [2025 • Set 55-5-1]
  sub(
    106, 3, 2025, "Medium", T_GAUSS_APP, S_WIRE,
    "(a) Two small solid metal balls A and B of radii R and 2R having charge densities 2σ and 3σ respectively are kept far apart. Find the charge densities on A and B after they are connected by a conducting wire.\nOR\n(b) Two infinitely long straight wires '1' and '2' are placed d distance apart, parallel to each other, as shown in the figure. They are uniformly charged having charge densities λ and −λ/2 respectively. Locate the position of the point from wire '1' at which the net electric field is zero and identify the region in which it lies.",
    "Main (a): σ_A′ = (14/3)σ and σ_B′ = (7/3)σ.\nOR (b): Distance x = 2d from wire '1', lying in Region C (beyond wire '2', i.e., distance d to the right of wire '2').",
    [
      "Main: Total charge Q = (4πR²)(2σ) + (4π·4R²)(3σ) = 56πR²σ; after connecting, V_A = V_B ⇒ q_A′/R = q_B′/(2R) ⇒ q_B′ = 2q_A′.",
      "OR: Opposite signs (+λ and −λ/2) cancel OUTSIDE the pair, on the side of the WEAKER charge (−λ/2) → Region C!",
    ],
    "Main (a): Initial charges: Q_A = (4πR²)(2σ) = 8πR²σ; Q_B = [4π(2R)²](3σ) = 48πR²σ. Total charge Q = 56πR²σ. When joined by a wire (far apart), both acquire equal potential: kQ_A′/R = kQ_B′/(2R) ⇒ Q_B′ = 2Q_A′. Since Q_A′ + Q_B′ = 3Q_A′ = 56πR²σ, we get Q_A′ = (56/3)πR²σ and Q_B′ = (112/3)πR²σ. New surface charge densities:\n• σ_A′ = Q_A′/(4πR²) = (14/3)σ.\n• σ_B′ = Q_B′/(16πR²) = (7/3)σ. (Check: σ_A′/σ_B′ = 2 = R_B/R_A!)\nOR (b): In Region B (between wires), fields from +λ and −λ/2 point in the same rightward direction (cannot cancel). Since |λ| > |−λ/2|, the zero-field point lies on the side of the weaker wire 2, i.e., in Region C at distance x > d from wire 1 (and x − d from wire 2). Setting |E₁| = |E₂|: λ/(2πε₀x) = (λ/2)/[2πε₀(x − d)] ⇒ 2(x − d) = x ⇒ x = 2d from wire 1 (Region C).",
    [
      "Main: Q_total = 8πR²σ + 48πR²σ = 56πR²σ; equal potential gives Q_B′ = 2Q_A′.",
      "Main: Q_A′ = 56πR²σ/3 ⇒ σ_A′ = (14/3)σ; Q_B′ = 112πR²σ/3 ⇒ σ_B′ = (7/3)σ.",
      "OR: Opposite linear densities cancel outside near the smaller magnitude wire → Region C.",
      "OR: 1/x = 1/[2(x − d)] ⇒ 2x − 2d = x ⇒ x = 2d from wire '1' (Region C).",
    ],
    "Main: Connected far spheres ⇒ σ′ ∝ 1/R (verify 14/3 : 7/3 = 2 : 1!). OR: x = 2d in Region C.",
    "Main: Wire jodne pe potential barabar ⇒ Q_B′ = 2Q_A′ ⇒ σ_A′ = (14/3)σ, σ_B′ = (7/3)σ. OR: Opposite sign → chote charge (−λ/2) ki side Region C mein E = 0, x = 2d.",
    {
      set: "55-5-1",
      img: "c12-phy-ch01-q106-parallel-wires",
      alt: "Two parallel infinitely long wires 1 (+lambda) and 2 (-lambda/2) separated by d showing Regions A, B, and C",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.10) & Ch. 2",
    }
  ),

  // Q107 [2025 • Set 55-7-3]
  sub(
    107, 3, 2025, "Medium", T_GAUSS, S_GAUSS_NON,
    "An electric field given by:\nE⃗ = 100 î N/C for x > 0\nE⃗ = −100 î N/C for x < 0\nexists in a region. A right circular cylinder of length 10 cm and radius 2 cm is placed in the region such that its axis coincides with x-axis and its two faces are at x = −5 cm and x = +5 cm. Calculate:\n(a) the net outward flux through the cylinder, and\n(b) the net charge inside the cylinder.",
    "(a) Φ_net = 0.251 N·m²/C (≈ 0.08π N·m²/C).\n(b) q_enc = 2.22 × 10⁻¹² C (≈ 2.22 pC).",
    [
      "Both flat caps have OUTWARD flux (+EA on right, +EA on left — they DO NOT cancel!).",
      "Curved wall has E⃗ ⊥ dS⃗ ⇒ flux = 0; q_enc = ε₀ × Φ_net.",
    ],
    "Given r = 2 cm = 0.02 m ⇒ flat cap area A = πr² = π(4 × 10⁻⁴) = 1.257 × 10⁻³ m².\n(a) Flux through curved surface = 0 (since E⃗ is parallel to the wall, E⃗ ⊥ dS⃗).\n• Right flat face (x = +5 cm): E⃗ = +100 î, dS⃗ = +A î ⇒ Φ_R = +100A.\n• Left flat face (x = −5 cm): E⃗ = −100 î, dS⃗ = −A î ⇒ Φ_L = (−100)(−A) = +100A.\nNet outward flux: Φ_net = Φ_R + Φ_L = 200A = 200 × π × (4 × 10⁻⁴) = 0.08π ≈ 0.251 N·m²/C.\n(b) By Gauss's law: q_enc = ε₀ Φ_net = (8.854 × 10⁻¹²)(0.2513) ≈ 2.22 × 10⁻¹² C (2.22 pC).",
    [
      "Cap area: A = πr² = π(0.02)² = 1.257 × 10⁻³ m².",
      "Right cap flux = (+100 î)·(+A î) = +100A; Left cap flux = (−100 î)·(−A î) = +100A.",
      "(a) Φ_net = 200A = 0.08π ≈ 0.251 N·m²/C (curved wall flux = 0).",
      "(b) q_enc = ε₀ Φ_net = 8.854×10⁻¹² × 0.2513 ≈ 2.22 × 10⁻¹² C.",
    ],
    "Sign check: (−100 î)·(−A î) = +100A! Both caps point OUT ⇒ add them (2EA)!",
    "Dono flat faces pe flux BAHAR ja raha hai: right = +EA, left = (−E)(−A) = +EA. Total Φ = 2EA = 0.251 N·m²/C, q = ε₀Φ = 2.22 pC.",
    { set: "55-7-3", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.7 & 1.9)" }
  ),

  // Q108 [2024 • Set 55-1-1] — FIXED wrong PDF diagram!
  sub(
    108, 3, 2024, "Medium", T_GAUSS, S_GAUSS_NON,
    "A cube of side 0.1 m is placed, as shown in the figure (one corner at origin O, extending to x = 0.1 m), in a region where electric field E⃗ = 500x î exists. Here x is in metres and E in N/C. Calculate:\n(a) the flux passing through the cube, and\n(b) the charge within the cube.",
    "(a) Φ_net = 0.5 N·m²/C.\n(b) q_enc = 4.43 × 10⁻¹² C (≈ 4.43 pC).",
    [
      "Four faces parallel to the x-axis have E⃗ ⊥ dS⃗ (zero flux). Only x = 0 and x = 0.1 m contribute!",
      "At x = 0, E = 0; at x = 0.1 m, E = 50 N/C.",
    ],
    "Cube side a = 0.1 m ⇒ face area A = a² = 0.01 m². Since E⃗ = 500x î acts strictly along +x, flux through top, bottom, front, and back faces is zero.\n• Left face (x = 0): E_L = 500(0) = 0 ⇒ Φ_L = 0.\n• Right face (x = 0.1 m): E_R = 500(0.1) = 50 N/C ⇒ Φ_R = E_R × A = 50 × 0.01 = 0.5 N·m²/C.\n(a) Net outward flux: Φ_net = Φ_R + Φ_L = 0.5 N·m²/C.\n(b) By Gauss's law: q_enc = ε₀ Φ_net = (8.854 × 10⁻¹²)(0.5) ≈ 4.43 × 10⁻¹² C. (Note: source PDF mistakenly pasted the resistor-bridge diagram here; replaced with the correct cube-flux diagram.)",
    [
      "Face area A = (0.1)² = 0.01 m²; 4 faces parallel to x-axis give 0 flux.",
      "Left face (x = 0): Φ_L = 0; Right face (x = 0.1 m): Φ_R = (500 × 0.1)(0.01) = 0.5 N·m²/C.",
      "(a) Φ_net = 0.5 N·m²/C.",
      "(b) q_enc = ε₀ Φ_net = 8.854×10⁻¹² × 0.5 ≈ 4.43 × 10⁻¹² C.",
    ],
    "For E⃗ = kx î on any cube of side a: Φ = k·a³ = 500 × (0.1)³ = 0.5 N·m²/C!",
    "Direct shortcut: E⃗ = Cx î ke liye Φ = Ca³ = 500 × (0.1)³ = 0.5 N·m²/C, q = ε₀Φ = 4.43 pC. (PDF mein galat resistor diagram tha, sahi cube diagram laga diya hai!)",
    {
      set: "55-1-1",
      img: "c12-phy-ch01-q108-cube-flux",
      alt: "Cube of side 0.1 m placed with one corner at origin O in electric field E = 500x i-hat (corrected diagram)",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.7 & 1.9)",
    }
  ),

  // Q109 [2024 • Set 55-1-1]
  sub(
    109, 3, 2024, "Easy", T_DIPOLE, S_DIP_T,
    "Derive an expression for potential energy of an electric dipole p⃗ in an external uniform electric field E⃗. When is the potential energy of the dipole (1) maximum, and (2) minimum?",
    "U = −pE cos θ = −p⃗·E⃗.\n(1) Maximum U = +pE at θ = 180° (antiparallel, unstable equilibrium).\n(2) Minimum U = −pE at θ = 0° (parallel, stable equilibrium).",
    [
      "Integrate dW = pE sin θ dθ from reference angle θ₀ = 90° (where U = 0) to θ.",
    ],
    "In a uniform electric field E⃗, the torque on a dipole of moment p⃗ at angle θ is τ = pE sin θ. Small work done by an external agent against this torque to rotate the dipole by dθ is dW = τ dθ = pE sin θ dθ.\nTaking the zero of potential energy at θ₀ = 90° (perpendicular orientation), the potential energy at angle θ is:\nU(θ) = ∫(90°→θ) pE sin θ dθ = pE[−cos θ](90°→θ) = −pE cos θ = −p⃗·E⃗.\n(1) Maximum potential energy: when cos θ = −1 ⇒ θ = 180° (p⃗ antiparallel to E⃗), U_max = +pE (unstable equilibrium).\n(2) Minimum potential energy: when cos θ = +1 ⇒ θ = 0° (p⃗ parallel to E⃗), U_min = −pE (stable equilibrium).",
    [
      "Work to rotate dθ: dW = pE sin θ dθ.",
      "Integrate from reference θ₀ = 90° to θ: U = pE(cos 90° − cos θ) = −pE cos θ = −p⃗·E⃗.",
      "(1) Maximum U = +pE at θ = 180°; (2) Minimum U = −pE at θ = 0°.",
    ],
    "Choose U = 0 at θ = 90° so U = −pE cos θ: max (+pE) at 180°, min (−pE) at 0°.",
    "θ = 90° ko zero reference maano: U = ∫pE sin θ dθ = −pE cos θ = −p⃗·E⃗. Max (+pE) at 180°, min (−pE) at 0°.",
    { set: "55-1-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8) & Ch. 2" }
  ),

  // Q110 [2024 • Set 55-5-1]
  sub(
    110, 3, 2024, "Easy", T_FLUX, S_FLUX,
    "(a) Define the term 'electric flux' and write its dimensions.\n(b) A plane surface, in shape of a square of side 1 cm is placed in an electric field E⃗ = (100 N/C) î such that the unit vector normal to the surface is given by n̂ = 0.8 î + 0.6 k̂. Find the electric flux through the surface.",
    "(a) Φ = ∫E⃗·dS⃗; dimensions = [M¹ L³ T⁻³ A⁻¹].\n(b) Φ = 8 × 10⁻³ N·m²/C (or 0.008 N·m²/C).",
    [
      "Dimensions: [E][A] = ([F]/[Q])[L²] = [MLT⁻² / AT][L²].",
      "Convert side 1 cm = 0.01 m ⇒ area A = 10⁻⁴ m²; take dot product E⃗·n̂ A.",
    ],
    "(a) Electric flux through a surface is the scalar surface integral of the electric field over that surface (measure of total field lines crossing the surface normally): Φ = ∫E⃗·dS⃗.\nDimensions: [Φ] = [F/q]·[A] = [MLT⁻² / (AT)]·[L²] = [M¹ L³ T⁻³ A⁻¹].\n(b) Side = 1 cm = 10⁻² m ⇒ area A = (10⁻²)² = 10⁻⁴ m². Area vector S⃗ = A n̂ = 10⁻⁴(0.8 î + 0.6 k̂) m².\nElectric flux: Φ = E⃗·S⃗ = (100 î)·[10⁻⁴(0.8 î + 0.6 k̂)] = 100 × 10⁻⁴ × 0.8 = 8 × 10⁻³ N·m²/C.",
    [
      "(a) Φ = ∫E⃗·dS⃗; [Φ] = [M L³ T⁻³ A⁻¹].",
      "(b) A = (0.01 m)² = 10⁻⁴ m².",
      "(b) Φ = E⃗·(A n̂) = (100 î)·10⁻⁴(0.8 î + 0.6 k̂) = 8 × 10⁻³ N·m²/C.",
    ],
    "Memory hook for [Φ]: M-L-3-T-(−3)-A-(−1); dot product drops k̂ cleanly!",
    "Dimensions: [M L³ T⁻³ A⁻¹]. Side 1 cm = 10⁻² m → A = 10⁻⁴ m². Dot product: 100 × 0.8 × 10⁻⁴ = 8×10⁻³ N·m²/C.",
    { set: "55-5-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.7)" }
  ),

  // Q111 [2021]
  sub(
    111, 3, 2021, "Medium", T_GAUSS_APP, S_SHEET,
    "(a) A uniformly charged large plane sheet has charge density σ = (1/18π) × 10⁻⁹ C/m². Find the electric field at point A which is 50 cm from the sheet.\n(b) Consider a straight line with three points P, Q and R, placed 50 cm from the charged sheet on the right side as shown in the figure. At which of these points, does the magnitude of the electric field due to the sheet remain the same as that at point A and why?",
    "(a) E = 1 N/C.\n(b) At point Q (and approximately P, Q, R if ideal infinite sheet; strictly point Q by exact symmetry for the finite 10 cm × 10 cm sheet).",
    [
      "Use 1/(4πε₀) = 9 × 10⁹ ⇒ 1/(2ε₀) = 2π × 9 × 10⁹ = 18π × 10⁹!",
    ],
    "(a) For a uniformly charged infinite/large plane sheet, E = σ / (2ε₀). Note that since 1/(4πε₀) = 9 × 10⁹ N·m²/C², we have 1/(2ε₀) = 18π × 10⁹ N·m²/C². Substituting σ = (1/18π) × 10⁻⁹ C/m²:\nE = (18π × 10⁹) × [(1/18π) × 10⁻⁹] = 1 N/C (directed normally outward from the sheet).\n(b) For an ideal infinite plane sheet, the electric field σ/(2ε₀) is uniform and independent of position, so P, Q, and R all have equal |E|. However, looking closely at the finite 10 cm × 10 cm sheet drawn (at distance 50 cm), edge effects make P and R slightly off-axis — **point Q** sits directly opposite point A on the central normal axis at the exact same perpendicular distance (50 cm), so |E_Q| = |E_A| by exact mirror symmetry! (Write both the infinite-sheet rule and point Q in boards.)",
    [
      "(a) 1/(2ε₀) = 2πk = 18π × 10⁹ N·m²/C².",
      "(a) E = σ/(2ε₀) = (1/18π × 10⁻⁹)(18π × 10⁹) = 1 N/C.",
      "(b) Strictly at point Q (symmetric mirror image of A at 50 cm on the normal axis); for an ideal infinite sheet, E is uniform at P, Q, and R alike.",
    ],
    "18π × 10⁹ cancels (1/18π) × 10⁻⁹ directly ⇒ E = 1 N/C!",
    "1/(2ε₀) = 18π × 10⁹ hota hai, toh σ se sidha cancel hokar E = 1 N/C aa gaya! (b) Exact symmetry se point Q pe same E hoga (ideal infinite sheet mein P, Q, R teeno pe).",
    {
      img: "c12-phy-ch01-q111-sheet-pqr",
      alt: "Vertical 10 cm by 10 cm plane sheet of charge density sigma with point A 50 cm left and vertical line P-Q-R 50 cm right",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.10)",
    }
  ),

  // Q112 [2021]
  sub(
    112, 3, 2021, "Easy", T_CHARGE, S_IND,
    "Two small identical conducting spheres carrying charge 10 μC and −20 μC when separated by a distance of r, experience a force F each. If they are brought in contact and then separated to a distance of r/2, what is the new force between them in terms of F?",
    "F′ = F/2 (repulsive)",
    [
      "After contact, each identical sphere gets (10 − 20)/2 = −5 μC.",
      "Compare q₁′q₂′/(r/2)² to |q₁q₂|/r².",
    ],
    "Initial force magnitude: F = k|(10 μC)(−20 μC)| / r² = 200k(μC)² / r² (attractive). When brought in contact, the identical conducting spheres share the net charge equally: q′ = (10 − 20)/2 = −5 μC each (both negative → now repulsive). Separated to r/2, the new force is:\nF′ = k(−5 μC)(−5 μC) / (r/2)² = [25k(μC)²] / (r²/4) = 100k(μC)² / r² = F/2 (repulsive).",
    [
      "Initial: F = k(10)(20)/r² = 200k/r² (attractive, in μC²).",
      "After contact: q′ = (10 − 20)/2 = −5 μC on each sphere (repulsive).",
      "At r/2: F′ = k(5)(5)/(r/2)² = 100k/r² = F/2 (repulsive).",
    ],
    "Initial product = 200; new product = 25 × 4 = 100 ⇒ F′ = 100/200 F = F/2 (repulsive).",
    "Touch karne pe dono pe −5 μC (repulsive). New = (5×5)/(1/2)² = 100 vs old 200 → F′ = F/2 (repulsive).",
    { ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.2 & 1.5)" }
  ),

  // Q113 [2020 • Set 55-2-1] — FIXED wrong diode graph + added 7 V shorted-capacitor OR SVG!
  sub(
    113, 3, 2020, "Medium", T_LINK, S_CAP_LINK,
    "Two small identical electric dipoles AB and CD, each of dipole moment p⃗, are kept at an angle of 120° to each other in an external electric field E⃗ pointing along the x-axis as shown in the figure. Find the\n(a) dipole moment of the arrangement, and\n(b) magnitude and direction of the net torque acting on it.\nOR\nIn the figure given below, find the\n(a) equivalent capacitance of the network between points A and B. Given: C₁ = C₅ = 8 μF, C₂ = C₃ = C₄ = 4 μF, battery = 7 V.\n(b) maximum charge supplied by the battery, and\n(c) total energy stored in the network.",
    "Main: (a) p_net = p (at 30° above +x axis); (b) τ = pE/2 along −z axis (−k̂, into the plane).\nOR: (a) C_eq = C₃ = 4 μF (since C₁, C₂ and C₄, C₅ are shorted out by bypass wires!); (b) Q = 28 μC; (c) U = 98 μJ (9.8 × 10⁻⁵ J).",
    [
      "Main: Exact same geometry as Q93! (Note: the source PDF mistakenly pasted a p–n diode I–V curve here.)",
      "OR: Trace the bypass wires carefully! Both (C₁, C₂) and (C₄, C₅) are SHORT-CIRCUITED — only C₃ remains connected across the 7 V battery!",
    ],
    "Main: Using the corrected dipole diagram (same as Q93), p⃗_AB points along +Y (+90°) and p⃗_CD points at −30° (120° apart).\n(a) Resultant dipole moment: p_net = √(p² + p² + 2p² cos 120°) = √(p² + p² − p²) = p, directed along the angle bisector at +30° above +X.\n(b) Net torque in E⃗ = E î: τ = p_net E sin 30° = pE/2, directed along −Z (−k̂, into the plane).\nOR: Look closely at the two bypass wires in the figure: one wire connects directly across the pair (C₁, C₂), shorting both out (zero potential difference across them), and the second wire connects directly across (C₄, C₅), shorting them out too! Thus only C₃ = 4 μF is active across the 7 V battery:\n(a) C_eq = C₃ = 4 μF.\n(b) Q_max = C_eq × V = 4 μF × 7 V = 28 μC.\n(c) Total energy stored: U = (1/2) C_eq V² = (1/2)(4 × 10⁻⁶)(7)² = 98 × 10⁻⁶ J = 98 μJ.",
    [
      "Main (a): p_net = √(p² + p² + 2p² cos 120°) = p (bisector at +30° above +x).",
      "Main (b): τ = pE sin 30° = pE/2 along −k̂ (into the plane).",
      "OR (a): Bypass wires short out (C₁, C₂) and (C₄, C₅) ⇒ C_eq = C₃ = 4 μF.",
      "OR (b): Q = CV = 4 × 7 = 28 μC. (c): U = (1/2)CV² = (1/2)(4)(49) = 98 μJ.",
    ],
    "OR trap alert: spot the zero-resistance short wires! C₁, C₂, C₄, C₅ vanish, leaving ONLY C₃ = 4 μF.",
    "Main: Exact Q93 (PDF ne galti se diode graph laga diya tha — yahan sahi diagram hai!). OR: Red bypass wires C₁,C₂ aur C₄,C₅ ko short kar deti hain → sirf C₃ = 4 μF bacha → Q = 28 μC, U = 98 μJ.",
    {
      set: "55-2-1",
      img: "c12-phy-ch01-q93-dipoles-120deg",
      alt: "Corrected diagram for Q113: two identical electric dipoles AB and CD at 120 degrees in external field along +X",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8) & Ch. 2 (Sec. 2.14)",
    }
  ),

  // Q114 [2020 • Set 55-2-2] — includes 5 V shorted-capacitor OR SVG!
  sub(
    114, 3, 2020, "Medium", T_LINK, S_CAP_LINK,
    "(a) Two electric field lines cannot cross each other. Also, they cannot form closed loops. Give reasons.\n(b) A particle of charge 2 μC and mass 1.6 g is moving with a velocity 4 î m/s. At t = 0 the particle enters in a region having an electric field (in N/C) E⃗ = 80 î + 60 ĵ. Find the velocity of the particle at t = 5 s.\nOR\nIn the figure given below, find the\n(a) equivalent capacitance of the network between points A and B. Given: C₁ = C₅ = 4 μF, C₂ = C₃ = C₄ = 2 μF, battery = 5 V.\n(b) maximum charge supplied by the battery, and\n(c) total energy stored in the network.",
    "Main (b): v⃗ = (4.5 î + 0.375 ĵ) m/s (speed ≈ 4.52 m/s).\nOR: (a) C_eq = C₃ = 2 μF; (b) Q = 10 μC; (c) U = 25 μJ.",
    [
      "Main (b): a⃗ = (q/m)E⃗ with q = 2×10⁻⁶ C, m = 1.6×10⁻³ kg; then v⃗ = u⃗ + a⃗t.",
      "OR: Both bypass wires short (C₁, C₂) and (C₄, C₅), leaving only C₃ = 2 μF across 5 V!",
    ],
    "Main (a): (1) Field lines never cross because an intersection would yield two tangents, meaning two distinct directions of E⃗ at one point — impossible. (2) Electrostatic field lines cannot form closed loops because the electrostatic field is conservative (∮E⃗·dl⃗ = 0).\n(b) Given q = 2 × 10⁻⁶ C, m = 1.6 g = 1.6 × 10⁻³ kg, u⃗ = 4 î m/s, E⃗ = (80 î + 60 ĵ) N/C, t = 5 s:\n• Acceleration a⃗ = (q/m)E⃗ = (2×10⁻⁶ / 1.6×10⁻³)(80 î + 60 ĵ) = (1.25 × 10⁻³)(80 î + 60 ĵ) = (0.10 î + 0.075 ĵ) m/s².\n• Velocity at t = 5 s: v⃗ = u⃗ + a⃗t = 4 î + 5(0.10 î + 0.075 ĵ) = (4.5 î + 0.375 ĵ) m/s.\nOR: Both (C₁, C₂) and (C₄, C₅) are short-circuited by bypass wires, so only C₃ = 2 μF is active across the 5 V battery:\n(a) C_eq = 2 μF.\n(b) Q_max = C_eq V = 2 μF × 5 V = 10 μC.\n(c) U = (1/2) C_eq V² = (1/2)(2 × 10⁻⁶)(25) = 25 μJ.",
    [
      "Main (a): No crossing (unique tangent/direction); no closed loops (conservative field, ∮E⃗·dl⃗ = 0).",
      "Main (b): a⃗ = (q/m)E⃗ = (1.25 × 10⁻³)(80 î + 60 ĵ) = (0.10 î + 0.075 ĵ) m/s².",
      "Main (b): v⃗ = u⃗ + a⃗t = 4 î + (0.5 î + 0.375 ĵ) = (4.5 î + 0.375 ĵ) m/s.",
      "OR: Shorted pairs drop out ⇒ C_eq = C₃ = 2 μF, Q = 10 μC, U = 25 μJ.",
    ],
    "Main: qt/m = 10⁻⁵ / (1.6×10⁻³) = 1/160 ⇒ Δv = (80î + 60ĵ)/160 = 0.5î + 0.375ĵ! OR: only C₃ = 2 μF active.",
    "Main (b): a⃗ = (q/m)E⃗ = 0.1î + 0.075ĵ → t = 5 s pe v⃗ = 4.5î + 0.375ĵ m/s. OR: bypass wires C₁,C₂ aur C₄,C₅ short kar deti hain → sirf C₃ = 2 μF → Q = 10 μC, U = 25 μJ.",
    {
      set: "55-2-2",
      img: "c12-phy-ch01-q114-cap-network-5v",
      alt: "Capacitor network with shorted C1, C2 and C4, C5 around C3 connected to a 5 V battery",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.6) & Ch. 2 (Sec. 2.14)",
    }
  ),

  // Q115 [2020 • Set 55-4-1]
  sub(
    115, 3, 2020, "Medium", T_GAUSS_APP, S_SHELL,
    "A hollow conducting sphere of inner radius r₁ and outer radius r₂ has a charge Q on its surface. A point charge −q is also placed at the centre of the sphere.\n(a) What is the surface charge density on the (i) inner and (ii) outer surface of the sphere?\n(b) Use Gauss's law of electrostatics to obtain the expression for the electric field at a point lying outside the sphere.\nOR\n(a) An infinitely long thin straight wire has a uniform linear charge density λ. Obtain the expression for the electric field E at a point lying at a distance x from the wire, using Gauss's law.\n(b) Show graphically the variation of this electric field E as a function of distance x from the wire.",
    "Main: (a)(i) σ_inner = +q/(4πr₁²); (a)(ii) σ_outer = (Q − q)/(4πr₂²); (b) E = (Q − q)/(4πε₀r²) for r > r₂.\nOR: (a) E = λ/(2πε₀x); (b) Hyperbolic decay curve E ∝ 1/x.",
    [
      "Main: −q at centre induces +q on inner wall; conservation keeps (Q − q) on outer wall!",
      "OR: Coaxial Gaussian cylinder of radius x, length l ⇒ E(2πxl) = λl/ε₀.",
    ],
    "Main: (a) By Gauss's law applied inside the conducting wall (r₁ < r < r₂), E = 0 ⇒ q_enc = 0 ⇒ q_inner + (−q) = 0 ⇒ q_inner = +q. So (i) σ_inner = +q/(4πr₁²). By conservation of charge on the shell (net charge Q), q_outer = Q − q_inner = Q − q. So (ii) σ_outer = (Q − q)/(4πr₂²).\n(b) Taking a concentric Gaussian sphere of radius r > r₂ enclosing net charge Q − q: E(4πr²) = (Q − q)/ε₀ ⇒ E = (Q − q)/(4πε₀r²).\nOR: (a) Using a coaxial Gaussian cylinder of radius x and length l: flat caps give 0 flux; curved surface gives E(2πxl) = λl/ε₀ ⇒ E = λ/(2πε₀x). (b) Graph shows smooth inverse hyperbolic decay E ∝ 1/x (approaching 0 as x → ∞).",
    [
      "Main (a): Inside wall E = 0 ⇒ q_inner = +q ⇒ σ₁ = +q/(4πr₁²); q_outer = Q − q ⇒ σ₂ = (Q − q)/(4πr₂²).",
      "Main (b): Gaussian sphere (r > r₂): E(4πr²) = (Q − q)/ε₀ ⇒ E = (Q − q)/(4πε₀r²).",
      "OR (a): E(2πxl) = λl/ε₀ ⇒ E = λ/(2πε₀x). (b): Plot hyperbola E ∝ 1/x.",
    ],
    "Watch the minus sign: −q at centre induces +q inside and leaves (Q − q) outside!",
    "Main: Centre pe −q hai toh inner pe +q/(4πr₁²) aur outer pe (Q−q)/(4πr₂²). Bahar E = (Q−q)/(4πε₀r²). OR: E = λ/(2πε₀x), graph hyperbola.",
    {
      set: "55-4-1",
      img: "c12-phy-ch01-wire-e-vs-r",
      alt: "Hyperbolic curve showing electric field E varying inversely with distance r from an infinitely long straight line charge",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.10)",
    }
  ),

  // Q116 [2019 • Set 55-1-3]
  sub(
    116, 3, 2019, "Easy", T_DIPOLE, S_DIP_E,
    "Derive an expression for the electric field due to a dipole of dipole moment p⃗ at a point on its perpendicular bisector.",
    "E_eq = (1/4πε₀) [p / (r² + a²)³/²] directed antiparallel to p⃗. For a short dipole (r ≫ a): E_eq = −(1/4πε₀)(p/r³) p̂.",
    [
      "Both +q and −q are at distance √(r² + a²) from equatorial point P.",
      "Vertical components (E sin θ) cancel; horizontal components (2E cos θ) add opposite to p⃗!",
    ],
    "Consider an electric dipole (−q, +q separated by 2a) and a point P on its perpendicular bisector at distance r from centre O. Distance from each charge to P is √(r² + a²), so |E⃗₊| = |E⃗₋| = kq / (r² + a²). Resolving each field parallel and perpendicular to the dipole axis: the perpendicular components cancel, while the parallel components both point opposite to p⃗ (from +q toward −q) and add up:\nE_eq = 2E₊ cos θ = 2 [kq / (r² + a²)] × [a / √(r² + a²)] = (1/4πε₀) [p / (r² + a²)³/²], since p = 2qa.\nVectorially, E⃗_eq = −(1/4πε₀) [p⃗ / (r² + a²)³/²]. For r ≫ a, E_eq = (1/4πε₀)(p/r³) antiparallel to p⃗.",
    [
      "Distance from each charge to equatorial point P: √(r² + a²).",
      "Magnitudes equal: E₊ = E₋ = kq/(r² + a²).",
      "Vertical components cancel; horizontal components add antiparallel to p⃗: E_eq = 2E₊ cos θ.",
      "Substitute cos θ = a/√(r² + a²) and p = 2qa ⇒ E_eq = (1/4πε₀)[p/(r² + a²)³/²] (≈ kp/r³ for r ≫ a).",
    ],
    "cos θ = a/√(r²+a²) bumps power in denominator from 1 to 3/2, directed OPPOSITE to p⃗!",
    "Vertical parts cancel, horizontal 2E cos θ judte hain (−p⃗ ki taraf) → E_eq = kp/(r²+a²)³/²; short dipole ke liye kp/r³.",
    { set: "55-1-3", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8)" }
  ),

  // Q117 [2019 • Set 55-2-1]
  sub(
    117, 3, 2019, "Medium", T_GAUSS_APP, S_SHEET,
    "Two large charged plane sheets of charge densities σ and −2σ C/m² are arranged vertically with a separation of d between them. Deduce expressions for the electric field at points (i) to the left of the first sheet, (ii) to the right of the second sheet, and (iii) between the two sheets.\nOR\nA spherical conducting shell of inner radius r₁ and outer radius r₂ has a charge Q.\n(a) A charge q is placed at the centre of the shell. Find out the surface charge density on the inner and outer surfaces of the shell.\n(b) Is the electric field inside a cavity (with no charge) zero; independent of the fact whether the shell is spherical or not? Explain.",
    "Main: (i) Left of first sheet: E = σ/(2ε₀) rightward; (ii) Right of second sheet: E = σ/(2ε₀) leftward; (iii) Between sheets: E = 3σ/(2ε₀) rightward.\nOR: (a) σ_inner = −q/(4πr₁²), σ_outer = (Q + q)/(4πr₂²). (b) YES — independent of shape (by electrostatic shielding and ∮E⃗·dl⃗ = 0).",
    [
      "Main: Write E₁ = σ/(2ε₀) away from sheet 1 and E₂ = 2σ/(2ε₀) = σ/ε₀ toward sheet 2 in all 3 regions!",
      "OR (b): Apply Gauss's law inside conductor wall + zero circulation ∮E⃗·dl⃗ = 0 across any cavity loop.",
    ],
    "Main: Let rightward be +î. Sheet 1 (+σ) gives E₁ = σ/(2ε₀) away from it; Sheet 2 (−2σ) gives E₂ = 2σ/(2ε₀) = σ/ε₀ toward it:\n(i) Left of sheet 1: E⃗_I = −σ/(2ε₀) î + σ/ε₀ î = +σ/(2ε₀) î (magnitude σ/(2ε₀) toward right).\n(ii) Right of sheet 2: E⃗_III = +σ/(2ε₀) î − σ/ε₀ î = −σ/(2ε₀) î (magnitude σ/(2ε₀) toward left).\n(iii) Between sheets: E⃗_II = +σ/(2ε₀) î + σ/ε₀ î = +3σ/(2ε₀) î (magnitude 3σ/(2ε₀) toward right).\nOR: (a) Inner surface carries induced charge −q ⇒ σ_inner = −q/(4πr₁²); outer surface carries Q + q ⇒ σ_outer = (Q + q)/(4πr₂²).\n(b) Yes. For any charge-free cavity of arbitrary shape inside a conductor, a Gaussian surface in the conductor wall gives q_enc = 0; furthermore, if any field line existed inside the cavity, it would start and end on the same equipotential conductor wall, giving a non-zero line integral ∮E⃗·dl⃗ ≠ 0 along a closed loop completed through the conductor (where E = 0) — contradicting conservativeness of the electrostatic field. Hence E = 0 inside regardless of shape.",
    [
      "Main: Sheet 1 (+σ) contributes σ/(2ε₀); Sheet 2 (−2σ) contributes σ/ε₀ toward itself.",
      "(i) Left: +σ/ε₀ − σ/(2ε₀) = σ/(2ε₀) rightward. (ii) Right: σ/(2ε₀) − σ/ε₀ = −σ/(2ε₀) leftward. (iii) Between: σ/(2ε₀) + σ/ε₀ = 3σ/(2ε₀) rightward.",
      "OR (a): σ₁ = −q/(4πr₁²), σ₂ = (Q + q)/(4πr₂²).",
      "OR (b): Yes — closed loop through cavity + conductor contradicts ∮E⃗·dl⃗ = 0 if E ≠ 0, independent of shape.",
    ],
    "Superposition table with +î right: I = +σ/2ε₀, II = +3σ/2ε₀, III = −σ/2ε₀.",
    "Sheet 1 (+σ) gives σ/2ε₀, Sheet 2 (−2σ) gives σ/ε₀ apni taraf: Left = σ/2ε₀ (right), Middle = 3σ/2ε₀ (right), Right = σ/2ε₀ (left).",
    { set: "55-2-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.10)" }
  ),

  // Q118 [2018]
  sub(
    118, 3, 2018, "Hard", T_COULOMB, S_COUL_N,
    "Four point charges Q, q, Q and q are placed at the corners of a square of side 'a' as shown in the figure. Find the\n(a) resultant electric force on a charge Q, and\n(b) potential energy of this system.",
    "(a) F_net = [kQ/a²](Q/2 + √2 q) = [Q/(4πε₀a²)][Q/2 + √2 q] along the outward diagonal.\n(b) U = [k/a](Q²/√2 + q²/√2 + 4Qq) = (1/4πε₀a)[4Qq + (Q² + q²)/√2].",
    [
      "Diagonal length = a√2. Combine the two perpendicular adjacent forces (kqQ/a²) along the diagonal first → √2 kqQ/a²!",
      "For potential energy of 4 charges, sum ALL C(4,2) = 6 pairs: 4 side pairs (a) + 2 diagonal pairs (a√2).",
    ],
    "(a) Take the bottom-right charge Q as target. It experiences three repulsive forces (assuming like signs):\n• From the two adjacent q charges (side a, perpendicular to each other): F₁ = F₂ = kQq/a², whose resultant points along the outward diagonal with magnitude F₁₂ = √(F₁² + F₂²) = √2 kQq/a².\n• From the diagonally opposite Q (distance a√2): F₃ = kQ²/(a√2)² = kQ²/(2a²), also along the same outward diagonal.\nAdding collinearly: F_net = (1/4πε₀a²)(√2 Qq + Q²/2).\n(b) There are 6 unique charge pairs: four adjacent edges (length a, each Qq) and two diagonals (length a√2, pairs QQ and qq):\nU = 4(kQq/a) + kQ²/(a√2) + kq²/(a√2) = (1/4πε₀a)[4Qq + (Q² + q²)/√2].",
    [
      "Two perpendicular q forces on Q combine diagonally: F₁₂ = √2 kQq/a².",
      "Opposite Q force along same diagonal: F₃ = kQ²/(2a²).",
      "(a) F_net = (1/4πε₀a²)(Q²/2 + √2 Qq).",
      "(b) Sum 6 pairs (4 side Qq + 1 diag QQ + 1 diag qq): U = (1/4πε₀a)[4Qq + (Q² + q²)/√2].",
    ],
    "4 charges ⇒ 6 PE pairs! Always count 4(side) + 2(diagonal) so you never miss a pair.",
    "(a) Do q ke 90° forces = √2 kQq/a² diagonal pe, aur opposite Q ka force kQ²/(2a²) → dono jod do! (b) 4 charges = 6 pairs (4 edges Qq + 2 diagonals QQ, qq).",
    {
      img: "c12-phy-ch01-q118-square-charges",
      alt: "Square of side a with charges Q at opposite corners and q at the other two corners",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.5) & Ch. 2 (Sec. 2.7)",
    }
  ),

  // Q119 [2018]
  sub(
    119, 3, 2018, "Hard", T_COULOMB, S_COUL_N,
    "(a) Three point charges q, −4q and 2q are placed at the vertices of an equilateral triangle ABC of side 'l' as shown in the figure. Obtain the expression for the magnitude of the resultant electric force acting on the charge q.\n(b) Find out the amount of the work done to separate the charges at infinite distance.",
    "(a) F_net = (2√3 kq²)/l² = (√3 q²)/(2πε₀l²).\n(b) W_ext = +10kq²/l = (5q²)/(2πε₀l).",
    [
      "Forces on +q at A: F_AB = 4kq²/l² (attractive, toward B) and F_AC = 2kq²/l² (repulsive, away from C); angle between them is 120°!",
      "Work to separate to ∞ is W_ext = U_∞ − Uᵢ = −Uᵢ (sum all 3 pairs: q(−4q), (−4q)(2q), (2q)(q)).",
    ],
    "(a) On charge q at vertex A of equilateral triangle ABC (side l):\n• Force due to −4q at B (attractive, along AB): F₁ = 4kq²/l².\n• Force due to +2q at C (repulsive, along CA extended): F₂ = 2kq²/l².\nThe angle between F⃗₁ and F⃗₂ is 180° − 60° = 120° (cos 120° = −1/2).\nF_net = √(F₁² + F₂² + 2F₁F₂ cos 120°) = (kq²/l²)√(16 + 4 − 8) = (kq²/l²)√12 = (2√3 kq²)/l² = (√3 q²)/(2πε₀l²).\n(b) Electrostatic potential energy of the system:\nUᵢ = (k/l)[(q)(−4q) + (−4q)(2q) + (2q)(q)] = (k/l)(−4q² − 8q² + 2q²) = −10kq²/l.\nWork done by external agent to separate charges to infinity (U_∞ = 0):\nW_ext = U_∞ − Uᵢ = 0 − (−10kq²/l) = +10kq²/l = 5q²/(2πε₀l).",
    [
      "F₁ = 4kq²/l² (toward B); F₂ = 2kq²/l² (away from C); angle θ = 120°.",
      "(a) F_net = (kq²/l²)√(4² + 2² + 2(4)(2)(−1/2)) = (kq²/l²)√12 = 2√3 kq²/l².",
      "(b) Uᵢ = (k/l)(−4 − 8 + 2)q² = −10kq²/l ⇒ W_ext = −Uᵢ = +10kq²/l.",
    ],
    "Angle between one attraction & one repulsion in equilateral triangle is 120° → √(16+4−8) = √12 = 2√3!",
    "(a) F₁ = 4, F₂ = 2 at 120° ⇒ √(16+4−8) = 2√3 kq²/l². (b) U = (−4−8+2)kq²/l = −10kq²/l ⇒ alag karne ka work = +10kq²/l.",
    {
      img: "c12-phy-ch01-q119-triangle-charges",
      alt: "Equilateral triangle ABC of side l with q at A, -4q at B, and 2q at C",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.5) & Ch. 2 (Sec. 2.7)",
    }
  ),

  // Q120 [2018] — Official CBSE 2018 OR-combined version of Q118 & Q119
  sub(
    120, 3, 2018, "Hard", T_COULOMB, S_COUL_N,
    "Four point charges Q, q, Q and q are placed at the corners of a square of side 'a' as shown in the figure. Find the\n(a) resultant electric force on a charge Q, and\n(b) potential energy of this system.\nOR\n(a) Three point charges q, −4q and 2q are placed at the vertices of an equilateral triangle ABC of side 'l' as shown in the figure. Obtain the expression for the magnitude of the resultant electric force acting on the charge q.\n(b) Find out the amount of the work done to separate the charges at infinite distance.",
    "Main: (a) F_net = (1/4πε₀a²)(Q²/2 + √2 Qq); (b) U = (1/4πε₀a)[4Qq + (Q² + q²)/√2].\nOR: (a) F_net = 2√3 kq²/l² = √3 q²/(2πε₀l²); (b) W_ext = +10kq²/l = 5q²/(2πε₀l).",
    [
      "Main: Square diagonal superposition + 6 potential-energy pairs.",
      "OR: Triangle 120° vector sum + W_ext = −Uᵢ.",
    ],
    "Main (Square): On corner Q, the two adjacent q charges produce √2 kQq/a² along the outward diagonal, and the opposite Q charge adds kQ²/(2a²) along the same diagonal, giving F_net = (1/4πε₀a²)(Q²/2 + √2 Qq). Summing all 6 pairs (4 side Qq + diagonal QQ + diagonal qq) gives U = (1/4πε₀a)[4Qq + (Q² + q²)/√2].\nOR (Triangle): On q at A, F₁ = 4kq²/l² (toward B) and F₂ = 2kq²/l² (away from C) at 120° give F_net = (kq²/l²)√(16 + 4 − 8) = 2√3 kq²/l². Potential energy Uᵢ = (k/l)(−4 − 8 + 2)q² = −10kq²/l, so work to separate to infinity is W_ext = −Uᵢ = +10kq²/l = 5q²/(2πε₀l).",
    [
      "Main (a): F_net = (1/4πε₀a²)(Q²/2 + √2 Qq).",
      "Main (b): U = (1/4πε₀a)[4Qq + (Q² + q²)/√2].",
      "OR (a): F_net = (kq²/l²)√12 = 2√3 kq²/l².",
      "OR (b): W_ext = 0 − (−10kq²/l) = +10kq²/l.",
    ],
    "Combined CBSE 2018 pair: same solution as Q118 (Main) and Q119 (OR).",
    "Yeh CBSE 2018 ka combined OR version hai (Main = Q118, OR = Q119) — dono exact verified answers upar diye hain.",
    {
      img: "c12-phy-ch01-q118-square-charges",
      alt: "Square of side a with Q, q, Q, q charges at its corners",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.5) & Ch. 2 (Sec. 2.7)",
    }
  ),

  // Q121 [2017]
  sub(
    121, 3, 2017, "Easy", T_DIPOLE, S_DIP_E,
    "(i) Derive the expression for electric field at a point on the equatorial line of an electric dipole.\n(ii) Depict the orientation of the dipole in (i) stable, (ii) unstable equilibrium in a uniform electric field.",
    "(i) E_eq = (1/4πε₀)[p/(r² + a²)³/²] antiparallel to p⃗ (≈ kp/r³ for r ≫ a).\n(ii) Stable: p⃗ ∥ E⃗ (θ = 0°, U = −pE); Unstable: p⃗ antiparallel to E⃗ (θ = 180°, U = +pE).",
    ["Combine horizontal components 2E cos θ opposite to p⃗; sketch θ = 0° and θ = 180° dipole arrows."],
    "(i) For point P on the equatorial line at distance r from the centre of dipole (−q, +q; separation 2a), each charge lies at √(r² + a²), giving |E⃗₊| = |E⃗₋| = kq/(r² + a²). Vertical components cancel; horizontal components both point antiparallel to p⃗ and add: E_eq = 2[kq/(r² + a²)] · [a/√(r² + a²)] = (1/4πε₀)[p/(r² + a²)³/²] (short dipole: kp/r³).\n(ii) Stable equilibrium: dipole aligned parallel to uniform E⃗ (θ = 0°, −q on left, +q on right, U = −pE min). Unstable equilibrium: dipole aligned antiparallel to E⃗ (θ = 180°, +q on left, −q on right, U = +pE max).",
    [
      "(i) E_eq = 2E₊ cos θ = (1/4πε₀)[p/(r² + a²)³/²] antiparallel to p⃗.",
      "(i) For r ≫ a: E_eq ≈ (1/4πε₀)(p/r³).",
      "(ii) Draw uniform horizontal E⃗ lines: stable θ = 0° (p⃗ ∥ E⃗), unstable θ = 180° (p⃗ antiparallel to E⃗).",
    ],
    "Equatorial = kp/(r²+a²)³/² opposite p⃗; stable = 0°, unstable = 180°.",
    "(i) E_eq = kp/(r²+a²)³/² (−p⃗ direction). (ii) Stable mein p⃗ ∥ E⃗ (0°), unstable mein opposite (180°).",
    {
      img: "c12-phy-ch01-q79-dipole-equilibrium",
      alt: "Dipole in stable equilibrium (0 deg) and unstable equilibrium (180 deg) in uniform electric field",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8)",
    }
  ),

  // Q122 [2017]
  sub(
    122, 3, 2017, "Easy", T_DIPOLE, S_DIP_T,
    "(i) Obtain the expression for the torque τ⃗ experienced by an electric dipole of dipole moment p⃗ in a uniform electric field E⃗.\n(ii) What will happen if the field were not uniform?",
    "(i) τ⃗ = p⃗ × E⃗ (magnitude τ = pE sin θ).\n(ii) In a non-uniform field, the forces on +q and −q are unequal, so the dipole experiences a NET TRANSLATIONAL FORCE (linear acceleration) in addition to torque (unless p⃗ is exactly parallel/antiparallel to E⃗, in which case τ = 0 and only net force acts).",
    ["Couple arm = 2a sin θ; in non-uniform field, E₊ ≠ E₋ so F_net ≠ 0."],
    "(i) Charges +q and −q separated by 2a experience +qE⃗ and −qE⃗ in uniform E⃗. Net force = 0, but the perpendicular arm between lines of action is 2a sin θ, producing torque τ = qE(2a sin θ) = pE sin θ, or τ⃗ = p⃗ × E⃗.\n(ii) In a non-uniform electric field, |E⃗₊| ≠ |E⃗₋|, so forces +qE⃗₊ and −qE⃗₋ no longer cancel. Consequently, the dipole experiences a net translational force F⃗_net ≠ 0 along with a torque τ⃗ (note: if p⃗ is parallel/antiparallel to the field line, torque vanishes and the dipole undergoes pure translation toward higher or lower field intensity respectively).",
    [
      "(i) τ = (qE)(2a sin θ) = pE sin θ ⇒ τ⃗ = p⃗ × E⃗.",
      "(ii) Non-uniform field: F_net ≠ 0 (translation) + generally τ ≠ 0 (rotation).",
    ],
    "Uniform E → pure rotation (F = 0). Non-uniform E → force + rotation!",
    "(i) τ⃗ = p⃗ × E⃗. (ii) Non-uniform field mein +q aur −q pe alag forces lagti hain → net force + torque dono (agar p⃗ ∥ E⃗ ho toh sirf force).",
    { ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8)" }
  ),

  // Q123 [2017]
  sub(
    123, 3, 2017, "Medium", T_GAUSS_APP, S_WIRE,
    "A long charged cylinder of linear charge density +λ₁ is surrounded by a hollow coaxial conducting cylinder of linear charge density −λ₂. Use Gauss's law to obtain expressions for the electric field at a point (i) in the space between the cylinders, and (ii) outside the larger cylinder.",
    "(i) Between cylinders: E = λ₁ / (2πε₀r) radially outward.\n(ii) Outside larger cylinder: E = (λ₁ − λ₂) / (2πε₀r) radially outward (if λ₁ > λ₂; inward if λ₂ > λ₁).",
    [
      "Draw a coaxial Gaussian cylinder of radius r and length l in each region.",
      "Region (i) encloses +λ₁l; Region (ii) encloses (+λ₁ − λ₂)l.",
    ],
    "Construct a coaxial cylindrical Gaussian surface of radius r and length l. Flat circular ends give zero flux (E⃗ ⊥ dS⃗), and curved surface gives Φ = E(2πrl).\n(i) Space between the two cylinders (r₁ < r < r₂): only the inner cylinder is enclosed, so q_enc = +λ₁l. By Gauss's law: E(2πrl) = λ₁l/ε₀ ⇒ E = λ₁ / (2πε₀r) radially outward.\n(ii) Outside the larger cylinder (r > r₂): both cylinders are enclosed, so q_enc = (+λ₁ − λ₂)l. By Gauss's law: E(2πrl) = (λ₁ − λ₂)l/ε₀ ⇒ E = (λ₁ − λ₂) / (2πε₀r).",
    [
      "Coaxial Gaussian cylinder (radius r, length l): Φ = E(2πrl).",
      "(i) Between cylinders: q_enc = λ₁l ⇒ E = λ₁/(2πε₀r) outward.",
      "(ii) Outside both: q_enc = (λ₁ − λ₂)l ⇒ E = (λ₁ − λ₂)/(2πε₀r).",
    ],
    "Just plug q_enc/l = λ₁ (between) and λ₁ − λ₂ (outside) into λ/(2πε₀r)!",
    "(i) Beech mein sirf +λ₁ enclosed → E = λ₁/(2πε₀r). (ii) Bahar dono enclosed → E = (λ₁ − λ₂)/(2πε₀r).",
    { ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.10)" }
  ),

  // Q124 [2017]
  sub(
    124, 3, 2017, "Easy", T_GAUSS_APP, S_WIRE,
    "Define electric flux. Write its SI unit.\nUsing Gauss's law, deduce an expression for electric field intensity due to an infinitely long straight uniformly charged wire.",
    "Φ = ∫E⃗·dS⃗; SI unit: N·m²/C (or V·m).\nElectric field: E = λ / (2πε₀r) radially outward for +λ.",
    ["Define flux + unit, then apply Gauss's law to a coaxial cylinder of radius r, length l."],
    "Electric flux (Φ) is the total number of electric field lines crossing a surface normally: Φ = ∫E⃗·dS⃗. It is a scalar quantity with SI unit N·m² C⁻¹ (or V·m).\nDerivation for infinite wire (linear charge density λ): Take a coaxial cylindrical Gaussian surface of radius r and length l. Flat end-caps give zero flux (E⃗ ⊥ dS⃗). Curved surface flux is E(2πrl), enclosing charge q_enc = λl. By Gauss's law: E(2πrl) = λl/ε₀ ⇒ E = λ / (2πε₀r).",
    [
      "Flux definition: Φ = ∫E⃗·dS⃗; SI unit: N·m²/C (V·m).",
      "Coaxial cylinder (r, l): flat-cap flux = 0; curved flux = E(2πrl).",
      "q_enc = λl ⇒ E(2πrl) = λl/ε₀ ⇒ E = λ/(2πε₀r).",
    ],
    "Same classic derivation as Q78 + flux definition.",
    "Flux Φ = ∫E⃗·dS⃗ (N·m²/C). Coaxial cylinder pe Gauss law lagao: E(2πrl) = λl/ε₀ ⇒ E = λ/(2πε₀r).",
    { ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.7 & 1.10)" }
  ),

  // Q125 [2017]
  sub(
    125, 3, 2017, "Easy", T_GAUSS_APP, S_SHEET,
    "Using Gauss's law in electrostatics, deduce an expression for electric field intensity due to a uniformly charged infinite plane sheet. If another identical sheet is placed parallel to it, show that there is no electric field in the region between the two sheets.",
    "Single sheet: E = σ/(2ε₀). Between two identical (+σ, +σ) parallel sheets: E_net = σ/(2ε₀) − σ/(2ε₀) = 0.",
    ["Derive E = σ/(2ε₀) using a pillbox, then subtract the opposing fields between two identical sheets."],
    "Take a cylindrical Gaussian pillbox of cap area A piercing a uniformly charged infinite sheet (surface charge density σ). Curved-wall flux is 0; both flat caps add: Φ = EA + EA = 2EA. Enclosed charge is q_enc = σA. By Gauss's law: 2EA = σA/ε₀ ⇒ E = σ/(2ε₀).\nIf a second identical sheet (also +σ) is held parallel to the first: at any point between them, sheet 1 creates field σ/(2ε₀) rightward (away from sheet 1) while sheet 2 creates field σ/(2ε₀) leftward (away from sheet 2). Being equal and opposite, E_net = σ/(2ε₀) − σ/(2ε₀) = 0.",
    [
      "Pillbox flux: 2EA = σA/ε₀ ⇒ E = σ/(2ε₀).",
      "Two identical (+σ) sheets: fields in middle point oppositely (+σ/2ε₀ î and −σ/2ε₀ î).",
      "E_between = σ/(2ε₀) − σ/(2ε₀) = 0.",
    ],
    "Identical sheets (+σ, +σ) cancel in the middle (0) and add outside (σ/ε₀).",
    "Pillbox se E = σ/(2ε₀). Do same (+σ) sheets ke beech dono fields opposite hoti hain → net E = 0.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.10)" }
  ),

  // Q126 [2016]
  sub(
    126, 3, 2016, "Medium", T_GAUSS_APP, S_SHELL,
    "A thin metallic spherical shell of radius R carries a charge Q on its surface. A point charge Q/2 is placed at the centre C and another charge +2Q is placed outside the shell at A at a distance x from the centre as shown in the figure.\n(i) Find the electric flux through the shell.\n(ii) State the law used.\n(iii) Find the force on the charges at the centre C of the shell and at the point A.",
    "(i) Φ = Q / (2ε₀).\n(ii) Gauss's law in electrostatics.\n(iii) Force on Q/2 at C = 0; Force on +2Q at A = (1/4πε₀)(3Q²/x²) radially away from the shell.",
    [
      "(i) Only the charge INSIDE the shell (Q/2) enters Gauss's law!",
      "(iii) Shell shields C from external +2Q (F_C = 0); outside at A, total shell charge is Q + Q/2 = 3Q/2!",
    ],
    "(i) The charge strictly enclosed inside the spherical shell is Q/2 (surface charge Q and outside charge +2Q do not contribute to enclosed interior charge). Therefore Φ = (Q/2) / ε₀ = Q/(2ε₀).\n(ii) Gauss's law in electrostatics: the total outward electric flux through any closed surface equals 1/ε₀ times the net charge enclosed by it.\n(iii) • At centre C: the metallic shell electrostatically shields its interior from external charge +2Q, and the symmetric charge distribution on the shell exerts zero net force at the centre ⇒ F_C = 0.\n• At point A (distance x > R): the charge Q/2 at C induces −Q/2 on the inner wall and +Q/2 on the outer wall, making total outer surface charge Q + Q/2 = 3Q/2. By the shell theorem, this acts as a point charge 3Q/2 at C, so force on +2Q at A is F_A = (1/4πε₀)[(3Q/2)(2Q)/x²] = (1/4πε₀)(3Q²/x²) = 3Q²/(4πε₀x²) (repulsive, away from C).",
    [
      "(i) q_enc inside shell = Q/2 ⇒ Φ = Q / (2ε₀).",
      "(ii) Gauss's law: ∮E⃗·dS⃗ = q_enc / ε₀.",
      "(iii) Force at C = 0 (electrostatic shielding & symmetry).",
      "(iii) Total outer charge = Q + Q/2 = 3Q/2 ⇒ F_A = k(3Q/2)(2Q)/x² = 3Q²/(4πε₀x²).",
    ],
    "Note: (3Q/2) × (2Q) = 3Q² → F_A = 3Q²/(4πε₀x²), NOT 2Q²!",
    "(i) Andar sirf Q/2 hai → Φ = Q/(2ε₀). (ii) Gauss law. (iii) C pe force = 0 (shielding). Outer pe total charge Q + Q/2 = 3Q/2 → A (+2Q) pe force = k(3Q/2)(2Q)/x² = 3kQ²/x².",
    {
      img: "c12-phy-ch01-q126-shell-q-half",
      alt: "Metallic spherical shell carrying Q with charge Q/2 at centre C and external charge +2Q at A distance x",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.9 & 1.10)",
    }
  ),

  // Q127 [2016]
  sub(
    127, 3, 2016, "Easy", T_GAUSS_APP, S_SHELL,
    "Find the electric field intensity due to a uniformly charged spherical shell at a point (i) outside the shell and (ii) inside the shell. Plot the graph of electric field with distance from the centre of the shell.",
    "(i) Outside (r > R): E = Q/(4πε₀r²).\n(ii) Inside (r < R): E = 0.\nGraph: zero from 0 to R, discontinuous jump to σ/ε₀ = Q/(4πε₀R²) at r = R, then 1/r² decay for r > R.",
    ["Draw concentric Gaussian spheres of radius r > R (q_enc = Q) and r < R (q_enc = 0)."],
    "Let a thin spherical shell of radius R carry uniform charge Q (surface density σ = Q/4πR²).\n(i) Outside (r > R): Take a concentric Gaussian sphere of radius r enclosing total charge Q. By symmetry, E(4πr²) = Q/ε₀ ⇒ E = Q/(4πε₀r²).\n(ii) Inside (r < R): Take a concentric Gaussian sphere of radius r < R. Since all charge sits on the surface, q_enc = 0 ⇒ E(4πr²) = 0 ⇒ E = 0.\nGraph: Flat line E = 0 for 0 ≤ r < R, sharp vertical rise at r = R to E_max = σ/ε₀ = Q/(4πε₀R²), and smooth 1/r² decay for r > R.",
    [
      "(i) r > R: E(4πr²) = Q/ε₀ ⇒ E = Q/(4πε₀r²).",
      "(ii) r < R: q_enc = 0 ⇒ E = 0.",
      "Graph: 0 inside R, jump to σ/ε₀ at R, 1/r² curve outside.",
    ],
    "Classic NCERT shell derivation + graph: 0 → spike at R → 1/r²!",
    "Bahar (r > R): E = kQ/r². Andar (r < R): E = 0. Graph: R tak zero, R pe jump, phir 1/r² decay.",
    {
      img: "c12-phy-ch01-q127-shell-e-vs-r",
      alt: "Electric field E versus distance r from centre of uniformly charged thin spherical shell",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.10)",
    }
  ),

  // Q128 [2016]
  sub(
    128, 3, 2016, "Easy", T_DIPOLE, S_DIP_E,
    "Derive an expression for the electric field intensity at a point on the equatorial line of an electric dipole of dipole moment P⃗ and length 2a. What is the direction of this field?",
    "E_eq = (1/4πε₀)[P / (r² + a²)³/²] (for r ≫ a: kP/r³); directed antiparallel to the dipole moment P⃗ (i.e., from +q toward −q).",
    ["Add horizontal components 2E₊ cos θ; remember direction is opposite to P⃗."],
    "At a point P on the perpendicular bisector at distance r from the midpoint of dipole (−q, +q; separation 2a), each charge is at distance √(r² + a²), so E₊ = E₋ = kq/(r² + a²). Vertical components cancel while horizontal components add antiparallel to P⃗: E_eq = 2E₊ cos θ = 2[kq/(r² + a²)][a/√(r² + a²)] = (1/4πε₀)[P/(r² + a²)³/²] (with P = 2qa). For r ≫ a, E_eq = (1/4πε₀)(P/r³). Direction: opposite (antiparallel) to dipole moment vector P⃗.",
    [
      "E₊ = E₋ = kq/(r² + a²); vertical parts cancel.",
      "E_eq = 2E₊ cos θ = (1/4πε₀)[P/(r² + a²)³/²].",
      "Direction: antiparallel to P⃗ (from +q toward −q).",
    ],
    "Always state direction explicitly: OPPOSITE to P⃗!",
    "E_eq = kP/(r²+a²)³/² (short dipole kP/r³). Direction: dipole moment P⃗ ke bilkul opposite (+q se −q ki taraf).",
    { ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8)" }
  ),

  // Q129 [2012]
  sub(
    129, 3, 2012, "Medium", T_GAUSS, S_GAUSS_NON,
    "State Gauss's law in electrostatics. A cube with each side 'a' is kept in an electric field given by E⃗ = Cx î (as shown in the figure, left face at x = a and right face at x = 2a), where C is a positive dimensional constant. Find out\n(i) the electric flux through the cube, and\n(ii) the net charge inside the cube.",
    "(i) Φ_net = Ca³.\n(ii) q_enc = ε₀Ca³.",
    [
      "Left face is at x = a (inward flux −Ca·a²); right face is at x = 2a (outward flux +2Ca·a²).",
    ],
    "Gauss's law: The total outward electric flux through any closed surface in vacuum equals 1/ε₀ times the net charge enclosed: Φ = ∮E⃗·dS⃗ = q_enc / ε₀.\nCube face area A = a². Only the two faces perpendicular to x contribute (four remaining faces have E⃗ ⊥ dS⃗):\n• Left face (x = a, normal −î): Φ_L = (Ca)(a²)(−1) = −Ca³.\n• Right face (x = 2a, normal +î): Φ_R = (C·2a)(a²)(+1) = +2Ca³.\n(i) Net flux: Φ_net = Φ_R + Φ_L = 2Ca³ − Ca³ = Ca³.\n(ii) By Gauss's law: q_enc = ε₀ Φ_net = ε₀Ca³.",
    [
      "Gauss's law: ∮E⃗·dS⃗ = q_enc / ε₀.",
      "Left face (x = a): Φ_L = −Ca³; Right face (x = 2a): Φ_R = +2Ca³.",
      "(i) Φ_net = 2Ca³ − Ca³ = Ca³.",
      "(ii) q_enc = ε₀Ca³.",
    ],
    "Linear field E = Cx î gives the same flux Ca³ whether the cube starts at x = 0 or x = a!",
    "Left face (x = a): −Ca³. Right face (x = 2a): +2Ca³. Net Φ = Ca³, charge q = ε₀Ca³.",
    {
      img: "c12-phy-ch01-q129-cube-offset",
      alt: "Cube of side a placed with left face at x = a and right face at x = 2a in electric field E = Cx i-hat",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.9)",
    }
  ),

  // Q130 [2011 • Set 55-1-1]
  sub(
    130, 3, 2011, "Easy", T_GAUSS_APP, S_SHELL,
    "Using Gauss's law obtain the expression for the electric field due to a uniformly charged thin spherical shell of radius R at a point outside the shell. Draw a graph showing the variation of electric field with r, for r > R and r < R.",
    "Outside (r > R): E = Q/(4πε₀r²); Inside (r < R): E = 0. Graph shows 0 for r < R, sharp jump at r = R to σ/ε₀, and 1/r² decay for r > R.",
    ["Same derivation + graph as Q127."],
    "Construct a concentric Gaussian sphere of radius r > R around the thin uniformly charged shell (radius R, total charge Q). By symmetry E⃗ is radial and uniform on the sphere, so Φ = E(4πr²). Since q_enc = Q, Gauss's law gives E(4πr²) = Q/ε₀ ⇒ E = Q/(4πε₀r²). Inside (r < R), q_enc = 0 ⇒ E = 0. Graph: horizontal line at E = 0 for r < R, jump to E_max = Q/(4πε₀R²) = σ/ε₀ at r = R, and 1/r² decay for r > R.",
    [
      "r > R: E(4πr²) = Q/ε₀ ⇒ E = Q/(4πε₀r²).",
      "r < R: q_enc = 0 ⇒ E = 0.",
      "Draw E vs r graph (flat 0 inside, spike at R, 1/r² decay outside).",
    ],
    "Memorize the iconic shell graph: flat 0 → spike at R → 1/r² decay.",
    "r > R: E = kQ/r², r < R: E = 0. Graph: 0 se jump R pe, phir 1/r² curve.",
    {
      set: "55-1-1",
      img: "c12-phy-ch01-q127-shell-e-vs-r",
      alt: "Electric field E versus distance r graph for a thin spherical shell",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.10)",
    }
  ),

  // Q131 [2009]
  sub(
    131, 3, 2009, "Easy", T_GAUSS_APP, S_SHELL,
    "A thin conducting spherical shell of radius R has charge Q spread uniformly over its surface. Using Gauss's law, derive an expression for an electric field at a point outside the shell. Draw a graph of electric field E(r) with distance r from the centre of the shell for 0 ≤ r ≤ ∞.",
    "E = Q/(4πε₀r²) for r > R (and 0 for r < R). Graph: 0 for 0 ≤ r < R, vertical jump at r = R to Q/(4πε₀R²) = σ/ε₀, decaying as 1/r² to 0 as r → ∞.",
    ["Apply Gauss's law to concentric sphere r > R; sketch E(r) from 0 to ∞."],
    "For a point outside the conducting spherical shell (r > R), choose a concentric spherical Gaussian surface of radius r. By spherical symmetry, E⃗ is everywhere normal and constant in magnitude, so ∮E⃗·dS⃗ = E(4πr²). Since enclosed charge is Q, Gauss's law yields E(4πr²) = Q/ε₀ ⇒ E = Q/(4πε₀r²). Inside the shell (0 ≤ r < R), q_enc = 0 ⇒ E = 0. The plot of E(r) vs r is zero up to r = R, spikes to σ/ε₀ at r = R, and falls asymptotically as 1/r² toward zero as r → ∞.",
    [
      "Concentric Gaussian sphere of radius r > R: E(4πr²) = Q/ε₀ ⇒ E = Q/(4πε₀r²).",
      "For 0 ≤ r < R: q_enc = 0 ⇒ E = 0.",
      "Plot E(r) vs r for 0 ≤ r ≤ ∞.",
    ],
    "Repeated 3-mark board favourite — master every label (R, σ/ε₀, 1/r²)!",
    "Board ka super-repeated 3M question: E = kQ/r² (r > R), E = 0 (r < R), graph mein R aur σ/ε₀ zaroor label karo.",
    {
      img: "c12-phy-ch01-q127-shell-e-vs-r",
      alt: "Electric field E(r) versus r from 0 to infinity for a thin conducting spherical shell",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.10)",
    }
  ),

  // Q132 [2007]
  sub(
    132, 3, 2007, "Easy", T_GAUSS_APP, S_WIRE,
    "State Gauss's theorem in electrostatics. Apply this theorem to derive an expression for electric field intensity at a point near an infinitely long straight charged wire.",
    "Gauss's theorem: ∮E⃗·dS⃗ = q_enc / ε₀.\nElectric field near infinite line charge: E = λ / (2πε₀r) radially outward (for +λ).",
    ["State Gauss's law formally, then integrate over a coaxial cylinder of radius r, length l."],
    "Gauss's theorem states that the total outward electric flux through any closed surface in free space equals 1/ε₀ times the net charge enclosed by the surface: Φ = ∮E⃗·dS⃗ = q_enc / ε₀.\nFor an infinitely long straight wire with uniform linear charge density λ, construct a coaxial cylindrical Gaussian surface of radius r and length l. The flat circular end-caps contribute zero flux (E⃗ ⊥ dS⃗), while the curved wall gives Φ = E(2πrl). Enclosed charge is q_enc = λl. Applying Gauss's law: E(2πrl) = λl/ε₀ ⇒ E = λ / (2πε₀r).",
    [
      "State: ∮E⃗·dS⃗ = q_enc / ε₀.",
      "Coaxial cylinder (r, l): Φ_caps = 0; Φ_curved = E(2πrl).",
      "q_enc = λl ⇒ E = λ / (2πε₀r).",
    ],
    "Three-line proof: state law → cylinder 2πrl → cancel l!",
    "Gauss law state karo (∮E⃗·dS⃗ = q_enc/ε₀), phir coaxial cylinder se E(2πrl) = λl/ε₀ ⇒ E = λ/(2πε₀r).",
    { ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.9 & 1.10)" }
  ),

  // Q133 [2006]
  sub(
    133, 3, 2006, "Easy", T_GAUSS_APP, S_SHEET,
    "What is electric flux? Write its S.I. units.\nUsing Gauss's theorem, deduce an expression for the electric field at a point due to a uniformly charged infinite plane sheet.",
    "Electric flux: Φ = ∫E⃗·dS⃗; SI unit: N·m²/C (or V·m).\nElectric field: E = σ / (2ε₀) (independent of distance).",
    ["Define flux + SI unit, then apply Gauss's law to a pillbox crossing the sheet."],
    "Electric flux is the scalar measure of the total number of electric field lines passing normally through a given surface: Φ = ∫E⃗·dS⃗. Its SI unit is N·m² C⁻¹ (equivalently V·m).\nConsider an infinite plane thin sheet of uniform surface charge density σ. Construct a symmetric cylindrical pillbox of cap area A crossing the sheet perpendicularly. Flux through the curved wall is 0; flux through the two flat caps adds to 2EA. With q_enc = σA, Gauss's law gives 2EA = σA/ε₀ ⇒ E = σ / (2ε₀).",
    [
      "Φ = ∫E⃗·dS⃗; SI unit: N·m²/C (or V·m).",
      "Pillbox: Φ_curved = 0, Φ_caps = 2EA, q_enc = σA.",
      "2EA = σA/ε₀ ⇒ E = σ / (2ε₀).",
    ],
    "2EA = σA/ε₀ ⇒ E = σ/(2ε₀) (distance cancels!).",
    "Flux Φ = ∫E⃗·dS⃗ (N·m²/C). Pillbox se 2EA = σA/ε₀ ⇒ E = σ/(2ε₀).",
    { ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.7 & 1.10)" }
  ),

  // Q134 [2005]
  sub(
    134, 3, 2005, "Easy", T_DIPOLE, S_DIP_T,
    "An electric dipole is held in a uniform electric field. (i) Using a suitable diagram, show that it does not undergo any translatory motion, and (ii) derive an expression for the torque acting on it and specify its direction.",
    "(i) Net force F⃗_net = +qE⃗ + (−qE⃗) = 0 ⇒ no translatory motion.\n(ii) Torque τ = pE sin θ (τ⃗ = p⃗ × E⃗), directed perpendicular to the plane of p⃗ and E⃗ (right-hand rule, rotating p⃗ toward E⃗).",
    ["Equal and opposite forces cancel translationally but form a couple of arm 2a sin θ."],
    "(i) Place dipole (−q, +q; separation 2a) at angle θ in uniform electric field E⃗. Force on +q is F⃗₊ = +qE⃗ and force on −q is F⃗₋ = −qE⃗. Since the field is uniform, F⃗_net = F⃗₊ + F⃗₋ = 0, so the centre of mass has zero linear acceleration (no translatory motion).\n(ii) Because the two equal and opposite forces act along distinct parallel lines separated by perpendicular distance 2a sin θ, they constitute a couple producing torque τ = (qE)(2a sin θ) = pE sin θ (p = 2qa). Vector form: τ⃗ = p⃗ × E⃗, acting perpendicular to the plane containing p⃗ and E⃗ (by right-hand thumb rule, tending to align p⃗ along E⃗).",
    [
      "(i) F⃗₊ = +qE⃗, F⃗₋ = −qE⃗ ⇒ F⃗_net = 0 (no translation).",
      "(ii) Couple arm = 2a sin θ ⇒ τ = qE(2a sin θ) = pE sin θ ⇒ τ⃗ = p⃗ × E⃗.",
      "(ii) Direction: perpendicular to p⃗–E⃗ plane (right-hand screw rule).",
    ],
    "Forces cancel (no translation) → couple remains (pure rotation τ⃗ = p⃗ × E⃗).",
    "(i) +qE aur −qE cancel hoke F_net = 0 (no linear motion). (ii) Couple se τ = pE sin θ (τ⃗ = p⃗ × E⃗, plane ke perpendicular).",
    {
      img: "c12-phy-ch01-q79-dipole-equilibrium",
      alt: "Uniform electric field acting on electric dipole charges +q and -q",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8)",
    }
  ),

  // Q135 [2004]
  sub(
    135, 3, 2004, "Easy", T_GAUSS_APP, S_SHELL,
    "State Gauss' theorem in electrostatics. Using this theorem, derive the expression for the electric field intensity at any point outside a uniformly charged thin spherical shell.",
    "Gauss's theorem: ∮E⃗·dS⃗ = q_enc / ε₀.\nOutside a spherical shell (r > R): E = Q / (4πε₀r²) radially outward (for +Q).",
    ["State Gauss's law, draw concentric Gaussian sphere of radius r > R, evaluate E(4πr²) = Q/ε₀."],
    "Gauss's theorem states that the total outward electric flux through any closed surface in vacuum is equal to 1/ε₀ times the total charge enclosed inside that surface: ∮E⃗·dS⃗ = q_enc / ε₀.\nConsider a thin spherical shell of radius R holding uniform charge Q. To find E at an external point P (distance r > R from centre O), draw a concentric Gaussian sphere of radius r. By spherical symmetry, E⃗ is everywhere normal to the surface and constant in magnitude, so ∮E⃗·dS⃗ = E(4πr²). Since q_enc = Q, Gauss's law gives E(4πr²) = Q/ε₀ ⇒ E = Q / (4πε₀r²).",
    [
      "Gauss's theorem: ∮E⃗·dS⃗ = q_enc / ε₀.",
      "Concentric Gaussian sphere of radius r > R: ∮E⃗·dS⃗ = E(4πr²).",
      "Equate to Q/ε₀ ⇒ E = Q / (4πε₀r²).",
    ],
    "4πr² goes to the denominator ⇒ E = kQ/r² (same as point charge Q at centre).",
    "Gauss law state karo, phir r > R sphere pe E(4πr²) = Q/ε₀ ⇒ E = Q/(4πε₀r²).",
    { ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.9 & 1.10)" }
  ),
];
