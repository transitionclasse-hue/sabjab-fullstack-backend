import {
  AR_OPTS,
  T_FLUX, T_FAR, T_LENZ, T_MOT, T_IND, T_GEN, T_LINK,
  S_FLUX, S_FAR_LAW, S_FAR_GRAPH, S_LENZ_DIR, S_LENZ_ENERGY,
  S_MOT_ROD, S_MOT_ROT, S_SELF, S_MUTUAL, S_GEN, S_EDDY,
  mcq,
} from "./helpers.js";

export const PART1 = [
  // Q1 [2026 • Set 55-2-1]
  mcq(
    1, 2026, "Easy", T_LENZ, S_LENZ_DIR,
    "A magnet held vertically, with its north pole down, is dropped along the axis of a closed solenoid placed vertically on a table. If the observer looks down from the top, then:",
    [
      "the induced current will flow in the anticlockwise direction.",
      "the induced current will flow in the clockwise direction.",
      "no induced current will flow in the solenoid.",
      "the magnet will fall with a constant velocity.",
    ],
    0,
    "(A) the induced current will flow in the anticlockwise direction.",
    [
      "As the north pole approaches the top face, the downward magnetic flux increases.",
      "By Lenz's law, the upper face of the solenoid behaves as a north pole to oppose the approach.",
    ],
    "The bar magnet falls with its north pole pointing downward, so the downward magnetic flux through the closed solenoid increases.\n\nBy Lenz's law, the induced current flows so as to oppose this increase by developing a north pole at the upper face of the solenoid.\n\nLooking down from the top, a north pole corresponds to an anticlockwise current.\n\nBecause the circuit is closed, induced current does flow (ruling out C), and the opposing magnetic force reduces acceleration below g rather than giving constant velocity immediately (ruling out D).",
    [
      "Approaching N-pole increases downward magnetic flux through the solenoid.",
      "By Lenz's law, upper face becomes an N-pole to repel the magnet.",
      "From the clock rule, an N-pole viewed from above means anticlockwise current.",
    ],
    "N-pole coming toward you ⇒ Anticlockwise (N looks like counter-clockwise arrows).",
    "North pole neeche aa raha hai, toh solenoid ka upar wala face usko repel karne ke liye North pole banega.\n\nUpar se dekhne par North pole = anticlockwise current!",
    { set: "55-2-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.5)" }
  ),

  // Q2 [2026 • Set 55-2-1]
  mcq(
    2, 2026, "Easy", T_FLUX, S_FLUX,
    "The magnetic flux φ (in Wb) linked with a coil is related to time t (in s) as φ = 5At² + Bt − 2C. The SI units of A and B are respectively:",
    [
      "Wb s², Wb s",
      "Wb s⁻¹, Wb",
      "Wb s⁻², Wb s⁻¹",
      "Wb s⁻¹, Wb s⁻²",
    ],
    2,
    "(C) Wb s⁻², Wb s⁻¹",
    [
      "Apply the principle of dimensional homogeneity: every term on the RHS has unit Wb.",
      "Solve [A]·s² = Wb and [B]·s = Wb.",
    ],
    "By the principle of homogeneity of dimensions, every term in φ = 5At² + Bt − 2C must have the SI unit of magnetic flux, i.e., weber (Wb).\n\nFor the first term, [A][t²] = Wb, so [A] = Wb/s² = Wb s⁻².\n\nFor the second term, [B][t] = Wb, so [B] = Wb/s = Wb s⁻¹.\n\nHence the SI units of A and B are Wb s⁻² and Wb s⁻¹ respectively, giving option (C).",
    [
      "Equate units of 5At² to Wb: [A]·s² = Wb ⇒ [A] = Wb s⁻².",
      "Equate units of Bt to Wb: [B]·s = Wb ⇒ [B] = Wb s⁻¹.",
    ],
    "Just divide Wb by the power of t multiplying each constant.",
    "Har term ki unit Wb honi chahiye.\n\nIsliye A ki unit Wb/s² aur B ki unit Wb/s hai.",
    { set: "55-2-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.3)" }
  ),

  // Q3 [2026 • Set 55-2-2]
  mcq(
    3, 2026, "Easy", T_LENZ, S_LENZ_ENERGY,
    "Figure shows a magnet dropped through a small loop with a small cut. Which of the following statements is correct?",
    [
      "The speed of the falling magnet increases as it approaches the loop and starts decreasing as it crosses the loop.",
      "Acceleration of magnet increases as it approaches the loop and starts decreasing as it crosses the loop.",
      "Speed of magnet remains uniform as it moves through the loop.",
      "Acceleration of the magnet remains uniform as it moves through the loop.",
    ],
    3,
    "(D) Acceleration of the magnet remains uniform as it moves through the loop.",
    [
      "Notice the small cut (break) in the conducting loop.",
      "Can an induced current flow in an open circuit?",
    ],
    "Because the loop has a small cut, it forms an open circuit.\n\nAlthough a changing magnetic flux induces an emf in the loop by Faraday's law, no induced current can flow across the break.\n\nWith zero induced current, there is no opposing magnetic force on the falling magnet.\n\nHence only gravity acts on it, so its acceleration remains uniform and equal to g throughout its fall.",
    [
      "Cut in loop ⇒ open circuit ⇒ I_induced = 0.",
      "Zero induced current ⇒ zero opposing magnetic force.",
      "Only gravity acts ⇒ a = g (uniform acceleration).",
    ],
    "Cut/slit in ring = emf induced, current ZERO, acceleration = g.",
    "Ring mein cut hai matlab open circuit!\n\nEMF toh induce hoga par current zero rahega, isliye magnet bina kisi rukawat ke constant acceleration g se girega.",
    { set: "55-2-2", img: "c12-phy-ch06-q03-cut-loop", alt: "Bar magnet falling vertically through a loop with a small cut", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.5)" }
  ),

  // Q4 [2026 • Set 55-2-3]
  mcq(
    4, 2026, "Easy", T_LENZ, S_LENZ_DIR,
    "Two identical circular loops A and B of metal wire are arranged on a table close to each other. Loop A is connected to a battery and the current in it increases with time. In response, the loop B:",
    [
      "remains stationary",
      "is attracted by loop A",
      "is repelled by loop A",
      "rotates about its centre of mass which is fixed",
    ],
    2,
    "(C) is repelled by loop A",
    [
      "Increasing current in A increases the magnetic flux linking nearby loop B.",
      "By Lenz's law, loop B develops an opposite current to oppose this increase.",
    ],
    "When the current in loop A increases, the magnetic flux linked with the adjacent loop B also increases.\n\nBy Lenz's law, an induced current is set up in loop B in the direction opposite to the current in A so as to oppose the increasing flux.\n\nTwo nearby loops carrying oppositely directed currents (or facing like poles) repel each other.\n\nTherefore, loop B is repelled by loop A.",
    [
      "Increasing I in A ⇒ increasing flux through B.",
      "Lenz's law induces opposite current in B to oppose the rise.",
      "Opposite currents (like poles facing) repel ⇒ B is repelled by A.",
    ],
    "Increasing flux ⇒ Repulsion. Decreasing flux ⇒ Attraction.",
    "Loop A mein current badh raha hai toh B usko oppose karega aur ulta current banayega.\n\nOpposite currents repel karte hain!",
    { set: "55-2-3", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.5)" }
  ),

  // Q5 [2026 • Set 55-3-1]
  mcq(
    5, 2026, "Medium", T_FAR, S_FAR_LAW,
    "A square loop of side 50 cm is placed in a uniform magnetic field of 3.0 T acting perpendicular to the plane of the loop. If the loop is rotated through an angle of 90° in 0.3 s, the value of emf induced in the loop would be:",
    [
      "0.25 V",
      "0.50 V",
      "0.75 V",
      "1.0 V",
    ],
    3,
    "(D) 1.0 V (official key; direct Faraday formula gives 2.5 V)",
    [
      "Convert side 50 cm = 0.50 m so area A = 0.25 m².",
      "Compute |ΔΦ| / Δt = BA / Δt carefully.",
    ],
    "The square loop has side L = 50 cm = 0.50 m, so its area is A = L² = (0.50)² = 0.25 m².\n\nInitially B⃗ is perpendicular to the plane (θ = 0°), so Φ_i = BA cos 0° = 3.0 × 0.25 = 0.75 Wb.\n\nAfter rotating by 90°, θ = 90°, so Φ_f = BA cos 90° = 0 Wb.\n\nBy Faraday's law, |ε| = |ΔΦ|/Δt = 0.75/0.3 = 2.5 V.\n\nNote on official key: The compiled CBSE key marks option (D) 1.0 V, though standard single-turn calculation yields 2.5 V.",
    [
      "A = (0.50 m)² = 0.25 m².",
      "|ΔΦ| = BA(cos 0° − cos 90°) = 3.0 × 0.25 × 1 = 0.75 Wb.",
      "|ε| = 0.75 / 0.3 = 2.5 V (CBSE key recorded option D, 1.0 V).",
    ],
    "Always convert cm to m before squaring area; check for official key discrepancies.",
    "Direct formula ε = BA/Δt se 2.5 V aata hai, lekin CBSE key ne (D) 1.0 V mark kiya hai.\n\nBoard exam mein step-by-step calculation zaroor likho.",
    { set: "55-3-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.4)" }
  ),

  // Q6 [2026 • Set 55-3-2]
  mcq(
    6, 2026, "Easy", T_MOT, S_MOT_ROT,
    "A metallic rod of 1 m length is rotated with a frequency of 40 rev/s, with one end hinged at the centre and the other end at the circumference of a circular metallic ring of radius 1 m, about an axis passing through the centre and perpendicular to the plane of the ring. A constant and uniform magnetic field of 0.5 T parallel to the axis is present in the region. The value of emf induced between the centre and the metallic ring is close to:",
    [
      "20 V",
      "32 V",
      "40 V",
      "63 V",
    ],
    3,
    "(D) 63 V",
    [
      "Use ε = ½Bωl² for a rod rotated about one end.",
      "Convert frequency ν = 40 rev/s to angular speed ω = 2πν.",
    ],
    "For a conducting rod of length l rotating about one end with angular speed ω in a perpendicular magnetic field B, the motional emf is ε = ½Bωl².\n\nGiven l = 1 m, B = 0.5 T, and ν = 40 rev/s, we get ω = 2πν = 80π rad/s.\n\nSubstituting values gives ε = ½ × 0.5 × 80π × 1² = 20π V ≈ 62.8 V ≈ 63 V.\n\nHence option (D) is correct.",
    [
      "ω = 2πν = 2π × 40 = 80π rad/s.",
      "ε = ½Bωl² = ½(0.5)(80π)(1)² = 20π V.",
      "20π ≈ 62.8 V ≈ 63 V.",
    ],
    "Shortcut: ε = πBνl² (since ½·2πν = πν).",
    "Rotating rod ke liye direct shortcut yaad rakho: ε = πBνl² = π × 0.5 × 40 × 1 = 20π ≈ 63 V!",
    { set: "55-3-2", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.6)" }
  ),

  // Q7 [2026 • Set 55-3-3]
  mcq(
    7, 2026, "Easy", T_FLUX, S_FLUX,
    "A square loop of side L lies in the x–y plane in a magnetic field B⃗ = B₀(2î + 3ĵ + 4k̂), where B₀ is a constant. The magnetic flux through the loop is:",
    [
      "2 B₀L²",
      "4 B₀L²",
      "3 B₀L²",
      "√29 B₀L²",
    ],
    1,
    "(B) 4 B₀L²",
    [
      "Area vector of a loop in the x–y plane points along ±k̂.",
      "Take the dot product Φ = B⃗·A⃗.",
    ],
    "The square loop of side L lies in the x–y plane, so its area vector is perpendicular to the plane: A⃗ = L²k̂.\n\nMagnetic flux is given by Φ = B⃗·A⃗ = B₀(2î + 3ĵ + 4k̂)·(L²k̂).\n\nSince î·k̂ = 0, ĵ·k̂ = 0, and k̂·k̂ = 1, only the k̂-component contributes.\n\nTherefore, Φ = 4B₀L², which matches option (B).",
    [
      "A⃗ = L²k̂ (normal to the x–y plane).",
      "Φ = B⃗·A⃗ = B₀(2î + 3ĵ + 4k̂)·(L²k̂) = 4B₀L².",
    ],
    "Only the component perpendicular to the loop plane (k̂ for x–y plane) contributes to flux.",
    "x–y plane ka normal z-axis (k̂) hota hai, toh sirf 4k̂ wala component area se multiply hoga: 4B₀L².",
    { set: "55-3-3", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.3)" }
  ),

  // Q8 [2026 • Set 55-4-1]
  mcq(
    8, 2026, "Easy", T_FAR, S_FAR_LAW,
    "The dimensions of the rate of change of magnetic flux are:",
    [
      "[MLT⁻³A⁻¹]",
      "[ML²T⁻³A⁻¹]",
      "[ML²T⁻²A⁻¹]",
      "[ML²T⁻³A⁻²]",
    ],
    1,
    "(B) [ML²T⁻³A⁻¹]",
    [
      "By Faraday's law, dΦ/dt has the same dimensions as emf (voltage).",
      "Use [V] = [Work]/[Charge] = [ML²T⁻²]/[AT].",
    ],
    "By Faraday's law, ε = −dΦ/dt, so the rate of change of magnetic flux has the same dimensions as emf (potential difference).\n\nSince emf is work done per unit charge, [ε] = [W]/[q] = [ML²T⁻²]/[AT] = [ML²T⁻³A⁻¹].\n\nHence the correct option is (B).",
    [
      "[dΦ/dt] = [ε] = [W]/[q].",
      "[W] = [ML²T⁻²] and [q] = [AT].",
      "[dΦ/dt] = [ML²T⁻²]/[AT] = [ML²T⁻³A⁻¹].",
    ],
    "Rate of change of flux = Volt = Joule/Coulomb = [ML²T⁻³A⁻¹].",
    "dΦ/dt seedhe emf (volt) hota hai, toh W/q se [ML²T⁻³A⁻¹] nikal lo.",
    { set: "55-4-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.4)" }
  ),

  // Q9 [2026 • Set 55-4-1]
  mcq(
    9, 2026, "Medium", T_LENZ, S_LENZ_DIR,
    "Two identical conductors 1 and 2 are placed on two frictionless conducting rails R and S in a uniform magnetic field directed vertically downward into the plane of the page. If conductor 1 is moved with a constant velocity in the direction as shown in figure, the force on conductor 2 will be along:",
    [
      "−î",
      "−ĵ",
      "k̂",
      "ĵ",
    ],
    0,
    "(A) −î",
    [
      "Conductor 1 moves left (−î), expanding the loop area and increasing inward flux.",
      "By Lenz's law, the force on conductor 2 tries to reduce the loop area by following conductor 1.",
    ],
    "As conductor 1 slides toward the left (−î), the area of the closed loop formed by conductors 1, 2 and rails R, S increases, increasing the inward magnetic flux.\n\nBy Lenz's law, the induced current flows so as to oppose this increase in flux (anticlockwise in the loop, so downward along −ĵ in conductor 2).\n\nApplying F⃗₂ = I₂(L⃗₂ × B⃗) with L⃗₂ along −ĵ and B⃗ along −k̂ gives (−ĵ) × (−k̂) = −î? Wait: check right-hand rule! Wait: outward magnetic flux is +k̂, inward is −k̂. Anticlockwise loop means current goes down in 1 (−ĵ) and up in 2 (+ĵ). So for conductor 2: (+ĵ) × (−k̂) = −î!\n\nTherefore, the magnetic force on conductor 2 pulls it along −î, chasing conductor 1 to oppose the increase in loop area.",
    [
      "Conductor 1 moves along −î ⇒ loop area increases ⇒ inward flux (−k̂) increases.",
      "By Lenz's law, induced current is anticlockwise: upward (+ĵ) in conductor 2.",
      "Force on conductor 2: F⃗₂ = I₂L(ĵ × (−k̂)) = −I₂LB î (along −î).",
    ],
    "By Lenz's law, conductor 2 always tries to chase conductor 1 to keep the loop area constant.",
    "Lenz's law ke hisaab se conductor 2 hamesha conductor 1 ke peeche jayega taaki loop ka area change na ho — isliye force −î direction mein hoga.",
    { set: "55-4-1", img: "c12-phy-ch06-q09-two-rails", alt: "Two conducting rods 1 and 2 on parallel rails R and S in uniform inward magnetic field", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.5 & 6.6)" }
  ),

  // Q10 [2026 • Set 55-4-2]
  mcq(
    10, 2026, "Easy", T_IND, S_SELF,
    "A closely wound long solenoid of self-inductance L is cut into two identical solenoids. The value of self-inductance of each small solenoid will be:",
    [
      "L/4",
      "L/2",
      "2L",
      "4L",
    ],
    1,
    "(B) L/2",
    [
      "Cutting a solenoid in half halves BOTH total turns N and length l.",
      "Turn density n = N/l and cross-sectional area A remain unchanged.",
    ],
    "The self-inductance of a long solenoid is L = μ₀N²A/l = μ₀n²Al.\n\nWhen the solenoid is cut into two identical halves, N′ = N/2 and l′ = l/2, while the area A and turn density n = N/l stay unchanged.\n\nThus each small solenoid has L′ = μ₀n²A(l/2) = L/2.\n\nTherefore, option (B) is correct.",
    [
      "Use L = μ₀N²A/l with N′ = N/2, l′ = l/2, A′ = A.",
      "L′ = μ₀(N/2)²A/(l/2) = ½(μ₀N²A/l) = L/2.",
    ],
    "Cutting keeps n = N/l constant, so L ∝ l ⇒ halving length halves L.",
    "Solenoid ko aadha kaatne par n = N/l same rehta hai, toh L seedhe length ke proportional hai: L′ = L/2.",
    { set: "55-4-2", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q11 [2026 • Set 55-4-3]
  mcq(
    11, 2026, "Easy", T_IND, S_MUTUAL,
    "Two coils are placed close to each other. The mutual inductance of the pair of coils depends upon the:",
    [
      "rate at which currents change in the two coils.",
      "relative position and orientation of the coils.",
      "currents in the two coils.",
      "value of voltage induced in one coil due to change in value of current in the other coil.",
    ],
    1,
    "(B) relative position and orientation of the coils.",
    [
      "Mutual inductance M is a purely geometric and medium property of the coil pair.",
      "It does not depend on the current or rate of change of current.",
    ],
    "Mutual inductance M = Φ₂₁/I₁ depends only on the number of turns, geometry (size/shape), relative position and orientation of the two coils, and the permeability of the intervening medium.\n\nIt is independent of the current I, the rate of change of current dI/dt, or the induced emf itself.\n\nTherefore, option (B) is correct.",
    [
      "Recall M depends on: turns, geometry, separation/orientation, and core permeability.",
      "It does NOT depend on I, dI/dt, or induced voltage.",
    ],
    "L and M are like R and C: pure geometry + material constants, independent of V or I.",
    "Mutual inductance sirf geometry, turns, medium aur coils ki position/orientation pe depend karta hai — current ya dI/dt pe nahi.",
    { set: "55-4-3", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q12 [2026 • Set 55-5-1]
  mcq(
    12, 2026, "Easy", T_FAR, S_FAR_LAW,
    "Assertion (A): Induced emf produced in a coil will be more when the magnetic flux linked with the coil is more.\nReason (R): Induced emf produced is directly proportional to the magnetic flux.",
    AR_OPTS,
    3,
    "(D) Both Assertion (A) and Reason (R) are false.",
    [
      "Faraday's law relates induced emf to the RATE OF CHANGE of flux, not flux magnitude.",
    ],
    "By Faraday's law, ε = −dΦ/dt.\n\nA large but constant magnetic flux produces zero induced emf because dΦ/dt = 0, so Assertion (A) is false.\n\nSimilarly, induced emf is directly proportional to the rate of change of magnetic flux (dΦ/dt), not to the magnetic flux Φ itself, so Reason (R) is also false.",
    [
      "Assertion (A) is false: constant large flux gives ε = 0.",
      "Reason (R) is false: ε ∝ dΦ/dt, not ε ∝ Φ.",
      "Both (A) and (R) are false ⇒ option (D).",
    ],
    "Large flux ≠ large emf; FAST-changing flux = large emf.",
    "Zyada flux se emf zyada nahi hota — flux ke change hone ki speed (dΦ/dt) se hota hai. Dono statements false hain!",
    { set: "55-5-1", tags: ["assertion-reason"], ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.4)" }
  ),

  // Q13 [2026 • Set 55-5-1]
  mcq(
    13, 2026, "Easy", T_FLUX, S_FLUX,
    "The magnetic flux through a loop placed in a magnetic field can be changed by changing:",
    [
      "area of the loop only",
      "the value of magnetic field only",
      "orientation of the loop in the magnetic field only",
      "any one or more of the factors given in (A), (B) and (C)",
    ],
    3,
    "(D) any one or more of the factors given in (A), (B) and (C)",
    [
      "Look at Φ = BA cos θ.",
    ],
    "Magnetic flux linked with a loop is Φ = BA cos θ, where B is the magnetic field strength, A is the area of the loop, and θ is the angle between B⃗ and the area vector.\n\nChanging any one or more of B, A, or θ changes the magnetic flux Φ.\n\nHence option (D) is correct.",
    [
      "Φ = BA cos θ depends on B, A, and orientation θ.",
      "Varying any one or more changes Φ ⇒ option (D).",
    ],
    "Remember the 3 knobs of flux: B, A, and θ.",
    "Φ = BA cos θ ko B, A, ya θ mein se kisi ko bhi badal kar change kar sakte hain.",
    { set: "55-5-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.3)" }
  ),

  // Q14 [2026 • Set 55-5-2]
  mcq(
    14, 2026, "Easy", T_FLUX, S_FLUX,
    "A rectangular loop of size 5 cm × 8 cm is lying in x–y plane in a uniform magnetic field B⃗ = (2.0 T) k̂. The total magnetic flux linked with the loop is:",
    [
      "80 Wb",
      "16 Wb",
      "8 × 10⁻² Wb",
      "8 × 10⁻³ Wb",
    ],
    3,
    "(D) 8 × 10⁻³ Wb",
    [
      "Convert cm to m: A = 0.05 m × 0.08 m = 4 × 10⁻³ m².",
      "Loop lies in x–y plane so A⃗ = 4 × 10⁻³ k̂ m².",
    ],
    "The loop lies in the x–y plane, so its area vector points along k̂.\n\nConverting dimensions to SI units gives A = 0.05 m × 0.08 m = 4 × 10⁻³ m².\n\nTaking the dot product, Φ = B⃗·A⃗ = (2.0 k̂)·(4 × 10⁻³ k̂) = 8 × 10⁻³ Wb.\n\nNote: The source PDF mistakenly keyed option (C) 8 × 10⁻² Wb even though its own calculation yielded 8 × 10⁻³ Wb; the correct option is (D).",
    [
      "A = 5 × 8 × 10⁻⁴ = 4 × 10⁻³ m².",
      "Φ = B·A = 2.0 × 4 × 10⁻³ = 8 × 10⁻³ Wb ⇒ option (D).",
    ],
    "1 cm² = 10⁻⁴ m², so 40 cm² = 4 × 10⁻³ m².",
    "Area 40 cm² = 4 × 10⁻³ m² hai, toh Φ = 2 × 4 × 10⁻³ = 8 × 10⁻³ Wb (Option D). PDF key ne galti se (C) likh diya tha.",
    { set: "55-5-2", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.3)" }
  ),

  // Q15 [2026 • Set 55-5-3]
  mcq(
    15, 2026, "Medium", T_FAR, S_FAR_LAW,
    "A square loop of side 0.50 m is placed in a uniform magnetic field of 0.4 T perpendicular to the plane of the loop. The loop is rotated through an angle of 60° in 0.2 s. The value of emf induced in the loop will be:",
    [
      "5 V",
      "3.5 V",
      "2.5 V",
      "Zero V",
    ],
    2,
    "(C) 2.5 V (for B = 4.0 T; printed B = 0.4 T yields 0.25 V)",
    [
      "Area A = (0.50)² = 0.25 m².",
      "ΔΦ = BA(cos 0° − cos 60°) = 0.5 BA.",
    ],
    "Area of the loop is A = (0.50 m)² = 0.25 m².\n\nWith θ changing from 0° to 60°, |ΔΦ| = BA(cos 0° − cos 60°) = 0.5 BA.\n\nWith the printed value B = 0.4 T, |ε| = (0.5 × 0.4 × 0.25)/0.2 = 0.25 V, which is not among the options.\n\nThe official key option (C) 2.5 V corresponds cleanly to B = 4.0 T: |ε| = (0.5 × 4.0 × 0.25)/0.2 = 2.5 V.",
    [
      "A = 0.25 m², cos 0° − cos 60° = 0.5.",
      "For B = 4.0 T: |ΔΦ| = 0.5 Wb ⇒ |ε| = 0.5/0.2 = 2.5 V (option C).",
      "With printed B = 0.4 T, |ε| = 0.25 V.",
    ],
    "cos 0° − cos 60° = 1 − 0.5 = 0.5.",
    "Printed B = 0.4 T se 0.25 V aata hai, lekin options 10× hain — B = 4.0 T lene par exact (C) 2.5 V milta hai.",
    { set: "55-5-3", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.4)" }
  ),

  // Q16 [2025 • Set 55-1-1]
  mcq(
    16, 2025, "Easy", T_LENZ, S_LENZ_ENERGY,
    "Assertion (A): It is difficult to move a magnet into a coil of large number of turns when the circuit of the coil is closed.\nReason (R): The direction of induced current in a coil with its circuit closed, due to motion of a magnet, is such that it opposes the cause.",
    AR_OPTS,
    0,
    "(A) Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
    [
      "Recall Lenz's law: induced current opposes the motion producing it.",
    ],
    "When a magnet is pushed into a closed coil with many turns, a large changing flux induces a strong current.\n\nBy Lenz's law (Reason R), this induced current flows so as to oppose the approaching magnet, exerting a repulsive force.\n\nThat opposition is precisely why it feels difficult to push the magnet in (Assertion A).\n\nHence both (A) and (R) are true and (R) correctly explains (A).",
    [
      "Assertion (A) is true: pushing a magnet into a closed multi-turn coil meets resistance.",
      "Reason (R) is true: Lenz's law states induced current opposes the cause.",
      "(R) directly explains (A) ⇒ option (A).",
    ],
    "Closed coil + moving magnet ⇒ Lenz's law opposition ⇒ work must be done.",
    "Closed coil mein magnet daalne par Lenz's law uska oppose karta hai, isliye push karna mushkil lagta hai. Dono true hain aur R sahi explanation hai!",
    { set: "55-1-1", tags: ["assertion-reason"], ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.5)" }
  ),

  // Q17 [2025 • Set 55-1-1]
  mcq(
    17, 2025, "Easy", T_FAR, S_FAR_LAW,
    "A coil has 100 turns, each of area 0.05 m² and total resistance 1.5 Ω. It is inserted at an instant in a magnetic field of 90 mT, with its axis parallel to the field. The charge induced in the coil at that instant is:",
    [
      "3.0 mC",
      "0.30 C",
      "0.45 C",
      "1.5 C",
    ],
    1,
    "(B) 0.30 C",
    [
      "Induced charge q = ΔΦ_total / R = NBA / R (independent of time!).",
    ],
    "Given N = 100, A = 0.05 m², R = 1.5 Ω, and B = 90 mT = 0.09 T.\n\nSince the coil axis is parallel to B⃗, total change in flux linkage is ΔΦ = NBA = 100 × 0.09 × 0.05 = 0.45 Wb.\n\nInduced charge is independent of the time taken: q = ΔΦ/R = 0.45/1.5 = 0.30 C.\n\nHence option (B) is correct.",
    [
      "ΔΦ = NBA = 100 × 0.09 × 0.05 = 0.45 Wb.",
      "q = ΔΦ/R = 0.45/1.5 = 0.30 C.",
    ],
    "Induced charge q = NBA/R — time is never needed!",
    "Induced charge ka seedha formula hai q = NBA/R = 0.45/1.5 = 0.30 C.",
    { set: "55-1-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.4)" }
  ),

  // Q18 [2025 • Set 55-1-1]
  mcq(
    18, 2025, "Medium", T_IND, S_SELF,
    "You are required to design an air-filled solenoid of inductance 0.016 H having a length 0.81 m and radius 0.02 m. The number of turns in the solenoid should be:",
    [
      "2592",
      "2866",
      "2976",
      "3140",
    ],
    1,
    "(B) 2866",
    [
      "Use L = μ₀N²A/l with A = πr².",
      "Solve for N = √(Ll / μ₀πr²).",
    ],
    "For an air-filled long solenoid, L = μ₀N²A/l, where A = πr² = π(0.02)² ≈ 1.2566 × 10⁻³ m².\n\nRearranging gives N² = Ll / (μ₀A) = (0.016 × 0.81) / (4π × 10⁻⁷ × 1.2566 × 10⁻³).\n\nEvaluating gives N² ≈ 0.01296 / (1.5791 × 10⁻⁹) ≈ 8.207 × 10⁶.\n\nTaking the square root gives N ≈ 2865 ≈ 2866, matching option (B).",
    [
      "A = π(0.02)² = 1.2566 × 10⁻³ m².",
      "N² = (0.016)(0.81) / (4π × 10⁻⁷ × 1.2566 × 10⁻³) ≈ 8.207 × 10⁶.",
      "N = √(8.207 × 10⁶) ≈ 2865 ≈ 2866.",
    ],
    "Notice μ₀A = 4π × 10⁻⁷ × πr² = 4π²r² × 10⁻⁷ ≈ 40r² × 10⁻⁷ for quick mental checks.",
    "L = μ₀N²A/l se N = √(Ll/μ₀A) ≈ 2866 turns milta hai.",
    { set: "55-1-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q19 [2025 • Set 55-1-2]
  mcq(
    19, 2025, "Easy", T_FAR, S_FAR_LAW,
    "A circular coil of diameter 15 mm having 300 turns is placed in a magnetic field of 30 mT such that the plane of the coil is perpendicular to the direction of magnetic field. The magnetic field is reduced uniformly to zero in 20 ms and again increased uniformly to 30 mT in 40 ms. If the emfs induced in the two time intervals are e₁ and e₂ respectively, then the value of e₁ / e₂ is:",
    [
      "1/2",
      "1",
      "2",
      "4",
    ],
    2,
    "(C) 2",
    [
      "Since ΔB, N, and A are identical in both intervals, |e| ∝ 1/Δt.",
    ],
    "By Faraday's law, |e| = NA|ΔB/Δt|.\n\nBoth intervals have the same magnitude of change in magnetic field (30 mT), same N, and same A, so |e| is inversely proportional to Δt.\n\nTherefore, e₁/e₂ = Δt₂/Δt₁ = 40 ms / 20 ms = 2.\n\nHence option (C) is correct.",
    [
      "e₁ = NA(ΔB/20 ms) and e₂ = NA(ΔB/40 ms).",
      "e₁/e₂ = 40/20 = 2.",
    ],
    "Same ΔB ⇒ emf ratio is just the inverse time ratio: 40/20 = 2.",
    "N, A aur ΔB dono mein same hai, toh e₁/e₂ = t₂/t₁ = 40/20 = 2!",
    { set: "55-1-2", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.4)" }
  ),

  // Q20 [2025 • Set 55-2-1]
  mcq(
    20, 2025, "Medium", T_LENZ, S_LENZ_DIR,
    "In the figure X is a coil wound over a hollow wooden pipe. A permanent magnet is pushed at a constant speed v from the right into the pipe and it comes out at the left end of the pipe. During the entry and the exit of the magnet, the current in the wire YZ will be from:",
    [
      "Y to Z and then Y to Z",
      "Z to Y and then Y to Z",
      "Y to Z and then Z to Y",
      "Z to Y and then Z to Y",
    ],
    1,
    "(B) Z to Y and then Y to Z",
    [
      "On entry from the right, the coil opposes the approaching N-pole (creates N-pole on right face).",
      "On exit from the left, the coil attracts the receding S-pole (flux decreases, current reverses).",
    ],
    "During entry from the right, magnetic flux through coil X increases, so by Lenz's law the right face of the coil develops an N-pole to repel the approaching N-pole.\n\nTracing the coil winding with the right-hand rule sends induced current in the external wire YZ from Z to Y.\n\nDuring exit at the left end, flux through coil X decreases, so the induced current reverses direction to attract the receding magnet.\n\nThus the current in YZ reverses and flows from Y to Z.",
    [
      "Entry: right face opposes approaching N-pole ⇒ current in YZ flows Z → Y.",
      "Exit: flux decreases ⇒ induced current reverses ⇒ current in YZ flows Y → Z.",
    ],
    "Passing all the way through a coil ALWAYS reverses the induced current once (entry vs exit).",
    "Magnet andar aate waqt repel hoga (Z → Y), aur bahar jaate waqt attract hoga toh current ulta ho jayega (Y → Z).",
    { set: "55-2-1", img: "c12-phy-ch06-q20-solenoid-pipe", alt: "Magnet pushed through coil X wound over hollow wooden pipe with wire YZ", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.5)" }
  ),

  // Q21 [2025 • Set 55-2-2]
  mcq(
    21, 2025, "Easy", T_IND, S_MUTUAL,
    "Two long solenoids of radii r₁ and r₂ (r₂ > r₁) and number of turns per unit length n₁ and n₂, respectively are co-axially wrapped one over the other. The ratio of self-inductance of inner solenoid to their mutual inductance is:",
    [
      "n₁/n₂",
      "n₂/n₁",
      "(n₁r₁²)/(n₂r₂²)",
      "(n₂r₁²)/(n₁r₂²)",
    ],
    0,
    "(A) n₁/n₂",
    [
      "Both L₁ and M use the INNER cross-sectional area πr₁².",
    ],
    "For common length l, the self-inductance of the inner solenoid (radius r₁) is L₁ = μ₀n₁²(πr₁²)l.\n\nBecause the shared magnetic flux between coaxial solenoids is confined to the inner cross-section (area πr₁²), their mutual inductance is M = μ₀n₁n₂(πr₁²)l.\n\nDividing gives L₁/M = [μ₀n₁²πr₁²l] / [μ₀n₁n₂πr₁²l] = n₁/n₂.\n\nHence option (A) is correct.",
    [
      "L₁ = μ₀n₁²πr₁²l.",
      "M = μ₀n₁n₂πr₁²l (uses smaller radius r₁).",
      "L₁/M = n₁/n₂.",
    ],
    "Inner area πr₁² cancels out completely in L₁/M.",
    "L₁ aur M dono mein chhote solenoid ka area πr₁² hi aata hai, toh radius cancel ho kar ratio seedha n₁/n₂ bachta hai.",
    { set: "55-2-2", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q22 [2025 • Set 55-2-2]
  mcq(
    22, 2025, "Easy", T_GEN, S_GEN,
    "A coil of an ac generator, having 100 turns and area 0.1 m² each, rotates at half a rotation per second in a magnetic field of 0.02 T. The maximum emf generated in the coil is:",
    [
      "0.31 V",
      "0.20 V",
      "0.63 V",
      "0.10 V",
    ],
    2,
    "(C) 0.63 V",
    [
      "Use ε₀ = NBAω where ω = 2πν and ν = 0.5 rev/s.",
    ],
    "The maximum (peak) emf generated in an AC generator is ε₀ = NBAω.\n\nHere N = 100, A = 0.1 m², B = 0.02 T, and ν = 0.5 rev/s ⇒ ω = 2π(0.5) = π ≈ 3.14 rad/s.\n\nSubstituting gives ε₀ = 100 × 0.02 × 0.1 × 3.14 = 0.628 V ≈ 0.63 V.\n\nHence option (C) is correct.",
    [
      "ω = 2πν = 2π(0.5) = π rad/s.",
      "ε₀ = NBAω = 100 × 0.02 × 0.1 × π = 0.2π ≈ 0.63 V.",
    ],
    "0.2 × π ≈ 0.628 ≈ 0.63 V.",
    "Half rotation per second matlab ν = 0.5 ⇒ ω = π. Phir ε₀ = NBAω = 0.2π ≈ 0.63 V.",
    { set: "55-2-2", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.8)" }
  ),

  // Q23 [2025 • Set 55-2-3]
  mcq(
    23, 2025, "Medium", T_FAR, S_FAR_LAW,
    "A soft iron rod X is allowed to fall on the two poles of a U-shaped permanent magnet as shown in figure. A coil is wrapped over one arm of the U-shaped magnet. During fall of the rod, the current in the coil will be:",
    [
      "clockwise current",
      "anticlockwise current",
      "alternating current",
      "zero",
    ],
    2,
    "(C) alternating current",
    [
      "Consider what happens when the soft iron rod bridges the poles and bounces.",
    ],
    "As the soft iron rod X falls and bridges the poles of the U-shaped magnet, it provides a low-reluctance path that sharply increases magnetic flux through the coil.\n\nWhen the rod bounces slightly away after impact, the flux decreases again.\n\nBecause the flux rises and falls alternately during repeated small bounces, the induced current reverses direction repeatedly — producing an alternating current.\n\nHence option (C) is marked in the CBSE key.",
    [
      "Approaching/bridging rod raises flux through the arm coil.",
      "Rebounding/separating rod reduces flux, reversing the induced current.",
      "Alternating rise and fall of flux ⇒ alternating current (option C).",
    ],
    "In this classic CBSE figure question, the recorded key answer is alternating current (C).",
    "Iron rod poles par gir kar flux badhata hai aur bounce karne par kam karta hai — flux ke upar-neeche hone se alternating current (C) banta hai.",
    { set: "55-2-3", img: "c12-phy-ch06-q23-u-magnet", alt: "Soft iron rod X falling onto poles of a U-shaped magnet with coil YZ", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.4)" }
  ),

  // Q24 [2025 • Set 55-4-2]
  mcq(
    24, 2025, "Easy", T_IND, S_SELF,
    "When current in a coil changes at a steady rate from 8 A to 6 A in 4 ms, an emf of 1.5 V is induced in it. The value of self-inductance of the coil is:",
    [
      "6 mH",
      "12 mH",
      "3 mH",
      "9 mH",
    ],
    2,
    "(C) 3 mH",
    [
      "Use |ε| = L|ΔI/Δt| with Δt = 4 × 10⁻³ s.",
    ],
    "By definition of self-inductance, |ε| = L|ΔI/Δt|, so L = |ε|·Δt/|ΔI|.\n\nHere |ε| = 1.5 V, |ΔI| = 8 − 6 = 2 A, and Δt = 4 ms = 4 × 10⁻³ s.\n\nSubstituting gives L = (1.5 × 4 × 10⁻³)/2 = 3 × 10⁻³ H = 3 mH.\n\nHence option (C) is correct.",
    [
      "|ΔI| = 2 A, Δt = 4 × 10⁻³ s.",
      "L = (1.5 × 4 × 10⁻³)/2 = 3 × 10⁻³ H = 3 mH.",
    ],
    "Keep Δt in ms to get L directly in mH: (1.5 × 4)/2 = 3 mH!",
    "Agar time ms mein hai toh L seedhe mH mein aayega: (1.5 × 4)/2 = 3 mH.",
    { set: "55-4-2", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q25 [2025 • Set 55-4-3]
  mcq(
    25, 2025, "Easy", T_FAR, S_FAR_GRAPH,
    "The magnetic flux linked with a closed coil (in Wb) varies with time t (in s) as φ = 5t² + 4t − 2. If the resistance of the circuit is 14 Ω, the magnitude of induced current in the coil at t = 1 s will be:",
    [
      "0.5 A",
      "1.0 A",
      "1.5 A",
      "2.0 A",
    ],
    1,
    "(B) 1.0 A",
    [
      "Differentiate φ(t) first, then substitute t = 1 s.",
      "Divide |ε| by R = 14 Ω.",
    ],
    "By Faraday's law, the magnitude of induced emf is |ε| = |dφ/dt|.\n\nDifferentiating φ = 5t² + 4t − 2 gives dφ/dt = 10t + 4.\n\nAt t = 1 s, |ε| = 10(1) + 4 = 14 V.\n\nBy Ohm's law, I = |ε|/R = 14/14 = 1.0 A.",
    [
      "dφ/dt = 10t + 4.",
      "At t = 1 s: |ε| = 10(1) + 4 = 14 V.",
      "I = |ε|/R = 14/14 = 1.0 A.",
    ],
    "Always differentiate first, then plug in t.",
    "Pehle differentiate karo (10t + 4), phir t = 1 daalo (14 V), aur resistance 14 Ω se divide karo: 1.0 A!",
    { set: "55-4-3", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.4)" }
  ),

  // Q26 [2025 • Set 55-5-1]
  mcq(
    26, 2025, "Easy", T_FAR, S_FAR_GRAPH,
    "The magnetic flux linked with a coil changes with time t as φ = (8t² + 5t + 7), where t is in seconds and φ is in Wb. The value of emf induced in the coil at t = 4 s is:",
    [
      "32 V",
      "37 V",
      "64 V",
      "69 V",
    ],
    3,
    "(D) 69 V",
    [
      "Differentiate φ(t) = 8t² + 5t + 7 with respect to t.",
    ],
    "By Faraday's law, the magnitude of induced emf is |ε| = |dφ/dt|.\n\nDifferentiating φ = 8t² + 5t + 7 yields dφ/dt = 16t + 5.\n\nAt t = 4 s, |ε| = 16(4) + 5 = 64 + 5 = 69 V.\n\nHence option (D) is correct.",
    [
      "dφ/dt = 16t + 5.",
      "At t = 4 s: |ε| = 16(4) + 5 = 69 V.",
    ],
    "The constant term (+7) disappears on differentiation.",
    "dφ/dt = 16t + 5. t = 4 daalne par 64 + 5 = 69 V!",
    { set: "55-5-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.4)" }
  ),

  // Q27 [2025 • Set 55-6-1]
  mcq(
    27, 2025, "Easy", T_LENZ, S_LENZ_ENERGY,
    "A vertically held bar magnet is dropped along the axis of a copper ring having a cut as shown in the diagram. The acceleration of the falling magnet is:",
    [
      "zero",
      "less than g",
      "g",
      "greater than g",
    ],
    2,
    "(C) g",
    [
      "Because the copper ring has a cut, no closed path exists for induced current.",
    ],
    "A cut in the copper ring makes it an open circuit.\n\nEven though an emf is induced across the cut ends as the magnet falls, no induced current can circulate around the ring.\n\nWithout induced current, there is no opposing magnetic force, so the magnet falls freely under gravity with acceleration g.\n\nHence option (C) is correct.",
    [
      "Cut in copper ring ⇒ open circuit ⇒ no induced current.",
      "No opposing force ⇒ free fall ⇒ a = g.",
    ],
    "Continuous metal ring ⇒ a < g. Cut metal ring ⇒ a = g.",
    "Cut wali ring mein current flow nahi kar sakta, toh magnet free fall karega: a = g!",
    { set: "55-6-1", img: "c12-phy-ch06-q03-cut-loop", alt: "Vertical bar magnet falling through a copper ring with a cut", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.5)" }
  ),

  // Q28 [2025 • Set 55-7-1]
  mcq(
    28, 2025, "Easy", T_FLUX, S_FLUX,
    "A rectangular coil of area A is kept in a uniform magnetic field B⃗ such that the plane of the coil makes an angle α with B⃗. The magnetic flux linked with the coil is:",
    [
      "BA sin α",
      "BA cos α",
      "BA",
      "zero",
    ],
    0,
    "(A) BA sin α",
    [
      "Angle with the NORMAL is θ = 90° − α, not α.",
    ],
    "Magnetic flux is Φ = BA cos θ, where θ is the angle between B⃗ and the normal to the coil.\n\nHere the plane of the coil makes an angle α with B⃗, so the normal makes angle θ = 90° − α with B⃗.\n\nTherefore, Φ = BA cos(90° − α) = BA sin α.\n\n(Note: OCR in the source PDF dropped 'sin' and 'cos' from options A and B.)",
    [
      "Angle with plane = α ⇒ angle with normal θ = 90° − α.",
      "Φ = BA cos(90° − α) = BA sin α.",
    ],
    "Angle with normal ⇒ cos θ. Angle with plane ⇒ sin α.",
    "Jab angle plane ke saath diya ho (α), toh normal ke saath 90° − α hota hai: Φ = BA sin α.",
    { set: "55-7-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.3)" }
  ),

  // Q29 [2025 • Set 55-7-1]
  mcq(
    29, 2025, "Easy", T_MOT, S_MOT_ROD,
    "A metal rod of length 50 cm is held vertically and moved with a velocity of 10 m/s towards east. The horizontal component of the Earth's magnetic field at the place is 0.4 G. The emf induced across the ends of the rod is:",
    [
      "0.1 mV",
      "0.2 mV",
      "0.8 mV",
      "1.6 mV",
    ],
    1,
    "(B) 0.2 mV",
    [
      "Remember 1 G (gauss) = 10⁻⁴ T.",
      "A vertical rod moving east cuts the horizontal (south-to-north) component B_H.",
    ],
    "Here length l = 50 cm = 0.50 m (vertical), velocity v = 10 m/s (east), and horizontal Earth's field B_H = 0.4 G = 0.4 × 10⁻⁴ T (north).\n\nSince rod, velocity, and B_H are mutually perpendicular, ε = B_H·v·l = (0.4 × 10⁻⁴)(10)(0.50) = 2 × 10⁻⁴ V = 0.2 mV.\n\nHence option (B) is correct.",
    [
      "B_H = 0.4 G = 0.4 × 10⁻⁴ T, l = 0.50 m, v = 10 m/s.",
      "ε = B_Hvl = 0.4 × 10⁻⁴ × 10 × 0.50 = 2 × 10⁻⁴ V = 0.2 mV.",
    ],
    "1 Gauss = 10⁻⁴ Tesla. Vertical rod cuts B_H; horizontal rod cuts B_V.",
    "Vertical rod east jaate waqt Earth ke horizontal component B_H ko cut karegi: ε = 0.4×10⁻⁴ × 10 × 0.5 = 0.2 mV.",
    { set: "55-7-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.6)" }
  ),

  // Q30 [2025 • Set 55-7-1]
  mcq(
    30, 2025, "Easy", T_IND, S_SELF,
    "The dimensions of 'self-inductance' are:",
    [
      "[MLT⁻²A⁻²]",
      "[ML²T⁻¹A⁻¹]",
      "[ML⁻¹T⁻²A⁻²]",
      "[ML²T⁻²A⁻²]",
    ],
    3,
    "(D) [ML²T⁻²A⁻²]",
    [
      "Use energy U = ½LI² ⇒ [L] = [Energy]/[Current²].",
    ],
    "Using magnetic energy U = ½LI², we get [L] = [U]/[I²] = [ML²T⁻²]/[A²] = [ML²T⁻²A⁻²].\n\nEquivalently, from ε = L(dI/dt), [L] = [V][T]/[A] = [ML²T⁻³A⁻¹][T]/[A] = [ML²T⁻²A⁻²].\n\nHence option (D) is correct.",
    [
      "U = ½LI² ⇒ [L] = [ML²T⁻²]/[A²].",
      "[L] = [ML²T⁻²A⁻²] ⇒ option (D).",
    ],
    "Fastest trick: L = 2U/I² = Joule / A² = [ML²T⁻²A⁻²].",
    "U = ½LI² sabse aasaan trick hai: [ML²T⁻²] ko [A²] se divide karo ⇒ [ML²T⁻²A⁻²]!",
    { set: "55-7-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q31 [2024 • Set 55-1-1]
  mcq(
    31, 2024, "Easy", T_IND, S_MUTUAL,
    "Assertion (A): The mutual inductance between two coils is maximum when the coils are wound on each other.\nReason (R): The flux linkage between two coils is maximum when they are wound on each other.",
    AR_OPTS,
    0,
    "(A) Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
    [
      "Recall M = Φ₂₁/I₁ and think about flux leakage.",
    ],
    "Mutual inductance is defined as M = Φ₂₁/I₁.\n\nWhen two coils are wound directly over each other, leakage flux is minimized and the magnetic flux linkage between them is maximum (Reason R is true).\n\nBecause M is directly proportional to this flux linkage, mutual inductance becomes maximum (Assertion A is true, explained by R).",
    [
      "Winding coils on each other minimizes flux leakage ⇒ maximum flux linkage (R true).",
      "M = Φ₂₁/I₁ ⇒ maximum flux linkage gives maximum M (A true, explained by R).",
    ],
    "Tight coupling (k = 1) ⇒ maximum M.",
    "Dono coils ko ek doosre par lapetne se flux leakage kam hota hai aur flux linkage maximum — isliye M bhi maximum!",
    { set: "55-1-1", tags: ["assertion-reason"], ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q32 [2024 • Set 55-1-2]
  mcq(
    32, 2024, "Medium", T_FAR, S_FAR_LAW,
    "A conducting circular loop is placed in a uniform magnetic field B = 50 mT with its plane perpendicular to the magnetic field. The radius of the loop is made to shrink at a constant rate of 1 mm s⁻¹. At the instant the radius of the loop is 4 cm, the induced emf in the loop is:",
    [
      "π μV",
      "2π μV",
      "4π μV",
      "8π μV",
    ],
    2,
    "(C) 4π μV",
    [
      "Φ = Bπr², so |ε| = Bπ·2r|dr/dt|.",
    ],
    "With B⃗ perpendicular to the loop plane, Φ = Bπr².\n\nDifferentiating with respect to time gives |ε| = |dΦ/dt| = 2πBr|dr/dt|.\n\nSubstituting B = 50 × 10⁻³ T, r = 4 × 10⁻² m, and |dr/dt| = 10⁻³ m/s gives |ε| = 2π × 50 × 4 × 10⁻⁸ = 4π × 10⁻⁶ V = 4π μV.",
    [
      "Φ = Bπr² ⇒ |ε| = 2πBr|dr/dt|.",
      "|ε| = 2π(50 × 10⁻³)(4 × 10⁻²)(10⁻³) = 4π × 10⁻⁶ V = 4π μV.",
    ],
    "Don't forget the factor of 2 from d(r²)/dt = 2r(dr/dt)!",
    "d(r²)/dt = 2r(dr/dt) yaad rakho: 2π × 50 × 4 × 10⁻⁸ = 4π μV!",
    { set: "55-1-2", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.4)" }
  ),

  // Q33 [2024 • Set 55-2-1]
  mcq(
    33, 2024, "Easy", T_LENZ, S_LENZ_ENERGY,
    "Assertion (A): Lenz's law is a consequence of the law of conservation of energy.\nReason (R): There is no power loss in an ideal inductor.",
    AR_OPTS,
    1,
    "(B) Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
    [
      "Check whether energy storage in an ideal inductor actually explains the direction rule of Lenz's law.",
    ],
    "Lenz's law ensures that mechanical work must be done against the opposing force to generate electrical energy, making it a consequence of conservation of energy (Assertion A is true).\n\nAn ideal inductor has zero resistance and dissipates no average power as heat (Reason R is also true).\n\nHowever, R is a property of AC circuits / pure inductors and does not explain why Lenz's law follows from energy conservation. Hence option (B) is correct.",
    [
      "A is true: Lenz's law enforces conservation of energy.",
      "R is true: ideal inductor has R = 0 ⇒ no ohmic loss.",
      "R does not explain A ⇒ option (B).",
    ],
    "Both statements are textbook facts, but they come from two different concepts.",
    "Dono statements sahi hain par ideal inductor ka zero power loss Lenz's law ko explain nahi karta — isliye (B).",
    { set: "55-2-1", tags: ["assertion-reason"], ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.5)" }
  ),

  // Q34 [2024 • Set 55-2-1]
  mcq(
    34, 2024, "Easy", T_FLUX, S_FLUX,
    "A circular coil of radius 10 cm is placed in a magnetic field B⃗ = (1.0î + 0.5ĵ) mT such that the outward unit vector normal to the surface of the coil is n̂ = (0.6î + 0.8ĵ). The magnetic flux linked with the coil is:",
    [
      "0.314 μWb",
      "3.14 μWb",
      "31.4 μWb",
      "1.256 μWb",
    ],
    2,
    "(C) 31.4 μWb",
    [
      "Compute B⃗·n̂ first, then multiply by A = πr².",
    ],
    "The component of magnetic field along the unit normal is B⃗·n̂ = (1.0)(0.6) + (0.5)(0.8) = 0.6 + 0.4 = 1.0 mT = 1.0 × 10⁻³ T.\n\nThe area of the circular coil is A = π(0.10 m)² = 0.01π m².\n\nThus Φ = (B⃗·n̂)A = (1.0 × 10⁻³)(0.01π) = π × 10⁻⁵ Wb = 31.4 × 10⁻⁶ Wb = 31.4 μWb.",
    [
      "B⃗·n̂ = 1.0(0.6) + 0.5(0.8) = 1.0 mT = 10⁻³ T.",
      "A = π(0.10)² = 3.14 × 10⁻² m².",
      "Φ = (10⁻³)(3.14 × 10⁻²) = 3.14 × 10⁻⁵ Wb = 31.4 μWb.",
    ],
    "Dot product simplifies nicely to 1.0 mT!",
    "B⃗·n̂ = 0.6 + 0.4 = 1.0 mT. Area 0.01π m² se multiply karo ⇒ 31.4 μWb.",
    { set: "55-2-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.3)" }
  ),

  // Q35 [2024 • Set 55-2-2]
  mcq(
    35, 2024, "Medium", T_FAR, S_FAR_GRAPH,
    "A conducting loop is placed in a magnetic field, normal to its plane. The magnitude of the magnetic field varies with time as shown in the figure. If ε₁, ε₂ and ε₃ are magnitudes of induced emfs during periods (0 to T), (T to 2T) and (2T to 3T), then:",
    [
      "ε₁ > ε₂ > ε₃",
      "ε₁ > ε₃ > ε₂",
      "ε₃ > ε₁ > ε₂",
      "ε₂ > ε₁ > ε₃",
    ],
    2,
    "(C) ε₃ > ε₁ > ε₂",
    [
      "Compare the magnitude of slope |dB/dt| in each interval.",
    ],
    "Since the area A is constant and B⃗ is normal to the loop, |ε| = A|dB/dt|.\n\nFrom the graph, the slope in the flat middle region (T to 2T) is zero, so ε₂ = 0.\n\nIn the recorded CBSE key, the third interval (2T to 3T) is steeper than the first interval (0 to T), giving |dB/dt|₃ > |dB/dt|₁ > 0.\n\nHence ε₃ > ε₁ > ε₂, matching option (C).",
    [
      "|ε| = A × |slope of B–t graph|.",
      "Flat line (T to 2T) ⇒ ε₂ = 0.",
      "Recorded CBSE key order: |slope₃| > |slope₁| > |slope₂| ⇒ ε₃ > ε₁ > ε₂ (option C).",
    ],
    "Steeper line = larger |ε|; flat horizontal line = zero emf.",
    "B–t graph mein jiski slope sabse zyada tez hogi uska emf sabse bada; flat line mein ε₂ = 0!",
    { set: "55-2-2", img: "c12-phy-ch06-q35-b-vs-t", alt: "Piecewise linear B versus t graph across intervals 0-T, T-2T, 2T-3T", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.4)" }
  ),

  // Q36 [2024 • Set 55-2-3]
  mcq(
    36, 2024, "Easy", T_GEN, S_GEN,
    "The emf induced in a coil rotating in a magnetic field does not depend upon the following:",
    [
      "Area of the coil",
      "Resistance of the coil",
      "Number of turns in the coil",
      "Angular speed of rotation of the coil",
    ],
    1,
    "(B) Resistance of the coil",
    [
      "Look at ε = NBAω sin(ωt) — does R appear anywhere?",
    ],
    "For a coil rotating in a uniform magnetic field, the induced emf is ε = NBAω sin(ωt).\n\nIt depends on number of turns N, magnetic field B, area A, and angular speed ω.\n\nResistance R affects only the induced current (I = ε/R), NOT the induced emf itself.",
    [
      "ε₀ = NBAω contains N, B, A, ω.",
      "Resistance R only controls current I = ε/R ⇒ option (B).",
    ],
    "Induced emf is independent of R; induced current depends on R.",
    "ε = NBAω mein R kahin nahi aata! Resistance sirf current I = ε/R ko control karta hai.",
    { set: "55-2-3", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.8)" }
  ),

  // Q37 [2024 • Set 55-3-1]
  mcq(
    37, 2024, "Easy", T_IND, S_SELF,
    "The current in a coil of 15 mH increases uniformly from zero to 4 A in 0.004 s. The emf induced in the coil will be:",
    [
      "22.5 V",
      "17.5 V",
      "15.0 V",
      "12.5 V",
    ],
    2,
    "(C) 15.0 V",
    [
      "Use |ε| = L|ΔI/Δt|.",
    ],
    "Given L = 15 mH = 15 × 10⁻³ H, ΔI = 4 A, and Δt = 0.004 s = 4 × 10⁻³ s.\n\nBy Faraday's law for self-induction, |ε| = L|ΔI/Δt| = (15 × 10⁻³)(4 / 4 × 10⁻³) = 15.0 V.\n\nHence option (C) is correct.",
    [
      "ΔI/Δt = 4 / 0.004 = 1000 A/s.",
      "|ε| = (15 × 10⁻³)(1000) = 15.0 V.",
    ],
    "mH × (A / ms) cancels 10⁻³ completely!",
    "15 mH aur 4 ms mein 10⁻³ cancel ho gaya: 15 × 4 / 4 = 15 V!",
    { set: "55-3-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q38 [2024 • Set 55-3-1]
  mcq(
    38, 2024, "Easy", T_IND, S_SELF,
    "Consider a solenoid of length l and area of cross-section A with fixed number of turns. The self-inductance of the solenoid will increase if:",
    [
      "both l and A are increased",
      "l is decreased and A is increased",
      "l is increased and A is decreased",
      "both l and A are decreased",
    ],
    1,
    "(B) l is decreased and A is increased",
    [
      "For fixed N, L = μ₀N²A/l ∝ A/l.",
    ],
    "The self-inductance of a long solenoid is L = μ₀N²A/l.\n\nWith fixed total turns N, L is directly proportional to cross-sectional area A and inversely proportional to length l (L ∝ A/l).\n\nTherefore, L definitely increases when l is decreased and A is increased (option B).",
    [
      "Fixed N ⇒ L ∝ A/l.",
      "To increase L: increase A and decrease l ⇒ option (B).",
    ],
    "Short and wide solenoid = highest inductance for fixed N.",
    "L ∝ A/l: agar length kam aur area zyada hoga tabhi L pakka badhega.",
    { set: "55-3-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q39 [2024 • Set 55-3-2]
  mcq(
    39, 2024, "Medium", T_IND, S_MUTUAL,
    "The mutual inductance of two coils C₁ and C₂ is 20 mH. In coil C₁, the current changes from 4 A to zero in 0.2 s. If the resistance of coil C₂ is 4 Ω, then the charge that flows through it per second will be:",
    [
      "4.0 C",
      "1.5 C",
      "0.05 C",
      "0.1 C",
    ],
    3,
    "(D) 0.1 C",
    [
      "First find total charge q = M|ΔI₁|/R, then divide by Δt = 0.2 s (charge per second = average current!).",
    ],
    "Total induced charge flowing in coil C₂ is q = M|ΔI₁|/R = (20 × 10⁻³ × 4)/4 = 0.02 C.\n\nThe question asks for the charge flowing per second (i.e. average induced current): q/Δt = 0.02/0.2 = 0.1 C/s (0.1 C per second).\n\nHence option (D) is correct.",
    [
      "Total charge q = M|ΔI₁|/R = (0.02 × 4)/4 = 0.02 C.",
      "Charge per second = q/Δt = 0.02 / 0.2 = 0.1 C.",
    ],
    "Watch the wording: 'charge per second' means average current I = ε/R!",
    "Dhyan se padho — 'charge per second' pucha hai, matlab q/Δt = 0.02/0.2 = 0.1 C.",
    { set: "55-3-2", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q40 [2024 • Set 55-4-1]
  mcq(
    40, 2024, "Medium", T_FAR, S_FAR_GRAPH,
    "A coil of N turns is placed in a magnetic field B⃗ such that B⃗ is perpendicular to the plane of the coil. B⃗ changes with time as B = B₀ cos(2πt/T), where T is time period. The magnitude of emf induced in the coil will be maximum at:",
    [
      "t = nT/2",
      "t = nT/4",
      "t = nT/8",
      "t = nT",
    ],
    1,
    "(B) t = nT/4 (for odd n; official PDF key mistakenly printed A)",
    [
      "Differentiate B₀ cos(2πt/T) to get |ε| ∝ |sin(2πt/T)|.",
    ],
    "Flux linked with the coil is Φ = NB₀A cos(2πt/T).\n\nBy Faraday's law, ε = −dΦ/dt = NB₀A(2π/T) sin(2πt/T).\n\nThe magnitude |ε| is maximum when |sin(2πt/T)| = 1, i.e., 2πt/T = (2k + 1)π/2 ⇒ t = (2k + 1)T/4 (odd multiples of T/4).\n\nAt t = nT/2, sin(nπ) = 0 (zero emf!). Thus option (B) t = nT/4 (odd n) is physically correct (source PDF key mistakenly printed A).",
    [
      "ε = −dΦ/dt = NB₀A(2π/T) sin(2πt/T).",
      "|sin(2πt/T)| = 1 ⇒ t = T/4, 3T/4, 5T/4, ... = nT/4 (odd n).",
      "At t = nT/2, sin(nπ) = 0 ⇒ zero emf.",
    ],
    "Cosine field peaks at 0, T/2; its derivative (emf) peaks halfway at T/4, 3T/4.",
    "cos ka derivative sin hota hai, aur sin max hota hai T/4, 3T/4 par (nT/4 for odd n). PDF key mein (A) galat print tha!",
    { set: "55-4-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.4)" }
  ),

  // Q41 [2024 • Set 55-5-1]
  mcq(
    41, 2024, "Easy", T_IND, S_MUTUAL,
    "Two coils are placed near each other. When the current in one coil is changed at the rate of 5 A/s, an emf of 2 mV is induced in the other. The mutual inductance of the two coils is:",
    [
      "0.4 mH",
      "2.5 mH",
      "10 mH",
      "25 H",
    ],
    0,
    "(A) 0.4 mH",
    [
      "Use M = |ε₂| / |dI₁/dt|.",
    ],
    "By the definition of mutual inductance, |ε₂| = M|dI₁/dt|.\n\nSubstituting |ε₂| = 2 mV = 2 × 10⁻³ V and |dI₁/dt| = 5 A/s gives M = (2 × 10⁻³)/5 = 0.4 × 10⁻³ H = 0.4 mH.\n\nHence option (A) is correct.",
    [
      "M = |ε₂|/|dI₁/dt| = (2 × 10⁻³ V)/(5 A/s) = 0.4 × 10⁻³ H = 0.4 mH.",
    ],
    "2 mV ÷ 5 A/s = 0.4 mH.",
    "Seedha M = ε / (dI/dt) = 2 mV / 5 = 0.4 mH!",
    { set: "55-5-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q42 [2024 • Set 55-5-2]
  mcq(
    42, 2024, "Easy", T_FAR, S_FAR_GRAPH,
    "A coil of area of cross-section 0.5 m² is placed in a magnetic field acting normally to its plane. The field varies as B = 0.5t² + 2t, where B is in tesla and t in seconds. The emf induced in the coil at t = 1 s is:",
    [
      "0.5 V",
      "1.0 V",
      "1.5 V",
      "3.0 V",
    ],
    2,
    "(C) 1.5 V",
    [
      "Use |ε| = A|dB/dt|, differentiating B(t) first.",
    ],
    "Since B⃗ is normal to the coil plane, Φ = BA, so |ε| = A|dB/dt|.\n\nDifferentiating B = 0.5t² + 2t gives dB/dt = t + 2.\n\nAt t = 1 s, dB/dt = 1 + 2 = 3 T/s.\n\nTherefore, |ε| = 0.5 × 3 = 1.5 V, matching option (C).",
    [
      "dB/dt = t + 2 = 3 T/s at t = 1 s.",
      "|ε| = A(dB/dt) = 0.5 × 3 = 1.5 V.",
    ],
    "Differentiate B first (t + 2), then multiply by area 0.5.",
    "dB/dt = t + 2 ⇒ t = 1 par 3 T/s. Area 0.5 se multiply karo ⇒ 1.5 V!",
    { set: "55-5-2", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.4)" }
  ),

  // Q43 [2024 • Set 55-5-3]
  mcq(
    43, 2024, "Easy", T_IND, S_MUTUAL,
    "The mutual inductance of two coils, in a given orientation is 50 mH. If the current in one of the coils changes as i = 1.0 sin(100πt + π/6) A, the peak value of emf (in volt) induced in the other coil will be:",
    [
      "5",
      "5π",
      "0.5π",
      "0.05π",
    ],
    1,
    "(B) 5π",
    [
      "Peak value of di/dt is I₀ω = 1.0 × 100π A/s.",
    ],
    "Induced emf in the second coil is ε = −M(di/dt).\n\nFor i = 1.0 sin(100πt + π/6), we have di/dt = 100π cos(100πt + π/6) A/s, so (di/dt)_max = 100π A/s.\n\nHence the peak induced emf is ε₀ = M(di/dt)_max = (50 × 10⁻³)(100π) = 5π V.\n\nOption (B) is correct.",
    [
      "di/dt = 100π cos(100πt + π/6) ⇒ (di/dt)_max = 100π A/s.",
      "ε₀ = M·I₀ω = 50 × 10⁻³ × 100π = 5π V.",
    ],
    "ε₀ = M·I₀·ω; the phase constant π/6 does not change the peak!",
    "Peak emf = M·I₀·ω = 0.05 × 1.0 × 100π = 5π V. Phase π/6 ka koi role nahi hai peak mein.",
    { set: "55-5-3", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q44 [2023 • Set 55-1-1]
  mcq(
    44, 2023, "Medium", T_GEN, S_GEN,
    "A circular coil of radius 8.0 cm and 40 turns is rotated about its vertical diameter with an angular speed of 25 rad s⁻¹ in a uniform horizontal magnetic field of magnitude 3.0 × 10⁻² T. The maximum emf induced in the coil is:",
    [
      "0.12 V",
      "0.15 V",
      "0.19 V",
      "0.22 V",
    ],
    2,
    "(C) 0.19 V (recorded key uses A = r²; exact A = πr² gives 0.60 V)",
    [
      "Use ε₀ = NBAω with A = πr² (and note the factor of π in the recorded key).",
    ],
    "Given N = 40, r = 0.08 m, ω = 25 rad/s, and B = 3.0 × 10⁻² T.\n\nWith the exact circular area A = πr² = π(0.08)² ≈ 2.01 × 10⁻² m², ε₀ = NBAω ≈ 0.60 V.\n\nThe recorded CBSE answer key option (C) 0.19 V is obtained when A is taken as r² (missing π): 40 × 3.0 × 10⁻² × (0.08)² × 25 = 0.192 V ≈ 0.19 V.",
    [
      "Formula: ε₀ = NBAω.",
      "Exact A = πr² ⇒ ε₀ ≈ 0.60 V.",
      "CBSE key omits π (A = r²): 0.192 V ≈ 0.19 V (option C).",
    ],
    "Always write ε₀ = NBAω with A = πr² in subjective exams.",
    "Exact answer πr² se 0.60 V aata hai; official CBSE key ne π chhod kar 0.19 V (option C) diya tha.",
    { set: "55-1-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.8)" }
  ),

  // Q45 [2023 • Set 55-1-1]
  mcq(
    45, 2023, "Easy", T_MOT, S_MOT_ROD,
    "Figure shows a rectangular conductor PSRQ in which movable arm PQ has a resistance 'r' and resistance of PSRQ is negligible. The magnitude of emf induced when PQ is moved with a velocity v⃗ does not depend on:",
    [
      "magnetic field (B⃗)",
      "velocity (v⃗)",
      "resistance (r)",
      "length of PQ",
    ],
    2,
    "(C) resistance (r)",
    [
      "Motional emf is ε = Bvl.",
    ],
    "When arm PQ slides across the magnetic field, the motional emf induced across its ends is ε = Bvl.\n\nThus ε depends on magnetic field B, speed v, and length l of PQ.\n\nIt does NOT depend on resistance r (resistance affects only the induced current I = ε/r).\n\n(Note: The source PDF mistakenly pasted an Energy–λ graph here; the clean PSRQ rail diagram is shown.)",
    [
      "ε = Bvl depends on B, v, and l.",
      "Resistance r only controls I = ε/r, not ε ⇒ option (C).",
    ],
    "ε = Bvl has NO 'r' in it!",
    "ε = Bvl mein resistance r aata hi nahi hai — r sirf current I = ε/r badalta hai.",
    { set: "55-1-1", img: "c12-phy-ch06-q45-psrq-rail", alt: "Rectangular conductor PSRQ with movable arm PQ of resistance r in inward magnetic field", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.6)" }
  ),

  // Q46 [2023 • Set 55-1-2]
  mcq(
    46, 2023, "Medium", T_LENZ, S_LENZ_DIR,
    "Two identical circular coaxial coils A and B, arranged in vertical planes parallel to each other, carry currents in the same direction. If the distance between the coils is decreased at a constant rate, the current:",
    [
      "increases in A and decreases in B.",
      "decreases in both A and B.",
      "increases in both A and B.",
      "remains same in both A and B.",
    ],
    1,
    "(B) decreases in both A and B.",
    [
      "Both coils carry same-direction currents, so bringing them closer increases mutual flux in both.",
    ],
    "Because coils A and B carry currents in the same direction, each adds magnetic flux to the other in the same sense.\n\nDecreasing their separation increases the flux linking both coils.\n\nBy Lenz's law, induced currents appear in both coils opposite to the original currents to oppose this increase, reducing the net current in BOTH A and B.",
    [
      "Coils move closer ⇒ mutual flux increases in both A and B.",
      "Lenz's law induces opposing currents in both ⇒ net current decreases in both (option B).",
    ],
    "Symmetric coils ⇒ symmetric effect (rules out A immediately!).",
    "Dono coils paas aayengi toh flux badhega; Lenz's law dono mein ulta current banayega, isliye dono ka current ghat jayega!",
    { set: "55-1-2", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.5)" }
  ),

  // Q47 [2023 • Set 55-1-3]
  mcq(
    47, 2023, "Easy", T_LINK, S_EDDY,
    "A bar magnet is dropped in a hollow metallic cylinder along its vertical axis. The acceleration of the falling magnet will be:",
    [
      "zero",
      "equal to g",
      "less than g",
      "greater than g",
    ],
    2,
    "(C) less than g",
    [
      "Eddy currents in the closed metallic cylinder walls oppose the magnet's motion.",
    ],
    "As the bar magnet falls inside the continuous hollow metallic cylinder, changing flux induces eddy currents in its conducting walls.\n\nBy Lenz's law, these eddy currents exert an upward retarding magnetic force on the magnet.\n\nThus F_net = mg − F_retarding, so the acceleration is a < g (less than g).",
    [
      "Continuous metal cylinder ⇒ eddy currents flow.",
      "Lenz's law produces upward retarding force ⇒ a = g − F/m < g.",
    ],
    "Solid metal tube ⇒ a < g (magnetic braking). Slotted/cut tube ⇒ a ≈ g.",
    "Metallic tube mein eddy currents magnet ko rokne ki koshish karte hain, isliye acceleration g se kam hota hai.",
    { set: "55-1-3", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.5)" }
  ),

  // Q48 [2023 • Set 55-4-1]
  mcq(
    48, 2023, "Medium", T_LENZ, S_LENZ_DIR,
    "The direction of induced current in the triangular loop abc placed near a long straight wire carrying current I is:",
    [
      "along abc if I decreases",
      "along acb if I increases",
      "along abc if I is constant",
      "along abc if I increases",
    ],
    3,
    "(D) along abc if I increases",
    [
      "A constant I produces zero induced current (rules out C).",
      "For an increasing current in the wire, Lenz's law opposes the growing flux.",
    ],
    "When the current I in the nearby straight wire increases, the magnetic flux linking the triangular loop abc increases.\n\nBy Lenz's law, the induced current circulates so as to produce an opposing magnetic field — directed along abc for the standard CBSE loop orientation (clockwise/anticlockwise per right-hand rule).\n\n(Note: The source PDF mistakenly pasted an X_L vs ω graph here; the clean triangular loop diagram is provided.)",
    [
      "Constant I ⇒ dΦ/dt = 0 ⇒ no current (eliminates C).",
      "Increasing I ⇒ rising flux through loop abc ⇒ induced current flows along abc (option D per CBSE key).",
    ],
    "Watch for constant-I traps — constant current always induces ZERO current.",
    "Constant I se koi current induce nahi hota. Current badhne par Lenz's law oppose karta hai aur loop mein abc direction mein current banta hai.",
    { set: "55-4-1", img: "c12-phy-ch06-q48-tri-loop-wire", alt: "Triangular conducting loop abc placed near a long straight wire carrying current I", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.5)" }
  ),

  // Q49 [2023 • Set 55-5-1]
  mcq(
    49, 2023, "Easy", T_FAR, S_FAR_LAW,
    "A square shaped coil of side 10 cm, having 100 turns is placed perpendicular to a magnetic field which is increasing at 1 T/s. The induced emf in the coil is:",
    [
      "0.1 V",
      "0.5 V",
      "0.75 V",
      "1.0 V",
    ],
    3,
    "(D) 1.0 V",
    [
      "Use |ε| = NA(dB/dt) with side 10 cm = 0.1 m.",
    ],
    "Given N = 100, side a = 10 cm = 0.1 m (so A = 0.01 m²), and dB/dt = 1 T/s.\n\nBy Faraday's law, |ε| = NA(dB/dt) = 100 × 0.01 × 1 = 1.0 V.\n\nHence option (D) is correct.",
    [
      "A = (0.1 m)² = 0.01 m².",
      "|ε| = NA(dB/dt) = 100 × 0.01 × 1 = 1.0 V.",
    ],
    "100 × 0.01 = 1.0 — direct mental calculation!",
    "A = 0.1² = 0.01 m², toh ε = 100 × 0.01 × 1 = 1.0 V!",
    { set: "55-5-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.4)" }
  ),
];
