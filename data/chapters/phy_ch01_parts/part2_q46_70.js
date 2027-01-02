import {
  mcq,
  sub,
  T_CHARGE,
  T_FIELD,
  T_FLUX,
  T_DIPOLE,
  T_GAUSS,
  T_GAUSS_APP,
  T_LINK,
  S_IND,
  S_SHIELD,
  S_FIELD_PT,
  S_LINES,
  S_FLUX,
  S_DIP_E,
  S_DIP_T,
  S_GAUSS_LAW,
  S_SHELL,
  S_POT_LINK,
} from "./helpers.js";

export const PART2 = [
  // Q46 [2020 • Set 55-3-2]
  mcq(
    46, 2020, "Easy", T_GAUSS, S_GAUSS_LAW,
    "An electric dipole consisting of charges +q and −q separated by a distance r, is kept symmetrically at the centre of an imaginary sphere of radius R (> r). Another point charge Q is also kept at the centre of the sphere. The net electric flux coming out of the sphere will be:",
    ["(1/4πε₀)(2q + Q)", "Q/ε₀", "(2q + Q)/ε₀", "2q/ε₀"],
    1,
    "(B) Q/ε₀",
    [
      "Net charge of an electric dipole (+q and −q) is zero!",
      "Apply Gauss's law to the total enclosed charge inside the sphere.",
    ],
    "The electric dipole consists of +q and −q, so its net charge is (+q) + (−q) = 0. Together with the point charge Q at the centre, the total enclosed charge is q_enc = 0 + Q = Q. By Gauss's law, the net outward flux through the sphere is Φ = q_enc / ε₀ = Q/ε₀.",
    [
      "Net charge of dipole = +q + (−q) = 0.",
      "Total enclosed charge q_enc = Q + 0 = Q.",
      "By Gauss's law: Φ = Q/ε₀.",
    ],
    "Dipole contributes 0 net enclosed charge ⇒ Φ = Q/ε₀.",
    "Dipole ka net charge (+q − q = 0) hota hai, so sphere ke andar sirf Q charge bacha → Φ = Q/ε₀ → (B).",
    { set: "55-3-2", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.9)" }
  ),

  // Q47 [2020 • Set 55-3-3]
  mcq(
    47, 2020, "Easy", T_CHARGE, S_IND,
    "Two large conducting spheres carrying charges Q₁ and Q₂ are kept with their centres r distance apart. The magnitude of electrostatic force between them is not exactly (1/4πε₀)(Q₁Q₂/r²) because:",
    [
      "these are not point charges.",
      "charge distribution on the spheres is not uniform.",
      "charges on spheres will shift towards the centres of their respective spheres.",
      "charges will shift towards the portions of the spheres which are closer and facing towards each other.",
    ],
    3,
    "(D) charges will shift towards the portions of the spheres which are closer and facing towards each other.",
    [
      "For large conducting spheres placed close together, mutual induction redistributes free charges on their surfaces.",
    ],
    "When two large conducting spheres are placed at a finite separation r, mutual electrostatic induction disturbs their spherical symmetry: charges redistribute non-uniformly on their surfaces. (For opposite charges, charges shift toward the closer facing portions, increasing the force; in the CBSE 2020 marking scheme, option (D) is selected as the most specific description of charge shifting toward the facing portions, making the point-charge formula inaccurate. For like charges, charges shift slightly away toward the far sides.)",
    [
      "Mutual electrostatic induction breaks uniform surface charge distribution on large spheres.",
      "Charges shift along the conducting surfaces due to attraction/repulsion, altering effective separation.",
      "CBSE 2020 official answer key: (D).",
    ],
    "Large conductors induce non-uniform charge shifting on facing surfaces (D) — CBSE 2020 official key.",
    "Bade conducting spheres ke beech induction ki wajah se charges surface par shift ho jaate hain (uniform nahi rehte) → CBSE official key (D).",
    { set: "55-3-3", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.2 & 1.5)" }
  ),

  // Q48 [2020 • Set 55-4-1]
  sub(
    48, 1, 2020, "Easy", T_DIPOLE, S_DIP_T,
    "Fill in the blank with appropriate answer.\nTorque acting on an electric dipole placed in an electric field is maximum when the angle between the electric field and the dipole moment is ________.",
    "90° (or π/2 radians)",
    ["Torque τ = pE sin θ is maximized when sin θ = 1."],
    "The magnitude of torque experienced by an electric dipole in a uniform electric field is τ = pE sin θ. Since the maximum value of sin θ is 1, torque attains its maximum value τ_max = pE when θ = 90° (π/2 rad), i.e., when p⃗ is perpendicular to E⃗.",
    [
      "Torque formula: τ = pE sin θ.",
      "Maximum of sin θ is 1, occurring at θ = 90° (π/2 rad).",
    ],
    "τ = pE sin θ ⇒ max at θ = 90° (π/2).",
    "sin θ ki max value 1 hoti hai 90° par → dipole E⃗ ke perpendicular ho tab max torque.",
    { set: "55-4-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8)" }
  ),

  // Q49 [2020 • Set 55-5-1] — exact exponent N C⁻¹ m (Volt, NOT flux!)
  sub(
    49, 1, 2020, "Easy", T_LINK, S_POT_LINK,
    "The physical quantity having SI unit N C⁻¹ m is __________.",
    "Electric potential (or electric potential difference)",
    [
      "Notice the exponent on m is +1 (NOT m²!).",
      "Replace N C⁻¹ by V m⁻¹ and multiply by m.",
    ],
    "Electric field intensity has SI unit N C⁻¹ = V m⁻¹. Multiplying by metre (m) gives N C⁻¹ m = (V m⁻¹) × m = V (volt). The physical quantity whose SI unit is the volt is electric potential (or electric potential difference). (Do not confuse with N C⁻¹ m², which is electric flux.)",
    [
      "Recall E = F/q ⇒ N C⁻¹ = V m⁻¹.",
      "N C⁻¹ m = (V m⁻¹) · m = V (volt).",
      "Quantity = electric potential / potential difference.",
    ],
    "N C⁻¹ m = V/m × m = V (Potential); N C⁻¹ m² = Flux!",
    "Dhyan se dekho: m ki power 1 hai (m² nahi!). N C⁻¹ = V/m ⇒ (V/m) × m = V = Electric potential.",
    { set: "55-5-1", ncertRef: "NCERT Class 12 Physics, Ch. 2 (Sec. 2.2)" }
  ),

  // Q50 [2020 • Set 55-5-1]
  mcq(
    50, 2020, "Easy", T_GAUSS, S_GAUSS_LAW,
    "The electric flux through a closed Gaussian surface depends upon:",
    [
      "Net charge enclosed and permittivity of the medium",
      "Net charge enclosed, permittivity of the medium and the size of the Gaussian surface",
      "Net charge enclosed only",
      "Permittivity of the medium only",
    ],
    0,
    "(A) Net charge enclosed and permittivity of the medium",
    ["By Gauss's law in a medium of permittivity ε, Φ = q_enc / ε."],
    "According to Gauss's law, the net electric flux through a closed Gaussian surface immersed in a medium of permittivity ε is Φ = q_enc / ε (in air/vacuum, q_enc / ε₀). It depends strictly on the net enclosed charge and the permittivity of the medium — never on the shape or size of the Gaussian surface.",
    [
      "Gauss's law: Φ = q_enc / ε.",
      "Independent of Gaussian surface shape, size, or position of enclosed charges.",
      "Depends on q_enc and ε → (A).",
    ],
    "Φ = q_enc / ε ⇒ only enclosed charge + permittivity (never size/shape).",
    "Gauss law Φ = q_enc/ε ke hisaab se flux sirf andar wale charge aur medium ki permittivity par depend karta hai → (A).",
    { set: "55-5-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.9)" }
  ),

  // Q51 [2019 • Set 55-1-1]
  sub(
    51, 1, 2019, "Easy", T_FIELD, S_LINES,
    "Draw the pattern of electric field lines, when a point charge −Q is kept near an uncharged conducting plate.",
    "Induced + charge appears on the near face and − charge on the far face of the plate. Field lines emerge perpendicularly from the near (+) face and curve smoothly to terminate radially on −Q; straight parallel field lines arrive from infinity and terminate normally on the far (−) face. No field lines exist inside the conducting plate.",
    [
      "Electric field lines must always meet a conductor's surface at 90° (normally).",
      "Negative charge −Q induces + on the closer face and − on the far face.",
    ],
    "When point charge −Q is held near an uncharged conducting plate, electrostatic induction pulls positive charge to the near face and pushes equal negative charge to the far face. Because the plate is an equipotential surface in static equilibrium, all field lines start/end normally (at 90°) to both plate faces: they emerge from the near (+) face and curve inward to −Q, while on the far (−) face straight parallel field lines arrive from infinity and terminate normally on the negative surface. No electric field lines exist inside the metal.",
    [
      "Show −Q in front of an uncharged conducting plate.",
      "Mark induced (+) on the face near −Q and (−) on the opposite face.",
      "Draw curved field lines leaving the (+) face perpendicularly and terminating on −Q; mark zero field inside the plate.",
      "On the far (−) face, field lines terminate normally pointing toward the plate from infinity.",
    ],
    "Key board-marking rules: 90° to plate surface + induced (+/−) signs + NO lines inside the metal.",
    "Plate pe +/− induce dikhao, lines hamesha plate ko 90° pe touch karein aur andar bilkul zero lines hon. (Exam mein far − face par arrows andar ki taraf lagana.)",
    {
      set: "55-1-1",
      img: "c12-phy-ch01-q51-charge-near-plate",
      alt: "Electric field lines between a negative point charge -Q and an uncharged conducting plate with induced charges",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.6)",
    }
  ),

  // Q52 [2019 • Set 55-2-2]
  sub(
    52, 1, 2019, "Easy", T_FIELD, S_LINES,
    "Draw the pattern of electric field lines due to an electric dipole.",
    "Smooth symmetric curved lines originating radially from +q and terminating on −q (plus straight axial line from +q to −q and outer lines curving out to infinity from +q / arriving from infinity to −q). No two lines intersect.",
    [
      "Start all arrowheads at +q and end all arrowheads at −q.",
      "Maintain symmetry about both the axial line and the equatorial plane.",
    ],
    "Electric field lines of an electric dipole (+q, −q) form a symmetric pattern: they emerge outward from the positive charge (+q), bend smoothly through space, and terminate inward on the negative charge (−q). The lines are denser between the two charges (stronger field), never cross each other, and do not form closed loops.",
    [
      "Place +q and −q separated by a small horizontal gap.",
      "Draw straight line from +q to −q and symmetric curved arcs above and below.",
      "Add arrowheads pointing strictly from +q toward −q; draw outer lines leaving +q and entering −q.",
    ],
    "Board marks: arrows +q → −q, top-bottom symmetry, zero intersections.",
    "+q se nikal kar −q par khatam hone wali smooth symmetric curves banao, arrows +q → −q.",
    {
      set: "55-2-2",
      img: "c12-phy-ch01-q52-dipole-field-lines",
      alt: "Symmetric electric field lines due to an electric dipole pointing from +q to -q",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.6)",
    }
  ),

  // Q53 [2019 • Set 55-2-3]
  sub(
    53, 1, 2019, "Easy", T_FIELD, S_LINES,
    "Draw a pattern of electric field lines due to two positive charges placed a distance d apart.",
    "Field lines originate radially from both +q charges and bend sharply away from the perpendicular bisector, showing mutual repulsion with a neutral point (E = 0) midway between them.",
    [
      "Equal +q charges push each other's field lines away from the central line.",
      "Mark the neutral point N (E = 0) at the exact midpoint.",
    ],
    "For two equal positive point charges (+q, +q) separated by distance d, electric field lines radiate outward from each charge and deflect away from the region between them, demonstrating lateral repulsion. The fields of the two charges exactly cancel at the midpoint N (distance d/2 from each), forming a neutral point where no field lines pass.",
    [
      "Draw two equal +q charges separated by d.",
      "Show outward arrows from both charges curving away symmetrically from the vertical midline.",
      "Mark the midpoint N as the neutral point (E = 0).",
    ],
    "Two like charges repel → lines bend away from midpoint neutral point N.",
    "Dono +q se lines bahar niklengi aur beech mein repel hokar mud jayengi — midpoint pe neutral point N (E = 0).",
    {
      set: "55-2-3",
      img: "c12-phy-ch01-q53-two-pos-field-lines",
      alt: "Electric field lines due to two equal positive point charges bending away from midpoint neutral point N",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.6)",
    }
  ),

  // Q54 [2019 • Set 55-3-1]
  sub(
    54, 1, 2019, "Easy", T_CHARGE, S_IND,
    "Two metallic spheres A and B kept on insulating stands are in contact with each other. A positively charged rod P is brought near the sphere A as shown in the figure. The two spheres are separated from each other, and the rod P is removed. What will be the nature of charges on spheres A and B?\nOR\nA metal sphere is kept on an insulating stand. A negatively charged rod is brought near it, then the sphere is earthed as shown. On removing the earthing, and taking the negatively charged rod away, what will be the nature of charge on the sphere? Give reason for your answer.",
    "Main: Sphere A acquires negative (−) charge and Sphere B acquires equal positive (+) charge.\nOR: The sphere acquires a positive (+) charge because free electrons repelled by the negatively charged rod flow to the earth (ground) when earthed; after disconnecting earth and removing the rod, the remaining deficit of electrons leaves the sphere positively charged.",
    [
      "Main: Positively charged rod attracts free electrons toward A, leaving positive charge on B.",
      "OR: Earthing lets repelled negative charges escape to the ground; disconnect earth BEFORE removing the rod.",
    ],
    "Main: When positively charged rod P is brought near sphere A (touching B), free electrons from B migrate into A, making A negatively charged (near face) and leaving B positively charged (far face). Separating A and B before removing rod P traps equal and opposite charges on them: A is negative (−), B is positive (+).\nOR: Bringing a negatively charged rod near the insulated metal sphere pushes free electrons to the far side and attracts bound positive charge to the near side. On earthing, the repelled electrons flow into the earth. Removing the earthing first traps the net positive charge, and taking away the rod lets this positive (+) charge spread uniformly over the sphere.",
    [
      "Main: + rod P attracts electrons to A (−) and leaves electron deficit on B (+).",
      "Main: Separate A & B while P is present, then remove P → A is (−), B is (+).",
      "OR: − rod repels electrons to ground via earthing → disconnect earth, remove rod → sphere is (+).",
    ],
    "Induction rule: near body always gets OPPOSITE sign to the inducing rod!",
    "Main: + rod ke paas wala A (−) aur door wala B (+). OR: − rod electrons ko earth mein bhej deta hai → sphere (+) ban jaata hai.",
    {
      set: "55-3-1",
      img: "c12-phy-ch01-q54-induction-spheres",
      alt: "Two-panel electrostatic induction diagram: (Main) positive rod near touching spheres A and B; (OR) negative rod near earthed sphere",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.2)",
    }
  ),

  // Q55 [2019 • Set 55-4-1]
  sub(
    55, 1, 2019, "Easy", T_CHARGE, S_IND,
    "Two identical conducting balls A and B have charges −Q and +3Q respectively. They are brought in contact with each other and then separated by a distance d apart. Find the nature of the Coulomb force between them.\nOR\nA metallic spherical shell has an inner radius R₁ and outer radius R₂. A charge Q is placed at the centre of the shell. What will be the surface charge density on the (i) inner surface, and (ii) outer surface of the shell?",
    "Main: Repulsive (each ball carries +Q after contact).\nOR: (i) Inner surface charge density σ_inner = −Q / (4πR₁²); (ii) Outer surface charge density σ_outer = +Q / (4πR₂²).",
    [
      "Main: Identical spheres share total charge (−Q + 3Q)/2 = +Q each.",
      "OR: Charge +Q at centre induces −Q on inner surface (radius R₁) and +Q on outer surface (radius R₂).",
    ],
    "Main: Upon contact, the two identical conducting balls share the total net charge equally: q_A = q_B = (−Q + 3Q)/2 = +Q. Since both balls carry positive charge (like charges), the Coulomb force between them is repulsive.\nOR: By Gauss's law (E = 0 inside the conductor wall), the inner surface of radius R₁ must acquire induced charge −Q, giving σ_inner = −Q/(4πR₁²). Since the metallic shell is initially neutral, conservation of charge places +Q on the outer surface of radius R₂, giving σ_outer = +Q/(4πR₂²).",
    [
      "Main: Total charge = −Q + 3Q = +2Q ⇒ +Q on each identical ball → repulsive force.",
      "OR (i): Induced inner charge = −Q ⇒ σ₁ = −Q / (4πR₁²).",
      "OR (ii): Outer charge = +Q ⇒ σ₂ = +Q / (4πR₂²).",
    ],
    "Main: like signs (+Q, +Q) = repulsive. OR: inner = −Q/(4πR₁²), outer = +Q/(4πR₂²).",
    "Main: touch karne pe dono pe +Q aa gaya → repulsive. OR: inner surface pe −Q/(4πR₁²), outer surface pe +Q/(4πR₂²).",
    { set: "55-4-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.2 & 1.10)" }
  ),

  // Q56 [2019 • Set 55-5-2]
  sub(
    56, 1, 2019, "Easy", T_CHARGE, S_SHIELD,
    "Why is the direction of the electric field due to a charged conducting sphere at any point perpendicular to its surface?",
    "If the electric field had a non-zero tangential component along the surface, free electrons would experience a force and move, generating surface currents. This contradicts electrostatic equilibrium; hence E⃗ must be strictly perpendicular (normal) to the surface.",
    ["Think what would happen to free surface charges if E_tangential ≠ 0!"],
    "In electrostatic equilibrium, all charges on a conducting sphere are at rest. If the electric field had any tangential component parallel to the surface (E_∥ ≠ 0), free electrons on the conductor would experience a force F = −eE_∥ and start drifting along the surface, producing a surface current. Since no current flows in the static situation, E_∥ = 0 everywhere, so the electric field is strictly perpendicular (normal) to the surface at every point.",
    [
      "Assume E⃗ has a non-zero tangential component E_∥.",
      "Free charges on the surface would accelerate under F = qE_∥, creating surface currents.",
      "In electrostatics charges are stationary ⇒ E_∥ = 0 ⇒ E⃗ ⊥ surface.",
    ],
    "E_∥ ≠ 0 → charges would flow → violates static equilibrium ⇒ E⃗ is normal.",
    "Agar tangential component hota toh free electrons surface pe move karke current bana dete — jo static equilibrium ke against hai.",
    { set: "55-5-2", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.2 & 1.6)" }
  ),

  // Q57 [2019 • Set 55-5-3]
  sub(
    57, 1, 2019, "Easy", T_CHARGE, S_SHIELD,
    "Why can the interior of a conductor have no excess charge in the static situation?",
    "In static equilibrium, the electric field inside a conductor is zero (E⃗ = 0). By Gauss's law applied to any closed surface entirely inside the conductor, q_enc = ε₀∮E⃗·dS⃗ = 0. Hence any excess charge resides solely on the outer surface.",
    ["Combine E⃗ = 0 inside a static conductor with Gauss's law."],
    "Take any closed Gaussian surface completely inside the body of the conductor. In a static situation (no currents), the electric field everywhere inside the conductor must vanish (E⃗ = 0). Applying Gauss's law: Φ = ∮E⃗·dS⃗ = q_enc / ε₀ = 0 ⇒ q_enc = 0. Since this holds for every interior Gaussian surface, no net excess charge can reside inside the conductor; it resides entirely on the outer surface.",
    [
      "Inside a conductor in electrostatic equilibrium: E⃗ = 0.",
      "Choose a Gaussian surface wholly inside the conductor: ∮E⃗·dS⃗ = 0.",
      "By Gauss's law: q_enc = 0 → all excess charge resides on the outer surface.",
    ],
    "E = 0 inside + Gauss's law ⇒ q_enc = 0 inside any conductor.",
    "Static conductor ke andar E⃗ = 0 hota hai, toh Gauss law se q_enc = ε₀∮E⃗·dS⃗ = 0 — sara extra charge outer surface pe chala jaata hai.",
    { set: "55-5-3", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.9 & 1.10)" }
  ),

  // Q58 [2016]
  sub(
    58, 1, 2016, "Easy", T_DIPOLE, S_DIP_E,
    "A charge q is moved from a point A above a dipole of dipole moment p to a point B below the dipole in equatorial plane without acceleration. Find the work done in the process.",
    "Zero (W_AB = 0)",
    ["What is the electric potential at every point on the equatorial plane of a dipole?"],
    "Every point on the equatorial plane of an electric dipole is equidistant from +q and −q, so the electrostatic potential is zero everywhere on the plane (V_A = 0 and V_B = 0). Hence work done in moving charge q from A to B is W_AB = q(V_B − V_A) = q(0 − 0) = 0. (Equivalently, the electric field on the equatorial plane is perpendicular to AB, so F⃗·dl⃗ = 0 throughout.)",
    [
      "On the equatorial plane of a dipole: V = 0 everywhere, so V_A = V_B = 0.",
      "Work done W_AB = q(V_B − V_A) = 0.",
    ],
    "Equatorial plane of dipole is an equipotential (V = 0) ⇒ W = 0.",
    "Dipole ki equatorial line pe har jagah potential V = 0 hota hai → W_AB = q(0 − 0) = 0.",
    {
      img: "c12-phy-ch01-q58-dipole-equatorial",
      alt: "Electric dipole (-q, +q) with points A above and B below on its dashed equatorial line",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8) & Ch. 2",
    }
  ),

  // Q59 [2015]
  sub(
    59, 1, 2015, "Easy", T_FIELD, S_LINES,
    "The field lines of a negative point charge are as shown in the figure. Does the kinetic energy of a small negative charge increase or decrease in going from B to A?",
    "Kinetic energy decreases.",
    [
      "Like charges repel! Point A is closer to the central −q than point B.",
      "Work must be done against repulsion to push a negative charge from B to A.",
    ],
    "Point A is closer to the central negative charge (−q) than point B. A small negative test charge experiences an outward repulsive force directed from A toward B. Moving it inward from B to A therefore goes against the electrostatic repulsive force: the electric field does negative work on the test charge, increasing its potential energy and decreasing its kinetic energy.",
    [
      "Both source (−q) and test charge are negative → repulsive force (directed away from −q).",
      "Moving B → A (closer to −q) opposes repulsion ⇒ W_field < 0.",
      "By work–energy theorem, kinetic energy decreases (PE increases).",
    ],
    "Negative moving toward negative fights repulsion ⇒ slows down ⇒ KE decreases.",
    "−q ke paas (B → A) dusre negative charge ko laana repulsion ke khilaf kaam hai → speed aur kinetic energy ghategi.",
    {
      img: "c12-phy-ch01-q59-neg-charge-ab",
      alt: "Radial inward electric field lines around negative charge -q with nearer point A and farther point B",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.6)",
    }
  ),

  // Q60 [2015]
  sub(
    60, 1, 2015, "Easy", T_GAUSS, S_GAUSS_LAW,
    "What is the electric flux through a cube of side 1 cm which encloses an electric dipole?",
    "Zero",
    ["What is the total net charge of an electric dipole?"],
    "An electric dipole consists of two equal and opposite charges (+q and −q), so the net charge enclosed by the cube is q_enc = +q + (−q) = 0. By Gauss's law, Φ = q_enc / ε₀ = 0. (The side length 1 cm is irrelevant.)",
    [
      "Net charge of an electric dipole: q_enc = +q − q = 0.",
      "By Gauss's law: Φ = q_enc / ε₀ = 0.",
    ],
    "Closed surface enclosing any dipole ⇒ q_net = 0 ⇒ Φ = 0.",
    "Cube ke andar dipole hai toh net charge (+q − q = 0) → Gauss law se Φ = 0 (side 1 cm sirf confuse karne ke liye hai).",
    { ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.9)" }
  ),

  // Q61 [2014]
  sub(
    61, 1, 2014, "Easy", T_FIELD, S_LINES,
    "Why do the electric field lines never cross each other?",
    "Because at any point of intersection, two tangents could be drawn giving two distinct directions of the electric field at the same point, which is physically impossible.",
    ["Recall what the tangent to an electric field line represents."],
    "The tangent drawn at any point on an electric field line gives the unique direction of the net electric field vector at that point. If two electric field lines were to intersect, there would be two different tangents at the point of intersection — implying two simultaneous directions of the electric field at one single point, which is impossible.",
    [
      "Tangent to a field line gives the direction of E⃗ at that point.",
      "Intersection ⇒ two tangents ⇒ two directions of E⃗ at one point (impossible).",
    ],
    "1-line board answer: two tangents at intersection = two directions of E⃗ = impossible.",
    "Agar lines cross karengi toh intersection point pe 2 tangents (2 directions of E⃗) ban jayengi, jo impossible hai.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.6)" }
  ),

  // Q62 [2012]
  sub(
    62, 1, 2012, "Easy", T_GAUSS, S_GAUSS_LAW,
    "A charge q is placed at the centre of a cube of side l. What is the electric flux passing through each face of the cube?",
    "q / (6ε₀)",
    ["A cube has 6 symmetric faces; divide total flux q/ε₀ by 6."],
    "By Gauss's law, the total outward electric flux through the closed cube is Φ_total = q/ε₀. Because charge q is located symmetrically at the centre, each of the 6 identical faces receives an equal share of the flux: Φ_face = q/(6ε₀).",
    [
      "Total flux through cube: Φ_total = q / ε₀.",
      "Flux per face = Φ_total / 6 = q / (6ε₀).",
    ],
    "Side l cancels — flux per face = q/(6ε₀).",
    "Total flux q/ε₀, 6 faces hain → har face se q/(6ε₀).",
    { ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.9)" }
  ),

  // Q63 [2012]
  sub(
    63, 1, 2012, "Easy", T_CHARGE, S_SHIELD,
    "Why should electrostatic field be zero inside a conductor?",
    "A conductor contains abundant free electrons. If E⃗ were non-zero inside, free electrons would experience a force and drift continuously, generating an electric current — violating electrostatic equilibrium. Thus free electrons redistribute until E⃗_induced cancels E⃗_ext, making E⃗_net = 0 inside.",
    ["In electrostatics there can be no continuous motion of charges."],
    "In a conductor, free electrons move freely throughout the lattice. If a non-zero electrostatic field existed inside the conductor, these free electrons would experience a force F⃗ = −eE⃗ and accelerate, creating continuous electric currents. To reach static equilibrium, free electrons redistribute on the outer surface until their induced internal field exactly cancels the external field, making the net field zero everywhere inside.",
    [
      "If E⃗ ≠ 0 inside a conductor, free electrons would drift and create current.",
      "This contradicts static equilibrium (no net charge flow).",
      "Induced surface charges cancel the external field so E⃗_net = 0 inside.",
    ],
    "Free electrons move until E⃗_internal = 0 (otherwise current flows, not electrostatics).",
    "Agar andar E⃗ ≠ 0 hota toh free electrons continuously flow karke current bana dete; isliye wo surface pe jam kar andar E⃗ = 0 kar dete hain.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.2) & Ch. 2" }
  ),

  // Q64 [2012]
  sub(
    64, 1, 2012, "Easy", T_DIPOLE, S_DIP_E,
    "Define dipole moment of an electric dipole. Is it a scalar or a vector?",
    "Electric dipole moment (p⃗) is the product of the magnitude of either charge (q) and the separation vector (2a⃗) between the two charges, directed from −q to +q: p⃗ = q(2a⃗). It is a vector quantity.",
    ["Include both magnitude (q × 2a) and direction (−q to +q)."],
    "The electric dipole moment of a pair of equal and opposite point charges (+q and −q) separated by distance 2a is defined as p⃗ = q × 2a⃗. Its magnitude is p = 2qa and its SI unit is coulomb-metre (C·m). It is a vector quantity directed along the dipole axis from the negative charge (−q) to the positive charge (+q).",
    [
      "Definition: p⃗ = q × 2a⃗ (product of either charge magnitude and separation distance).",
      "Direction: from −q to +q.",
      "Nature: vector quantity (SI unit: C·m).",
    ],
    "Physics convention: p⃗ points −q → +q (opposite to E⃗ inside dipole!).",
    "p = q × 2a, SI unit C·m. Yeh ek vector quantity hai, direction −q se +q ki taraf hoti hai.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8)" }
  ),

  // Q65 [2012]
  sub(
    65, 1, 2012, "Easy", T_CHARGE, S_SHIELD,
    "Why must electrostatic field be normal to the surface at every point of a charged conductor?",
    "If E⃗ had a tangential component along the surface, free charges would experience a tangential force and move, setting up surface currents and contradicting electrostatic equilibrium. Hence E⃗ must be perpendicular (normal) to the surface.",
    ["Same proof as Q56: rule out E_tangential ≠ 0."],
    "If the electrostatic field at the surface of a charged conductor were not normal, it would have a non-zero tangential component (E_∥) along the surface. Free surface charges would then experience a force F = qE_∥ and flow along the conductor, producing currents. Because charges are stationary in electrostatics, E_∥ = 0 everywhere and E⃗ must be normal to the surface.",
    [
      "Assume E_∥ ≠ 0 along the surface.",
      "Free charges would move → surface current (violates electrostatics).",
      "Therefore E_∥ = 0 ⇒ E⃗ is strictly normal to the surface.",
    ],
    "Tangential field ⇒ surface current ⇒ forbidden in electrostatics.",
    "Tangential component E_∥ hota toh surface pe charge move karne lagta — static condition toot jaati, so E⃗ hamesha normal hota hai.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.2) & Ch. 2" }
  ),

  // Q66 [2011]
  sub(
    66, 1, 2011, "Easy", T_DIPOLE, S_DIP_E,
    "Define electric dipole moment. Write its S.I. unit.",
    "Electric dipole moment is the product of the magnitude of either charge and the distance separating the two equal and opposite charges (p = q × 2a), directed from −q to +q. Its SI unit is coulomb-metre (C·m).",
    ["State definition + direction + SI unit (C·m)."],
    "An electric dipole consists of two equal and opposite charges +q and −q separated by a small distance 2a. Its dipole moment p⃗ is defined as the product of the magnitude of either charge and the separation vector pointing from −q to +q: p⃗ = q(2a⃗). Its SI unit is coulomb-metre (C·m).",
    [
      "p⃗ = q × 2a⃗ (directed from −q to +q).",
      "SI unit: coulomb-metre (C·m).",
    ],
    "Unit = charge (C) × distance (m) = C·m (never confuse with cm!).",
    "p = q × 2a (direction −q → +q). SI unit = C·m (coulomb-metre).",
    { ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8)" }
  ),

  // Q67 [2011 • Set 55-2-1]
  sub(
    67, 1, 2011, "Medium", T_CHARGE, S_IND,
    "Two insulated charged copper spheres A and B of identical size have charges q_A and q_B respectively. A third sphere C of the same size but uncharged is brought in contact with the first and then in contact with the second and finally removed from both. What are the new charges on A and B?",
    "New charge on A = q_A / 2; New charge on B = (q_A + 2q_B) / 4",
    [
      "Step 1: Touch A (q_A) and C (0) → both get q_A / 2.",
      "Step 2: Touch B (q_B) and C (q_A / 2) → both get average of those two charges.",
    ],
    "Because all three copper spheres are identical, whenever two touch they share their combined charge equally.\n1. Contact between A (q_A) and uncharged C (0): q_A′ = q_C′ = (q_A + 0)/2 = q_A/2.\n2. Contact between B (q_B) and C (now carrying q_A/2): q_B′ = q_C″ = (q_B + q_A/2)/2 = (q_A + 2q_B)/4.\nAfter removing C, A holds q_A/2 and B holds (q_A + 2q_B)/4.",
    [
      "A touches C (0): q_A′ = q_A/2, q_C′ = q_A/2.",
      "C (q_A/2) touches B (q_B): q_B′ = (q_A/2 + q_B)/2 = (q_A + 2q_B)/4.",
    ],
    "Sequential averaging: A = q_A/2; B = (q_A/2 + q_B)/2 = (q_A + 2q_B)/4.",
    "Pehle A aur C touch → dono pe q_A/2. Phir C (q_A/2) aur B (q_B) touch → average = (q_A + 2q_B)/4.",
    { set: "55-2-1", ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.2)" }
  ),

  // Q68 [2010]
  sub(
    68, 1, 2010, "Easy", T_DIPOLE, S_DIP_T,
    "In which orientation, a dipole placed in a uniform electric field is in (i) stable, (ii) unstable equilibrium?",
    "(i) Stable equilibrium: θ = 0° (p⃗ parallel to E⃗, U = −pE minimum).\n(ii) Unstable equilibrium: θ = 180° (p⃗ antiparallel to E⃗, U = +pE maximum).",
    ["Equilibrium requires τ = 0 (θ = 0° or 180°); check potential energy U = −pE cos θ for stability."],
    "Torque τ = pE sin θ vanishes at both θ = 0° and θ = 180°. Comparing potential energy U = −pE cos θ:\n(i) At θ = 0° (p⃗ parallel to E⃗), U = −pE is minimum, so any slight tilt produces a restoring torque bringing the dipole back → stable equilibrium.\n(ii) At θ = 180° (p⃗ antiparallel to E⃗), U = +pE is maximum, so any slight tilt flips the dipole away → unstable equilibrium.",
    [
      "(i) θ = 0° (p⃗ ∥ E⃗): τ = 0, U = −pE (minimum) ⇒ stable equilibrium.",
      "(ii) θ = 180° (p⃗ antiparallel to E⃗): τ = 0, U = +pE (maximum) ⇒ unstable equilibrium.",
    ],
    "0° = parallel = min U = stable; 180° = antiparallel = max U = unstable.",
    "θ = 0° (parallel, U = −pE min) → stable. θ = 180° (antiparallel, U = +pE max) → unstable.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.8)" }
  ),

  // Q69 [2010]
  sub(
    69, 1, 2010, "Easy", T_GAUSS, S_GAUSS_LAW,
    "Figure shows three point charges, +2q, −q and +3q. Two charges +2q and −q are enclosed within a surface 'S'. What is the electric flux due to this configuration through the surface 'S'?",
    "q / ε₀",
    ["Ignore the external charge +3q; sum only the charges enclosed inside S."],
    "By Gauss's law, the net electric flux through closed surface S depends only on the net charge enclosed within S: q_enc = (+2q) + (−q) = +q. The external charge +3q contributes zero net flux through S (every field line from +3q entering S also leaves S). Therefore Φ = q_enc / ε₀ = q/ε₀.",
    [
      "Charges inside S: +2q and −q (ignore external +3q).",
      "q_enc = +2q − q = +q.",
      "By Gauss's law: Φ = q / ε₀.",
    ],
    "Inside sum ÷ ε₀ = (2q − q)/ε₀ = q/ε₀.",
    "S ke andar sirf +2q aur −q hain (bahar wala +3q count nahi hota) → Φ = q/ε₀.",
    {
      img: "c12-phy-ch01-q69-irregular-surface",
      alt: "Irregular closed surface S enclosing +2q and -q with +3q outside",
      ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.9)",
    }
  ),

  // Q70 [2005]
  sub(
    70, 1, 2005, "Easy", T_GAUSS, S_GAUSS_LAW,
    "An electric dipole of dipole moment 20 × 10⁻⁶ C·m (printed as '20 × 10⁻⁶ C' in older paper) is enclosed by a closed surface. What is the net flux coming out of the surface?",
    "Zero",
    ["An electric dipole always has net charge +q + (−q) = 0, regardless of its dipole moment."],
    "An electric dipole consists of two equal and opposite charges (+q and −q), so the net enclosed charge inside the closed surface is q_enc = +q − q = 0. By Gauss's law, Φ = q_enc / ε₀ = 0. (Note: the source paper prints unit 'C' instead of 'C·m' for dipole moment; the net flux is zero regardless.)",
    [
      "Net charge enclosed by any dipole = (+q) + (−q) = 0.",
      "By Gauss's law: Φ = 0 / ε₀ = 0.",
    ],
    "Value of dipole moment is a distractor — closed surface around any dipole always gives Φ = 0.",
    "Dipole ka total charge zero hota hai, isliye dipole moment kuch bhi ho, net flux hamesha 0 hoga. (Old paper unit typo: C ke jagah C·m.)",
    { ncertRef: "NCERT Class 12 Physics, Ch. 1 (Sec. 1.9)" }
  ),
];
