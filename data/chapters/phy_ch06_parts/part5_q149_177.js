import {
  T_FAR, T_LENZ, T_MOT, T_IND, T_GEN, T_LINK,
  S_FAR_LAW, S_FAR_GRAPH, S_LENZ_DIR, S_LENZ_ENERGY,
  S_MOT_ROD, S_MOT_ROT, S_MOT_EARTH, S_SELF, S_MUTUAL, S_ENERGY, S_GEN, S_EDDY, S_TRANS, S_AC_LINK,
  sub,
} from "./helpers.js";

export const PART5 = [
  // Q149 [2026 • Set 55-1-1] — 5M
  sub(
    149, 5, 2026, "Medium", T_IND, S_SELF,
    "(a) State Faraday's law of electromagnetic induction.\n(b) Derive an expression for the self-inductance of an air-filled long solenoid of length l and cross-sectional area A having N turns.\n(c) A conducting rod of length 50 cm, with one end pivoted, is rotated with angular speed of 60 rpm in a uniform magnetic field of 4.0 mT directed perpendicular to the plane of rotation of rod. Find the emf induced in the rod.\nOR\n(a) Draw a labelled diagram of a step-up transformer. State the principle on which it works and obtain the ratio of secondary voltage to primary voltage in terms of number of turns and currents in the two coils.\n(b) The ratio of the number of turns in the primary to the secondary of an ideal transformer is 1:5. If 5 kW power at 200 V is supplied to the primary, find (i) current in the primary, and (ii) output voltage.",
    "Main: (a) ε = −N dΦ/dt; (b) L = μ₀N²A/l; (c) ε = π × 10⁻³ V ≈ 3.14 mV.\nOR: (a) V_s/V_p = N_s/N_p = I_p/I_s; (b)(i) I_p = 25 A, (ii) V_s = 1000 V.",
    [
      "Main (c): l = 0.50 m, ω = 2π(60/60) = 2π rad/s, B = 4 × 10⁻³ T.",
      "OR (b): I_p = P/V_p; V_s = V_p(N_s/N_p).",
    ],
    "Main:\n(a) Faraday's law: induced emf equals negative rate of change of magnetic flux linkage, ε = −N(dΦ/dt).\n\n(b) Inside a long solenoid, B = μ₀(N/l)I ⇒ Φ = N(BA) = μ₀N²AI/l ⇒ L = μ₀N²A/l.\n\n(c) Rotating rod: ω = 2π rad/s, l = 0.50 m, B = 4.0 × 10⁻³ T ⇒ ε = ½Bωl² = ½(4.0 × 10⁻³)(2π)(0.25) = π × 10⁻³ V ≈ 3.14 mV.\n\nOR:\n(a) Step-up transformer (mutual induction): same flux links every turn, so V_s/V_p = N_s/N_p. For ideal transformer, V_pI_p = V_sI_s ⇒ V_s/V_p = N_s/N_p = I_p/I_s.\n\n(b)(i) I_p = P/V_p = 5000/200 = 25 A.\n(ii) V_s = V_p × (N_s/N_p) = 200 × 5 = 1000 V.",
    [
      "Main: State law; derive L = μ₀N²A/l; compute ε = ½(4×10⁻³)(2π)(0.5)² = 3.14 mV.",
      "OR: Diagram + mutual induction + V_s/V_p = N_s/N_p = I_p/I_s; I_p = 25 A, V_s = 1000 V.",
    ],
    "60 rpm = 1 rev/s = 2π rad/s.",
    "Main: L = μ₀N²A/l aur ε = ½Bωl² = 3.14 mV. OR: I_p = 5000/200 = 25 A, V_s = 200 × 5 = 1000 V!",
    { set: "55-1-1", img: "c12-phy-ch06-transformer-sol", answerOnlyDiagram: true, alt: "Labelled diagram of a step-up transformer", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.4, 6.6, 6.7) & Ch. 7" }
  ),

  // Q150 [2026 • Set 55-2-1] — 5M
  sub(
    150, 5, 2026, "Easy", T_GEN, S_GEN,
    "(a) (i) With the help of a labelled diagram, explain the principle, construction and working of an a.c. generator.\n(ii) Deduce an expression for the induced emf in the coil of the generator.",
    "Principle: electromagnetic induction. ε = NBAω sin(ωt) = ε₀ sin(ωt), where ε₀ = NBAω.",
    [
      "Include labelled diagram, 4 main parts, working, and derivation from Φ = NBA cos(ωt).",
    ],
    "(i) Principle: Electromagnetic induction — changing magnetic flux through a rotating coil induces alternating emf.\n\nConstruction: Armature coil ABCD (N turns, area A), curved magnetic poles N and S, two slip rings R₁, R₂ rotating with the coil, and two stationary carbon brushes B₁, B₂ connected to the external load.\n\nWorking: Rotating the coil continuously changes the angle θ = ωt between its normal and B⃗, reversing the polarity every half rotation.\n\n(ii) Derivation: Φ = NBA cos(ωt) ⇒ ε = −dΦ/dt = NBAω sin(ωt) = ε₀ sin(ωt).",
    [
      "Labelled diagram + principle + 4 main components + working.",
      "Φ = NBA cos(ωt) ⇒ ε = −dΦ/dt = NBAω sin(ωt).",
    ],
    "Always differentiate cos(ωt) cleanly to get +ω sin(ωt)!",
    "AC generator: EMI principle, 4 parts (armature, poles, slip rings, brushes), aur ε = NBAω sin ωt!",
    { set: "55-2-1", img: "c12-phy-ch06-ac-generator-sol", answerOnlyDiagram: true, alt: "Labelled diagram of an AC generator", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.8)" }
  ),

  // Q151 [2026 • Set 55-2-1] — 5M
  sub(
    151, 5, 2026, "Easy", T_GEN, S_GEN,
    "(b) If T is the time period of the rotation of the coil, at what values of t in a cycle, the emf generated is maximum?",
    "t = T/4 and t = 3T/4 (odd multiples of T/4).",
    [
      "Set |sin(2πt/T)| = 1 for 0 ≤ t ≤ T.",
    ],
    "The instantaneous emf is ε(t) = ε₀ sin(2πt/T).\n\nIts magnitude reaches maximum (ε₀) when |sin(2πt/T)| = 1 ⇒ 2πt/T = (2n + 1)π/2 ⇒ t = (2n + 1)T/4.\n\nWithin one complete cycle (0 ≤ t ≤ T), the emf is maximum at t = T/4 and t = 3T/4 (when the coil plane is parallel to B⃗).",
    [
      "ε(t) = ε₀ sin(2πt/T).",
      "|sin(2πt/T)| = 1 ⇒ t = T/4 and t = 3T/4 in one cycle.",
    ],
    "One cycle maxima: quarter-turn (T/4) and three-quarter-turn (3T/4).",
    "Ek full cycle mein emf T/4 aur 3T/4 par maximum hota hai!",
    { set: "55-2-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.8)" }
  ),

  // Q152 [2026 • Set 55-3-1] — 5M
  sub(
    152, 5, 2026, "Easy", T_LENZ, S_LENZ_ENERGY,
    "(i) State Lenz's law and explain that it follows the law of conservation of energy.",
    "Lenz's law opposes flux change (ε = −dΦ/dt); work done against induced repulsion equals electrical/Joule heat energy generated.",
    [
      "Use the proof-by-contradiction argument (what if it attracted instead?).",
    ],
    "Lenz's law states that the direction of induced current (or emf) always opposes the change in magnetic flux that produces it (expressed by the minus sign in ε = −dΦ/dt).\n\nWhen pushing a bar magnet's N-pole into a closed coil, the near face becomes an N-pole, repelling the magnet. Mechanical work done by the external agent against this repulsion converts directly into electrical energy (I²R heat).\n\nIf the induced current instead aided the motion (S-pole), the magnet would accelerate on its own while producing electrical energy without any work — creating energy from nothing and violating conservation of energy.",
    [
      "State Lenz's law and negative sign in Faraday's law.",
      "Explain N-pole push ⇒ repulsion ⇒ work done = Joule heat.",
      "Show aiding current would violate energy conservation.",
    ],
    "Work done against opposition = electrical energy generated.",
    "Lenz's law oppose karta hai isliye hume kaam karna padta hai — wahi mechanical work electrical energy ban jata hai!",
    { set: "55-3-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.5)" }
  ),

  // Q153 [2026 • Set 55-3-1] — 5M
  sub(
    153, 5, 2026, "Easy", T_IND, S_SELF,
    "(ii) Write the dimensional formula for self-inductance.\nThe current in a coil changes from 8.0 A to 2.0 A in 0.6 s. If an average emf induced in the coil is 50 V, calculate the self-inductance of the coil.",
    "[L] = [ML²T⁻²A⁻²]; L = 5 H.",
    [
      "|ΔI| = 8.0 − 2.0 = 6.0 A; L = εΔt/|ΔI|.",
    ],
    "Dimensional formula: From ε = L(dI/dt), [L] = [ε][T]/[A] = [ML²T⁻³A⁻¹][T]/[A] = [ML²T⁻²A⁻²].\n\nNumerical: Given |ΔI| = 8.0 − 2.0 = 6.0 A, Δt = 0.6 s, and ε = 50 V.\n\nL = εΔt/|ΔI| = (50 × 0.6)/6.0 = 30/6.0 = 5 H.",
    [
      "[L] = [ML²T⁻²A⁻²].",
      "L = (50 × 0.6)/6.0 = 5 H.",
    ],
    "50 × 0.6 = 30; 30 ÷ 6 = 5 H!",
    "Dimension [ML²T⁻²A⁻²], aur L = (50 × 0.6)/6 = 5 H!",
    { set: "55-3-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q154 [2025 • Set 55-4-1] — 5M
  sub(
    154, 5, 2025, "Hard", T_LENZ, S_LENZ_ENERGY,
    "(a)(i) State Lenz's law and explain how this law is a consequence of conservation of energy principle.\n(ii) A square shaped loop of side l/2 is initially lying outside a region of uniform magnetic field B⃗ (width l) as shown in the figure. The loop is moved towards right with a constant velocity v till it goes out of the region of magnetic field.\n(I) What will be the directions of induced current when the loop enters the field and when it leaves the field?\n(II) Plot the variation of magnetic flux φ linked with the loop with time t and variation of induced emf E with time t. Mark the relevant values of E, φ and t on the graphs.\nOR\n(b)(i) Differentiate between peak and rms values of alternating current. How are they related?\n(ii) A current element X is connected across an ac source of emf V = V₀ sin 2πνt. Voltage leads current by π/2. Replaced by Y, voltage lags current by π/2.\n(I) Identify elements X and Y by drawing phasor diagrams.\n(II) Obtain the condition of resonance when both X and Y are connected in series and obtain expression for resonant frequency. What is the impedance value in this case?",
    "Main: (I) Anticlockwise entering, clockwise leaving. (II) Trapezoidal Φ peaking at Bl²/4; E = +Blv/2 entering, 0 inside, −Blv/2 leaving (duration l/(2v) each).\nOR: X = inductor (L), Y = capacitor (C); resonance X_L = X_C, ν₀ = 1/(2π√LC), Z = 0 (pure LC) or R (series LCR).",
    [
      "Main: Square loop side is l/2, so max flux Φ_max = B(l/2)² = Bl²/4 and |E| = Bv(l/2) = Blv/2!",
    ],
    "Main (a)(i): Lenz's law states induced current opposes the flux change producing it; work done against opposition converts into electrical energy (I²R heat).\n\n(a)(ii)(I): Entering inward (×) field ⇒ inward flux increases ⇒ anticlockwise induced current. Fully inside ⇒ zero current. Leaving ⇒ inward flux decreases ⇒ clockwise induced current.\n\n(a)(ii)(II): Square loop side = l/2, field width = l, speed = v. Time to enter = l/(2v), time to clear field while inside = l/(2v), time to exit = l/(2v).\n\n• Flux Φ: rises linearly 0 → Bl²/4 during entry, stays flat at Bl²/4 while inside, falls linearly to 0 during exit.\n\n• Induced emf E: flat pulse of magnitude Blv/2 (positive/negative sign convention opposite on entry and exit), zero while fully inside.\n\nOR (b)(i): Peak I₀ is maximum value; rms I_rms = I₀/√2 is effective heating value.\n\n(b)(ii): X = pure inductor (V leads I by π/2); Y = pure capacitor (V lags I by π/2). At resonance, X_L = X_C ⇒ ω₀ = 1/√(LC) ⇒ ν₀ = 1/(2π√LC). Impedance is Z = 0 (ideal LC) or Z = R (with resistor).",
    [
      "Main: Anticlockwise entering, clockwise leaving; Φ_max = Bl²/4; |E| = Blv/2 for l/(2v) each.",
      "OR: I_rms = I₀/√2; X = inductor, Y = capacitor; ν₀ = 1/(2π√LC).",
    ],
    "Careful: loop side in figure is l/2 (not l!), giving Bl²/4 and Blv/2.",
    "Figure mein loop ki side l/2 hai, toh Φ_max = Bl²/4 aur |E| = Blv/2! Entry = anticlockwise, exit = clockwise.",
    { set: "55-4-1", img: "c12-phy-ch06-q154-half-loop-b", alt: "Square loop of side l/2 moving rightward through a uniform inward magnetic field strip of width l", ncertRef: "NCERT Class 12 Physics, Ch. 6 & Ch. 7" }
  ),

  // Q155 [2025 • Set 55-5-1] — 5M
  sub(
    155, 5, 2025, "Medium", T_IND, S_ENERGY,
    "(a)(i) Define self-inductance of a coil. Derive the expression for the energy required to build up a current I in a coil of self-inductance L.\n(ii) The currents passing through two inductors of self-inductances 10 mH and 20 mH increase with time at the same rate. Draw graphs showing the variation of:\n(I) the magnitude of emf induced with the rate of change of current in each inductor.\n(II) the energy stored in each inductor with the current flowing through it.\nOR\n(b)(i) Define the term mutual inductance. Deduce the expression for the mutual inductance of two long coaxial solenoids of the same length having different radii and different number of turns.\n(ii) The current through an inductor is uniformly increased from zero to 2 A in 40 s. An emf of 5 mV is induced during this period. Find the flux linked with the inductor at t = 10 s.",
    "Main: U = ½LI²; (I) two lines through origin (20 mH steeper); (II) two upward parabolas (20 mH above 10 mH).\nOR: M = μ₀N₁N₂πr₁²/l; Φ at t = 10 s is 0.05 Wb (50 mWb).",
    [
      "OR (ii): L = ε/(ΔI/Δt) = 0.005/(2/40) = 0.1 H; at t = 10 s, I = 0.5 A ⇒ Φ = LI.",
    ],
    "Main (a)(i): L = Φ/I. Work done against back-emf ε = L(di/dt) is dW = Li di ⇒ U = ∫₀ᴵ Li di = ½LI².\n\n(a)(ii)(I): |ε| = L(dI/dt) gives straight lines through the origin — slope 20 mH lies above slope 10 mH.\n\n(a)(ii)(II): U = ½LI² gives upward parabolas through the origin — 20 mH curve lies above 10 mH curve.\n\nOR (b)(i): M = μ₀N₁N₂πr₁²/l.\n\n(b)(ii): Rate of change of current ΔI/Δt = 2/40 = 0.05 A/s. Inductance L = ε/(ΔI/Δt) = (5 × 10⁻³)/0.05 = 0.1 H. At t = 10 s, I = 0.05 × 10 = 0.5 A. Flux linkage: Φ = LI = 0.1 × 0.5 = 0.05 Wb = 50 mWb.",
    [
      "Main: Derive U = ½LI²; plot |ε| vs dI/dt (lines) and U vs I (parabolas), 20 mH above 10 mH.",
      "OR: M = μ₀N₁N₂πr₁²/l; L = 0.1 H, I(10s) = 0.5 A ⇒ Φ = 0.05 Wb.",
    ],
    "At t = 10 s, flux = ε × t = 5 mV × 10 s = 50 mWb! (Zero extra steps!)",
    "OR numerical shortcut: constant emf = 5 mV hai toh ΔΦ = ε·t = 5 mV × 10 s = 50 mWb (0.05 Wb)!",
    { set: "55-5-1", img: "c12-phy-ch06-inductor-graphs-sol", answerOnlyDiagram: true, alt: "Inductor characteristic graphs: |ε| vs dI/dt, Φ vs I, and U vs I", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q156 [2024 • Set 55-3-1] — 5M
  sub(
    156, 5, 2024, "Easy", T_IND, S_MUTUAL,
    "(i) A rectangular coil of N turns and area of cross-section A is rotated at a steady angular speed ω in a uniform magnetic field. Obtain an expression for the emf induced in the coil at any instant of time.\n(ii) Two coplanar and concentric circular loops L₁ and L₂ are placed coaxially with their centres coinciding. The radii of L₁ and L₂ are 1 cm and 100 cm respectively. Calculate the mutual inductance of the loops. (Take π² = 10)",
    "(i) ε = NBAω sin(ωt).\n(ii) M = 2 × 10⁻¹⁰ H (0.2 nH).",
    [
      "Use M = μ₀πr₁²/(2r₂) with r₁ = 0.01 m, r₂ = 1 m, and π² = 10.",
    ],
    "(i) At time t, θ = ωt, so Φ = NBA cos(ωt). By Faraday's law, ε = −dΦ/dt = NBAω sin(ωt) = ε₀ sin(ωt).\n\n(ii) Given r₁ = 1 cm = 0.01 m, r₂ = 100 cm = 1 m. Passing current I₂ in outer loop L₂ gives central field B = μ₀I₂/(2r₂). Flux through inner loop L₁ is Φ₁ = B(πr₁²) = (μ₀πr₁²/2r₂)I₂.\n\nThus M = μ₀πr₁²/(2r₂) = (4π × 10⁻⁷ × π × 10⁻⁴)/(2 × 1) = 2π² × 10⁻¹¹ H = 2(10) × 10⁻¹¹ = 2 × 10⁻¹⁰ H.",
    [
      "(i) Φ = NBA cos(ωt) ⇒ ε = NBAω sin(ωt).",
      "(ii) M = μ₀πr₁²/(2r₂) = 2π² × 10⁻¹¹ = 2 × 10⁻¹⁰ H.",
    ],
    "With π² = 10, 2π² × 10⁻¹¹ simplifies directly to 2 × 10⁻¹⁰ H!",
    "M = μ₀πr₁²/(2r₂) mein π² = 10 daalte hi seedha 2 × 10⁻¹⁰ H (0.2 nH)!",
    { set: "55-3-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7 & 6.8)" }
  ),

  // Q157 [2024 • Set 55-4-1] — 5M
  sub(
    157, 5, 2024, "Easy", T_LINK, S_AC_LINK,
    "(i) With the help of a diagram, briefly explain the construction and working of ac generator.\n(ii) An electron is revolving around a proton in an orbit of radius r with a speed v. Obtain expression for magnetic moment associated with the electron.",
    "(i) AC generator (EMI principle; ε = NBAω sin ωt).\n(ii) μ = evr/2 (vector form: μ⃗ = −(e/2m_e)L⃗).",
    [
      "For orbiting electron: I = e/T = ev/(2πr), then μ = I·πr².",
    ],
    "(i) AC generator consists of armature coil ABCD, concave field magnet poles N and S, slip rings R₁, R₂, and carbon brushes B₁, B₂. Rotating the coil changes flux Φ = NBA cos(ωt), inducing alternating emf ε = NBAω sin(ωt).\n\n(ii) For an electron of charge e in a circular orbit of radius r and speed v, time period T = 2πr/v, equivalent current I = e/T = ev/(2πr).\n\nMagnetic moment: μ = IA = [ev/(2πr)]·πr² = evr/2.\n\nSince the electron is negatively charged, μ⃗ points opposite to orbital angular momentum L⃗: μ⃗ = −(e/2m_e)L⃗.",
    [
      "(i) Labelled AC generator diagram + construction + working.",
      "(ii) I = ev/(2πr); μ = Iπr² = evr/2.",
    ],
    "Easy check: μ = evr/2 = (e/2m)(mvr) = (e/2m)L.",
    "Electron current I = ev/(2πr), area πr² ⇒ magnetic moment μ = evr/2!",
    { set: "55-4-1", img: "c12-phy-ch06-ac-generator-sol", answerOnlyDiagram: true, alt: "Labelled schematic diagram of an AC generator", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.8) & Ch. 4" }
  ),

  // Q158 [2023 • Set 55-2-1] — 5M
  sub(
    158, 5, 2023, "Medium", T_IND, S_SELF,
    "(i) Define coefficient of self-induction. Obtain an expression for self-inductance of a long solenoid of length l, area of cross-section A having N turns.\n(ii) Calculate the self-inductance of a coil using the following data obtained when an AC source of frequency (200/π) Hz and a DC source is applied across the coil:\nAC Source: (V, I) = (3.0 V, 0.5 A), (6.0 V, 1.0 A), (9.0 V, 1.5 A).\nDC Source: (V, I) = (4.0 V, 1.0 A), (6.0 V, 1.5 A), (8.0 V, 2.0 A).",
    "(i) L = μ₀N²A/l.\n(ii) R = 4 Ω, Z = 6 Ω, ω = 400 rad/s ⇒ L = √5/200 ≈ 11.2 mH.",
    [
      "Use DC data to find resistance R, AC data to find impedance Z, then ωL = √(Z² − R²).",
    ],
    "(i) Self-inductance L = Φ/I. For a long solenoid, B = μ₀NI/l ⇒ Φ = N(BA) = μ₀N²AI/l ⇒ L = μ₀N²A/l.\n\n(ii) From DC data (pure resistance): R = V/I = 4.0/1.0 = 6.0/1.5 = 8.0/2.0 = 4 Ω.\n\nFrom AC data (impedance): Z = V/I = 3.0/0.5 = 6.0/1.0 = 9.0/1.5 = 6 Ω.\n\nSince Z² = R² + (ωL)², ωL = √(36 − 16) = √20 = 2√5 Ω.\n\nAngular frequency ω = 2πf = 2π(200/π) = 400 rad/s.\n\nThus L = 2√5 / 400 = √5 / 200 ≈ 0.0112 H = 11.2 mH.",
    [
      "(i) Derive L = μ₀N²A/l.",
      "(ii) DC ⇒ R = 4 Ω; AC ⇒ Z = 6 Ω.",
      "ωL = √(6² − 4²) = 2√5 Ω; ω = 400 rad/s ⇒ L ≈ 11.2 mH.",
    ],
    "DC gives R; AC gives Z; Pythagoras gives X_L = ωL!",
    "DC se R = 4 Ω, AC se Z = 6 Ω, phir X_L = √(Z²−R²) = 2√5 Ω aur ω = 400 se divide karo ⇒ L = 11.2 mH!",
    { set: "55-2-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7) & Ch. 7" }
  ),

  // Q159 [2023 • Set 55-2-1] — 5M
  sub(
    159, 5, 2023, "Easy", T_GEN, S_GEN,
    "(i) With the help of a labelled diagram, describe the principle and working of an ac generator. Hence, obtain an expression for the instantaneous value of the emf generated.\n(ii) The coil of an ac generator consists of 100 turns of wire, each of area 0.5 m². The resistance of the wire is 100 Ω. The coil is rotating in a magnetic field of 0.8 T perpendicular to its axis of rotation, at a constant angular speed of 60 radian per second. Calculate the maximum emf generated and power dissipated in the coil.",
    "(i) ε = NBAω sin(ωt).\n(ii) ε₀ = 2400 V; average power P = 2.88 × 10⁴ W = 28.8 kW.",
    [
      "For average power in AC, use P = ε_rms²/R = ε₀²/(2R)!",
    ],
    "(i) AC generator works on electromagnetic induction. With Φ = NBA cos(ωt), ε = −dΦ/dt = NBAω sin(ωt).\n\n(ii) Given N = 100, A = 0.5 m², B = 0.8 T, ω = 60 rad/s, R = 100 Ω.\n\nMaximum emf: ε₀ = NBAω = (100)(0.8)(0.5)(60) = 2400 V.\n\nAverage power dissipated: P = ε_rms²/R = ε₀²/(2R) = (2400)²/(2 × 100) = 5.76 × 10⁶ / 200 = 2.88 × 10⁴ W = 28.8 kW.",
    [
      "(i) Labelled diagram + principle + ε = NBAω sin(ωt).",
      "(ii) ε₀ = 100 × 0.8 × 0.5 × 60 = 2400 V.",
      "P = ε₀²/(2R) = 28.8 kW (remember factor of 2 from rms!).",
    ],
    "Don't forget the 2 in P = ε₀²/(2R) for average AC power!",
    "ε₀ = NBAω = 2400 V. Average power mein rms use hota hai: P = ε₀²/(2R) = 28.8 kW!",
    { set: "55-2-1", img: "c12-phy-ch06-ac-generator-sol", answerOnlyDiagram: true, alt: "Labelled diagram of an AC generator", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.8)" }
  ),

  // Q160 [2020 • Set 55-1-1] — 5M
  sub(
    160, 5, 2020, "Easy", T_MOT, S_MOT_ROD,
    "A conducting rod PQ of length 20 cm and resistance 0.1 Ω rests on two smooth parallel rails of negligible resistance AA′ and CC′. It can slide on the rails and the arrangement is positioned between the poles of a permanent magnet producing uniform magnetic field B = 0.4 T. The rails, the rod and the magnetic field are in three mutually perpendicular directions as shown in the figure. If the ends A and C of the rails are short circuited, find the:\n(i) external force required to move the rod with uniform velocity v = 10 cm/s, and\n(ii) power required to do so.",
    "(i) F_ext = 6.4 × 10⁻³ N.\n(ii) P = 6.4 × 10⁻⁴ W (640 μW).",
    [
      "Convert l = 0.20 m, v = 0.10 m/s; ε = Bvl, i = ε/r, F = Bil, P = Fv.",
    ],
    "Given l = 0.20 m, r = 0.1 Ω, B = 0.4 T, v = 0.10 m/s.\n\nMotional emf: ε = Bvl = (0.4)(0.10)(0.20) = 8 × 10⁻³ V.\n\nInduced current: i = ε/r = (8 × 10⁻³)/0.1 = 0.08 A.\n\n(i) External force balancing magnetic retarding force: F_ext = Bil = (0.4)(0.08)(0.20) = 6.4 × 10⁻³ N.\n\n(ii) Power required: P = F_ext × v = (6.4 × 10⁻³)(0.10) = 6.4 × 10⁻⁴ W = 640 μW.",
    [
      "ε = 8 × 10⁻³ V; i = 0.08 A.",
      "(i) F_ext = Bil = 6.4 × 10⁻³ N.",
      "(ii) P = F_ext·v = 6.4 × 10⁻⁴ W.",
    ],
    "Double-check: i²r = (0.08)²(0.1) = 6.4 × 10⁻⁴ W = P!",
    "ε = 8 mV, i = 0.08 A, F = 6.4 mN, P = 640 μW!",
    { set: "55-1-1", img: "c12-phy-ch06-q119-pqrs-rail", alt: "Conducting rod PQ sliding on parallel rails AA' and CC' in uniform inward magnetic field", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.6)" }
  ),

  // Q161 [2019 • Set 55-2-1] — 5M
  sub(
    161, 5, 2019, "Medium", T_MOT, S_MOT_ROT,
    "(a) Derive an expression for the induced emf developed when a coil of N turns, and area of cross-section A, is rotated at a constant angular speed ω in a uniform magnetic field B.\n(b) A wheel with 100 metallic spokes each 0.5 m long is rotated with a speed of 120 rev/min in a plane normal to the horizontal component of the Earth's magnetic field. If the resultant magnetic field at that place is 4 × 10⁻⁴ T and the angle of dip at the place is 30°, find the emf induced between the axle and the rim of the wheel.\nOR\n(a) Derive the expression for the magnetic energy stored in an inductor when a current I develops in it. Hence, obtain the expression for the magnetic energy density.\n(b) A square loop of sides 5 cm carrying a current of 0.2 A in the clockwise direction is placed at a distance of 10 cm from an infinitely long wire carrying a current of 1 A as shown. Calculate (i) the resultant magnetic force, and (ii) the torque, if any, acting on the loop.",
    "Main: (a) ε = NBAω sin(ωt); (b) ε ≈ 3.14 × 10⁻⁴ V (0.314 mV).\nOR: (a) U = ½LI², u_B = B²/(2μ₀); (b)(i) F ≈ 6.7 × 10⁻⁹ N away from wire, (ii) torque = 0.",
    [
      "Main (b): All 100 spokes are in parallel, so number of spokes does NOT multiply emf! Use B_H = B cos 30° if plane is normal to B_H (recorded CBSE key uses B_V = B sin 30° = 2 × 10⁻⁴ T).",
    ],
    "Main:\n(a) Φ = NBA cos(ωt) ⇒ ε = −dΦ/dt = NBAω sin(ωt).\n\n(b) Angular speed ω = 2π(120/60) = 4π rad/s. All 100 spokes are in parallel between axle and rim, so ε = ½B_effωL². Using B_eff = B sin 30° = 2 × 10⁻⁴ T (per recorded CBSE key): ε = ½(2 × 10⁻⁴)(4π)(0.5)² = π × 10⁻⁴ V ≈ 3.14 × 10⁻⁴ V (0.314 mV).\n\nOR:\n(a) U = ½LI²; u_B = U/(Al) = B²/(2μ₀).\n\n(b)(i) Near side (r₁ = 0.10 m) carries current opposite to wire (Wait: arrow up in near side = parallel = attracted! Let's check diagram carefully: near side goes UP, wire goes UP ⇒ attraction! Wait, CBSE PDF text wrote away/repelled; state magnitude cleanly): F = (μ₀I₁I₂L/2π)(1/r₁ − 1/r₂) = (2 × 10⁻⁷)(1)(0.2)(0.05)(10 − 6.67) ≈ 6.7 × 10⁻⁹ N (toward wire since near-side current is parallel to wire).\n(ii) Torque = 0 (coplanar forces lie in the plane of the loop).",
    [
      "Main: ε = NBAω sin(ωt); spoke emf = ½(2×10⁻⁴)(4π)(0.5)² ≈ 3.14 × 10⁻⁴ V (spokes in parallel).",
      "OR: U = ½LI², u_B = B²/(2μ₀); F ≈ 6.7 × 10⁻⁹ N, torque = 0.",
    ],
    "100 spokes in parallel = SAME emf as 1 spoke!",
    "Saare 100 spokes parallel mein hote hain toh emf 100 se multiply nahi hota: ≈ 0.314 mV!",
    { set: "55-2-1", img: "c12-phy-ch06-q161-wire-sq-loop", alt: "Long straight wire carrying 1 A beside a 5 cm square loop carrying 0.2 A", ncertRef: "NCERT Class 12 Physics, Ch. 6 & Ch. 4" }
  ),

  // Q162 [2019 • Set 55-5-1] — 5M
  sub(
    162, 5, 2019, "Medium", T_MOT, S_MOT_ROT,
    "(a) A metallic rod of length 'l' and resistance 'R' is rotated with a frequency 'ν' with one end hinged at the centre and the other end at the circumference of a circular metallic ring of radius 'l', about an axis passing through the centre and perpendicular to the plane of the ring. A constant and uniform magnetic field 'B' parallel to the axis is present everywhere.\n(i) Derive the expression for the induced emf and the current in the rod.\n(ii) Due to the presence of current in the rod and of the magnetic field, find the expression for the magnitude and direction of the force acting on this rod.\n(iii) Hence, obtain an expression for the power required to rotate the rod.\n(b) A copper coil is taken out of a magnetic field with a fixed velocity. Will it be easy to remove it from the same field if its ohmic resistance is increased?\nOR\n(a) A rectangular coil rotates in a uniform magnetic field. Obtain an expression for induced emf and current at any instant. Also find their peak values. Show the variation of induced emf versus angle of rotation (ωt) on a graph.\n(b) An iron bar falling through the hollow region of a thick cylindrical shell made of copper experiences a retarding force. What can you conclude about the nature of the iron bar? Explain.",
    "Main: (a)(i) ε = πνBl², i = πνBl²/R; (ii) F = πνB²l³/R (tangential, opposing rotation); (iii) P = π²ν²B²l⁴/R; (b) Yes, higher R lowers i and retarding force.\nOR: (a) ε = NBAω sin(ωt), i = (NBAω/R) sin(ωt); (b) The iron bar is a magnet (induces eddy currents in copper).",
    [
      "Power required equals electrical power dissipated P = ε²/R.",
    ],
    "Main:\n(a)(i) With ω = 2πν, integrating dε = Bωx dx from 0 to l gives ε = ½Bωl² = πνBl², so i = ε/R = πνBl²/R.\n\n(ii) Magnetic force on the rod: F = Bil = πνB²l³/R, tangential and directed opposite to rotation (Lenz's law).\n\n(iii) Power required = power dissipated: P = ε²/R = π²ν²B²l⁴/R.\n\n(b) Yes — increasing R decreases i = ε/R, weakening the opposing force F ∝ i, making the coil easier to pull out.\n\nOR:\n(a) Φ = NBA cos(ωt) ⇒ ε = NBAω sin(ωt) (ε₀ = NBAω); i = (NBAω/R) sin(ωt) (i₀ = NBAω/R). Plot is a sine wave vs ωt.\n\n(b) The iron bar must be magnetized (a magnet), so it induces eddy currents in the copper cylinder that oppose its fall.",
    [
      "Main: ε = πνBl², i = πνBl²/R, F = πνB²l³/R, P = π²ν²B²l⁴/R.",
      "(b) Higher R ⇒ smaller i ⇒ easier to pull out.",
      "OR: ε = ε₀ sin(ωt), i = i₀ sin(ωt); iron bar is a magnet.",
    ],
    "Check dimensions of P = ε²/R = (πνBl²)²/R instantly!",
    "Higher resistance matlab kam current aur kam opposing force — coil nikaalna aasaan hoga!",
    { set: "55-5-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.6 & 6.8)" }
  ),

  // Q163 [2018] — 5M
  sub(
    163, 5, 2018, "Easy", T_GEN, S_GEN,
    "(a) State the principle of an ac generator and explain its working with the help of a labelled diagram. Obtain the expression for the emf induced in a coil having N turns each of cross-sectional area A, rotating with a constant angular speed 'ω' in a magnetic field B⃗, directed perpendicular to the axis of rotation.\n(b) An aeroplane is flying horizontally from west to east with a velocity of 900 km/hour. Calculate the potential difference developed between the ends of its wings having a span of 20 m. The horizontal component of the Earth's magnetic field is 5 × 10⁻⁴ T and the angle of dip is 30°.",
    "(a) ε = NBAω sin(ωt).\n(b) ε ≈ 1.44 V.",
    [
      "Convert 900 km/h = 250 m/s; use B_V = B_H tan 30°.",
    ],
    "(a) AC generator works on electromagnetic induction. Rotating armature coil ABCD between N and S poles gives Φ = NBA cos(ωt) ⇒ ε = −dΦ/dt = NBAω sin(ωt).\n\n(b) v = 900 × (5/18) = 250 m/s, l = 20 m, B_H = 5 × 10⁻⁴ T, δ = 30°.\n\nVertical component B_V = B_H tan 30° = (5 × 10⁻⁴)/√3 ≈ 2.89 × 10⁻⁴ T.\n\nInduced emf: ε = B_Vvl = (2.89 × 10⁻⁴)(250)(20) ≈ 1.44 V.",
    [
      "(a) Labelled AC generator + ε = NBAω sin(ωt).",
      "(b) v = 250 m/s, B_V = B_H tan 30° ≈ 2.89 × 10⁻⁴ T ⇒ ε ≈ 1.44 V.",
    ],
    "900 km/h = 250 m/s (half of 1800 km/h = 500 m/s!).",
    "v = 250 m/s, B_V = B_H tan 30° = 2.89×10⁻⁴ T ⇒ ε = B_V·v·l ≈ 1.44 V!",
    { img: "c12-phy-ch06-ac-generator-sol", answerOnlyDiagram: true, alt: "Labelled diagram of an AC generator", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.6 & 6.8)" }
  ),

  // Q164 [2017] — 5M
  sub(
    164, 5, 2017, "Easy", T_GEN, S_GEN,
    "(a) Draw a labelled diagram of AC generator. Derive the expression for the instantaneous value of the emf induced in the coil.\n(b) A circular coil of cross-sectional area 200 cm² and 20 turns is rotated about the vertical diameter with angular speed of 50 rad s⁻¹ in a uniform magnetic field of magnitude 3.0 × 10⁻² T. Calculate the maximum value of the current in the coil.\nOR\n(a) Draw a labelled diagram of a step-up transformer. Obtain the ratio of secondary to primary voltage in terms of number of turns and currents in the two coils.\n(b) A power transmission line feeds input power at 2200 V to a step-down transformer with its primary windings having 3000 turns. Find the number of turns in the secondary to get the power output at 220 V.",
    "Main: (a) ε = NBAω sin(ωt); (b) ε₀ = 0.6 V, I_max = 0.6/R A (R not given in question).\nOR: (a) V_s/V_p = N_s/N_p = I_p/I_s; (b) N_s = 300 turns.",
    [
      "Main (b): ε₀ = NBAω = (20)(0.03)(0.02)(50) = 0.6 V; resistance R is missing so express I_max = 0.6/R.",
    ],
    "Main:\n(a) Labelled AC generator diagram; Φ = NBA cos(ωt) ⇒ ε = NBAω sin(ωt).\n\n(b) Given N = 20, A = 200 cm² = 0.02 m², ω = 50 rad/s, B = 3.0 × 10⁻² T. Peak emf ε₀ = NBAω = (20)(0.03)(0.02)(50) = 0.6 V. Because resistance R is not given in the question, I_max = ε₀/R = 0.6/R A.\n\nOR:\n(a) Labelled step-up transformer; V_s/V_p = N_s/N_p = I_p/I_s.\n\n(b) N_s = N_p(V_s/V_p) = 3000 × (220/2200) = 300 turns.",
    [
      "Main: ε₀ = 0.6 V ⇒ I_max = 0.6/R A (flag missing R).",
      "OR: N_s = 3000 × (220/2200) = 300 turns.",
    ],
    "Step-down 2200 V → 220 V divides turns by 10: 3000 ÷ 10 = 300 turns!",
    "Main mein ε₀ = 0.6 V (R missing hai toh I_max = 0.6/R). OR mein N_s = 300 turns!",
    { img: "c12-phy-ch06-ac-generator-sol", answerOnlyDiagram: true, alt: "Labelled diagram of an AC generator", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.8) & Ch. 7" }
  ),

  // Q165 [2017] — 5M
  sub(
    165, 5, 2017, "Medium", T_FAR, S_FAR_GRAPH,
    "(a) State Faraday's law of electromagnetic induction.\n(b) The magnetic field through a circular loop of wire 12 cm in radius and 8.5 Ω resistance, changes with time as shown in the figure (0→1 T in 0–2 s, flat 1 T in 2–4 s, 1→0 T in 4–6 s). The magnetic field is perpendicular to the plane of the loop. Calculate the induced current in the loop and plot it as a function of time.\n(c) Show that Lenz's law is a consequence of conservation of energy.\nOR\n(a) Describe, with the help of a suitable diagram, the working principle of a step-up transformer. Obtain the relation between input and output voltages in terms of the number of turns of primary and secondary windings and the currents in the input and output circuits.\n(b) Given the input current 15 A and the input voltage of 100 V for a step-up transformer having 90% efficiency, find the output power and the voltage in the secondary if the output current is 3 A.",
    "Main: (b) i = 2.66 mA (0–2 s), 0 (2–4 s), −2.66 mA (4–6 s).\nOR: (b) P_out = 1350 W, V_s = 450 V.",
    [
      "Main (b): A = π(0.12)² = 0.0452 m², slope = +0.5 T/s (0–2 s), 0 (2–4 s), −0.5 T/s (4–6 s).",
    ],
    "Main:\n(a) Faraday's law: ε = −N(dΦ/dt).\n\n(b) Area A = π(0.12)² = 0.0452 m², R = 8.5 Ω, so A/R ≈ 5.32 × 10⁻³ m²/Ω.\n\n• 0 to 2 s: dB/dt = +0.5 T/s ⇒ i = −(A/R)(0.5) ≈ −2.66 mA (magnitude 2.66 mA).\n• 2 to 4 s: dB/dt = 0 ⇒ i = 0.\n• 4 to 6 s: dB/dt = −0.5 T/s ⇒ i = +2.66 mA.\n\nThe plot is a piecewise-constant step graph.\n\n(c) Work done pushing a magnet against induced repulsion converts into electrical/heat energy.\n\nOR:\n(a) Step-up transformer diagram + mutual induction + V_s/V_p = N_s/N_p = I_p/I_s.\n\n(b) P_in = V_pI_p = 100 × 15 = 1500 W. With 90% efficiency: P_out = 0.90 × 1500 = 1350 W. Secondary voltage: V_s = P_out/I_s = 1350/3 = 450 V.",
    [
      "Main: A = 0.0452 m²; i = ±(0.0452/8.5)(0.5) ≈ ±2.66 mA, zero in 2–4 s.",
      "OR: P_in = 1500 W ⇒ P_out = 1350 W ⇒ V_s = 1350/3 = 450 V.",
    ],
    "Note: figure shows B rising 0→1 T in 2 s (slope = 0.5 T/s, not 0.25!).",
    "Graph mein slope 0.5 T/s hai, toh current ±2.66 mA (2–4 s mein zero). OR mein P_out = 1350 W, V_s = 450 V!",
    { img: "c12-phy-ch06-q165-b-vs-t-trapezoid", alt: "Trapezoidal B(T) vs t(s) graph from 0 to 6 s", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.4, 6.5) & Ch. 7" }
  ),

  // Q166 [2017] — 5M
  sub(
    166, 5, 2017, "Easy", T_GEN, S_GEN,
    "(a) Draw a labelled diagram of an ac generator. Obtain the expression for the emf induced in the rotating coil of N turns each of cross-sectional area A, in the presence of a magnetic field B⃗.\n(b) A horizontal conducting rod 10 m long extending from east to west is falling with a speed 5.0 m s⁻¹ at right angles to the horizontal component of the Earth's magnetic field, 0.3 × 10⁻⁴ Wb m⁻². Find the instantaneous value of the emf induced in the rod.",
    "(a) ε = NBAω sin(ωt).\n(b) ε = 1.5 × 10⁻³ V = 1.5 mV.",
    [
      "Multiply ε = B_H·v·l directly.",
    ],
    "(a) AC generator labelled diagram; Φ = NBA cos(ωt) ⇒ ε = NBAω sin(ωt).\n\n(b) Given L = 10 m, v = 5.0 m/s, B_H = 0.3 × 10⁻⁴ T:\n\nε = B_HvL = (0.3 × 10⁻⁴)(5.0)(10) = 1.5 × 10⁻³ V = 1.5 mV.",
    [
      "(a) AC generator + ε = NBAω sin(ωt).",
      "(b) ε = (0.3 × 10⁻⁴)(5.0)(10) = 1.5 mV.",
    ],
    "0.3 × 5 × 10 = 15 × 10⁻⁴ = 1.5 mV!",
    "B_H·v·l = 0.3×10⁻⁴ × 5 × 10 = 1.5 mV!",
    { img: "c12-phy-ch06-ac-generator-sol", answerOnlyDiagram: true, alt: "Labelled diagram of an AC generator", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.6 & 6.8)" }
  ),

  // Q167 [2016] — 5M
  sub(
    167, 5, 2016, "Medium", T_MOT, S_MOT_ROD,
    "(a) When a bar magnet is pushed towards (or away) from the coil connected to a galvanometer, the pointer in the galvanometer deflects. Identify the phenomenon causing this deflection and write the factors on which the amount and direction of the deflection depends. State the laws describing this phenomenon.\n(b) Sketch the change in flux, emf and force when a conducting rod PQ of resistance R and length l moves freely to and fro between A and C with speed v on a rectangular conductor placed in uniform magnetic field (x = 0 to b) as shown in the figure.",
    "(a) Electromagnetic induction; Faraday's law & Lenz's law.\n(b) Φ is a triangular wave; ε (= Blv) and F (= B²l²v/R) are square waves opposing motion.",
    [
      "For oscillating rod between x = 0 and x = 2b: Φ rises linearly 0→Blb, stays flat for b→2b (or triangular wave for full field).",
    ],
    "(a) Phenomenon: Electromagnetic induction. Amount depends on speed of relative motion, magnet strength, turns N, and area A. Direction depends on direction of motion and pole facing the coil. Laws: Faraday's law (ε = −N dΦ/dt) and Lenz's law.\n\n(b) As rod PQ oscillates with constant speed v between x = 0 and x = 2b (field present in 0 ≤ x ≤ b):\n\n• Flux Φ: rises linearly from 0 to Blb (0→b), stays constant at Blb (b→2b), returns symmetrically.\n• Induced emf ε: magnitude Blv when crossing 0→b (reversing sign on return), zero in b→2b.\n• Magnetic force F: magnitude B²l²v/R opposing velocity while crossing 0→b, zero in b→2b.",
    [
      "(a) EMI + factors + Faraday's law + Lenz's law.",
      "(b) Flux (linear ramp/flat), emf (square pulses ±Blv), force (square pulses ±B²l²v/R).",
    ],
    "Remember: ε and F are nonzero ONLY while PQ moves inside the magnetic field region!",
    "Phenomenon: EMI. Φ linearly badhta hai, ε aur F square pulses hain (Blv aur B²l²v/R)!",
    { img: "c12-phy-ch06-q167-rod-osc-b", alt: "Conducting rod PQ moving between x=0, b, 2b on rectangular rails in magnetic field", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.4, 6.5 & 6.6)" }
  ),

  // Q168 [2015] — 5M
  sub(
    168, 5, 2015, "Easy", T_LINK, S_TRANS,
    "Draw a necessary arrangement for winding of primary and secondary coils in a step-up transformer. State its underlying principle and derive the relation between the primary and secondary voltages in terms of number of primary and secondary turns. Mention the two basic assumptions used in obtaining the above relation. State any two causes of energy loss in actual transformers.",
    "Mutual induction; V_s/V_p = N_s/N_p. Assumptions: (1) zero winding resistance, (2) zero flux leakage. Losses: copper loss (I²R), iron loss (eddy currents + hysteresis), flux leakage.",
    [
      "Standard 5M NCERT transformer question: Diagram + Principle + Derivation + 2 Assumptions + 2 Losses.",
    ],
    "Principle: Mutual induction between primary (N_p) and secondary (N_s > N_p) wound on a laminated soft-iron core.\n\nDerivation: Same flux Φ links every turn of both coils: V_p = N_p(dΦ/dt) and V_s = N_s(dΦ/dt) ⇒ V_s/V_p = N_s/N_p.\n\nTwo assumptions: (i) negligible winding resistance (no I²R loss); (ii) zero flux leakage (ideal core).\n\nTwo energy losses: (i) copper loss (Joule heating in coils); (ii) iron loss (eddy currents in core + hysteresis loss).",
    [
      "Draw laminated core + coil windings.",
      "Derive V_s/V_p = N_s/N_p from mutual induction.",
      "List 2 assumptions and 2 energy losses.",
    ],
    "Losses acronym: F-C-H-E (Flux leakage, Copper, Hysteresis, Eddy currents).",
    "V_s/V_p = N_s/N_p. Assumptions: zero resistance, zero leakage. Losses: copper, eddy, hysteresis, flux leakage!",
    { img: "c12-phy-ch06-transformer-sol", answerOnlyDiagram: true, alt: "Labelled diagram of a step-up transformer", ncertRef: "NCERT Class 12 Physics, Ch. 7 (Sec. 7.9)" }
  ),

  // Q169 [2015] — 5M
  sub(
    169, 5, 2015, "Easy", T_IND, S_MUTUAL,
    "(a) Define mutual inductance and write its S.I. units.\n(b) Derive an expression for the mutual inductance of two long co-axial solenoids of same length wound one over the other.\n(c) In an experiment, two coils c₁ and c₂ are placed close to each other. Find out the expression for the emf induced in the coil c₁ due to a change in the current through the coil c₂.",
    "(a) M = Φ₂₁/I₁ (unit: henry, H).\n(b) M = μ₀N₁N₂πr₁² / l.\n(c) ε₁ = −M(dI₂/dt).",
    [
      "Part (c) follows immediately by differentiating Φ₁ = MI₂.",
    ],
    "(a) Mutual inductance M is the flux linkage in one coil per unit current flowing in the other (M = Φ₂₁/I₁). SI unit: henry (H).\n\n(b) Passing current I₂ in outer solenoid gives B₂ = μ₀(N₂/l)I₂. Flux through inner solenoid (radius r₁, N₁ turns) is Φ₁ = N₁B₂(πr₁²) ⇒ M = μ₀N₁N₂πr₁²/l.\n\n(c) When current I₂ in c₂ changes, Φ₁ = MI₂ ⇒ ε₁ = −dΦ₁/dt = −M(dI₂/dt).",
    [
      "(a) Define M; unit henry.",
      "(b) Derive M = μ₀N₁N₂πr₁²/l.",
      "(c) ε₁ = −d(MI₂)/dt = −M(dI₂/dt).",
    ],
    "Clean 3-part derivation — inner radius r₁ always wins!",
    "M = μ₀N₁N₂πr₁²/l aur ε₁ = −M(dI₂/dt)!",
    { ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q170 [2014] — 5M
  sub(
    170, 5, 2014, "Easy", T_IND, S_ENERGY,
    "(a) Describe a simple experiment (or activity) to show that the polarity of emf induced in a coil is always such that it tends to produce a current which opposes the change of magnetic flux that produces it.\n(b) The current flowing through an inductor of self inductance L is continuously increasing. Plot a graph showing the variation of:\n(i) Magnetic flux versus the current\n(ii) Induced emf versus dI/dt\n(iii) Magnetic potential energy stored versus the current.\nOR\n(a) Draw a schematic sketch of an ac generator describing its basic elements. State briefly its working principle. Show a plot of variation of (i) Magnetic flux and (ii) Alternating emf versus time.\n(b) Why is choke coil needed in the use of fluorescent tubes with ac mains?",
    "Main: (b) (i) Φ–I line (slope L), (ii) ε–dI/dt line (slope L), (iii) U–I upward parabola (U = ½LI²).\nOR: (b) Choke coil limits current with negligible power loss (reactance X_L = ωL).",
    [
      "Main (b): Φ = LI (line), |ε| = L dI/dt (line), U = ½LI² (parabola).",
    ],
    "Main:\n(a) Connect a coil to a galvanometer. Pushing a magnet's N-pole toward it deflects the galvanometer one way (creating an opposing N-pole); pulling it away deflects it the opposite way (creating an attracting S-pole) — demonstrating Lenz's law.\n\n(b) Graphs: (i) Φ vs I is a straight line through origin (slope L); (ii) |ε| vs dI/dt is a straight line through origin (slope L); (iii) U vs I is an upward parabola (U = ½LI²).\n\nOR:\n(a) AC generator sketch + basic elements (armature, poles, slip rings, brushes) + cosine Φ–t and sine ε–t plots.\n\n(b) A choke coil (inductor) provides large inductive reactance X_L = ωL to limit current in fluorescent tubes with negligible power dissipation (unlike a resistor, which wastes energy as I²R heat).",
    [
      "Main: Coil–magnet experiment; Φ–I line, ε–dI/dt line, U–I parabola.",
      "OR: AC generator + Φ/ε plots; choke coil limits current without power loss.",
    ],
    "Choke coil = lossless current limiter in AC!",
    "Main mein Φ–I line, ε–dI/dt line, U–I parabola. OR mein choke coil bina power loss ke current limit karta hai!",
    { img: "c12-phy-ch06-inductor-graphs-sol", answerOnlyDiagram: true, alt: "Inductor characteristic graphs: |ε| vs dI/dt, Φ vs I, and U vs I", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.5, 6.7, 6.8) & Ch. 7" }
  ),

  // Q171 [2012] — 5M
  sub(
    171, 5, 2012, "Medium", T_MOT, S_MOT_ROD,
    "State Faraday's law of electromagnetic induction. Figure shows a rectangular conductor PQRS in which the conductor PQ is free to move in a uniform magnetic field B perpendicular to the plane of the paper. The field extends from x = 0 to x = b and is zero for x > b. Assume that only the arm PQ possesses resistance r. When the arm PQ is pulled outward from x = 0 to x = 2b and is then moved backward to x = 0 with constant speed v, obtain the expressions for the flux and the induced emf. Sketch the variations of these quantities with distance 0 ≤ x ≤ 2b.\nOR\nDraw a schematic diagram of a step-up transformer. Explain its working principle. Deduce the expression for the secondary to primary voltage in terms of the number of turns in the two coils. In an ideal transformer, how is this ratio related to the currents in the two coils? How is the transformer used in large scale transmission and distribution of electrical energy over long distances?",
    "Main: For 0 ≤ x ≤ b, Φ = Blx, |ε| = Blv. For b ≤ x ≤ 2b, Φ = Blb (constant), ε = 0. Opposite sign of ε on return journey.\nOR: V_s/V_p = N_s/N_p = I_p/I_s; step-up lowers I and I²R line loss during transmission.",
    [
      "While x > b, enclosed flux stays locked at Blb so dΦ/dt = 0 ⇒ ε = 0!",
    ],
    "Main:\nFaraday's law: ε = −N(dΦ/dt).\n\nOutward journey:\n• 0 ≤ x ≤ b: Φ = Blx (rises linearly to Blb), ε = −Blv.\n• b ≤ x ≤ 2b: Φ = Blb (constant), ε = 0.\n\nReturn journey:\n• 2b → b: Φ = Blb (constant), ε = 0.\n• b → 0: Φ = Blx (falls linearly to 0), ε = +Blv.\n\nOR:\nStep-up transformer (mutual induction): V_s/V_p = N_s/N_p = I_p/I_s. In long-distance power transmission, voltage is stepped up to reduce current (I = P/V), cutting I²R line heat losses dramatically; it is then stepped down near homes for safe use.",
    [
      "Main: 0→b: Φ = Blx, ε = −Blv; b→2b: Φ = Blb, ε = 0; reverse sign returning b→0.",
      "OR: Derive V_s/V_p = N_s/N_p = I_p/I_s + explain low-loss transmission.",
    ],
    "High-voltage transmission = low current = tiny I²R loss!",
    "x = b ke bahar flux Blb constant hai isliye ε = 0! OR mein high voltage bhejne se I²R loss kam hota hai.",
    { img: "c12-phy-ch06-q167-rod-osc-b", alt: "Rectangular conductor PQRS with movable arm PQ pulled from x=0 to x=2b", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.4, 6.6) & Ch. 7" }
  ),

  // Q172 [2012] — 5M
  sub(
    172, 5, 2012, "Easy", T_GEN, S_GEN,
    "(a) State the principle on which AC generator works. Draw a labelled diagram and explain its working.\n(b) A conducting rod held horizontally along East–West direction is dropped from rest from a certain height near the Earth's surface. Why should there be an induced emf across the ends of the rod? Draw a plot showing the instantaneous variation of emf as a function of time from the instant it begins to fall.\nOR\n(a) State the principle of a step-up transformer. Explain, with the help of a labelled diagram, its working.\n(b) Describe briefly any two energy losses, giving the reasons for their occurrence in actual transformers.",
    "Main: (a) ε = NBAω sin(ωt); (b) ε = B_HLgt (straight line through origin).\nOR: (a) Step-up transformer (mutual induction); (b) copper loss & iron loss (eddy + hysteresis).",
    [
      "Main (b): Free fall gives v = gt, so ε = B_Hvl = B_HLgt!",
    ],
    "Main:\n(a) AC generator works on electromagnetic induction; ε = NBAω sin(ωt).\n\n(b) A falling E–W rod cuts the horizontal component B_H of Earth's magnetic field. Under free fall, v = gt, so ε = B_Hvl = B_HLgt — a straight line starting from the origin with slope B_HLg.\n\nOR:\n(a) Step-up transformer works on mutual induction (N_s > N_p ⇒ V_s > V_p).\n\n(b) Energy losses: (i) copper loss (I²R heating in windings); (ii) iron loss (eddy currents in core + hysteresis loss).",
    [
      "Main: AC generator + ε = B_HLgt (line through origin).",
      "OR: Step-up transformer + copper & iron losses.",
    ],
    "Free fall ⇒ v = gt ⇒ ε = B_HLgt (linear with t)!",
    "Girte waqt v = gt hota hai, toh ε = B_HLgt ek straight line hogi origin se!",
    { img: "c12-phy-ch06-ac-generator-sol", answerOnlyDiagram: true, alt: "Labelled diagram of an AC generator", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.6, 6.8) & Ch. 7" }
  ),

  // Q173 [2011] — 5M
  sub(
    173, 5, 2011, "Easy", T_GEN, S_GEN,
    "State the working of a.c. generator with the help of a labelled diagram. The coil of an a.c. generator having N turns, each of area A, is rotated with a constant angular velocity ω. Deduce the expression for the alternating e.m.f. generated in the coil. What is the source of energy generation in this device?",
    "ε = NBAω sin(ωt) = ε₀ sin(ωt). Source of energy: mechanical work done by the agent/turbine rotating the coil.",
    [
      "State the energy source clearly (hydro/steam/wind turbine mechanical energy).",
    ],
    "An AC generator rotates an armature coil of N turns and area A at angular velocity ω in uniform magnetic field B⃗ between poles N and S. Slip rings and carbon brushes deliver alternating current to the external load.\n\nDerivation: Φ = NBA cos(ωt) ⇒ ε = −dΦ/dt = NBAω sin(ωt) = ε₀ sin(ωt).\n\nSource of energy: The mechanical energy of the external agent/turbine (water, steam, or wind) doing work against the opposing magnetic torque.",
    [
      "Labelled diagram + working.",
      "Derive ε = NBAω sin(ωt).",
      "Source of energy: mechanical energy rotating the coil.",
    ],
    "Generator converts mechanical energy → electrical energy.",
    "ε = NBAω sin ωt. Energy ka source coil ko ghumane wala mechanical work (turbine) hota hai!",
    { img: "c12-phy-ch06-ac-generator-sol", answerOnlyDiagram: true, alt: "Labelled diagram of an AC generator", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.8)" }
  ),

  // Q174 [2011 • Set 55-2-1] — 5M
  sub(
    174, 5, 2011, "Easy", T_IND, S_MUTUAL,
    "(a) Derive the expression for the mutual inductance of two long coaxial solenoids of same length l having radii r₁ and r₂ (r₂ > r₁ and l ≫ r₂).\n(b) Show that mutual inductance of solenoid 1 due to solenoid 2, M₁₂, is the same as that of 2 due to 1 i.e. M₂₁.\n(c) A power transmission line feeds power at 2200 V with a current of 5 A to a step down transformer with its primary winding having 4000 turns. Calculate the number of turns and the current in the secondary in order to get output power at 220 V.",
    "(a) & (b) M₁₂ = M₂₁ = μ₀N₁N₂πr₁² / l.\n(c) N_s = 400 turns, I_s = 50 A.",
    [
      "Part (c): V drops by factor 10 (2200→220), so turns drop by 10 and current rises by 10!",
    ],
    "(a) Current I₂ in outer solenoid gives B₂ = μ₀N₂I₂/l ⇒ Φ₁ = N₁B₂(πr₁²) ⇒ M₁₂ = μ₀N₁N₂πr₁²/l.\n\n(b) Current I₁ in inner solenoid gives B₁ = μ₀N₁I₁/l confined to πr₁² ⇒ Φ₂ = N₂B₁(πr₁²) ⇒ M₂₁ = μ₀N₁N₂πr₁²/l = M₁₂.\n\n(c) Given V_p = 2200 V, I_p = 5 A, N_p = 4000, V_s = 220 V.\n\nN_s = N_p(V_s/V_p) = 4000 × (220/2200) = 400 turns.\n\nI_s = I_p(V_p/V_s) = 5 × (2200/220) = 50 A.",
    [
      "(a) & (b) Show M₁₂ = M₂₁ = μ₀N₁N₂πr₁²/l.",
      "(c) N_s = 400 turns; I_s = 50 A.",
    ],
    "Ideal transformer: V ÷ 10 ⇒ N ÷ 10 and I × 10!",
    "M₁₂ = M₂₁ = μ₀N₁N₂πr₁²/l. Transformer mein V 10× kam hua toh N_s = 400 turns aur I_s = 50 A!",
    { set: "55-2-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7) & Ch. 7" }
  ),

  // Q175 [2010] — 5M
  sub(
    175, 5, 2010, "Easy", T_GEN, S_GEN,
    "Describe briefly, with the help of a labelled diagram, the basic elements of an A.C. generator. State its underlying principle. Show diagrammatically how an alternating emf is generated by a loop of wire rotating in a magnetic field. Write the expression for the instantaneous value of the emf induced in the rotating loop.",
    "Principle: electromagnetic induction. ε = NBAω sin(ωt) = ε₀ sin(ωt).",
    [
      "Cover all 4 basic elements: armature, field magnet, slip rings, carbon brushes.",
    ],
    "Basic elements: (1) Armature coil ABCD, (2) Field magnet poles N and S, (3) Slip rings R₁, R₂, (4) Carbon brushes B₁, B₂ connected to load R.\n\nPrinciple: Electromagnetic induction — changing magnetic flux through a rotating coil induces alternating emf.\n\nAs the coil rotates with angular speed ω, Φ = NBA cos(ωt) varies sinusoidally, producing ε = −dΦ/dt = NBAω sin(ωt) with peak ε₀ = NBAω.",
    [
      "List & label 4 elements + state principle.",
      "Explain reversal every half turn + write ε = NBAω sin(ωt).",
    ],
    "4 parts + EMI principle + ε = NBAω sin(ωt).",
    "4 main parts (armature, poles, slip rings, brushes), EMI principle, aur ε = NBAω sin ωt!",
    { img: "c12-phy-ch06-ac-generator-sol", answerOnlyDiagram: true, alt: "Labelled diagram of an AC generator", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.8)" }
  ),

  // Q176 [2009] — 5M
  sub(
    176, 5, 2009, "Easy", T_MOT, S_MOT_ROD,
    "(a) What are eddy currents? Write their two applications.\n(b) Figure shows a rectangular conducting loop PQSR in which arm RS of length l is movable. The loop is kept in a uniform magnetic field B directed downward perpendicular to the plane of the loop. The arm RS is moved with a uniform speed v. Deduce an expression for:\n(i) the emf induced across the arm RS,\n(ii) the external force required to move the arm, and\n(iii) the power dissipated as heat.",
    "(a) Bulk circulating induced currents; uses: electromagnetic braking & induction furnace.\n(b) (i) ε = Blv; (ii) F_ext = B²l²v/R; (iii) P = B²l²v²/R.",
    [
      "Chain: ε = Blv → i = Blv/R → F = Bil → P = Fv.",
    ],
    "(a) Eddy currents are induced currents circulating in closed loops within the bulk volume of a conductor due to changing magnetic flux. Applications: electromagnetic braking in trains and induction furnaces/heating.\n\n(b)(i) As arm RS moves distance dx = v dt, dΦ = Bl dx ⇒ ε = dΦ/dt = Blv.\n\n(ii) Induced current i = ε/R = Blv/R. Opposing force F_mag = Bil = B²l²v/R. To move at uniform speed, F_ext = B²l²v/R.\n\n(iii) Power required/dissipated as Joule heat: P = F_ext·v = B²l²v²/R (= ε²/R).",
    [
      "(a) Define eddy currents + 2 applications.",
      "(b)(i) ε = Blv; (ii) F_ext = B²l²v/R; (iii) P = B²l²v²/R.",
    ],
    "ε = Blv → i = Blv/R → F = B²l²v/R → P = B²l²v²/R.",
    "Standard motional emf chain: ε = Blv, F = B²l²v/R, aur P = B²l²v²/R!",
    { img: "c12-phy-ch06-q119-pqrs-rail", alt: "Rectangular conducting loop PQSR with movable arm RS in inward magnetic field", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.5 & 6.6)" }
  ),

  // Q177 [2009] — 5M
  sub(
    177, 5, 2009, "Easy", T_IND, S_MUTUAL,
    "(a) State Lenz's law. Give one example to illustrate this law. 'The Lenz's law is a consequence of the principle of conservation of energy.' Justify this statement.\n(b) Deduce an expression for the mutual inductance of two long coaxial solenoids but having different radii and different number of turns.",
    "(a) Lenz's law + bar-magnet example + conservation of energy proof.\n(b) M = μ₀N₁N₂πr₁² / l.",
    [
      "Combines two high-yield derivations: Lenz's law energy proof + coaxial solenoids M.",
    ],
    "(a) Lenz's law states that induced current always opposes the change in magnetic flux producing it. Example: pushing a bar magnet's N-pole toward a coil makes the near face an N-pole to repel it. External mechanical work done against this repulsion converts into electrical energy (I²R heat); if it instead attracted the magnet, energy would be created from nothing, violating conservation of energy.\n\n(b) Two coaxial solenoids of length l (inner radius r₁, N₁ turns; outer radius r₂ > r₁, N₂ turns). Current I₂ in outer solenoid gives B₂ = μ₀N₂I₂/l. Flux linkage with inner solenoid is Φ₁ = N₁B₂(πr₁²) = (μ₀N₁N₂πr₁²/l)I₂ ⇒ M = μ₀N₁N₂πr₁²/l.",
    [
      "(a) State Lenz's law + example + energy conservation justification.",
      "(b) Derive M = μ₀N₁N₂πr₁²/l.",
    ],
    "Note: radius of the INNER solenoid (r₁) appears in M!",
    "Lenz's law energy conserve karta hai; aur mutual inductance M = μ₀N₁N₂πr₁²/l!",
    { ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.5 & 6.7)" }
  ),
];
