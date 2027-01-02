import {
  T_EXP, T_FLUX, T_FAR, T_LENZ, T_MOT, T_IND, T_GEN, T_LINK,
  S_EXP, S_FLUX, S_FAR_LAW, S_FAR_GRAPH, S_LENZ_DIR, S_LENZ_ENERGY,
  S_MOT_ROD, S_MOT_ROT, S_MOT_EARTH, S_SELF, S_MUTUAL, S_ENERGY, S_GEN, S_EDDY,
  sub,
} from "./helpers.js";

export const PART2 = [
  // Q50 [2020 • Set 55-1-1] — 1M
  sub(
    50, 1, 2020, "Easy", T_LINK, S_EDDY,
    "Laminated iron sheets are used to minimize ______ currents in the core of a transformer.",
    "eddy currents",
    [
      "Circulating bulk currents induced in the iron core cause I²R heating losses.",
    ],
    "Laminated iron sheets coated with insulating varnish are used to minimize eddy currents in the core of a transformer.\n\nThe insulation breaks large circulating loops into tiny high-resistance paths, sharply reducing heat loss.",
    [
      "Alternating flux induces circulating eddy currents in a solid iron core.",
      "Laminating the core increases resistance and breaks loops, minimizing eddy currents.",
    ],
    "Laminated core = minimize eddy currents.",
    "Transformer ke core mein laminated sheets eddy currents (aur heat loss) kam karne ke liye lagate hain.",
    { set: "55-1-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 & 7" }
  ),

  // Q51 [2020 • Set 55-1-1] — 1M
  sub(
    51, 1, 2020, "Easy", T_IND, S_SELF,
    "The number of turns of a solenoid are doubled without changing its length and area of cross-section. The self-inductance of the solenoid will become ______ times.",
    "4 times",
    [
      "Use L = μ₀N²A/l with l and A fixed.",
    ],
    "The self-inductance of a long solenoid is L = μ₀N²A/l.\n\nWith length l and area A kept constant, L ∝ N².\n\nDoubling N (N → 2N) gives L′/L = (2N)²/N² = 4, so the self-inductance becomes 4 times its original value.",
    [
      "L = μ₀N²A/l ⇒ L ∝ N² for fixed l and A.",
      "N → 2N ⇒ L′ = 4L (4 times).",
    ],
    "Fixed l, A: L ∝ N² (double N ⇒ 4× L).",
    "Length aur area fix hai, toh L ∝ N². Turns double karoge toh inductance 2² = 4 guna ho jayega!",
    { set: "55-1-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q52 [2020 • Set 55-2-1] — 1M
  sub(
    52, 1, 2020, "Easy", T_MOT, S_MOT_ROD,
    "A conducting rod of length l is kept parallel to a uniform magnetic field B⃗. It is moved along the magnetic field with a velocity v⃗. What is the value of emf induced in the conductor?",
    "Zero",
    [
      "Check the angle θ between v⃗ and B⃗ in ε = (v⃗ × B⃗)·l⃗.",
    ],
    "When a conducting rod moves parallel to the magnetic field B⃗, the angle between v⃗ and B⃗ is θ = 0°.\n\nTherefore v⃗ × B⃗ = vB sin 0° = 0, and the rod cuts no magnetic field lines.\n\nHence the induced emf in the conductor is zero.",
    [
      "ε = (v⃗ × B⃗)·l⃗.",
      "Since v⃗ ∥ B⃗, θ = 0° ⇒ sin 0° = 0 ⇒ ε = 0.",
    ],
    "Moving parallel to B⃗ cuts zero flux ⇒ ε = 0.",
    "Rod field ke parallel chal rahi hai, koi field line cut nahi kar rahi — isliye induced emf zero!",
    { set: "55-2-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.6)" }
  ),

  // Q53 [2020 • Set 55-2-1] — 1M
  sub(
    53, 1, 2020, "Easy", T_IND, S_SELF,
    "Draw the graph showing variation of the value of the induced emf as a function of rate of change of current flowing through an ideal inductor.",
    "A straight line passing through the origin with slope equal to self-inductance L (since |ε| = L|dI/dt|).",
    [
      "Use |ε| = L(dI/dt) — compare with y = mx.",
    ],
    "For an ideal inductor, the induced emf satisfies |ε| = L|dI/dt|, where L is the constant self-inductance.\n\nComparing with y = mx, the plot of |ε| (y-axis) versus dI/dt (x-axis) is a straight line passing through the origin with positive slope equal to L.\n\n(If the negative sign is retained, the line lies in the 4th quadrant with slope −L.)",
    [
      "Write |ε| = L(dI/dt).",
      "Plot |ε| on y-axis and dI/dt on x-axis as a straight line through the origin.",
      "Label slope = L.",
    ],
    "y = mx with m = L (straight line through origin).",
    "|ε| = L(dI/dt) ek straight line equation (y = mx) hai origin se jaati hui, slope = L!",
    { set: "55-2-1", img: "c12-phy-ch06-inductor-graphs-sol", answerOnlyDiagram: true, alt: "Inductor characteristic graphs: |ε| vs dI/dt, Φ vs I, and U vs I", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q54 [2020 • Set 55-2-2] — 1M
  sub(
    54, 1, 2020, "Easy", T_MOT, S_MOT_ROT,
    "A metallic rod PQ of length l is rotated with an angular velocity ω about an axis passing through its mid-point (O) and perpendicular to the plane of the paper, in uniform magnetic field B⃗, as shown in the figure. What is the potential difference developed between the two ends of the rod, P and Q?",
    "Zero (V_P − V_Q = 0)",
    [
      "Find ε_OP and ε_OQ separately using half-length l/2 and compare their polarities relative to O.",
    ],
    "Each half of the rod (OP and OQ) has length l/2 and rotates about the centre O in the same uniform magnetic field B⃗.\n\nThus ε_OP = ½Bω(l/2)² = Bωl²/8 and ε_OQ = ½Bω(l/2)² = Bωl²/8.\n\nBy symmetry, both ends P and Q are at the same potential with respect to O.\n\nTherefore, the potential difference between the two ends P and Q is V_P − V_Q = 0.",
    [
      "V_P − V_O = Bωl²/8 and V_Q − V_O = Bωl²/8 (same polarity).",
      "V_P − V_Q = (V_P − V_O) − (V_Q − V_O) = 0.",
    ],
    "Between two outer ends of a centrally pivoted rod: PD is ALWAYS zero.",
    "P aur Q dono centre O ke respect mein same potential (Bωl²/8) par hain, toh unke beech difference ZERO hoga!",
    { set: "55-2-2", img: "c12-phy-ch06-q54-rotating-rod-mid", alt: "Metallic rod PQ rotating about its midpoint O in uniform inward magnetic field", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.6)" }
  ),

  // Q55 [2020 • Set 55-2-3] — 1M
  sub(
    55, 1, 2020, "Easy", T_MOT, S_MOT_ROT,
    "A metallic rod PQ of length l is rotated with an angular velocity ω in a magnetic field B⃗ about an axis passing through the mid-point O of the rod and perpendicular to the plane of paper as shown in the figure. What is the potential difference developed between the points O and Q of the rod?",
    "Bωl²/8",
    [
      "Use ε = ½Bωr² with r = OQ = l/2.",
    ],
    "The segment OQ of the rod has length r = l/2 and rotates with angular velocity ω about the fixed axis at O perpendicular to B⃗.\n\nUsing the rotating-rod formula ε = ½Bωr², we substitute r = l/2:\n\n|V_O − V_Q| = ½Bω(l/2)² = Bωl²/8.",
    [
      "r = OQ = l/2.",
      "|V_O − V_Q| = ½Bω(l/2)² = Bωl²/8.",
    ],
    "Half the length ⇒ ¼ of the emf: ½ × ¼ = 1/8 ⇒ Bωl²/8.",
    "OQ ki length l/2 hai, toh formula ½Bωr² mein r = l/2 daalte hi Bωl²/8 mil jata hai!",
    { set: "55-2-3", img: "c12-phy-ch06-q54-rotating-rod-mid", alt: "Metallic rod PQ rotating about its midpoint O in uniform inward magnetic field", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.6)" }
  ),

  // Q56 [2020 • Set 55-3-1] — 1M
  sub(
    56, 1, 2020, "Easy", T_FAR, S_FAR_LAW,
    "Two identical coils, one of copper and the other of aluminium are rotated with the same angular speed in an external magnetic field. In which of the two coils will the induced current be more?",
    "Copper coil",
    [
      "Same geometry and speed ⇒ same induced emf. Compare their resistivities!",
    ],
    "Both coils have identical N, A, B, and ω, so the same emf ε = NBAω sin(ωt) is induced in each.\n\nInduced current is i = ε/R, where R = ρl/A.\n\nSince copper has lower resistivity than aluminium (ρ_Cu < ρ_Al), the copper coil has lower resistance and therefore carries a larger induced current.",
    [
      "ε_Cu = ε_Al (emf is independent of coil material).",
      "ρ_Cu < ρ_Al ⇒ R_Cu < R_Al ⇒ i_Cu > i_Al.",
    ],
    "Lower resistivity (copper) ⇒ lower R ⇒ larger induced current.",
    "Dono mein emf same hoga, par copper ki resistivity aluminium se kam hai — isliye copper coil mein current zyada hoga!",
    { set: "55-3-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.4)" }
  ),

  // Q57 [2020 • Set 55-3-3] — 1M
  sub(
    57, 1, 2020, "Easy", T_GEN, S_GEN,
    "In which orientation of the armature coil of an ac generator relative to the magnetic field, will the induced emf be maximum?",
    "When the plane of the coil is parallel to the magnetic field (area vector normal is perpendicular to B⃗).",
    [
      "Remember ε = NBAω sin θ peaks at θ = 90° (angle between normal and B⃗).",
    ],
    "The induced emf in a rotating armature coil is ε = NBAω sin(ωt), where θ = ωt is the angle between the area vector (normal) and B⃗.\n\nIt reaches its maximum value ε_max = NBAω when sin θ = 1, i.e., θ = 90°.\n\nAt this instant, the plane of the coil is parallel to the magnetic field B⃗ (flux is zero, while rate of change of flux is maximum).",
    [
      "ε = NBAω sin θ is maximum at θ = 90°.",
      "Normal ⊥ B⃗ means plane of the coil ∥ B⃗.",
    ],
    "Zero flux = maximum emf (plane parallel to B⃗).",
    "Jab coil ka plane B⃗ ke parallel hoga (flux = 0), tab rate of change of flux maximum hoga — isliye emf maximum!",
    { set: "55-3-3", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.8)" }
  ),

  // Q58 [2020 • Set 55-5-1] — 1M
  sub(
    58, 1, 2020, "Easy", T_IND, S_SELF,
    "Plot a graph showing variation of induced e.m.f. with the rate of change of current flowing through a coil.\nOR\nA series combination of an inductor (L), capacitor (C) and a resistor (R) is connected across an ac source of emf of peak value E₀ and angular frequency (ω). Plot a graph to show variation of impedance of the circuit with angular frequency (ω).",
    "Main: Straight line through the origin with slope L (|ε| = L dI/dt).\nOR: U-shaped curve of Z vs ω with minimum value Z_min = R at resonant frequency ω₀ = 1/√(LC).",
    [
      "Main: |ε| = L(dI/dt) is linear.",
      "OR: Z = √[R² + (ωL − 1/ωC)²] reaches minimum R at ω₀ = 1/√(LC).",
    ],
    "Main: For an inductor, |ε| = L(dI/dt), which gives a straight line passing through the origin with constant slope equal to self-inductance L.\n\nOR: For a series LCR circuit, impedance is Z = √[R² + (ωL − 1/ωC)²].\n\nAs ω → 0 or ω → ∞, Z → ∞; at resonance ω₀ = 1/√(LC), X_L = X_C so Z reaches its minimum value R. The Z–ω graph is therefore U-shaped with its dip at ω₀.",
    [
      "Main: Straight line through origin with slope L.",
      "OR: U-shaped curve touching Z = R at ω = ω₀ = 1/√(LC).",
    ],
    "Inductor |ε| vs dI/dt = line; LCR Z vs ω = U-curve dipping at ω₀.",
    "Main mein straight line through origin (slope L). OR mein U-shaped Z vs ω curve jiska minimum R hota hai ω₀ par.",
    { set: "55-5-1", img: "c12-phy-ch06-inductor-graphs-sol", answerOnlyDiagram: true, alt: "Graphs of |ε| vs dI/dt for inductor and related characteristics", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7) & Ch. 7" }
  ),

  // Q59 [2017] — 1M
  sub(
    59, 2017 === 2017 ? 1 : 1, 2017, "Easy", T_FLUX, S_FLUX,
    "A long straight current carrying wire passes normally through the centre of circular loop. If the current through the wire increases, will there be an induced emf in the loop? Justify.",
    "No induced emf is produced because the magnetic flux linked with the loop is always zero.",
    [
      "What is the direction of the wire's circular magnetic field lines relative to the loop plane?",
    ],
    "The magnetic field lines due to a long straight current-carrying wire form concentric circles lying completely in the plane of the circular loop.\n\nHence B⃗ is everywhere perpendicular to the area vector n̂ (normal) of the loop, so Φ = ∫ B⃗·n̂ dA = 0 at all times.\n\nEven when the current increases, Φ stays zero, so ε = −dΦ/dt = 0.",
    [
      "Circular field lines of the wire lie in the plane of the loop (B⃗ ⊥ n̂).",
      "Φ = 0 at all times ⇒ dΦ/dt = 0 ⇒ ε = 0.",
    ],
    "Wire normal to loop centre ⇒ field lines graze loop surface ⇒ zero flux always.",
    "Straight wire ki magnetic field lines loop ke plane mein hi ghoomti hain, use pierce nahi karti — isliye flux zero aur emf bhi zero!",
    { ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.3 & 6.4)" }
  ),

  // Q60 [2017] — 1M
  sub(
    60, 1, 2017, "Medium", T_LENZ, S_LENZ_DIR,
    "Predict the polarity of the capacitor in the situation described below: two bar magnets approach a circular loop containing capacitor plates A (upper) and B (lower) — left magnet with N-pole moving right toward loop, right magnet with S-pole moving left toward loop.",
    "Plate A is positive and plate B is negative.",
    [
      "Left face opposes approaching N-pole (becomes N-pole ⇒ anticlockwise from left).",
      "Right face opposes approaching S-pole (becomes S-pole ⇒ clockwise from right).",
    ],
    "As the left magnet pushes its N-pole toward the loop, the left face becomes an N-pole to repel it (anticlockwise current seen from the left).\n\nSimultaneously, the right magnet pushes its S-pole toward the loop, so the right face becomes an S-pole to repel it (clockwise current seen from the right — the exact same direction in the wire!).\n\nConventional induced current therefore arrives at plate A and leaves from plate B, making plate A positive (+) and plate B negative (−).",
    [
      "Left N approaching ⇒ left face becomes N (anticlockwise from left).",
      "Right S approaching ⇒ right face becomes S (clockwise from right, reinforcing the same loop current).",
      "Current enters plate A ⇒ A is positive (+), B is negative (−).",
    ],
    "Follow where conventional induced current arrives — that plate becomes positive (+).",
    "Jis plate par conventional induced current aake jama hota hai (A), woh positive (+) banti hai aur doosri (B) negative (−)!",
    { img: "c12-phy-ch06-q60-cap-two-magnets", alt: "Two bar magnets approaching a circular metallic loop connected across capacitor plates A and B", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.5)" }
  ),

  // Q61 [2017] — 1M
  sub(
    61, 1, 2017, "Easy", T_LENZ, S_LENZ_DIR,
    "What is the direction of induced currents in metal rings 1 and 2 when current I in the wire is increasing steadily?",
    "Clockwise in ring 1 and anticlockwise in ring 2.",
    [
      "Use right-hand thumb rule for the field above (ring 1) and below (ring 2) the wire carrying rightward current I.",
    ],
    "By the right-hand thumb rule for a rightward current I, the magnetic field points out of the page at ring 1 (above the wire) and into the page at ring 2 (below the wire).\n\nAs I increases steadily, outward flux increases in ring 1 and inward flux increases in ring 2.\n\nBy Lenz's law, ring 1 produces an inward field (clockwise current) and ring 2 produces an outward field (anticlockwise current).",
    [
      "Ring 1 (above wire): outward field increasing ⇒ induced current creates inward field ⇒ clockwise.",
      "Ring 2 (below wire): inward field increasing ⇒ induced current creates outward field ⇒ anticlockwise.",
    ],
    "Always opposite directions on opposite sides of the wire!",
    "Right-hand thumb rule se: upar (ring 1) dot field badh raha hai ⇒ clockwise; neeche (ring 2) cross field badh raha hai ⇒ anticlockwise!",
    { img: "c12-phy-ch06-q61-wire-two-rings", alt: "Straight wire carrying increasing current I with metal ring 1 above and ring 2 below", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.5)" }
  ),

  // Q62 [2014] — 1M
  sub(
    62, 1, 2014, "Easy", T_LINK, S_EDDY,
    "Two spherical bobs, one metallic and the other of glass, of the same size are allowed to fall freely from the same height above the ground. Which of the two would reach earlier and why?",
    "The glass bob reaches the ground earlier because eddy currents induced in the metallic bob retard its fall.",
    [
      "Glass is an insulator; metal is a conductor moving through Earth's magnetic field.",
    ],
    "As the metallic bob falls through the Earth's magnetic field, eddy currents are induced in it.\n\nBy Lenz's law, these eddy currents oppose its motion and exert a small upward retarding force.\n\nThe glass bob is a non-conductor, so no eddy currents form in it and it falls freely with full acceleration g.\n\nHence the glass bob reaches the ground earlier.",
    [
      "Metallic bob: conductor ⇒ eddy currents oppose motion (retarded).",
      "Glass bob: insulator ⇒ no eddy currents ⇒ free fall at g ⇒ reaches earlier.",
    ],
    "Conductor falling in Earth's field is slightly slowed by eddy currents.",
    "Glass insulator hai, usmein eddy currents nahi bante — isliye glass bob pehle zameen par pahunchega!",
    { ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.5)" }
  ),

  // Q63 [2014] — 1M
  sub(
    63, 1, 2014, "Easy", T_LENZ, S_LENZ_DIR,
    "A conducting loop is held below a current carrying wire PQ as shown. Predict the direction of the induced current in the loop when the current in the wire is constantly increasing.",
    "Anticlockwise (for rightward current in wire PQ, inward flux increases below it so loop creates outward field).",
    [
      "Use the right-hand thumb rule below wire PQ, then oppose the increasing flux by Lenz's law.",
    ],
    "Below a straight wire PQ carrying rightward current I, the magnetic field points into the plane of the paper.\n\nAs the current increases constantly, the inward magnetic flux through the loop below the wire increases.\n\nBy Lenz's law, the induced current must generate an outward magnetic field to oppose this increase, which corresponds to an anticlockwise current.\n\n(Note: The source PDF mistakenly pasted a lens ray diagram here; the clean wire-and-loop diagram is provided.)",
    [
      "Field below rightward wire PQ points into the page.",
      "Increasing I ⇒ increasing inward flux through loop.",
      "Lenz's law opposes increase ⇒ outward field ⇒ anticlockwise current.",
    ],
    "Increasing inward flux ⇒ anticlockwise induced current.",
    "Wire ke neeche inward (×) flux badh raha hai, toh usko oppose karne ke liye loop mein anticlockwise current bahega.",
    { img: "c12-phy-ch06-q63-loop-below-wire", alt: "Conducting loop held below straight wire PQ carrying increasing current I", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.5)" }
  ),

  // Q64 [2013] — 1M
  sub(
    64, 1, 2013, "Easy", T_LENZ, S_LENZ_DIR,
    "Give the direction in which the induced current flows in the coil mounted on an insulating stand when a bar magnet is quickly moved along the axis of the coil from one side to the other as shown in the figure.",
    "Anticlockwise while the magnet approaches and clockwise while it recedes (reverses direction as it crosses the coil).",
    [
      "Apply Lenz's law separately for approach (increasing flux) and recession (decreasing flux).",
    ],
    "As the bar magnet moves toward the coil along its axis, the magnetic flux increases.\n\nBy Lenz's law, the near face of the coil becomes a like pole (e.g., N facing approaching N) to repel it — anticlockwise as seen from the magnet's side.\n\nOnce the magnet crosses and recedes on the other side, flux decreases, so the induced current reverses to create an unlike pole (clockwise from the same viewing side) to attract the receding magnet.",
    [
      "During approach: flux increases ⇒ opposing like pole (anticlockwise).",
      "During recession: flux decreases ⇒ attracting unlike pole (clockwise).",
    ],
    "Moving through a coil always flips current direction halfway.",
    "Magnet paas aate waqt anticlockwise (repel) aur door jaate waqt clockwise (attract) — direction beech mein reverse ho jati hai!",
    { ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.5)" }
  ),

  // Q65 [2012] — 1M
  sub(
    65, 1, 2012, "Easy", T_IND, S_SELF,
    "Define self-inductance of a coil. Write its S.I. units.",
    "Self-inductance L is the magnetic flux linkage per unit current flowing through the coil (L = NΦ/I). SI unit: henry (H).",
    [
      "Define from NΦ = LI or ε = −L(dI/dt).",
    ],
    "The self-inductance (L) of a coil is defined as the magnetic flux linkage produced in the coil per unit current flowing through it: L = NΦ/I.\n\nEquivalently, it is numerically equal to the back-emf induced in the coil when current changes at 1 A s⁻¹ (ε = −L dI/dt).\n\nIts SI unit is the henry (H), where 1 H = 1 Wb A⁻¹ = 1 V s A⁻¹.",
    [
      "L = NΦ/I (flux linkage per unit current).",
      "SI unit: henry (H) = Wb A⁻¹ = V s A⁻¹.",
    ],
    "1 H = 1 Wb/A = 1 V·s/A.",
    "Self-inductance = unit current par flux linkage (L = NΦ/I), aur SI unit hai henry (H).",
    { ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q66 [2012] — 1M
  sub(
    66, 1, 2012, "Easy", T_LENZ, S_LENZ_DIR,
    "A bar magnet is moved in the direction indicated by the arrow between two coils PQ and CD. Predict the directions of induced current in each coil.",
    "The induced currents flow in opposite senses so that the coil being approached repels the magnet (like pole) and the coil being left behind attracts it (unlike pole).",
    [
      "Apply Lenz's law at both coil PQ (magnet receding) and coil CD (magnet approaching).",
    ],
    "As the bar magnet moves from coil PQ toward coil CD:\n\nAt coil CD (approached), flux increases, so by Lenz's law the near face becomes a like pole to repel the approaching magnet.\n\nAt coil PQ (receded from), flux decreases, so its near face becomes an unlike pole to attract the receding magnet.\n\nHence the two induced currents circulate in opposite senses.\n\n(Note: The source PDF mistakenly pasted an I–V curve here; the clean two-coil diagram is provided.)",
    [
      "Coil CD (approached): like pole formed to repel the magnet.",
      "Coil PQ (receded): unlike pole formed to attract the magnet.",
    ],
    "Magnet moving between two coils: left attracts, right repels.",
    "Jis coil ke paas magnet ja raha hai woh repel karega, aur jis se door ja raha hai woh attract karega!",
    { img: "c12-phy-ch06-q66-magnet-two-coils", alt: "Bar magnet moving between coils PQ and CD with resistors", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.5)" }
  ),

  // Q67 [2012] — 1M
  sub(
    67, 1, 2012, "Easy", T_LENZ, S_LENZ_DIR,
    "Predict the directions of induced currents in metal rings 1 and 2 lying in the same plane where current I in the wire is increasing steadily.",
    "Clockwise in ring 1 and anticlockwise in ring 2.",
    [
      "Same geometry as Q61: apply right-hand thumb rule above and below the wire.",
    ],
    "By the right-hand thumb rule, rightward current I produces an outward magnetic field at ring 1 (above the wire) and an inward magnetic field at ring 2 (below the wire).\n\nSince I increases steadily, Lenz's law induces a clockwise current in ring 1 (to create an opposing inward field) and an anticlockwise current in ring 2 (to create an opposing outward field).",
    [
      "Ring 1 (above): outward flux increasing ⇒ clockwise.",
      "Ring 2 (below): inward flux increasing ⇒ anticlockwise.",
    ],
    "Opposite sides of a straight wire always get opposite induced current directions.",
    "Ring 1 mein dot field badh raha hai ⇒ clockwise; Ring 2 mein cross field badh raha hai ⇒ anticlockwise.",
    { img: "c12-phy-ch06-q61-wire-two-rings", alt: "Straight wire carrying increasing current I with metal rings 1 and 2", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.5)" }
  ),

  // Q68 [2012] — 1M
  sub(
    68, 1, 2012, "Easy", T_LENZ, S_LENZ_DIR,
    "A closed loop (PQRS) of wire is moved into a uniform magnetic field at right angles to the plane of the paper as shown in the figure. Predict the direction of the induced current in the loop.",
    "Anticlockwise (along P → S → R → Q → P).",
    [
      "Inward flux through the loop is increasing as it enters the × region.",
    ],
    "As loop PQRS moves leftward into the uniform inward (×) magnetic field, the area inside the field grows, increasing inward flux.\n\nBy Lenz's law, the induced current must produce an outward magnetic field to oppose this increase.\n\nBy the right-hand curl rule, the current flows anticlockwise, i.e., along P → S → R → Q → P.",
    [
      "Loop enters × field ⇒ inward flux increases.",
      "Lenz's law requires outward induced field ⇒ anticlockwise current (P → S → R → Q → P).",
    ],
    "Entering × field ⇒ anticlockwise. Leaving × field ⇒ clockwise.",
    "Loop cross (×) field mein enter kar raha hai toh inward flux badh raha hai ⇒ oppose karne ke liye anticlockwise current (P → S → R → Q → P).",
    { img: "c12-phy-ch06-q68-loop-entering-b", alt: "Closed rectangular loop PQRS entering a uniform inward magnetic field", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.5)" }
  ),

  // Q69 [2012] — 1M
  sub(
    69, 1, 2012, "Easy", T_LENZ, S_LENZ_DIR,
    "Predict the direction of induced current in a metal ring when the ring is moved towards a straight conductor with constant speed v. The conductor is carrying current I in the direction shown in the figure.",
    "Clockwise (as viewed from above the plane of the page, opposing increasing outward flux).",
    [
      "Ring moves closer to the wire carrying rightward current I — outward (•) flux increases as 1/r.",
    ],
    "The metal ring lies above a straight wire carrying rightward current I, where the magnetic field points out of the page (•) and varies as 1/r.\n\nAs the ring moves downward toward the wire, the outward magnetic flux through the ring increases.\n\nBy Lenz's law, the induced current opposes this increase by setting up an inward field (×), so it flows clockwise.",
    [
      "Rightward current I gives outward field (•) above the wire.",
      "Moving closer increases outward flux ⇒ induced current produces inward field ⇒ clockwise.",
    ],
    "Check the side of the wire carefully: thumb right ⇒ fingers curl OUT above the wire, IN below.",
    "Wire ke upar field bahar (•) aa raha hai aur ring paas aane se flux badh raha hai — oppose karne ke liye inward (×) field chahiye, matlab clockwise current!",
    { img: "c12-phy-ch06-q69-ring-toward-wire", alt: "Metal ring moving downward toward a straight wire carrying rightward current I", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.5)" }
  ),

  // Q70 [2011] — 1M
  sub(
    70, 1, 2011, "Medium", T_LENZ, S_LENZ_DIR,
    "Two bar magnets are quickly moved towards a metallic loop connected across a capacitor C as shown in the figure. Predict the polarity of the capacitor.",
    "The plate into which conventional induced current flows (upper plate A) becomes positive and the other (lower plate B) becomes negative.",
    [
      "Apply Lenz's law to both approaching poles (left N, right S).",
    ],
    "As both bar magnets move rapidly toward the loop (N-pole approaching from the left, S-pole from the right), the magnetic flux through the loop increases rapidly.\n\nBy Lenz's law, the left face becomes an N-pole (anticlockwise from left) and the right face becomes an S-pole (clockwise from right), both driving current in the same sense into the upper plate of capacitor C.\n\nThus the upper plate becomes positively charged (+) and the lower plate becomes negatively charged (−).",
    [
      "Left N approaching ⇒ left face becomes N (repels magnet).",
      "Right S approaching ⇒ right face becomes S (repels magnet).",
      "Both push conventional current into the same capacitor plate ⇒ positive plate; opposite plate is negative.",
    ],
    "Follow the arrow of induced current straight onto the capacitor plate — that plate gets + charge.",
    "Lenz's law se jo current capacitor ki jis plate par aake girta hai woh positive (+) aur doosri negative (−) ho jati hai.",
    { img: "c12-phy-ch06-q60-cap-two-magnets", alt: "Two bar magnets approaching a metallic loop connected across capacitor C", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.5)" }
  ),

  // Q71 [2010] — 1M
  sub(
    71, 1, 2010, "Easy", T_IND, S_SELF,
    "A plot of magnetic flux (φ) versus current (I) is shown in the figure for two inductors A and B. Which of the two has larger value of self-inductance?",
    "Inductor A (steeper slope).",
    [
      "Recall φ = LI, so slope of the φ–I graph equals L.",
    ],
    "Since magnetic flux linked with an inductor is φ = LI, the slope of a φ-versus-I straight line equals the self-inductance L = φ/I.\n\nFrom the graph, line A has a greater slope than line B, so L_A > L_B.\n\nHence inductor A has the larger self-inductance.",
    [
      "φ = LI ⇒ slope = L.",
      "Line A is steeper than B ⇒ L_A > L_B.",
    ],
    "Steeper line on φ–I graph = larger L.",
    "φ = LI matlab slope hi L hai. A zyada steep hai toh L_A > L_B!",
    { img: "c12-phy-ch06-q71-phi-vs-i", alt: "Magnetic flux φ versus current I graph for inductors A and B", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q72 [2008] — 1M
  sub(
    72, 1, 2008, "Easy", T_IND, S_SELF,
    "When current in a coil changes with time, how is the back emf induced in the coil related to it?",
    "ε_back = −L(dI/dt), directly proportional to the rate of change of current and opposing the change.",
    [
      "Combine Faraday's law and Φ = LI.",
    ],
    "When current I in a coil changes with time, the flux linkage Φ = LI changes, inducing a back emf given by ε_back = −L(dI/dt).\n\nThus the back emf is directly proportional to the rate of change of current, and the negative sign indicates (by Lenz's law) that it opposes the change in current.",
    [
      "ε_back = −L(dI/dt).",
      "Proportional to dI/dt; negative sign shows opposition (Lenz's law).",
    ],
    "Back emf opposes growth AND decay of current.",
    "Back emf current ke badalne ki speed (dI/dt) ke proportional hota hai: ε = −L(dI/dt).",
    { ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q73 [2003] — 1M
  sub(
    73, 1, 2003, "Easy", T_FLUX, S_FLUX,
    "Write S.I. unit of magnetic flux. Is it a scalar or a vector quantity?",
    "SI unit: weber (Wb). It is a scalar quantity.",
    [
      "Φ = ∫ B⃗·dS⃗ is a dot product.",
    ],
    "The SI unit of magnetic flux is the weber (Wb), where 1 Wb = 1 T·m² = 1 V·s.\n\nSince magnetic flux is defined as the dot product Φ = ∫ B⃗·dS⃗, it is a scalar quantity.",
    [
      "SI unit: weber (Wb) = T·m².",
      "Defined by dot product ⇒ scalar quantity.",
    ],
    "Weber (Wb) = T·m²; dot product ⇒ always scalar.",
    "Magnetic flux ki SI unit weber (Wb) hai, aur ye dot product hai isliye scalar quantity hai.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.3)" }
  ),

  // Q74 [2026 • Set 55-5-1] — 2M
  sub(
    74, 2, 2026, "Medium", T_GEN, S_GEN,
    "A plane circular coil is rotated about its vertical diameter with a constant angular speed ω in a uniform horizontal magnetic field. Initially the plane of the coil is parallel to the magnetic field. Draw plots showing the variation of the following physical quantities as the function of ωt, where t represents time elapsed:\n(a) Magnetic flux φ linked with the coil, and\n(b) emf induced in the coil.",
    "(a) φ = −NBA sin(ωt) (starts at 0, dips to −NBA at π/2, 0 at π, +NBA at 3π/2, 0 at 2π).\n(b) ε = NBAω cos(ωt) (starts at +NBAω at 0, 0 at π/2, −NBAω at π, 0 at 3π/2, +NBAω at 2π).",
    [
      "Initially plane ∥ B⃗ ⇒ normal ⊥ B⃗ ⇒ θ(0) = π/2.",
    ],
    "Since the plane of the coil is initially parallel to B⃗, its normal makes angle θ(t) = ωt + π/2 with B⃗.\n\n(a) Magnetic flux: φ = NBA cos(ωt + π/2) = −NBA sin(ωt). The plot is a negative sine wave starting at 0, reaching −NBA at ωt = π/2, 0 at π, +NBA at 3π/2, and 0 at 2π.\n\n(b) Induced emf: ε = −dφ/dt = NBAω cos(ωt). The plot is a cosine wave starting at +NBAω at ωt = 0, crossing 0 at π/2, −NBAω at π, 0 at 3π/2, and +NBAω at 2π.",
    [
      "θ(t) = ωt + π/2 because plane is initially parallel to B⃗.",
      "(a) φ(t) = NBA cos(ωt + π/2) = −NBA sin(ωt).",
      "(b) ε(t) = −dφ/dt = NBAω cos(ωt), 90° out of phase with φ.",
    ],
    "Starts parallel to B⃗ ⇒ φ starts at ZERO (sine), ε starts at MAX (cosine).",
    "Coil shuru mein field ke parallel hai toh flux zero se start hoga (−NBA sin ωt) aur emf max se start hoga (NBAω cos ωt).",
    { set: "55-5-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.8)" }
  ),

  // Q75 [2026 • Set 55-5-2] — 2M
  sub(
    75, 2, 2026, "Easy", T_GEN, S_GEN,
    "A square loop of side 10 cm, free to rotate about a vertical axis coinciding with its one arm, is initially held perpendicular to a uniform horizontal magnetic field of 0.2 T. If it is rotated at the uniform speed of 60 rpm, find the emf induced in the loop.",
    "Peak emf ε₀ = 0.004π V ≈ 1.26 × 10⁻² V = 12.6 mV (instantaneous ε = ε₀ sin(2πt)).",
    [
      "Convert 60 rpm = 1 rev/s ⇒ ω = 2π rad/s.",
    ],
    "Given side L = 10 cm = 0.10 m (so A = 0.01 m²), N = 1, B = 0.2 T, and speed = 60 rpm = 60/60 = 1 rev/s ⇒ ω = 2π rad/s.\n\nSince the coil starts perpendicular to B⃗, θ = ωt and ε = NBAω sin(ωt).\n\nPeak emf: ε₀ = NBAω = (1)(0.2)(0.01)(2π) = 0.004π V ≈ 1.26 × 10⁻² V = 12.6 mV.",
    [
      "A = (0.10)² = 0.01 m²; ω = 2π(60/60) = 2π rad/s.",
      "ε₀ = NBAω = (1)(0.2)(0.01)(2π) ≈ 12.6 mV.",
      "Instantaneous emf: ε = 12.6 sin(2πt) mV.",
    ],
    "60 rpm = 1 rev/s = 2π rad/s.",
    "60 rpm = 1 rev/s ⇒ ω = 2π. Peak emf ε₀ = NBAω = 0.004π ≈ 12.6 mV!",
    { set: "55-5-2", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.8)" }
  ),

  // Q76 [2026 • Set 55-5-3] — 2M
  sub(
    76, 2, 2026, "Easy", T_LENZ, S_LENZ_DIR,
    "A light copper ring is freely suspended by a light string. A bar magnet is held horizontally with its length along the axis of the ring. The magnet is moved towards the ring with its N pole facing the loop. What will happen to the ring and its position? Explain.",
    "The ring is repelled and swings away from the approaching magnet because its near face becomes a north pole (Lenz's law).",
    [
      "Approaching N-pole creates an N-pole on the near face of the closed copper ring.",
    ],
    "As the north pole of the bar magnet moves toward the freely suspended copper ring, the magnetic flux linked with the ring increases.\n\nBy Faraday's law, an emf and current are induced in the closed ring.\n\nBy Lenz's law, the induced current flows so as to oppose the approaching N-pole — making the near face of the ring a north pole.\n\nSince like poles repel, the ring is pushed and swings away from the magnet.",
    [
      "Flux through ring increases as N-pole approaches.",
      "Induced current makes near face an N-pole (Lenz's law).",
      "Like poles (N–N) repel ⇒ ring swings away from the magnet.",
    ],
    "Approach ⇒ repel (swings away); withdraw ⇒ attract (swings toward).",
    "N-pole paas aane par ring ka near face bhi N-pole ban jata hai — repulsion se ring door jhool jayegi!",
    { set: "55-5-3", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.5)" }
  ),

  // Q77 [2023 • Set 55-5-1] — 2M
  sub(
    77, 2, 2023, "Easy", T_IND, S_MUTUAL,
    "Two coils C₁ and C₂ are placed close to each other. The magnetic flux φ₂ linked with the coil C₂ varies with the current I₁ flowing in coil C₁, as shown in the figure. Find:\n(i) the mutual inductance of the arrangement, and\n(ii) the rate of change of current (dI₁/dt) that will induce an emf of 100 V in coil C₂.",
    "(i) M = 2.5 H (slope = 15 Wb / 6 A; note PDF text read 4/2 = 2 H).\n(ii) dI₁/dt = 40 A s⁻¹ (for M = 2.5 H; 50 A s⁻¹ for M = 2 H).",
    [
      "Mutual inductance M is the slope of the φ₂–I₁ graph.",
      "Use |ε₂| = M|dI₁/dt|.",
    ],
    "(i) From φ₂ = MI₁, mutual inductance M is the slope of the φ₂–I₁ straight line through the origin.\n\nReading the exact plotted line passing through (0, 0) and (6 A, 15 Wb): M = 15/6 = 2.5 H. (Some compiled notes read 4 Wb at 2 A, giving M = 2 H.)\n\n(ii) From |ε₂| = M|dI₁/dt|, for |ε₂| = 100 V:\n\ndI₁/dt = 100/2.5 = 40 A s⁻¹ (or 50 A s⁻¹ if M = 2 H).",
    [
      "(i) M = slope = Δφ₂/ΔI₁ = 15/6 = 2.5 H (check printed graph tick).",
      "(ii) dI₁/dt = ε₂/M = 100/2.5 = 40 A s⁻¹.",
    ],
    "Always read the clearest grid intersection on φ₂ vs I₁ graph!",
    "φ₂–I₁ graph ka slope hi M hota hai. (6, 15) se M = 2.5 H aur dI₁/dt = 100/2.5 = 40 A/s!",
    { set: "55-5-1", img: "c12-phy-ch06-q77-phi2-vs-i1", alt: "Graph of magnetic flux φ₂ (Wb) versus current I₁ (A)", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q78 [2021] — 2M
  sub(
    78, 2, 2021, "Easy", T_MOT, S_MOT_ROT,
    "Two identical circular discs, one of copper and another of aluminium, are rotated about their geometrical axes with same angular speed in the same magnetic field acting perpendicular to their planes. Compare the (i) induced emf, and (ii) induced current produced in discs between its centre and edge. Justify your answers.",
    "(i) Same induced emf in both discs (ε_Cu = ε_Al = ½BωR²).\n(ii) Larger induced current in the copper disc (I_Cu > I_Al) since copper has lower resistivity.",
    [
      "Compare ½BωR² and I = ε/R.",
    ],
    "(i) Induced emf: Between centre and edge of a rotating disc of radius R, ε = ½BωR². Since both discs have the same B, ω, and R, ε_Cu = ε_Al (independent of material).\n\n(ii) Induced current: I = ε/R_disc, where R_disc ∝ ρ (resistivity). Because ρ_Cu < ρ_Al, we have R_Cu < R_Al, so I_Cu > I_Al.",
    [
      "(i) ε = ½BωR² depends only on B, ω, R ⇒ ε_Cu = ε_Al.",
      "(ii) ρ_Cu < ρ_Al ⇒ R_Cu < R_Al ⇒ I_Cu > I_Al.",
    ],
    "Same geometry + same motion ⇒ same ε; lower ρ ⇒ larger I.",
    "Dono discs mein emf same (½BωR²) hoga, par copper ki resistivity kam hone se usmein current zyada hoga!",
    { ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.6)" }
  ),

  // Q79 [2020 • Set 55-3-1] — 2M
  sub(
    79, 2, 2020, "Medium", T_IND, S_MUTUAL,
    "Two coplanar and concentric coils 1 and 2 have respectively the number of turns N₁ and N₂ and radii r₁ and r₂ (r₂ ≫ r₁). Deduce the expression for mutual inductance of this system.",
    "M = μ₀N₁N₂πr₁² / (2r₂)",
    [
      "Always pass current I through the LARGER coil (radius r₂) so its central field is uniform across the smaller coil.",
    ],
    "Pass a current I through the outer (larger) coil 2 of radius r₂ and N₂ turns.\n\nThe magnetic field at the common centre is B₂ = μ₀N₂I/(2r₂).\n\nBecause r₂ ≫ r₁, this field is uniform over the entire area A₁ = πr₁² of the smaller inner coil 1 (N₁ turns).\n\nTotal flux linkage with coil 1: Φ₁ = N₁B₂A₁ = [μ₀N₁N₂πr₁²/(2r₂)]I.\n\nBy definition Φ₁ = MI, so M = μ₀N₁N₂πr₁² / (2r₂).",
    [
      "Pass current I in outer coil 2 ⇒ B₂ = μ₀N₂I/(2r₂) at centre.",
      "Flux linkage with inner coil 1: Φ₁ = N₁B₂(πr₁²) = (μ₀N₁N₂πr₁² / 2r₂)I.",
      "M = Φ₁/I = μ₀N₁N₂πr₁² / (2r₂).",
    ],
    "B of BIG coil × Area of SMALL coil = M!",
    "Hamesha current bade coil (r₂) mein bhejo aur flux chhote coil (πr₁²) mein nikalo: M = μ₀N₁N₂πr₁²/(2r₂).",
    { set: "55-3-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q80 [2020 • Set 55-3-2] — 2M
  sub(
    80, 2, 2020, "Easy", T_IND, S_ENERGY,
    "The energy stored in a solenoid of inductance L is U. The number of turns per unit length of the solenoid is doubled. Keeping the current and all other factors same, find (a) change in inductance of the solenoid, and (b) the final energy stored in the inductor.",
    "(a) New inductance L′ = 4L (increase ΔL = 3L).\n(b) Final energy U′ = 4U.",
    [
      "Use L = μ₀n²Al and U = ½LI².",
    ],
    "(a) For a long solenoid, L = μ₀n²Al. When turn density n is doubled (n → 2n) with A and l constant, L′ = μ₀(2n)²Al = 4μ₀n²Al = 4L.\n\nThus the increase in inductance is ΔL = L′ − L = 3L.\n\n(b) Magnetic energy stored is U = ½LI². At constant current I, U′ = ½L′I² = ½(4L)I² = 4U.",
    [
      "n → 2n ⇒ L′ = 4L ⇒ ΔL = 3L.",
      "U = ½LI² ⇒ U′ = 4U (constant I).",
    ],
    "Read carefully: 'change' in inductance is ΔL = 3L (new value L′ = 4L).",
    "n double karne se L 4 guna (increase ΔL = 3L) aur stored energy U bhi 4U ho jayegi!",
    { set: "55-3-2", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q81 [2020 • Set 55-3-3] — 2M
  sub(
    81, 2, 2020, "Easy", T_IND, S_SELF,
    "(a) Define the SI unit of self-inductance.\n(b) The self-inductance of a solenoid is L. If the number of turns per unit length in it is doubled and the area of cross-section is halved, find the new inductance of the solenoid.",
    "(a) 1 henry (H): self-inductance when 1 V emf is induced by current changing at 1 A s⁻¹.\n(b) L′ = 2L.",
    [
      "Substitute n → 2n and A → A/2 into L = μ₀n²Al.",
    ],
    "(a) The SI unit of self-inductance is the henry (H). A coil has self-inductance 1 henry if an emf of 1 volt is induced in it when current through it changes at the rate of 1 ampere per second (1 H = 1 V s A⁻¹).\n\n(b) Using L = μ₀n²Al, replace n → 2n and A → A/2:\n\nL′ = μ₀(2n)²(A/2)l = 2μ₀n²Al = 2L.",
    [
      "(a) 1 H = 1 V / (1 A s⁻¹) = 1 V s A⁻¹.",
      "(b) L′ = μ₀(2n)²(A/2)l = 2L.",
    ],
    "Factor = 2² × ½ = 2 ⇒ L′ = 2L.",
    "n double (×4) aur area aadha (×½) ⇒ net inductance 4 × ½ = 2L!",
    { set: "55-3-3", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q82 [2019 • Set 55-3-1] — 2M
  sub(
    82, 2, 2019, "Medium", T_IND, S_SELF,
    "A 0.5 m long solenoid of 10 turns/cm has area of cross-section 1 cm². Calculate the voltage induced across its ends if the current in the solenoid is changed from 1 A to 2 A in 0.1 s.\nOR\nA small flat search coil of area 5 cm² with 140 closely wound turns is placed between the poles of a powerful magnet producing magnetic field 0.09 T and then quickly removed out of the field region. Calculate\n(a) change of magnetic flux through the coil, and\n(b) emf induced in the coil.",
    "Main: L ≈ 6.28 × 10⁻⁵ H, |ε| ≈ 6.28 × 10⁻⁴ V (0.628 mV).\nOR: (a) NΔφ = 6.3 × 10⁻³ Wb; (b) ε = 6.3 × 10⁻³ / Δt V (0.063 V if Δt = 0.1 s).",
    [
      "Main: Convert 10 turns/cm = 1000 turns/m, 1 cm² = 10⁻⁴ m².",
      "OR: ΔΦ = NBA = 140 × 0.09 × 5 × 10⁻⁴ Wb.",
    ],
    "Main: Here l = 0.5 m, n = 10 turns/cm = 1000 turns/m, A = 1 cm² = 10⁻⁴ m², so L = μ₀n²Al = (4π × 10⁻⁷)(10⁶)(10⁻⁴)(0.5) = 2π × 10⁻⁵ H ≈ 62.8 μH.\n\nWith ΔI/Δt = (2 − 1)/0.1 = 10 A/s, |ε| = L(ΔI/Δt) = 2π × 10⁻⁴ V ≈ 0.628 mV.\n\nOR: For the search coil, N = 140, A = 5 × 10⁻⁴ m², B = 0.09 T.\n\n(a) Total change in flux linkage: NΔφ = NBA = (140)(0.09)(5 × 10⁻⁴) = 6.3 × 10⁻³ Wb.\n\n(b) Induced emf: ε = NΔφ/Δt = 6.3 × 10⁻³/Δt V (since Δt is not printed; e.g., 0.063 V for Δt = 0.1 s).",
    [
      "Main: L = μ₀n²Al = 2π × 10⁻⁵ H; |ε| = L(1/0.1) = 6.28 × 10⁻⁴ V.",
      "OR: NΔφ = 140 × 0.09 × 5 × 10⁻⁴ = 6.3 × 10⁻³ Wb; ε = NΔφ/Δt.",
    ],
    "In search-coil questions lacking Δt, write ε = NΔφ/Δt clearly.",
    "Main mein L = μ₀n²Al = 62.8 μH ⇒ ε = 0.628 mV. OR mein ΔΦ = 6.3 × 10⁻³ Wb.",
    { set: "55-3-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.4 & 6.7)" }
  ),

  // Q83 [2013] — 2M
  sub(
    83, 2, 2013, "Easy", T_MOT, S_MOT_EARTH,
    "State Lenz's Law.\nA metallic rod held horizontally along east–west direction, is allowed to fall under gravity. Will there be an emf induced at its ends? Justify your answer.",
    "Yes, an emf ε = B_Hvl is induced because the falling east–west rod cuts the horizontal component (B_H) of Earth's magnetic field.",
    [
      "Horizontal component B_H points south-to-north — perpendicular to both east–west rod and downward velocity!",
    ],
    "Lenz's law states that the direction of the induced current (or emf) is always such that it opposes the change in magnetic flux that produces it.\n\nWhen a metallic rod held horizontally along east–west falls vertically downward, its velocity v⃗ is perpendicular to Earth's horizontal magnetic field B_H (south–north).\n\nTherefore v⃗ × B_H points along the length of the rod (east–west), inducing a motional emf ε = B_Hvl across its ends. (The vertical component B_V is parallel to v⃗ and contributes nothing.)",
    [
      "State Lenz's law clearly.",
      "Velocity v⃗ (down) ⊥ B_H (north) ⊥ rod length l (east–west).",
      "Yes, induced emf ε = B_Hvl (B_V ∥ v⃗ gives zero contribution).",
    ],
    "Falling E–W rod cuts B_H; falling N–S rod gives ZERO emf.",
    "East–West rod neeche girte waqt Earth ke horizontal component B_H ko perpendicular cut karti hai, isliye emf ε = B_Hvl induce hoga!",
    { ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.5 & 6.6)" }
  ),

  // Q84 [2013] — 2M
  sub(
    84, 2, 2013, "Medium", T_FAR, S_FAR_GRAPH,
    "Figure shows a bar magnet M falling under gravity through an air cored coil C. Plot a graph showing variation of induced e.m.f. (E) with time (t). What does the area enclosed by the E–t curve depict?",
    "A bipolar pulse: positive lobe during entry, zero at centre, then a taller and narrower negative lobe during exit (equal areas). Area enclosed ∫E dt = −ΔΦ (change in magnetic flux linkage = qR).",
    [
      "The magnet accelerates under gravity, so it exits FASTER than it enters.",
    ],
    "As bar magnet M falls through coil C, flux first increases (positive emf lobe), reaches a maximum at the centre (dΦ/dt = 0 ⇒ E = 0), and then decreases (negative emf lobe).\n\nBecause the magnet accelerates under gravity, it leaves faster than it enters — so the negative peak is taller and narrower than the positive peak, while both lobes enclose equal areas (since total flux enters from 0 and returns to 0).\n\nArea enclosed by E–t curve: ∫E dt = −∫(dΦ/dt)dt = −ΔΦ, i.e., total change in flux linkage (= qR).\n\n(Note: The source PDF mistakenly pasted a circuit diagram here; the clean falling-magnet diagram is provided.)",
    [
      "Approach: positive lobe; centre: E = 0; exit: taller, narrower negative lobe.",
      "Area ∫E dt = −ΔΦ = qR (equal magnitude for both lobes ⇒ net area = 0).",
    ],
    "Gravity makes the exit spike taller & thinner, with the SAME area!",
    "Magnet neeche girte hue tezi pakad leta hai, toh exit wala negative spike upar wale positive spike se lamba aur patla hoga — par area dono ka same!",
    { img: "c12-phy-ch06-q84-falling-magnet", alt: "Bar magnet M falling vertically through air-cored coil C", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.4)" }
  ),

  // Q85 [2012] — 2M
  sub(
    85, 2, 2012, "Easy", T_FAR, S_FAR_LAW,
    "Two identical loops, one of copper and the other of aluminium, are rotated with the same angular speed in the same magnetic field. Compare (i) the induced emf and (ii) the current produced in the two coils. Justify your answer.",
    "(i) Equal induced emf (ε_Cu = ε_Al).\n(ii) Greater induced current in copper (i_Cu > i_Al).",
    [
      "emf depends on N, B, A, ω; current depends on R ∝ ρ.",
    ],
    "(i) Induced emf: ε = NBAω sin(ωt) depends only on N, B, A, and ω — not on the material. Since both loops are identical and rotate at the same speed in the same field, ε_Cu = ε_Al.\n\n(ii) Induced current: i = ε/R, where R = ρl/A. Since copper has lower resistivity than aluminium (ρ_Cu < ρ_Al), R_Cu < R_Al and hence i_Cu > i_Al.",
    [
      "(i) ε = NBAω sin(ωt) ⇒ ε_Cu = ε_Al.",
      "(ii) ρ_Cu < ρ_Al ⇒ R_Cu < R_Al ⇒ i_Cu > i_Al.",
    ],
    "Exact repeat of Q56 & Q78!",
    "EMF same rahega; copper ki resistivity kam hai toh copper mein current zyada!",
    { ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.4)" }
  ),

  // Q86 [2012] — 2M
  sub(
    86, 2, 2012, "Easy", T_IND, S_ENERGY,
    "Define self-inductance of a coil. Show that magnetic energy required to build up the current I in a coil of self-inductance L is given by ½LI².",
    "L = Φ/I (SI unit: henry). Derivation: dW = εi dt = Li di ⇒ U = ∫₀ᴵ Li di = ½LI².",
    [
      "Work done against back-emf ε = L(di/dt) in time dt is dW = εi dt.",
    ],
    "Self-inductance (L) of a coil is the magnetic flux linkage per unit current flowing through it (L = Φ/I).\n\nWhen current grows from 0 to I, a back-emf ε = L(di/dt) opposes the growth.\n\nThe rate of work done against it is dW/dt = εi = Li(di/dt), so dW = Li di.\n\nIntegrating from 0 to I gives the stored magnetic energy: U = ∫₀ᴵ Li di = L[i²/2]₀ᴵ = ½LI².",
    [
      "Define L = Φ/I (unit: henry).",
      "Work against back-emf: dW = εi dt = Li di.",
      "Integrate 0 to I: U = ∫₀ᴵ Li di = ½LI².",
    ],
    "dW = Li di → integrate to get ½LI².",
    "Back emf ke against work dW = Li di hota hai; 0 se I tak integrate karo ⇒ U = ½LI²!",
    { ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q87 [2012] — 2M
  sub(
    87, 2, 2012, "Easy", T_MOT, S_MOT_ROT,
    "A metallic rod of 'L' length is rotated with angular frequency of 'ω' with one end hinged at the centre and the other end at the circumference of a circular metallic ring of radius L, about an axis passing through the centre and perpendicular to the plane of the ring. A constant and uniform magnetic field B⃗ parallel to the axis is present everywhere. Deduce the expression for the emf between the centre and the metallic ring.",
    "ε = ½BωL²",
    [
      "Integrate dε = B(xω) dx from x = 0 to x = L.",
    ],
    "Consider a small element of length dx at distance x from the centre hinge O. Its linear speed is v = xω.\n\nThe motional emf induced across this element is dε = Bv dx = Bωx dx.\n\nIntegrating from x = 0 to x = L:\n\nε = ∫₀ᴸ Bωx dx = Bω[x²/2]₀ᴸ = ½BωL².",
    [
      "Element at distance x has speed v = xω.",
      "dε = B(xω) dx.",
      "ε = ∫₀ᴸ Bωx dx = ½BωL².",
    ],
    "Remember: rod length L ⇒ ½BωL² (or area swept method: B × πL² × ω/2π = ½BωL²).",
    "Chhote element dx ka emf dε = B(ωx)dx hai; 0 se L integrate karne par ε = ½BωL² aa jata hai!",
    { ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.6)" }
  ),

  // Q88 [2012] — 2M
  sub(
    88, 2, 2012, "Easy", T_IND, S_SELF,
    "Derive the expression for the self-inductance of a long solenoid of cross-sectional area A and length l, having n turns per unit length.",
    "L = μ₀n²Al",
    [
      "Write B = μ₀nI, then total flux linkage Φ = (nl)(BA), then L = Φ/I.",
    ],
    "Inside a long solenoid carrying current I, the magnetic field is uniform: B = μ₀nI.\n\nThe flux through one turn of area A is φ = BA = μ₀nIA.\n\nWith total turns N = nl, total flux linkage is Φ = Nφ = (nl)(μ₀nIA) = μ₀n²AlI.\n\nBy definition Φ = LI, so L = Φ/I = μ₀n²Al.",
    [
      "B = μ₀nI inside the long solenoid.",
      "Total flux linkage Φ = (nl)(BA) = μ₀n²AlI.",
      "L = Φ/I = μ₀n²Al.",
    ],
    "Three-line derivation: B → NΦ → divide by I.",
    "B = μ₀nI likho, total turns (nl) aur area A se multiply karo, aur I se divide karo ⇒ L = μ₀n²Al!",
    { ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q89 [2011] — 2M
  sub(
    89, 2, 2011, "Easy", T_LINK, S_EDDY,
    "What are eddy currents? Write any two applications of eddy currents.",
    "Eddy currents are circulating currents induced in the bulk of a conductor due to changing magnetic flux. Applications: (1) electromagnetic braking in trains, (2) induction furnace / induction heating.",
    [
      "Define bulk circulating currents and give two real-world uses.",
    ],
    "Eddy currents are induced currents circulating in closed loops within the bulk volume of a conductor whenever the magnetic flux linked with it changes.\n\nTwo applications:\n\n(i) Electromagnetic braking in electric trains: eddy currents induced in moving wheels/rails create a smooth retarding force without mechanical wear.\n\n(ii) Induction furnace / induction heating: high-frequency changing flux induces strong eddy currents to melt metals or heat cookware.",
    [
      "Define eddy currents (bulk circulating currents opposing flux change).",
      "List two uses: electromagnetic braking, induction furnace (or dead-beat galvanometer / speedometer).",
    ],
    "Easy 2M theory: Definition + Brakes + Furnace.",
    "Bulk conductor mein changing flux se jo ghoomne wale currents bante hain unhe eddy currents kehte hain. Use: train brakes aur induction furnace.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.5 / Legacy Box)" }
  ),

  // Q90 [2011 • Set 55-1-1] — 2M
  sub(
    90, 2, 2011, "Easy", T_EXP, S_EXP,
    "A current is induced in coil C₁ due to the motion of current carrying coil C₂.\n(a) Write any two ways by which a large deflection can be obtained in the galvanometer G.\n(b) Suggest an alternative device to demonstrate the induced current in place of a galvanometer.",
    "(a) (i) Move coil C₂ faster relative to C₁; (ii) increase current/turns or insert a soft-iron core.\n(b) A sensitive LED (or milliammeter / small bulb).",
    [
      "Induced emf increases with faster relative motion and larger mutual inductance M.",
    ],
    "(a) A larger deflection requires a larger induced emf |ε| = M|dI₂/dt| or |dΦ/dt|. Two ways:\n\n(i) Move coil C₂ toward or away from C₁ more rapidly.\n\n(ii) Increase the mutual inductance M (more turns, soft-iron core, or stronger current in C₂).\n\n(b) A sensitive light-emitting diode (LED) or small electric bulb / milliammeter can be used instead of a galvanometer.",
    [
      "(a) Faster relative motion; insert soft-iron core / increase turns or current.",
      "(b) Replace galvanometer with an LED (or milliammeter / oscilloscope).",
    ],
    "Alternative to galvanometer in NCERT = LED / small bulb.",
    "Tez speed ya soft-iron core se deflection bada hoga; galvanometer ki jagah sensitive LED use kar sakte hain!",
    { set: "55-1-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.2)" }
  ),

  // Q91 [2011 • Set 55-2-1] — 2M
  sub(
    91, 2, 2011, "Easy", T_IND, S_SELF,
    "Current in a circuit falls steadily from 5.0 A to 0.0 A in 100 ms. If an average e.m.f. of 200 V is induced, calculate the self-inductance of the circuit.",
    "L = 4.0 H",
    [
      "Use |ε| = L|ΔI/Δt| with Δt = 0.1 s.",
    ],
    "Given |ΔI| = 5.0 − 0.0 = 5.0 A, Δt = 100 ms = 0.1 s, and |ε_avg| = 200 V.\n\nUsing |ε_avg| = L(|ΔI|/Δt):\n\nL = (200 × 0.1) / 5.0 = 20 / 5.0 = 4.0 H.",
    [
      "Convert Δt = 100 ms = 0.1 s.",
      "L = ε·Δt / ΔI = (200 × 0.1)/5.0 = 4.0 H.",
    ],
    "200 × 0.1 = 20; 20 ÷ 5 = 4.0 H.",
    "Δt = 0.1 s rakho: L = (200 × 0.1) / 5 = 4.0 H!",
    { set: "55-2-1", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),

  // Q92 [2008] — 2M
  sub(
    92, 2, 2008, "Easy", T_MOT, S_MOT_EARTH,
    "A jet plane is traveling west at 450 m s⁻¹. If the horizontal component of earth's magnetic field at that place is 4 × 10⁻⁴ T and the angle of dip is 30°, find the emf induced between the ends of wings having a span of 30 m.",
    "ε ≈ 3.12 V",
    [
      "Horizontal wings cut the VERTICAL component B_V = B_H tan δ.",
    ],
    "A horizontally flying plane cuts the vertical component B_V of Earth's magnetic field.\n\nGiven B_H = 4 × 10⁻⁴ T and angle of dip δ = 30°:\n\nB_V = B_H tan 30° = (4 × 10⁻⁴)/√3 ≈ 2.31 × 10⁻⁴ T.\n\nMotional emf: ε = B_V·v·l = (2.31 × 10⁻⁴)(450)(30) ≈ 3.12 V.",
    [
      "B_V = B_H tan 30° = (4 × 10⁻⁴)/√3 ≈ 2.31 × 10⁻⁴ T.",
      "ε = B_Vvl = (2.31 × 10⁻⁴)(450)(30) ≈ 3.12 V.",
    ],
    "Given B_H + dip δ ⇒ use B_V = B_H tan δ. Given total B + dip δ ⇒ use B_V = B sin δ.",
    "B_H diya hai toh B_V = B_H tan 30° nikalo, phir ε = B_V·v·l ≈ 3.12 V!",
    { ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.6)" }
  ),

  // Q93 [2005] — 2M
  sub(
    93, 2, 2005, "Easy", T_LENZ, S_LENZ_DIR,
    "In the figure given below, a bar magnet moving towards the right or left induces an e.m.f. in the coils (1) and (2). Find, giving reason, the directions of the induced currents through the resistors AB and CD when the magnet is moving (a) towards the right, and (b) towards the left.",
    "(a) Moving right: B → A in resistor AB (coil 1), C → D in resistor CD (coil 2).\n(b) Moving left: A → B in resistor AB (coil 1), D → C in resistor CD (coil 2).",
    [
      "When moving right, magnet recedes from coil 1 (attracted) and approaches coil 2 (repelled).",
    ],
    "By Lenz's law, each coil opposes the change in flux through it:\n\n(a) Moving right (away from coil 1, toward coil 2): Coil 1's near face develops an unlike pole to attract the receding N-pole (current in AB flows B → A). Coil 2's near face develops a like pole to repel the approaching S-pole (current in CD flows C → D).\n\n(b) Moving left: Flux increases in coil 1 and decreases in coil 2, so both induced currents reverse: A → B in AB and D → C in CD.",
    [
      "(a) Right: coil 1 attracts (B → A), coil 2 repels (C → D).",
      "(b) Left: both reverse (A → B in AB, D → C in CD).",
    ],
    "Reversing the magnet's motion reverses currents in BOTH coils.",
    "Right move karte waqt coil 1 attract karega (B → A) aur coil 2 repel karega (C → D); left move par dono ulte ho jayenge!",
    { img: "c12-phy-ch06-q66-magnet-two-coils", alt: "Bar magnet moving between coil 1 (resistor AB) and coil 2 (resistor CD)", ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.5)" }
  ),

  // Q94 [2004] — 2M
  sub(
    94, 2, 2004, "Easy", T_IND, S_MUTUAL,
    "Two circular coils, one of radius r and the other of radius R are placed coaxially with their centres coinciding. For R ≫ r, obtain an expression for the mutual inductance of the arrangement.",
    "M = μ₀πr² / (2R)",
    [
      "Pass current I through the larger coil of radius R.",
    ],
    "Pass a current I through the larger circular coil of radius R.\n\nThe magnetic field at the common centre is B = μ₀I/(2R).\n\nSince R ≫ r, this field is uniform over the entire area A = πr² of the smaller coil.\n\nFlux linked with the smaller coil: Φ = BA = μ₀πr²I/(2R).\n\nHence mutual inductance M = Φ/I = μ₀πr² / (2R).",
    [
      "B at centre of outer coil = μ₀I/(2R).",
      "Φ through inner coil = B(πr²) = μ₀πr²I/(2R).",
      "M = Φ/I = μ₀πr²/(2R).",
    ],
    "Same formula as Q79 with N₁ = N₂ = 1.",
    "Bade coil ke centre par B = μ₀I/(2R), chhote coil ka area πr² ⇒ M = μ₀πr²/(2R).",
    { ncertRef: "NCERT Class 12 Physics, Ch. 6 (Sec. 6.7)" }
  ),
];
