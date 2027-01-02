import {
  sub,
  T_COULOMB,
  T_FIELD,
  T_DIPOLE,
  T_GAUSS,
  T_GAUSS_APP,
  T_LINK,
  T_LEGACY,
  S_COUL_N,
  S_FIELD_PT,
  S_DIP_E,
  S_DIP_T,
  S_GAUSS_LAW,
  S_GAUSS_NON,
  S_WIRE,
  S_SHEET,
  S_SHELL,
  S_POT_LINK,
  S_CAP_LINK,
  S_VDG,
} from "./helpers.js";

export const PART6 = [
  // Q153 [2020 • Set 55-3-1]
  sub(
    153, 5, 2020, "Medium", T_LINK, S_CAP_LINK,
    "(a) An electric dipole of dipole moment P⃗ is placed in a uniform electric field E⃗ at an angle θ with it. Derive the expression for torque (τ⃗) acting on it. Find the orientation of the dipole relative to the electric field for which torque on it is (i) maximum, and (ii) half of maximum.\n(b) Two point charges q₁ = +1 μC and q₂ = +4 μC are placed 2 m apart in air. At what distance from q₁ along the line joining the two charges, will the net electric field be zero?\nOR\n(a) Derive an expression for the energy stored in a parallel plate capacitor of capacitance C when charged up to voltage V. How is this energy stored in the capacitor?\n(b) A capacitor of capacitance 1 μF is charged by connecting a battery of negligible internal resistance and emf 10 V across it. Calculate the amount of charge supplied by the battery in charging the capacitor fully.",
    "Main: (a) τ⃗ = P⃗ × E⃗ (τ = PE sin θ); (i) max at θ = 90°; (ii) half of max at θ = 30° (or 150°). (b) x = 2/3 m (≈ 0.67 m) from q₁.\nOR: (a) U = (1/2)CV² = Q²/(2C) = (1/2)QV, stored in the electric field between the plates (u_E = ½ε₀E²). (b) Q = 10 μC (1.0 × 10⁻⁵ C).",
    [
      "Main (a)(ii): sin θ = 1/2 ⇒ θ = 30° (or 150°).",
      "Main (b): Use x = d / (1 + √(q₂/q₁)) = 2 / (1 + 2) = 2/3 m!",
    ],
    "Main (a): Couple force qE with perpendicular arm 2a sin θ gives τ = PE sin θ ⇒ τ⃗ = P⃗ × E⃗. (i) Maximum (τ_max = PE): sin θ = 1 ⇒ θ = 90°. (ii) Half of maximum (PE/2): sin θ = 1/2 ⇒ θ = 30° or 150°.\n(b) Between q₁ (+1 μC) and q₂ (+4 μC) at distance x from q₁: k(1)/x² = k(4)/(2 − x)² ⇒ (2 − x)/x = 2 ⇒ 3x = 2 ⇒ x = 2/3 m ≈ 0.67 m from q₁.\nOR (a): dW = (q/C)dq integrated from 0 to Q gives U = Q²/(2C) = (1/2)CV² = (1/2)QV. The energy is stored in the **electric field** present in the space between the capacitor plates (energy density u_E = ½ε₀E²).\n(b) Charge supplied by battery: Q = CV = (1 μF)(10 V) = 10 μC (10⁻⁵ C).",
    [
      "Main (a): τ⃗ = P⃗ × E⃗; (i) max at 90°, (ii) half-max at 30° or 150°.",
      "Main (b): x = 2 / (1 + √4) = 2/3 m ≈ 0.67 m from q₁.",
      "OR (a): U = ∫₀^Q (q/C)dq = (1/2)CV² (stored in electric field between plates).",
      "OR (b): Q = CV = 1 μF × 10 V = 10 μC.",
    ],
    "Same null-point shortcut as Q152: x = d/(1+2) = 2/3 m! OR: Q = CV = 10 μC.",
    "Main (a): τ_max at 90°, half-max at 30° (ya 150°). (b) x = 2/(1+√4) = 2/3 m ≈ 0.67 m. OR: U = ½CV² (electric field mein store hota hai); Q = CV = 10 μC.",
    { set: "55-3-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.6, 1.8) & Ch. 2 (Sec. 2.15)" }
  ),

  // Q154 [2020 • Set 55-5-1]
  sub(
    154, 5, 2020, "Medium", T_LINK, S_POT_LINK,
    "(a) Write two important characteristics of equipotential surfaces.\n(b) A thin circular ring of radius r is charged uniformly so that its linear charge density becomes λ. Derive an expression for the electric field at a point P at a distance x from it along the axis of the ring. Hence, prove that at large distances (x ≫ r), the ring behaves as a point charge.\nOR\n(a) State Gauss's law on electrostatics and derive an expression for the electric field due to a long straight thin uniformly charged wire (linear charge density λ) at a point lying at a distance r from the wire.\n(b) The magnitude of electric field (in N/C) in a region varies with the distance r (in m) as E = 10r + 5. By how much does the electric potential increase in moving from point at r = 1 m to a point at r = 10 m?",
    "Main: (a) (1) No work done moving a charge on an equipotential surface; (2) E⃗ is always perpendicular to it (and two equipotential surfaces never intersect). (b) E = [λrx / (2ε₀(r² + x²)³/²)] = qx / [4πε₀(r² + x²)³/²]; for x ≫ r, E ≈ q/(4πε₀x²).\nOR: (a) E = λ/(2πε₀r). (b) ΔV = −540 V (potential DECREASES by 540 V; strictly 'increase' = −540 V).",
    [
      "Main (b): Total charge on ring q = 2πrλ; perpendicular components dE sin θ cancel, axial dE cos θ add!",
      "OR (b): ΔV = −∫₁¹⁰ E dr = −∫₁¹⁰ (10r + 5) dr = −[5r² + 5r]₁¹⁰!",
    ],
    "Main (a): Characteristics of equipotential surfaces: (1) Work done in moving any charge between two points on an equipotential surface is zero (ΔV = 0). (2) Electric field lines are always perpendicular (normal) to equipotential surfaces. (Also: they never intersect each other.)\n(b) Take tiny element dl carrying dq = λdl on the ring (radius r). Distance to axial point P(x) is √(r² + x²), so dE = kdq/(r² + x²). By circular symmetry, transverse components (dE sin θ) cancel, while axial components (dE cos θ) add up with cos θ = x/√(r² + x²):\nE = ∫ [k x / (r² + x²)³/²] dq = kqx / (r² + x²)³/², where q = 2πrλ (equivalently λrx / [2ε₀(r² + x²)³/²]).\nFor x ≫ r, neglect r² relative to x²: (r² + x²)³/² ≈ x³ ⇒ E ≈ kqx / x³ = q / (4πε₀x²), which is the exact field of a point charge q at the centre!\nOR (a): Gauss's law ∮E⃗·dS⃗ = q_enc/ε₀ applied to coaxial cylinder gives E = λ/(2πε₀r).\n(b) Potential change along E⃗: ΔV = V(10) − V(1) = −∫₁¹⁰ (10r + 5) dr = −[5r² + 5r]₁¹⁰ = −[(500 + 50) − (5 + 5)] = −540 V. Thus potential decreases by 540 V (i.e., increases by −540 V; note the magnitude of potential difference is 540 V).",
    [
      "Main (a): W = 0 along equipotential; E⃗ ⊥ surface; never intersect.",
      "Main (b): E = ∫ dE cos θ = kqx / (r² + x²)³/² (with q = 2πrλ); for x ≫ r, E ≈ q/(4πε₀x²).",
      "OR (a): Coaxial cylinder ⇒ E = λ/(2πε₀r).",
      "OR (b): ΔV = −∫₁¹⁰ (10r + 5) dr = −[5r² + 5r]₁¹⁰ = −(550 − 10) = −540 V.",
    ],
    "OR (b) shortcut: trapezoidal area of E(r) from 1 to 10 = ½(15 + 105) × 9 = 60 × 9 = 540 V (with minus sign moving along E⃗)!",
    "Main (b): Ring axial field = kqx/(r²+x²)³/² (x ≫ r pe point charge kq/x²). OR (b): ΔV = −∫₁¹⁰(10r+5)dr = −(550−10) = −540 V (540 V se ghatta hai).",
    { set: "55-5-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.6, 1.10) & Ch. 2 (Sec. 2.5)" }
  ),

  // Q155 [2019 • Set 55-1-1]
  sub(
    155, 5, 2019, "Easy", T_DIPOLE, S_DIP_E,
    "Derive an expression for the electric field at any point on the equatorial line of an electric dipole.",
    "E_eq = (1/4πε₀)[p / (r² + a²)³/²] antiparallel to p⃗ (for r ≫ a: E_eq = (1/4πε₀)(p/r³) antiparallel to p⃗).",
    ["Show equal magnitudes E₊ = E₋ = kq/(r² + a²), cancel vertical parts, add 2E₊ cos θ along −p⃗."],
    "Consider an electric dipole with charges −q and +q separated by distance 2a, centred at origin O. Let P be a point on the equatorial plane (perpendicular bisector) at distance r from O. Distance from each charge to P is √(r² + a²).\n• E₊ = kq/(r² + a²) (directed away from +q, at angle θ above −p̂).\n• E₋ = kq/(r² + a²) (directed toward −q, at angle θ below −p̂).\nSince |E⃗₊| = |E⃗₋|, their perpendicular components (E₊ sin θ and E₋ sin θ) are equal and opposite and cancel. Their components parallel to the dipole axis both point opposite to p⃗ and add:\nE_eq = 2E₊ cos θ = 2[kq/(r² + a²)] × [a/√(r² + a²)] = (1/4πε₀)[p/(r² + a²)³/²], using p = 2qa.\nVector form: E⃗_eq = −(1/4πε₀)[p⃗/(r² + a²)³/²]. For a short dipole (r ≫ a): E⃗_eq = −(1/4πε₀)(p⃗/r³).",
    [
      "Distance from each charge to P: √(r² + a²); |E₊| = |E₋| = kq/(r² + a²).",
      "Vertical components cancel; horizontal components add along −p⃗: E_eq = 2E₊ cos θ.",
      "Put cos θ = a/√(r² + a²) and p = 2qa ⇒ E_eq = (1/4πε₀)[p/(r² + a²)³/²].",
      "For r ≫ a: E⃗_eq = −(1/4πε₀)(p⃗/r³).",
    ],
    "Remember factor 1 (not 2) on equatorial line and negative direction (−p⃗)!",
    "Vertical cancel, horizontal 2E cos θ judte hain (−p⃗ ki taraf) → E_eq = kp/(r²+a²)³/²; short dipole ke liye −kp⃗/r³.",
    { set: "55-1-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8)" }
  ),

  // Q156 [2019 • Set 55-1-1]
  sub(
    156, 5, 2019, "Medium", T_COULOMB, S_COUL_N,
    "Two identical point charges, q each, are kept 2 m apart in air. A third point charge Q of unknown magnitude and sign is placed on the line joining the charges such that the system remains in equilibrium. Find the position and nature of Q.",
    "Position: exact midpoint (1 m from each q charge).\nNature & magnitude: opposite sign to q, Q = −q / 4.",
    [
      "Equilibrium of Q places it at the midpoint (x = 1 m).",
      "Equilibrium of one outer charge q fixes both sign (opposite to q) and magnitude (|Q| = q/4)!",
    ],
    "Let the two identical charges q sit at A (x = 0) and B (x = 2 m). For the third charge Q to experience zero net force (equilibrium), it must lie between A and B at the exact symmetry midpoint C (x = 1 m from each q), where the two equal forces from A and B cancel regardless of the sign or magnitude of Q.\nFor the ENTIRE system to remain in equilibrium, each outer charge q (say at A) must also experience zero net force. Since B repels A with force kq²/2² = kq²/4, charge Q at C (distance 1 m) must ATTRACT A (hence Q must have the **opposite sign** to q):\nkq|Q| / 1² = kq² / 4 ⇒ |Q| = q/4 ⇒ Q = −q/4.",
    [
      "Equilibrium of Q: placed midway at x = 1 m from each q charge.",
      "Equilibrium of outer charge q at A: repulsive force from B = kq²/2² = kq²/4.",
      "Q must attract A (opposite sign to q) with equal force: kq|Q|/1² = kq²/4.",
      "Solve: Q = −q/4 (midpoint, opposite sign to q).",
    ],
    "Classic NCERT rule: identical charges q, q at separation d ⇒ equilibrium charge is Q = −q/4 at d/2!",
    "System equilibrium ke liye Q exact beech mein (1 m pe), opposite sign ka, aur Q = −q/4 hoga!",
    { set: "55-1-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.5)" }
  ),

  // Q157 [2018]
  sub(
    157, 5, 2018, "Easy", T_GAUSS, S_GAUSS_LAW,
    "(a) Define electric flux. Is it a scalar or a vector quantity? A point charge q is at a distance of d/2 directly above the centre of a square of side d, as shown in the figure. Use Gauss's law to obtain the expression for the electric flux through the square.\n(b) If the point charge is now moved to a distance 'd' from the centre of the square and the side of the square is doubled, explain how the electric flux will be affected.",
    "(a) Electric flux Φ = ∫E⃗·dS⃗ is a **scalar** quantity. Flux through the square = q / (6ε₀).\n(b) Flux remains **unchanged** (still q / (6ε₀)) because the square still subtends the exact same solid angle as one face of a larger cube of side 2d!",
    [
      "(a) Imagine the square as ONE face of a cube of side d centred around charge q.",
      "(b) Doubling BOTH the side (d → 2d) and the height (d/2 → d) scales the cube by 2× — still 1/6 of the total flux q/ε₀!",
    ],
    "(a) Electric flux is the scalar surface integral of electric field over an area: Φ = ∫E⃗·dS⃗ (it is a **scalar** quantity, SI unit N·m²/C). Imagine the d × d square to be one face of a closed cube of edge d with charge q placed at its exact centre (since height = d/2 above the face). By Gauss's law, total flux through all 6 faces of the cube is q/ε₀. By symmetry, flux through one square face is Φ = q / (6ε₀).\n(b) Moving q to distance d above the centre while doubling the square side to 2d makes the new square one face of a larger closed cube of edge 2d centred on q. Because Gauss flux q/ε₀ is independent of cube size, flux through the square remains **unchanged** at q / (6ε₀).",
    [
      "(a) Φ = ∫E⃗·dS⃗ (scalar quantity).",
      "(a) Complete an imaginary cube of side d centred at q ⇒ 6 identical faces ⇒ Φ_face = q / (6ε₀).",
      "(b) Side 2d and height d form a scaled cube of side 2d centred at q ⇒ flux stays q / (6ε₀) (unchanged).",
    ],
    "Classic NCERT Ex. 1.18! Whenever height = side/2, flux = q/(6ε₀) regardless of side length!",
    "(a) Scalar quantity. d×d square ko side d wale cube ka 1 face maano → Φ = q/(6ε₀). (b) Side double (2d) aur height double (d) karne pe bada cube ban jaata hai → flux unchanged (q/6ε₀)!",
    {
      img: "c12-phy-ch01-q157-charge-above-square",
      alt: "Point charge q placed at height d/2 directly above centre of a square of side d",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Exercise 1.18, Sec. 1.9)",
    }
  ),

  // Q158 [2018]
  sub(
    158, 5, 2018, "Medium", T_GAUSS_APP, S_WIRE,
    "(a) Use Gauss's law to derive the expression for the electric field (E⃗) due to a straight uniformly charged infinite line of charge density λ C/m.\n(b) Draw a graph to show the variation of E with perpendicular distance r from the line of charge.\n(c) Find the work done in bringing a charge q from perpendicular distance r₁ to r₂ (r₂ > r₁).",
    "(a) E = λ / (2πε₀r) radially outward (for +λ).\n(b) Hyperbolic decay curve E ∝ 1/r.\n(c) W = [qλ / (2πε₀)] ln(r₁ / r₂) (work done by external agent in moving from r₁ to larger r₂ is negative, −[qλ/(2πε₀)] ln(r₂/r₁)).",
    [
      "(c) W_ext = −∫(r₁→r₂) qE dr = −∫(r₁→r₂) [qλ/(2πε₀r)] dr!",
    ],
    "(a) Coaxial Gaussian cylinder of radius r and length l: flat caps give 0 flux; curved surface gives E(2πrl) = λl/ε₀ ⇒ E = λ/(2πε₀r).\n(b) Graph of E versus r is a smooth rectangular hyperbola (E ∝ 1/r), decreasing asymptotically to 0 as r → ∞.\n(c) Work done by external agent against the repulsive electric force F = qλ/(2πε₀r) in moving charge q from r₁ to r₂ (r₂ > r₁):\nW_ext = −∫(r₁→r₂) F dr = −∫(r₁→r₂) [qλ/(2πε₀r)] dr = −[qλ/(2πε₀)] [ln r]_(r₁)^(r₂) = −[qλ/(2πε₀)] ln(r₂/r₁) = [qλ/(2πε₀)] ln(r₁/r₂). (Note: work done BY the electric field is +[qλ/(2πε₀)] ln(r₂/r₁); magnitude in both cases is [qλ/(2πε₀)] ln(r₂/r₁).)",
    [
      "(a) E(2πrl) = λl/ε₀ ⇒ E = λ/(2πε₀r).",
      "(b) Plot E vs r hyperbolic curve (E ∝ 1/r).",
      "(c) W_ext = −∫(r₁→r₂) [qλ/(2πε₀r)] dr = [qλ/(2πε₀)] ln(r₁/r₂) (work by field = +[qλ/(2πε₀)] ln(r₂/r₁)).",
    ],
    "∫(1/r) dr = ln r ⇒ line-charge work always involves ln(r₂/r₁)!",
    "(a) E = λ/(2πε₀r). (b) Hyperbola E ∝ 1/r. (c) W_ext = −∫[qλ/(2πε₀r)]dr = (qλ/2πε₀) ln(r₁/r₂) [field work = +(qλ/2πε₀) ln(r₂/r₁)].",
    {
      img: "c12-phy-ch01-wire-e-vs-r",
      alt: "Graph of electric field E versus perpendicular distance r for an infinitely long line charge",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.10) & Ch. 2",
    }
  ),

  // Q159 [2017]
  sub(
    159, 5, 2017, "Easy", T_DIPOLE, S_DIP_E,
    "(a) Derive an expression for the electric field due to a dipole of length '2a' at a point distant r from the centre of the dipole on the axial line.\n(b) Draw a graph of E versus r for r ≫ a.\n(c) If this dipole were kept in a uniform external electric field E₀, diagrammatically represent the position of the dipole in stable and unstable equilibrium and write the expressions for the torque acting on the dipole in both the cases.",
    "(a) E_axial = (1/4πε₀)[2pr / (r² − a²)²] along p⃗ (for r ≫ a: 2p/(4πε₀r³)).\n(b) Steep inverse-cube decay curve E ∝ 1/r³.\n(c) Stable: θ = 0° (p⃗ ∥ E₀), τ = 0. Unstable: θ = 180° (p⃗ antiparallel to E₀), τ = 0.",
    ["Compute kq/(r−a)² − kq/(r+a)²; note torque τ = 0 in BOTH equilibrium positions!"],
    "(a) Axial point P at distance r from centre of dipole (−q, +q; separation 2a), closer to +q:\nE_axial = kq[1/(r − a)² − 1/(r + a)²] = kq[(r+a)² − (r−a)²]/(r² − a²)² = k(4qar)/(r² − a²)² = (1/4πε₀)[2pr / (r² − a²)²] directed along p⃗. For r ≫ a: E_axial = (1/4πε₀)(2p/r³).\n(b) Graph of E versus r for r ≫ a is a steep downward curve falling as 1/r³ (steeper than a point charge's 1/r² decay).\n(c) Diagram shows dipole aligned parallel to uniform E₀ (θ = 0°, stable, U = −pE₀) and antiparallel to E₀ (θ = 180°, unstable, U = +pE₀). Torque τ = pE₀ sin θ = 0 in **both** cases (since sin 0° = sin 180° = 0).",
    [
      "(a) E_axial = kq[1/(r−a)² − 1/(r+a)²] = (1/4πε₀)[2pr/(r²−a²)²] (≈ 2kp/r³ for r ≫ a).",
      "(b) Sketch steep 1/r³ decay curve approaching zero as r → ∞.",
      "(c) Stable (θ = 0°, p⃗ ∥ E₀): τ = 0. Unstable (θ = 180°, p⃗ antiparallel to E₀): τ = 0.",
    ],
    "Don't confuse torque & energy: τ = 0 in BOTH equilibria; U distinguishes stable (−pE) from unstable (+pE)!",
    "(a) E_axial = 2kpr/(r²−a²)² (≈ 2kp/r³). (b) Steep 1/r³ curve. (c) Stable (0°) aur unstable (180°) dono mein torque τ = 0 hota hai!",
    {
      img: "c12-phy-ch01-q79-dipole-equilibrium",
      alt: "Dipole in stable equilibrium (0 deg) and unstable equilibrium (180 deg) in uniform electric field",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8)",
    }
  ),

  // Q160 [2017]
  sub(
    160, 5, 2017, "Medium", T_GAUSS_APP, S_SHEET,
    "(a) Use Gauss's theorem to find the electric field due to a uniformly charged infinitely large plane thin sheet with surface charge density σ.\n(b) An infinitely large thin plane sheet has a uniform surface charge density +σ. Obtain the expression for the amount of work done in bringing a point charge q from infinity to a point, distant r, in front of the charged plane sheet.",
    "(a) E = σ / (2ε₀) (constant, independent of distance).\n(b) W = −∫(∞→r) [qσ/(2ε₀)] dx = +∞ (diverges! Formally, work from a reference distance r₀ to r is W = [qσ/(2ε₀)](r₀ − r)).",
    [
      "(a) Pillbox flux 2EA = σA/ε₀ ⇒ E = σ/(2ε₀).",
      "(b) Since E = σ/(2ε₀) stays constant all the way to infinity, integrating a non-zero constant from ∞ to r diverges to infinity!",
    ],
    "(a) Construct a cylindrical Gaussian pillbox of cap area A piercing the infinite sheet perpendicularly: curved wall flux = 0; two flat caps give Φ = 2EA. With q_enc = σA, Gauss's law yields 2EA = σA/ε₀ ⇒ E = σ/(2ε₀).\n(b) Electrostatic force on point charge q in front of the sheet is constant everywhere: F = qE = qσ/(2ε₀). Work done by an external agent in bringing q from an initial point x = r₀ (or ∞) to distance r:\nW = −∫(r₀→r) F dx = [qσ/(2ε₀)](r₀ − r).\nStrictly speaking, for a truly **infinite** sheet, setting r₀ → ∞ makes the work done **infinite (W → ∞)**, because the field never drops to zero at infinity! (In board exams, write the integral W = −∫(∞→r) [qσ/(2ε₀)] dx = ∞, while also noting that relative to any finite reference point r₀, W = [qσ/(2ε₀)](r₀ − r).)",
    [
      "(a) Pillbox: 2EA = σA/ε₀ ⇒ E = σ / (2ε₀).",
      "(b) Constant force F = qσ/(2ε₀) independent of distance x.",
      "(b) W = −∫(r₀→r) [qσ/(2ε₀)] dx = [qσ/(2ε₀)](r₀ − r) → diverges to +∞ as r₀ → ∞ (never use V = 0 at ∞ for an infinite sheet!).",
    ],
    "Subtle physics gem: infinite sheet field never dies off, so W from ∞ = ∞ (use finite reference r₀)!",
    "(a) E = σ/(2ε₀). (b) Infinite sheet ki field infinity pe bhi zero nahi hoti, isliye ∞ se laane ka work W = ∞ diverge karta hai (finite r₀ se W = [qσ/2ε₀](r₀ − r)).",
    { ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.10)" }
  ),

  // Q161 [2016] — includes Capacitor ratio + two connected spheres OR
  sub(
    161, 5, 2016, "Medium", T_LINK, S_CAP_LINK,
    "(i) Use Gauss's law to find the electric field due to a uniformly charged infinite plane sheet. What is the direction of field for positive and negative charge densities?\n(ii) Find the ratio of the potential differences that must be applied across the parallel and series combination of two capacitors C₁ and C₂ with their capacitances in the ratio 1 : 2 so that the energy stored in the two cases becomes the same.\nOR\n(i) If two similar large plates, each of area A having surface charge densities +σ and −σ are separated by a distance d in air, find the expressions for (a) field at points between the two plates and on outer side of the plates (specify direction), (b) the potential difference between the plates, (c) the capacitance of the capacitor so formed.\n(ii) Two metallic spheres of radii R and 2R are charged so that both of these have same surface charge density σ. If they are connected to each other with a conducting wire, in which direction will the charge flow and why?",
    "Main: (i) E = σ/(2ε₀) (outward away from +σ; inward toward −σ). (ii) V_p / V_s = √2 / 3.\nOR: (i)(a) Between: E = σ/ε₀ (+plate → −plate), Outside: E = 0; (b) V = σd/ε₀; (c) C = ε₀A/d. (ii) Charge flows from the LARGER sphere (2R) to the SMALLER sphere (R), because V = σR/ε₀ ⇒ V₂ = 2V₁!",
    [
      "Main (ii): Let C₁ = C, C₂ = 2C ⇒ C_p = 3C, C_s = (2/3)C; equate ½C_p V_p² = ½C_s V_s²!",
      "OR (ii): Compare potentials using V = kQ/R = σR/ε₀ — bigger radius has HIGHER potential at equal σ!",
    ],
    "Main (i): Pillbox flux gives E = σ/(2ε₀), directed normally outward away from the sheet if σ > 0 and normally inward toward the sheet if σ < 0.\n(ii) Let C₁ = C and C₂ = 2C. Parallel: C_p = C + 2C = 3C. Series: C_s = (C × 2C)/(C + 2C) = (2/3)C. Equal energy: (1/2)C_p V_p² = (1/2)C_s V_s² ⇒ V_p / V_s = √(C_s / C_p) = √[(2/3) / 3] = √(2/9) = √2 / 3.\nOR (i)(a) Between +σ and −σ plates: E = σ/(2ε₀) + σ/(2ε₀) = σ/ε₀ (from +plate to −plate); outside: E = σ/(2ε₀) − σ/(2ε₀) = 0. (b) V = Ed = σd/ε₀. (c) C = Q/V = (σA)/(σd/ε₀) = ε₀A/d.\n(ii) Potential of a sphere with surface charge density σ is V = k(4πR²σ)/R = σR/ε₀. Thus V₁ = σR/ε₀ (smaller sphere) and V₂ = 2σR/ε₀ (larger sphere). Since V₂ > V₁, positive charge flows from the **larger sphere (2R) to the smaller sphere (R)** until both reach equal potential.",
    [
      "Main (i): E = σ/(2ε₀); outward for +σ, inward for −σ.",
      "Main (ii): C_p = 3C, C_s = 2C/3 ⇒ V_p/V_s = √(C_s/C_p) = √(2/9) = √2 / 3.",
      "OR (i): E_in = σ/ε₀ (+ to −), E_out = 0; V = σd/ε₀; C = ε₀A/d.",
      "OR (ii): V = σR/ε₀ ⇒ V₂R = 2V_R ⇒ positive charge flows from 2R to R.",
    ],
    "OR (ii) classic trap: equal σ means V ∝ R (so BIG sphere has HIGHER potential → flows 2R → R)!",
    "Main (ii): C_p = 3C, C_s = 2C/3 → V_p/V_s = √(2/9) = √2/3. OR (ii): Same σ pe V = σR/ε₀ ⇒ bade sphere (2R) ka potential double hai, toh charge 2R → R flow karega!",
    { ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.10) & Ch. 2 (Sec. 2.12–2.15)" }
  ),

  // Q162 [2015]
  sub(
    162, 5, 2015, "Hard", T_GAUSS, S_GAUSS_LAW,
    "(a) 'The outward electric flux due to charge +Q is independent of the shape and size of the surface which encloses it.' Give two reasons to justify this statement.\n(b) Two identical circular loops '1' and '2' of radius R each have linear charge densities −λ and +λ C/m respectively. The loops are placed coaxially with their centres R√3 distance apart. Find the magnitude and direction of the net electric field at the centre of loop '1'.",
    "(a) (1) Flux measures total field lines crossing the surface (all lines from +Q cross any enclosing surface regardless of shape/size). (2) Area grows as r² while E drops as 1/r², cancelling r² in ∮E⃗·dS⃗ = Q/ε₀.\n(b) E_net = (√3 λ) / (16ε₀R), directed from loop 2 toward loop 1.",
    [
      "(b) Loop 1 produces E₁ = 0 at its own centre! Only loop 2 (+λ, q = 2πRλ) produces field at axial distance x = R√3!",
      "Substitute r² + x² = R² + 3R² = 4R² ⇒ (r² + x²)³/² = 8R³!",
    ],
    "(a) Two justifications:\n1. Electric flux represents the total number of electric field lines emerging through a closed surface. Since the same fixed number of field lines radiate outward from +Q, every single one must pierce any closed surface enclosing +Q irrespective of its shape or size.\n2. Mathematically, by Coulomb's law E ∝ 1/r² while the spherical surface element dS = r² dΩ ∝ r². Thus ∮E⃗·dS⃗ = (Q/4πε₀)∮dΩ = (Q/4πε₀)(4π) = Q/ε₀, independent of radius and shape.\n(b) Loop 1 (−λ) produces **zero** electric field at its own centre by circular symmetry (E₁ = 0). Thus the net field at the centre of loop 1 comes solely from loop 2 (+λ, total charge q = 2πRλ) at axial distance x = R√3:\n• (R² + x²) = R² + (R√3)² = 4R² ⇒ (R² + x²)³/² = (4R²)³/² = 8R³.\n• E_net = [1/(4πε₀)] · [q x / (R² + x²)³/²] = [1/(4πε₀)] · [(2πRλ)(R√3) / (8R³)] = (λ√3) / (16ε₀R).\nDirection: Since loop 2 is positively charged, its axial field points away from loop 2, i.e., **from centre of loop 2 toward centre of loop 1**.",
    [
      "(a) Same number of field lines pierce any closed surface; 1/r² cancels r²dΩ (solid angle 4π).",
      "(b) E₁ = 0 at centre of loop 1 (symmetry).",
      "(b) For loop 2: q = 2πRλ, x = R√3, (R² + x²)³/² = (4R²)³/² = 8R³.",
      "(b) E_net = (1/4πε₀)[(2πRλ)(R√3) / (8R³)] = (√3 λ) / (16ε₀R), directed from loop 2 toward loop 1.",
    ],
    "Clean cancellation: (2π/4π) = ½, and (√3/8) × ½ = √3/16 ⇒ (√3 λ) / (16ε₀R)!",
    "Loop 1 ki khud ke centre pe E = 0! Sirf loop 2 (+λ, q = 2πRλ, x = R√3) ka axial field bacha → (R²+x²)³/² = 8R³ → E = (√3 λ)/(16ε₀R) (loop 2 → loop 1).",
    { ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.6 & 1.9)" }
  ),

  // Q163 [2015] — restored cube side 'a' from PDF diagram!
  sub(
    163, 5, 2015, "Medium", T_GAUSS, S_GAUSS_NON,
    "(a) An electric dipole of dipole moment p⃗ consists of point charges +q and −q separated by a distance 2a apart. Deduce the expression for the electric field due to the dipole at a distance x from the centre of the dipole on its axial line in terms of the dipole moment p⃗. Hence show that in the limit x ≫ a, E⃗ → 2p⃗ / (4πε₀x³).\n(b) Given the electric field in the region E⃗ = 2x î, find the net electric flux through the cube (side 'a' at origin O, as shown in figure) and the charge enclosed by it.",
    "(a) E⃗ = [1/(4πε₀)] · [2p⃗x / (x² − a²)²]; for x ≫ a, E⃗ → 2p⃗ / (4πε₀x³).\n(b) Φ_net = 2a³ N·m²/C; q_enc = 2ε₀a³ C.",
    [
      "(b) Cube side 'a' spans x = 0 to x = a (from the figure): left face E = 0; right face E = 2a!",
    ],
    "(a) On the axial line at distance x from centre of dipole (−q, +q; separation 2a), closer to +q: E⃗ = kq[1/(x−a)² − 1/(x+a)²] p̂ = kq(4ax)/(x²−a²)² p̂ = (1/4πε₀)[2p⃗x/(x²−a²)²] (since p⃗ = 2qa p̂). For x ≫ a, neglecting a² compared to x² yields E⃗ → 2p⃗ / (4πε₀x³).\n(b) From the figure, the cube of side a sits with one corner at origin O (0 ≤ x ≤ a, face area A = a²). Only the two faces perpendicular to the x-axis carry flux:\n• Left face (x = 0): E_L = 0 ⇒ Φ_L = 0.\n• Right face (x = a): E_R = 2a î ⇒ Φ_R = (2a)(a²) = 2a³.\nHence net flux Φ_net = 2a³ N·m²/C, and by Gauss's law, enclosed charge q_enc = ε₀Φ_net = 2ε₀a³ C.",
    [
      "(a) E⃗ = kq[1/(x−a)² − 1/(x+a)²] p̂ = (1/4πε₀)[2p⃗x/(x²−a²)²] → 2p⃗/(4πε₀x³) for x ≫ a.",
      "(b) Cube side a at origin: Φ_L(x=0) = 0, Φ_R(x=a) = (2a)(a²) = 2a³.",
      "(b) q_enc = ε₀Φ_net = 2ε₀a³.",
    ],
    "For E⃗ = Cx î on cube side a: Φ = Ca³ and q = ε₀Ca³ (here C = 2 ⇒ 2a³, 2ε₀a³)!",
    "(a) E⃗_axial = 2p⃗x/(4πε₀(x²−a²)²) → 2p⃗/(4πε₀x³). (b) Figure mein cube side 'a' hai → Φ = 2a³, q_enc = 2ε₀a³.",
    {
      img: "c12-phy-ch01-q144-cube-origin",
      alt: "Cube of side a placed at origin O in electric field E = 2x i-hat",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8 & 1.9)",
    }
  ),

  // Q164 [2014] — Legacy Van de Graaff Generator + Concentric Spheres OR (ratio 1:3!)
  sub(
    164, 5, 2014, "Medium", T_LEGACY, S_VDG,
    "Draw a labelled diagram of Van de Graaff generator. State its working principle to show how by introducing a small charged sphere into a larger sphere, a large amount of charge can be transferred to the outer sphere. State the use of this machine and also point out its limitations.\nOR\n(a) Deduce the expression for the torque acting on a dipole of dipole moment p⃗ in the presence of a uniform electric field E⃗.\n(b) Consider two hollow concentric spheres, S₁ and S₂, enclosing charges 2Q and 4Q respectively as shown in the figure (2Q inside S₁, 4Q between S₁ and S₂). (i) Find out the ratio of the electric flux through them. (ii) How will the electric flux through the sphere S₁ change if a medium of dielectric constant 'ε_r' is introduced in the space inside S₁ in place of air? Deduce the necessary expression.",
    "Main: Van de Graaff generator transfers charge continuously from a small inner sphere to a large hollow outer shell (potential difference ΔV = (q/4πε₀)(1/r − 1/R) > 0 always drives charge outward!). Used to accelerate charged particles to MeV energies; limited by air breakdown (~3×10⁶ V/m) and huge size.\nOR: (a) τ⃗ = p⃗ × E⃗. (b)(i) Φ₁ : Φ₂ = 1 : 3 (since S₁ encloses 2Q and S₂ encloses 2Q + 4Q = 6Q); (b)(ii) Φ₁′ = 2Q / (ε₀ε_r) (decreases by factor 1/ε_r).",
    [
      "Main: Note Van de Graaff generator is a pre-rationalised legacy topic; explain corona discharge + ΔV > 0 inside shell!",
      "OR (b): Check the figure carefully! 4Q sits BETWEEN S₁ and S₂, so S₂ encloses 2Q + 4Q = 6Q!",
    ],
    "Main (Van de Graaff Generator — Pre-Rationalised Syllabus): A high-voltage electrostatic generator built on two principles: (1) corona discharge from sharp points, and (2) total charge transfer from an inner conducting sphere (radius r, charge q) to an enclosing outer hollow shell (radius R, charge Q). The potential difference between inner and outer spheres is V(r) − V(R) = (q/4πε₀)(1/r − 1/R) > 0, completely independent of Q! So whenever connected by a wire, charge ALWAYS flows outward to the shell, building potentials of several million volts. Spray comb deposits + charge onto an insulating moving belt, which carries it upward to a collector comb connected to the large dome. **Use:** accelerating protons, deuterons, α-particles for nuclear physics experiments. **Limitations:** (1) maximum voltage capped by dielectric breakdown of air (~3 × 10⁶ V/m, mitigated via pressurized N₂/SF₆ gas); (2) large bulky size and low beam current.\nOR (a): Couple force qE × arm 2a sin θ ⇒ τ⃗ = p⃗ × E⃗.\n(b)(i) From the diagram, S₁ encloses charge 2Q, while S₂ encloses BOTH 2Q and 4Q, i.e., 2Q + 4Q = 6Q. Therefore Φ₁ = 2Q/ε₀ and Φ₂ = 6Q/ε₀ ⇒ **Φ₁ / Φ₂ = 2Q / 6Q = 1 : 3**.\n(b)(ii) Introducing a dielectric of relative permittivity ε_r inside S₁ replaces ε₀ by ε = ε₀ε_r: Φ₁′ = 2Q / (ε₀ε_r) = Φ₁ / ε_r. Thus the electric flux through S₁ decreases by a factor of ε_r.",
    [
      "Main: V_inner − V_outer = (q/4πε₀)(1/r − 1/R) > 0 always drives charge to outer shell.",
      "Main: Use = accelerate charged particles; Limitations = air breakdown & large size.",
      "OR (a): τ = qE(2a sin θ) = pE sin θ ⇒ τ⃗ = p⃗ × E⃗.",
      "OR (b): q_S₁ = 2Q, q_S₂ = 2Q + 4Q = 6Q ⇒ Φ₁ : Φ₂ = 1 : 3; with dielectric ε_r, Φ₁′ = Φ₁/ε_r.",
    ],
    "OR (b) trap: S₂ encloses BOTH 2Q AND 4Q = 6Q ⇒ ratio 2 : 6 = 1 : 3!",
    "OR (b) Figure dhyan se dekho: 4Q, S₁ aur S₂ ke BEECH mein hai! Toh S₂ ke andar total 2Q + 4Q = 6Q hai → ratio = 2/6 = 1 : 3. Dielectric ε_r dalne pe Φ₁ → Φ₁/ε_r.",
    {
      img: "c12-phy-ch01-q164-concentric-spheres",
      alt: "Concentric spherical Gaussian surfaces S1 enclosing 2Q and S2 enclosing both 2Q and 4Q",
      ncertRef: "NCERT Class 12 Physics (Pre-2023 Ch. 2 Legacy) & Ch. 1 (Sec. 1.8–1.9)",
    }
  ),

  // Q165 [2012] — Legacy Van de Graaff Generator + Infinite Sheet OR
  sub(
    165, 5, 2012, "Medium", T_LEGACY, S_VDG,
    "Explain the principle of a device that can build up high voltages of the order of a few million volts. Draw a schematic diagram and explain the working of this device. Is there any restriction on the upper limit of the high voltages set up in this machine? Explain.\nOR\n(a) Define electric flux. Write its S.I. units.\n(b) Using Gauss's law, prove that the electric field at a point due to a uniformly charged infinite plane sheet is independent of the distance from it.\n(c) How is the field directed if (i) the sheet is positively charged, (ii) negatively charged?",
    "Main: Van de Graaff generator (principle: corona discharge + charge transfer from inner sphere to outer hollow shell since V(r) − V(R) = (q/4πε₀)(1/r − 1/R) > 0). Upper limit IS restricted by dielectric breakdown of surrounding air (~3 × 10⁶ V/m), leaking charge away from the dome.\nOR: (a) Φ = ∫E⃗·dS⃗; SI unit N·m²/C (V·m). (b) E = σ/(2ε₀) (no distance variable r!). (c) (i) +σ: normally outward away from sheet; (ii) −σ: normally inward toward sheet.",
    ["Identify device = Van de Graaff generator; explain air breakdown limit (~3×10⁶ V/m)."],
    "Main (Van de Graaff Generator — Pre-Rationalised Syllabus): The device is a **Van de Graaff generator**. **Principle:** (1) Discharging action of sharp points (corona discharge), and (2) when a small conducting sphere (radius r, charge q) is connected inside a larger hollow conducting shell (radius R, charge Q), ΔV = V_inner − V_outer = (q/4πε₀)(1/r − 1/R) > 0 regardless of Q, so charge always transfers to the outer dome. **Working:** A DC source feeds positive charge to a sharp lower spray comb, ionizing air and depositing charge onto an insulating motor-driven belt. At the top inside the large hollow dome, a sharp collector comb removes the charge and transfers it to the dome's outer surface, raising its potential steadily to millions of volts. **Upper-limit restriction:** Yes — once the surface field of the dome reaches the dielectric breakdown strength of surrounding air (~3 × 10⁶ V/m), air ionizes and charge leaks off as sparks. (Limit is raised by enclosing the machine in pressurized gas/steel tank.)\nOR: (a) Φ = ∫E⃗·dS⃗; SI unit N·m²/C (or V·m). (b) Pillbox crossing infinite sheet gives 2EA = σA/ε₀ ⇒ E = σ/(2ε₀), which contains no distance term — hence independent of distance. (c) (i) Positive sheet: normally outward (away from sheet); (ii) Negative sheet: normally inward (toward sheet).",
    [
      "Main: Van de Graaff generator — corona discharge + inner-to-outer charge flow (ΔV > 0).",
      "Main: Belt carries charge up from spray comb to collector comb inside hollow metal dome.",
      "Main: Upper voltage limited by air dielectric breakdown (~3 × 10⁶ V/m).",
      "OR: Φ = ∫E⃗·dS⃗ (N·m²/C); 2EA = σA/ε₀ ⇒ E = σ/(2ε₀) (independent of distance); +σ outward, −σ inward.",
    ],
    "Device building millions of volts = Van de Graaff generator (capped by air breakdown ~3×10⁶ V/m).",
    "High-voltage device = Van de Graaff generator (legacy syllabus). Limit air ke breakdown (~3×10⁶ V/m) se fix hoti hai. OR: E = σ/(2ε₀) distance se independent (+σ bahar, −σ andar).",
    { ncertRef: "NCERT Class 12 Physics (Pre-2023 Ch. 2 Legacy) & Ch. 1 (Sec. 1.7, 1.10)" }
  ),

  // Q166 [2010]
  sub(
    166, 5, 2010, "Easy", T_GAUSS_APP, S_WIRE,
    "State Gauss's theorem in electrostatics. Apply it to find the electric field strength at a point near a long straight conductor carrying electric charge.",
    "Gauss's theorem: ∮E⃗·dS⃗ = q_enc / ε₀.\nElectric field near infinite line charge: E = λ / (2πε₀r) radially outward (for +λ).",
    ["State Gauss's theorem clearly, then apply to a coaxial cylinder of radius r and length l."],
    "Gauss's theorem states that the total outward electric flux through any closed surface in free space is 1/ε₀ times the net charge enclosed within it: Φ = ∮E⃗·dS⃗ = q_enc / ε₀.\nConsider an infinitely long straight conductor carrying uniform linear charge density λ. Construct a coaxial cylindrical Gaussian surface of radius r and length l:\n• On both flat circular end-caps, E⃗ is perpendicular to area vector dS⃗ (cos 90° = 0), so end-cap flux = 0.\n• On the curved wall of area 2πrl, E⃗ is everywhere parallel to dS⃗ and constant in magnitude, so Φ = E(2πrl).\n• Enclosed charge: q_enc = λl.\nBy Gauss's law: E(2πrl) = λl/ε₀ ⇒ E = λ / (2πε₀r).",
    [
      "State Gauss's theorem: ∮E⃗·dS⃗ = q_enc / ε₀.",
      "Construct coaxial Gaussian cylinder (radius r, length l).",
      "Φ_caps = 0; Φ_curved = E(2πrl); q_enc = λl.",
      "Equate: E(2πrl) = λl/ε₀ ⇒ E = λ / (2πε₀r).",
    ],
    "Always include vector/direction remark: radially outward for +λ, inward for −λ.",
    "Gauss law state karo → coaxial cylinder pe E(2πrl) = λl/ε₀ ⇒ E = λ/(2πε₀r).",
    { ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.9 & 1.10)" }
  ),

  // Q167 [2010]
  sub(
    167, 5, 2010, "Easy", T_FIELD, S_FIELD_PT,
    "What is the magnitude of a point electric charge chosen so that the electric field due to it at a point 50 cm away has magnitude 2.0 N C⁻¹?",
    "5.56 × 10⁻¹¹ C (≈ 55.6 pC)",
    ["Use E = kq/r² with r = 0.50 m and k = 9 × 10⁹ N·m²/C²."],
    "Given E = 2.0 N/C and r = 50 cm = 0.50 m (so r² = 0.25 m²). From E = kq/r²:\nq = E r² / k = (2.0 × 0.25) / (9 × 10⁹) = 0.5 / (9 × 10⁹) = 5.56 × 10⁻¹¹ C (55.6 pC).",
    [
      "Convert distance: r = 50 cm = 0.50 m ⇒ r² = 0.25 m².",
      "q = Er²/k = (2.0 × 0.25) / (9 × 10⁹) = 5.56 × 10⁻¹¹ C (55.6 pC).",
    ],
    "q = 0.5 / (9×10⁹) = (5/9) × 10⁻¹⁰ = 5.56 × 10⁻¹¹ C.",
    "r = 0.5 m ⇒ q = Er²/k = (2 × 0.25)/(9×10⁹) = 5.56 × 10⁻¹¹ C (55.6 pC).",
    { ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.6)" }
  ),

  // Q168 [2008]
  sub(
    168, 5, 2008, "Easy", T_GAUSS_APP, S_SHELL,
    "(a) Using Gauss's law, derive an expression for the electric field intensity at any point outside a uniformly charged thin spherical shell of radius R and charge density σ C/m². Draw the field lines when the charge density of the sphere is (i) positive, (ii) negative.\n(b) A uniformly charged conducting sphere of 2.5 m in diameter has a surface charge density of 100 μC/m². Calculate the\n(i) charge on the sphere, and\n(ii) total electric flux passing through the sphere.",
    "(a) E = σR² / (ε₀r²) (radial outward for +σ, radial inward for −σ).\n(b) (i) Q = 1.96 × 10⁻³ C (≈ 1.96 mC); (ii) Φ = 2.22 × 10⁸ N·m²/C.",
    [
      "(b) Watch DIAMETER vs RADIUS trap! Diameter D = 2.5 m ⇒ R = 1.25 m!",
      "Area = πD² = 4πR² = π(6.25) ≈ 19.635 m².",
    ],
    "(a) Charge on shell Q = 4πR²σ. Concentric Gaussian sphere of radius r > R gives E(4πr²) = 4πR²σ/ε₀ ⇒ E = σR²/(ε₀r²). Field lines are straight and radial: (i) outward for +σ, (ii) inward for −σ.\n(b) Diameter D = 2.5 m ⇒ radius R = 1.25 m, surface charge density σ = 100 × 10⁻⁶ C/m² = 10⁻⁴ C/m².\n(i) Total charge: Q = σ × 4πR² = σ × πD² = (10⁻⁴) × π × (2.5)² = 6.25π × 10⁻⁴ ≈ 1.96 × 10⁻³ C (1.96 mC).\n(ii) By Gauss's law, total outward flux: Φ = Q / ε₀ = (1.9635 × 10⁻³) / (8.854 × 10⁻¹²) ≈ 2.22 × 10⁸ N·m²/C.",
    [
      "(a) E(4πr²) = 4πR²σ/ε₀ ⇒ E = σR²/(ε₀r²); radial outward (+σ), inward (−σ).",
      "(b)(i) R = 2.5/2 = 1.25 m; Q = 4πR²σ = π(2.5)²(10⁻⁴) ≈ 1.96 × 10⁻³ C.",
      "(b)(ii) Φ = Q/ε₀ = (1.9635×10⁻³)/(8.854×10⁻¹²) ≈ 2.22 × 10⁸ N·m²/C.",
    ],
    "Diameter trap! Always halve D = 2.5 m → R = 1.25 m (or use area = πD² directly)!",
    "Diameter trap se bacho: D = 2.5 m ⇒ R = 1.25 m! Q = πD²σ = 1.96×10⁻³ C; Φ = Q/ε₀ = 2.22×10⁸ N·m²/C.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.9 & 1.10)" }
  ),

  // Q169 [2008] — CRITICAL FIX using exact diagram charges q, −4q, +2q (NOT q, q, −4q)!
  sub(
    169, 5, 2008, "Medium", T_DIPOLE, S_DIP_T,
    "(a) Derive an expression for the torque experienced by an electric dipole kept in a uniform electric field.\n(b) Calculate the work done to dissociate the system of three charges (q, −4q, +2q) placed on the vertices of an equilateral triangle of side 10 cm as shown in the figure.",
    "(a) τ = pE sin θ (vector form: τ⃗ = p⃗ × E⃗).\n(b) W_ext = +10kq² / l = +9.0 × 10¹¹ q² J (where l = 0.10 m and q is in coulomb).",
    [
      "(b) Sum ALL three pairs directly from the diagram: (q, −4q), (−4q, +2q), and (+2q, q)!",
      "Work to dissociate to infinity is W_ext = U_∞ − Uᵢ = −Uᵢ.",
    ],
    "(a) In uniform electric field E⃗, forces +qE⃗ and −qE⃗ form a couple with perpendicular arm 2a sin θ, giving torque τ = (qE)(2a sin θ) = pE sin θ, or τ⃗ = p⃗ × E⃗.\n(b) Reading the exact charges from the diagram: **q**, **−4q**, and **+2q** at the vertices of an equilateral triangle of side l = 10 cm = 0.10 m. Initial electrostatic potential energy:\nUᵢ = (k/l)[(q)(−4q) + (−4q)(+2q) + (+2q)(q)] = (k/l)(−4q² − 8q² + 2q²) = −10kq² / l.\nWork done by external agent to dissociate the system to infinite separation (U_∞ = 0):\nW_ext = U_∞ − Uᵢ = 0 − (−10kq²/l) = +10kq² / l = 10 × (9 × 10⁹) q² / 0.10 = +9.0 × 10¹¹ q² J.\n(Note: the source PDF solution erroneously substituted charges q, q, −4q instead of the diagram's q, −4q, +2q.)",
    [
      "(a) Couple torque: τ = qE(2a sin θ) = pE sin θ ⇒ τ⃗ = p⃗ × E⃗.",
      "(b) Exact diagram charges: q, −4q, +2q; side l = 10 cm = 0.10 m.",
      "(b) Uᵢ = (k/l)(−4 − 8 + 2)q² = −10kq²/l.",
      "(b) W_ext = −Uᵢ = +10kq²/l = +9.0 × 10¹¹ q² J.",
    ],
    "Quick check: (−4 − 8 + 2) = −10 ⇒ W = +10(9×10⁹/0.1)q² = +9.0 × 10¹¹ q² J!",
    "Diagram mein exact charges q, −4q, +2q hain! Uᵢ = (−4−8+2)kq²/0.1 = −9×10¹¹ q² J ⇒ dissociate karne ka work W_ext = +9.0×10¹¹ q² J. (PDF solution ne galat q, q, −4q use kiya tha!)",
    {
      img: "c12-phy-ch01-q169-triangle-10cm",
      alt: "Equilateral triangle of side 10 cm with charges q, -4q, and +2q at its vertices",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8) & Ch. 2 (Sec. 2.7)",
    }
  ),
];
