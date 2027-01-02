import {
  T_FLUX, T_FAR, T_LENZ, T_MOT, T_IND, T_GEN, T_LINK,
  S_FLUX, S_FAR_LAW, S_FAR_GRAPH, S_LENZ_DIR, S_LENZ_ENERGY,
  S_MOT_ROD, S_MOT_ROT, S_SELF, S_MUTUAL, S_ENERGY, S_GEN, S_EDDY,
  sub,
} from "./helpers.js";

export const PART3 = [
  // Q95 [2026 • Set 55-2-1] — 3M
  sub(
    95, 3, 2026, "Easy", T_IND, S_MUTUAL,
    "(i) Define mutual inductance of a pair of coils. Write its SI unit.\n(ii) A long solenoid of radius R and length L has n turns per unit length. A circular loop of radius r (r < R) is placed inside at the centre of the solenoid such that its axis coincides with the axis of the solenoid. Obtain the mutual inductance of the solenoid and the loop.",
    "(i) M = Φ₂₁/I₁; SI unit: henry (H).\n(ii) M = μ₀nπr².",
    [
      "Magnetic field inside the long solenoid is B = μ₀nI.",
    ],
    "(i) Mutual inductance of a pair of coils is the magnetic flux linkage in one coil per unit current flowing in the other: M = Φ₂₁/I₁. Its SI unit is the henry (H = Wb A⁻¹).\n\n(ii) Passing current I through the long solenoid produces a uniform interior field B = μ₀nI.\n\nSince the circular loop of radius r lies completely inside the solenoid (r < R), flux linked with it is Φ = B·(πr²) = μ₀nπr²I.\n\nHence mutual inductance is M = Φ/I = μ₀nπr².",
    [
      "(i) Define M = Φ₂₁/I₁; unit: henry (H).",
      "(ii) B = μ₀nI inside solenoid.",
      "Φ = Bπr² = μ₀nπr²I ⇒ M = μ₀nπr².",
    ],
    "Inside a solenoid, the outer radius R does not enter M — only the inner loop radius r!",
    "Solenoid ke andar field B = μ₀nI hai, aur loop ka area πr² ⇒ M = μ₀nπr²!",
    { set: "55-2-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q96 [2026 • Set 55-3-3] — 3M
  sub(
    96, 3, 2026, "Easy", T_FAR, S_FAR_LAW,
    "State Faraday's law of electromagnetic induction. Briefly describe two methods for producing induced emf.",
    "ε = −N(dΦ/dt). Two methods: (1) changing magnetic field B with time (e.g., moving a magnet near a coil); (2) moving/rotating a conductor in a steady magnetic field (motional emf / AC generator).",
    [
      "Recall Φ = BA cos θ — changing B, A, or θ induces emf.",
    ],
    "Faraday's law states that whenever the magnetic flux linked with a closed circuit changes, an emf is induced whose magnitude equals the rate of change of magnetic flux: ε = −N(dΦ/dt). The negative sign (Lenz's law) shows that it opposes the change producing it.\n\nTwo methods:\n\n(1) Changing the magnetic field B: moving a bar magnet toward/away from a coil, or varying current in a nearby coil.\n\n(2) Changing the area A or orientation θ (motional emf): sliding a rod across rails or rotating an armature coil in a uniform field.",
    [
      "State ε = −N(dΦ/dt) and meaning of negative sign.",
      "Method 1: Vary B (moving magnet / changing current).",
      "Method 2: Vary A or θ (sliding rod / rotating coil).",
    ],
    "Any change in B, A, or θ works.",
    "Faraday law likho (ε = −N dΦ/dt), aur do methods: B change karo ya loop ko move/rotate karo!",
    { set: "55-3-3", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.4)" }
  ),

  // Q97 [2026 • Set 55-4-1] — 3M
  sub(
    97, 3, 2026, "Medium", T_FAR, S_FAR_GRAPH,
    "The figure given below shows a square-shaped loop MNOP of side 25 cm placed horizontally in a uniform magnetic field B⃗ directed vertically downward. The position of the loop at t = 0 s is as shown in figure. The loop is pulled with a constant velocity of 25 cm/s till it goes out of the field.\n(a) What will be the direction of the induced current in the loop as it goes out of the field? For how long would the current in the loop persist?\n(b) Plot graphs showing the variation of magnetic flux and magnitude of induced emf as a function of time.",
    "(a) Clockwise (viewed from above); persists for t = 1 s (while exiting).\n(b) Φ is constant at 0.0625B while inside, then decreases linearly to 0 over 1 s; |ε| is 0 inside, then a rectangular pulse of height 0.0625B for 1 s.",
    [
      "Downward flux decreases while exiting ⇒ Lenz's law induces downward field (clockwise).",
      "Time to exit = side / speed = 25 cm / (25 cm/s) = 1 s.",
    ],
    "(a) As loop MNOP exits the downward magnetic field, downward flux decreases. By Lenz's law, induced current flows clockwise (seen from above) to produce a compensating downward field.\n\nCurrent flows only while flux changes, i.e., as the trailing edge crosses the boundary over distance l = 25 cm: t = l/v = 25/25 = 1 s.\n\n(b) Flux Φ vs t: stays constant at Φ_max = Bl² = 0.0625B while fully inside, then falls linearly to 0 in 1 s.\n\n|ε| vs t: zero while fully inside, then jumps to a flat pulse |ε| = Bvl = 0.0625B for the 1 s exit interval, then returns to 0.",
    [
      "(a) Downward flux decreasing ⇒ clockwise current.",
      "t = l/v = 0.25/0.25 = 1 s.",
      "(b) Φ: flat then linear drop from 0.0625B to 0; |ε|: rectangular pulse of height 0.0625B for 1 s.",
    ],
    "Side 25 cm at 25 cm/s ⇒ 1 second exit time!",
    "Exit ke dauran downward flux ghat raha hai toh clockwise current 1 s ke liye chalega; Φ linearly drop karega aur |ε| rectangular pulse banega.",
    { set: "55-4-1", img: "c12-phy-ch06-q97-mnop-exit", alt: "Square loop MNOP of side 25 cm exiting a 1 m wide uniform downward magnetic field", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.4 & 6.5)" }
  ),

  // Q98 [2026 • Set 55-4-2] — 3M
  sub(
    98, 3, 2026, "Medium", T_FAR, S_FAR_GRAPH,
    "A conducting rectangular loop of area 5 cm² and resistance 4 Ω is removed from a region of uniform magnetic field, acting normal to the plane of the loop. The value of induced current I in the loop varies with time t, as shown in the figure. Find:\n(a) total charge that passed through the loop\n(b) change in magnetic flux through the loop\n(c) magnitude of magnetic field in the region",
    "(a) q = 0.09 C\n(b) |ΔΦ| = 0.36 Wb\n(c) B = 720 T (per printed data).",
    [
      "Total charge = area of the right triangle under the I–t graph.",
      "Use |ΔΦ| = qR and B = |ΔΦ|/A.",
    ],
    "(a) Total charge q = ∫ I dt = area under the triangular I–t graph = ½ × I₀ × t_max = ½ × 0.3 × 0.6 = 0.09 C.\n\n(b) Since q = |ΔΦ|/R, the change in magnetic flux is |ΔΦ| = qR = 0.09 × 4 = 0.36 Wb.\n\n(c) With A = 5 cm² = 5 × 10⁻⁴ m² and normal field removed completely, |ΔΦ| = BA, giving B = 0.36 / (5 × 10⁻⁴) = 720 T (very large value from the printed data; method steps earn full credit).",
    [
      "(a) q = ½(0.3)(0.6) = 0.09 C.",
      "(b) |ΔΦ| = qR = 0.09 × 4 = 0.36 Wb.",
      "(c) B = |ΔΦ|/A = 0.36/(5 × 10⁻⁴) = 720 T.",
    ],
    "Three-step chain: Area of I–t → q → ×R = ΔΦ → ÷A = B.",
    "I–t triangle ka area = q (0.09 C). qR = ΔΦ (0.36 Wb). ΔΦ/A = B (720 T)!",
    { set: "55-4-2", img: "c12-phy-ch06-q98-i-vs-t-03", alt: "Induced current I (A) vs time t (s) triangle from 0.3 A to 0.6 s", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.4)" }
  ),

  // Q99 [2026 • Set 55-4-3] — 3M
  sub(
    99, 3, 2026, "Medium", T_IND, S_MUTUAL,
    "Two coils, one of radius 0.5 cm having 10 turns and the other of radius 5 cm having 50 turns are placed coaxially in air such that their centres are coincident. Calculate:\n(a) the magnetic flux through the smaller coil if the larger coil carries a current of 3 A, and\n(b) the mutual inductance of the two coils.",
    "(a) Φ_X ≈ 1.48 × 10⁻⁶ Wb (1.48 μWb)\n(b) M ≈ 4.93 × 10⁻⁷ H (≈ 0.5 μH).",
    [
      "Find B at centre of larger coil (R = 0.05 m, N_Y = 50, I = 3 A), then multiply by N_X·πr².",
    ],
    "Smaller coil: r = 0.005 m, N_X = 10. Larger coil: R = 0.05 m, N_Y = 50, I = 3 A.\n\nField at common centre due to larger coil: B = μ₀N_YI/(2R) = (4π × 10⁻⁷)(50)(3)/(2 × 0.05) = 6π × 10⁻⁴ T.\n\n(a) Total flux linked with smaller coil: Φ_X = N_X B(πr²) = 10 × (6π × 10⁻⁴) × π(0.005)² ≈ 1.48 × 10⁻⁶ Wb = 1.48 μWb.\n\n(b) Mutual inductance: M = Φ_X/I = (1.48 × 10⁻⁶)/3 ≈ 4.93 × 10⁻⁷ H ≈ 0.5 μH.",
    [
      "B = (4π × 10⁻⁷)(50)(3)/(0.1) = 6π × 10⁻⁴ T.",
      "(a) Φ_X = 10 × (6π × 10⁻⁴) × π(0.005)² ≈ 1.48 μWb.",
      "(b) M = Φ_X/3 ≈ 4.93 × 10⁻⁷ H.",
    ],
    "Once you have Φ_X, just divide by I = 3 A to get M!",
    "Bade coil se B nikalo, chhote coil ke N_X·πr² se multiply karo ⇒ Φ_X = 1.48 μWb; 3 se divide karo ⇒ M ≈ 0.5 μH.",
    { set: "55-4-3", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q100 [2026 • Set 55-5-1] — 3M
  sub(
    100, 3, 2026, "Easy", T_IND, S_MUTUAL,
    "A long solenoid of length L and radius r₁, having N₁ turns is surrounded symmetrically by a coil of radius r₂ (> r₁) having N₂ turns (N₂ ≪ N₁) around its mid-point. Derive an expression for the mutual inductance of solenoid and coil. Is M₁₂ = M₂₁ valid in this case?",
    "M = μ₀N₁N₂πr₁² / L. Yes, M₁₂ = M₂₁ holds by the reciprocity theorem.",
    [
      "Field of the inner long solenoid is confined to radius r₁.",
    ],
    "Pass current I through the inner long solenoid of length L, radius r₁, and N₁ turns. Its uniform interior field is B = μ₀(N₁/L)I, and B ≈ 0 outside.\n\nThe outer coil of radius r₂ (> r₁) links flux only through the solenoid cross-section πr₁².\n\nTotal flux linkage with N₂ turns of the outer coil: Φ₂ = N₂B(πr₁²) = (μ₀N₁N₂πr₁²/L)I.\n\nTherefore, M = Φ₂/I = μ₀N₁N₂πr₁²/L.\n\nYes, M₁₂ = M₂₁ is always valid by the reciprocity theorem.",
    [
      "B = μ₀(N₁/L)I inside solenoid (zero outside).",
      "Φ₂ = N₂B(πr₁²) = (μ₀N₁N₂πr₁²/L)I.",
      "M = μ₀N₁N₂πr₁²/L; yes, M₁₂ = M₂₁.",
    ],
    "Smaller radius r₁ always appears in M regardless of which coil is inner or outer.",
    "Flux sirf inner solenoid ke area πr₁² mein hi hai: M = μ₀N₁N₂πr₁²/L. Haan, reciprocity se M₁₂ = M₂₁!",
    { set: "55-5-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q101 [2025 • Set 55-1-1] — 3M
  sub(
    101, 3, 2025, "Easy", T_IND, S_ENERGY,
    "(a) Show that the energy required to build up the current I in a coil of inductance L is ½LI².\n(b) Considering the case of magnetic field produced by air-filled current carrying solenoid, show that the magnetic energy density of a magnetic field B is B²/(2μ₀).",
    "(a) U = ∫₀ᴵ Li di = ½LI².\n(b) u_B = U/(Al) = B²/(2μ₀).",
    [
      "Substitute L = μ₀n²Al and I = B/(μ₀n) into U = ½LI².",
    ],
    "(a) While building current against back-emf ε = L(di/dt), work done in time dt is dW = εi dt = Li di. Integrating from 0 to I gives U = ∫₀ᴵ Li di = ½LI².\n\n(b) For a long air-filled solenoid of length l and area A, L = μ₀n²Al and B = μ₀nI ⇒ I = B/(μ₀n).\n\nThus U = ½(μ₀n²Al)(B/μ₀n)² = (B²/2μ₀)(Al).\n\nDividing by volume Al yields magnetic energy density u_B = B²/(2μ₀).",
    [
      "(a) dW = Li di ⇒ U = ½LI².",
      "(b) Put L = μ₀n²Al and I = B/(μ₀n) into U = ½LI².",
      "u_B = U/(Al) = B²/(2μ₀).",
    ],
    "Compare with electric energy density u_E = ½ε₀E²!",
    "U = ½LI² derive karke usmein L = μ₀n²Al aur I = B/μ₀n daalo, volume Al se divide karo ⇒ u_B = B²/(2μ₀)!",
    { set: "55-1-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q102 [2025 • Set 55-1-2] — 3M
  sub(
    102, 3, 2025, "Easy", T_IND, S_MUTUAL,
    "Consider two long co-axial solenoids S₁ and S₂, each of length l (≫ r₂) and of radius r₁ and r₂ (r₂ > r₁). The number of turns per unit length are n₁ and n₂ respectively. Derive an expression for mutual inductance M₁₂ of solenoid S₁ with respect to solenoid S₂. Show that M₁₂ = M₂₁.",
    "M₁₂ = M₂₁ = μ₀n₁n₂πr₁²l",
    [
      "Derive once with current in S₂ (outer), then once with current in S₁ (inner) — both use area πr₁².",
    ],
    "Passing current I in outer solenoid S₂ produces uniform field B₂ = μ₀n₂I across inner solenoid S₁ (area πr₁², turns n₁l).\n\nΦ₁ = (n₁l)(μ₀n₂I)(πr₁²) ⇒ M₁₂ = Φ₁/I = μ₀n₁n₂πr₁²l.\n\nReversing roles, passing current I in inner solenoid S₁ produces B₁ = μ₀n₁I confined strictly to πr₁² (zero outside).\n\nΦ₂ = (n₂l)(μ₀n₁I)(πr₁²) ⇒ M₂₁ = Φ₂/I = μ₀n₁n₂πr₁²l.\n\nHence M₁₂ = M₂₁.",
    [
      "Current in S₂: Φ₁ = (n₁l)(μ₀n₂I)(πr₁²) ⇒ M₁₂ = μ₀n₁n₂πr₁²l.",
      "Current in S₁: field confined to πr₁² ⇒ Φ₂ = (n₂l)(μ₀n₁I)(πr₁²) ⇒ M₂₁ = μ₀n₁n₂πr₁²l.",
      "Comparing both gives M₁₂ = M₂₁.",
    ],
    "Both directions use inner area πr₁² — that proves reciprocity!",
    "Dono cases mein inner area πr₁² hi use hota hai, isliye M₁₂ = M₂₁ = μ₀n₁n₂πr₁²l prove ho jata hai!",
    { set: "55-1-2", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q103 [2025 • Set 55-2-1] — 3M
  sub(
    103, 3, 2025, "Easy", T_GEN, S_GEN,
    "(a) State Lenz's law.\n(b) In the given figure:\n(i) Identify the machine.\n(ii) Name the parts P, Q and R of the machine.\n(iii) Give the polarities of the magnetic poles.\n(iv) Write the two ways of increasing the output voltage.",
    "(a) Induced current opposes the flux change producing it.\n(b) (i) AC generator; (ii) P = brushes, Q = slip rings, R = armature coil; (iii) N on one pole face and S on opposite face; (iv) increase N, B, A, or ω.",
    [
      "Look at the two complete slip rings and brushes connected to an armature coil between curved magnet poles.",
    ],
    "(a) Lenz's law: The direction of induced current (or emf) is always such that it opposes the change in magnetic flux that produces it.\n\n(b)(i) The machine is an AC generator (alternator).\n\n(ii) P = carbon brushes, Q = slip rings, R = armature coil.\n\n(iii) One curved pole face is North (N) and the opposite face is South (S), supplying a uniform field across the coil.\n\n(iv) Since ε₀ = NBAω, output voltage can be increased by increasing turns N, using a stronger magnet (higher B), increasing coil area A, or rotating faster (higher ω).",
    [
      "(a) State Lenz's law.",
      "(b)(i) AC generator; (ii) P = brushes, Q = slip rings, R = armature coil.",
      "(iii) N and S poles; (iv) Increase N, B, A, or ω.",
    ],
    "Remember: ε₀ = NBAω lists all 4 ways to boost generator voltage!",
    "Machine AC generator hai: P = brushes, Q = slip rings, R = armature coil. Voltage badhane ke liye N, B, A ya ω badhao!",
    { set: "55-2-1", img: "c12-phy-ch06-q103-ac-gen-parts", alt: "AC generator schematic with labelled parts P (brushes), Q (slip rings), and R (armature coil)", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.5 & 6.8)" }
  ),

  // Q104 [2025 • Set 55-4-1] — 3M
  sub(
    104, 3, 2025, "Easy", T_LENZ, S_LENZ_DIR,
    "Two coils '1' and '2' are placed close to each other as shown in the figure. Find the direction of induced current in coil '1' in each of the following situations, justifying your answers:\n(a) Coil '2' is moving towards coil '1'.\n(b) Coil '2' is moving away from coil '1'.\n(c) The resistance connected with coil '2' is increased keeping both the coils stationary.",
    "(a) Opposite to current I₂ in coil 2.\n(b) Same direction as I₂ in coil 2.\n(c) Same direction as I₂ in coil 2.",
    [
      "Check whether flux through coil 1 increases or decreases in each case.",
    ],
    "(a) When coil 2 moves toward coil 1, magnetic flux through coil 1 increases. By Lenz's law, induced current in coil 1 flows opposite to I₂ to oppose the increase (repulsion).\n\n(b) When coil 2 moves away from coil 1, flux through coil 1 decreases. Induced current flows in the same direction as I₂ to oppose the decrease (attraction).\n\n(c) Increasing resistance in coil 2 decreases I₂ = V/R, lowering flux through coil 1. Just like (b), induced current in coil 1 flows in the same direction as I₂.\n\n(Note: The source PDF mistakenly pasted Q97's square loop diagram here; the clean two-coil diagram is provided.)",
    [
      "(a) Moving closer ⇒ flux increases ⇒ opposite to I₂.",
      "(b) Moving away ⇒ flux decreases ⇒ same direction as I₂.",
      "(c) R increases ⇒ I₂ decreases ⇒ flux decreases ⇒ same direction as I₂.",
    ],
    "Flux ↑ ⇒ opposite to I₂. Flux ↓ ⇒ same as I₂.",
    "Flux badhe (a) toh opposite direction; flux ghate (b aur c) toh I₂ ki same direction!",
    { set: "55-4-1", img: "c12-phy-ch06-q104-two-coils", alt: "Two coaxial coils 1 and 2 placed close together", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.5)" }
  ),

  // Q105 [2025 • Set 55-4-2] — 3M
  sub(
    105, 3, 2025, "Easy", T_FLUX, S_FLUX,
    "(a) Differentiate between magnetic flux through an area and magnetic field at a point.\n(b) A bar magnet is held with its length along the axis of a closed coil. Initially the south pole of the magnet faces the coil. If the magnet is moved towards the coil, explain how a current is induced in the coil and in what direction.",
    "(a) B⃗ is a vector point property (unit: tesla, T); Φ = ∫B⃗·dS⃗ is a scalar surface property (unit: weber, Wb).\n(b) Near face becomes a south pole, so current flows clockwise as viewed from the approaching magnet.",
    [
      "Contrast vector vs scalar, point vs surface, T vs Wb.",
    ],
    "(a) Magnetic field (B⃗) is a vector quantity defined at a point (SI unit: tesla, T). Magnetic flux (Φ = ∫ B⃗·dS⃗ = BA cos θ) is a scalar quantity defined over an entire surface area (SI unit: weber, Wb = T·m²).\n\n(b) As the south pole approaches the closed coil, magnetic flux through the coil increases. By Faraday's law an emf and current are induced. By Lenz's law, the near face becomes a south pole to repel the magnet — corresponding to clockwise current as seen from the magnet's side.",
    [
      "(a) B⃗: vector, point property, tesla; Φ: scalar, surface property, weber.",
      "(b) Approaching S-pole ⇒ near face becomes S-pole ⇒ clockwise current.",
    ],
    "Approaching S-pole ⇒ Clockwise (S has clockwise arrow ends!).",
    "South pole paas aa raha hai toh near face South banega = clockwise current!",
    { set: "55-4-2", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.3 & 6.5)" }
  ),

  // Q106 [2025 • Set 55-4-3] — 3M
  sub(
    106, 3, 2025, "Easy", T_IND, S_SELF,
    "(a) Obtain an expression for the self-inductance of a long solenoid of length 'l', cross-sectional area 'A' and having 'N' turns.\n(b) The figure shows the plot of magnitude of induced emf (|ε|) versus the rate of change of current in two coils '1' and '2'. Which coil has greater value of self-inductance and why?",
    "(a) L = μ₀N²A/l.\n(b) Coil 1 has greater self-inductance because its slope (= L) is steeper.",
    [
      "Recall |ε| = L|dI/dt| ⇒ slope = L.",
    ],
    "(a) Inside a long solenoid, B = μ₀(N/l)I. Flux per turn is φ = BA = μ₀(N/l)IA. Total flux linkage is Φ = Nφ = μ₀N²AI/l. Since Φ = LI, we get L = μ₀N²A/l.\n\n(b) From |ε| = L|dI/dt|, the slope of the |ε| vs dI/dt graph equals L. Because coil 1 has a steeper line than coil 2, coil 1 has the larger self-inductance.",
    [
      "(a) B = μ₀NI/l ⇒ Φ = N(BA) = μ₀N²AI/l ⇒ L = μ₀N²A/l.",
      "(b) Slope = |ε|/(dI/dt) = L ⇒ coil 1 is steeper ⇒ L₁ > L₂.",
    ],
    "Steeper line always means greater L!",
    "L = μ₀N²A/l. Graph mein slope = L hota hai, toh line 1 zyada steep hai ⇒ L₁ > L₂!",
    { set: "55-4-3", img: "c12-phy-ch06-q106-e-vs-didt", alt: "Plot of induced emf |ε| vs rate of change of current dI/dt for coils 1 and 2", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q107 [2025 • Set 55-6-1] — 3M
  sub(
    107, 3, 2025, "Easy", T_MOT, S_MOT_ROT,
    "(a) State Lenz's law. A rod MN of length L is rotated about an axis passing through its end M perpendicular to its length, with a constant angular velocity ω⃗ in a uniform magnetic field B⃗ parallel to the axis. Obtain an expression for emf induced between its ends.\nOR\n(b) Define 'self-inductance' of a coil. Derive an expression for self-inductance of a long solenoid of cross-sectional area A and length l, having n turns per unit length.",
    "Main: ε = ½BωL².\nOR: L = Φ/I; L = μ₀n²Al.",
    [
      "Integrate dε = B(xω) dx from 0 to L.",
    ],
    "(a) Lenz's law states that induced current opposes the change in magnetic flux that produces it.\n\nFor a small element dx at distance x from hinge M, linear speed is v = xω and induced emf is dε = B(xω)dx. Integrating from x = 0 to x = L gives ε = ∫₀ᴸ Bωx dx = ½BωL².\n\nOR (b) Self-inductance L = Φ/I (SI unit: H). For a long solenoid, B = μ₀nI, N = nl, Φ = N(BA) = μ₀n²AlI, so L = Φ/I = μ₀n²Al.",
    [
      "Main: State Lenz's law; integrate dε = Bωx dx ⇒ ε = ½BωL².",
      "OR: Define L = Φ/I; derive L = μ₀n²Al.",
    ],
    "Core 3M derivation pair — memorize both!",
    "Main mein ε = ½BωL² integrate karke nikalo; OR mein L = μ₀n²Al.",
    { set: "55-6-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.5, 6.6 & 6.7)" }
  ),

  // Q108 [2025 • Set 55-7-1] — 3M
  sub(
    108, 3, 2025, "Easy", T_LENZ, S_LENZ_ENERGY,
    "(a) State Faraday's law of electromagnetic induction and explain the role of negative sign in its expression.\n(b) Explain, with an example, that Lenz's law is consistent with the law of conservation of energy.",
    "(a) ε = −N(dΦ/dt); negative sign represents Lenz's law (opposition).\n(b) Work done pushing a magnet against induced repulsion converts directly into electrical/heat energy (I²R).",
    [
      "Use the contradiction argument: what if the coil attracted an approaching N-pole?",
    ],
    "(a) Faraday's law: ε = −N(dΦ/dt). The negative sign expresses Lenz's law — showing that induced emf always opposes the change in flux producing it.\n\n(b) Pushing a north pole toward a closed coil induces a north pole on the near face, repelling it. Mechanical work must be done against this repulsion, which converts into electrical energy (I²R heat). If the induced current instead attracted the magnet, it would accelerate on its own and generate electrical energy from nothing — violating conservation of energy.",
    [
      "(a) State ε = −N(dΦ/dt) and role of negative sign.",
      "(b) Give bar-magnet example + contradiction showing energy conservation.",
    ],
    "Opposition = mechanical work input = electrical energy output!",
    "Negative sign Lenz's law batata hai. Magnet push karne mein jo mechanical work karte hain wahi electrical energy mein badalta hai — energy conserve rehti hai.",
    { set: "55-7-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.4 & 6.5)" }
  ),

  // Q109 [2025 • Set 55-7-2] — 3M
  sub(
    109, 3, 2025, "Easy", T_IND, S_MUTUAL,
    "(a) Two concentric circular coils of radii r₁ and r₂ (r₂ ≫ r₁) are placed coaxially with their centres coinciding. If a current I is passed through the outer coil, obtain the expression for mutual inductance of the arrangement.\n(b) The current in a solenoid decreases steadily from 6 mA to 2 mA in 50 ms. If an average emf of 0.4 V is induced, find the self-inductance of the solenoid.",
    "(a) M = μ₀πr₁² / (2r₂).\n(b) L = 5 H.",
    [
      "Part (b): ΔI = 4 × 10⁻³ A, Δt = 50 × 10⁻³ s ⇒ 10⁻³ cancels!",
    ],
    "(a) Current I in outer coil (radius r₂) gives central field B = μ₀I/(2r₂). Since r₂ ≫ r₁, flux through inner coil (area πr₁²) is Φ = μ₀πr₁²I/(2r₂). Thus M = Φ/I = μ₀πr₁²/(2r₂).\n\n(b) Given |ΔI| = 6 − 2 = 4 mA = 4 × 10⁻³ A, Δt = 50 ms = 50 × 10⁻³ s, and ε = 0.4 V.\n\nL = εΔt/|ΔI| = (0.4 × 50 × 10⁻³)/(4 × 10⁻³) = 5 H.",
    [
      "(a) M = μ₀πr₁²/(2r₂).",
      "(b) L = (0.4 × 0.05)/0.004 = 5 H.",
    ],
    "mA and ms cancel 10⁻³ instantly: (0.4 × 50) / 4 = 5 H!",
    "mA aur ms mein 10⁻³ cancel: L = (0.4 × 50)/4 = 5 H!",
    { set: "55-7-2", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q110 [2024 • Set 55-1-2] — 3M
  sub(
    110, 3, 2024, "Easy", T_IND, S_MUTUAL,
    "Consider the arrangement of two coils P and Q shown in the figure. When current in coil P is switched on or switched off, a current flows in coil Q.\n(a) Explain the phenomenon involved in it.\n(b) Mention two factors on which the current produced in coil Q depends.\n(c) Give the direction of current in coil Q when there is a current in the coil P and (i) R is increased, and (ii) R is decreased.",
    "(a) Mutual induction (ε_Q = −M dI_P/dt).\n(b) Mutual inductance M (geometry/turns/core) and rate of change of current dI_P/dt (plus resistance of Q).\n(c) (i) Same direction as I_P; (ii) opposite direction to I_P.",
    [
      "Increasing R lowers I_P (flux decreases); decreasing R raises I_P (flux increases).",
    ],
    "(a) The phenomenon is mutual induction: changing current in coil P alters the magnetic flux through nearby coil Q, inducing an emf ε_Q = −M(dI_P/dt) and a current.\n\n(b) Induced current in Q depends on: (i) mutual inductance M (turns, size, separation, orientation, core), and (ii) rate of change of current dI_P/dt in coil P.\n\n(c)(i) When R is increased, I_P decreases ⇒ flux through Q decreases ⇒ induced current flows in the same direction as I_P.\n\n(ii) When R is decreased, I_P increases ⇒ flux through Q increases ⇒ induced current flows opposite to I_P.",
    [
      "(a) Mutual induction.",
      "(b) Depends on M and dI_P/dt.",
      "(c)(i) R ↑ ⇒ I_P ↓ ⇒ same as I_P; (ii) R ↓ ⇒ I_P ↑ ⇒ opposite to I_P.",
    ],
    "R ↑ ⇒ I ↓ ⇒ help it (same). R ↓ ⇒ I ↑ ⇒ oppose it (opposite).",
    "R badhane par I_P kam hoga toh Q same direction mein help karega; R kam karne par I_P badhega toh Q opposite direction mein oppose karega.",
    { set: "55-1-2", img: "c12-phy-ch06-q110-mutual-coils", alt: "Two coils P and Q with battery, key K, rheostat R, and galvanometer G", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q111 [2024 • Set 55-2-1] — 3M
  sub(
    111, 3, 2024, "Medium", T_IND, S_MUTUAL,
    "A 100-turn coil of radius 1.6 cm and resistance 5.0 Ω is co-axial with a solenoid of 250 turns/cm and radius 1.8 cm. The solenoid current drops from 1.5 A to zero in 25 ms. Calculate the current induced in the coil in this duration. (Take π² = 10)",
    "I_ind ≈ 0.0307 A ≈ 30.7 mA",
    [
      "Coil (r = 1.6 cm) lies INSIDE solenoid (1.8 cm), so use area πr_c².",
    ],
    "Given N = 100, r_c = 1.6 cm = 0.016 m, R = 5.0 Ω, n = 250 turns/cm = 25000 turns/m, ΔI = 1.5 A, Δt = 25 ms = 0.025 s.\n\nMutual inductance: M = μ₀nNπr_c² = (4π × 10⁻⁷)(25000)(100)(π)(2.56 × 10⁻⁴) = 4π² × 6.4 × 10⁻⁴ H.\n\nUsing π² = 10 gives M = 40 × 6.4 × 10⁻⁵ = 2.56 × 10⁻³ H (2.56 mH).\n\nInduced emf: |ε| = M(ΔI/Δt) = (2.56 × 10⁻³)(1.5/0.025) = 0.1536 V.\n\nInduced current: I_ind = |ε|/R = 0.1536/5.0 ≈ 0.0307 A ≈ 30.7 mA.",
    [
      "M = μ₀nNπr_c² = 2.56 mH (using π² = 10).",
      "|ε| = M(ΔI/Δt) = 2.56 × 10⁻³ × 60 = 0.1536 V.",
      "I_ind = 0.1536/5.0 ≈ 30.7 mA.",
    ],
    "Use the smaller radius (1.6 cm, coil inside solenoid) for area!",
    "Coil solenoid ke andar hai toh radius 1.6 cm hi lenge: M = 2.56 mH, ε = 0.1536 V, I = 30.7 mA!",
    { set: "55-2-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q112 [2024 • Set 55-2-2] — 3M
  sub(
    112, 3, 2024, "Medium", T_FAR, S_FAR_GRAPH,
    "A rectangular loop of sides 10 cm × 20 cm is kept outside a region of uniform magnetic field |B| = 5 mT as shown in the figure. The loop is moved with the velocity of 5 cm/s till it goes completely out of the magnetic field.\n(a) Plot a graph showing variation of the magnetic flux φ with x (0 ≤ x ≤ 100 cm).\n(b) Find the maximum value of magnetic flux linked with the loop.\n(c) Will an external work be required to be done to move the loop through the magnetic field?",
    "(a) Trapezoidal graph: rises linearly 0→φ_max during entry (x = 0 to 20 cm), flat at φ_max while inside (20 to 60 cm), drops linearly to 0 during exit (60 to 80 cm).\n(b) φ_max = 1.0 × 10⁻⁴ Wb (100 μWb).\n(c) Yes, only while entering and leaving (not while fully inside).",
    [
      "Area A = 0.10 m × 0.20 m = 0.02 m².",
    ],
    "(a) Taking x as the position of the leading edge entering the field region (width 60 cm from 20 cm to 80 cm): φ increases linearly from 0 to φ_max during entry, remains constant at φ_max while completely inside, and decreases linearly to 0 during exit — forming a trapezoid.\n\n(b) φ_max = BA = (5 × 10⁻³ T)(0.10 × 0.20 m²) = 1.0 × 10⁻⁴ Wb = 100 μWb.\n\n(c) Yes, external work is required only while entering and leaving the field (where flux changes and Lenz's law opposes the motion). While fully inside, flux is constant so zero emf, zero current, and zero external work.",
    [
      "(a) Trapezoidal φ–x plot (rise on entry, flat inside, fall on exit).",
      "(b) φ_max = BA = 5 × 10⁻³ × 0.02 = 1.0 × 10⁻⁴ Wb.",
      "(c) Yes, only during entry and exit (opposing magnetic force).",
    ],
    "No work needed while completely inside a uniform field!",
    "φ–x graph trapezoid banega, max flux 100 μWb, aur external work sirf entry aur exit ke time chahiye!",
    { set: "55-2-2", img: "c12-phy-ch06-q112-loop-rect-b", alt: "Rectangular loop 10×20 cm entering a uniform inward magnetic field region", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.4 & 6.5)" }
  ),

  // Q113 [2024 • Set 55-3-3] — 3M
  sub(
    113, 3, 2024, "Easy", T_FAR, S_FAR_LAW,
    "Prove that induced charge depends on the net change in the magnetic flux and not on the time interval of the flux change.",
    "q = |ΔΦ|/R — contains no time variable (t₂ − t₁ cancels out during integration).",
    [
      "Start with I = ε/R = −(1/R)(dΦ/dt), then multiply by dt and integrate.",
    ],
    "By Faraday's law, ε = −dΦ/dt. If the circuit has total resistance R, induced current is I = ε/R = −(1/R)(dΦ/dt).\n\nCharge flowing in time dt is dq = I dt = −(1/R) dΦ.\n\nIntegrating over the interval during which flux changes from Φ₁ to Φ₂:\n\nq = ∫ dq = −(1/R) ∫ dΦ = −(Φ₂ − Φ₁)/R = −ΔΦ/R.\n\nTaking magnitudes, q = |ΔΦ|/R. Since time does not appear anywhere, induced charge depends solely on net change in flux and resistance.",
    [
      "I = ε/R = −(1/R)(dΦ/dt).",
      "dq = I dt = −(1/R) dΦ.",
      "Integrate: q = |ΔΦ|/R (independent of time interval).",
    ],
    "dt cancels dt in dq = I dt!",
    "I = −(1/R)(dΦ/dt) ko dt se multiply karo — dt kat jata hai aur q = |ΔΦ|/R bachta hai (no time!).",
    { set: "55-3-3", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.4)" }
  ),

  // Q114 [2024 • Set 55-4-1] — 3M
  sub(
    114, 3, 2024, "Easy", T_IND, S_MUTUAL,
    "(i) Define mutual inductance. Write its SI unit.\n(ii) Derive an expression for the mutual inductance of a system of two long coaxial solenoids of same length l, having turns N₁ and N₂ and of radii r₁, r₂ (r₂ > r₁).",
    "(i) M = N₂Φ₂₁/I₁; SI unit: henry (H).\n(ii) M = μ₀N₁N₂πr₁² / l.",
    [
      "Pass current I₂ through outer solenoid (radius r₂) to get uniform field B₂ = μ₀(N₂/l)I₂.",
    ],
    "(i) Mutual inductance is the flux linkage in one coil per unit current flowing in the other: M = N₂Φ₂₁/I₁. Its SI unit is the henry (H).\n\n(ii) Pass current I₂ through the outer solenoid (N₂ turns, length l). Inside it, B₂ = μ₀(N₂/l)I₂.\n\nFlux through one turn of the inner solenoid (radius r₁) is φ₁ = B₂(πr₁²).\n\nTotal flux linkage with N₁ turns: N₁φ₁ = (μ₀N₁N₂πr₁²/l)I₂.\n\nHence M = μ₀N₁N₂πr₁² / l.",
    [
      "(i) Define M and write SI unit henry (H).",
      "(ii) B₂ = μ₀N₂I₂/l; Φ₁ = N₁B₂πr₁².",
      "M = μ₀N₁N₂πr₁² / l.",
    ],
    "Always write final M with smaller radius r₁².",
    "Outer solenoid ka B₂ aur inner ka area πr₁² ⇒ M = μ₀N₁N₂πr₁² / l!",
    { set: "55-4-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q115 [2024 • Set 55-5-1] — 3M
  sub(
    115, 3, 2024, "Easy", T_MOT, S_MOT_ROT,
    "(i) State Lenz's Law. In a closed circuit, the induced current opposes the change in magnetic flux that produced it as per the law of conservation of energy. Justify.\n(ii) A metal rod of length 2 m is rotated with a frequency 60 rev/s about an axis passing through its centre and perpendicular to its length. A uniform magnetic field of 2 T perpendicular to its plane of rotation is switched-on in the region. Calculate the e.m.f. induced between the centre and the end of the rod.",
    "(i) Lenz's law + energy conservation justification.\n(ii) ε = 120π V ≈ 377 V.",
    [
      "Since axis passes through the CENTRE of the 2 m rod, each half has length r = 1 m!",
    ],
    "(i) Lenz's law: induced current opposes the change in magnetic flux producing it. External work done against this opposition converts into electrical energy; if it aided the change, energy would be created from nothing.\n\n(ii) Total rod length = 2 m, so half-length r = 1 m. Frequency ν = 60 rev/s ⇒ ω = 2πν = 120π rad/s. With B = 2 T:\n\nε = ½Bωr² = ½(2)(120π)(1)² = 120π V ≈ 377 V.",
    [
      "(i) State Lenz's law and justify using conservation of energy.",
      "(ii) r = 2/2 = 1 m; ω = 2π(60) = 120π rad/s.",
      "ε = ½(2)(120π)(1)² = 120π V ≈ 377 V.",
    ],
    "Trap check: centre-pivoted 2 m rod ⇒ use r = 1 m, NOT 2 m!",
    "Axis beech mein hai toh r = 1 m lena hai! ε = ½(2)(120π)(1)² = 120π ≈ 377 V.",
    { set: "55-5-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.5 & 6.6)" }
  ),

  // Q116 [2023 • Set 55-1-1] — 3M
  sub(
    116, 3, 2023, "Medium", T_IND, S_MUTUAL,
    "A long solenoid of radius r consists of n turns per unit length. A current I = I₀ sin(ωt) flows in the solenoid. A coil of N turns is wound tightly around it near its centre. What is:\n(a) the induced emf in the coil?\n(b) the mutual inductance between the solenoid and the coil?",
    "(a) ε = −μ₀Nnπr²ωI₀ cos(ωt)\n(b) M = μ₀Nnπr².",
    [
      "B = μ₀nI₀ sin(ωt); differentiate Φ = N·B·πr² with respect to t.",
    ],
    "The magnetic field inside the solenoid is B = μ₀nI = μ₀nI₀ sin(ωt). Flux linkage through the tightly wound N-turn coil is Φ = NB(πr²) = μ₀Nnπr²I₀ sin(ωt).\n\n(a) Induced emf: ε = −dΦ/dt = −μ₀Nnπr²I₀ω cos(ωt).\n\n(b) Mutual inductance: M = Φ/I = μ₀Nnπr².\n\n(Note: OCR in the source PDF dropped 'sin'/'cos' in I = I₀ sin ωt.)",
    [
      "Φ = N(μ₀nI₀ sin ωt)(πr²) = μ₀Nnπr²I₀ sin(ωt).",
      "(a) ε = −dΦ/dt = −μ₀Nnπr²ωI₀ cos(ωt).",
      "(b) M = Φ/I = μ₀Nnπr².",
    ],
    "Cross-check: ε = −M(dI/dt) matches (a) immediately!",
    "sin ωt ka derivative ω cos ωt hota hai: ε = −μ₀Nnπr²ωI₀ cos ωt aur M = μ₀Nnπr²!",
    { set: "55-1-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q117 [2023 • Set 55-3-1] — 3M
  sub(
    117, 3, 2023, "Easy", T_IND, S_MUTUAL,
    "What is meant by the term 'mutual inductance' of a pair of coils? Obtain an expression for the mutual inductance of two long coaxial solenoids, each of length l but having different number of turns N₁ and N₂ and radii r₁ and r₂ (r₂ > r₁).",
    "M = μ₀N₁N₂πr₁² / l.",
    [
      "Repeat of Q114: pass current in outer solenoid S₂, compute flux through inner S₁.",
    ],
    "Mutual inductance of a pair of coils is the magnetic flux linkage in one coil per unit current flowing in the other: M = N₂Φ₂₁/I₁ (SI unit: henry).\n\nPassing current I₂ through the outer solenoid (N₂ turns, length l) creates uniform field B₂ = μ₀N₂I₂/l.\n\nFlux linkage through N₁ turns of inner solenoid (radius r₁) is Φ₁ = N₁B₂(πr₁²) = (μ₀N₁N₂πr₁²/l)I₂.\n\nHence M = μ₀N₁N₂πr₁² / l.",
    [
      "Define mutual inductance M = Φ₁/I₂.",
      "B₂ = μ₀N₂I₂/l; Φ₁ = N₁B₂πr₁².",
      "M = μ₀N₁N₂πr₁² / l.",
    ],
    "Same high-yield 3M derivation as Q114 & Q102!",
    "Inner solenoid ka area πr₁² aur outer ka field B₂ ⇒ M = μ₀N₁N₂πr₁² / l!",
    { set: "55-3-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q118 [2023 • Set 55-3-2] — 3M
  sub(
    118, 3, 2023, "Easy", T_FAR, S_FAR_GRAPH,
    "A rectangular loop of sides 25 cm and 20 cm is lying in x–y plane. It is subjected to a magnetic field B⃗ = (5t² + 2t + 10) k̂, where B is in tesla and t is in seconds. If the resistance of the loop is 4 Ω, find the emf induced and the induced current in the loop at t = 5 s.",
    "ε = 2.6 V, i = 0.65 A.",
    [
      "A = 0.25 × 0.20 = 0.05 m²; dB/dt = 10t + 2.",
    ],
    "The loop lies in the x–y plane (A⃗ = 0.05 k̂ m²), parallel to B⃗ = (5t² + 2t + 10)k̂.\n\nSo Φ = BA = 0.05(5t² + 2t + 10) Wb.\n\nInduced emf magnitude: |ε| = A(dB/dt) = 0.05(10t + 2).\n\nAt t = 5 s: |ε| = 0.05(50 + 2) = 0.05 × 52 = 2.6 V.\n\nInduced current: i = |ε|/R = 2.6/4 = 0.65 A.",
    [
      "A = (0.25)(0.20) = 0.05 m².",
      "|ε| = 0.05(10t + 2) = 2.6 V at t = 5 s.",
      "i = 2.6/4 = 0.65 A.",
    ],
    "dB/dt = 10(5) + 2 = 52; 52 × 0.05 = 2.6 V!",
    "Area 0.05 m², dB/dt at t = 5 is 52 ⇒ ε = 2.6 V aur i = 2.6/4 = 0.65 A!",
    { set: "55-3-2", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.4)" }
  ),

  // Q119 [2023 • Set 55-3-3] — 3M
  sub(
    119, 3, 2023, "Easy", T_MOT, S_MOT_ROD,
    "The figure shows a rectangular conductor PQRS in which the arm PQ of length 10 cm and resistance 0.4 Ω is free to move. It is kept in a uniform magnetic field B = 0.2 T acting perpendicular into the plane of PQRS. If arm PQ is moved with a velocity v of 5 cm/s as shown, find:\n(a) the current induced in the loop, and\n(b) the power required to move the arm.\n(Resistances of arms PS, SR and RQ are negligible.)",
    "(a) i = 2.5 × 10⁻³ A = 2.5 mA\n(b) P = 2.5 × 10⁻⁶ W = 2.5 μW.",
    [
      "Convert l = 0.10 m, v = 0.05 m/s; use ε = Bvl, i = ε/r, P = εi.",
    ],
    "Given l = 0.10 m, r = 0.4 Ω, B = 0.2 T, and v = 0.05 m/s.\n\nMotional emf: ε = Bvl = (0.2)(0.05)(0.10) = 1.0 × 10⁻³ V = 1.0 mV.\n\n(a) Induced current: i = ε/r = (1.0 × 10⁻³)/0.4 = 2.5 × 10⁻³ A = 2.5 mA.\n\n(b) Power required: P = εi = (1.0 × 10⁻³)(2.5 × 10⁻³) = 2.5 × 10⁻⁶ W = 2.5 μW.",
    [
      "ε = Bvl = 1.0 × 10⁻³ V.",
      "(a) i = ε/r = 2.5 × 10⁻³ A = 2.5 mA.",
      "(b) P = εi = 2.5 × 10⁻⁶ W = 2.5 μW.",
    ],
    "P = εi = i²r = B²l²v²/r — all three agree!",
    "ε = Bvl = 1 mV, i = 1 mV/0.4 = 2.5 mA, P = εi = 2.5 μW!",
    { set: "55-3-3", img: "c12-phy-ch06-q119-pqrs-rail", alt: "Rectangular conductor PQRS with movable arm PQ sliding right in uniform inward magnetic field", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.6)" }
  ),

  // Q120 [2023 • Set 55-4-1] — 3M
  sub(
    120, 3, 2023, "Easy", T_IND, S_SELF,
    "(a) The figure shows the variation of induced emf as a function of rate of change of current for two identical solenoids X and Y. One is air cored and the other is iron cored. Which one of them is iron cored? Why?\n(b) Obtain an expression for self-inductance of a long solenoid of length L and cross-sectional area A having N turns.",
    "(a) Solenoid X is iron cored (steeper slope = larger L due to μ_r ≫ 1).\n(b) L_self = μ₀N²A/L.",
    [
      "Iron core raises inductance by factor μ_r (≫ 1).",
    ],
    "(a) On an emf vs dI/dt graph, slope = ε/(dI/dt) = L. Iron has a large relative permeability μ_r ≫ 1, giving L_iron = μ_rL_air > L_air. Since line X is steeper than Y, solenoid X is iron cored.\n\n(b) Inside a long solenoid of length L and N turns, B = μ₀(N/L)I. Total flux linkage Φ = N(BA) = μ₀N²AI/L. Therefore, L_self = Φ/I = μ₀N²A/L.",
    [
      "(a) Slope = L; iron core has μ_r ≫ 1 ⇒ steeper line X is iron cored.",
      "(b) Derive L_self = μ₀N²A/L.",
    ],
    "Steeper line = iron core (higher μ_r).",
    "Iron core ki permeability μ_r bahut zyada hoti hai, isliye steeper line X iron-cored hai!",
    { set: "55-4-1", img: "c12-phy-ch06-q106-e-vs-didt", alt: "Induced emf vs dI/dt graph for air-cored and iron-cored solenoids X and Y", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q121 [2023 • Set 55-4-2] — 3M
  sub(
    121, 3, 2023, "Medium", T_IND, S_MUTUAL,
    "(a) Two coplanar concentric circular loops of radii R and r (r ≪ R) are arranged coaxially. Obtain the expression for their mutual inductance.\nOR\n(b) A square loop of side 20 cm starts moving at t = 0 with a velocity of 5 cm/s towards a region of uniform magnetic field (width 40 cm, starting 10 cm from the loop) as shown in the figure. Specify the time interval(s) during which induced emf is produced in the loop.",
    "Main: M = μ₀πr² / (2R).\nOR: Induced emf is produced during 2 s ≤ t ≤ 6 s (entering) and 10 s ≤ t ≤ 14 s (exiting).",
    [
      "OR: Check the distances carefully! Leading edge starts 10 cm away; loop side = 20 cm; field width = 40 cm.",
    ],
    "(a) Current I in outer loop (radius R) gives B = μ₀I/(2R) at the centre. Flux through inner loop (area πr²) is Φ = μ₀πr²I/(2R). Thus M = Φ/I = μ₀πr²/(2R).\n\nOR (b) With v = 5 cm/s:\n\n• Gap of 10 cm: reaches field boundary at t = 10/5 = 2 s.\n\n• Entering (side 20 cm): flux increases from t = 2 s to t = (10 + 20)/5 = 6 s.\n\n• Fully inside (width 40 cm): flux stays constant from t = 6 s to t = (10 + 40)/5 = 10 s (zero emf).\n\n• Exiting (side 20 cm): flux decreases from t = 10 s to t = (10 + 40 + 20)/5 = 14 s.\n\nHence emf is induced during 2 s ≤ t ≤ 6 s and 10 s ≤ t ≤ 14 s.",
    [
      "Main: M = μ₀πr²/(2R).",
      "OR: t_enter = 2 s to 6 s; fully inside 6 s to 10 s (ε = 0); t_exit = 10 s to 14 s.",
    ],
    "Always compute the 4 milestone positions of the leading edge: 10, 30, 50, 70 cm ÷ 5 cm/s!",
    "Leading edge distances: 10 cm (2s), 30 cm (6s), 50 cm (10s), 70 cm (14s). Emf sirf entry (2–6 s) aur exit (10–14 s) mein banega!",
    { set: "55-4-2", img: "c12-phy-ch06-q121-sq-loop-enter", alt: "Square loop 20 cm starting 10 cm from a 40 cm wide uniform inward magnetic field", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.4 & 6.7)" }
  ),

  // Q122 [2023 • Set 55-4-3] — 3M
  sub(
    122, 3, 2023, "Easy", T_MOT, S_MOT_ROD,
    "A rectangular conductor MNPQ with a movable arm MN (resistance r) is kept in a uniform magnetic field as shown in the figure. Resistance of arms MQ, QP and PN are negligible. Obtain the expression for the:\n(a) current induced in the loop specifying its direction, and\n(b) power required to move the arm.",
    "(a) i = BLv/r, anticlockwise (M → Q → P → N → M).\n(b) P = B²L²v² / r.",
    [
      "Motional emf ε = BLv; inward flux increases as MN moves right.",
    ],
    "(a) As arm MN of length L moves right at speed v, area swept per second is Lv, so motional emf is ε = BLv. Induced current is i = ε/r = BLv/r.\n\nSince inward flux increases, Lenz's law induces an outward field — current flows anticlockwise (M → Q → P → N → M).\n\n(b) Opposing magnetic force is F = BiL = B²L²v/r. Power required to keep steady velocity v is P = Fv = B²L²v²/r (= ε²/r).",
    [
      "(a) ε = BLv ⇒ i = BLv/r (anticlockwise).",
      "(b) F = BiL = B²L²v/r ⇒ P = Fv = B²L²v²/r.",
    ],
    "Classic 3-formula chain: ε = Blv → i = Blv/r → P = B²l²v²/r.",
    "ε = BLv, i = BLv/r (anticlockwise), aur power P = Fv = B²L²v²/r!",
    { set: "55-4-3", img: "c12-phy-ch06-q119-pqrs-rail", alt: "Rectangular conductor MNPQ with movable arm MN moving right in uniform inward magnetic field", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.6)" }
  ),

  // Q123 [2023 • Set 55-5-1] — 3M
  sub(
    123, 3, 2023, "Easy", T_GEN, S_GEN,
    "State the basic principle behind the working of an ac generator. Briefly describe its working and obtain the expression for the instantaneous value of emf induced.",
    "Principle: electromagnetic induction. Instantaneous emf: ε = NBAω sin(ωt) = ε₀ sin(ωt), where ε₀ = NBAω.",
    [
      "Start with Φ = NBA cos(ωt) and differentiate using Faraday's law.",
    ],
    "Principle: An AC generator works on electromagnetic induction — rotating a coil in a uniform magnetic field continuously changes the linked flux and induces an alternating emf.\n\nWorking: A rectangular armature coil of N turns and area A rotates with angular speed ω about an axis perpendicular to uniform field B⃗. Slip rings and carbon brushes transfer the alternating output to the external load.\n\nDerivation: At time t, θ = ωt, so Φ = NBA cos(ωt).\n\nBy Faraday's law, ε = −dΦ/dt = −NBA[−ω sin(ωt)] = NBAω sin(ωt) = ε₀ sin(ωt), where peak emf ε₀ = NBAω.",
    [
      "State principle (electromagnetic induction) and brief working.",
      "Φ = NBA cos(ωt).",
      "ε = −dΦ/dt = NBAω sin(ωt) = ε₀ sin(ωt).",
    ],
    "Always write cos(ωt) in Φ and sin(ωt) in ε!",
    "Φ = NBA cos ωt likho aur differentiate karo ⇒ ε = NBAω sin ωt!",
    { set: "55-5-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.8)" }
  ),

  // Q124 [2021] — 3M
  sub(
    124, 3, 2021, "Easy", T_IND, S_MUTUAL,
    "Two concentric circular coils X and Y of radii r₁ and r₂ (r₁ > r₂) having N₁ and N₂ turns respectively are placed coaxially with centres coinciding. Obtain an expression for (i) the mutual inductance for the arrangement, and (ii) the magnetic flux linked with coil Y when current I flows through coil X.",
    "(i) M = μ₀N₁N₂πr₂² / (2r₁)\n(ii) Φ_Y = μ₀N₁N₂πr₂²I / (2r₁).",
    [
      "Note here r₁ > r₂ (coil X is the larger outer coil!).",
    ],
    "Coil X is larger (radius r₁, N₁ turns) and coil Y is smaller (radius r₂, N₂ turns).\n\nPassing current I through outer coil X gives central field B = μ₀N₁I/(2r₁).\n\n(ii) Flux linked with inner coil Y (area πr₂²): Φ_Y = N₂B(πr₂²) = μ₀N₁N₂πr₂²I/(2r₁).\n\n(i) Mutual inductance: M = Φ_Y/I = μ₀N₁N₂πr₂²/(2r₁).",
    [
      "B at centre of outer coil X = μ₀N₁I/(2r₁).",
      "Φ_Y = N₂B(πr₂²) = μ₀N₁N₂πr₂²I/(2r₁).",
      "M = Φ_Y/I = μ₀N₁N₂πr₂²/(2r₁).",
    ],
    "Read subscripts carefully: here r₁ is BIG and r₂ is SMALL!",
    "Dhyan se dekho — yahan r₁ bada hai! M = μ₀N₁N₂πr₂²/(2r₁).",
    { ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q125 [2021] — 3M
  sub(
    125, 3, 2021, "Easy", T_LINK, S_EDDY,
    "What are eddy currents? Why does the pendulum plate with holes or slots reduce electromagnetic damping? How are the eddy currents minimised in the core of a transformer? Why is the electromagnetic braking effect smooth in a train?",
    "Bulk circulating induced currents. Slots break conducting paths (reducing loop size & damping). Laminated cores coated with varnish minimize eddy currents in transformers. Braking force is proportional to speed (smooth & contact-free).",
    [
      "Answer all four short parts crisply for full 3 marks.",
    ],
    "Eddy currents are induced currents circulating in closed loops within the bulk of a conductor subjected to changing magnetic flux.\n\nSlots/holes reduce damping: they break continuous conducting paths into smaller isolated regions, increasing resistance and weakening eddy currents.\n\nTransformer core: made of thin laminated iron sheets coated with insulating varnish to increase resistance and cut eddy-current losses.\n\nSmooth train braking: retarding force is proportional to speed and involves no mechanical friction/contact, so braking decreases smoothly as the train slows.",
    [
      "Define eddy currents.",
      "Slots break loops ⇒ higher resistance ⇒ less damping.",
      "Laminated varnished sheets minimize transformer core eddy currents.",
      "Retarding force ∝ speed, contact-free ⇒ smooth braking.",
    ],
    "Keyword checklist: bulk loops, break paths, laminations, F ∝ v.",
    "Slots loop path tod dete hain, laminations transformer mein loss kam karte hain, aur force speed ke proportional hone se braking smooth hoti hai!",
    { ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.5 / Legacy Box)" }
  ),
];
