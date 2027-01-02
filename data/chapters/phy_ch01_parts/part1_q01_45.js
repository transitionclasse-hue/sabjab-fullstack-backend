import {
  mcq,
  sub,
  AR_OPTS,
  T_CHARGE,
  T_COULOMB,
  T_FIELD,
  T_FLUX,
  T_DIPOLE,
  T_GAUSS,
  T_GAUSS_APP,
  S_IND,
  S_SHIELD,
  S_COUL_2,
  S_COUL_N,
  S_FIELD_PT,
  S_MOTION,
  S_LINES,
  S_DIP_E,
  S_DIP_T,
  S_GAUSS_LAW,
  S_WIRE,
  S_SHELL,
} from "./helpers.js";

export const PART1 = [
  // Q1 [2026 • Set 55-3-1]
  mcq(
    1, 2026, "Easy", T_FIELD, S_MOTION,
    "A particle of mass m and charge q starts from rest and moves in an electric field E⃗ = E₀ î. After travelling a distance x in the field along the x-axis, the kinetic energy of the particle will be:",
    ["qE₀x²", "qE₀²x", "q²E₀x", "qE₀x"],
    3,
    "(D) qE₀x",
    [
      "Use the work–energy theorem: starting from rest, KE gained = work done by the electric force.",
      "F = qE₀ along +x and displacement is x along +x.",
    ],
    "In a uniform electric field E⃗ = E₀ î, the electrostatic force on charge q is F⃗ = qE₀ î (constant, along +x). Since the particle travels distance x along the x-axis, the work done by the field is W = F⃗·x⃗ = qE₀x. By the work–energy theorem, since initial velocity is zero (u = 0), KE = W = qE₀x.",
    [
      "Electrostatic force F = qE₀ (along +x).",
      "Work done over displacement x: W = F·x = qE₀x.",
      "By work–energy theorem, ΔKE = KE − 0 = W ⇒ KE = qE₀x.",
    ],
    "KE = qV = q(E₀x) immediately gives (D).",
    "Charge rest se start hua, so sari electric work done (F × x = qE₀x) sidha kinetic energy ban jaati hai → (D).",
    { set: "55-3-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.6)" }
  ),

  // Q2 [2026 • Set 55-3-2]
  mcq(
    2, 2026, "Easy", T_DIPOLE, S_DIP_E,
    "An electric dipole P⃗ = 2qa î is placed in x–y plane, centred at the origin. Let E₁ and E₂ be the magnitudes of electric field at a point distant r (r ≫ a) from its centre, along its axis and on its equatorial plane, respectively. Then the value of (E₁ / E₂) is:",
    ["1/4", "1/2", "2", "4"],
    2,
    "(C) 2",
    [
      "Recall short-dipole electric field formulas for r ≫ a.",
      "Compare E_axial = 2kP/r³ with E_equatorial = kP/r³.",
    ],
    "For a short electric dipole (r ≫ a) with dipole moment P = 2qa: on the axial line E₁ = (1/4πε₀)(2P/r³), and on the equatorial plane E₂ = (1/4πε₀)(P/r³). Taking their ratio cancels 1/(4πε₀), P, and r³, leaving E₁/E₂ = 2.",
    [
      "Axial field (r ≫ a): E₁ = (1/4πε₀)(2P/r³).",
      "Equatorial field (r ≫ a): E₂ = (1/4πε₀)(P/r³).",
      "Ratio: E₁ / E₂ = 2.",
    ],
    "Short dipole rule: E_axial = 2 E_equatorial ⇒ ratio is 2.",
    "Short dipole mein axial field hamesha equatorial field ka double hota hai: E₁/E₂ = 2 → (C).",
    { set: "55-3-2", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8)" }
  ),

  // Q3 [2026 • Set 55-3-3]
  mcq(
    3, 2026, "Medium", T_DIPOLE, S_DIP_T,
    "An electric dipole with dipole moment P⃗_i = (2.54 × 10⁻²⁶ C·m)(2.00 î + 3.00 ĵ) is placed in an electric field E⃗ = (100 î) N/C. An external agent turns the dipole until its electric dipole moment is P⃗_f = (2.54 × 10⁻²⁶ C·m)(−3.00 î + 2.00 ĵ). The work done by the agent is:",
    ["2.54 × 10⁻²³ J", "1.27 × 10⁻²⁴ J", "1.02 × 10⁻²³ J", "2.29 × 10⁻²⁶ J"],
    1,
    "(B) 1.27 × 10⁻²⁴ J (printed option typo; exact calculated value = 1.27 × 10⁻²³ J)",
    [
      "Potential energy of a dipole is U = −P⃗·E⃗.",
      "Work done by external agent W = U_f − U_i = −(P⃗_f − P⃗_i)·E⃗.",
    ],
    "Using U = −P⃗·E⃗ with E⃗ = 100 î N/C: only the î-components contribute. U_i = −(2.54×10⁻²⁶)(2.00)(100) = −5.08×10⁻²⁴ J, and U_f = −(2.54×10⁻²⁶)(−3.00)(100) = +7.62×10⁻²⁴ J. Hence W = U_f − U_i = 7.62×10⁻²⁴ − (−5.08×10⁻²⁴) = 12.70×10⁻²⁴ J = 1.27×10⁻²³ J. (Note: the printed CBSE/compilation paper writes unit C instead of C·m for dipole moment and prints option (B) as 1.27×10⁻²⁴ J due to a factor-of-10 exponent slip; the intended coefficient matches B.)",
    [
      "Initial potential energy: U_i = −P⃗_i·E⃗ = −2.54×10⁻²⁶ × 2.00 × 100 = −5.08×10⁻²⁴ J.",
      "Final potential energy: U_f = −P⃗_f·E⃗ = −2.54×10⁻²⁶ × (−3.00) × 100 = +7.62×10⁻²⁴ J.",
      "Work done by external agent: W = U_f − U_i = 12.7×10⁻²⁴ J = 1.27×10⁻²³ J (closest printed option B: 1.27×10⁻²⁴ J).",
    ],
    "Only x-component matters: ΔP_x = −3 − 2 = −5 ⇒ W = −(−5)(2.54×10⁻²⁶)(10²) = 1.27×10⁻²³ J.",
    "E⃗ sirf î mein hai, toh sirf î component lo: W = (2 − (−3)) × 2.54×10⁻²⁶ × 100 = 1.27×10⁻²³ J. Printed paper mein dipole unit C (instead of C·m) aur option (B) mein 10⁻²⁴ power typo hai.",
    { set: "55-3-3", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8)" }
  ),

  // Q4 [2026 • Set 55-5-1]
  mcq(
    4, 2026, "Easy", T_CHARGE, S_IND,
    "Two small identical metallic balls having charges q and −2q are kept far at a separation r. They are brought in contact and then separated at distance r/2. Compared to the initial force F, they will now:",
    ["attract with a force F/2", "repel with a force F/2", "repel with a force F", "attract with a force F"],
    1,
    "(B) repel with a force F/2",
    [
      "On contact, identical conductors share total charge equally: q′ = (q₁ + q₂)/2.",
      "Like charges repel; also account for the new separation r/2 (squared in denominator).",
    ],
    "Initially, charges q and −2q have opposite signs (attractive), with force magnitude F = k(q)(2q)/r² = 2kq²/r². After touching, each identical ball gets half the net charge: q′ = (q − 2q)/2 = −q/2. Both balls now carry negative charge, so they repel. At separation r/2, the new force is F′ = k(q/2)(q/2)/(r/2)² = k(q²/4)/(r²/4) = kq²/r² = F/2.",
    [
      "Initial force: F = k|q(−2q)|/r² = 2kq²/r² (attractive).",
      "Charge after contact: q′ = (q − 2q)/2 = −q/2 on each ball (like charges → repulsive).",
      "New force at r/2: F′ = k(q/2)²/(r/2)² = kq²/r² = F/2.",
    ],
    "Halving both charges and distance cancels the 1/4 factors: q₁q₂ ratio is (1/4)/2 = 1/8, divided by (1/2)² = 1/4 ⇒ F′ = F/2 (repulsive).",
    "Touch karne pe dono pe (−q/2) charge aa gaya (repulsive). Distance aadha karne se (1/2)² = 1/4 aur charge (1/2)² = 1/4 kat gaye → F′ = kq²/r² = F/2 → (B).",
    { set: "55-5-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.2 & 1.5)" }
  ),

  // Q5 [2026 • Set 55-5-2]
  mcq(
    5, 2026, "Easy", T_FIELD, S_FIELD_PT,
    "Two point charges −Q and +Q are located at points (d, 0) and (0, d) respectively, in x–y plane. The electric field at the origin will be:",
    [
      "(1/4πε₀)(√2 Q/d²)(î − ĵ)",
      "(1/4πε₀)(√2 Q/d²)(î + ĵ)",
      "(1/4πε₀)(Q/d²)(−î − ĵ)",
      "(1/4πε₀)(Q/d²)(î − ĵ)",
    ],
    3,
    "(D) (1/4πε₀)(Q/d²)(î − ĵ)",
    [
      "Electric field points toward a negative charge and away from a positive charge.",
      "Add the x-component and y-component vectorially at origin (0, 0).",
    ],
    "At origin (0, 0): charge −Q at (d, 0) pulls a positive test charge toward +x, so E⃗₁ = (1/4πε₀)(Q/d²) î. Charge +Q at (0, d) pushes a positive test charge downward along −y, so E⃗₂ = −(1/4πε₀)(Q/d²) ĵ. By superposition, E⃗ = E⃗₁ + E⃗₂ = (1/4πε₀)(Q/d²)(î − ĵ).",
    [
      "Field due to −Q at (d, 0): directed toward −Q (+x) ⇒ E⃗₁ = kQ/d² î.",
      "Field due to +Q at (0, d): directed away from +Q (−y) ⇒ E⃗₂ = −kQ/d² ĵ.",
      "Net field at origin: E⃗ = (1/4πε₀)(Q/d²)(î − ĵ).",
    ],
    "Direction trick: −Q is on +x (field pulls +x = +î), +Q is on +y (field pushes −y = −ĵ) ⇒ (î − ĵ).",
    "−Q apni taraf (+î) khichega aur +Q dur (−ĵ) dhakelega → net vector (î − ĵ) → (D).",
    { set: "55-5-2", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.6)" }
  ),

  // Q6 [2026 • Set 55-5-2]
  mcq(
    6, 2026, "Easy", T_FIELD, S_MOTION,
    "An electron is moving with velocity v₀ î. If a uniform electric field E⃗ = E₀ ĵ is set up in the region, the electron will:",
    [
      "describe a circular path",
      "describe a helical path",
      "describe a parabolic path",
      "continue moving without any deviation",
    ],
    2,
    "(C) describe a parabolic path",
    [
      "Electric force F⃗ = −eE₀ ĵ is constant and perpendicular to the initial velocity v₀ î.",
      "Think of projectile motion under uniform gravity!",
    ],
    "The electron moves with constant velocity along +x (x = v₀t) because there is no force along x. Along y, it experiences a constant electrostatic force F_y = −eE₀ (along −ĵ), producing uniform acceleration a_y = −eE₀/m, so y = −(1/2)(eE₀/m)t². Eliminating t gives y = −[eE₀/(2mv₀²)]x², which is the equation of a parabola.",
    [
      "x-motion: constant velocity, x = v₀t.",
      "y-motion: constant acceleration a_y = −eE₀/m, so y = (1/2)a_y t².",
      "Eliminate t: y ∝ x² ⇒ parabolic trajectory.",
    ],
    "Constant force perpendicular to initial velocity always gives a parabola (just like horizontal projectile motion).",
    "Uniform E⃗ perpendicular to velocity bilkul gravity wale projectile motion jaisa hai → path parabolic → (C).",
    { set: "55-5-2", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.6)" }
  ),

  // Q7 [2026 • Set 55-5-3] — CRITICAL FIX: D → C!
  mcq(
    7, 2026, "Medium", T_FIELD, S_FIELD_PT,
    "The figure shows three point charges kept at the vertices of triangle ABC (2q at A, −q at B, −q at C; AB = AC = l√2, BC = 2l). The net electric field, due to this system of charges, at the midpoint M of base BC will be:",
    [
      "(1/4πε₀)(q/l²) pointing along MA",
      "(1/4πε₀)(q/l²) pointing along AM",
      "(1/2πε₀)(q/l²) pointing along AM",
      "Zero",
    ],
    2,
    "(C) (1/2πε₀)(q/l²) pointing along AM (corrected from erroneous PDF key D)",
    [
      "Find the contributions of B (−q) and C (−q) at midpoint M first — they are equal and opposite!",
      "Use Pythagoras theorem on △AMB to get AM, then compute E due to +2q at A.",
    ],
    "Since M is the midpoint of BC = 2l, BM = MC = l. The two equal negative charges (−q) at B and C produce equal electric fields kq/l² at M directed oppositely (toward B and toward C), so E⃗_B + E⃗_C = 0. By Pythagoras theorem in right triangle AMB: AM = √((l√2)² − l²) = √(2l² − l²) = l. Therefore the net field at M is due solely to +2q at A, pointing away from A along AM: E = (1/4πε₀)(2q/l²) = (1/2πε₀)(q/l²) along AM. (Note: the source PDF answer key erroneously listed D 'Zero', overlooking the +2q charge at A.)",
    [
      "BM = MC = l; fields of −q at B and −q at C at M are equal (kq/l²) and opposite → cancel to 0.",
      "Height AM = √((l√2)² − l²) = l.",
      "Field of +2q at A at M: E = (1/4πε₀)(2q/l²) = (1/2πε₀)(q/l²), directed away from +2q along AM → (C).",
    ],
    "Equal charges on B and C cancel at midpoint M; only +2q at A survives at distance l ⇒ 2kq/l² = q/(2πε₀l²).",
    "B aur C ke −q charges midpoint M pe ek dusre ko cancel kar dete hain. Sirf A wala +2q bachta hai (distance AM = l), so E = 2kq/l² = q/(2πε₀l²) along AM → (C). PDF key D galat thi!",
    {
      set: "55-5-3",
      img: "c12-phy-ch01-q07-triangle",
      alt: "Isosceles triangle ABC with 2q at A, -q at B and C, sides l root 2, base 2l, midpoint M",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.6)",
    }
  ),

  // Q8 [2025 • Set 55-1-1] — Reconstructed missing figure
  mcq(
    8, 2025, "Easy", T_COULOMB, S_COUL_2,
    "Figure shows variation of Coulomb force (F) acting between two point charges with 1/r², r being the separation between the two charges (q₁, q₂) and (q₂, q₃). If q₂ is positive and least in magnitude, then the magnitudes of q₁, q₂ and q₃ are such that:",
    ["q₂ < q₃ < q₁", "q₃ < q₂ < q₁", "q₁ < q₂ < q₃", "q₂ < q₁ < q₃"],
    0,
    "(A) q₂ < q₃ < q₁",
    [
      "From F = (k|qₐq_b|)(1/r²), the slope of the F vs 1/r² graph is proportional to |qₐq_b|.",
      "Line (q₁, q₂) is steeper than line (q₂, q₃), and q₂ is given to be least in magnitude.",
    ],
    "By Coulomb's law, F = (1/4πε₀)|qₐq_b| · (1/r²), so plotting F versus 1/r² yields straight lines through the origin with slope m = k|qₐq_b|. Since the line for pair (q₁, q₂) is steeper than that for (q₂, q₃), we have |q₁q₂| > |q₂q₃| ⇒ |q₁| > |q₃|. Given that q₂ is least in magnitude, the ordering is q₂ < q₃ < q₁. (Graph reconstructed since omitted in the source compilation.)",
    [
      "Slope of F vs (1/r²) graph = k|qₐq_b|.",
      "Slope(q₁, q₂) > Slope(q₂, q₃) ⇒ |q₁q₂| > |q₂q₃| ⇒ |q₁| > |q₃|.",
      "Since q₂ is smallest in magnitude: q₂ < q₃ < q₁.",
    ],
    "Steeper line = bigger charge product. Cancel common q₂ ⇒ q₁ > q₃ > q₂.",
    "F vs 1/r² ka slope = k|q₁q₂|. (q₁, q₂) wali line zyada steep hai → q₁ > q₃. Aur q₂ sabse chota diya hai → q₂ < q₃ < q₁ → (A).",
    {
      set: "55-1-1",
      img: "c12-phy-ch01-q08-f-vs-invr2",
      alt: "Reconstructed graph of Coulomb force F versus 1/r^2 showing steeper line for (q1, q2) and gentler line for (q2, q3)",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.5)",
    }
  ),

  // Q9 [2025 • Set 55-1-3]
  mcq(
    9, 2025, "Easy", T_COULOMB, S_COUL_2,
    "A charge Q is fixed in position. Another charge q is brought near charge Q and released from rest. Which of the following graphs is the correct representation of the acceleration of the charge q as a function of its distance r from charge Q?",
    ["Option A (graph as shown)", "Option B (graph as shown)", "Option C (graph as shown)", "Option D (graph as shown)"],
    0,
    "(A) Hyperbolic inverse-square decay (a ∝ 1/r²)",
    [
      "Acceleration a = F/m by Newton's second law.",
      "Substitute Coulomb force F = kQq/r².",
    ],
    "The magnitude of electrostatic force on charge q at distance r from fixed charge Q is F = k|Qq|/r². By Newton's second law, acceleration a = F/m = [k|Qq|/m] · (1/r²). Thus a is inversely proportional to r²: it is very large as r → 0, decreases smoothly and rapidly (concave upward), and approaches zero asymptotically as r → ∞. This matches graph (A).",
    [
      "Coulomb force: F = (1/4πε₀)|Qq|/r².",
      "Acceleration: a = F/m ∝ 1/r².",
      "Graph (A) shows the concave-up hyperbolic decay tending to zero as r → ∞.",
    ],
    "a ∝ 1/r² is always a concave-up decaying curve never crossing the axis → (A).",
    "a = kQq/(mr²), matlab r badhne par a tezi se ghatega (hyperbolic decay, kabhi 0 cross nahi karega) → Graph (A).",
    {
      set: "55-1-3",
      img: "c12-phy-ch01-q09-accel-graphs",
      alt: "Four acceleration versus distance graphs (A) inverse-square decay, (B) S-curve, (C) linear, (D) bell curve",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.5)",
    }
  ),

  // Q10 [2025 • Set 55-2-1]
  mcq(
    10, 2025, "Easy", T_FIELD, S_FIELD_PT,
    "Two charges −q each are placed at the vertices A and B of an equilateral triangle ABC. If M is the mid-point of AB, the net electric field at C will point along:",
    ["CA", "CB", "MC", "CM"],
    3,
    "(D) CM",
    [
      "Negative charges pull the electric field vector toward themselves.",
      "By symmetry, the horizontal components along AB cancel; vertical components add toward M.",
    ],
    "At vertex C, the negative charge at A produces an electric field E⃗_A directed along CA (toward A), and the negative charge at B produces an equal-magnitude field E⃗_B directed along CB (toward B). Resolving both vectors perpendicular and parallel to AB: the horizontal components cancel, while both vertical components point straight down from C toward midpoint M (along CM).",
    [
      "E⃗_A points along CA (toward −q at A); E⃗_B points along CB (toward −q at B).",
      "|E⃗_A| = |E⃗_B| since AC = BC.",
      "Horizontal components cancel; vertical components add along CM.",
    ],
    "Both −q charges attract a +1 test charge at C, pulling it straight down toward midpoint M ⇒ CM.",
    "Dono −q charges C par rakhe +1 test charge ko apni taraf khichenge → beech mein seedha M ki taraf → direction CM → (D).",
    { set: "55-2-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.6)" }
  ),

  // Q11 [2025 • Set 55-2-1]
  mcq(
    11, 2025, "Easy", T_FIELD, S_LINES,
    "Which one of the following statements is correct? Electric field due to static charges is:",
    [
      "conservative and field lines do not form closed loops.",
      "conservative and field lines form closed loops.",
      "non-conservative and field lines do not form closed loops.",
      "non-conservative and field lines form closed loops.",
    ],
    0,
    "(A) conservative and field lines do not form closed loops.",
    [
      "Work done around any closed path in an electrostatic field is zero (∮E⃗·dl⃗ = 0).",
      "Because of this property, can electrostatic field lines ever form closed loops?",
    ],
    "The electrostatic field produced by static charges is conservative: the work done in moving a charge around any closed loop is zero (∮E⃗·dl⃗ = 0). If electrostatic field lines formed closed loops, integrating E⃗·dl⃗ around a loop would be non-zero, contradicting conservativeness. Hence field lines start on positive charges and end on negative charges (or infinity), never forming closed loops.",
    [
      "Electrostatic field of static charges is conservative (path-independent work).",
      "∮E⃗·dl⃗ = 0 forbids closed electric field loops.",
      "Correct statement: (A).",
    ],
    "Static E-field = conservative ⇒ NO closed loops (unlike B-field lines).",
    "Static charge ka electric field conservative hota hai, isliye closed loops nahi banata → (A).",
    { set: "55-2-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.6)" }
  ),

  // Q12 [2025 • Set 55-2-2]
  mcq(
    12, 2025, "Easy", T_CHARGE, S_SHIELD,
    "Two identical point charges are placed at the two vertices A and B of an equilateral triangle of side l. The magnitude of the electric field at the third vertex P is E. If a hollow conducting sphere of radius (l/4) is placed at P, the magnitude of the electric field at point P now becomes:",
    ["2E", "E", "E/2", "zero"],
    3,
    "(D) zero",
    [
      "What is the electrostatic field inside any hollow conductor (electrostatic shielding)?",
    ],
    "When a hollow conducting sphere of radius l/4 is placed centred at P (which does not touch the charges at A and B since l/4 < l), free electrons on the conducting surface redistribute to cancel the external electric field everywhere inside the conductor. By electrostatic shielding, the net electric field at point P (inside the hollow conductor) becomes zero.",
    [
      "Hollow sphere radius (l/4) < side length l, so charges A and B stay outside the sphere.",
      "Induced surface charges on the conductor exactly cancel the external field inside.",
      "Net electric field at P = 0 (electrostatic shielding).",
    ],
    "Inside ANY charge-free hollow conductor, E_net = 0 always (Faraday cage).",
    "Point P ab hollow conducting sphere ke andar hai → electrostatic shielding ki wajah se E_net = 0 → (D).",
    { set: "55-2-2", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.2 & 1.10)" }
  ),

  // Q13 [2025 • Set 55-2-3]
  mcq(
    13, 2025, "Easy", T_DIPOLE, S_DIP_E,
    "Consider two identical dipoles D₁ and D₂. Charges −q and +q of dipole D₁ are located at (0, 0) and (a, 0) and that of dipole D₂ at (0, a) and (0, 2a) in x–y plane, respectively. The net dipole moment of the system is:",
    ["qa(î + ĵ)", "−qa(î + ĵ)", "qa(î − ĵ)", "−qa(î − ĵ)"],
    0,
    "(A) qa(î + ĵ)",
    [
      "Dipole moment vector p⃗ points from −q to +q: p⃗ = q × (r⃗₊ − r⃗₋).",
      "Compute p⃗₁ and p⃗₂ separately, then add.",
    ],
    "By convention, dipole moment points from the negative charge to the positive charge. For D₁: p⃗₁ = q[(a î) − (0)] = qa î. For D₂: p⃗₂ = q[(2a ĵ) − (a ĵ)] = qa ĵ. Adding vectorially: p⃗_net = p⃗₁ + p⃗₂ = qa(î + ĵ).",
    [
      "p⃗₁ = q(r⃗₊ − r⃗₋) = q(a î − 0) = qa î.",
      "p⃗₂ = q(2a ĵ − a ĵ) = qa ĵ.",
      "p⃗_net = qa(î + ĵ).",
    ],
    "Rule: p⃗ = q(position of +q minus position of −q). Add both → qa(î + ĵ).",
    "Dipole moment hamesha −q se +q ki taraf hota hai: p⃗₁ = qa î, p⃗₂ = qa ĵ → total qa(î + ĵ) → (A).",
    { set: "55-2-3", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8)" }
  ),

  // Q14 [2025 • Set 55-4-2]
  mcq(
    14, 2025, "Medium", T_DIPOLE, S_DIP_T,
    "An electric dipole of dipole moment 1.0 × 10⁻¹² C·m lies along x-axis. An electric field of magnitude 2.0 × 10⁴ N/C is switched on at an instant in the region. The unit vector along the electric field is (4/5) î + (3/5) ĵ. The magnitude of the torque acting on the dipole at that instant is:",
    ["0.5 × 10⁻⁸ N·m", "1.0 × 10⁻⁸ N·m", "2.0 × 10⁻⁸ N·m", "4.0 × 10⁻⁸ N·m"],
    1,
    "(B) 1.0 × 10⁻⁸ N·m (closest printed CBSE option; exact value = 1.2 × 10⁻⁸ N·m)",
    [
      "Use τ⃗ = p⃗ × E⃗ with p⃗ = (1.0×10⁻¹²) î C·m.",
      "Since î × î = 0 and î × ĵ = k̂, only the ĵ-component (3/5) produces torque.",
    ],
    "p⃗ = (1.0 × 10⁻¹²) î C·m and E⃗ = (2.0 × 10⁴)[(4/5) î + (3/5) ĵ] N/C = (1.6 × 10⁴ î + 1.2 × 10⁴ ĵ) N/C. Therefore τ⃗ = p⃗ × E⃗ = (1.0 × 10⁻¹²)(1.2 × 10⁴)(î × ĵ) = 1.2 × 10⁻⁸ k̂ N·m. Magnitude |τ⃗| = 1.2 × 10⁻⁸ N·m. Among the printed options, the closest value (and official key) is (B) 1.0 × 10⁻⁸ N·m.",
    [
      "E_y = E × (3/5) = 2.0×10⁴ × 0.6 = 1.2×10⁴ N/C.",
      "τ = p E sin θ = p E_y = (1.0×10⁻¹²)(1.2×10⁴) = 1.2×10⁻⁸ N·m.",
      "Closest printed option / official key: (B) 1.0 × 10⁻⁸ N·m.",
    ],
    "sin θ = 3/5 directly from unit vector (4/5 î + 3/5 ĵ) ⇒ τ = pE(3/5) = 1.2×10⁻⁸ N·m → closest (B).",
    "Unit vector se sin θ = 3/5 seedha mil gaya. τ = pE sin θ = 1.0×10⁻¹² × 2.0×10⁴ × 3/5 = 1.2×10⁻⁸ N·m → closest option (B) 1.0×10⁻⁸ N·m.",
    { set: "55-4-2", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8)" }
  ),

  // Q15 [2025 • Set 55-4-3]
  mcq(
    15, 2025, "Medium", T_COULOMB, S_COUL_N,
    "Two point charges Q and −q are held 'r' distance apart in free space. A uniform electric field E is applied in the region perpendicular to the line joining the two charges. Which one of the following angles will the direction of the net force acting on charge −q make with the line joining Q and −q?",
    [
      "tan⁻¹(4πε₀Er²/Q)",
      "cot⁻¹(4πε₀Er²/Q)",
      "tan⁻¹(QE / 4πε₀r²)",
      "cot⁻¹(QE / 4πε₀r²)",
    ],
    0,
    "(A) tan⁻¹(4πε₀Er²/Q)",
    [
      "Charge −q experiences two perpendicular forces: F₁ (along the line joining Q and −q) and F₂ = qE (perpendicular to the line).",
      "Angle θ with the line joining Q and −q satisfies tan θ = F_⊥ / F_∥ = F₂ / F₁.",
    ],
    "The two forces on −q are mutually perpendicular: F₁ = Qq/(4πε₀r²) along the line joining Q and −q (parallel component), and F₂ = qE perpendicular to that line. If θ is the angle between the net force and the line joining Q and −q, then tan θ = F₂ / F₁ = (qE) / [Qq/(4πε₀r²)] = 4πε₀Er²/Q ⇒ θ = tan⁻¹(4πε₀Er²/Q).",
    [
      "Parallel force (Coulomb): F_∥ = Qq/(4πε₀r²).",
      "Perpendicular force (uniform field): F_⊥ = qE.",
      "tan θ = F_⊥ / F_∥ = 4πε₀Er²/Q ⇒ θ = tan⁻¹(4πε₀Er²/Q).",
    ],
    "q cancels in F_⊥ / F_∥ = E / (kQ/r²) = 4πε₀Er²/Q ⇒ tan⁻¹(4πε₀Er²/Q).",
    "Dono forces 90° par hain: parallel = kQq/r², perpendicular = qE. tan θ = (qE)/(kQq/r²) = 4πε₀Er²/Q → (A).",
    { set: "55-4-3", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.5 & 1.6)" }
  ),

  // Q16 [2025 • Set 55-6-3]
  mcq(
    16, 2025, "Medium", T_FIELD, S_MOTION,
    "A particle of mass m and charge q moving with velocity v î is subjected to a uniform electric field E ĵ. The particle will initially have a tendency to move in a circle of radius:",
    [
      "(mv/qE)² in x–y plane",
      "mv²/qE in x–z plane",
      "mv²/qE in x–y plane",
      "(mv/qE)² in y–z plane",
    ],
    2,
    "(C) mv²/qE in x–y plane",
    [
      "At the initial instant, force qE ĵ is perpendicular to velocity v î, so it provides instantaneous centripetal force mv²/r.",
      "Both v⃗ (î) and F⃗ (ĵ) lie in the x–y plane.",
    ],
    "At t = 0, the velocity v⃗ = v î is perpendicular to the electric force F⃗ = qE ĵ. Therefore the instantaneous normal (centripetal) acceleration satisfies mv²/r = qE, giving the initial radius of curvature r = mv²/(qE). Because both initial velocity (x-axis) and force (y-axis) lie in the x–y plane, the bending initially lies in the x–y plane. (Later the full path becomes a parabola.)",
    [
      "Force F⃗ = qE ĵ ⊥ initial velocity v⃗ = v î.",
      "Instantaneous radius of curvature: mv²/r = qE ⇒ r = mv²/(qE).",
      "Vectors î and ĵ span the x–y plane → (C).",
    ],
    "Just equate mv²/r = qE and check the plane spanned by (î, ĵ) = x–y plane!",
    "Initial instant pe force velocity ke perpendicular hai, so radius of curvature r = mv²/(qE). î aur ĵ milkar x–y plane banate hain → (C).",
    { set: "55-6-3", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.6)" }
  ),

  // Q17 [2024 • Set 55-1-1]
  mcq(
    17, 2024, "Easy", T_FIELD, S_FIELD_PT,
    "A thin plastic rod is bent into a circular ring of radius R. It is uniformly charged with charge density λ. The magnitude of the electric field at its centre is:",
    ["λ/(2ε₀R)", "Zero", "λ/(4πε₀R)", "λ/(4ε₀R)"],
    1,
    "(B) Zero",
    [
      "Pair every tiny element dl on the ring with the diametrically opposite element.",
    ],
    "By circular symmetry, for every small charged element dq = λdl on the ring, there is an identical element dq diametrically opposite to it. Their electric field vectors at the centre have equal magnitudes kdq/R² and point in exactly opposite directions, cancelling pairwise. Integrating over the whole ring gives E_net = 0.",
    [
      "Take any element dq = λdl and its diametrically opposite element dq.",
      "Fields at centre are equal in magnitude (kdq/R²) and opposite in direction.",
      "Pairwise cancellation over full ring ⇒ E_centre = 0.",
    ],
    "Uniformly charged closed ring always has E = 0 at its exact centre.",
    "Uniform circular ring ke centre par opposite elements ki fields cancel ho jaati hain → E = 0 → (B).",
    { set: "55-1-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.6)" }
  ),

  // Q18 [2024 • Set 55-1-2]
  mcq(
    18, 2024, "Easy", T_GAUSS_APP, S_SHELL,
    "A charged sphere of radius r has surface charge density σ. The electric field on its surface is E. If the radius of the sphere is doubled, keeping charge density the same, the ratio of the electric field on the old sphere to that on the new sphere will be:",
    ["1", "1/2", "1/4", "4"],
    0,
    "(A) 1",
    [
      "Write surface field E in terms of σ (not total charge Q).",
    ],
    "On the surface of a uniformly charged conducting sphere (r′ = r), E = Q/(4πε₀r²) = (σ·4πr²)/(4πε₀r²) = σ/ε₀. The radius r cancels completely! Therefore, when radius is doubled while keeping σ constant, E_new = σ/ε₀ = E_old, so the ratio E_old / E_new = 1.",
    [
      "Surface charge Q = 4πr²σ.",
      "Field on surface: E = kQ/r² = (1/4πε₀)(4πr²σ/r²) = σ/ε₀ (independent of r).",
      "Ratio E_old / E_new = 1.",
    ],
    "Fixed σ ⇒ E_surface = σ/ε₀ is independent of radius ⇒ ratio = 1.",
    "Surface field E = σ/ε₀ radius pe depend hi nahi karta (jab σ same rahe) → ratio = 1 → (A).",
    { set: "55-1-2", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.10)" }
  ),

  // Q19 [2024 • Set 55-1-3]
  mcq(
    19, 2024, "Medium", T_COULOMB, S_COUL_N,
    "Three small charged spheres X, Y and Z carrying charges +q, −q and +q respectively are placed equidistant from each other, as shown in the figure. The spheres Y and Z are held in place. Initially X is also held in place, but is otherwise free to move. When X is released, the path followed by it will be:",
    ["A", "B", "C", "D"],
    1,
    "(B) B",
    [
      "Draw the attractive force from Y (−q) and repulsive force from Z (+q) acting on X (+q).",
      "Their initial resultant points left (along A), then as X moves closer to Y it curves downward toward Y!",
    ],
    "Sphere X (+q) is at the top vertex of an equilateral triangle above Y (−q, bottom-left) and Z (+q, bottom-right). Y attracts X downward-left (60° below −x), while Z repels X upward-left (60° above −x). Since both forces have equal magnitude F, their vertical components cancel initially, giving a horizontal resultant force toward −x (left). As soon as X moves left, it gets closer to Y (stronger downward attraction) and farther from Z (weaker upward repulsion), so its path bends downward-left along curve B.",
    [
      "At t = 0: F_Y (down-left, 60°) and F_Z (up-left, 60°) are equal; vertical parts cancel → starts left.",
      "Once displaced left: r_XY decreases and r_XZ increases, so |F_Y| > |F_Z|.",
      "Net downward attraction grows, curving X downward-left along path B.",
    ],
    "Initially starts left; getting closer to −q (Y) curves it down toward Y ⇒ path B.",
    "Start mein Y attract aur Z repel equal force se karenge (left jaata hai), phir Y ke paas aate hi neeche mud jaata hai → path B → (B).",
    {
      set: "55-1-3",
      img: "c12-phy-ch01-q19-sphere-paths",
      alt: "Equilateral arrangement of charged spheres X(+q), Y(-q), Z(+q) with candidate paths A, B, C, D from X",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.5)",
    }
  ),

  // Q20 [2024 • Set 55-2-1]
  mcq(
    20, 2024, "Easy", T_FIELD, S_MOTION,
    "Two charged particles P and Q, having the same charge but different masses m_P and m_Q, start from rest and travel equal distances in a uniform electric field E in time t_P and t_Q respectively. Neglecting the effect of gravity, the ratio t_P / t_Q is:",
    ["m_P / m_Q", "m_Q / m_P", "√(m_P / m_Q)", "√(m_Q / m_P)"],
    2,
    "(C) √(m_P / m_Q)",
    [
      "Use s = (1/2)at² with acceleration a = qE/m.",
    ],
    "Starting from rest in uniform field E, each particle has constant acceleration a = qE/m. Covering the same distance s gives s = (1/2)(qE/m)t² ⇒ t = √(2ms / qE). Since s, q, and E are identical for both particles, t ∝ √m, so t_P / t_Q = √(m_P / m_Q).",
    [
      "Acceleration a = qE/m.",
      "Distance s = (1/2)(qE/m)t² ⇒ t = √(2ms/qE).",
      "Ratio: t_P / t_Q = √(m_P / m_Q).",
    ],
    "Heavier mass accelerates slower, so t ∝ √m ⇒ √(m_P / m_Q).",
    "Same charge, same E, same distance ⇒ t = √(2ms/qE) ⇒ t ∝ √m → (C).",
    { set: "55-2-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.6)" }
  ),

  // Q21 [2024 • Set 55-2-3] — CRITICAL FIX: C → B!
  mcq(
    21, 2024, "Medium", T_COULOMB, S_COUL_2,
    "Coulomb force F versus 1/r² graphs for two pairs of point charges (q₁ and q₂) and (q₁ and q₃) are shown in the figure (printed figure labels lines (q₁, q₂) at 30° and (q₂, q₃) at 60°). The ratio of charges q₂ / q₃ is:",
    ["3", "1/3", "3/2", "2/3"],
    1,
    "(B) 1/3 (magnitude ratio |q₂/q₃|; corrected from erroneous PDF key C = 3/2)",
    [
      "Slope of F vs 1/r² equals kqₐq_b = tan θ.",
      "Compute tan 30° = 1/√3 and tan 60° = √3, then divide.",
    ],
    "From F = k qₐq_b (1/r²), the magnitude of the slope is tan θ = k|qₐq_b|. Reading the angles from the printed graph: line 1 at 30° gives |slope₁| = tan 30° = 1/√3, and line 2 at 60° gives |slope₂| = tan 60° = √3. Dividing the two slopes (with common charge cancelled — note the figure labels the second pair (q₂, q₃) while the stem text prints (q₁, q₃); the intended common charge yields magnitude ratio): |slope₁/slope₂| = tan 30° / tan 60° = (1/√3)/√3 = 1/3. (Note: the source PDF answer key erroneously gave C = 3/2 using incorrect tangent values √3 and 2. Because the lines lie in opposite quadrants, the signed ratio is −1/3 and the magnitude ratio is 1/3 → Option B.)",
    [
      "Slope magnitude of F vs (1/r²) line = tan θ = k|qₐq_b|.",
      "|slope(30°)| = tan 30° = 1/√3; |slope(60°)| = tan 60° = √3.",
      "Ratio of magnitudes: (1/√3) / √3 = 1/3 → (B). (Source PDF key C = 3/2 is mathematically incorrect.)",
    ],
    "tan 30° / tan 60° = (1/√3) / √3 = 1/3 directly!",
    "Slope = tan θ. tan 30° = 1/√3 aur tan 60° = √3 → ratio = (1/√3)/√3 = 1/3 → (B). (PDF key C = 3/2 galat thi!)",
    {
      set: "55-2-3",
      img: "c12-phy-ch01-q21-f-vs-invr2-angles",
      alt: "Graph of Coulomb force F versus 1/r^2 showing line (q1, q2) at 30 degrees above axis and line (q2, q3) at 60 degrees below axis",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.5)",
    }
  ),

  // Q22 [2024 • Set 55-3-2]
  mcq(
    22, 2024, "Easy", T_GAUSS, S_GAUSS_LAW,
    "An isolated conductor, with a cavity, has a net charge +Q. A point charge +q is inside the cavity. The charges on the cavity wall and the outer surface are respectively:",
    ["0 and Q", "−q and Q − q", "−q and Q + q", "0 and Q − q"],
    2,
    "(C) −q and Q + q",
    [
      "Apply Gauss's law to a Gaussian surface lying wholly inside the conducting material around the cavity.",
      "Apply conservation of total charge on the conductor (+Q).",
    ],
    "Draw a closed Gaussian surface wholly inside the bulk of the conductor enclosing the cavity. Since E = 0 inside a static conductor, Φ = 0, so q_enc = 0 ⇒ q + q_cavity = 0 ⇒ q_cavity = −q. Because the conductor is isolated and carries net charge +Q, conservation of charge gives q_cavity + q_outer = +Q ⇒ −q + q_outer = Q ⇒ q_outer = Q + q.",
    [
      "Gaussian surface inside conductor has E = 0 ⇒ q_cavity + q = 0 ⇒ q_cavity = −q.",
      "Charge conservation on conductor: q_cavity + q_outer = Q.",
      "Hence q_outer = Q + q → (C).",
    ],
    "Cavity wall always gets −q_inside; outer surface gets Q_conductor + q_inside.",
    "Cavity wall pe −q induce hoga aur conductor ke total charge +Q ko conserve rakhne ke liye outer surface pe Q + q → (C).",
    { set: "55-3-2", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.9 & 1.10)" }
  ),

  // Q23 [2024 • Set 55-4-1]
  mcq(
    23, 2024, "Easy", T_CHARGE, S_IND,
    "Two identical small conducting balls B₁ and B₂ are given −7 pC and +4 pC charges respectively. They are brought in contact with a third identical ball B₃ and then separated. If the final charge on each ball is −2 pC, the initial charge on B₃ was:",
    ["−2 pC", "−3 pC", "−5 pC", "−15 pC"],
    1,
    "(B) −3 pC",
    [
      "Total charge is conserved when all three identical balls share charge equally.",
    ],
    "By conservation of charge, the sum of initial charges equals the sum of final charges: q₁ + q₂ + q₃ = 3 × q_final. Substituting: (−7) + (+4) + q₃ = 3(−2) ⇒ −3 + q₃ = −6 ⇒ q₃ = −3 pC.",
    [
      "Total final charge = 3 × (−2 pC) = −6 pC.",
      "Initial sum = −7 + 4 + q₃ = −3 + q₃.",
      "Equate: −3 + q₃ = −6 ⇒ q₃ = −3 pC.",
    ],
    "3 × final − (q₁ + q₂) = −6 − (−3) = −3 pC.",
    "Charge conserved: −7 + 4 + q₃ = 3 × (−2) = −6 ⇒ q₃ = −3 pC → (B).",
    { set: "55-4-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.2)" }
  ),

  // Q24 [2024 • Set 55-4-3]
  mcq(
    24, 2024, "Easy", T_DIPOLE, S_DIP_T,
    "An electric dipole of dipole moment p⃗ is kept in a uniform electric field E⃗. The amount of work done to rotate it from the position of stable equilibrium to that of unstable equilibrium will be:",
    ["2pE", "−2pE", "pE", "zero"],
    0,
    "(A) 2pE",
    [
      "Stable equilibrium: θ₁ = 0°; unstable equilibrium: θ₂ = 180°.",
      "W = pE(cos θ₁ − cos θ₂).",
    ],
    "Stable equilibrium corresponds to θ₁ = 0° (U₁ = −pE cos 0° = −pE), and unstable equilibrium corresponds to θ₂ = 180° (U₂ = −pE cos 180° = +pE). Therefore the external work required is W = U₂ − U₁ = (+pE) − (−pE) = 2pE.",
    [
      "Stable equilibrium: θ₁ = 0° ⇒ U₁ = −pE.",
      "Unstable equilibrium: θ₂ = 180° ⇒ U₂ = +pE.",
      "Work done: W = U₂ − U₁ = pE − (−pE) = 2pE.",
    ],
    "W = pE(cos 0° − cos 180°) = pE(1 − (−1)) = 2pE.",
    "Stable (0°) se unstable (180°) ghumane mein W = pE(cos 0° − cos 180°) = 2pE → (A).",
    { set: "55-4-3", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8)" }
  ),

  // Q25 [2024 • Set 55-4-3]
  mcq(
    25, 2024, "Easy", T_GAUSS_APP, S_WIRE,
    "An infinitely long straight wire having a charge density λ is kept along y′y axis in x–y plane. The Coulomb force on a point charge q at a point P(x, 0) will be:",
    [
      "attractive and λq/(2πε₀x)",
      "repulsive and λq/(2πε₀x)",
      "attractive and λq/(πε₀x)",
      "repulsive and λq/(πε₀x)",
    ],
    1,
    "(B) repulsive and λq/(2πε₀x)",
    [
      "Electric field of an infinite wire at perpendicular distance x is E = λ/(2πε₀x).",
      "Both λ and q are positive, so like charges repel.",
    ],
    "By Gauss's law, the electric field produced by an infinitely long straight wire of linear charge density λ at perpendicular distance x is E = λ/(2πε₀x), directed radially outward (+î for positive λ). Therefore the force on charge q at (x, 0) is F = qE = λq/(2πε₀x), directed away from the wire (repulsive, since λ and q are both positive).",
    [
      "Field at distance x from infinite line charge: E = λ/(2πε₀x).",
      "Force on charge q: F = qE = λq/(2πε₀x).",
      "Same sign (+λ, +q) ⇒ repulsive → (B).",
    ],
    "F = qE = q·λ/(2πε₀x), repulsive because both are positive.",
    "Infinite wire ki field E = λ/(2πε₀x) hoti hai → force = λq/(2πε₀x), dono positive hain so repulsive → (B).",
    { set: "55-4-3", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.10)" }
  ),

  // Q26 [2024 • Set 55-5-1] — Assertion/Reason (corrected upper/lower explanation!)
  mcq(
    26, 2024, "Medium", T_FIELD, S_FIELD_PT,
    "Assertion (A): Equal amount of positive and negative charges are distributed uniformly on two halves of a thin circular ring as shown in figure. The resultant electric field at the centre O of the ring is along OC.\nReason (R): It is so because the net potential at O is not zero.",
    AR_OPTS,
    2,
    "(C) Assertion (A) is true, but Reason (R) is false.",
    [
      "Check the figure: the UPPER semicircle (ABD) has + charge and the LOWER semicircle (BCD) has − charge.",
      "Compute both the net vector E⃗ and the scalar potential V at centre O.",
    ],
    "In the diagram, the upper semicircle (ABD) carries +Q and the lower semicircle (BCD) carries −Q uniformly. Every positive element in the upper half produces a field pointing downward away from it, and every negative element in the lower half produces a field pointing downward toward it. Horizontal components cancel by left–right symmetry, so the net electric field at O points straight downward along OC — Assertion (A) is TRUE. However, electric potential is a scalar, and every point on the ring is at the same distance R from O: V_O = k(+Q)/R + k(−Q)/R = 0. Thus Reason (R) is FALSE. (Note: source PDF prose wrongly described 'left and right' halves instead of the drawn upper and lower halves.)",
    [
      "Upper half (+Q) pushes a +1 charge downward; lower half (−Q) pulls it downward.",
      "Horizontal components cancel → E⃗_net points along OC ⇒ Assertion (A) is TRUE.",
      "Scalar potential V_O = kQ/R + k(−Q)/R = 0 ⇒ Reason (R) is FALSE → (C).",
    ],
    "Symmetry: upper + pushes down, lower − pulls down ⇒ E along OC (A true), while V = 0 (R false).",
    "Figure mein upar wala half (+) neeche push karta hai, neeche wala half (−) neeche pull karta hai → E⃗ along OC (A sahi). Par scalar potential V_O = kQ/R − kQ/R = 0 (R galat) → (C).",
    {
      set: "55-5-1",
      img: "c12-phy-ch01-q26-ring-ar",
      alt: "Thin circular ring with positive charge on upper semicircle ABD, negative charge on lower semicircle BCD, centre O, net field along OC",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.6)",
    }
  ),

  // Q27 [2023 • Set 55-1-1]
  mcq(
    27, 2023, "Easy", T_DIPOLE, S_DIP_E,
    "A point charge situated at a distance 'r' from a short electric dipole on its axis, experiences a force F⃗. If the distance of the charge is '2r', the force on the charge will be:",
    ["F/16", "F/8", "F/4", "F/2"],
    1,
    "(B) F/8",
    [
      "For a short dipole, how does E_axial depend on r?",
      "Force F = qE ∝ 1/r³.",
    ],
    "On the axial line of a short dipole, electric field varies inversely with the cube of distance: E = (1/4πε₀)(2p/r³). Hence force on point charge q is F = qE ∝ 1/r³. When r is doubled to 2r, the new force is F′ = F / 2³ = F/8.",
    [
      "Short-dipole axial field: E ∝ 1/r³ ⇒ F = qE ∝ 1/r³.",
      "Replacing r → 2r gives F′ = F / (2)³ = F/8.",
    ],
    "Dipole field falls as 1/r³ (not 1/r²) ⇒ doubling r divides force by 2³ = 8.",
    "Short dipole ke liye F ∝ 1/r³ hota hai → distance double (2r) toh force F/2³ = F/8 → (B).",
    { set: "55-1-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8)" }
  ),

  // Q28 [2023 • Set 55-2-1]
  mcq(
    28, 2023, "Easy", T_FIELD, S_FIELD_PT,
    "The magnitude of the electric field due to a point charge object at a distance of 4.0 m is 9 N/C. From the same charged object the electric field of magnitude 16 N/C will be at a distance of:",
    ["1 m", "2 m", "3 m", "6 m"],
    2,
    "(C) 3 m",
    [
      "For a point charge, Er² = constant.",
    ],
    "For a point charge, E = kQ/r², so E₁r₁² = E₂r₂². Substituting E₁ = 9 N/C, r₁ = 4.0 m, and E₂ = 16 N/C gives 9 × 16 = 16 × r₂² ⇒ r₂² = 9 ⇒ r₂ = 3 m.",
    [
      "Use E₁r₁² = E₂r₂².",
      "9 × (4)² = 16 × r₂² ⇒ r₂² = 9.",
      "r₂ = 3 m.",
    ],
    "r₂ = r₁ √(E₁/E₂) = 4 × √(9/16) = 4 × (3/4) = 3 m.",
    "E₁r₁² = E₂r₂² → 9 × 16 = 16 × r₂² → r₂ = 3 m → (C).",
    { set: "55-2-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.6)" }
  ),

  // Q29 [2023 • Set 55-2-2]
  mcq(
    29, 2023, "Easy", T_FIELD, S_FIELD_PT,
    "An isolated point charge particle produces an electric field E⃗ at a point 3 m away from it. The distance of the point at which the field is E⃗/4 will be:",
    ["2 m", "3 m", "4 m", "6 m"],
    3,
    "(D) 6 m",
    [
      "By inverse-square law, E ∝ 1/r².",
    ],
    "Since E ∝ 1/r², reducing the electric field to 1/4 of its original value requires increasing the distance by a factor of √4 = 2. Hence r₂ = 2 × 3 m = 6 m.",
    [
      "E₁ / E₂ = (r₂ / r₁)².",
      "4 = (r₂ / 3)² ⇒ r₂ / 3 = 2.",
      "r₂ = 6 m.",
    ],
    "Field ÷ 4 ⇒ distance × 2 ⇒ 3 × 2 = 6 m.",
    "Field 1/4 karne ke liye distance double karna hoga → 3 × 2 = 6 m → (D).",
    { set: "55-2-2", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.6)" }
  ),

  // Q30 [2023 • Set 55-2-3]
  mcq(
    30, 2023, "Easy", T_DIPOLE, S_DIP_T,
    "An electric dipole of dipole moment 2 × 10⁻⁸ C·m in a uniform electric field experiences a maximum torque of 6 × 10⁻⁴ N·m. The magnitude of electric field is:",
    ["2.2 × 10² V/m", "1.2 × 10⁴ V/m", "3.0 × 10⁴ V/m", "4.2 × 10² V/m"],
    2,
    "(C) 3.0 × 10⁴ V/m",
    [
      "Maximum torque occurs at θ = 90°: τ_max = pE.",
    ],
    "The torque on a dipole is τ = pE sin θ, which reaches its maximum value τ_max = pE at θ = 90°. Therefore E = τ_max / p = (6 × 10⁻⁴) / (2 × 10⁻⁸) = 3.0 × 10⁴ N/C = 3.0 × 10⁴ V/m.",
    [
      "At θ = 90°, sin 90° = 1 ⇒ τ_max = pE.",
      "E = (6 × 10⁻⁴) / (2 × 10⁻⁸) = 3.0 × 10⁴ V/m.",
    ],
    "E = τ_max / p = 6/2 × 10⁴ = 3.0 × 10⁴ V/m.",
    "τ_max = pE ⇒ E = (6×10⁻⁴)/(2×10⁻⁸) = 3.0×10⁴ V/m → (C).",
    { set: "55-2-3", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8)" }
  ),

  // Q31 [2023 • Set 55-3-1]
  mcq(
    31, 2023, "Easy", T_FIELD, S_FIELD_PT,
    "An electron experiences a force (1.6 × 10⁻¹⁶ N) î in an electric field E⃗. The electric field E⃗ is:",
    ["(1.0 × 10³ N/C) î", "−(1.0 × 10³ N/C) î", "(1.0 × 10⁻³ N/C) î", "−(1.0 × 10⁻³ N/C) î"],
    1,
    "(B) −(1.0 × 10³ N/C) î",
    [
      "Recall charge of an electron is q = −1.6 × 10⁻¹⁹ C (negative!).",
    ],
    "Using F⃗ = qE⃗ with q = −1.6 × 10⁻¹⁹ C: E⃗ = F⃗/q = [(1.6 × 10⁻¹⁶) î] / (−1.6 × 10⁻¹⁹) = −(1.0 × 10³ N/C) î. The negative sign reflects that force on an electron is always opposite to the electric field.",
    [
      "E⃗ = F⃗ / q = (1.6 × 10⁻¹⁶ î) / (−1.6 × 10⁻¹⁹).",
      "E⃗ = −(1.0 × 10³ N/C) î.",
    ],
    "Negative charge ⇒ E⃗ is opposite to F⃗ ⇒ minus sign eliminates (A) and (C); 10⁻¹⁶/10⁻¹⁹ = 10³.",
    "Electron par force E⃗ ke opposite lagti hai, so minus sign zaroor aayega → −1.0×10³ î N/C → (B).",
    { set: "55-3-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.6)" }
  ),

  // Q32 [2023 • Set 55-3-1]
  mcq(
    32, 2023, "Easy", T_FIELD, S_FIELD_PT,
    "Which one of the following is not a scalar quantity?",
    ["Electric field", "Voltage", "Resistivity", "Power"],
    0,
    "(A) Electric field",
    [
      "Which quantity requires both magnitude and direction to be fully specified?",
    ],
    "Electric field (E⃗ = F⃗/q) has both magnitude and direction, making it a vector quantity. Voltage (electric potential), resistivity, and electrical power have only magnitude and are scalar quantities.",
    [
      "Voltage, resistivity, and power are scalar quantities.",
      "Electric field is a vector quantity → (A).",
    ],
    "Electric field = vector; voltage/resistivity/power = scalars.",
    "Electric field mein magnitude aur direction dono hoti hai (vector) → (A).",
    { set: "55-3-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.6)" }
  ),

  // Q33 [2023 • Set 55-3-2]
  mcq(
    33, 2023, "Medium", T_GAUSS_APP, S_WIRE,
    "An infinitely long uniformly charged wire produces an electric field of 1.8 × 10⁴ N/C at a distance of 1.0 cm. The linear charge density on the wire is:",
    ["1.12 × 10⁻¹ C/m", "3.08 × 10⁻² C/m", "1.0 × 10⁻² C/m", "1.0 × 10⁻⁷ C/m"],
    3,
    "(D) 1.0 × 10⁻⁷ C/m (official key; note printed 1.8×10⁴ N/C gives 1.0×10⁻⁸ C/m, original CBSE 1.8×10⁵ N/C gives 1.0×10⁻⁷ C/m)",
    [
      "Use E = λ/(2πε₀r) = 2kλ/r with k = 9 × 10⁹ N·m²/C².",
    ],
    "From Gauss's law, E = λ/(2πε₀r) = (2kλ)/r, so λ = Er/(2k). With r = 1.0 cm = 1.0 × 10⁻² m and 2k = 1.8 × 10¹⁰ N·m²/C²: the printed value E = 1.8 × 10⁴ N/C yields λ = (1.8×10⁴)(10⁻²)/(1.8×10¹⁰) = 1.0 × 10⁻⁸ C/m. The original CBSE question specifies E = 1.8 × 10⁵ N/C, giving λ = 1.0 × 10⁻⁷ C/m — matching official option (D).",
    [
      "Formula: E = 2kλ/r ⇒ λ = Er/(2k), where 2k = 1.8 × 10¹⁰.",
      "With printed E = 1.8×10⁴ N/C, r = 0.01 m → 1.0×10⁻⁸ C/m.",
      "With standard CBSE value E = 1.8×10⁵ N/C → λ = 1.0 × 10⁻⁷ C/m → (D).",
    ],
    "Notice 2k = 1.8×10¹⁰ cancels 1.8 cleanly, giving a pure power of 10 → (D).",
    "E = 2kλ/r ⇒ λ = Er/(1.8×10¹⁰). Printed 1.8×10⁴ se 10⁻⁸ aata hai (original CBSE 1.8×10⁵ N/C se exact 1.0×10⁻⁷ C/m) → official key (D).",
    { set: "55-3-2", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.10)" }
  ),

  // Q34 [2023 • Set 55-4-1]
  mcq(
    34, 2023, "Easy", T_GAUSS_APP, S_SHELL,
    "Two charges q₁ and q₂ are placed at the centres of two spherical conducting shells of radius r₁ and r₂ respectively. The shells are arranged such that their centres are d [> (r₁ + r₂)] distance apart. The force on q₁ due to q₂ is:",
    [
      "(1/4πε₀)(q₁q₂/d²)",
      "(1/4πε₀)(q₁q₂/(d−r₁)²)",
      "Zero",
      "(1/4πε₀)(q₁q₂/[d−(r₁+r₂)]²)",
    ],
    0,
    "(A) (1/4πε₀)(q₁q₂/d²)",
    [
      "By Gauss's law, a spherically symmetric shell acts outside as if all its charge were concentrated at its centre.",
    ],
    "The induced charge on the outer surface of shell 2 is +q₂ (uniformly distributed, since d > r₁ + r₂ and neglecting mutual polarization in this standard board model). By the shell theorem (Gauss's law), the field produced outside shell 2 equals that of a point charge q₂ at its centre, so the force on q₁ at centre distance d is (1/4πε₀)(q₁q₂/d²). (Conceptual note: strictly speaking, the conducting shell 1 shields its interior from external fields, so the net electrostatic force on q₁ alone inside cavity 1 is 0 while the force acts on shell 1; NCERT/CBSE board key treats the mutual shell-centre separation d → Option A.)",
    [
      "Outside a spherical shell of radius r₂, charge +q₂ behaves as a point charge at the centre of shell 2.",
      "Centre-to-centre separation is d.",
      "CBSE official answer: F = (1/4πε₀)(q₁q₂/d²) → (A). (Note: strict cavity shielding makes force on q₁ itself 0.)",
    ],
    "Shell theorem treats shells as point charges at their centres separated by d ⇒ kq₁q₂/d².",
    "Shell theorem ke mutabik charge centre par concentrated maani jaati hai, so F = kq₁q₂/d² → (A). (Strict electrostatic shielding note: q₁ par khud force zero hoti hai, shell par lagti hai.)",
    { set: "55-4-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.10)" }
  ),

  // Q35 [2023 • Set 55-4-1] — 1-Mark Case Study Subjective
  sub(
    35, 1, 2023, "Easy", T_GAUSS_APP, S_SHELL,
    "Case Study: Electrostatics deals with the study of forces, fields and potentials arising from static charges. Force and electric field, due to a point charge is basically determined by Coulomb's law. For symmetric charge configurations, Gauss's law, which is also based on Coulomb's law, helps us to find the electric field. A charge/a system of charges like a dipole experience a force/torque in an electric field. Work is required to be done to provide a specific orientation to a dipole with respect to an electric field.\n(a) Consider a uniformly charged thin conducting shell of radius R. Plot a graph showing the variation of |E⃗| with distance r from the centre, for points 0 ≤ r ≤ 3R.",
    "For 0 ≤ r < R, |E⃗| = 0 (horizontal line on the r-axis). At r = R, |E⃗| jumps discontinuously to E_max = σ/ε₀ = Q/(4πε₀R²). For R < r ≤ 3R, |E⃗| falls smoothly as 1/r² (at r = 2R, E = E_max/4; at r = 3R, E = E_max/9).",
    [
      "Draw a flat zero line from r = 0 to r = R.",
      "At r = R, show a sharp jump to σ/ε₀, then a 1/r² curve dropping to (1/4) at 2R and (1/9) at 3R.",
    ],
    "By Gauss's law: inside the uniformly charged thin spherical shell (r < R), no charge is enclosed, so |E⃗| = 0. On the surface (r = R), |E⃗| = Q/(4πε₀R²) = σ/ε₀ (maximum). Outside (r > R), |E⃗| = Q/(4πε₀r²) ∝ 1/r². Thus between r = 0 and r = 3R, the graph is zero for 0 ≤ r < R, spikes vertically at r = R to σ/ε₀, and decays hyperbolically as 1/r² through (2R, E_max/4) and (3R, E_max/9).",
    [
      "Region 0 ≤ r < R: |E⃗| = 0 (q_enc = 0).",
      "At r = R: |E⃗| = E_max = Q/(4πε₀R²) = σ/ε₀.",
      "Region R < r ≤ 3R: |E⃗| = Q/(4πε₀r²) ∝ 1/r² (E_max/4 at 2R, E_max/9 at 3R).",
    ],
    "Shell E(r) graph = flat 0 inside → vertical jump at R → 1/r² slide outside.",
    "r < R pe E = 0 (flat line), r = R pe jump karke max (σ/ε₀), aur bahar 1/r² curve (2R pe 1/4th, 3R pe 1/9th).",
    {
      set: "55-4-1",
      img: "c12-phy-ch01-q127-shell-e-vs-r",
      alt: "Graph showing electric field magnitude |E| versus distance r from centre of thin spherical shell: zero for r < R, jump at R, 1/r^2 decay up to 3R",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.10)",
    }
  ),

  // Q36 [2023 • Set 55-4-2]
  mcq(
    36, 2023, "Easy", T_GAUSS_APP, S_WIRE,
    "A point charge q is kept at a distance r from an infinitely long straight wire with charge density λ. The magnitude of the electrostatic force experienced by charge q is:",
    ["Zero", "qλ/(2πε₀r)", "qλ/(4πε₀r)", "qλ/(ε₀r²)"],
    1,
    "(B) qλ/(2πε₀r)",
    [
      "Find E at distance r from an infinite line charge using Gauss's law, then multiply by q.",
    ],
    "The electric field at perpendicular distance r from an infinitely long uniformly charged wire of linear charge density λ is E = λ/(2πε₀r). Placing point charge q there results in force F = qE = qλ/(2πε₀r).",
    [
      "Infinite line charge field: E = λ/(2πε₀r).",
      "Electrostatic force: F = qE = qλ/(2πε₀r).",
    ],
    "Line charge uses 2πε₀r (not 4πε₀r and not r²) ⇒ qλ/(2πε₀r).",
    "Wire ka E = λ/(2πε₀r) → q charge pe force F = qE = qλ/(2πε₀r) → (B).",
    { set: "55-4-2", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.10)" }
  ),

  // Q37 [2023 • Set 55-4-3]
  mcq(
    37, 2023, "Easy", T_COULOMB, S_COUL_2,
    "A particle of mass m and charge −q is moving with a uniform speed v in a circle of radius r, with another charge +q at the centre of the circle. The value of r is:",
    [
      "[q²/(4πε₀m)](1/v)²",
      "[q²/(4πε₀m)](1/v)",
      "[m/(4πε₀)](q/v)²",
      "[m/(4πε₀)](q/v)",
    ],
    0,
    "(A) [q²/(4πε₀m)](1/v)²",
    [
      "Equate Coulomb attraction to centripetal force: kq²/r² = mv²/r.",
    ],
    "The attractive Coulomb force between +q at the centre and −q in orbit supplies the necessary centripetal force: (1/4πε₀)(q²/r²) = mv²/r. Cancelling one factor of r and solving for r gives r = [q²/(4πε₀m)] · (1/v)².",
    [
      "Centripetal force = Electrostatic attraction: mv²/r = (1/4πε₀)(q²/r²).",
      "Cancel r: mv² = q²/(4πε₀r).",
      "Solve for r: r = [q²/(4πε₀m)](1/v)².",
    ],
    "One r cancels, leaving r ∝ q²/(mv²) → (A).",
    "mv²/r = kq²/r² → ek r kat gaya → r = [q²/(4πε₀m)](1/v)² → (A).",
    { set: "55-4-3", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.5)" }
  ),

  // Q38 [2023 • Set 55-5-1]
  mcq(
    38, 2023, "Easy", T_DIPOLE, S_DIP_T,
    "An electric dipole of length 2 cm is placed at an angle of 30° with an electric field 2 × 10⁵ N/C. If the dipole experiences a torque of 8 × 10⁻³ N·m, the magnitude of either charge of the dipole is:",
    ["4 μC", "7 μC", "8 mC", "2 mC"],
    0,
    "(A) 4 μC",
    [
      "Use τ = pE sin θ with p = q × (2a), where dipole length 2a = 2 cm = 0.02 m.",
    ],
    "Torque τ = pE sin θ = q(2a)E sin 30°. Substituting τ = 8 × 10⁻³ N·m, 2a = 2 × 10⁻² m, E = 2 × 10⁵ N/C, and sin 30° = 1/2: 8 × 10⁻³ = q × (2 × 10⁻²) × (2 × 10⁵) × (1/2) = q × (2 × 10³). Hence q = (8 × 10⁻³)/(2 × 10³) = 4 × 10⁻⁶ C = 4 μC.",
    [
      "τ = q(2a)E sin θ.",
      "8 × 10⁻³ = q × (0.02) × (2 × 10⁵) × 0.5 = 2 × 10³ q.",
      "q = 4 × 10⁻⁶ C = 4 μC.",
    ],
    "0.02 × 0.5 = 0.01 cancels two powers of 10 from 10⁵ → 2×10³q = 8×10⁻³ ⇒ q = 4 μC.",
    "2a = 0.02 m aur sin 30° = 1/2. τ = q(0.02)(2×10⁵)(0.5) = 2000q = 8×10⁻³ ⇒ q = 4 μC → (A).",
    { set: "55-5-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8)" }
  ),

  // Q39 [2023 • Set 55-5-2]
  mcq(
    39, 2023, "Easy", T_GAUSS, S_GAUSS_LAW,
    "A charge Q is placed at the centre of a cube. The electric flux through one of its faces is:",
    ["Q/ε₀", "Q/(2ε₀)", "Q/(6ε₀)", "Q/(3ε₀)"],
    2,
    "(C) Q/(6ε₀)",
    [
      "Total flux through the closed cube is Q/ε₀; a cube has 6 identical faces.",
    ],
    "By Gauss's law, the total electric flux emerging from the entire cube is Φ_total = Q/ε₀. Because Q sits at the exact centre, by symmetry the flux divides equally among all 6 faces: Φ_face = Q/(6ε₀).",
    [
      "Total flux through cube: Φ_total = Q/ε₀.",
      "6 identical faces share flux equally: Φ_face = Q/(6ε₀).",
    ],
    "Cube has 6 faces ⇒ divide Gauss flux by 6 → Q/(6ε₀).",
    "Total flux Q/ε₀ cube ke 6 barabar faces mein bant jaata hai → har face se Q/(6ε₀) → (C).",
    { set: "55-5-2", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.9)" }
  ),

  // Q40 [2020 • Set 55-1-1]
  mcq(
    40, 2020, "Easy", T_GAUSS, S_GAUSS_LAW,
    "If the net electric flux through a closed surface is zero, then we can infer:",
    [
      "no net charge is enclosed by the surface.",
      "uniform electric field exists within the surface.",
      "electric potential varies from point to point inside the surface.",
      "charge is present inside the surface.",
    ],
    0,
    "(A) no net charge is enclosed by the surface.",
    [
      "By Gauss's law, Φ = q_enc / ε₀.",
    ],
    "Gauss's law states that Φ_net = ∮E⃗·dS⃗ = q_enc / ε₀. Therefore, Φ_net = 0 necessarily implies q_enc = 0 (there is no net charge enclosed inside the closed surface). Individual positive and negative charges (such as a dipole) may still exist inside as long as their algebraic sum is zero, and external fields may be uniform or non-uniform.",
    [
      "Gauss's law: Φ_net = q_enc / ε₀.",
      "Φ_net = 0 ⇒ q_enc = 0 (no net charge enclosed).",
    ],
    "Zero net flux strictly guarantees q_{net,inside} = 0 (not zero individual charges or uniform E).",
    "Φ = q_enc/ε₀ = 0 ka seedha matlab andar net charge zero hai (equal +/− charges ho sakte hain) → (A).",
    { set: "55-1-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.9)" }
  ),

  // Q41 [2020 • Set 55-1-2]
  mcq(
    41, 2020, "Easy", T_DIPOLE, S_DIP_T,
    "An electric dipole placed in a non-uniform electric field can experience:",
    [
      "a force but not a torque.",
      "a torque but not a force.",
      "always a force and a torque.",
      "neither a force nor a torque.",
    ],
    2,
    "(C) always a force and a torque.",
    [
      "In a non-uniform field, E⃗(+q) ≠ E⃗(−q), so the two forces do not cancel.",
      "Note: for general orientation θ ≠ 0°, 180°, torque is also non-zero.",
    ],
    "In a non-uniform electric field, the electric field magnitudes at +q and −q differ, so the forces +qE⃗₊ and −qE⃗₋ do not cancel, giving a net translational force F⃗_net ≠ 0. For a general orientation (θ ≠ 0°, 180°), the dipole also experiences a torque τ⃗ = p⃗ × E⃗. In the CBSE 2020 official answer key, the selected option is (C) 'always a force and a torque' (though strictly speaking, if p⃗ is exactly aligned at θ = 0° or 180° along a field line, torque is zero while net force remains non-zero).",
    [
      "Non-uniform field ⇒ |E⃗₊| ≠ |E⃗₋| ⇒ F⃗_net ≠ 0 (always experiences a net force when field varies along the dipole).",
      "For general angle θ, τ⃗ = p⃗ × E⃗ ≠ 0 as well.",
      "CBSE 2020 official key: (C).",
    ],
    "CBSE 2020 board key = (C). (Note for JEE/NEET: when p⃗ ∥ E⃗, torque can be zero even if F_net ≠ 0.)",
    "Non-uniform E⃗ mein F_net ≠ 0 aur generally torque bhi lagta hai. CBSE 2020 official key → (C). (Extra note: agar p⃗ ∥ E⃗ ho toh torque zero ho sakta hai.)",
    { set: "55-1-2", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8)" }
  ),

  // Q42 [2020 • Set 55-1-3]
  mcq(
    42, 2020, "Easy", T_DIPOLE, S_DIP_E,
    "A point charge is situated at an axial point of a small electric dipole at a large distance from it. The charge experiences a force F. If the distance of the charge is doubled, the force acting on the charge will become:",
    ["2F", "F/2", "F/4", "F/8"],
    3,
    "(D) F/8",
    [
      "Axial field of a short dipole varies as 1/r³.",
    ],
    "At a large axial distance r from a short electric dipole, E = 2kp/r³, so the force on a point charge q is F = qE = 2kpq/r³ ∝ 1/r³. Doubling the distance to 2r gives F′ = F / 2³ = F/8.",
    [
      "E_axial = (1/4πε₀)(2p/r³) ⇒ F ∝ 1/r³.",
      "At r′ = 2r: F′ = F / (2)³ = F/8.",
    ],
    "Same short-dipole rule as Q27: r → 2r ⇒ F → F/8.",
    "F ∝ 1/r³ → distance double hone se force F/2³ = F/8 → (D).",
    { set: "55-1-3", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8)" }
  ),

  // Q43 [2020 • Set 55-2-1] — 1-Mark Fill-in Subjective
  sub(
    43, 1, 2020, "Easy", T_GAUSS, S_GAUSS_LAW,
    "If the electric flux entering and leaving a closed surface in air are φ₁ and φ₂ respectively, the net electric charge enclosed within the surface is ______.",
    "ε₀(φ₂ − φ₁)",
    [
      "Outward flux is positive (+φ₂) and inward flux is negative (−φ₁).",
      "Apply Gauss's law: Φ_net = q_enc / ε₀.",
    ],
    "By convention, outward electric flux is taken as positive (+φ₂) and inward (entering) flux as negative (−φ₁). Therefore the net outward flux through the closed surface is Φ_net = φ₂ − φ₁. By Gauss's law in air/vacuum, Φ_net = q_enc / ε₀ ⇒ q_enc = ε₀(φ₂ − φ₁).",
    [
      "Net outward flux: Φ_net = φ₂ − φ₁.",
      "Gauss's law: q_enc = ε₀ × Φ_net = ε₀(φ₂ − φ₁).",
    ],
    "Out minus In, times ε₀: ε₀(φ₂ − φ₁).",
    "Leaving (+) minus Entering (−) = φ₂ − φ₁, phir ε₀ se multiply karo → q_enc = ε₀(φ₂ − φ₁).",
    { set: "55-2-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.9)" }
  ),

  // Q44 [2020 • Set 55-2-2] — 1-Mark Fill-in Subjective (PDF FIX!)
  sub(
    44, 1, 2020, "Easy", T_GAUSS, S_GAUSS_LAW,
    "Electric flux through a spherical surface shown in the figure (enclosing charges −q₁ and +q₂, with +q₃ outside) is ______.",
    "(q₂ − q₁) / ε₀",
    [
      "Only charges INSIDE the closed Gaussian sphere contribute to net flux.",
      "Algebraically add −q₁ and +q₂, ignoring +q₃ outside.",
    ],
    "By Gauss's law, electric flux through a closed surface depends solely on the net charge enclosed inside it: Φ = q_enc / ε₀. From the figure, charges −q₁ and +q₂ lie inside the spherical surface while +q₃ lies outside. Thus q_enc = −q₁ + q₂ = q₂ − q₁, and Φ = (q₂ − q₁)/ε₀. (Note: the source PDF mistakenly wrote 0 by assuming q₁ = q₂; the question gives distinct labels q₁ and q₂.)",
    [
      "Enclosed charges: −q₁ and +q₂ (ignore external +q₃).",
      "q_enc = q₂ − q₁.",
      "By Gauss's law: Φ = (q₂ − q₁) / ε₀.",
    ],
    "Outside charge +q₃ contributes zero net flux; just sum inside charges ÷ ε₀.",
    "Bahar wala +q₃ flux mein count nahi hota. Andar sirf −q₁ aur +q₂ hain → Φ = (q₂ − q₁)/ε₀. (PDF solution ne galti se q₁ = q₂ maan kar zero likha tha!)",
    {
      set: "55-2-2",
      img: "c12-phy-ch01-q44-gaussian-sphere",
      alt: "Spherical Gaussian surface enclosing point charges -q1 and +q2 with external charge +q3 outside",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.9)",
    }
  ),

  // Q45 [2020 • Set 55-3-1]
  mcq(
    45, 2020, "Easy", T_GAUSS, S_GAUSS_LAW,
    "The electric flux emerging out from 1 C charge is:",
    ["1/ε₀", "4π", "ε₀/(4π)", "ε₀"],
    0,
    "(A) 1/ε₀",
    [
      "Substitute q = 1 C in Gauss's law Φ = q/ε₀.",
    ],
    "By Gauss's law, the total electric flux emerging from any closed surface enclosing a charge q is Φ = q/ε₀. For q = 1 C, Φ = 1/ε₀ N·m²/C.",
    [
      "Gauss's law: Φ = q / ε₀.",
      "For q = 1 C ⇒ Φ = 1/ε₀.",
    ],
    "Φ = q/ε₀ with q = 1 ⇒ 1/ε₀.",
    "Gauss law mein q = 1 C rakho → Φ = 1/ε₀ → (A).",
    { set: "55-3-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.9)" }
  ),
];
