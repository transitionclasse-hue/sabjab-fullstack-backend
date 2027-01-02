import {
  sub,
  T_COULOMB,
  T_FIELD,
  T_FLUX,
  T_DIPOLE,
  T_GAUSS,
  T_GAUSS_APP,
  T_LINK,
  S_COUL_2,
  S_COUL_N,
  S_FIELD_PT,
  S_LINES,
  S_FLUX,
  S_DIP_E,
  S_DIP_T,
  S_WIRE,
  S_SHEET,
  S_SHELL,
  S_POT_LINK,
  S_CAP_LINK,
} from "./helpers.js";

export const PART3 = [
  // Q71 [2026 • Set 55-4-1]
  sub(
    71, 2, 2026, "Easy", T_DIPOLE, S_DIP_T,
    "An electric dipole consists of two point charges +1 μC and −1 μC, held 10 cm apart. It is subjected to a uniform electric field of 100 N/C. Calculate the amount of work done in turning the dipole from its position of stable equilibrium to the position of unstable equilibrium, in the field.",
    "2 × 10⁻⁵ J (or 20 μJ)",
    [
      "First compute p = q × (2a), converting 10 cm = 0.10 m and 1 μC = 10⁻⁶ C.",
      "Work done from stable (θ = 0°) to unstable (θ = 180°) equilibrium is W = 2pE.",
    ],
    "Given q = 1 μC = 10⁻⁶ C, dipole length 2a = 10 cm = 0.10 m, and E = 100 N/C. Dipole moment p = q(2a) = 10⁻⁶ × 0.10 = 10⁻⁷ C·m. Work done in rotating a dipole from stable equilibrium (θ₁ = 0°) to unstable equilibrium (θ₂ = 180°) is W = pE(cos 0° − cos 180°) = 2pE = 2 × (10⁻⁷) × 100 = 2 × 10⁻⁵ J (20 μJ).",
    [
      "p = q × 2a = (1 × 10⁻⁶ C)(0.10 m) = 10⁻⁷ C·m.",
      "Stable: θ₁ = 0°; Unstable: θ₂ = 180°.",
      "W = pE(cos 0° − cos 180°) = 2pE = 2 × 10⁻⁷ × 100 = 2 × 10⁻⁵ J.",
    ],
    "Remember W(0° → 180°) = 2pE = 2(q·2a)E = 2(10⁻⁶)(0.1)(100) = 2 × 10⁻⁵ J.",
    "p = q × 2a = 10⁻⁶ × 0.1 = 10⁻⁷ C·m. Stable se unstable (0° → 180°) mein W = 2pE = 2 × 10⁻⁷ × 100 = 2×10⁻⁵ J.",
    { set: "55-4-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8)" }
  ),

  // Q72 [2024 • Set 55-1-1]
  sub(
    72, 2, 2024, "Medium", T_DIPOLE, S_DIP_T,
    "An electric dipole consists of point charges −1.0 pC and +1.0 pC located at (0, 0) and (3 mm, 4 mm) respectively in x–y plane. An electric field E⃗ = (2 × 10⁵ V/m) î is switched on in the region. Find the torque τ⃗ acting on the dipole.",
    "−8 × 10⁻¹⁰ k̂ N·m (magnitude 8 × 10⁻¹⁰ N·m, directed along −z axis)",
    [
      "Dipole vector 2a⃗ points from −q at (0,0) to +q at (3 mm, 4 mm).",
      "Compute τ⃗ = p⃗ × E⃗; note ĵ × î = −k̂!",
    ],
    "Given q = 1.0 pC = 1.0 × 10⁻¹² C and displacement vector from −q to +q: 2a⃗ = (3 î + 4 ĵ) × 10⁻³ m. Hence dipole moment p⃗ = q(2a⃗) = (3 î + 4 ĵ) × 10⁻¹⁵ C·m. With E⃗ = (2 × 10⁵ î) V/m:\nτ⃗ = p⃗ × E⃗ = [(3 î + 4 ĵ) × 10⁻¹⁵] × (2 × 10⁵ î) = 8 × 10⁻¹⁰ (ĵ × î) = −8 × 10⁻¹⁰ k̂ N·m.\nMagnitude is 8 × 10⁻¹⁰ N·m, acting along the −z axis.",
    [
      "2a⃗ = (3 î + 4 ĵ) × 10⁻³ m (pointing −q → +q).",
      "p⃗ = q(2a⃗) = (3 î + 4 ĵ) × 10⁻¹⁵ C·m.",
      "τ⃗ = p⃗ × E⃗ = (4 × 10⁻¹⁵)(2 × 10⁵)(ĵ × î) = −8 × 10⁻¹⁰ k̂ N·m.",
    ],
    "Cross product shortcut: ĵ × î = −k̂, so only p_y × E_x survives = −8 × 10⁻¹⁰ k̂ N·m.",
    "p⃗ = 10⁻¹² × (3î + 4ĵ)×10⁻³. E⃗ sirf î mein hai, toh ĵ × î = −k̂ ⇒ τ⃗ = −8 × 10⁻¹⁰ k̂ N·m.",
    { set: "55-1-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8)" }
  ),

  // Q73 [2024 • Set 55-5-1]
  sub(
    73, 2, 2024, "Easy", T_COULOMB, S_COUL_N,
    "Four point charges of 1 μC, −2 μC, 1 μC and −2 μC are placed at the corners A, B, C and D respectively, of a square of side 30 cm. Find the net force acting on a charge of 4 μC placed at the centre of the square.",
    "Zero",
    ["Pair diagonally opposite charges: (A, C) and (B, D)."],
    "The centre O of square ABCD is equidistant from all four corners (OA = OB = OC = OD = d/√2 = 0.30/√2 m). Corner A (+1 μC) and corner C (+1 μC) are diametrically opposite, so they exert equal and opposite repulsive forces on the central 4 μC charge: F⃗_A + F⃗_C = 0. Likewise, B (−2 μC) and D (−2 μC) exert equal and opposite attractive forces on 4 μC: F⃗_B + F⃗_D = 0. By superposition, F⃗_net = 0.",
    [
      "All corners are equidistant from centre O: r = a/√2.",
      "q_A = q_C = +1 μC (opposite sides) ⇒ F⃗_A = −F⃗_C ⇒ sum = 0.",
      "q_B = q_D = −2 μC (opposite sides) ⇒ F⃗_B = −F⃗_D ⇒ sum = 0.",
      "Net force at centre O = 0.",
    ],
    "Symmetry rule: equal charges at diagonally opposite corners always cancel at the centre!",
    "A aur C (+1 μC) barabar-ulta force lagate hain → cancel. B aur D (−2 μC) bhi cancel → net force = 0.",
    { set: "55-5-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.5)" }
  ),

  // Q74 [2024 • Set 55-5-1]
  sub(
    74, 2, 2024, "Easy", T_FIELD, S_FIELD_PT,
    "Three point charges, 1 μC each, are kept at the vertices of an equilateral triangle of side 10 cm. Find the net electric field at the centroid of triangle.",
    "Zero",
    ["Three equal vectors spaced 120° apart always add to zero!"],
    "The centroid O of an equilateral triangle is equidistant from all three vertices (r = a/√3 = 0.10/√3 m). Each +1 μC charge produces an electric field of equal magnitude E = kq/r² directed radially outward from its vertex, separated pairwise by 120°. The resultant of two equal vectors at 120° is a vector of magnitude E bisecting them — which is equal and directly opposite to the third vector. Hence E⃗_net = 0.",
    [
      "Equal distance from centroid to A, B, C: r = a/√3.",
      "Equal field magnitudes |E⃗_A| = |E⃗_B| = |E⃗_C| = E, mutually inclined at 120°.",
      "Resultant of any two = √(E² + E² + 2E² cos 120°) = E, exactly opposite to the third ⇒ E⃗_net = 0.",
    ],
    "n equal charges at vertices of any regular n-gon ⇒ E_centre = 0 (always!).",
    "Teen barabar charges equilateral triangle ke corners pe 120° symmetry banate hain → centroid par net E⃗ = 0.",
    { set: "55-5-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.6)" }
  ),

  // Q75 [2023 • Set 55-4-1]
  sub(
    75, 2, 2023, "Medium", T_FIELD, S_FIELD_PT,
    "Two identical dipoles are arranged in x–y plane as shown in the figure (−q at (−a, 0), +q at (+a, 0), −q at (0, −a), +q at (0, +a)). Find the magnitude and the direction of net electric field at the origin O.",
    "Magnitude: (2√2 kq)/a² = q/(√2 πε₀a²); Direction: along (−î − ĵ), i.e., 225° from +x-axis (bisecting the third quadrant).",
    [
      "Origin O is the exact midpoint of BOTH dipoles (NOT far field r ≫ a!).",
      "Add the field of each of the 4 point charges directly at O.",
    ],
    "Because O lies midway between −q and +q on each axis (distance a from every charge), we must sum the exact point-charge fields:\n• On x-axis: +q at (+a, 0) pushes along −î (kq/a²), and −q at (−a, 0) pulls along −î (kq/a²), giving E⃗_x = −(2kq/a²) î.\n• On y-axis: +q at (0, +a) pushes along −ĵ (kq/a²), and −q at (0, −a) pulls along −ĵ (kq/a²), giving E⃗_y = −(2kq/a²) ĵ.\nTherefore E⃗_net = −(2kq/a²)(î + ĵ). Magnitude: |E⃗_net| = 2√2 kq / a² = q / (√2 πε₀a²). Direction: at 225° with +x-axis (45° below −x-axis, bisecting the 3rd quadrant).",
    [
      "x-dipole fields at O: E⃗_x = −(kq/a²) î − (kq/a²) î = −(2kq/a²) î.",
      "y-dipole fields at O: E⃗_y = −(kq/a²) ĵ − (kq/a²) ĵ = −(2kq/a²) ĵ.",
      "Net magnitude: √(E_x² + E_y²) = 2√2 kq / a² = q / (√2 πε₀a²).",
      "Direction: along −(î + ĵ) / √2, i.e., 225° counterclockwise from +x-axis (3rd quadrant bisector).",
    ],
    "Trap: Do NOT use 2kp/r³ at r = 0! Just add E_x = −2kq/a² and E_y = −2kq/a².",
    "Midpoint par short-dipole formula mat lagao! Seedha 4 point charges add karo: E_x = −2kq/a² î, E_y = −2kq/a² ĵ → net = 2√2 kq/a² along 225° (third quadrant).",
    {
      set: "55-4-1",
      img: "c12-phy-ch01-q75-two-dipoles-axes",
      alt: "Two perpendicular electric dipoles centred at origin O along x-axis (-q, +q) and y-axis (-q, +q) at distance a",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.6 & 1.8)",
    }
  ),

  // Q76 [2023 • Set 55-4-1]
  sub(
    76, 2, 2023, "Easy", T_DIPOLE, S_DIP_T,
    "(c) An electric dipole of dipole moment of 6 × 10⁻⁷ C·m is kept in a uniform electric field of 10⁴ N/C such that the dipole moment and the electric field are parallel. Calculate the potential energy of the dipole.\nOR\n(c) An electric dipole of dipole moment p⃗ is initially kept in a uniform electric field E⃗ such that p⃗ is perpendicular to E⃗. Find the amount of work done in rotating the dipole to a position at which p⃗ becomes antiparallel to E⃗.",
    "Main: −6 × 10⁻³ J (or −6 mJ).\nOR: +pE.",
    [
      "Main: U = −pE cos θ with θ = 0° (parallel).",
      "OR: W = pE(cos 90° − cos 180°).",
    ],
    "Main: Potential energy of a dipole in uniform field E⃗ is U = −pE cos θ. For parallel alignment, θ = 0° (cos 0° = 1), so U = −(6 × 10⁻⁷)(10⁴)(1) = −6 × 10⁻³ J (−6 mJ).\nOR: Rotating from perpendicular (θ₁ = 90°) to antiparallel (θ₂ = 180°): W = U_f − Uᵢ = pE(cos 90° − cos 180°) = pE(0 − (−1)) = +pE.",
    [
      "Main: U = −pE cos 0° = −(6 × 10⁻⁷)(10⁴) = −6 × 10⁻³ J.",
      "OR: W = pE(cos 90° − cos 180°) = pE(0 + 1) = +pE.",
    ],
    "Parallel = −pE; Perpendicular = 0; Antiparallel = +pE. Diff(90° → 180°) = +pE.",
    "Main: U = −pE cos 0° = −6×10⁻³ J. OR: 90° se 180° ghumane pe W = pE(cos 90° − cos 180°) = +pE.",
    { set: "55-4-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8)" }
  ),

  // Q77 [2023 • Set 55-4-2]
  sub(
    77, 2, 2023, "Easy", T_GAUSS_APP, S_SHEET,
    "Use Gauss's law to obtain the expression for electric field due to a uniformly charged infinite plane thin sheet.",
    "E = σ / (2ε₀), independent of distance from the sheet (directed normally away for +σ, inward for −σ).",
    [
      "Choose a symmetric cylindrical pillbox Gaussian surface of cross-section A piercing the sheet perpendicularly.",
      "Flux passes only through the two flat circular caps (2EA); curved-surface flux is zero.",
    ],
    "Consider an infinite thin plane sheet carrying uniform surface charge density σ. By planar symmetry, E⃗ is perpendicular to the sheet and equal in magnitude at equal distances on either side. Take a cylindrical Gaussian pillbox of cross-sectional area A cutting perpendicularly through the sheet with flat caps on both sides:\n• Flux through curved wall = 0 (since E⃗ ⊥ dS⃗).\n• Flux through two flat caps = EA + EA = 2EA.\n• Charge enclosed inside the pillbox: q_enc = σA.\nBy Gauss's law: 2EA = σA/ε₀ ⇒ E = σ/(2ε₀). In vector form, E⃗ = [σ/(2ε₀)] n̂.",
    [
      "Construct a cylindrical Gaussian pillbox of cap area A crossing the sheet.",
      "Total flux: Φ = EA (left cap) + EA (right cap) + 0 (curved wall) = 2EA.",
      "Enclosed charge: q_enc = σA.",
      "Gauss's law: 2EA = σA/ε₀ ⇒ E = σ/(2ε₀) (independent of distance r).",
    ],
    "Two flat caps give 2EA = σA/ε₀ ⇒ E = σ/(2ε₀) (constant everywhere!).",
    "Pillbox ke dono flat faces se flux 2EA, curved wall se 0. Gauss law: 2EA = σA/ε₀ ⇒ E = σ/(2ε₀) (distance se independent).",
    { set: "55-4-2", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.10)" }
  ),

  // Q78 [2023 • Set 55-4-3]
  sub(
    78, 2, 2023, "Easy", T_GAUSS_APP, S_WIRE,
    "Use Gauss's law to obtain the expression for electric field due to a thin infinitely long straight uniformly charged wire.",
    "E = λ / (2πε₀r), directed radially outward for +λ (inward for −λ).",
    [
      "Choose a coaxial cylindrical Gaussian surface of radius r and length l.",
      "Flux passes only through the curved surface (2πrl·E); flat end-cap flux is zero.",
    ],
    "Consider an infinitely long straight thin wire with uniform linear charge density λ. By cylindrical symmetry, E⃗ is radial and depends only on perpendicular distance r. Construct a coaxial Gaussian cylinder of radius r and length l:\n• Flux through both flat circular ends = 0 (since E⃗ ⊥ dS⃗).\n• Flux through curved surface = E × (2πrl).\n• Enclosed charge: q_enc = λl.\nBy Gauss's law: E(2πrl) = λl/ε₀ ⇒ E = λ/(2πε₀r).",
    [
      "Choose coaxial Gaussian cylinder of radius r, length l.",
      "Flat caps: E⃗ ⊥ dS⃗ ⇒ Φ_caps = 0.",
      "Curved surface: Φ = E(2πrl); enclosed charge q_enc = λl.",
      "Gauss's law: E(2πrl) = λl/ε₀ ⇒ E = λ/(2πε₀r).",
    ],
    "Curved area 2πrl cancels l: E = λ/(2πε₀r) ∝ 1/r.",
    "Coaxial cylinder ka curved area 2πrl → E(2πrl) = λl/ε₀ → l cancel → E = λ/(2πε₀r).",
    { set: "55-4-3", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.10)" }
  ),

  // Q79 [2023 • Set 55-5-1]
  sub(
    79, 2, 2023, "Easy", T_DIPOLE, S_DIP_T,
    "Depict the orientation of an electric dipole in (a) stable and (b) unstable equilibrium in an external uniform electric field. Write the potential energy of the dipole in each case.",
    "(a) Stable equilibrium: p⃗ parallel to E⃗ (θ = 0°), U = −pE.\n(b) Unstable equilibrium: p⃗ antiparallel to E⃗ (θ = 180°), U = +pE.",
    [
      "Draw horizontal uniform field lines E⃗; place −q on left / +q on right for stable (p⃗ ∥ E⃗) and reversed for unstable.",
      "Quote U = −pE cos θ for both.",
    ],
    "In a uniform electric field E⃗, dipole potential energy is U = −pE cos θ and torque is τ = pE sin θ:\n(a) Stable equilibrium: p⃗ is aligned parallel to E⃗ (θ = 0°; −q toward tail of E⃗, +q toward arrowhead). Here τ = 0 and U = −pE cos 0° = −pE (minimum potential energy).\n(b) Unstable equilibrium: p⃗ is aligned antiparallel to E⃗ (θ = 180°; +q toward tail of E⃗, −q toward arrowhead). Here τ = 0 and U = −pE cos 180° = +pE (maximum potential energy).",
    [
      "Sketch parallel horizontal lines representing uniform E⃗.",
      "(a) Draw dipole with −q on left and +q on right (θ = 0°); state U = −pE (minimum, stable).",
      "(b) Draw dipole with +q on left and −q on right (θ = 180°); state U = +pE (maximum, unstable).",
    ],
    "Stable = (−q → +q) same way as E⃗ (U = −pE); Unstable = reversed (U = +pE).",
    "Stable mein p⃗ aur E⃗ same direction (0°, U = −pE min); Unstable mein opposite direction (180°, U = +pE max).",
    {
      set: "55-5-1",
      img: "c12-phy-ch01-q79-dipole-equilibrium",
      alt: "Dipole orientations in uniform electric field: (a) stable equilibrium parallel at 0 deg (U = -pE), (b) unstable antiparallel at 180 deg (U = +pE)",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8)",
    }
  ),

  // Q80 [2023 • Set 55-5-2]
  sub(
    80, 2, 2023, "Easy", T_DIPOLE, S_DIP_T,
    "An electric dipole of dipole moment (p⃗) is kept in a uniform electric field E⃗. Show graphically the variation of torque acting on the dipole (τ) with its orientation (θ) in the field. Find the orientation in which torque is (i) zero and (ii) maximum.",
    "Sinusoidal arch τ = pE sin θ from 0° to 180° peaking at pE at θ = 90°.\n(i) Zero torque at θ = 0° and θ = 180°.\n(ii) Maximum torque (τ_max = pE) at θ = 90°.",
    ["Plot τ = pE sin θ for 0° ≤ θ ≤ 180°."],
    "The magnitude of torque acting on an electric dipole in a uniform field E⃗ is τ = pE sin θ.\nPlotting τ versus θ for 0° ≤ θ ≤ 180° yields a smooth half-sine arch starting at 0 (θ = 0°), rising to its peak τ_max = pE at θ = 90°, and falling back to 0 (θ = 180°).\n(i) Torque is zero when sin θ = 0 ⇒ θ = 0° (parallel, stable) or θ = 180° (antiparallel, unstable).\n(ii) Torque is maximum when sin θ = 1 ⇒ θ = 90° (p⃗ perpendicular to E⃗).",
    [
      "Use τ = pE sin θ.",
      "Sketch half-sine curve from θ = 0° (τ = 0) through peak θ = 90° (τ = pE) to θ = 180° (τ = 0).",
      "(i) τ = 0 at θ = 0° and 180°; (ii) τ_max = pE at θ = 90°.",
    ],
    "τ vs θ is simply a sine curve: 0 at 0°/180°, peak pE at 90°.",
    "Graph half-sine wave hai: 0° aur 180° pe torque zero, aur 90° pe maximum (pE).",
    {
      set: "55-5-2",
      img: "c12-phy-ch01-q80-torque-vs-theta",
      alt: "Graph of torque tau = pE sin theta versus angle theta from 0 to 180 degrees peaking at pE at 90 degrees",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8)",
    }
  ),

  // Q81 [2020 • Set 55-5-1] — includes Capacitor OR branch
  sub(
    81, 2, 2020, "Medium", T_LINK, S_CAP_LINK,
    "Derive the expression for the torque acting on an electric dipole, when it is held in a uniform electric field. Identify the orientation of the dipole in the electric field, in which it attains a stable equilibrium.\nOR\nObtain the expression for the energy stored in a capacitor connected across a dc battery. Hence define energy density of the capacitor.",
    "Main: τ = pE sin θ (vector form τ⃗ = p⃗ × E⃗). Stable equilibrium at θ = 0° (p⃗ parallel to E⃗).\nOR: U = Q²/(2C) = (1/2)CV² = (1/2)QV. Energy density u_E = U / (Ad) = (1/2)ε₀E² (energy stored per unit volume of the electric field).",
    [
      "Main: Force pair +qE and −qE forms a couple with perpendicular arm 2a sin θ.",
      "OR: Integrate dW = V dq = (q/C) dq from 0 to Q; divide by volume Ad and use C = ε₀A/d, V = Ed.",
    ],
    "Main: Place a dipole (+q, −q separated by 2a) at angle θ with uniform field E⃗. Forces F⃗₊ = +qE⃗ and F⃗₋ = −qE⃗ are equal and opposite, so net force = 0 (no translation). Because their lines of action differ by perpendicular arm 2a sin θ, they form a couple with torque τ = force × perpendicular arm = (qE)(2a sin θ) = pE sin θ, or τ⃗ = p⃗ × E⃗. Stable equilibrium occurs when θ = 0° (p⃗ ∥ E⃗), giving minimum potential energy U = −pE.\nOR: Work done by battery to add small charge dq at instantaneous voltage v = q/C is dW = (q/C) dq. Integrating from 0 to Q: U = ∫₀^Q (q/C) dq = Q²/(2C) = (1/2)CV² = (1/2)QV. Energy density is defined as electrostatic energy stored per unit volume between the plates: u_E = U/(Ad) = [(1/2)(ε₀A/d)(Ed)²]/(Ad) = (1/2)ε₀E².",
    [
      "Main: Couple arm = 2a sin θ ⇒ τ = qE(2a sin θ) = pE sin θ (τ⃗ = p⃗ × E⃗).",
      "Main: Stable equilibrium at θ = 0° (p⃗ ∥ E⃗, U = −pE minimum).",
      "OR: U = ∫₀^Q (q/C)dq = Q²/(2C) = (1/2)CV².",
      "OR: u_E = U/(Ad) = (1/2)ε₀E² (energy per unit volume).",
    ],
    "Main: τ = qE × 2a sin θ = pE sin θ. OR: U = ½CV² and u_E = ½ε₀E².",
    "Main: Force qE × perpendicular distance 2a sin θ = pE sin θ (stable 0°). OR: U = Q²/(2C) = ½CV² aur energy density u_E = ½ε₀E².",
    { set: "55-5-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8) & Ch. 2 (Sec. 2.15)" }
  ),

  // Q82 [2019 • Set 55-3-1]
  sub(
    82, 2, 2019, "Medium", T_COULOMB, S_COUL_N,
    "Five point charges, each of charge +q are placed on five vertices of a regular hexagon of side l. Find the magnitude of the resultant force on a charge −q placed at the centre of the hexagon.\nOR\nA simple pendulum consists of a small sphere of mass m suspended by a thread of length l. The sphere carries a positive charge q. The pendulum is placed in a uniform electric field of strength E directed vertically downwards. Find the period of oscillation of the pendulum due to the electrostatic force acting on the sphere, neglecting the effect of the gravitational force.",
    "Main: F = (1/4πε₀)(q²/l²), directed toward the vacant vertex.\nOR: T = 2π √(ml / qE).",
    [
      "Main: Two opposite pairs cancel; only ONE unpaired +q remains at distance l (side of regular hexagon = circumradius!).",
      "OR: Replace effective gravity g_eff = qE/m inside T = 2π√(l/g_eff).",
    ],
    "Main: In a regular hexagon of side l, every vertex lies at distance l from the centre O. If all six vertices held +q, the net force on −q at O would be zero by symmetry (3 opposing cancelling pairs). With one vertex vacant, two opposite pairs still cancel, leaving only the single unpaired +q opposite the vacant corner. Thus |F⃗_net| = (1/4πε₀)(q²/l²), directed along the line joining the centre to that unpaired charge (away from the empty corner).\nOR: Neglecting gravity, the only downward restoring force is F = qE, producing effective downward acceleration g_eff = F/m = qE/m. For small oscillations, T = 2π√(l/g_eff) = 2π√(ml / qE).",
    [
      "Main: Circumradius of regular hexagon = side l.",
      "Main: 4 of the 5 charges form 2 opposite cancelling pairs; 1 unpaired +q remains.",
      "Main: |F_net| = (1/4πε₀)(q²/l²).",
      "OR: Effective acceleration g_eff = qE/m ⇒ T = 2π√(l/g_eff) = 2π√(ml/qE).",
    ],
    "Main: Superposition shortcut — missing 1 vertex = force of 1 charge at distance l! OR: replace g with qE/m.",
    "Main: Hexagon mein ek corner khali = sirf ek +q bacha (distance l) → F = kq²/l². OR: g ki jagah qE/m rakh do → T = 2π√(ml/qE).",
    { set: "55-3-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.5 & 1.6)" }
  ),

  // Q83 [2019 • Set 55-4-1]
  sub(
    83, 2, 2019, "Easy", T_GAUSS_APP, S_SHELL,
    "Apply Gauss's law to show that for a charged spherical shell, the electric field outside the shell is, as if the entire charge were concentrated at the centre.\nOR\nTwo large parallel plane sheets have uniform charge densities +σ and −σ. Determine the electric field (i) between the sheets, and (ii) outside the sheets.",
    "Main: E = (1/4πε₀)(Q/r²) for r > R (identical to a point charge Q at the centre).\nOR: (i) Between sheets: E = σ/ε₀ (from +σ toward −σ); (ii) Outside sheets: E = 0.",
    [
      "Main: Take concentric Gaussian sphere of radius r > R; Φ = E(4πr²) = Q/ε₀.",
      "OR: Each sheet produces σ/(2ε₀); add between the sheets and subtract outside.",
    ],
    "Main: Take a thin spherical shell of radius R carrying uniform charge Q, and draw a concentric Gaussian sphere of radius r > R. By spherical symmetry, E⃗ is radial and constant over this surface, so Φ = ∮E⃗·dS⃗ = E(4πr²). Since the entire charge Q is enclosed, Gauss's law gives E(4πr²) = Q/ε₀ ⇒ E = (1/4πε₀)(Q/r²). This is identical to the field of a point charge Q located at the centre.\nOR: Each large sheet produces uniform field σ/(2ε₀):\n(i) Between the sheets: field from +σ points toward −σ, and field from −σ also points toward −σ → they add: E_between = σ/(2ε₀) + σ/(2ε₀) = σ/ε₀ (from +σ to −σ).\n(ii) Outside either sheet: the two fields point in opposite directions → they cancel: E_outside = σ/(2ε₀) − σ/(2ε₀) = 0.",
    [
      "Main: Concentric Gaussian sphere of radius r > R encloses full Q → E(4πr²) = Q/ε₀ ⇒ E = kQ/r².",
      "OR (i): Between (+σ, −σ) sheets: E = σ/(2ε₀) + σ/(2ε₀) = σ/ε₀.",
      "OR (ii): Outside either sheet: E = σ/(2ε₀) − σ/(2ε₀) = 0.",
    ],
    "Opposite sheets (+σ, −σ) = parallel plate capacitor: E = σ/ε₀ inside, 0 outside!",
    "Main: E(4πr²) = Q/ε₀ ⇒ kQ/r² (point charge jaisa). OR: +σ aur −σ ke beech fields add = σ/ε₀, bahar cancel = 0.",
    { set: "55-4-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.10)" }
  ),

  // Q84 [2019 • Set 55-5-1]
  sub(
    84, 2, 2019, "Medium", T_DIPOLE, S_DIP_E,
    "Derive an expression for the torque acting on an electric dipole of dipole moment p⃗ placed in a uniform electric field E⃗. Write the direction along which the torque acts.\nOR\nDerive an expression for the electric field at a point on the axis of an electric dipole of dipole moment p⃗. Also write its expression when the distance r ≫ the length 'a' of the dipole.",
    "Main: τ⃗ = p⃗ × E⃗ (magnitude τ = pE sin θ), acting perpendicular to the plane containing p⃗ and E⃗ (right-hand screw rule).\nOR: E_axial = (1/4πε₀)[2pr / (r² − a²)²] along p⃗; for r ≫ a, E_axial = (1/4πε₀)(2p/r³) along p⃗.",
    [
      "Main: Perpendicular distance between force lines +qE and −qE is 2a sin θ.",
      "OR: Compute E₊ at distance (r − a) minus E₋ at distance (r + a), then simplify (r+a)² − (r−a)² = 4ar.",
    ],
    "Main: On a dipole (+q, −q separated by 2a) at angle θ with uniform E⃗, forces +qE⃗ and −qE⃗ cancel (F_net = 0) but form a couple with arm 2a sin θ. Thus τ = qE(2a sin θ) = pE sin θ, written vectorially as τ⃗ = p⃗ × E⃗. Its direction is perpendicular to the plane of p⃗ and E⃗, given by the right-hand thumb rule (tending to align p⃗ with E⃗).\nOR: Take point P on the axis at distance r from the centre (closer to +q):\nE⃗₊ = kq/(r − a)² p̂; E⃗₋ = −kq/(r + a)² p̂.\nNet axial field: E_axial = kq[1/(r−a)² − 1/(r+a)²] = kq[(r+a)² − (r−a)²]/(r²−a²)² = kq(4ar)/(r²−a²)². Putting p = 2qa gives E_axial = (1/4πε₀)[2pr/(r²−a²)²] along p⃗. When r ≫ a, neglect a² compared to r²: E_axial = (1/4πε₀)(2p/r³).",
    [
      "Main: τ = force × perpendicular arm = qE(2a sin θ) = pE sin θ ⇒ τ⃗ = p⃗ × E⃗ (⊥ to p⃗–E⃗ plane).",
      "OR: E_axial = kq[1/(r−a)² − 1/(r+a)²] = k·4qar/(r²−a²)² = (1/4πε₀)[2pr/(r²−a²)²].",
      "OR: For r ≫ a: E_axial ≈ (1/4πε₀)(2p/r³) directed along p⃗.",
    ],
    "Remember algebra identity: (r+a)² − (r−a)² = 4ar, and 2qa = p!",
    "Main: τ⃗ = p⃗ × E⃗ (plane ke perpendicular, right-hand rule). OR: E_axial = (1/4πε₀)[2pr/(r²−a²)²]; r ≫ a pe 2kp/r³.",
    { set: "55-5-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8)" }
  ),

  // Q85 [2016]
  sub(
    85, 2, 2016, "Easy", T_DIPOLE, S_DIP_T,
    "Derive an expression for the work done in rotating a dipole from the angle θ₀ to θ₁ in a uniform electric field E.",
    "W = pE(cos θ₀ − cos θ₁)",
    ["Integrate dW = τ dθ = pE sin θ dθ from θ₀ to θ₁ (note ∫sin θ dθ = −cos θ)."],
    "When an electric dipole of moment p is oriented at angle θ to a uniform field E, the restoring torque is τ = pE sin θ. Small work done by an external agent in rotating it through angle dθ against this torque is dW = τ dθ = pE sin θ dθ. Integrating from θ₀ to θ₁:\nW = ∫(θ₀→θ₁) pE sin θ dθ = pE[−cos θ](θ₀→θ₁) = pE(cos θ₀ − cos θ₁).",
    [
      "Instantaneous torque: τ = pE sin θ.",
      "Differential work: dW = pE sin θ dθ.",
      "Integrate from θ₀ to θ₁: W = pE[−cos θ] = pE(cos θ₀ − cos θ₁).",
    ],
    "W = U_f − Uᵢ = (−pE cos θ₁) − (−pE cos θ₀) = pE(cos θ₀ − cos θ₁).",
    "∫pE sin θ dθ = pE[−cos θ] from θ₀ to θ₁ = pE(cos θ₀ − cos θ₁). (PDF mein OCR ne sin θ ko θ likh diya tha — yahan sahi hai!)",
    { ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8)" }
  ),

  // Q86 [2014]
  sub(
    86, 2, 2014, "Medium", T_FLUX, S_FLUX,
    "Given a uniform electric field E⃗ = 5 × 10³ î N/C, find the flux of this field through a square of 10 cm on a side whose plane is parallel to the y–z plane. What would be the flux through the same square if the plane makes a 30° angle with the x-axis?",
    "(i) Plane parallel to y–z plane: Φ = 50 N·m²/C.\n(ii) Plane making 30° angle with x-axis: Φ = 25 N·m²/C.",
    [
      "Area A = (0.10 m)² = 0.01 m².",
      "Watch the trap in (ii): the PLANE makes 30° with x-axis, so the area NORMAL makes 90° − 30° = 60° with E⃗!",
    ],
    "Side = 10 cm = 0.10 m ⇒ A = 0.01 m² = 10⁻² m²; E = 5 × 10³ N/C along +x.\n(i) Plane parallel to y–z plane ⇒ area normal vector n̂ is parallel to x-axis (θ = 0°). Hence Φ₁ = EA cos 0° = (5 × 10³)(10⁻²)(1) = 50 N·m²/C.\n(ii) Plane makes 30° with x-axis ⇒ normal vector n̂ makes θ = 90° − 30° = 60° with x-axis (E⃗). Hence Φ₂ = EA cos 60° = 50 × (1/2) = 25 N·m²/C.",
    [
      "Area A = (0.10 m)² = 10⁻² m².",
      "(i) θ = 0° (normal ∥ x-axis): Φ₁ = 5 × 10³ × 10⁻² × cos 0° = 50 N·m²/C.",
      "(ii) Plane angle 30° ⇒ normal angle θ = 90° − 30° = 60°: Φ₂ = 50 × cos 60° = 25 N·m²/C.",
    ],
    "Plane-angle trap: always use θ = 90° − (angle of plane with E) in Φ = EA cos θ → cos 60° = ½.",
    "Tricky part: plane x-axis se 30° bana raha hai, toh normal 90° − 30° = 60° banayega! Φ₁ = 50 N·m²/C, Φ₂ = 50 cos 60° = 25 N·m²/C.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.7)" }
  ),

  // Q87 [2014]
  sub(
    87, 2, 2014, "Medium", T_DIPOLE, S_DIP_T,
    "An electric dipole of length 4 cm, when placed with its axis making an angle of 60° with a uniform electric field, experiences a torque of 4√3 N·m. Calculate the potential energy of the dipole, if it has charge ±8 nC (printed '+8 nC').",
    "−4 J",
    [
      "Notice U = −pE cos θ = −τ cot θ! You don't even need the charge q or length 2a!",
    ],
    "Using τ = pE sin θ and U = −pE cos θ: dividing gives pE = τ / sin 60° = (4√3) / (√3/2) = 8 N·m (or J). Therefore, potential energy is U = −pE cos 60° = −8 × (1/2) = −4 J. (Check via explicit parameters: p = 8×10⁻⁹ × 0.04 = 3.2×10⁻¹⁰ C·m, E = 8/p = 2.5×10¹⁰ N/C, giving exact same U = −4 J.)",
    [
      "τ = pE sin 60° ⇒ pE = 4√3 / (√3/2) = 8 J.",
      "U = −pE cos 60° = −8 × (1/2) = −4 J.",
    ],
    "Super shortcut: U = −τ cot θ = −4√3 × (1/√3) = −4 J (ignores q and 2a completely!).",
    "Smart shortcut: U = −τ cot 60° = −4√3 × (1/√3) = −4 J! Charge aur length use karne ki zaroorat hi nahi.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8)" }
  ),

  // Q88 [2012]
  sub(
    88, 2, 2012, "Medium", T_GAUSS_APP, S_SHELL,
    "A spherical conducting shell of inner radius r₁ and outer radius r₂ has a charge 'Q'. A charge 'q' is placed at the centre of the shell.\n(a) What is the surface charge density on the (i) inner surface, (ii) outer surface of the shell?\n(b) Write the expression for the electric field at a point x > r₂ from the centre of the shell.",
    "(a) (i) σ_inner = −q / (4πr₁²); (ii) σ_outer = (Q + q) / (4πr₂²).\n(b) E = (Q + q) / (4πε₀x²).",
    [
      "Gaussian surface inside metal shell wall enforces q_inner = −q; shell's own charge Q adds on outside.",
    ],
    "(a) Draw a concentric Gaussian surface inside the metal wall (r₁ < r < r₂). Since E = 0 inside a conductor, q_enc = 0 ⇒ q + q_inner = 0 ⇒ q_inner = −q. Hence (i) σ_inner = −q / (4πr₁²).\nBy conservation of charge on the shell (total charge Q): q_inner + q_outer = Q ⇒ q_outer = Q + q. Hence (ii) σ_outer = (Q + q) / (4πr₂²).\n(b) For a point outside the shell at distance x > r₂, a concentric Gaussian sphere encloses total charge Q + q, so by Gauss's law: E(4πx²) = (Q + q)/ε₀ ⇒ E = (Q + q)/(4πε₀x²).",
    [
      "(a)(i) Inner induced charge = −q ⇒ σ₁ = −q / (4πr₁²).",
      "(a)(ii) Outer charge = Q + q ⇒ σ₂ = (Q + q) / (4πr₂²).",
      "(b) For x > r₂, q_enc = Q + q ⇒ E = (Q + q) / (4πε₀x²).",
    ],
    "Inner = −q/(4πr₁²); Outer = (Q+q)/(4πr₂²); Outside E = k(Q+q)/x².",
    "Andar wali surface pe −q, bahar pe Q + q. Bahar x > r₂ par E = (Q + q)/(4πε₀x²).",
    { ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.10)" }
  ),

  // Q89 [2012]
  sub(
    89, 2, 2012, "Easy", T_GAUSS_APP, S_SHEET,
    "Show that the electric field at the surface of a charged conductor is given by E⃗ = (σ/ε₀) n̂, where σ is the surface charge density and n̂ is a unit vector normal to the surface in the outward direction.",
    "Using a tiny pillbox Gaussian cylinder straddling the surface: only the outer cap contributes flux EA (inner cap lies inside conductor where E = 0). By Gauss's law, EA = σA/ε₀ ⇒ E⃗ = (σ/ε₀) n̂.",
    ["Unlike a thin sheet (two outer faces → 2EA), a conductor has E = 0 inside so only ONE face gives flux EA!"],
    "Choose a tiny cylindrical Gaussian pillbox of cross-sectional area dS straddling the surface of the charged conductor, with one flat face just outside the conductor and the other flat face just inside it.\n• Inside the conductor, E = 0 → flux through the inner flat face is 0.\n• Along the curved side wall, E⃗ ⊥ dS⃗ → flux is 0.\n• Just outside the surface, E⃗ is normal to the surface → flux through the outer cap is E dS.\nEnclosed charge is dq = σ dS. By Gauss's law: E dS = σ dS / ε₀ ⇒ E = σ/ε₀. Vectorially, E⃗ = (σ/ε₀) n̂.",
    [
      "Construct a tiny pillbox straddling the conductor surface (one cap outside, one inside).",
      "Inner cap flux = 0 (E = 0 inside conductor); curved wall flux = 0 (E⃗ ⊥ dS⃗).",
      "Outer cap flux = E dS; q_enc = σ dS.",
      "Gauss's law: E dS = σ dS/ε₀ ⇒ E⃗ = (σ/ε₀) n̂.",
    ],
    "Conductor surface = σ/ε₀ (only 1 outside face), thin non-conducting sheet = σ/(2ε₀) (2 faces!).",
    "Conductor ke andar E = 0 hota hai, isliye sirf bahar wale cap se flux E dS = σ dS/ε₀ ⇒ E⃗ = (σ/ε₀) n̂.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.10)" }
  ),

  // Q90 [2012]
  sub(
    90, 2, 2012, "Easy", T_DIPOLE, S_DIP_T,
    "An electric dipole is held in a uniform electric field.\n(i) Show that the net force acting on it is zero.\n(ii) The dipole is aligned parallel to the field. Find the work done in rotating it through the angle of 180°.",
    "(i) F⃗_net = +qE⃗ + (−qE⃗) = 0.\n(ii) W = 2pE.",
    ["Add forces on +q and −q; then use W = pE(cos 0° − cos 180°)."],
    "(i) In a uniform electric field E⃗, the field is identical at both ends of the dipole. Force on +q is F⃗₊ = +qE⃗, and force on −q is F⃗₋ = −qE⃗. Therefore the net translational force is F⃗_net = F⃗₊ + F⃗₋ = qE⃗ − qE⃗ = 0.\n(ii) Starting parallel to the field (θ₁ = 0°) and rotating through 180° (to θ₂ = 180°): W = pE(cos θ₁ − cos θ₂) = pE(cos 0° − cos 180°) = pE(1 − (−1)) = 2pE.",
    [
      "(i) F⃗_net = qE⃗ + (−qE⃗) = 0 (no linear acceleration).",
      "(ii) W = pE(cos 0° − cos 180°) = pE(1 + 1) = 2pE.",
    ],
    "Uniform E ⇒ F_net = 0; 0° → 180° rotation ⇒ W = 2pE.",
    "Uniform E⃗ mein +qE aur −qE cancel (F_net = 0). 0° se 180° ghumane mein W = 2pE.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8)" }
  ),

  // Q91 [2011]
  sub(
    91, 2, 2011, "Medium", T_COULOMB, S_COUL_2,
    "Plot a graph showing the variation of coulomb force (F) versus (1/r²), where r is the distance between the two charges of each pair of charges: (1 μC, 2 μC) and (2 μC, −3 μC). Interpret the graphs obtained.",
    "Two straight lines passing through the origin: (1 μC, 2 μC) in the first quadrant (positive slope, repulsive, proportional to +2) and (2 μC, −3 μC) in the fourth quadrant (steeper negative slope, attractive, proportional to −6, three times steeper in magnitude).",
    [
      "F = kq₁q₂ · (1/r²) is a straight line through origin with slope kq₁q₂.",
      "Compare signs (+2 vs −6) and steepness ratio (|−6| / |+2| = 3).",
    ],
    "By Coulomb's law, F = (1/4πε₀)(q₁q₂)(1/r²), which is linear in (1/r²) with slope m = kq₁q₂ and zero intercept:\n• Pair 1: (1 μC, 2 μC) has q₁q₂ = +2 × 10⁻¹² C² > 0 → straight line in the 1st quadrant (positive slope, repulsive force).\n• Pair 2: (2 μC, −3 μC) has q₁q₂ = −6 × 10⁻¹² C² < 0 → straight line in the 4th quadrant (negative slope, attractive force).\nInterpretation: The magnitude of slope for pair 2 is 3 times steeper than pair 1 (|−6|/2 = 3), showing that the attractive force between (2 μC, −3 μC) is 3 times stronger than the repulsive force between (1 μC, 2 μC) at any given separation r.",
    [
      "Slope of F vs (1/r²) = kq₁q₂.",
      "Pair (1 μC, 2 μC): q₁q₂ = +2×10⁻¹² C² → 1st quadrant (repulsive).",
      "Pair (2 μC, −3 μC): q₁q₂ = −6×10⁻¹² C² → 4th quadrant (attractive, 3× steeper).",
    ],
    "Like signs → +F (1st quadrant); opposite signs → −F (4th quadrant); slope ratio = 6/2 = 3.",
    "(1, 2) repulsive = 1st quadrant (+slope); (2, −3) attractive = 4th quadrant (−slope, 3× zyada steep kyunki |−6|/2 = 3).",
    { ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.5)" }
  ),

  // Q92 [2011]
  sub(
    92, 2, 2011, "Easy", T_GAUSS_APP, S_WIRE,
    "A thin straight infinitely long conducting wire having charge density λ is enclosed by a cylindrical surface of radius r and length l, its axis coinciding with the length of the wire. Find the expression for the electric flux through the surface of the cylinder.",
    "Φ = λl / ε₀",
    ["Just apply Gauss's law directly! Notice the radius r doesn't matter."],
    "By Gauss's law, the total electric flux emerging through any closed surface equals the net charge enclosed divided by ε₀. Here the wire segment of length l inside the coaxial cylinder carries charge q_enc = λl. Therefore Φ = q_enc / ε₀ = λl / ε₀ (independent of cylinder radius r).",
    [
      "Charge enclosed inside length l of cylinder: q_enc = λl.",
      "By Gauss's law: Φ = q_enc / ε₀ = λl / ε₀.",
    ],
    "Read carefully: question asks for FLUX (λl/ε₀), not field (λ/2πε₀r)!",
    "Dhyan se padho: electric FLUX pucha hai, field nahi! Φ = q_enc/ε₀ = λl/ε₀ (r se independent).",
    { ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.9 & 1.10)" }
  ),

  // Q93 [2011 • Set 55-1-1]
  sub(
    93, 2, 2011, "Medium", T_DIPOLE, S_DIP_T,
    "Two small identical electrical dipoles AB and CD, each of dipole moment p, are kept at an angle of 120° as shown in the figure. What is the resultant dipole moment of this combination? If this system is subjected to electric field E⃗ directed along +X direction, what will be the magnitude and direction of the torque acting on this?",
    "Resultant dipole moment: p_net = p (at +30° above the +X axis).\nTorque magnitude: τ = pE/2, directed into the plane (−k̂, along −Z axis).",
    [
      "p⃗_AB points from B(−q) to A(+q) along +Y (+90°); p⃗_CD points from D(−q) to C(+q) at −30° (120° apart).",
      "Resultant magnitude: √(p² + p² + 2p² cos 120°) = p, bisecting them at +30° above +X ⇒ τ = pE sin 30° = pE/2.",
    ],
    "From the figure, dipole AB lies along the Y-axis with B(−q) below and A(+q) above, so p⃗_AB points along +Y (+90° from +X). Dipole CD is inclined 120° clockwise from +Y, with D(−q) in quadrant II and C(+q) in quadrant IV, so p⃗_CD points at 90° − 120° = −30° (30° below +X). The angle between p⃗_AB and p⃗_CD is 120°.\n1. Magnitude of resultant dipole moment: p_net = √(p² + p² + 2p² cos 120°) = √(p² + p² − p²) = p.\n2. Direction: p⃗_net bisects the two equal vectors, pointing at (+90° − 30°)/2 = +30° above the +X axis.\n3. In an external field E⃗ = E î (along +X), the angle between p⃗_net and E⃗ is θ = 30°, so torque magnitude is τ = p_net E sin 30° = pE/2, directed into the page (−k̂, along −Z axis, tending to rotate p⃗_net clockwise toward +X).",
    [
      "p⃗_AB points B(−q)→A(+q) along +Y (+90°); p⃗_CD points D(−q)→C(+q) at −30° (angle between them = 120°).",
      "Resultant magnitude: p_net = √(p² + p² + 2p² cos 120°) = p.",
      "Bisector direction: (+90° + (−30°))/2 = +30° above +X axis.",
      "Torque with E⃗ along +X: τ = pE sin 30° = pE/2, directed along −Z (−k̂, into the plane).",
    ],
    "Check arrowheads −q → +q carefully! +90° and −30° give p_net = p at +30° ⇒ τ = pE sin 30° = pE/2 along −k̂.",
    "Careful: p⃗ hamesha −q → +q hota hai! p⃗_AB (+90°) aur p⃗_CD (−30°) ka resultant p (angle 120° par) bisector +30° par aayega → τ = pE sin 30° = pE/2 along −Z (into the page).",
    {
      set: "55-1-1",
      img: "c12-phy-ch01-q93-dipoles-120deg",
      alt: "Two identical electric dipoles AB along Y-axis and CD at 120 degrees in external electric field along +X",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8)",
    }
  ),

  // Q94 [2011 • Set 55-2-1]
  sub(
    94, 2, 2011, "Easy", T_DIPOLE, S_DIP_T,
    "Calculate the amount of work done in rotating a dipole, of dipole moment 3 × 10⁻⁸ C·m, from its position of stable equilibrium to the position of unstable equilibrium, in a uniform electric field of intensity 10⁴ N/C.",
    "6 × 10⁻⁴ J",
    ["Use W = 2pE for stable (0°) → unstable (180°) equilibrium."],
    "Work done in rotating a dipole from stable equilibrium (θ₁ = 0°) to unstable equilibrium (θ₂ = 180°) is W = pE(cos 0° − cos 180°) = 2pE. Substituting p = 3 × 10⁻⁸ C·m and E = 10⁴ N/C: W = 2 × (3 × 10⁻⁸) × 10⁴ = 6 × 10⁻⁴ J.",
    [
      "W = pE(cos 0° − cos 180°) = 2pE.",
      "W = 2 × (3 × 10⁻⁸) × 10⁴ = 6 × 10⁻⁴ J.",
    ],
    "2pE = 2 × 3 × 10⁻⁴ = 6 × 10⁻⁴ J.",
    "W = 2pE = 2 × 3×10⁻⁸ × 10⁴ = 6×10⁻⁴ J.",
    { set: "55-2-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8)" }
  ),

  // Q95 [2009]
  sub(
    95, 2, 2009, "Easy", T_FLUX, S_FLUX,
    "Define electric flux. Write its S.I. unit.\nA charge q is enclosed by a spherical surface of radius R. If the radius is reduced to half, how would the electric flux through the surface change?",
    "Electric flux (Φ) is the total number of electric field lines passing normally through a surface (Φ = ∫E⃗·dS⃗). SI unit: N·m²/C (or V·m).\nHalving the radius does NOT change the electric flux (it remains q/ε₀).",
    ["Gauss's law Φ = q_enc / ε₀ is independent of radius R."],
    "Electric flux through any area is defined as the surface integral of the normal component of electric field over that surface: Φ = ∫E⃗·dS⃗ = E·S cos θ (for uniform field and flat surface). It is a scalar quantity with SI unit N·m² C⁻¹ (equivalently V·m).\nBy Gauss's law, the total flux through a closed spherical surface enclosing charge q is Φ = q/ε₀, which does not depend on the radius R. Therefore, reducing the radius to R/2 causes no change in electric flux.",
    [
      "Definition: Φ = ∫E⃗·dS⃗ (scalar measure of field lines crossing surface normally).",
      "SI unit: N·m²/C (or V·m).",
      "By Gauss's law, Φ = q/ε₀ is independent of radius → remains unchanged when R → R/2.",
    ],
    "Radius change NEVER affects closed-surface flux (same q_enc ⇒ same q/ε₀).",
    "Flux Φ = ∫E⃗·dS⃗, unit N·m²/C (ya V·m). Radius aadha karne par bhi flux q/ε₀ hi rahega (no change).",
    { ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.7 & 1.9)" }
  ),

  // Q96 [2008]
  sub(
    96, 2, 2008, "Easy", T_DIPOLE, S_DIP_T,
    "Derive an expression for the torque acting on an electric dipole, which is held in a uniform electric field, when the axis of the dipole makes an angle θ with the electric field.",
    "τ = pE sin θ (vector form: τ⃗ = p⃗ × E⃗).",
    ["Show F⃗₊ + F⃗₋ = 0 and multiply force magnitude qE by perpendicular arm 2a sin θ."],
    "Consider a dipole consisting of charges −q and +q separated by distance 2a, oriented at angle θ to a uniform electric field E⃗. The force on +q is F⃗₊ = +qE⃗ and on −q is F⃗₋ = −qE⃗. Net force is zero, so there is no linear translation. Because the two equal and opposite forces act at different points, they form a couple whose perpendicular distance between lines of action is 2a sin θ. Thus torque magnitude is τ = (force) × (perpendicular arm) = (qE)(2a sin θ) = pE sin θ, where p = 2qa. Vectorially, τ⃗ = p⃗ × E⃗.",
    [
      "Forces on +q and −q: +qE⃗ and −qE⃗ (equal and opposite ⇒ couple).",
      "Perpendicular separation between lines of action = 2a sin θ.",
      "Torque: τ = qE(2a sin θ) = pE sin θ ⇒ τ⃗ = p⃗ × E⃗.",
    ],
    "Couple torque = F × perpendicular arm = qE × 2a sin θ = pE sin θ.",
    "F = qE aur perpendicular distance = 2a sin θ ⇒ τ = pE sin θ (τ⃗ = p⃗ × E⃗).",
    { ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8)" }
  ),

  // Q97 [2007]
  sub(
    97, 2, 2007, "Easy", T_FIELD, S_LINES,
    "The electric field E due to a point charge at any point near it is defined as E = lim(q→0) F/q, where q is the test charge and F is the force acting on it. What is the physical significance of lim(q→0) in this expression? Draw the electric field lines of a point charge Q when (i) Q > 0 and (ii) Q < 0.",
    "lim(q→0) ensures the test charge q is vanishingly small so it does not disturb the position/distribution of the source charge Q creating the field.\n(i) Q > 0: straight radial lines pointing OUTWARD.\n(ii) Q < 0: straight radial lines pointing INWARD.",
    ["Why can't we use a large test charge to measure an electric field?"],
    "Physical significance of lim(q→0): If the test charge q were large, its own electric field would repel/attract the source charge(s), altering their configuration and thereby changing the very field we wish to measure. Taking the limit q → 0 ensures the test charge is negligibly small and does not disturb the original source charge distribution.\nField line sketches: (i) For Q > 0, straight lines emerge radially outward from Q in all directions. (ii) For Q < 0, straight lines converge radially inward toward Q from all directions.",
    [
      "lim(q→0) keeps test charge vanishingly small so source charge distribution remains undisturbed.",
      "(i) Q > 0: radial arrows pointing outward.",
      "(ii) Q < 0: radial arrows pointing inward.",
    ],
    "q → 0 = don't disturb source charge! +Q arrows OUT, −Q arrows IN.",
    "q→0 isliye taaki test charge source charge ko apni jagah se hila na de. Q > 0: bahar arrows; Q < 0: andar arrows.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.6)" }
  ),

  // Q98 [2007]
  sub(
    98, 2, 2007, "Easy", T_FLUX, S_FLUX,
    "Define electric flux. Write its S.I. units. A spherical rubber balloon carries a charge that is uniformly distributed over its surface. As the balloon is blown up and increases in size, how does the total electric flux coming out of the surface change? Give reason.",
    "Electric flux (Φ = ∫E⃗·dS⃗) is the measure of total electric field lines passing normally through a surface. SI unit: N·m²/C (or V·m).\nThe total electric flux remains UNCHANGED because the net charge enclosed inside the balloon does not change (Gauss's law: Φ = q_enc / ε₀).",
    ["Does blowing up a sealed balloon add or remove electric charge?"],
    "Electric flux is defined as Φ = ∫E⃗·dS⃗ (number of electric field lines crossing a surface normally); its SI unit is N·m² C⁻¹ (or V·m). When the charged rubber balloon is inflated, its surface area increases (so E decreases proportionally as 1/r²), but the total charge q enclosed stays strictly constant. By Gauss's law (Φ = q/ε₀), the total electric flux emerging from the balloon remains unchanged.",
    [
      "Φ = ∫E⃗·dS⃗; SI unit: N·m²/C (or V·m).",
      "Inflating balloon increases area S (∝ r²) and lowers E (∝ 1/r²); q_enc stays constant.",
      "By Gauss's law Φ = q_enc/ε₀ → total flux remains unchanged.",
    ],
    "Bigger balloon = bigger S, smaller E, same q_enc ⇒ same total flux!",
    "Balloon bada karne se E ghatta hai par area badhta hai, total charge q same rehta hai → Φ = q/ε₀ unchanged.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.7 & 1.9)" }
  ),

  // Q99 [2006]
  sub(
    99, 2, 2006, "Easy", T_LINK, S_POT_LINK,
    "The electric field and electric potential at any point due to a point charge kept in air is 20 N C⁻¹ and 10 J C⁻¹ respectively. Compute the magnitude of this charge.",
    "0.556 nC (≈ 5.56 × 10⁻¹⁰ C)",
    [
      "Take ratio V / E = (kq/r) / (kq/r²) = r first!",
      "Substitute r back into V = kq/r to solve for q.",
    ],
    "For a point charge q in air: E = kq/r² = 20 N/C and V = kq/r = 10 V. Dividing V by E gives distance r = V/E = 10/20 = 0.5 m. Substituting r = 0.5 m into V = kq/r: 10 = (9 × 10⁹)q / 0.5 ⇒ q = 5 / (9 × 10⁹) = 5.56 × 10⁻¹⁰ C ≈ 0.56 nC.",
    [
      "V/E = r ⇒ r = 10 / 20 = 0.5 m.",
      "q = V·r / k = (10 × 0.5) / (9 × 10⁹) = 5.56 × 10⁻¹⁰ C (0.556 nC).",
    ],
    "Instant trick: r = V/E = 0.5 m, then q = Vr/k = 5.56 × 10⁻¹⁰ C.",
    "r = V/E = 10/20 = 0.5 m. Phir q = Vr/k = 5/(9×10⁹) = 5.56×10⁻¹⁰ C.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.6) & Ch. 2 (Sec. 2.3)" }
  ),

  // Q100 [2005]
  sub(
    100, 2, 2005, "Easy", T_FIELD, S_LINES,
    "Define 'electric line of force' and give its two important properties.",
    "An electric line of force is an imaginary smooth curve in an electric field whose tangent at any point gives the direction of the net electric field at that point.\nTwo properties:\n1. Field lines start from positive charges and end on negative charges (never form closed loops).\n2. Two electric field lines never intersect each other.",
    ["Mention tangent definition + any two standard NCERT properties."],
    "An electric line of force (electric field line) is a continuous smooth curve drawn in an electric field such that the tangent to it at any point indicates the direction of the net electric field intensity at that point (and a free positive test charge would start moving along it).\nImportant properties:\n1. They originate from positive charges and terminate on negative charges; they never form closed loops (electrostatic field is conservative).\n2. Two electric field lines never cross each other (otherwise there would be two directions of E⃗ at one point).\n(Other valid properties: they are perpendicular to a conductor surface; crowding indicates field strength.)",
    [
      "Define: smooth curve whose tangent at any point gives direction of E⃗.",
      "Property 1: Start at +, end at −; do not form closed loops.",
      "Property 2: Never intersect each other.",
    ],
    "Remember: Tangent = direction; + to − (no loops); never cross; denser = stronger E.",
    "Tangent E⃗ ki direction batata hai. Properties: + se start, − pe khatam (no closed loop), kabhi intersect nahi karti.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.6)" }
  ),

  // Q101 [2005]
  sub(
    101, 2, 2005, "Medium", T_COULOMB, S_COUL_N,
    "Three point charges of +2 μC, −3 μC and −3 μC are kept at the vertices A, B and C respectively of an equilateral triangle of side 20 cm as shown in the figure. What should be the sign and magnitude of the charge to be placed at the mid-point (M) of side BC so that the charge at A remains in equilibrium?",
    "Positive (+), magnitude = (9√3)/4 μC ≈ +3.90 μC",
    [
      "Distance AM = (√3/2)a ⇒ AM² = (3/4)a².",
      "Vertical downward pull by B & C on A = 2 × (kq_A q_B / a²) cos 30° = √3 kq_A q_B / a².",
      "Equate upward push by q_M at M: kq_A q_M / (3a²/4) = √3 kq_A q_B / a²!",
    ],
    "Equilateral triangle side a = 20 cm = 0.20 m. Charge at A is q_A = +2 μC; charges at B and C are q_B = q_C = −3 μC (both attract A downward-left/right at 30° to AM).\n• Downward resultant force on A due to B and C (horizontal parts cancel): F_BC = 2 × [k(2 μC)(3 μC)/a²] cos 30° = √3 × k(2 μC)(3 μC)/a² along AM.\n• Distance AM = (√3/2)a ⇒ AM² = (3/4)a². To cancel F_BC, charge q_M at midpoint M must be POSITIVE (repelling A upward along MA): F_M = k(2 μC)q_M / (3a²/4) = (4/3)k(2 μC)q_M / a².\n• Setting F_M = F_BC cancels k, (2 μC), and a²: (4/3)q_M = 3√3 μC ⇒ q_M = (9√3)/4 μC ≈ +3.90 μC (+3.9 × 10⁻⁶ C).",
    [
      "Resultant attraction from B, C on A (along AM): F_BC = 2[kq_A(3 μC)/a²] cos 30° = 3√3 kq_A / a² μC.",
      "Height AM = (√3/2)a ⇒ AM² = (3/4)a².",
      "For equilibrium, q_M must be POSITIVE to push A upward along MA.",
      "Equate kq_A q_M / (3a²/4) = 3√3 kq_A / a² ⇒ q_M = (3/4)(3√3) = (9√3)/4 μC ≈ +3.90 μC.",
    ],
    "Exact formula: q_M = (3√3/4)|q_B| = (3√3/4)(3 μC) = +3.90 μC (notice side 20 cm & q_A cancel!).",
    "B aur C dono −3 μC A ko neeche khichenge → q_M POSITIVE hona chahiye. (4/3)q_M = 3√3 ⇒ q_M = 9√3/4 μC ≈ +3.90 μC! (Side 20 cm kat jaata hai.)",
    {
      img: "c12-phy-ch01-q101-triangle-eq",
      alt: "Equilateral triangle ABC of side 20 cm with +2 uC at A, -3 uC at B and C, and midpoint M",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.5)",
    }
  ),

  // Q102 [2003]
  sub(
    102, 2, 2003, "Easy", T_FIELD, S_LINES,
    "Mention any two properties of electric lines of force. Sketch them for an isolated positive point charge.",
    "Properties: (1) They originate from positive charges and terminate on negative charges (never form closed loops). (2) Two field lines never intersect each other.\nSketch: Straight radial lines pointing uniformly OUTWARD in all directions from +q.",
    ["Recall +q radial outward pattern + 2 standard NCERT properties."],
    "Two properties of electric lines of force:\n1. Electric field lines originate normally from positive charges and terminate normally on negative charges; they never form closed loops.\n2. Two electric field lines never cross each other (otherwise there would be two directions of E⃗ at the point of intersection).\nSketch for isolated positive charge (+q): Straight lines radiating symmetrically outward from +q in all directions with arrowheads pointing away from +q (field strength decreases with distance as lines spread apart).",
    [
      "Property 1: Start on + charge, end on − charge; never form closed loops.",
      "Property 2: Never intersect each other.",
      "Sketch: draw +q at centre with straight radial arrows pointing outward in all directions.",
    ],
    "Isolated +q = starburst of straight arrows pointing OUT.",
    "2 properties: no closed loops (+ se start, − pe khatam) aur kabhi cross nahi karti. +q ke liye arrows bahar ki taraf radial banao.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.6)" }
  ),
];
