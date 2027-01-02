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
  S_MOTION,
  S_FLUX,
  S_DIP_E,
  S_DIP_T,
  S_GAUSS_LAW,
  S_GAUSS_NON,
  S_WIRE,
  S_SHEET,
  S_SHELL,
  S_POT_LINK,
  S_CAP_LINK,
} from "./helpers.js";

export const PART5 = [
  // Q136 [2023 • Set 55-3-1] — Section D (4-Mark Case Study, only 4M Q in booklet)
  sub(
    136, 4, 2023, "Medium", T_LINK, S_CAP_LINK,
    "A beam of electrons moving horizontally with a velocity of 3 × 10⁷ m/s enters a region between two plates (length 3 cm, separation 1 cm) as shown in the figure. A suitable potential difference is applied across the plates such that the electron beam just strikes the edge of the lower plate.\nAnswer the following questions based on the above:\n(a) How long does an electron take to strike the edge?\n(b) What is the shape of the path followed by the electron and why?\n(c) Find the potential difference applied.\nOR\n(c) Find the magnitude and direction of the magnetic field which should be created in the space between the plates so that the electron beam goes straight undeviated.",
    "(a) t = 1.0 × 10⁻⁹ s (1 ns).\n(b) Parabolic path (uniform horizontal velocity + constant perpendicular downward acceleration).\n(c) V = 568.75 V (≈ 569 V).\nOR (c): B = 1.90 × 10⁻³ T (≈ 1.9 mT), directed OUT of the plane of the page (+k̂, perpendicular to both v⃗ and E⃗).",
    [
      "(a) t = L / v₀ = 0.03 / (3 × 10⁷) = 10⁻⁹ s.",
      "(c) Here d = 1 cm = 0.01 m, so y = d/2 = 0.005 m; V = mv₀²d²/(eL²). Notice d is half of Q104, so V is 1/4 of 2275 V = 568.75 V!",
      "OR (c): Velocity selector condition: qE = qv₀B ⇒ B = E/v₀ = V/(d v₀).",
    ],
    "Given: v₀ = 3 × 10⁷ m/s, plate length L = 3 cm = 0.03 m, separation d = 1 cm = 0.01 m, vertical deflection y = d/2 = 0.005 m, e = 1.6 × 10⁻¹⁹ C, m = 9.1 × 10⁻³¹ kg.\n(a) Since there is no horizontal electric force, horizontal velocity stays constant: t = L/v₀ = 0.03 / (3 × 10⁷) = 1.0 × 10⁻⁹ s (1 ns).\n(b) The path is **parabolic**: x = v₀t (uniform) and y = (1/2)at² with constant downward acceleration a = eE/m. Eliminating t yields y = [eE/(2mv₀²)]x², which is a parabola.\n(c) Using y = (1/2)(eV/md)t² with y = d/2: V = 2myd/(et²) = mv₀²d²/(eL²) = [9.1×10⁻³¹ × (3×10⁷)² × (0.01)²] / [1.6×10⁻¹⁹ × (0.03)²] = 568.75 V (≈ 569 V).\nOR (c): For the electron beam to travel undeviated, magnetic Lorentz force must balance electric force: e v₀ B = e E ⇒ B = E/v₀ = (V/d)/v₀ = (568.75 / 0.01) / (3 × 10⁷) ≈ 1.90 × 10⁻³ T (1.9 mT). Direction: Since the electron deflects downward, the electric force F⃗_E is downward (upper plate negative, lower plate positive, so E⃗ points upward). To balance F⃗_E, the magnetic force F⃗_B = −e(v⃗ × B⃗) must point upward (+ĵ). With v⃗ along +î, we require î × B̂ = −ĵ ⇒ B̂ = +k̂, so B⃗ points **OUT of the page (+k̂)**.",
    [
      "(a) t = L/v₀ = 0.03 / (3 × 10⁷) = 1.0 × 10⁻⁹ s.",
      "(b) Parabolic path: x = v₀t and y = (1/2)(eE/m)t² ⇒ y ∝ x².",
      "(c) V = mv₀²d²/(eL²) = 568.75 V (≈ 569 V).",
      "OR (c): B = E/v₀ = (V/d)/v₀ ≈ 1.90 × 10⁻³ T, directed out of the plane (+k̂) to oppose downward electric force on the electron.",
    ],
    "Since d = 1 cm (half of Q104's 2 cm), V drops by 2² = 4× → 2275/4 = 568.75 V! And B = E/v₀ = 1.90 mT.",
    "(a) t = 0.03/(3×10⁷) = 1 ns. (b) Parabolic path (y ∝ x²). (c) V = mv₀²d²/(eL²) = 568.75 V. OR: B = E/v₀ = 1.90 mT (out of page, +k̂ — kyunki e⁻ par F⃗_E neeche hai toh F⃗_B upar chahiye).",
    {
      set: "55-3-1",
      img: "c12-phy-ch01-q136-electron-plates",
      alt: "Electron beam entering horizontally between parallel plates 3 cm long and 1 cm apart",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.6) & Ch. 4 (Sec. 4.3)",
    }
  ),

  // Q137 [2026 • Set 55-1-1] — includes Current Electricity cells-in-parallel OR
  sub(
    137, 5, 2026, "Hard", T_LINK, S_CAP_LINK,
    "(a) An electric dipole consists of two point charges q and −q separated by a distance 2a. Derive an expression for the electric field due to this dipole at a point distant r from the centre of the dipole on the equatorial plane. Write the expression for the electric field at a far off point, i.e. r ≫ a.\n(b) A dipole is placed in x–y plane such that charges +q and −q are located at x = a and x = b respectively. There exists an electric field E⃗ = 2x î N/C in the region. Calculate the force and torque experienced by the dipole.\nOR\n(a) Two cells of emf E₁ and E₂ with internal resistances r₁ and r₂ respectively, are connected in parallel by connecting their positive terminals together and negative terminals together. Deduce an expression for equivalent emf and equivalent internal resistance of the combination.\n(b) A parallel combination, as stated in (a) above, of two cells of emfs E and 3E and internal resistances R each is connected across a resistance 2R. Find the current that flows through resistance 2R.",
    "Main: (a) E_eq = −(1/4πε₀)[p⃗/(r² + a²)³/²]; for r ≫ a, E_eq = −(1/4πε₀)(p⃗/r³). (b) F⃗_net = 2q(a − b) î N; τ⃗ = 0.\nOR: (a) E_eq = (E₁r₂ + E₂r₁)/(r₁ + r₂), r_eq = r₁r₂/(r₁ + r₂). (b) I = 4E / (5R).",
    [
      "Main (b): Force on +q at x = a is q(2a î); force on −q at x = b is −q(2b î). Add them! Notice p⃗ and E⃗ are both along ±x ⇒ sin θ = 0 ⇒ τ = 0!",
      "OR (b): Parallel combination of (E, R) and (3E, R) gives E_eq = (E + 3E)/2 = 2E and r_eq = R/2; then I = E_eq / (r_eq + 2R).",
    ],
    "Main (a): For point P on the equatorial plane at distance r from centre of dipole (+q, −q; separation 2a), distance to each charge is √(r² + a²). Magnitudes E₊ = E₋ = kq/(r² + a²). Vertical components cancel; horizontal components add antiparallel to p⃗: E_eq = 2E₊ cos θ = (1/4πε₀)[p/(r² + a²)³/²] (since cos θ = a/√(r²+a²) and p = 2qa). For r ≫ a: E_eq = (1/4πε₀)(p/r³) opposite to p⃗.\n(b) In E⃗ = 2x î N/C: force on +q at x = a is F⃗₊ = +q(2a î) = 2qa î; force on −q at x = b is F⃗₋ = −q(2b î) = −2qb î.\n• Net force: F⃗_net = F⃗₊ + F⃗₋ = 2q(a − b) î N.\n• Net torque: Dipole axis lies along x-axis (p⃗ ∥ x) and electric field E⃗ also lies along x-axis (θ = 0° or 180°). Since sin 0° = sin 180° = 0, τ⃗ = 0.\nOR (a): For two cells in parallel with common terminal voltage V: I₁ = (E₁ − V)/r₁ and I₂ = (E₂ − V)/r₂. Total current I = I₁ + I₂ = (E₁/r₁ + E₂/r₂) − V(1/r₁ + 1/r₂). Solving for V gives V = E_eq − I r_eq where E_eq = (E₁r₂ + E₂r₁)/(r₁ + r₂) and r_eq = r₁r₂/(r₁ + r₂).\n(b) Putting E₁ = E, E₂ = 3E, r₁ = r₂ = R: E_eq = (ER + 3ER)/(2R) = 2E, and r_eq = R/2. Connected across external load 2R: I = E_eq / (2R + r_eq) = 2E / (2R + R/2) = 2E / (5R/2) = 4E / (5R).",
    [
      "Main (a): E_eq = (1/4πε₀)[p/(r² + a²)³/²] (−p̂); far off (r ≫ a): kp/r³ (−p̂).",
      "Main (b): F⃗_net = 2qa î − 2qb î = 2q(a − b) î N; τ⃗ = 0 (dipole & field both collinear with x-axis).",
      "OR (a): I = I₁ + I₂ ⇒ E_eq = (E₁r₂ + E₂r₁)/(r₁ + r₂), 1/r_eq = 1/r₁ + 1/r₂.",
      "OR (b): E_eq = 2E, r_eq = R/2 ⇒ I = 2E / (2.5R) = 4E / (5R).",
    ],
    "Main (b): Collinear E⃗(x) = 2x î ⇒ F = q(E_a − E_b) = 2q(a − b) î, τ = 0! OR (b): avg(E, 3E) = 2E, R ∥ R = R/2 ⇒ I = 2E/2.5R = 4E/5R.",
    "Main (b): F = 2qa î − 2qb î = 2q(a−b) î; p⃗ aur E⃗ dono x-axis pe hain so torque = 0. OR (b): E_eq = 2E, r_eq = R/2 → I = 2E/(2.5R) = 4E/(5R).",
    { set: "55-1-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8) & Ch. 3 (Sec. 3.10)" }
  ),

  // Q138 [2026 • Set 55-3-1]
  sub(
    138, 5, 2026, "Medium", T_GAUSS_APP, S_WIRE,
    "(i) Two infinitely long straight wires having linear charge densities −λ and 3λ are held vertically parallel to each other, distance r apart in free space. Find the nature and magnitude of the force per unit length exerted by one wire on the other.",
    "Magnitude: 3λ² / (2πε₀r) N/m; Nature: Attractive (opposite charge signs).",
    [
      "Field of wire 1 (−λ) at distance r is E = λ/(2πε₀r).",
      "Force per unit length on wire 2 (charge 3λ per metre) is f = |λ₂| E.",
    ],
    "By Gauss's law, the magnitude of the electric field created by wire 1 (linear charge density λ₁ = −λ) at perpendicular distance r is E₁ = |λ₁| / (2πε₀r) = λ / (2πε₀r). Wire 2 lies along this field and carries charge λ₂ = 3λ per unit length. Thus the magnitude of the electrostatic force per unit length exerted on wire 2 (and equally on wire 1 by Newton's third law) is:\nf = |λ₂| E₁ = (3λ) × [λ / (2πε₀r)] = 3λ² / (2πε₀r).\nBecause the wires carry opposite signs (−λ and +3λ), the force between them is **attractive**.",
    [
      "Field of wire 1 at distance r: E₁ = λ / (2πε₀r).",
      "Force per unit length on wire 2: f = |λ₂| E₁ = (3λ) · λ/(2πε₀r) = 3λ²/(2πε₀r).",
      "Opposite signs (−λ, +3λ) ⇒ attractive force.",
    ],
    "Force/length between parallel charged wires = |λ₁λ₂| / (2πε₀r)!",
    "Formula yaad rakho: f = |λ₁λ₂|/(2πε₀r) = 3λ²/(2πε₀r). Opposite signs (−λ, +3λ) hain isliye attractive!",
    { set: "55-3-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.10)" }
  ),

  // Q139 [2026 • Set 55-3-1]
  sub(
    139, 5, 2026, "Hard", T_GAUSS_APP, S_SHELL,
    "(ii) A small hollow conducting sphere of radius r₁ is given a charge Q. It is surrounded by a concentric conducting spherical shell of inner radius r₂ and outer radius r₃, having charge −3Q. If a point charge 2q were kept at the centre, find:\n(I) the electric flux through a concentric spherical Gaussian surface of radius x for (1) x < r₁, and (2) r₁ < x < r₂.\n(II) electric field at a point distant x from the centre for (1) x > r₃, and (2) r₁ < x < r₂.\n(III) surface charge density on the inner surface of (1) sphere, and (2) shell.",
    "(I) (1) x < r₁: Φ = 2q/ε₀; (2) r₁ < x < r₂: Φ = (Q + 2q)/ε₀.\n(II) (1) x > r₃: E = (2q − 2Q)/(4πε₀x²) = (q − Q)/(2πε₀x²); (2) r₁ < x < r₂: E = (Q + 2q)/(4πε₀x²).\n(III) (1) Inner surface of sphere: σ_{1,in} = −2q/(4πr₁²); (2) Inner surface of shell: σ_{2,in} = −(Q + 2q)/(4πr₂²).",
    [
      "Track induced charges layer by layer outward: centre (2q) → sphere inner (−2q) → sphere outer (Q + 2q) → shell inner (−(Q + 2q)) → shell outer (−3Q + Q + 2q = 2q − 2Q)!",
    ],
    "Layer-by-layer charge conservation + Gauss's law (E = 0 inside both conducting walls):\n• Centre point charge: +2q.\n• Inner surface of sphere (radius r₁): induced −2q ⇒ outer surface of sphere carries Q − (−2q) = Q + 2q.\n• Inner surface of shell (radius r₂): induced −(Q + 2q) ⇒ outer surface of shell carries −3Q − [−(Q + 2q)] = 2q − 2Q.\n\n(I) Electric flux (Φ = q_enc/ε₀):\n  (1) x < r₁: q_enc = 2q ⇒ Φ = 2q / ε₀.\n  (2) r₁ < x < r₂: q_enc = 2q + Q ⇒ Φ = (Q + 2q) / ε₀.\n\n(II) Electric field (E = q_enc / 4πε₀x²):\n  (1) x > r₃: q_enc = 2q + Q + (−3Q) = 2q − 2Q ⇒ E = (q − Q) / (2πε₀x²) (radially outward if q > Q).\n  (2) r₁ < x < r₂: q_enc = Q + 2q ⇒ E = (Q + 2q) / (4πε₀x²).\n\n(III) Inner surface charge densities:\n  (1) Sphere inner surface (radius r₁): σ_sphere,in = −2q / (4πr₁²).\n  (2) Shell inner surface (radius r₂): σ_shell,in = −(Q + 2q) / (4πr₂²).",
    [
      "Charge tracking: centre +2q → sphere inner −2q, sphere outer Q+2q → shell inner −(Q+2q), shell outer 2q−2Q.",
      "(I) Φ(x<r₁) = 2q/ε₀; Φ(r₁<x<r₂) = (Q+2q)/ε₀.",
      "(II) E(x>r₃) = (2q−2Q)/(4πε₀x²) = (q−Q)/(2πε₀x²); E(r₁<x<r₂) = (Q+2q)/(4πε₀x²).",
      "(III) σ_sphere,in = −2q/(4πr₁²); σ_shell,in = −(Q+2q)/(4πr₂²).",
    ],
    "Always write the 5-layer charge ladder first (centre → in₁ → out₁ → in₂ → out₂); then every answer takes 2 seconds!",
    "Layer-by-layer charge likho: +2q → (−2q, Q+2q) → (−(Q+2q), 2q−2Q). Bas phir q_enc/ε₀ aur q_enc/(4πε₀x²) seedha plug karo!",
    { set: "55-3-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.9 & 1.10)" }
  ),

  // Q140 [2025 • Set 55-2-1]
  sub(
    140, 5, 2025, "Medium", T_GAUSS, S_GAUSS_LAW,
    "(i) What is difference between an open surface and a closed surface? Draw elementary surface vector dS⃗ for a spherical surface S.\n(ii) Define electric flux through a surface. Give the significance of a Gaussian surface. A charge outside a Gaussian surface does not contribute to total electric flux through the surface. Why?\n(iii) A small spherical shell S₁ has point charges q₁ = −3 μC, q₂ = −2 μC and q₃ = 9 μC inside it. This shell is enclosed by another big spherical shell S₂. A point charge Q is placed in between the two surfaces S₁ and S₂. If the electric flux through the surface S₂ is four times the flux through surface S₁, find charge Q.",
    "(i) Open surface has a boundary edge and does not enclose a volume; closed surface has no boundary and encloses a volume. For a sphere, dS⃗ points radially outward along r̂.\n(ii) Φ = ∫E⃗·dS⃗; Gaussian surface exploits symmetry to evaluate E easily; external field lines enter and exit closed surfaces equally (net flux = 0).\n(iii) Q = +12 μC.",
    [
      "(iii) First find total charge inside S₁: q_S₁ = −3 − 2 + 9 = +4 μC.",
      "Set Φ₂ = 4Φ₁ ⇒ (q_S₁ + Q) = 4 q_S₁ ⇒ Q = 3 q_S₁!",
    ],
    "(i) An **open surface** (like a flat disc or open bowl) has a boundary curve and does not enclose a 3D volume; its normal vector direction is chosen by convention. A **closed surface** (like a sphere or cube) has no boundary and completely encloses a volume; its area vector dS⃗ is uniquely directed **outward** everywhere (radially outward along r̂ for a sphere).\n(ii) Electric flux Φ = ∫E⃗·dS⃗ is the scalar measure of electric field lines passing normally through a surface. A **Gaussian surface** is an imaginary closed surface chosen with the same symmetry as the charge distribution so E⃗ can be factored out of the surface integral to compute electric fields effortlessly. A charge outside a Gaussian surface sends as many field lines INTO the surface as LEAVE it, so inward (negative) flux and outward (positive) flux cancel identically to zero.\n(iii) Charge enclosed inside S₁: q_S₁ = −3 − 2 + 9 = +4 μC. Charge enclosed inside S₂: q_S₂ = q_S₁ + Q = 4 + Q μC. Given Φ₂ = 4Φ₁ ⇒ q_S₂/ε₀ = 4(q_S₁/ε₀) ⇒ 4 + Q = 4(4) = 16 ⇒ Q = 12 μC.",
    [
      "(i) Open = has boundary, no enclosed volume; Closed = no boundary, encloses volume (dS⃗ radially outward for sphere).",
      "(ii) Φ = ∫E⃗·dS⃗; external charges give equal inward and outward flux (sum = 0).",
      "(iii) q_S₁ = −3 − 2 + 9 = +4 μC.",
      "(iii) Φ₂ = 4Φ₁ ⇒ 4 + Q = 16 ⇒ Q = +12 μC.",
    ],
    "Shortcut: Φ₂ = 4Φ₁ ⇒ Q = 3 × q_S₁ = 3 × 4 μC = +12 μC!",
    "(iii) S₁ ke andar total charge = −3 − 2 + 9 = +4 μC. Φ₂ = 4Φ₁ ⇒ 4 + Q = 16 ⇒ Q = +12 μC.",
    { set: "55-2-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.7 & 1.9)" }
  ),

  // Q141 [2025 • Set 55-4-1] — includes Ch. 2 Potential/PE links
  sub(
    141, 5, 2025, "Hard", T_LINK, S_POT_LINK,
    "(a) (i) Two point charges +q and −q are held at (a, 0) and (−a, 0) in x–y plane. Obtain an expression for the net electric field due to the charges at a point (0, y). Hence, find electric field at a far off point (y ≫ a).\n(ii) Three point charges of −2 nC, −1 nC, and +5 nC are kept at the vertices A, B and C of an equilateral triangle of side 0.2 m. Find the total amount of work done in shifting the charges from A to A₁, B to B₁ and C to C₁. Here A₁, B₁ and C₁ are the midpoints of sides AB, BC and CA, respectively.\nOR\n(b) (i) Show that Gauss's theorem is consistent with Coulomb's law. Using it, derive an expression for the electric field due to a uniformly charged thin spherical shell of radius r at a point at a distance y from the centre of the shell such that (I) y > r, and (II) y < r.\n(ii) A point charge of +2 nC is kept at the origin of a three-dimensional coordinate system. Find the type and magnitude of the charge which should be kept at (0, 0, −6 m) so that the potential due to the system becomes zero at (0, 0, 2 m).",
    "Main (a): (i) E⃗ = −(1/4πε₀)[2qa / (y² + a²)³/²] î (far off: −2qa/(4πε₀y³) î). (ii) W = −5.85 × 10⁻⁷ J (−0.585 μJ).\nOR (b): (i) (I) E = Q/(4πε₀y²); (II) E = 0. (ii) Negative charge, q = −8 nC.",
    [
      "Main (a)(ii): Midpoints A₁, B₁, C₁ form a smaller equilateral triangle of side a/2 = 0.1 m! So U_f = 2 Uᵢ ⇒ W = U_f − Uᵢ = Uᵢ!",
      "OR (b)(ii): Distance from origin (0,0,0) to (0,0,2) is 2 m; distance from (0,0,−6) to (0,0,2) is 8 m! Set V₁ + V₂ = 0.",
    ],
    "Main (a)(i): Point P(0, y) lies on the perpendicular bisector of dipole (−q at −a, +q at +a; p⃗ = 2qa î). Each charge lies at √(y² + a²), giving E₊ = E₋ = kq/(y² + a²). Vertical (y) components cancel; horizontal (x) components both point along −î: E⃗ = −2E₊ cos θ î = −(1/4πε₀)[2qa / (y² + a²)³/²] î. For y ≫ a: E⃗ ≈ −(1/4πε₀)(2qa/y³) î = −p⃗/(4πε₀y³).\n(ii) Side of △ABC is l = 0.2 m; pairwise product sum Σqᵢq_j = (−2)(−1) + (−1)(5) + (5)(−2) = (2 − 5 − 10) × 10⁻¹⁸ = −13 × 10⁻¹⁸ C². Initial PE: Uᵢ = k Σqᵢq_j / l = (9×10⁹)(−13×10⁻¹⁸)/0.2 = −5.85 × 10⁻⁷ J. The midpoints A₁, B₁, C₁ form an equilateral triangle of side l/2 = 0.1 m, so final PE U_f = 2Uᵢ. Work done: W = U_f − Uᵢ = 2Uᵢ − Uᵢ = Uᵢ = −5.85 × 10⁻⁷ J.\nOR (b)(i): For a point charge q at centre of sphere radius R, Coulomb's law gives E = q/(4πε₀R²) outward; integrating Φ = E·4πR² = q/ε₀ recovers Gauss's law. Applying Gauss's law to thin shell (radius r, charge Q): (I) y > r ⇒ E(4πy²) = Q/ε₀ ⇒ E = Q/(4πε₀y²); (II) y < r ⇒ q_enc = 0 ⇒ E = 0.\n(ii) At P(0, 0, 2 m), r₁ = 2 m (from origin) and r₂ = 2 − (−6) = 8 m (from −6 m). Setting V = 0: k(+2 nC)/2 + kq/8 = 0 ⇒ q/8 = −1 nC ⇒ q = −8 nC (negative charge of magnitude 8 nC).",
    [
      "Main (a)(i): E⃗(0, y) = −(1/4πε₀)[2qa / (y² + a²)³/²] î; y ≫ a ⇒ −p⃗/(4πε₀y³).",
      "Main (a)(ii): Σqᵢq_j = −13 × 10⁻¹⁸ C²; Uᵢ = (9×10⁹)(−13×10⁻¹⁸)/0.2 = −5.85 × 10⁻⁷ J; U_f = 2Uᵢ ⇒ W = Uᵢ = −5.85 × 10⁻⁷ J.",
      "OR (b)(i): ∮E⃗·dS⃗ = [q/(4πε₀R²)](4πR²) = q/ε₀; shell (I) y > r: kQ/y², (II) y < r: 0.",
      "OR (b)(ii): 2/2 + q/8 = 0 ⇒ q = −8 nC.",
    ],
    "Main (a)(ii): Halving triangle side doubles U ⇒ W = U_f − Uᵢ = Uᵢ! OR (b)(ii): r₂/r₁ = 8/2 = 4 ⇒ q = −4 × 2 = −8 nC!",
    "Main (a)(ii): Midpoint triangle ki side aadhi (0.1 m) hai toh U double ho jaati hai → W = U_f − Uᵢ = Uᵢ = −5.85×10⁻⁷ J. OR (b)(ii): 2/2 + q/8 = 0 ⇒ q = −8 nC.",
    { set: "55-4-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8–1.10) & Ch. 2 (Sec. 2.3, 2.7)" }
  ),

  // Q142 [2024 • Set 55-2-1] — CRITICAL FIX on OR (b)(ii) using exact diagram distances r₁=10 cm, r₂=20 cm!
  sub(
    142, 5, 2024, "Hard", T_GAUSS_APP, S_WIRE,
    "(a) (i) Obtain an expression for the electric potential due to a small dipole of dipole moment p, at a point r from its centre, for much larger distances compared to the size of the dipole.\n(ii) Three point charges q, 2q and nq are placed at the vertices of an equilateral triangle. If the potential energy of the system is zero, find the value of n.\nOR\n(b) (i) State Gauss's Law in electrostatics. Apply this to obtain the electric field E at a point near a uniformly charged infinite plane sheet.\n(ii) Two long straight wires 1 and 2 are kept as shown in the figure (30 cm apart; P is 10 cm below wire 1 and 20 cm above wire 2). The linear charge densities of the two wires are λ₁ = 10 μC/m and λ₂ = −20 μC/m. Find the net force F⃗ experienced by an electron held at point P.",
    "Main (a): (i) V = (1/4πε₀)(p cos θ / r²) = (1/4πε₀)(p⃗·r̂ / r²). (ii) n = −2/3.\nOR (b): (i) E = σ/(2ε₀). (ii) F⃗ = +5.76 × 10⁻¹³ ĵ N (magnitude 5.76 × 10⁻¹³ N directed upward toward wire 1).",
    [
      "Main (a)(ii): Set (q)(2q) + (2q)(nq) + (nq)(q) = 0!",
      "OR (b)(ii): Check diagram distances carefully! r₁ = 10 cm = 0.10 m (below +λ₁ → field points −ĵ); r₂ = 20 cm = 0.20 m (above −λ₂ → field also points −ĵ!).",
    ],
    "Main (a)(i): For a dipole (−q, +q; separation 2a) and far point P(r, θ) with r ≫ a: r₁ ≈ r − a cos θ and r₂ ≈ r + a cos θ. Thus V = kq(1/r₁ − 1/r₂) = kq[(r₂ − r₁)/(r₁r₂)] ≈ kq(2a cos θ)/r² = (1/4πε₀)(p cos θ / r²).\n(ii) Potential energy of equilateral system (side l): U = (k/l)[(q)(2q) + (2q)(nq) + (nq)(q)] = (kq²/l)(2 + 3n) = 0 ⇒ n = −2/3.\nOR (b)(i): Gauss's law: ∮E⃗·dS⃗ = q_enc/ε₀. Pillbox across infinite sheet (density σ): 2EA = σA/ε₀ ⇒ E = σ/(2ε₀).\n(ii) Reading the exact distances from the figure: wire 1 (λ₁ = +10 μC/m) and wire 2 (λ₂ = −20 μC/m) are 30 cm apart; point P lies 10 cm below wire 1 (r₁ = 0.10 m) and therefore 30 − 10 = 20 cm above wire 2 (r₂ = 0.20 m). Since 2k = 1.8 × 10¹⁰ N·m²/C²:\n• Field from +λ₁ (repels +1 downward, −ĵ): E⃗₁ = −(2kλ₁/r₁) ĵ = −[(1.8×10¹⁰)(10×10⁻⁶)/0.10] ĵ = −1.8 × 10⁶ ĵ N/C.\n• Field from −λ₂ (attracts +1 downward, −ĵ): E⃗₂ = −(2k|λ₂|/r₂) ĵ = −[(1.8×10¹⁰)(20×10⁻⁶)/0.20] ĵ = −1.8 × 10⁶ ĵ N/C.\n• Net field at P: E⃗_net = −3.6 × 10⁶ ĵ N/C.\n• Force on electron (q = −1.6 × 10⁻¹⁹ C): F⃗ = qE⃗_net = (−1.6 × 10⁻¹⁹)(−3.6 × 10⁶ ĵ) = +5.76 × 10⁻¹³ ĵ N (upward, toward wire 1).\n(Note: the source PDF solution erroneously used r₁ = r₂ = 0.5 m, ignoring the 10 cm & 30 cm figure labels.)",
    [
      "Main (a)(i): V = (1/4πε₀)(p cos θ / r²); (ii) 2 + 3n = 0 ⇒ n = −2/3.",
      "OR (b)(ii): r₁ = 0.10 m, r₂ = 0.20 m (from figure labels 10 cm and 30 cm).",
      "E⃗₁ = −1.8×10⁶ ĵ N/C; E⃗₂ = −1.8×10⁶ ĵ N/C ⇒ E⃗_net = −3.6 × 10⁶ ĵ N/C.",
      "Force on electron: F⃗ = (−1.6×10⁻¹⁹)(−3.6×10⁶ ĵ) = +5.76 × 10⁻¹³ ĵ N.",
    ],
    "Main (ii): 2 + 3n = 0 ⇒ n = −2/3. OR (ii): Both fields point −ĵ and equal 1.8×10⁶ each → E_net = −3.6×10⁶ ĵ → F = +5.76×10⁻¹³ ĵ N!",
    "Main (ii): 2 + 3n = 0 ⇒ n = −2/3. OR (ii): Diagram se r₁ = 10 cm, r₂ = 20 cm! Dono fields −ĵ mein 1.8×10⁶ N/C → E_net = −3.6×10⁶ ĵ → electron pe force = +5.76×10⁻¹³ ĵ N! (PDF solution ne galat 0.5 m use kiya tha.)",
    {
      set: "55-2-1",
      img: "c12-phy-ch01-q142-two-wires-p",
      alt: "Two parallel wires lambda1 = +10 uC/m and lambda2 = -20 uC/m separated by 30 cm with point P 10 cm below wire 1",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.10) & Ch. 2 (Sec. 2.4, 2.7)",
    }
  ),

  // Q143 [2024 • Set 55-3-1]
  sub(
    143, 5, 2024, "Easy", T_GAUSS_APP, S_SHELL,
    "(i) A charge +Q is placed on a thin conducting spherical shell of radius R. Use Gauss's theorem to derive an expression for the electric field at a point lying (i) inside and (ii) outside the shell.\n(ii) Show that the electric field for same charge density (σ) is twice in case of a conducting plate or surface than in a non-conducting sheet.",
    "(i) Inside (r < R): E = 0; Outside (r > R): E = Q/(4πε₀r²).\n(ii) Non-conducting thin sheet: E_sheet = σ/(2ε₀); Conducting plate/surface: E_cond = σ/ε₀ = 2 E_sheet.",
    ["Compare pillbox flux: thin sheet has flux through TWO faces (2EA), conductor surface has E = 0 inside so only ONE face (EA)!"],
    "(i) Thin spherical shell (radius R, charge +Q): (a) Inside (r < R): concentric Gaussian sphere encloses q_enc = 0 ⇒ E(4πr²) = 0 ⇒ E = 0. (b) Outside (r > R): concentric Gaussian sphere encloses q_enc = Q ⇒ E(4πr²) = Q/ε₀ ⇒ E = Q/(4πε₀r²).\n(ii) • For a uniformly charged infinite **non-conducting thin sheet** (density σ), a cylindrical pillbox crossing the sheet has non-zero outward flux through BOTH flat faces: 2EA = σA/ε₀ ⇒ E_sheet = σ/(2ε₀).\n• For a **conducting plate / surface** (density σ on the outer face), electric field inside the conductor is identically zero (E = 0), so a pillbox with one face inside and one outside yields flux through ONLY ONE face: EA = σA/ε₀ ⇒ E_cond = σ/ε₀ = 2 E_sheet.",
    [
      "(i) r < R: q_enc = 0 ⇒ E = 0; r > R: E(4πr²) = Q/ε₀ ⇒ E = Q/(4πε₀r²).",
      "(ii) Non-conducting sheet pillbox (2 faces): 2EA = σA/ε₀ ⇒ E_sheet = σ/(2ε₀).",
      "(ii) Conducting surface pillbox (1 outer face, E = 0 inside): EA = σA/ε₀ ⇒ E_cond = σ/ε₀ = 2E_sheet.",
    ],
    "2 faces (sheet) → σ/(2ε₀); 1 face (conductor) → σ/ε₀ (exactly 2× stronger!).",
    "Sheet mein dono sides se flux (2EA = σA/ε₀ → σ/2ε₀). Conductor ke andar E = 0 toh sirf ek face (EA = σA/ε₀ → σ/ε₀ = double!).",
    { set: "55-3-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.10)" }
  ),

  // Q144 [2024 • Set 55-4-1]
  sub(
    144, 5, 2024, "Medium", T_GAUSS, S_GAUSS_NON,
    "(i) Using Gauss's law, show that the electric field at a point due to a uniformly charged infinite plane sheet is given by E⃗ = (σ/2ε₀) n̂ where symbols have their usual meanings.\n(ii) Electric field in a region is given by E⃗ = (5x² + 2) î, where E is in N/C and x is in metres. A cube of side 10 cm is placed in the region as shown in the figure (one corner at origin O, x from 0 to 0.1 m). Calculate (1) the electric flux through the cube, and (2) the net charge enclosed by the cube.",
    "(i) E⃗ = (σ / 2ε₀) n̂.\n(ii) (1) Φ_net = 5 × 10⁻⁴ N·m²/C; (2) q_enc = 4.43 × 10⁻¹⁵ C.",
    [
      "At left face x = 0: E_L = 2 N/C (inward flux = −2A). At right face x = 0.1 m: E_R = 5(0.01) + 2 = 2.05 N/C (outward flux = +2.05A).",
    ],
    "(i) Using a cylindrical Gaussian pillbox of cap area A crossing the infinite sheet perpendicularly: Φ = 2EA = σA/ε₀ ⇒ E⃗ = (σ/2ε₀) n̂.\n(ii) Cube side a = 10 cm = 0.1 m ⇒ face area A = a² = 0.01 m². Four faces parallel to x-axis give 0 flux.\n• Left face (x = 0, normal −î): E_L = 5(0)² + 2 = 2 N/C ⇒ Φ_L = −2 × 0.01 = −0.02 N·m²/C.\n• Right face (x = 0.1 m, normal +î): E_R = 5(0.1)² + 2 = 2.05 N/C ⇒ Φ_R = +2.05 × 0.01 = +0.0205 N·m²/C.\n(1) Net outward flux: Φ_net = Φ_R + Φ_L = 0.0205 − 0.02 = 5 × 10⁻⁴ N·m²/C.\n(2) Net charge enclosed: q_enc = ε₀ Φ_net = (8.854 × 10⁻¹²)(5 × 10⁻⁴) ≈ 4.43 × 10⁻¹⁵ C.",
    [
      "(i) Pillbox: 2EA = σA/ε₀ ⇒ E⃗ = (σ/2ε₀) n̂.",
      "(ii) A = (0.1)² = 0.01 m²; E_L(x=0) = 2 N/C, E_R(x=0.1) = 2.05 N/C.",
      "(ii)(1) Φ_net = (2.05 − 2) × 0.01 = 5 × 10⁻⁴ N·m²/C.",
      "(ii)(2) q_enc = ε₀ Φ_net ≈ 4.43 × 10⁻¹⁵ C.",
    ],
    "Constant +2 cancels between left and right faces! Only 5x²·A = 5(0.1)²(0.01) = 5×10⁻⁴ survives!",
    "Constant 2 dono faces pe cancel ho gaya! Sirf ΔE × A = 5(0.1)² × 0.01 = 5×10⁻⁴ N·m²/C, q = ε₀Φ = 4.43×10⁻¹⁵ C.",
    {
      set: "55-4-1",
      img: "c12-phy-ch01-q144-cube-origin",
      alt: "Cube of side 10 cm placed at origin O in electric field E = (5x^2 + 2) i-hat",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.9 & 1.10)",
    }
  ),

  // Q145 [2024 • Set 55-5-1]
  sub(
    145, 5, 2024, "Easy", T_GAUSS_APP, S_WIRE,
    "(i) A thin spherical shell of radius R has a uniform surface charge density σ. Using Gauss's law, deduce an expression for electric field (i) outside and (ii) inside the shell.\n(ii) Two long straight thin wires AB and CD have linear charge densities 10 μC/m and −20 μC/m, respectively. They are kept parallel to each other at a distance 1 m. Find magnitude and direction of the net electric field at a point midway between them.",
    "(i) Outside (r > R): E = σR²/(ε₀r²) = Q/(4πε₀r²); Inside (r < R): E = 0.\n(ii) E_net = 1.08 × 10⁶ N/C, directed from wire AB (+10 μC/m) toward wire CD (−20 μC/m).",
    [
      "(ii) Midpoint is r = 0.5 m from BOTH wires! Field of +10 pushes toward CD, field of −20 pulls toward CD — they ADD!",
    ],
    "(i) Total charge on shell Q = 4πR²σ. Outside (r > R): E(4πr²) = 4πR²σ/ε₀ ⇒ E = σR²/(ε₀r²) = Q/(4πε₀r²). Inside (r < R): q_enc = 0 ⇒ E = 0.\n(ii) Midpoint distance from each wire is r = 1/2 = 0.5 m. Using 2k = 1.8 × 10¹⁰ N·m²/C²:\n• Field from AB (+10 μC/m, directed toward CD): E₁ = 2kλ₁/r = (1.8×10¹⁰)(10×10⁻⁶)/0.5 = 3.6 × 10⁵ N/C.\n• Field from CD (−20 μC/m, also directed toward CD): E₂ = 2k|λ₂|/r = (1.8×10¹⁰)(20×10⁻⁶)/0.5 = 7.2 × 10⁵ N/C.\nAdding both in the same direction (AB → CD): E_net = (3.6 + 7.2) × 10⁵ = 10.8 × 10⁵ = 1.08 × 10⁶ N/C, directed from AB toward CD.",
    [
      "(i) r > R: E = σR²/(ε₀r²) = Q/(4πε₀r²); r < R: E = 0.",
      "(ii) r = 0.5 m; E₁ = 3.6 × 10⁵ N/C (toward CD), E₂ = 7.2 × 10⁵ N/C (toward CD).",
      "(ii) E_net = 1.08 × 10⁶ N/C directed from wire AB toward wire CD.",
    ],
    "Opposite charges ADD fields at midpoint: 2k(|λ₁|+|λ₂|)/r = (1.8×10¹⁰)(30×10⁻⁶)/0.5 = 1.08×10⁶ N/C!",
    "Midpoint (r = 0.5 m) pe +10 CD ki taraf push karega aur −20 bhi CD ki taraf pull karega → E_net = 2k(10+20)×10⁻⁶/0.5 = 1.08×10⁶ N/C (AB → CD).",
    { set: "55-5-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.10)" }
  ),

  // Q146 [2023 • Set 55-1-1]
  sub(
    146, 5, 2023, "Easy", T_COULOMB, S_COUL_2,
    "(i) State Coulomb's law in electrostatics and write it in vector form, for two charges.\n(ii) 'Gauss's law is based on the inverse-square dependence on distance contained in the Coulomb's law.' Explain.\n(iii) Two charges A (charge q) and B (charge 2q) are located at points (0, 0) and (a, a) respectively. Let î and ĵ be the unit vectors along x-axis and y-axis respectively. Find the force exerted by A on B, in terms of î and ĵ.",
    "(i) F⃗₁₂ = (1/4πε₀)(q₁q₂/r₁₂²) r̂₁₂.\n(ii) Surface area of sphere grows as r² while Coulomb field falls as 1/r²; the exact cancellation leaves Φ = q/ε₀ independent of radius.\n(iii) F⃗_BA = (q² / (4√2 πε₀a²)) (î + ĵ).",
    [
      "(iii) Displacement vector r⃗ = (a î + a ĵ) has magnitude r = a√2 ⇒ r³ = 2√2 a³!",
      "Substitute in F⃗ = k q(2q) r⃗ / r³.",
    ],
    "(i) Coulomb's law states that the electrostatic force between two stationary point charges q₁ and q₂ in vacuum is directly proportional to the product of their magnitudes and inversely proportional to the square of the distance between them, acting along the line joining them. Vector form (force on q₁ due to q₂): F⃗₁₂ = (1/4πε₀)(q₁q₂ / |r⃗₁ − r⃗₂|³)(r⃗₁ − r⃗₂).\n(ii) For a point charge q surrounded by a sphere of radius r, Coulomb's law gives E ∝ 1/r² while the surface area element grows as dS ∝ r². Thus the product E·dS cancels r² exactly, making total flux Φ = q/ε₀ independent of r and shape. Any deviation from the exact 1/r² power law would violate Gauss's law.\n(iii) Position vectors: r⃗_A = 0, r⃗_B = a î + a ĵ ⇒ r⃗_AB = r⃗_B − r⃗_A = a(î + ĵ), magnitude |r⃗_AB| = a√2, cube |r⃗_AB|³ = 2√2 a³.\nForce exerted by A on B:\nF⃗_BA = (1/4πε₀)[q(2q) / (2√2 a³)] · a(î + ĵ) = [q² / (4√2 πε₀a²)] (î + ĵ).",
    [
      "(i) F⃗ = (1/4πε₀)(q₁q₂/r²) r̂ (along line joining charges).",
      "(ii) In ∮E⃗·dS⃗, E ∝ 1/r² cancels dS ∝ r² exactly → flux independent of radius.",
      "(iii) r⃗ = a(î + ĵ), |r⃗| = a√2, |r⃗|³ = 2√2 a³.",
      "(iii) F⃗ = k(2q²)[a(î + ĵ)] / (2√2 a³) = [q² / (4√2 πε₀a²)](î + ĵ).",
    ],
    "Always use r⃗/r³ (not r⃗/r²) in vector Coulomb's law: (2q²a)/(2√2 a³) = q²/(√2 a²).",
    "(iii) r⃗ = a(î + ĵ), r = a√2, r³ = 2√2 a³. F⃗ = k(2q²)a(î+ĵ)/(2√2 a³) = [q²/(4√2 πε₀a²)](î + ĵ).",
    {
      set: "55-1-1",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.5 & 1.9)",
      topicParts: [
        {
          partLabel: "Part (i)",
          topic: T_COULOMB,
          subtopic: S_COUL_2,
          question: "State Coulomb's law in electrostatics and write it in vector form, for two charges.",
          answer: "F⃗₁₂ = (1/4πε₀)(q₁q₂/r₁₂²) r̂₁₂ (along the line joining the two charges).",
          hints: [
            "State both proportionality to product of charges and inverse-square dependence on separation r.",
            "Write vector form using unit vector r̂₁₂ or displacement vector (r⃗₁ − r⃗₂)/|r⃗₁ − r⃗₂|³.",
          ],
          steps: [
            "State magnitude: F = (1/4πε₀)|q₁q₂|/r² acting along the line joining the charges.",
            "Vector form (force on q₁ due to q₂): F⃗₁₂ = (1/4πε₀)(q₁q₂ / |r⃗₁ − r⃗₂|³)(r⃗₁ − r⃗₂).",
          ],
          solutions: {
            board: "Coulomb's law states that the electrostatic force between two stationary point charges q₁ and q₂ in vacuum is directly proportional to the product of their magnitudes and inversely proportional to the square of the distance between them, acting along the line joining them.\nVector form (force on q₁ due to q₂): F⃗₁₂ = (1/4πε₀)(q₁q₂ / r₁₂²) r̂₁₂ = (1/4πε₀)(q₁q₂ / |r⃗₁ − r⃗₂|³)(r⃗₁ − r⃗₂), where r̂₁₂ points from q₂ toward q₁.",
            shortcut: "Use F⃗₁₂ = kq₁q₂ (r⃗₁ − r⃗₂)/|r⃗₁ − r⃗₂|³ — remember the cube in denominator when writing r⃗ instead of r̂!",
            hinglish: "Force ∝ q₁q₂ aur ∝ 1/r² (line joining charges ke along). Vector form: F⃗₁₂ = (1/4πε₀)(q₁q₂/r₁₂²) r̂₁₂.",
          },
          ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.5)",
        },
        {
          partLabel: "Part (ii)",
          topic: T_GAUSS,
          subtopic: S_GAUSS_LAW,
          question: "'Gauss's law is based on the inverse-square dependence on distance contained in the Coulomb's law.' Explain.",
          answer: "Surface area of a sphere grows as r² while Coulomb electric field falls as 1/r²; the exact cancellation leaves total flux Φ = q/ε₀ independent of radius.",
          hints: [
            "Write E from Coulomb's law (∝ 1/r²) and spherical surface area element dS (∝ r²).",
            "Multiply E·dS over the closed sphere to show r² cancels exactly.",
          ],
          steps: [
            "For a point charge q at the centre of a sphere of radius r, Coulomb's law gives E = q/(4πε₀r²).",
            "Total flux Φ = ∮E⃗·dS⃗ = [q/(4πε₀r²)] × (4πr²) = q/ε₀.",
            "The r² factors cancel strictly because of the inverse-square law; any deviation from 1/r² would make Φ depend on r and violate Gauss's law.",
          ],
          solutions: {
            board: "For a point charge q enclosed at the centre of a concentric sphere of radius r, Coulomb's law gives a radial electric field E = q/(4πε₀r²) (proportional to 1/r²), while the area of the spherical surface is 4πr² (proportional to r²).\nTherefore the total electric flux is Φ = ∮E⃗·dS⃗ = [q/(4πε₀r²)](4πr²) = q/ε₀, independent of radius r (and of the shape of the closed surface). Any deviation from the exact inverse-square (1/r²) power law in Coulomb's law would prevent this cancellation and violate Gauss's law.",
            shortcut: "E ∝ 1/r² × Area ∝ r² ⇒ r² cancels ⇒ Φ = q/ε₀ independent of r!",
            hinglish: "Coulomb's law se E ∝ 1/r² aur sphere area ∝ r² — dono exact cancel ho jaate hain, isliye flux Φ = q/ε₀ radius r se independent rehta hai.",
          },
          ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.9)",
        },
        {
          partLabel: "Part (iii)",
          topic: T_COULOMB,
          subtopic: S_COUL_N,
          question: "Two charges A (charge q) and B (charge 2q) are located at points (0, 0) and (a, a) respectively. Let î and ĵ be the unit vectors along x-axis and y-axis respectively. Find the force exerted by A on B, in terms of î and ĵ.",
          answer: "F⃗_BA = [q² / (4√2 πε₀a²)](î + ĵ).",
          hints: [
            "Write displacement vector from A to B: r⃗_AB = r⃗_B − r⃗_A = a(î + ĵ).",
            "Compute |r⃗_AB| = a√2 and |r⃗_AB|³ = 2√2 a³, then apply F⃗_BA = k q_A q_B r⃗_AB / |r⃗_AB|³.",
          ],
          steps: [
            "Position vectors: r⃗_A = 0 and r⃗_B = a î + a ĵ ⇒ r⃗_AB = a(î + ĵ).",
            "Magnitude: |r⃗_AB| = a√2 ⇒ |r⃗_AB|³ = 2√2 a³.",
            "Force exerted by A on B: F⃗_BA = (1/4πε₀)[q(2q) / (2√2 a³)] a(î + ĵ) = [q² / (4√2 πε₀a²)](î + ĵ).",
          ],
          solutions: {
            board: "Position vectors: r⃗_A = 0, r⃗_B = a î + a ĵ. The displacement vector from A to B is r⃗_AB = r⃗_B − r⃗_A = a(î + ĵ), with magnitude |r⃗_AB| = a√2 and |r⃗_AB|³ = 2√2 a³.\nBy the vector form of Coulomb's law (basis of the principle of superposition in 2D components), the force exerted by A on B is:\nF⃗_BA = (1/4πε₀)[q(2q) / (2√2 a³)] · a(î + ĵ) = [q² / (4√2 πε₀a²)](î + ĵ).",
            shortcut: "Always use r⃗/r³ (not r⃗/r²): (2q²a)/(2√2 a³) = q²/(√2 a²), times 1/(4πε₀) ⇒ q²/(4√2 πε₀a²)(î + ĵ).",
            hinglish: "r⃗ = a(î + ĵ), |r⃗| = a√2, |r⃗|³ = 2√2 a³. Formula lagao: F⃗_BA = k(2q²)a(î+ĵ)/(2√2 a³) = [q²/(4√2 πε₀a²)](î + ĵ).",
          },
          ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.5 & 1.6)",
        },
      ],
    }
  ),

  // Q147 [2023 • Set 55-1-1] — verified exact figure A(+q), B(−q), C(−q), D(+q)!
  sub(
    147, 5, 2023, "Medium", T_DIPOLE, S_DIP_E,
    "(i) Derive an expression for the electric field at a point on the equatorial plane of an electric dipole consisting of charges q and −q separated by a distance 2a.\n(ii) The distance of a far off point on the equatorial plane of an electric dipole is halved. How will the electric field be affected for the dipole?\n(iii) Two identical electric dipoles are placed along the diagonals of a square ABCD of side √2 m as shown in the figure (A: +q, B: −q, C: −q, D: +q). Obtain the magnitude and direction of the net electric field at the centre (O) of the square.",
    "(i) E_eq = (1/4πε₀)[p / (r² + a²)³/²] antiparallel to p⃗ (≈ kp/r³ for r ≫ a).\n(ii) Electric field becomes **8 times** larger.\n(iii) E_net = 2√2 kq = q / (√2 πε₀) N/C (horizontally from AD toward BC, i.e., +î).",
    [
      "(ii) Far-off dipole field E ∝ 1/r³ ⇒ halving r multiplies E by 2³ = 8.",
      "(iii) Diagonal = √2 × √2 = 2 m ⇒ OA = OB = OC = OD = 1 m! Sum fields of all 4 charges at O: vertical parts cancel, horizontal parts all point rightward toward BC!",
    ],
    "(i) Equatorial derivation (same as Q116): E_eq = 2E₊ cos θ = (1/4πε₀)[p/(r² + a²)³/²] opposite to p⃗; for r ≫ a, E_eq = (1/4πε₀)(p/r³).\n(ii) Since E ∝ 1/r³ for a far-off point, changing r → r/2 gives E′ = E / (1/2)³ = 8E (becomes 8 times larger).\n(iii) Square side = √2 m ⇒ diagonal length = √2 × √2 = 2 m ⇒ half-diagonal OA = OB = OC = OD = 1 m. From the figure, A = +q (top-left), B = −q (top-right), C = −q (bottom-right), D = +q (bottom-left):\n• Diagonal AC: +q at A pushes down-right (along OC), −q at C pulls down-right (along OC) → E_AC = 2kq/1² = 2kq along OC.\n• Diagonal BD: +q at D pushes up-right (along OB), −q at B pulls up-right (along OB) → E_BD = 2kq/1² = 2kq along OB.\nBecause the diagonals meet at 90°, the vertical components cancel and horizontal components add rightward (from side AD toward side BC): E_net = √(E_AC² + E_BD²) = √(4 + 4) kq = 2√2 kq = q / (√2 πε₀) N/C (directed horizontally from AD toward BC, +î).",
    [
      "(i) E_eq = (1/4πε₀)[p/(r² + a²)³/²] antiparallel to p⃗.",
      "(ii) E ∝ 1/r³ ⇒ r → r/2 makes E′ = 2³E = 8E.",
      "(iii) Half-diagonal r = 1 m; E_AC = 2kq (along OC), E_BD = 2kq (along OB), angle = 90°.",
      "(iii) E_net = 2√2 kq = q / (√2 πε₀) N/C, pointing horizontally from AD toward BC (+î).",
    ],
    "(ii) r halved ⇒ 8× field! (iii) Pair AC gives 2kq (down-right), BD gives 2kq (up-right) at 90° ⇒ 2√2 kq rightward!",
    "(ii) E ∝ 1/r³ ⇒ r aadha karne se field 8 guna! (iii) Half-diagonal = 1 m. Diagonal AC se 2kq (down-right) aur BD se 2kq (up-right) → 90° resultant = 2√2 kq = q/(√2 πε₀) (AD se BC ki taraf).",
    {
      set: "55-1-1",
      img: "c12-phy-ch01-q147-square-diagonals",
      alt: "Square ABCD of side root 2 m with A(+q), B(-q), C(-q), D(+q) forming two dipoles along diagonals meeting at O",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.6 & 1.8)",
    }
  ),

  // Q148 [2023 • Set 55-2-1]
  sub(
    148, 5, 2023, "Medium", T_GAUSS_APP, S_WIRE,
    "(i) Use Gauss's law to obtain an expression for the electric field due to an infinitely long thin straight wire with uniform linear charge density λ.\n(ii) An infinitely long positively charged straight wire has a linear charge density λ. An electron is revolving in a circle with a constant speed v such that the wire passes through the centre, and is perpendicular to the plane, of the circle. Find the kinetic energy of the electron in terms of magnitudes of its charge and linear charge density λ on the wire.\n(iii) Draw a graph of kinetic energy as a function of linear charge density λ.",
    "(i) E = λ / (2πε₀r).\n(ii) KE = eλ / (4πε₀) (independent of orbit radius r!).\n(iii) Straight line passing through the origin (KE ∝ λ, slope = e/(4πε₀)).",
    [
      "(ii) Equate inward electric force eE = eλ/(2πε₀r) to centripetal force mv²/r — notice r cancels out!",
      "Divide both sides by 2 to get (1/2)mv² directly.",
    ],
    "(i) Applying Gauss's law to a coaxial cylinder (radius r, length l): E(2πrl) = λl/ε₀ ⇒ E = λ/(2πε₀r).\n(ii) Electrostatic attraction of the wire on the revolving electron provides the centripetal force:\nmv²/r = eE = e[λ / (2πε₀r)].\nMultiplying both sides by r/2 cancels r cleanly:\nKE = (1/2)mv² = eλ / (4πε₀).\nSurprisingly, the electron's kinetic energy is independent of the circular orbit radius r and directly proportional to λ.\n(iii) Plotting KE versus λ gives a straight line passing through the origin with constant positive slope e / (4πε₀).",
    [
      "(i) Coaxial cylinder: E(2πrl) = λl/ε₀ ⇒ E = λ/(2πε₀r).",
      "(ii) mv²/r = eλ/(2πε₀r) ⇒ mv² = eλ/(2πε₀).",
      "(ii) KE = (1/2)mv² = eλ / (4πε₀) (independent of r!).",
      "(iii) KE vs λ graph: straight line through origin with slope e/(4πε₀).",
    ],
    "Classic board twist: r cancels, giving constant KE = eλ/(4πε₀) → linear graph through origin!",
    "mv²/r = eλ/(2πε₀r) → r kat gaya! KE = ½mv² = eλ/(4πε₀). KE ∝ λ ⇒ origin se guzarne wali seedhi line!",
    { set: "55-2-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.10)" }
  ),

  // Q149 [2023 • Set 55-3-1]
  sub(
    149, 5, 2023, "Medium", T_LINK, S_POT_LINK,
    "(a) (i) Define electric flux and write its SI unit.\n(ii) Use Gauss's law to obtain the expression for the electric field due to a uniformly charged infinite plane sheet.\n(iii) A cube of side L is kept in space, as shown in the figure (corner at origin O, x from 0 to L). An electric field E⃗ = (Ax + B) î exists in the region. Find the net charge enclosed by the cube.\nOR\n(b) (i) Define electric potential at a point and write its SI unit.\n(ii) Two capacitors are connected in series. Derive an expression of the equivalent capacitance of the combination.\n(iii) Two point charges +q and −q are located at points (3a, 0) and (0, 4a) respectively in x–y plane. A third charge Q is kept at the origin. Find the value of Q, in terms of q and a, so that the electrostatic potential energy of the system is zero.",
    "Main (a): (i) Φ = ∫E⃗·dS⃗; SI unit N·m²/C (V·m). (ii) E = σ/(2ε₀). (iii) q_enc = ε₀ A L³.\nOR (b): (i) V = W_∞ / q₀; SI unit volt (J/C). (ii) 1/C_s = 1/C₁ + 1/C₂ ⇒ C_s = C₁C₂/(C₁+C₂). (iii) Q = (12/5)q = 2.4q.",
    [
      "Main (a)(iii): Constant B cancels between left (x = 0) and right (x = L) faces; only AL × L² = AL³ survives!",
      "OR (b)(iii): Distances are r₁₂ = 5a, r_01 = 3a, r_02 = 4a! Set k[−q²/(5a) + Qq/(3a) − Qq/(4a)] = 0.",
    ],
    "Main (a)(i): Electric flux Φ = ∫E⃗·dS⃗ (SI unit N·m²/C or V·m). (ii) Pillbox crossing sheet: 2EA = σA/ε₀ ⇒ E = σ/(2ε₀).\n(iii) Left face (x = 0): Φ_L = −BL²; Right face (x = L): Φ_R = (AL + B)L². Other four faces have 0 flux. Net flux Φ_net = Φ_R + Φ_L = AL³. By Gauss's law: q_enc = ε₀ Φ_net = ε₀ A L³.\nOR (b)(i): Electric potential at a point is the work done per unit positive test charge by an external agent in bringing it slowly from infinity to that point (SI unit: volt = J/C).\n(ii) In series, both capacitors hold the same charge Q while V = V₁ + V₂ = Q/C₁ + Q/C₂. Since V = Q/C_s, dividing by Q gives 1/C_s = 1/C₁ + 1/C₂ ⇒ C_s = C₁C₂/(C₁ + C₂).\n(iii) Coordinates: +q at (3a, 0), −q at (0, 4a), Q at (0, 0). Pairwise distances: r₁₂ = √((3a)² + (4a)²) = 5a; r₀₁ = 3a; r₀₂ = 4a. Setting total PE U = 0:\nk[q(−q)/(5a) + Qq/(3a) + Q(−q)/(4a)] = 0 ⇒ −q/5 + Q(1/3 − 1/4) = 0 ⇒ Q(1/12) = q/5 ⇒ Q = (12/5)q = 2.4q!",
    [
      "Main (a)(iii): Φ_net = (AL + B)L² − BL² = AL³ ⇒ q_enc = ε₀AL³.",
      "OR (b)(ii): Series: V = V₁ + V₂ ⇒ 1/C_s = 1/C₁ + 1/C₂.",
      "OR (b)(iii): Distances are 3a, 4a, 5a ⇒ −q²/(5a) + Qq/(3a) − Qq/(4a) = 0.",
      "OR (b)(iii): Q(1/3 − 1/4) = q/5 ⇒ Q/12 = q/5 ⇒ Q = (12/5)q = 2.4q.",
    ],
    "OR (b)(iii): 3-4-5 right triangle! 1/3 − 1/4 = 1/12 ⇒ Q = 12q/5 = 2.4q!",
    "Main (iii): Constant B cancel → Φ = AL³ → q = ε₀AL³. OR (iii): 3-4-5 triangle! Q(1/3 − 1/4) = q/5 ⇒ Q = (12/5)q = 2.4q.",
    {
      set: "55-3-1",
      img: "c12-phy-ch01-q144-cube-origin",
      alt: "Cube of side L placed at origin O in electric field E = (Ax + B) i-hat",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.9–1.10) & Ch. 2 (Sec. 2.2, 2.7, 2.13)",
    }
  ),

  // Q150 [2020 • Set 55-1-1]
  sub(
    150, 5, 2020, "Easy", T_GAUSS_APP, S_SHELL,
    "Using Gauss's law, derive expression for electric field due to a spherical shell of uniform charge distribution σ and radius R at a point lying at a distance x from the centre of shell, such that\n(i) 0 < x < R, and\n(ii) x > R.",
    "(i) For 0 < x < R (inside): E = 0.\n(ii) For x > R (outside): E = σR² / (ε₀x²) = Q / (4πε₀x²).",
    ["Use Q = 4πR²σ and concentric Gaussian spheres of radius x."],
    "Total charge on the uniformly charged spherical shell of radius R and surface charge density σ is Q = 4πR²σ.\n(i) Inside the shell (0 < x < R): Choose a concentric Gaussian sphere of radius x < R. Because all charge resides strictly on the outer surface of the shell, the enclosed charge is q_enc = 0. By Gauss's law: E(4πx²) = 0 ⇒ E = 0.\n(ii) Outside the shell (x > R): Choose a concentric Gaussian sphere of radius x > R enclosing total charge Q = 4πR²σ. By spherical symmetry, E⃗ is radial and constant over the surface: E(4πx²) = Q/ε₀ = 4πR²σ/ε₀ ⇒ E = σR² / (ε₀x²) = Q / (4πε₀x²).",
    [
      "Total charge on shell: Q = 4πR²σ.",
      "(i) For 0 < x < R: q_enc = 0 ⇒ E(4πx²) = 0 ⇒ E = 0.",
      "(ii) For x > R: E(4πx²) = 4πR²σ/ε₀ ⇒ E = σR²/(ε₀x²).",
    ],
    "Watch variable name! Prompt asks in terms of σ, R, and x ⇒ σR²/(ε₀x²).",
    "Q = 4πR²σ rakho: andar (0 < x < R) E = 0; bahar (x > R) E = σR²/(ε₀x²).",
    { set: "55-1-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.10)" }
  ),

  // Q151 [2020 • Set 55-1-1]
  sub(
    151, 5, 2020, "Easy", T_GAUSS, S_GAUSS_NON,
    "An electric field is uniform and acts along +x direction in the region of positive x. It is also uniform with the same magnitude but acts in −x direction in the region of negative x. The value of the field is E = 200 N/C for x > 0 and E = −200 N/C for x < 0. A right circular cylinder of length 20 cm and radius 5 cm has its centre at the origin and its axis along the x-axis so that one flat face is at x = +10 cm and the other is at x = −10 cm. Find:\n(i) The net outward flux through the cylinder.\n(ii) The net charge present inside the cylinder.",
    "(i) Φ_net = 3.14 N·m²/C (π N·m²/C).\n(ii) q_enc = 2.78 × 10⁻¹¹ C (≈ 27.8 pC).",
    [
      "Both flat caps have positive outward flux (+EA each), so Φ_net = 2EA = 400 × π(0.05)² = π!",
    ],
    "Flat face radius r = 5 cm = 0.05 m ⇒ area A = πr² = π(0.0025) = 7.854 × 10⁻³ m².\n• Right face (x = +10 cm): E⃗ = +200 î, dS⃗ = +A î ⇒ Φ_R = +200A.\n• Left face (x = −10 cm): E⃗ = −200 î, dS⃗ = −A î ⇒ Φ_L = (−200)(−A) = +200A.\n• Curved surface: E⃗ ⊥ dS⃗ ⇒ Φ_curved = 0.\n(i) Net outward flux: Φ_net = 400A = 400 × π × 0.0025 = π ≈ 3.14 N·m²/C.\n(ii) Net enclosed charge: q_enc = ε₀ Φ_net = (8.854 × 10⁻¹²)(3.1416) ≈ 2.78 × 10⁻¹¹ C (27.8 pC).",
    [
      "Flat cap area: A = π(0.05)² = 2.5π × 10⁻³ m².",
      "Φ_R = +200A, Φ_L = +200A, Φ_curved = 0.",
      "(i) Φ_net = 400A = π ≈ 3.14 N·m²/C.",
      "(ii) q_enc = ε₀ × π ≈ 2.78 × 10⁻¹¹ C.",
    ],
    "Classic NCERT Example 1.11! 400 × 0.0025 = 1 ⇒ Φ = π = 3.14 N·m²/C!",
    "NCERT Example 1.11! Dono caps pe outward flux +200A ⇒ total = 400 × π(0.05)² = π = 3.14 N·m²/C, q = ε₀π = 2.78×10⁻¹¹ C.",
    { set: "55-1-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Example 1.11, Sec. 1.9)" }
  ),

  // Q152 [2020 • Set 55-2-1]
  sub(
    152, 5, 2020, "Medium", T_LINK, S_POT_LINK,
    "(a) Use Gauss's law to show that due to a uniformly charged spherical shell of radius R, the electric field at any point situated outside the shell at a distance r from its centre is equal to the electric field at the same point, when the entire charge on the shell were concentrated at its centre. Also plot the graph showing the variation of electric field with r, for r < R and r ≥ R.\n(b) Two point charges of +1 μC and +4 μC are kept 30 cm apart. How far from the +1 μC charge on the line joining the two charges, will the net electric field be zero?\nOR\n(a) Two point charges q₁ and q₂ are kept r distance apart in a uniform external electric field E⃗. Find the amount of work done in assembling this system of charges.\n(b) A cube of side 20 cm is kept in a region as shown in the figure (origin at one corner). An electric field exists in the region such that the potential at a point is given by V = 10x + 5, where V is in volt and x is in m. Find the (i) electric field E⃗, and (ii) total electric flux through the cube.",
    "Main: (a) E = Q/(4πε₀r²) for r ≥ R, E = 0 for r < R; (b) 10 cm from the +1 μC charge (between the two charges).\nOR: (a) W = q₁V(r⃗₁) + q₂V(r⃗₂) + q₁q₂/(4πε₀r); (b)(i) E⃗ = −10 î N/C (uniform); (b)(ii) Φ_net = 0.",
    [
      "Main (b): Like charges cancel BETWEEN them: 1/x² = 4/(30 − x)² ⇒ (30 − x)/x = 2 ⇒ x = 10 cm!",
      "OR (b): E_x = −dV/dx = −10 V/m (constant everywhere ⇒ zero net flux through any closed cube!).",
    ],
    "Main (a): Concentric Gaussian sphere of radius r > R encloses Q ⇒ E(4πr²) = Q/ε₀ ⇒ E = Q/(4πε₀r²), identical to a point charge Q at centre. Inside (r < R), E = 0. Graph rises sharply at R to σ/ε₀ and decays as 1/r².\n(b) Let the null point lie at distance x from +1 μC (between the two like charges, so 30 − x from +4 μC): k(1 μC)/x² = k(4 μC)/(30 − x)² ⇒ (30 − x)/x = 2 ⇒ 30 = 3x ⇒ x = 10 cm from +1 μC.\nOR (a): Work to bring q₁ from ∞ to r⃗₁ against external field is q₁V(r⃗₁). Work to bring q₂ from ∞ to r⃗₂ against both external field and q₁ is q₂V(r⃗₂) + kq₁q₂/r. Total work: W = q₁V(r⃗₁) + q₂V(r⃗₂) + q₁q₂/(4πε₀r).\n(b)(i) E⃗ = −(dV/dx) î = −d(10x + 5)/dx î = −10 î N/C (uniform).\n(b)(ii) Since E⃗ is uniform throughout space, inward flux on right face (−10A) cancels outward flux on left face (+10A) ⇒ Φ_net = 0.",
    [
      "Main (a): r ≥ R ⇒ E = Q/(4πε₀r²); r < R ⇒ E = 0 (plot E vs r).",
      "Main (b): 1/x = 2/(30 − x) ⇒ x = 10 cm from +1 μC.",
      "OR (a): W = q₁V(r⃗₁) + q₂V(r⃗₂) + q₁q₂/(4πε₀r).",
      "OR (b): E⃗ = −dV/dx î = −10 î N/C (uniform) ⇒ Φ_net = 0.",
    ],
    "Main (b): Null-point ratio x = d / (1 + √(q₂/q₁)) = 30/(1 + 2) = 10 cm! OR (b): Uniform E⃗ ⇒ Φ_closed = 0.",
    "Main (b): Direct shortcut x = d/(1 + √(q₂/q₁)) = 30/(1+2) = 10 cm (+1 μC se). OR (b): E⃗ = −dV/dx = −10 î N/C uniform hai → cube se total flux = 0.",
    {
      set: "55-2-1",
      img: "c12-phy-ch01-q127-shell-e-vs-r",
      alt: "Electric field E(r) versus r for a thin spherical shell",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.6, 1.10) & Ch. 2 (Sec. 2.7)",
    }
  ),
];
