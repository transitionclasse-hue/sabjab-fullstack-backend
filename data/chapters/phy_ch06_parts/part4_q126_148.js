import {
  T_FAR, T_LENZ, T_MOT, T_IND, T_GEN, T_LINK,
  S_FAR_LAW, S_FAR_GRAPH, S_LENZ_DIR, S_LENZ_ENERGY,
  S_MOT_ROD, S_MOT_ROT, S_MOT_EARTH, S_SELF, S_MUTUAL, S_ENERGY, S_GEN, S_EDDY, S_TRANS,
  sub,
} from "./helpers.js";

export const PART4 = [
  // Q126 [2020 • Set 55-4-1] — 3M
  sub(
    126, 3, 2020, "Easy", T_IND, S_MUTUAL,
    "(a) Differentiate between self inductance and mutual inductance.\n(b) The mutual inductance of two coaxial coils is 2 H. The current in one coil is changed uniformly from zero to 0.5 A in 100 ms. Find the:\n(i) change in magnetic flux through the other coil.\n(ii) emf induced in the other coil during the change.",
    "(a) Self-inductance involves one coil (ε = −L dI/dt); mutual inductance involves two coils (ε₂ = −M dI₁/dt).\n(b) (i) ΔΦ = 1.0 Wb; (ii) |ε| = 10 V.",
    [
      "Use ΔΦ = MΔI and |ε| = ΔΦ/Δt with Δt = 0.1 s.",
    ],
    "(a) Self-inductance (L) is the property of a single coil opposing any change in its own current (Φ = LI, ε = −L dI/dt). Mutual inductance (M) is the property of a pair of coils where changing current in one induces an emf in the other (Φ₂ = MI₁, ε₂ = −M dI₁/dt).\n\n(b) Given M = 2 H, ΔI = 0.5 A, Δt = 100 ms = 0.1 s:\n\n(i) ΔΦ = MΔI = 2 × 0.5 = 1.0 Wb.\n\n(ii) |ε| = ΔΦ/Δt = 1.0/0.1 = 10 V.",
    [
      "(a) Contrast single coil (L) vs pair of coils (M).",
      "(b)(i) ΔΦ = MΔI = 2 × 0.5 = 1.0 Wb.",
      "(ii) |ε| = ΔΦ/Δt = 1.0/0.1 = 10 V.",
    ],
    "ΔΦ = MΔI = 1 Wb; divide by 0.1 s ⇒ 10 V!",
    "ΔΦ = MΔI = 2 × 0.5 = 1.0 Wb, aur emf = 1.0 / 0.1 = 10 V!",
    { set: "55-4-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q127 [2020 • Set 55-4-3] — 3M
  sub(
    127, 3, 2020, "Easy", T_GEN, S_GEN,
    "Draw the labelled diagram of an AC generator. Briefly explain its working and obtain the expression for the emf produced in the coil.",
    "Principle: electromagnetic induction. ε = NBAω sin(ωt) = ε₀ sin(ωt), where ε₀ = NBAω.",
    [
      "Label armature coil ABCD, field poles N & S, slip rings R₁ & R₂, carbon brushes B₁ & B₂, and load R.",
    ],
    "Principle: An AC generator converts mechanical energy into electrical energy using electromagnetic induction.\n\nWorking: A rectangular armature coil ABCD (N turns, area A) rotates with constant angular speed ω between concave poles N and S of a strong magnet. Slip rings R₁, R₂ rotate with the coil while carbon brushes B₁, B₂ remain stationary and feed alternating current to the external load.\n\nDerivation: At time t, θ = ωt, so Φ = NBA cos(ωt). By Faraday's law:\n\nε = −dΦ/dt = NBAω sin(ωt) = ε₀ sin(ωt), where ε₀ = NBAω.",
    [
      "Draw & label AC generator (armature, poles N/S, slip rings, brushes, load).",
      "Explain working briefly.",
      "Derive ε = −d/dt(NBA cos ωt) = NBAω sin(ωt).",
    ],
    "Check the 4 mandatory labels: N/S magnet, Armature ABCD, Slip rings R₁/R₂, Brushes B₁/B₂.",
    "Labeled AC generator diagram dekho (solution mein hai) aur derivation: Φ = NBA cos ωt ⇒ ε = NBAω sin ωt.",
    { set: "55-4-3", img: "c12-phy-ch06-ac-generator-sol", answerOnlyDiagram: true, alt: "Labelled schematic diagram of an AC generator", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.8)" }
  ),

  // Q128 [2020 • Set 55-5-1] — 3M
  sub(
    128, 3, 2020, "Medium", T_FAR, S_FAR_GRAPH,
    "When a conducting loop of resistance 10 Ω and area 10 cm² is removed from an external magnetic field acting normally, the variation of induced current in the loop with time is shown in the figure. Find the:\n(i) total charge passed through the loop.\n(ii) change in magnetic flux through the loop.\n(iii) magnitude of the magnetic field applied.",
    "(i) q = 0.20 C\n(ii) ΔΦ = 2.0 Wb\n(iii) B = 2000 T (per printed data).",
    [
      "Area of right triangle I–t gives charge q.",
    ],
    "From the I–t graph, I drops linearly from I₀ = 0.4 A at t = 0 to 0 at t = 1.0 s. Given R = 10 Ω and A = 10 cm² = 10⁻³ m²:\n\n(i) q = area of triangle = ½ × 0.4 × 1.0 = 0.20 C.\n\n(ii) ΔΦ = qR = 0.20 × 10 = 2.0 Wb.\n\n(iii) B = ΔΦ/A = 2.0/10⁻³ = 2000 T (note: very large value from printed data; method steps are exact).",
    [
      "(i) q = ½(0.4)(1.0) = 0.20 C.",
      "(ii) ΔΦ = qR = 0.20 × 10 = 2.0 Wb.",
      "(iii) B = ΔΦ/A = 2.0/(10 × 10⁻⁴) = 2000 T.",
    ],
    "Same 3-step template as Q98!",
    "Triangle area = q = 0.20 C; ΔΦ = qR = 2.0 Wb; B = ΔΦ/A = 2000 T.",
    { set: "55-5-1", img: "c12-phy-ch06-q128-i-vs-t-04", alt: "Induced current I vs time t triangle from 0.4 A to 1.0 s", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.4)" }
  ),

  // Q129 [2019 • Set 55-1-1] — 3M
  sub(
    129, 3, 2019, "Easy", T_IND, S_MUTUAL,
    "Define mutual inductance and write its S.I. unit.",
    "Mutual inductance M = Φ₂/I₁ (or ε₂ = −M dI₁/dt). SI unit: henry (H = Wb A⁻¹ = V s A⁻¹).",
    [
      "Give both flux definition and induced-emf definition plus SI unit.",
    ],
    "Mutual inductance (M) of a pair of coils is defined as the magnetic flux linked with one coil per unit current flowing in the neighbouring coil: Φ₂ = MI₁ ⇒ M = Φ₂/I₁.\n\nEquivalently, it equals the magnitude of emf induced in one coil per unit rate of change of current in the other: ε₂ = −M(dI₁/dt).\n\nIts SI unit is the henry (H), where 1 H = 1 Wb A⁻¹ = 1 V s A⁻¹.",
    [
      "Φ₂ = MI₁ ⇒ M = Φ₂/I₁.",
      "Equivalently, ε₂ = −M(dI₁/dt).",
      "SI unit: henry (H).",
    ],
    "1 H = 1 Wb/A = 1 V·s/A.",
    "Unit current par doosre coil ka flux linkage = mutual inductance (M), SI unit henry (H).",
    { set: "55-1-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q130 [2019 • Set 55-3-1] — 3M
  sub(
    130, 3, 2019, "Easy", T_LINK, S_EDDY,
    "(a) How are eddy currents generated in a conductor which is subjected to a magnetic field?\n(b) Write two examples of their useful applications.\n(c) How can the disadvantages of eddy currents be minimized?",
    "(a) Changing magnetic flux through a bulk conductor induces closed circulating currents.\n(b) Electromagnetic braking and induction furnaces.\n(c) Laminate cores with insulating varnish or cut slots.",
    [
      "Focus on changing flux → bulk loops → braking/heating → laminations.",
    ],
    "(a) Whenever magnetic flux linked with a bulk conductor changes (either because B varies in time or the conductor moves in a non-uniform field), induced currents circulate in closed loops throughout its volume. These are eddy currents.\n\n(b) Useful applications: (i) electromagnetic braking in electric trains; (ii) induction furnaces / induction cooktops.\n\n(c) Disadvantages (I²R heat loss) are minimized by building cores from thin laminated iron sheets coated with insulating varnish, breaking large loops into small high-resistance paths.",
    [
      "(a) Explain generation by changing flux in bulk conductor.",
      "(b) Two uses: braking in trains, induction heating.",
      "(c) Minimize by laminated insulated cores / slotting plates.",
    ],
    "Laminations break large loops → higher R → less heat loss.",
    "Changing flux se bulk conductor mein eddy currents bante hain; use: braking & furnace; minimize: laminated cores!",
    { set: "55-3-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.5 / Legacy Box)" }
  ),

  // Q131 [2019 • Set 55-4-1] — 3M
  sub(
    131, 3, 2019, "Medium", T_MOT, S_MOT_ROD,
    "The figure shows a rectangular conducting frame MNOP of resistance R placed partly in a perpendicular magnetic field B⃗ and moved with velocity v⃗ as shown in the figure. Obtain the expressions for the:\n(a) force acting on the arm 'ON' and its direction, and\n(b) power required to move the frame to get a steady emf induced between the arms MN and PO.",
    "(a) F = B²L²v / R, directed opposite to velocity v⃗.\n(b) P = B²L²v² / R.",
    [
      "ε = BvL, i = BvL/R, F = BiL, P = Fv.",
    ],
    "Let arm ON have length L inside perpendicular magnetic field B⃗, moving with velocity v⃗.\n\nInduced motional emf: ε = BvL. Induced current: i = ε/R = BvL/R.\n\n(a) Magnetic force on arm ON: F = BiL = B(BvL/R)L = B²L²v/R.\n\nBy Lenz's law, this force opposes the motion — directed opposite to velocity v⃗.\n\n(b) Power required to move the frame at steady speed v: P = Fv = (B²L²v/R)v = B²L²v²/R (= ε²/R, dissipated as Joule heat).\n\n(Note: The source PDF mistakenly pasted a resistor/bulb circuit here; the clean MNOP rail diagram is provided.)",
    [
      "ε = BvL ⇒ i = BvL/R.",
      "(a) F = BiL = B²L²v/R (opposite to v⃗).",
      "(b) P = Fv = B²L²v²/R.",
    ],
    "Same formula family as Q122, Q160 & Q176.",
    "F = B²L²v/R (velocity ke opposite) aur power P = B²L²v²/R!",
    { set: "55-4-1", img: "c12-phy-ch06-q119-pqrs-rail", alt: "Rectangular conducting frame MNOP moving out of a perpendicular magnetic field", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.6)" }
  ),

  // Q132 [2017] — 3M
  sub(
    132, 3, 2017, "Easy", T_IND, S_MUTUAL,
    "Define mutual inductance between a pair of coils. Derive an expression for the mutual inductance of two long coaxial solenoids of same length wound one over the other.",
    "M = μ₀N₁N₂πr₁² / l (r₁ = radius of inner solenoid).",
    [
      "Field of outer solenoid × area of inner solenoid × N₁.",
    ],
    "Mutual inductance (M) of a pair of coils is the flux linkage in one coil per unit current flowing in the other: M = Φ₂₁/I₁ (SI unit: henry, H).\n\nConsider two long coaxial solenoids of length l: inner radius r₁ (N₁ turns) and outer radius r₂ > r₁ (N₂ turns).\n\nPassing current I₂ through the outer solenoid creates uniform interior field B₂ = μ₀N₂I₂/l.\n\nFlux linkage with N₁ turns of inner solenoid: Φ₁ = N₁B₂(πr₁²) = (μ₀N₁N₂πr₁²/l)I₂.\n\nTherefore, M = Φ₁/I₂ = μ₀N₁N₂πr₁²/l.",
    [
      "Define M = Φ₂₁/I₁ (unit: H).",
      "B₂ = μ₀N₂I₂/l; Φ₁ = N₁B₂πr₁².",
      "M = μ₀N₁N₂πr₁²/l.",
    ],
    "Remember: inner radius r₁ always appears in M!",
    "B outer ka, area inner ka (πr₁²) ⇒ M = μ₀N₁N₂πr₁²/l!",
    { ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q133 [2017] — 3M
  sub(
    133, 3, 2017, "Easy", T_IND, S_ENERGY,
    "Define self-inductance of a coil. Obtain the expression for the energy stored in an inductor L connected across a source of emf.",
    "L = Φ/I (SI unit: henry). Energy stored U = ½LI².",
    [
      "Integrate dW = εi dt = Li di from 0 to I.",
    ],
    "Self-inductance (L) is the magnetic flux linkage per unit current flowing through a coil: L = Φ/I (unit: henry, H).\n\nAs current grows from 0 to I against back-emf ε = L(di/dt), the work done in time dt is dW = εi dt = Li di.\n\nIntegrating gives total magnetic energy stored: U = ∫₀ᴵ Li di = L[i²/2]₀ᴵ = ½LI².",
    [
      "Define L = Φ/I (unit: henry).",
      "dW = εi dt = Li di.",
      "U = ∫₀ᴵ Li di = ½LI².",
    ],
    "Exact board-standard 3M derivation!",
    "Back-emf ke against work dW = Li di integrate karo ⇒ U = ½LI²!",
    { ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q134 [2017] — 3M
  sub(
    134, 3, 2017, "Easy", T_IND, S_MUTUAL,
    "Define mutual inductance between a pair of coils. Derive an expression for the mutual inductance of two long coaxial solenoids of same length wound one over the other.\nOR\nDefine self-inductance of a coil. Obtain the expression for the energy stored in an inductor L connected across a source of emf.",
    "Main: M = μ₀N₁N₂πr₁² / l.\nOR: U = ½LI².",
    [
      "Either coaxial solenoids derivation (M) or inductor energy derivation (U).",
    ],
    "Main: Mutual inductance M = Φ₂₁/I₁ (unit: H). Passing current I₂ in outer solenoid gives B₂ = μ₀N₂I₂/l. Flux linkage through inner solenoid (radius r₁, N₁ turns) is Φ₁ = N₁B₂πr₁² ⇒ M = μ₀N₁N₂πr₁²/l.\n\nOR: Self-inductance L = Φ/I (unit: H). Work done against back-emf ε = L(di/dt) is dW = Li di ⇒ U = ∫₀ᴵ Li di = ½LI².",
    [
      "Main: M = μ₀N₁N₂πr₁²/l.",
      "OR: U = ∫₀ᴵ Li di = ½LI².",
    ],
    "Combines the two most repeated inductance derivations!",
    "Ya toh M = μ₀N₁N₂πr₁²/l derive karo ya U = ½LI² — dono easy 3M!",
    { ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q135 [2015] — 3M
  sub(
    135, 3, 2015, "Easy", T_LENZ, S_LENZ_DIR,
    "State Lenz's law. Illustrate, by giving an example, how this law helps in predicting the direction of the current in a loop in the presence of a changing magnetic flux.\nIn a given coil of self-inductance of 5 mH, current changes from 4 A to 1 A in 30 ms. Calculate the emf induced in the coil.",
    "Lenz's law + bar-magnet example. Induced emf |ε| = 0.5 V.",
    [
      "For numerical: |ΔI| = 4 − 1 = 3 A, Δt = 30 ms = 0.03 s.",
    ],
    "Lenz's law: The direction of induced current is always such that it opposes the change in magnetic flux producing it.\n\nExample: Pushing a bar magnet's N-pole toward a closed loop makes the near face an N-pole (anticlockwise current) to repel it; pulling it away reverses the current (S-pole) to attract it.\n\nNumerical: Given L = 5 mH = 5 × 10⁻³ H, |ΔI| = 3 A, Δt = 30 ms = 0.03 s.\n\n|ε| = L(|ΔI|/Δt) = (5 × 10⁻³)(3/0.03) = (5 × 10⁻³)(100) = 0.5 V.",
    [
      "State Lenz's law + N-pole approach/withdrawal example.",
      "|ε| = (5 × 10⁻³)(3/0.03) = 0.5 V.",
    ],
    "3 / 0.03 = 100; 5 mH × 100 = 0.5 V.",
    "L = 5 mH, ΔI = 3 A, Δt = 30 ms ⇒ |ε| = 5 × 10⁻³ × 100 = 0.5 V!",
    { ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.5 & 6.7)" }
  ),

  // Q136 [2014] — 3M
  sub(
    136, 3, 2014, "Easy", T_MOT, S_MOT_ROD,
    "(a) A rod of length l is moved horizontally with a uniform velocity 'v' in a direction perpendicular to its length through a region in which a uniform magnetic field is acting vertically downward. Derive the expression for the emf induced across the ends of the rod.\n(b) How does one understand this motional emf by invoking the Lorentz force acting on the free charge carriers of the conductor? Explain.",
    "(a) ε = Bvl.\n(b) Magnetic Lorentz force F⃗_m = q(v⃗ × B⃗) pushes charges to opposite ends until qE = qvB ⇒ E = vB ⇒ ε = El = Bvl.",
    [
      "Part (a) uses Faraday's law dΦ/dt; part (b) uses equilibrium qE = qvB.",
    ],
    "(a) In small time dt, the rod sweeps area dA = l(v dt), cutting flux dΦ = B dA = Blv dt. By Faraday's law, |ε| = dΦ/dt = Bvl.\n\n(b) Each free charge q inside the moving rod experiences magnetic Lorentz force F⃗_m = q(v⃗ × B⃗) along the rod's length. Positive and negative charges accumulate at opposite ends, setting up an electric field E⃗. In steady state, qE = qvB ⇒ E = vB. Therefore, the motional emf is ε = El = Bvl.",
    [
      "(a) dΦ = B(lv dt) ⇒ ε = dΦ/dt = Bvl.",
      "(b) F⃗_m = q(v⃗ × B⃗) separates charges until qE = qvB ⇒ ε = El = Bvl.",
    ],
    "Faraday method AND Lorentz-force method both give ε = Bvl!",
    "Pehle area sweep se ε = Bvl, phir Lorentz force F_m = qvB = qE se E = vB ⇒ ε = El = Bvl!",
    { ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.6)" }
  ),

  // Q137 [2013] — 3M
  sub(
    137, 3, 2013, "Medium", T_MOT, S_MOT_ROT,
    "A metallic rod of length 'l' is rotated with a frequency ν with one end hinged at the centre and the other end at the circumference of a circular metallic ring of radius r, about an axis passing through the centre and perpendicular to the plane of the ring. A constant uniform magnetic field B parallel to the axis is present everywhere. Using Lorentz force, explain how emf is induced between the centre and the metallic ring and hence obtain the expression for it.",
    "ε = ½Bωl² = πνBl².",
    [
      "Element at distance ξ has tangential speed v = ξω, so motional field is F/q = vB = ξωB.",
    ],
    "Consider a small element dξ at distance ξ from the centre hinge. It moves tangentially with speed v = ξω (where ω = 2πν).\n\nA free charge q in this element experiences a radial Lorentz force F = q(v × B) = qξωB, setting up motional electric field F/q = ξωB.\n\nEmf across element dξ: dε = vB dξ = Bωξ dξ.\n\nIntegrating from ξ = 0 to ξ = l gives ε = ∫₀ˡ Bωξ dξ = ½Bωl² = πνBl².",
    [
      "Radial Lorentz force F = qξωB pushes charges along the rod.",
      "dε = Bωξ dξ.",
      "ε = ∫₀ˡ Bωξ dξ = ½Bωl² = πνBl².",
    ],
    "Replace ω = 2πν in ½Bωl² to get πνBl²!",
    "Lorentz force charges ko radially push karta hai. dε = Bωξ dξ integrate karo ⇒ ½Bωl² = πνBl²!",
    { ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.6)" }
  ),

  // Q138 [2009] — 3M
  sub(
    138, 3, 2009, "Easy", T_IND, S_SELF,
    "(a) Define self inductance. Write its S.I. units.\n(b) Derive an expression for self inductance of a long solenoid of length l, cross-sectional area A having N number of turns.",
    "(a) L = Φ/I; SI unit: henry (H).\n(b) L = μ₀N²A/l = μ₀n²Al.",
    [
      "Standard derivation from B = μ₀NI/l.",
    ],
    "(a) Self-inductance L is the magnetic flux linkage per unit current flowing through a coil (L = Φ/I). SI unit: henry (H).\n\n(b) Inside a long solenoid of length l and N turns, B = μ₀(N/l)I. Flux per turn φ = BA = μ₀(N/l)IA. Total flux linkage Φ = Nφ = μ₀N²AI/l.\n\nHence L = Φ/I = μ₀N²A/l (= μ₀n²Al).",
    [
      "(a) Define L = Φ/I, unit henry (H).",
      "(b) Derive L = μ₀N²A/l.",
    ],
    "Same core derivation as Q88 & Q106(a).",
    "L = Φ/I aur solenoid ke liye L = μ₀N²A/l!",
    { ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q139 [2009] — 3M
  sub(
    139, 3, 2009, "Easy", T_MOT, S_MOT_EARTH,
    "(i) State Faraday's law of electromagnetic induction.\n(ii) A jet plane is travelling towards west at a speed of 1800 km/h. What is the voltage difference developed between the ends of the wing having a span of 25 m, if the Earth's magnetic field at the location has a magnitude of 5 × 10⁻⁴ T and the dip angle is 30°?",
    "(i) ε = −N(dΦ/dt).\n(ii) ε = 3.125 V ≈ 3.1 V.",
    [
      "Convert 1800 km/h = 500 m/s; use B_V = B sin 30° since total B is given.",
    ],
    "(i) Faraday's law states that the emf induced in a closed circuit equals the negative rate of change of magnetic flux linked with it: ε = −N(dΦ/dt).\n\n(ii) Speed v = 1800 × (5/18) = 500 m/s, span l = 25 m, total Earth's field B = 5 × 10⁻⁴ T, dip angle δ = 30°.\n\nHorizontal wings cut the vertical component B_V = B sin 30° = 2.5 × 10⁻⁴ T.\n\nInduced voltage: ε = B_Vvl = (2.5 × 10⁻⁴)(500)(25) = 3.125 V ≈ 3.1 V.",
    [
      "(i) State ε = −N(dΦ/dt).",
      "(ii) v = 500 m/s; B_V = 5 × 10⁻⁴ sin 30° = 2.5 × 10⁻⁴ T.",
      "ε = (2.5 × 10⁻⁴)(500)(25) ≈ 3.1 V.",
    ],
    "1800 km/h × 5/18 = 500 m/s!",
    "Total B diya hai toh B_V = B sin 30° = 2.5×10⁻⁴ T. Phir ε = B_V·v·l = 3.125 V ≈ 3.1 V!",
    { ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.4 & 6.6)" }
  ),

  // Q140 [2008] — 3M
  sub(
    140, 3, 2008, "Easy", T_MOT, S_MOT_ROT,
    "A metallic rod of length l is rotated at a constant angular speed ω, normal to a uniform magnetic field B. Derive an expression for the current induced in the rod, if the resistance of the rod is R.",
    "I = Bωl² / (2R)",
    [
      "Derive ε = ½Bωl² first, then divide by R.",
    ],
    "Consider a small element dx at distance x from the fixed end moving with tangential speed v = xω.\n\nMotional emf across element dx: dε = Bv dx = Bωx dx.\n\nIntegrating from x = 0 to x = l gives ε = ∫₀ˡ Bωx dx = ½Bωl².\n\nBy Ohm's law, induced current I = ε/R = Bωl²/(2R).",
    [
      "dε = B(xω) dx.",
      "ε = ∫₀ˡ Bωx dx = ½Bωl².",
      "I = ε/R = Bωl²/(2R).",
    ],
    "Just divide the rotating-rod emf by R!",
    "Rotating rod ka emf ε = ½Bωl² hota hai; R se divide karo ⇒ I = Bωl²/(2R)!",
    { ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.6)" }
  ),

  // Q141 [2007] — 3M
  sub(
    141, 3, 2007, "Easy", T_LINK, S_TRANS,
    "Explain with the help of a labelled diagram the underlying principle and working of a step-up transformer. Why cannot such a device be used to step up d.c. voltage?",
    "Principle: mutual induction; V_s/V_p = N_s/N_p > 1 (N_s > N_p). Cannot step up steady DC because dΦ/dt = 0 ⇒ no emf induced in secondary.",
    [
      "Steady DC produces constant flux — Faraday's law needs CHANGING flux.",
    ],
    "Principle: A step-up transformer works on mutual induction between primary (N_p turns) and secondary (N_s > N_p turns) coils wound on a common laminated soft-iron core.\n\nWorking: Alternating current in the primary produces a continuously changing flux Φ in the core, linking both coils equally. Thus ε_p = −N_p(dΦ/dt) and ε_s = −N_s(dΦ/dt), giving V_s/V_p = N_s/N_p > 1 (and for an ideal transformer, V_pI_p = V_sI_s).\n\nWhy DC fails: A steady DC current produces constant magnetic flux (dΦ/dt = 0), so no emf is induced in the secondary coil.",
    [
      "Label laminated core, primary (N_p), secondary (N_s > N_p), AC input, load.",
      "Derive V_s/V_p = N_s/N_p.",
      "Steady DC ⇒ constant flux ⇒ dΦ/dt = 0 ⇒ no induced emf.",
    ],
    "Transformer works ONLY on AC (never on steady DC)!",
    "Mutual induction se V_s/V_p = N_s/N_p. Steady DC mein flux constant hota hai (dΦ/dt = 0), toh transformer DC par kaam nahi karta.",
    { img: "c12-phy-ch06-transformer-sol", answerOnlyDiagram: true, alt: "Labelled diagram of a step-up transformer on a laminated iron core", ncertRef: "NCERT Class 12 Physics, Ch. 7 (Sec. 7.9)" }
  ),

  // Q142 [2007] — 3M
  sub(
    142, 3, 2007, "Easy", T_GEN, S_GEN,
    "Draw a labelled diagram of an a.c. generator. Explain briefly its principle and working.",
    "Principle: electromagnetic induction. ε = NBAω sin(ωt) = ε₀ sin(ωt).",
    [
      "Same labelled diagram and principle as Q127.",
    ],
    "Principle: Electromagnetic induction — rotating a coil in a uniform magnetic field induces an alternating emf.\n\nWorking: Armature coil ABCD (N turns, area A) rotates at angular speed ω between poles N and S. Flux Φ = NBA cos(ωt) changes continuously, inducing ε = −dΦ/dt = NBAω sin(ωt), which reverses polarity every half rotation and reaches the external load via slip rings R₁, R₂ and carbon brushes B₁, B₂.",
    [
      "Draw & label AC generator.",
      "State principle & explain slip-ring/brush action.",
      "Write ε = NBAω sin(ωt).",
    ],
    "Repeat of Q127!",
    "AC generator electromagnetic induction par chalta hai: ε = NBAω sin ωt!",
    { img: "c12-phy-ch06-ac-generator-sol", answerOnlyDiagram: true, alt: "Labelled schematic diagram of an AC generator", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.8)" }
  ),

  // Q143 [2006] — 3M
  sub(
    143, 3, 2006, "Easy", T_IND, S_MUTUAL,
    "How is the mutual inductance of a pair of coils affected when:\n(i) separation between the coils is increased?\n(ii) the number of turns of each coil is increased?\n(iii) a thin iron sheet is placed between the two coils, other factors remaining the same?\nExplain your answer in each case.",
    "(i) Decreases (weaker flux linkage).\n(ii) Increases (M ∝ N₁N₂).\n(iii) Increases (iron has high permeability μ_r ≫ 1, concentrating flux).",
    [
      "Think about flux linkage in each of the 3 changes.",
    ],
    "(i) Separation increased: The magnetic field of one coil at the other weakens, reducing flux linkage ⇒ mutual inductance M decreases.\n\n(ii) Number of turns increased: Since M ∝ N₁N₂, increasing turns in each coil boosts both field and flux linkage ⇒ M increases.\n\n(iii) Thin iron sheet inserted: Soft iron has very high relative permeability (μ_r ≫ 1), strongly concentrating magnetic flux between the coils ⇒ M increases.",
    [
      "(i) Distance ↑ ⇒ flux linkage ↓ ⇒ M decreases.",
      "(ii) N₁, N₂ ↑ ⇒ M ∝ N₁N₂ ⇒ M increases.",
      "(iii) Iron sheet (μ_r ≫ 1) ⇒ stronger coupling ⇒ M increases.",
    ],
    "Decreases, Increases, Increases!",
    "Door karne se M ghatta hai; turns badhane ya iron sheet rakhne se M badhta hai!",
    { ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q144 [2005] — 3M
  sub(
    144, 3, 2005, "Easy", T_GEN, S_GEN,
    "Explain, with the help of a diagram, the principle and working of an a.c. generator. Write the expression for the e.m.f. generated in the coil in terms of its speed of rotation.",
    "ε = NBAω sin(ωt), with peak emf ε₀ = NBAω.",
    [
      "Write exact cos(ωt) in flux and sin(ωt) in emf.",
    ],
    "Principle: Electromagnetic induction — changing magnetic flux through a rotating coil induces alternating emf.\n\nWorking: Rectangular coil ABCD of N turns and area A rotates with angular speed ω in uniform field B⃗ between poles N and S. Slip rings and carbon brushes deliver the alternating emf to the external circuit.\n\nWith Φ = NBA cos(ωt), Faraday's law gives ε = −dΦ/dt = NBAω sin(ωt), where peak emf ε₀ = NBAω is directly proportional to angular speed ω.",
    [
      "Labelled diagram + principle + working.",
      "Φ = NBA cos(ωt) ⇒ ε = NBAω sin(ωt).",
    ],
    "Peak emf ε₀ = NBAω ∝ ω (speed of rotation).",
    "Φ = NBA cos ωt ⇒ ε = NBAω sin ωt; speed ω badhao toh peak emf badhega!",
    { img: "c12-phy-ch06-ac-generator-sol", answerOnlyDiagram: true, alt: "Labelled schematic diagram of an AC generator", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.8)" }
  ),

  // Q145 [2004] — 3M
  sub(
    145, 3, 2004, "Easy", T_FAR, S_FAR_GRAPH,
    "A circular coil of N turns and radius R, is kept normal to a magnetic field, given by B = B₀ cos(ωt). Deduce an expression for e.m.f. induced in this coil. State the rule which helps to detect the direction of induced current.",
    "ε = NπR²B₀ω sin(ωt). Direction rule: Lenz's law.",
    [
      "Φ = N(B₀ cos ωt)(πR²); differentiate using Faraday's law.",
    ],
    "The coil area is A = πR², normal to the field B = B₀ cos(ωt).\n\nTotal flux linkage: Φ = NBA = NπR²B₀ cos(ωt).\n\nBy Faraday's law, induced emf is:\n\nε = −dΦ/dt = −NπR²B₀[−ω sin(ωt)] = NπR²B₀ω sin(ωt).\n\nThe rule to find the direction of induced current is Lenz's law (it always opposes the change in magnetic flux producing it).",
    [
      "Φ = NπR²B₀ cos(ωt).",
      "ε = −dΦ/dt = NπR²B₀ω sin(ωt).",
      "Direction rule: Lenz's law.",
    ],
    "OCR in PDF dropped 'cos'/'sin' — always include them!",
    "cos ωt ka derivative −sin ωt hota hai, minus kat jata hai: ε = NπR²B₀ω sin ωt. Direction: Lenz's law!",
    { ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.4 & 6.5)" }
  ),

  // Q146 [2023 • Set 55-2-1] — 4M Case Study
  sub(
    146, 4, 2023, "Easy", T_LENZ, S_LENZ_ENERGY,
    "Read the following paragraph and answer the questions.\nConsider the experimental set up shown in the figure. This jumping ring experiment is an outstanding demonstration of some simple laws of Physics. A conducting non-magnetic ring is placed over the vertical core of a solenoid. When current is passed through the solenoid, the ring is thrown off.\n(i) Explain the reason of jumping of the ring when the switch is closed in the circuit.\n(ii) What will happen if the terminals of the battery are reversed and the switch is closed? Explain.\n(iii) Explain the two laws that help us understand this phenomenon.",
    "(i) Rising solenoid current increases flux through the ring, inducing a current that makes the ring face a like pole (Lenz's law) ⇒ repulsion throws it upward.\n(ii) The ring still jumps off identically because reversing the battery still produces rising flux (like poles repel either way).\n(iii) Faraday's law (ε = −dΦ/dt) and Lenz's law (opposes flux change).",
    [
      "Even when battery polarity flips, closing the switch STILL raises flux from 0 to maximum.",
    ],
    "(i) Closing the switch causes current in the solenoid to rise rapidly from zero, creating a rapidly increasing magnetic flux through the conducting ring. By Faraday's law, an emf and current are induced in the ring. By Lenz's law, the lower face of the ring develops the same magnetic pole as the upper end of the solenoid, causing repulsion that throws the ring upward.\n\n(ii) If the battery terminals are reversed, the solenoid polarity flips — but when the switch closes, flux still increases from zero. Lenz's law again creates a like pole facing the solenoid, so the ring still jumps upward in the exact same way.\n\n(iii) Faraday's law: changing magnetic flux induces emf (ε = −dΦ/dt). Lenz's law: induced current opposes the change in flux producing it (conservation of energy).",
    [
      "(i) Closing switch ⇒ flux ↑ ⇒ induced like pole repels ring upward.",
      "(ii) Reversed battery ⇒ flux still ↑ from zero ⇒ ring still jumps off.",
      "(iii) State both Faraday's law and Lenz's law.",
    ],
    "Classic trap: reversing the battery does NOT stop the jumping ring!",
    "Battery ulta karne par bhi flux zero se badhega hi — toh ring firse repel hokar upar jump karegi!",
    { set: "55-2-1", tags: ["case-study"], img: "c12-phy-ch06-q146-jumping-ring", alt: "Jumping copper ring placed on vertical iron core of a solenoid with battery and switch", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.4 & 6.5)" }
  ),

  // Q147 [2016] — 4M Case Study / Value-based
  sub(
    147, 4, 2016, "Easy", T_GEN, S_GEN,
    "Ram is a student of class X in a village school. His uncle gifted him a bicycle with a dynamo fitted in it. While cycling during night, he could light the bulb and see the objects on the road. He asked his teacher how this device works.\n(a) State the principle and working of a dynamo.\n(b) Write two values each displayed by Ram and his school teacher.",
    "(a) Works on electromagnetic induction; rotating magnet near coil induces ε = NBAω sin(ωt), lighting the bulb.\n(b) Ram: curiosity & eagerness to learn. Teacher: encouraging curiosity & sharing scientific knowledge.",
    [
      "Dynamo = small generator converting mechanical energy to electrical energy.",
    ],
    "(a) A bicycle dynamo works on the principle of electromagnetic induction — converting mechanical energy of the spinning wheel into electrical energy.\n\nAs the wheel rotates a small permanent magnet near a fixed coil, magnetic flux Φ = NBA cos(ωt) changes continuously, inducing an alternating emf ε = NBAω sin(ωt) that lights the bulb (faster pedalling ⇒ higher ω ⇒ brighter light).\n\n(b) Ram: (1) scientific curiosity; (2) willingness to ask questions. Teacher: (1) encouraging student inquiry; (2) spreading scientific awareness.",
    [
      "(a) Principle (EMI) + working (rotating magnet/coil, ε = NBAω sin ωt).",
      "(b) Two values for Ram and two for the teacher.",
    ],
    "Faster cycling ⇒ larger ω ⇒ brighter bulb!",
    "Dynamo mechanical energy ko electrical mein badalta hai (ε = NBAω sin ωt). Faster cycle = zyada bright bulb!",
    { tags: ["case-study"], ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.8)" }
  ),

  // Q148 [2015] — 4M Case Study / Value-based
  sub(
    148, 4, 2015, "Easy", T_LINK, S_TRANS,
    "A group of students noticed a box marked 'Danger H.T. 2200 V' at a substation in the main street. They wondered why such high voltage was used when home supply is 220 V, and asked their teacher.\n(i) What device is used to bring the high voltage down to low voltage of a.c. current and what is the principle of its working?\n(ii) Is it possible to use this device for bringing down the high dc voltage to the low voltage? Explain.\n(iii) Write the values displayed by the students and the teacher.",
    "(i) Step-down transformer; works on mutual induction (V_s/V_p = N_s/N_p < 1).\n(ii) No — steady DC produces constant flux (dΦ/dt = 0), so no emf is induced.\n(iii) Students: scientific curiosity & safety awareness. Teacher: responsiveness & encouraging scientific thinking.",
    [
      "Transformer lowers voltage using N_s < N_p and requires changing (AC) flux.",
    ],
    "(i) The device is a step-down transformer (N_s < N_p so V_s < V_p). It works on the principle of mutual induction.\n\n(ii) No, a transformer cannot step down DC voltage because steady DC creates a constant magnetic flux (dΦ/dt = 0), inducing no emf in the secondary coil.\n\n(iii) Students: curiosity, reasoning, and public safety awareness. Teacher: encouraging questions and building scientific temper.",
    [
      "(i) Step-down transformer; mutual induction.",
      "(ii) Cannot be used for DC (dΦ/dt = 0).",
      "(iii) Two values each for students and teacher.",
    ],
    "Step-down transformer = N_s < N_p; DC gives dΦ/dt = 0.",
    "High AC ko low AC karne ke liye step-down transformer lagate hain (mutual induction). DC par dΦ/dt = 0 hone se ye kaam nahi karta!",
    { tags: ["case-study"], ncertRef: "NCERT Class 12 Physics, Ch. 7 (Sec. 7.9)" }
  ),
];
