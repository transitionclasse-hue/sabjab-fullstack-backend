import {
  sub,
  T_DISP,
  T_EMW,
  T_SPEC,
  T_LINK,
  T_LEGACY,
  S_ID_CONCEPT,
  S_AMPERE_MAX,
  S_IC_VS_ID,
  S_SOURCES,
  S_SPEED,
  S_GEOM,
  S_ENERGY,
  S_ORDER,
  S_RADIO_MW,
  S_IR,
  S_UV,
  S_X_GAMMA,
  S_MIXED_SPEC,
  S_SUSC,
  S_PROP,
} from "./helpers.js";

export const PART3 = [
  // Q80 [2023 • Set 55-1-1] — 2M VSA
  sub(
    80, 2, 2023, "Medium", T_DISP, S_AMPERE_MAX,
    "Consider an induced magnetic field due to changing electric field and an induced electric field due to changing magnetic field. Which one is more easily observed? Justify your answer.",
    "The induced electric field due to a changing magnetic field (Faraday's law) is much more easily observed because the induced magnetic field from a changing electric field carries the tiny factor μ₀ε₀ = 1/c² ≈ 1.11 × 10⁻¹⁷ s² m⁻².",
    [
      "Compare Faraday's law ∮E⃗·dl⃗ = −dΦ_B/dt with Ampere–Maxwell law ∮B⃗·dl⃗ = μ₀ε₀ dΦ_E/dt.",
    ],
    "An **induced electric field due to a changing magnetic field** is far more easily observed.\n• **Faraday's law:** ∮E⃗·dl⃗ = −dΦ_B/dt (unit coefficient → strong, easily detected induced EMF in generators, transformers, induction stoves).\n• **Ampere–Maxwell law (in free space):** ∮B⃗·dl⃗ = μ₀ε₀ (dΦ_E/dt). Since μ₀ε₀ = 1/c² ≈ 1.11 × 10⁻¹⁷ s² m⁻² (with ε₀ = 8.85 × 10⁻¹² F m⁻¹), even a huge dΦ_E/dt produces an extremely tiny induced magnetic field that requires very sensitive instruments to detect.",
    [
      "Write Faraday's law: ∮E⃗·dl⃗ = −dΦ_B/dt (large observable effect).",
      "Write Ampere–Maxwell term: ∮B⃗·dl⃗ = μ₀ε₀ dΦ_E/dt.",
      "Highlight μ₀ε₀ = 1/c² ≈ 1.11 × 10⁻¹⁷ (very small) ⇒ induced B⃗ is extremely weak.",
    ],
    "Induced E wins by a factor of c² = 9 × 10¹⁶ over induced B!",
    "Induced electric field easily dikhta hai (Faraday's law), par induced magnetic field μ₀ε₀ (= 1/c²) se multiply hone ke karan bahut weak hota hai.",
    { set: "55-1-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.2)" }
  ),

  // Q81 [2023 • Set 55-1-2] — 2M VSA
  sub(
    81, 2, 2023, "Easy", T_EMW, S_ENERGY,
    "A plane electromagnetic wave propagates in vacuum along x-axis.\n(a) Give the direction of electric field and magnetic field vectors.\n(b) E₀ and B₀ are the magnitudes of electric and magnetic fields respectively in a plane electromagnetic wave. Find the ratio of energy densities of electric field and magnetic field.",
    "(a) E⃗ along y-axis (ĵ) and B⃗ along z-axis (k̂) (mutually perpendicular and perpendicular to x-axis, with E⃗ × B⃗ ∥ î).\n(b) Ratio u_E / u_B = 1.",
    [
      "(a) Both lie in y–z plane with ĵ × k̂ = î.",
      "(b) Compare u_E = ½ε₀E₀² and u_B = B₀²/(2μ₀) using E₀ = cB₀ and c² = 1/(μ₀ε₀).",
    ],
    "(a) For propagation along +x (î), transverse fields E⃗ and B⃗ lie in the y–z plane, mutually perpendicular and obeying E⃗ × B⃗ ∥ +î: conventionally **E⃗ oscillates along the y-axis (ĵ)** and **B⃗ oscillates along the z-axis (k̂)**.\n(b) Electric energy density u_E = ½ε₀E₀² and magnetic energy density u_B = B₀²/(2μ₀) (or averages ¼ε₀E₀² and B₀²/4μ₀). Using E₀ = cB₀ and c² = 1/(μ₀ε₀):\nu_E = ½ε₀(cB₀)² = ½ε₀ · (1/μ₀ε₀) · B₀² = B₀²/(2μ₀) = u_B.\nTherefore **u_E : u_B = 1 : 1 (ratio = 1)**.",
    [
      "(a) State E⃗ along y-axis, B⃗ along z-axis (both perpendicular to x and to each other).",
      "(b) Write u_E = ½ε₀E₀² and u_B = B₀²/(2μ₀).",
      "Substitute E₀ = cB₀ and c² = 1/(μ₀ε₀) to get u_E/u_B = 1.",
    ],
    "Always u_E = u_B ⇒ ratio is 1 : 1 in vacuum.",
    "(a) E⃗ y-axis par aur B⃗ z-axis par. (b) E₀ = cB₀ aur c² = 1/μ₀ε₀ put karo ⇒ u_E = u_B, ratio = 1.",
    { set: "55-1-2", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q82 [2023 • Set 55-1-3] — 2M VSA
  sub(
    82, 2, 2023, "Easy", T_SPEC, S_MIXED_SPEC,
    "Identify the part of electromagnetic spectrum which is:\n(a) next to the lowest frequency end of the visible part of electromagnetic spectrum, and\n(b) produced by bombarding a metal target by high energy electrons.\nGive one use of each of them.",
    "(a) Infrared waves — used in TV remote controls / physiotherapy / thermal imaging.\n(b) X-rays — used in medical radiography (detecting bone fractures) / X-ray crystallography.",
    [
      "Lowest frequency end of visible light is RED (700 nm).",
      "Fast electrons hitting a tungsten target produce X-rays.",
    ],
    "(a) The lowest-frequency (longest-wavelength) end of the visible spectrum is red (~700 nm). Just beyond it lies the **infrared (IR)** region. *Use:* TV/appliance remote controls, physiotherapy for muscular strain, or thermal imaging.\n(b) Bombarding a heavy metal target (e.g., tungsten) with high-energy electrons produces **X-rays** (rapid deceleration + inner-shell transitions). *Use:* medical diagnostic imaging (bone fractures, CT scans) and studying crystal structure.",
    [
      "(a) Just below red frequency → Infrared (give 1 use: remote controls / physiotherapy).",
      "(b) High-energy electrons hitting metal target → X-rays (give 1 use: medical radiography).",
    ],
    "Below red = IR; e⁻ hitting metal = X-rays.",
    "(a) Visible ke red (low frequency) se aage Infrared (TV remote/physiotherapy). (b) Metal target par fast electrons = X-rays (bone imaging).",
    { set: "55-1-3", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q83 [2023 • Set 55-2-1] — 2M VSA
  sub(
    83, 2, 2023, "Easy", T_SPEC, S_IR,
    "How are infrared waves produced? Why are these waves referred to as heat waves? Give any two uses of infrared waves.",
    "Produced by hot bodies and vibrating/rotating molecules. Called heat waves because water molecules and most substances readily absorb IR, increasing thermal motion and temperature. Uses: (1) Physiotherapy heat therapy, (2) TV remote controls / night-vision thermal cameras.",
    [
      "Include: production source, absorption mechanism for 'heat waves', and 2 uses.",
    ],
    "• **Production:** Infrared (IR) waves are produced by **hot bodies and thermal vibrations/rotations of atoms and molecules** (any object above 0 K emits IR; artificial sources include IR lamps and IR LEDs).\n• **Why called heat waves:** Water molecules present in most materials readily absorb IR waves. This increases the vibrational/kinetic energy of the molecules, raising the body's temperature strongly.\n• **Two uses:** (1) In physiotherapy for deep heating of strained muscles. (2) In TV/electronic remote switches (also thermal imaging / greenhouse warmth).",
    [
      "Production: hot bodies and vibrating molecules.",
      "Reason for 'heat waves': absorbed by water molecules → increases thermal motion & temperature.",
      "Write any 2 distinct uses (e.g., physiotherapy, remote controls).",
    ],
    "IR = hot bodies → water absorbs → heats up ('heat waves').",
    "IR hot bodies aur vibrating molecules se banti hain; paani inhe absorb karke garam hota hai isliye heat waves kehte hain. Uses: physiotherapy, TV remote.",
    { set: "55-2-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q84 [2023 • Set 55-2-1] — 2M VSA
  sub(
    84, 2, 2023, "Easy", T_SPEC, S_X_GAMMA,
    "How are X-rays produced? Give any two uses of these.",
    "Produced by bombarding a high-atomic-number metal target (e.g., tungsten) with high-energy fast-moving electrons (sudden deceleration). Uses: (1) Medical radiography (detecting bone fractures), (2) Studying crystal structure (X-ray diffraction) / cancer treatment.",
    [
      "Mention X-ray tube mechanism (fast electrons stopped by heavy metal target).",
    ],
    "• **Production:** X-rays are produced when fast-moving electrons, accelerated through a high potential difference, strike a heavy metal target (such as tungsten). Their sudden deceleration converts kinetic energy into X-rays (Bremsstrahlung), alongside characteristic X-rays from inner-shell electron transitions.\n• **Two uses:** (1) Medical diagnosis — taking radiographs to detect bone fractures and examine internal organs. (2) Studying crystal structures via X-ray diffraction (also radiotherapy for certain cancers and checking metal flaws).",
    [
      "Production: bombarding a heavy metal target with high-speed electrons.",
      "Two uses: medical radiography + crystal structure study.",
    ],
    "Fast e⁻ + tungsten target → X-rays.",
    "High-speed electrons jab tungsten jaise heavy metal target se takra kar rukte hain toh X-rays nikalte hain. Uses: bone X-ray, crystal structure.",
    { set: "55-2-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q85 [2023 • Set 55-3-1] — 2M VSA
  sub(
    85, 2, 2023, "Easy", T_DISP, S_IC_VS_ID,
    "What is meant by the term 'displacement current'? Briefly explain how this current is different from a conduction current.",
    "Displacement current I_d = ε₀ (dΦ_E/dt) arises from a time-varying electric flux even in vacuum where no charge flows. Conduction current I_c = dq/dt requires actual flow of free charges through a conducting medium.",
    [
      "Define I_d with formula, then clearly contrast I_d vs I_c.",
    ],
    "• **Displacement current (I_d):** The current arising in a region due to a time-varying electric field (changing electric flux Φ_E), defined by **I_d = ε₀ (dΦ_E/dt)**. Although no real charges move, it produces a magnetic field and keeps total current continuous.\n• **Difference from conduction current (I_c):**\n  1. **Origin:** I_c is due to actual flow of free charges (electrons) through a conductor (I_c = dq/dt); I_d is due to changing electric flux.\n  2. **Medium:** I_c exists only in a conducting medium and obeys Ohm's law; I_d exists even in vacuum/insulating capacitor gaps.\n  3. **Continuity:** Together I = I_c + I_d remains continuous everywhere in the circuit.",
    [
      "Define I_d = ε₀ (dΦ_E/dt).",
      "Contrast origin: charge flow (I_c) vs changing electric flux (I_d).",
      "Contrast medium: conductor only (I_c) vs vacuum/dielectric too (I_d).",
    ],
    "Stress 'NO real charge flows in I_d' to get full marks!",
    "Displacement current changing electric flux se banti hai (vacuum mein bhi), jabki conduction current free electrons ke flow se banti hai.",
    { set: "55-3-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.2)" }
  ),

  // Q86 [2023 • Set 55-4-1] — 2M VSA (OR)
  sub(
    86, 2, 2023, "Easy", T_DISP, S_IC_VS_ID,
    "(a) What is a displacement current? How is it different from a conduction current?\nOR\n(b) Write any two characteristics of an electromagnetic wave. Why are microwaves used in radar systems?",
    "(a) I_d = ε₀ dΦ_E/dt (from changing electric flux, exists in vacuum) vs I_c = dq/dt (actual flow of free charges in conductors).\nOR\n(b) EM waves are transverse (E⃗ ⊥ B⃗ ⊥ k⃗) and travel at c = 1/√(μ₀ε₀) in vacuum. Microwaves are used in radar because their short wavelength enables narrow, straight directional beams that reflect off metal targets.",
    [
      "Solve both OR branches clearly in revision.",
    ],
    "**(a)** Displacement current is the current caused by a time-varying electric flux: **I_d = ε₀ (dΦ_E/dt)**. Unlike conduction current (**I_c = dq/dt**, due to real flow of free charges in a conductor), displacement current involves no charge flow and exists even in vacuum (such as the gap between charging capacitor plates).\n\n**OR (b)** Two characteristics of EM waves:\n1. They are transverse waves with mutually perpendicular E⃗, B⃗ and propagation direction, oscillating in phase.\n2. They need no medium and travel through vacuum at c = 1/√(μ₀ε₀) = 3 × 10⁸ m s⁻¹ (with E₀/B₀ = c).\n**Why microwaves in radar:** Their short wavelength lets them be sent as sharp, straight, narrow beams that reflect strongly off metallic aircraft/ships and penetrate clouds/rain easily.",
    [
      "(a) Define I_d = ε₀ dΦ_E/dt and contrast with charge-flow I_c.",
      "OR (b) Write 2 EM wave properties + short-wavelength beam/reflection property of microwaves in radar.",
    ],
    "Both branches are classic 2-mark board guarantees — learn both crisp formulas & reasons.",
    "(a) I_d changing flux se (vacuum mein bhi), I_c real charge flow se. OR (b) Transverse + speed c; radar mein microwaves narrow straight beam aur metal reflection ke liye use hoti hain.",
    { set: "55-4-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.2, 8.3 & 8.4)" }
  ),

  // Q87 [2023 • Set 55-5-1] — 2M VSA
  sub(
    87, 2, 2023, "Easy", T_SPEC, S_MIXED_SPEC,
    "Identify the electromagnetic wave whose wavelengths range is from about:\n(a) 10⁻¹² m to about 10⁻⁸ m.\n(b) 10⁻³ m to about 10⁻¹ m.\nWrite one use of each.",
    "(a) X-rays (0.001 nm to 10 nm) — used in medical diagnosis (bone fractures / radiography).\n(b) Microwaves (1 mm to 10 cm) — used in RADAR systems / microwave ovens.",
    [
      "Convert to nm and mm/cm: 10⁻¹²–10⁻⁸ m = 10⁻³–10 nm; 10⁻³–10⁻¹ m = 1 mm–10 cm.",
    ],
    "(a) **10⁻¹² m to 10⁻⁸ m** (10⁻³ nm to 10 nm) → **X-rays**.\n*Use:* Diagnostic imaging of bones/fractures in medicine (or X-ray crystallography).\n(b) **10⁻³ m to 10⁻¹ m** (1 mm to 10 cm) → **Microwaves**.\n*Use:* RADAR systems for aircraft navigation and speed detection, or microwave ovens for cooking.",
    [
      "(a) 10⁻¹²–10⁻⁸ m ⇒ X-rays (medical radiography).",
      "(b) 10⁻³–10⁻¹ m ⇒ Microwaves (RADAR / ovens).",
    ],
    "10⁻¹²–10⁻⁸ m = X-rays; 1 mm–10 cm = Microwaves.",
    "(a) 10⁻¹²–10⁻⁸ m → X-rays (bone imaging). (b) 1 mm–10 cm → Microwaves (RADAR / oven).",
    { set: "55-5-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q88 [2023 • Set 55-5-2] — 2M VSA
  sub(
    88, 2, 2023, "Easy", T_SPEC, S_UV,
    "Identify the electromagnetic radiation and write its wavelength range, which is used to kill germs in water purifier. Name the two sources of these radiations.",
    "Ultraviolet (UV) radiation; wavelength range ≈ 400 nm to 1 nm (4 × 10⁻⁷ m to 10⁻⁹ m). Two sources: (1) The Sun (natural), (2) Mercury-vapour / UV discharge lamps (or welding arcs/special lamps).",
    [
      "Cover all 3 parts: name + wavelength range + 2 sources!",
    ],
    "• **Radiation:** **Ultraviolet (UV)** rays (germicidal UV-C ~254 nm destroys DNA/RNA of bacteria and viruses).\n• **Wavelength range:** **400 nm to 1 nm** (4 × 10⁻⁷ m to 1 × 10⁻⁹ m; NCERT Table 8.1; some texts state 100–400 nm for solar UV).\n• **Two sources:** (1) The **Sun** (primary natural source). (2) **Special UV / mercury-vapour discharge lamps** (and electric arcs / very hot bodies).",
    [
      "Identify: Ultraviolet (UV) radiation.",
      "Wavelength range: 400 nm to 1 nm (4 × 10⁻⁷ m to 10⁻⁹ m).",
      "Two sources: Sun and mercury-vapour UV lamps (or electric arcs).",
    ],
    "UV = 400 nm – 1 nm; Sources = Sun & mercury-vapour lamps.",
    "UV rays (400 nm se 1 nm); 2 sources: Sun aur mercury-vapour UV lamps.",
    { set: "55-5-2", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q89 [2023 • Set 55-5-3] — 2M VSA
  sub(
    89, 2, 2023, "Easy", T_EMW, S_SOURCES,
    "How are electromagnetic waves produced? Write their two characteristics.",
    "Produced by accelerating (or oscillating) electric charges creating mutually regenerating time-varying E⃗ and B⃗ fields. Characteristics: (1) Transverse (E⃗ ⊥ B⃗ ⊥ propagation, in phase); (2) Travel through vacuum at c = 1/√(μ₀ε₀) = 3 × 10⁸ m s⁻¹ with no medium required.",
    [
      "Include accelerating charge → oscillating E⃗ ↔ B⃗, plus 2 clear properties.",
    ],
    "• **Production:** EM waves are produced by **accelerating (oscillating) electric charges**. An oscillating charge sets up a time-varying electric field E⃗, which produces a time-varying magnetic field B⃗ (Ampere–Maxwell law), which in turn generates a time-varying E⃗ (Faraday's law). These self-sustaining fields propagate outward at frequency equal to that of the oscillating charge.\n• **Two characteristics:**\n  1. Transverse nature: E⃗, B⃗ and propagation direction are mutually perpendicular and in phase.\n  2. Require no material medium; travel in vacuum at speed c = 1/√(μ₀ε₀) = 3 × 10⁸ m s⁻¹ (and carry energy & momentum).",
    [
      "Production: accelerating/oscillating charge → self-sustaining E⃗ ↔ B⃗.",
      "Characteristic 1: transverse waves (E⃗ ⊥ B⃗ ⊥ k⃗).",
      "Characteristic 2: travel in vacuum at c = 1/√(μ₀ε₀) = 3 × 10⁸ m s⁻¹.",
    ],
    "Accelerating charge → transverse + c = 1/√(μ₀ε₀).",
    "Accelerating/oscillating charge EM wave banata hai. Properties: transverse aur vacuum speed c = 3×10⁸ m/s.",
    { set: "55-5-3", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q90 [2021] — 2M VSA
  sub(
    90, 2, 2021, "Medium", T_EMW, S_GEOM,
    "(a) The electric field of an electromagnetic wave is represented as E_x = E₀ sin(ωt + kz).\n(i) In which direction is the wave propagating?\n(ii) In which direction does the magnetic field oscillate?\n(b) Write two characteristics of electromagnetic waves.",
    "(a)(i) Negative z-direction (−k̂).\n(a)(ii) Along y-axis (specifically −ĵ when E⃗ is +î, so that î × (−ĵ) = −k̂).\n(b) Transverse (E⃗ ⊥ B⃗ ⊥ k⃗) and travel in vacuum at c = 1/√(μ₀ε₀) = 3 × 10⁸ m s⁻¹.",
    [
      "Notice the PLUS sign in (ωt + kz) → wave travels along −z!",
      "Solve î × B̂ = −k̂ to get B̂.",
    ],
    "**(a)(i)** Since the phase is **(ωt + kz)** (same sign on both terms), the wave propagates along the **negative z-direction (−k̂)**.\n**(a)(ii)** E⃗ oscillates along the x-axis (î) and propagation is along −k̂. Using E⃗ × B⃗ ∥ propagation: î × B̂ = −k̂ ⇒ **B̂ = −ĵ**, so the magnetic field oscillates along the **y-axis** (specifically −y when E⃗ is along +x).\n**(b)** Two characteristics:\n1. EM waves are transverse (E⃗ ⊥ B⃗ ⊥ propagation) and in phase.\n2. They need no material medium and travel in vacuum at c = 1/√(μ₀ε₀) = 3 × 10⁸ m s⁻¹.",
    [
      "(a)(i) (ωt + kz) ⇒ −z direction (−k̂).",
      "(a)(ii) î × B̂ = −k̂ ⇒ B̂ = −ĵ (y-axis).",
      "(b) State 2 standard properties (transverse; speed c in vacuum).",
    ],
    "(ωt + kz) = −z; (ωt − kz) = +z!",
    "(ωt + kz) mein plus sign hai, so wave −z direction mein jayegi. î × (−ĵ) = −k̂ ⇒ B⃗ y-axis par oscillate karega.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q91 [2020 • Set 55-2-1] — 2M VSA
  sub(
    91, 2, 2020, "Easy", T_SPEC, S_ORDER,
    "Which of the following electromagnetic waves has (a) minimum wavelength, and (b) minimum frequency? Write one use of each of these two waves.\nInfrared waves, Microwaves, γ-rays and X-rays",
    "(a) Minimum wavelength: γ-rays — used in cancer radiotherapy / sterilising surgical instruments.\n(b) Minimum frequency: Microwaves — used in RADAR / microwave ovens.",
    [
      "Arrange ascending frequency: Microwaves < Infrared < X-rays < γ-rays.",
    ],
    "In increasing frequency (decreasing wavelength) order: **Microwaves < Infrared < X-rays < γ-rays**.\n• **(a) Minimum wavelength:** **γ-rays** (highest frequency, λ < 10⁻¹² m). *Use:* Radiotherapy to destroy cancer cells (⁶⁰Co) / sterilising surgical equipment.\n• **(b) Minimum frequency:** **Microwaves** (longest wavelength among the four). *Use:* RADAR systems for aircraft navigation / cooking in microwave ovens.",
    [
      "Order: Microwaves < IR < X-rays < γ-rays.",
      "(a) Min λ = γ-rays (+ 1 use: cancer radiotherapy).",
      "(b) Min ν = Microwaves (+ 1 use: RADAR / ovens).",
    ],
    "Min λ = γ-rays; Min ν (here) = Microwaves.",
    "Order: Microwaves < IR < X-rays < γ-rays. Min wavelength = γ-rays (cancer treatment), min frequency = Microwaves (RADAR).",
    { set: "55-2-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q92 [2020 • Set 55-3-1] — 2M VSA (OR)
  sub(
    92, 2, 2020, "Easy", T_EMW, S_SOURCES,
    "How does an oscillating charge radiate an electromagnetic wave? Give the relation between the frequency of radiated wave and the frequency of oscillating charge.\nOR\n(a) Explain briefly the fact that electromagnetic waves carry energy.\n(b) Why do we not feel the pressure due to sunshine?",
    "An oscillating (accelerating) charge creates a time-varying E⃗ field, which produces a time-varying B⃗ field; these mutually regenerate and propagate outward with ν_wave = ν_charge.\nOR\n(a) E⃗ and B⃗ store energy densities ½ε₀E² and B²/2μ₀ transported along Poynting vector S⃗ = (E⃗×B⃗)/μ₀.\n(b) Sunlight's radiation pressure P = I/c ≈ 3.3 × 10⁻⁶ Pa (a few μPa) is far too small for skin to detect.",
    [
      "Part 1: ν_EM = ν_oscillating charge.",
      "OR (b): Plug I ≈ 1000 W/m² and c = 3×10⁸ m/s into P = I/c.",
    ],
    "Part 1: An oscillating charge continuously accelerates, generating a time-varying electric field E⃗. By Ampere–Maxwell law, this generates a changing magnetic field B⃗, which in turn generates a changing E⃗ (Faraday's law). These mutually sustaining fields propagate outward as an EM wave with **ν_EM wave = ν_oscillating charge**.\n\n**OR:**\n**(a)** EM waves store energy in oscillating electric and magnetic fields (densities u_E = ½ε₀E² and u_B = B²/(2μ₀)) and transport it forward along the Poynting vector S⃗ = (1/μ₀)(E⃗ × B⃗) (e.g., sunlight warms Earth and drives solar panels).\n**(b)** Radiation pressure is P = I/c. Even for bright sunlight (I ≈ 1000 W m⁻²), P ≈ 1000/(3 × 10⁸) ≈ **3.3 × 10⁻⁶ Pa** (a few micropascals), far too tiny for human skin to feel.",
    [
      "Part 1: Oscillating charge → changing E⃗ ↔ B⃗; ν_wave = ν_charge.",
      "OR (a): u_E + u_B transported by wave (Poynting vector S⃗).",
      "OR (b): P = I/c ≈ 3.3 μPa (negligible because c is huge).",
    ],
    "ν_wave = ν_charge; sunlight pressure P = I/c ≈ 3.3 μPa!",
    "Oscillating charge se same frequency (ν_wave = ν_charge) ki EM wave nikalti hai. OR: sunlight ka pressure I/c ≈ 3.3×10⁻⁶ Pa bahut chhota hota hai, isliye feel nahi hota.",
    { set: "55-3-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q93 [2020 • Set 55-5-1] — 2M VSA
  sub(
    93, 2, 2020, "Easy", T_SPEC, S_MIXED_SPEC,
    "Gamma rays and radio waves travel with the same velocity in free space. Distinguish between them in terms of their origin and the main application.",
    "Gamma rays: nuclear origin (radioactive decay of excited nuclei); used in cancer radiotherapy & sterilisation. Radio waves: oscillating charges/electrons in aerials/LC circuits; used in radio/TV broadcasting & communication.",
    [
      "Make a neat 2-row comparison: Origin and Main Application.",
    ],
    "Although both travel at c = 3 × 10⁸ m s⁻¹ in vacuum, they sit at opposite ends of the EM spectrum:\n• **Gamma rays:** *Origin:* Radioactive decay / transitions inside excited atomic nuclei. *Application:* Cancer radiotherapy (destroying malignant cells) and sterilising medical equipment.\n• **Radio waves:** *Origin:* Rapid acceleration/deceleration of electrons in conducting wires/aerials (oscillating LC circuits). *Application:* Radio, television, mobile and wireless communication.",
    [
      "Gamma rays: nuclear decay origin → cancer radiotherapy.",
      "Radio waves: oscillating electrons in aerials → broadcasting/communication.",
    ],
    "Nucleus → γ-rays (cancer); Aerials/LC → Radio (comms).",
    "Gamma rays nucleus se nikalti hain (cancer therapy); radio waves aerials mein oscillating electrons se banti hain (communication).",
    { set: "55-5-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q94 [2019 • Set 55-2-1] — 2M VSA (diagram)
  sub(
    94, 2, 2019, "Medium", T_DISP, S_AMPERE_MAX,
    "A capacitor made of two parallel plates, each of area 'A' and separation 'd' is charged by an external dc source. Show that during charging, the displacement current inside the capacitor is the same as the current charging the capacitor.",
    "E = q/(ε₀A) ⇒ Φ_E = EA = q/ε₀ ⇒ I_d = ε₀ dΦ_E/dt = ε₀ d(q/ε₀)/dt = dq/dt = I_c.",
    [
      "Start with uniform field E = σ/ε₀ = q/(ε₀A) between plates.",
      "Compute electric flux Φ_E = EA and substitute into I_d = ε₀ dΦ_E/dt.",
    ],
    "Let instantaneous charge on each capacitor plate (area A, separation d) during DC charging be q(t). Surface charge density is σ = q/A.\n1. Uniform electric field between plates: E = σ/ε₀ = q/(ε₀A).\n2. Electric flux through plate area A: Φ_E = EA = q/ε₀.\n3. Displacement current: **I_d = ε₀ (dΦ_E/dt) = ε₀ d/dt(q/ε₀) = dq/dt**.\nSince dq/dt is the conduction current **I_c** flowing in the external wire charging the capacitor, **I_d = I_c** at every instant during charging.",
    [
      "Write E = q/(ε₀A).",
      "Compute Φ_E = EA = q/ε₀.",
      "Differentiate: I_d = ε₀ dΦ_E/dt = dq/dt = I_c.",
    ],
    "3-line proof: E = q/ε₀A → Φ_E = q/ε₀ → I_d = dq/dt = I_c.",
    "E = q/ε₀A se flux Φ_E = q/ε₀ nikaalo, phir I_d = ε₀ dΦ_E/dt = dq/dt = I_c proved!",
    {
      set: "55-2-1",
      ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.2)",
      img: "c12-phy-ch08-capacitor-id",
      alt: "Parallel plate capacitor showing conduction current I_c, Amperian loop C, flat surface S1, pot-shaped surface S2 and displacement current I_d",
    }
  ),

  // Q95 [2019 • Set 55-2-2] — 2M VSA (diagram)
  sub(
    95, 2, 2019, "Medium", T_DISP, S_AMPERE_MAX,
    "How is the equation for Ampere's circuital law modified in the presence of displacement current? Explain.",
    "Original law ∮B⃗·dl⃗ = μ₀I_c gives contradictory results for flat vs pot-shaped surfaces bounded by the same loop around a charging capacitor wire. Adding I_d = ε₀ dΦ_E/dt yields ∮B⃗·dl⃗ = μ₀(I_c + ε₀ dΦ_E/dt), consistent for every surface.",
    [
      "Describe Amperian loop C around the wire, flat disc S₁ (pierced by I_c), and pot-shaped surface S₂ (between plates, I_c = 0).",
    ],
    "Original Ampere's law is ∮B⃗·dl⃗ = μ₀ I_c. Consider a circular loop C around the connecting wire of a charging capacitor:\n• For flat surface **S₁** pierced by the wire: ∮B⃗·dl⃗ = μ₀ I_c.\n• For pot-shaped (balloon) surface **S₂** bounded by the same loop C passing between the plates: no charge crosses the gap, so I_c = 0 ⇒ ∮B⃗·dl⃗ = 0.\nThis contradiction shows Ampere's law is incomplete for time-varying fields. Maxwell added the displacement current **I_d = ε₀ (dΦ_E/dt)** arising from changing electric flux between the plates, yielding the **Ampere–Maxwell law**:\n**∮B⃗·dl⃗ = μ₀(I_c + I_d) = μ₀(I_c + ε₀ dΦ_E/dt)**.\nNow both S₁ and S₂ give the exact same result since I_d = I_c.",
    [
      "Show contradiction: S₁ gives μ₀I_c while S₂ gives 0.",
      "Introduce displacement current I_d = ε₀ (dΦ_E/dt).",
      "Write complete Ampere–Maxwell law: ∮B⃗·dl⃗ = μ₀(I_c + ε₀ dΦ_E/dt).",
    ],
    "Never drop I_c inside the bracket of Ampere–Maxwell law!",
    "Flat surface S₁ se μ₀I_c aur pot surface S₂ se 0 milta tha — I_d = ε₀ dΦ_E/dt jodkar Maxwell ne law fix kiya.",
    {
      set: "55-2-2",
      ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.2)",
      img: "c12-phy-ch08-capacitor-id",
      alt: "Amperian loop around capacitor wire with flat surface S1 and pot-shaped surface S2",
    }
  ),

  // Q96 [2019 • Set 55-2-3] — 2M VSA
  sub(
    96, 2, 2019, "Easy", T_EMW, S_SOURCES,
    "How are electromagnetic waves produced by oscillating charges? What is the source of the energy associated with the em waves?",
    "An oscillating charge accelerates continuously, generating time-varying E⃗ and B⃗ fields that mutually regenerate and radiate outward as an EM wave. The wave's energy comes from the kinetic/mechanical energy of the oscillating charge (supplied by the external driving EMF/oscillator).",
    [
      "Don't forget the second part: source of energy!",
    ],
    "• **Production:** An oscillating charge undergoes continuous acceleration, producing a time-varying electric field E⃗. By Ampere–Maxwell law this creates a time-varying magnetic field B⃗, which in turn creates a changing E⃗ (Faraday's law). These mutually perpendicular fields sustain each other and propagate outward as an EM wave of frequency equal to that of the oscillating charge.\n• **Source of energy:** The energy carried by the EM wave is drawn from the **energy of the oscillating (accelerating) charge**, continuously replenished by the external driving source (e.g., AC oscillator / battery) maintaining the oscillation.",
    [
      "Accelerating/oscillating charge → mutually regenerating E⃗ ↔ B⃗ wave.",
      "Source of energy: kinetic energy of oscillating charge (supplied by external source/oscillator).",
    ],
    "Energy source = oscillating charge (external driving source).",
    "Oscillating charge E⃗↔B⃗ regenerate karke EM wave banata hai; iski energy oscillating charge / external oscillator se aati hai.",
    { set: "55-2-3", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q97 [2019 • Set 55-4-1] — 2M VSA (diagram)
  sub(
    97, 2, 2019, "Medium", T_DISP, S_AMPERE_MAX,
    "A parallel plate capacitor of plate area A each and separation d, is being charged by an ac source. Show that the displacement current inside the capacitor is the same as the current charging the capacitor.",
    "At any instant t with plate charge q(t): E = q(t)/(ε₀A), Φ_E = EA = q(t)/ε₀, so I_d = ε₀ dΦ_E/dt = dq/dt = I_c (holds at every instant for AC too).",
    [
      "Exact same derivation as DC charging, writing instantaneous charge q(t)!",
    ],
    "Connected to an AC source, let the instantaneous charge on each plate (area A, separation d) be q(t).\n1. Electric field between plates: E(t) = σ/ε₀ = q(t)/(ε₀A).\n2. Electric flux across the gap area A: Φ_E(t) = E(t)A = q(t)/ε₀.\n3. Displacement current: **I_d = ε₀ (dΦ_E/dt) = ε₀ d/dt[q(t)/ε₀] = dq/dt = I_c**.\nThus, at every instant during AC charging/discharging, displacement current inside the gap equals the conduction current in the connecting wires.",
    [
      "Let q(t) be instantaneous charge; E = q(t)/(ε₀A).",
      "Φ_E = EA = q(t)/ε₀.",
      "I_d = ε₀ dΦ_E/dt = dq/dt = I_c.",
    ],
    "Works identically for DC & AC — just write q(t)!",
    "AC source ho ya DC: E = q(t)/ε₀A ⇒ Φ_E = q(t)/ε₀ ⇒ I_d = dq/dt = I_c har instant par equal!",
    {
      set: "55-4-1",
      ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.2)",
      img: "c12-phy-ch08-capacitor-id",
      alt: "Parallel plate capacitor showing displacement current equals conduction current",
    }
  ),

  // Q98 [2018] — 2M VSA
  sub(
    98, 2, 2018, "Easy", T_SPEC, S_IR,
    "(a) Why are infra-red waves often called heat waves? Explain.\n(b) What do you understand by the statement, “Electromagnetic waves transport momentum”?",
    "(a) Water molecules in most materials readily absorb IR waves, increasing molecular thermal agitation and temperature.\n(b) EM waves carry linear momentum p = U/c (when energy U is absorbed), so they exert force/radiation pressure on surfaces they strike.",
    [
      "(a) Link IR absorption by water molecules to temperature rise.",
      "(b) State p = U/c and mention radiation pressure.",
    ],
    "**(a)** Infrared (IR) waves are called **heat waves** because water molecules (and molecules of most substances) readily absorb IR radiation. The absorbed energy increases their vibrational/rotational kinetic energy, raising the temperature of the object.\n**(b)** **“EM waves transport momentum”** means that along with energy U, an EM wave carries linear momentum **p = U/c** (complete absorption; 2U/c on complete reflection). When incident on a surface, momentum transfer produces a tiny force per unit area called **radiation pressure**.",
    [
      "(a) IR absorbed by water/skin molecules → raises thermal kinetic energy & temperature.",
      "(b) Momentum formula p = U/c → radiation pressure on absorbing/reflecting surface.",
    ],
    "IR heats via water-molecule vibration; Momentum = U/c → radiation pressure.",
    "(a) Paani aur skin IR absorb karke garam ho jaate hain. (b) EM wave momentum (p = U/c) carry karti hai aur surface par radiation pressure lagati hai.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3 & 8.4)" }
  ),

  // Q99 [2017] — 2M VSA (diagram)
  sub(
    99, 2, 2017, "Easy", T_DISP, S_AMPERE_MAX,
    "How does Ampere–Maxwell law explain the flow of current through a capacitor when it is being charged by a battery? Write the expression for the displacement current in terms of the rate of change of electric flux.",
    "Although I_c = 0 in the gap, the growing electric flux generates I_d = ε₀ (dΦ_E/dt) = I_c, maintaining continuity of total current I = I_c + I_d across the capacitor via ∮B⃗·dl⃗ = μ₀(I_c + ε₀ dΦ_E/dt).",
    [
      "Combine continuity across the gap with the formula I_d = ε₀ dΦ_E/dt.",
    ],
    "During charging by a battery, conduction current I_c flows in the connecting wires while no free charges cross the capacitor gap (I_c = 0). However, increasing charge on the plates causes electric flux Φ_E between them to change with time, giving rise to displacement current **I_d = ε₀ (dΦ_E/dt)**.\nAccording to Ampere–Maxwell law, **∮B⃗·dl⃗ = μ₀(I_c + ε₀ dΦ_E/dt)**, total current is I_c + I_d. Because I_d in the gap equals I_c in the wire at every instant, current flows continuously through the circuit.\n*Expression:* **I_d = ε₀ (dΦ_E/dt)**.",
    [
      "Explain I_c in wire vs I_d in gap (no free charges cross gap).",
      "Write Ampere–Maxwell law and note I_d = I_c keeps total current continuous.",
      "Box expression: I_d = ε₀ (dΦ_E/dt).",
    ],
    "I_c stops at plate; I_d = ε₀ dΦ_E/dt bridges the gap!",
    "Wire mein I_c aur gap mein I_d = ε₀ dΦ_E/dt (= I_c) hone se circuit mein current continuous bana rehta hai.",
    {
      ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.2)",
      img: "c12-phy-ch08-capacitor-id",
      alt: "Capacitor gap bridged by displacement current I_d in Ampere-Maxwell law",
    }
  ),

  // Q100 [2017] — 2M VSA
  sub(
    100, 2, 2017, "Easy", T_SPEC, S_MIXED_SPEC,
    "Identify the electromagnetic waves whose wavelengths vary as:\n(a) 10⁻¹² m < λ < 10⁻⁸ m\n(b) 10⁻³ m < λ < 10⁻¹ m\nWrite one use for each.",
    "(a) X-rays (boundary with gamma rays near 10⁻¹² m) — medical radiography (bone fractures) / crystallography.\n(b) Microwaves (1 mm to 10 cm) — RADAR systems / microwave ovens.",
    [
      "Notice this is identical to Q87 — classic CBSE repeat!",
    ],
    "(a) **10⁻¹² m < λ < 10⁻⁸ m** → **X-rays** (extending to gamma-ray boundary at 10⁻¹² m). *Use:* Medical diagnostic radiography (detecting fractures) and crystal structure analysis.\n(b) **10⁻³ m < λ < 10⁻¹ m** (1 mm to 10 cm) → **Microwaves**. *Use:* RADAR systems for aircraft navigation and microwave ovens.",
    [
      "(a) 10⁻¹²–10⁻⁸ m ⇒ X-rays (radiography).",
      "(b) 10⁻³–10⁻¹ m ⇒ Microwaves (RADAR / ovens).",
    ],
    "Repeated CBSE favourite: X-rays & Microwaves!",
    "(a) X-rays (bone imaging / crystallography). (b) Microwaves (RADAR / ovens).",
    { ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q101 [2016] — 2M VSA
  sub(
    101, 2, 2016, "Easy", T_SPEC, S_IR,
    "(i) How are infrared waves produced? Write their one important use.\n(ii) The thin Ozone layer on top of the stratosphere is crucial for human survival. Why?",
    "(i) Produced by hot bodies and vibrating/rotating molecules; used in physiotherapy / TV remote controls / thermal imaging.\n(ii) Ozone absorbs most harmful solar UV radiation (UV-B & UV-C), protecting life from skin cancer, cataracts and DNA damage.",
    [
      "Answer both (i) and (ii) cleanly with one clear use for IR.",
    ],
    "**(i) Infrared waves:** Produced by **hot bodies and thermal vibrations/rotations of atoms and molecules** (e.g., Sun, heated filaments, IR LEDs). *One important use:* Physiotherapy for treating muscular strains (or TV remote controls / night-vision cameras).\n**(ii) Ozone layer:** The thin stratospheric ozone (O₃) layer absorbs most of the Sun's harmful **ultraviolet (UV)** radiation (UV-B and UV-C). Without it, intense UV would cause DNA damage, skin cancer, cataracts and severe harm to crops and aquatic ecosystems.",
    [
      "(i) Hot bodies/vibrating molecules + 1 use (physiotherapy/remotes).",
      "(ii) O₃ absorbs harmful solar UV → prevents skin cancer/cataracts/DNA damage.",
    ],
    "IR = hot bodies; Ozone = UV shield.",
    "(i) IR hot bodies & molecular vibrations se banti hain (physiotherapy/remote). (ii) Ozone harmful UV absorb karke life bachati hai.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q102 [2016] — 2M VSA
  sub(
    102, 2, 2016, "Easy", T_EMW, S_ENERGY,
    "State two properties of electromagnetic waves. How can we show that em waves carry momentum?",
    "Properties: (1) Transverse (E⃗ ⊥ B⃗ ⊥ k⃗, in phase); (2) Travel through vacuum at c = 1/√(μ₀ε₀) = 3 × 10⁸ m s⁻¹. Momentum: When absorbed, an EM wave of energy U delivers momentum p = U/c, producing measurable radiation pressure (force per unit area) on the surface.",
    [
      "Give 2 distinct EM wave properties and explain p = U/c / radiation pressure.",
    ],
    "**Two properties of EM waves:**\n1. Transverse nature: E⃗, B⃗ and direction of propagation are mutually perpendicular and in phase.\n2. Need no material medium; travel in vacuum at c = 1/√(μ₀ε₀) = 3 × 10⁸ m s⁻¹.\n**Momentum transfer:** When an EM wave carrying total energy U is completely absorbed by a surface, it transfers linear momentum **p = U/c** (and 2U/c on reflection). This momentum transfer exerts a small, measurable force called **radiation pressure** (e.g., Nichols–Hull experiment, comet tails pushed away from the Sun), proving EM waves carry momentum.",
    [
      "List 2 properties (transverse; speed c in vacuum).",
      "Write p = U/c and explain radiation pressure force on surfaces.",
    ],
    "Momentum proof = radiation pressure (p = U/c).",
    "Properties: transverse + speed c. Momentum proof: absorption par p = U/c momentum transfer hota hai, jisse surface par radiation pressure lagta hai.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q103 [2014] — 2M VSA (diagram)
  sub(
    103, 2, 2014, "Medium", T_DISP, S_AMPERE_MAX,
    "Considering the case of a parallel plate capacitor being charged, show how one is required to generalize Ampere's circuital law to include the term due to displacement current.",
    "For a circular loop C around the wire, flat disc S₁ encloses I_c (giving ∮B⃗·dl⃗ = μ₀I_c) whereas pot-shaped surface S₂ passing inside the capacitor gap encloses zero I_c (giving 0) — a contradiction resolved by adding I_d = ε₀ dΦ_E/dt to obtain ∮B⃗·dl⃗ = μ₀(I_c + ε₀ dΦ_E/dt).",
    [
      "Use the exact NCERT two-surface argument (S₁ flat disc vs S₂ pot-shaped surface).",
    ],
    "Consider a parallel plate capacitor being charged by a current I_c. Take a circular Amperian loop **C** encircling the connecting wire:\n1. **Surface S₁ (flat disc pierced by wire):** Conduction current I_c passes through it ⇒ ∮B⃗·dl⃗ = μ₀ I_c.\n2. **Surface S₂ (pot-shaped / balloon surface passing through gap between plates):** No conduction current crosses the gap (I_c = 0) ⇒ ∮B⃗·dl⃗ = 0.\nThe same loop yields two contradictory values, proving Ampere's original law is incomplete.\nMaxwell observed that electric flux Φ_E between the plates changes continuously during charging, introducing displacement current **I_d = ε₀ (dΦ_E/dt)** (= I_c). Including it generalises the law to:\n**∮B⃗·dl⃗ = μ₀(I_c + ε₀ dΦ_E/dt)**, which yields identical values for every surface bounded by loop C.",
    [
      "Apply Ampere's law to S₁ (flat) → μ₀I_c.",
      "Apply to S₂ (pot-shaped between plates) → 0 (contradiction!).",
      "Add Maxwell's I_d = ε₀ dΦ_E/dt to get ∮B⃗·dl⃗ = μ₀(I_c + ε₀ dΦ_E/dt).",
    ],
    "S₁ (μ₀I_c) ≠ S₂ (0) ⇒ Maxwell fixes with +ε₀ dΦ_E/dt!",
    "Ek hi loop par S₁ se μ₀I_c aur S₂ se 0 aane ka contradiction khatam karne ke liye I_d = ε₀ dΦ_E/dt add kiya gaya.",
    {
      ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.2)",
      img: "c12-phy-ch08-capacitor-id",
      alt: "Flat surface S1 and pot-shaped surface S2 bounded by Amperian loop C around charging capacitor",
    }
  ),

  // Q104 [2013] — 2M VSA (diagram)
  sub(
    104, 2, 2013, "Easy", T_EMW, S_GEOM,
    "(a) An em wave is travelling in a medium with a velocity v⃗ = v î. Draw a sketch showing the propagation of the em wave, indicating the direction of the oscillating electric and magnetic fields.\n(b) How are the magnitudes of the electric and magnetic fields related to the velocity of the em wave?",
    "(a) Wave travels along +x (î), E⃗ oscillates along ±y (ĵ) in x–y plane, B⃗ oscillates along ±z (k̂) in x–z plane, in phase. See diagram.\n(b) v = E₀ / B₀ = |E⃗| / |B⃗| (equals c = 1/√(μ₀ε₀) in vacuum).",
    [
      "(a) Check ĵ × k̂ = î.",
      "(b) Write v = E₀/B₀ (NOT c, since question says 'in a medium'!).",
    ],
    "**(a)** With velocity v⃗ = v î (+x axis), take **E⃗ = E₀ sin(kx − ωt) ĵ** (oscillating in the x–y plane along y) and **B⃗ = B₀ sin(kx − ωt) k̂** (oscillating in the x–z plane along z). Both sinusoids share identical crests, troughs and zeros (in phase), with ĵ × k̂ = î along +x (see diagram).\n**(b)** In the medium, wave velocity is related to field magnitudes by **v = E₀ / B₀ = |E⃗| / |B⃗|** (which equals c = 1/√(μ₀ε₀) in vacuum).",
    [
      "(a) Sketch +x propagation, E⃗ in x–y plane, B⃗ in x–z plane, peaks aligned.",
      "(b) Write v = E₀ / B₀ = |E⃗| / |B⃗|.",
    ],
    "In a medium write v = E₀/B₀ (save 'c' for vacuum!).",
    "(a) +x mein wave, y par E⃗, z par B⃗ (in phase). (b) Medium ke liye v = E₀/B₀.",
    {
      ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)",
      img: "c12-phy-ch08-em-wave-x",
      alt: "EM wave propagating along +x with E along y and B along z",
    }
  ),

  // Q105 [2012] — 2M VSA (diagram)
  sub(
    105, 2, 2012, "Easy", T_EMW, S_GEOM,
    "Draw a sketch of a plane electromagnetic wave propagating along the z-direction. Depict clearly the directions of electric and magnetic fields varying sinusoidally with z.",
    "Propagation along +z (k̂), E⃗ = E₀ sin(kz − ωt) î (x–z plane), B⃗ = B₀ sin(kz − ωt) ĵ (y–z plane), mutually perpendicular and in phase (î × ĵ = k̂). See diagram.",
    [
      "Propagation along z ⇒ E⃗ along x, B⃗ along y (î × ĵ = k̂).",
    ],
    "Draw three mutually perpendicular axes with **+z** horizontal (direction of propagation). Show **E⃗ = E₀ sin(kz − ωt) î** as a sine wave in the x–z plane and **B⃗ = B₀ sin(kz − ωt) ĵ** as a sine wave in the y–z plane. Both share the exact same wavelength and reach peaks/zeros simultaneously (in phase), satisfying î × ĵ = k̂.",
    [
      "Draw axes: +z (propagation), +x (E⃗), +y (B⃗).",
      "Plot in-phase sinusoids E⃗ (x–z plane) and B⃗ (y–z plane).",
      "Write expressions E⃗ = E₀ sin(kz − ωt) î and B⃗ = B₀ sin(kz − ωt) ĵ.",
    ],
    "z-wave: î × ĵ = k̂ ⇒ E along x, B along y.",
    "+z propagation ke liye E⃗ x–z plane mein aur B⃗ y–z plane mein, dono in phase.",
    {
      ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)",
      img: "c12-phy-ch08-em-wave-z-exby",
      alt: "Plane EM wave propagating along +z with E along x and B along y",
    }
  ),

  // Q106 [2012] — 2M VSA
  sub(
    106, 2, 2012, "Medium", T_DISP, S_IC_VS_ID,
    "A capacitor of capacitance 'C' is being charged by connecting it across a dc source along with an ammeter. Will the ammeter show a momentary deflection during the process of charging? If so, how would you explain this momentary deflection and the resulting continuity of current in the circuit? Write the expression for the current inside the capacitor.",
    "Yes, the ammeter shows a momentary deflection while charging lasts (I_c in wires). Continuity across the gap is maintained by equal displacement current I_d = ε₀ dΦ_E/dt = ε₀ A (dE/dt) (= I_c). Once fully charged, both currents become zero.",
    [
      "Answer all 3 sub-parts: Yes/No + explanation of momentary deflection & continuity + formula I_d = ε₀ dΦ_E/dt.",
    ],
    "**Yes**, the ammeter shows a **momentary deflection** while the capacitor is charging.\n• **Why momentary & continuous:** Conduction current I_c flows in the connecting wires only until the capacitor is fully charged, causing a brief deflection. Inside the gap no free charge moves, yet electric flux Φ_E grows with time, producing displacement current **I_d = ε₀ (dΦ_E/dt) = I_c**. Thus current flows continuously as I_c in wires and I_d in the gap. Once fully charged, dΦ_E/dt = 0 and deflection drops to zero.\n• **Current inside the capacitor:** **I_d = ε₀ (dΦ_E/dt) = ε₀ A (dE/dt)**.",
    [
      "Answer: Yes, momentary deflection during transient charging.",
      "Explain continuity: I_c in wires = I_d in gap during charging; both drop to 0 when steady.",
      "Write expression: I_d = ε₀ dΦ_E/dt = ε₀ A (dE/dt).",
    ],
    "Momentary deflection = charging transient; gap bridged by I_d = ε₀ A dE/dt.",
    "Haan, charging ke waqt momentary deflection hoga. Wire mein I_c aur gap mein I_d (= ε₀ A dE/dt) equal hote hain, full charge par dono zero.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.2)" }
  ),

  // Q107 [2012] — 2M VSA
  sub(
    107, 2, 2012, "Medium", T_DISP, S_IC_VS_ID,
    "When an ideal capacitor is charged by a dc battery, no current flows. However, when an ac source is used, the current flows continuously. How does one explain this, based on the concept of displacement current?",
    "With DC, once charged, voltage & electric flux become steady (dΦ_E/dt = 0 ⇒ I_d = 0, stopping current). With AC, voltage & electric flux vary continuously (dΦ_E/dt ≠ 0 ⇒ I_d ≠ 0 at all times), sustaining continuous current.",
    [
      "Compare dΦ_E/dt in DC steady state vs AC continuous oscillation.",
    ],
    "Inside the capacitor gap, current exists purely as displacement current **I_d = ε₀ (dΦ_E/dt)**.\n• **DC battery:** Once the capacitor charges fully (very quickly), plate voltage and electric field become constant ⇒ **dΦ_E/dt = 0 ⇒ I_d = 0**, so no steady current flows.\n• **AC source:** Applied voltage reverses and changes magnitude continuously ⇒ electric field and flux Φ_E change continuously (**dΦ_E/dt ≠ 0**), producing a continuously varying displacement current **I_d = I_c ≠ 0**. Hence current flows continuously in an AC circuit.",
    [
      "State I_d = ε₀ (dΦ_E/dt).",
      "DC steady state: E = const ⇒ dΦ_E/dt = 0 ⇒ I_d = 0.",
      "AC source: E(t) varies continuously ⇒ dΦ_E/dt ≠ 0 ⇒ continuous I_d (= I_c).",
    ],
    "DC = steady E (I_d = 0); AC = changing E(t) (I_d ≠ 0).",
    "DC mein charge hone ke baad E constant (dΦ_E/dt = 0 ⇒ I_d = 0). AC mein E lagataar badalta hai isliye continuous I_d flow karti hai.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.2)" }
  ),

  // Q108 [2012] — 2M VSA
  sub(
    108, 2, 2012, "Easy", T_EMW, S_SOURCES,
    "Explain briefly how electromagnetic waves are produced by an oscillating charge. How is the frequency of the em waves produced related to that of the oscillating charge?",
    "An oscillating (accelerating) charge creates a time-varying E⃗ field, which induces a time-varying B⃗ field and vice versa; these self-sustaining fields travel outward as an EM wave with ν_EM wave = ν_oscillating charge.",
    [
      "Stress that static or uniform-velocity charges do NOT radiate; only oscillating/accelerating charges do.",
    ],
    "A stationary charge produces only a static E⃗, and a charge in uniform motion produces steady fields — neither radiates. An **oscillating charge** accelerates continuously, generating a time-varying electric field E⃗. By Ampere–Maxwell law, this generates a time-varying magnetic field B⃗, which in turn generates a changing E⃗ (Faraday's law). The mutually perpendicular fields propagate outward through space as an EM wave.\n• **Frequency relation:** **ν_EM wave = ν_oscillating charge** (exact equality).",
    [
      "State static/uniform charge does not radiate; oscillating charge accelerates.",
      "Explain mutual regeneration of time-varying E⃗ and B⃗.",
      "Write ν_wave = ν_charge.",
    ],
    "Oscillating charge ⇒ ν_wave = ν_charge.",
    "Oscillating (accelerating) charge mutually regenerating E⃗ aur B⃗ fields banata hai; dono ki frequency bilkul equal (ν_wave = ν_charge) hoti hai.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q109 [2011] — 2M VSA (Legacy: Communication Systems)
  sub(
    109, 2, 2011, "Medium", T_LEGACY, S_PROP,
    "What is sky wave communication? Why is this mode of propagation restricted to the frequencies only upto few MHz?",
    "Sky wave communication uses reflection of short-wave radio signals (3–30 MHz) back to Earth by the ionosphere for long-distance transmission. Above ~30 MHz (critical frequency), radio waves penetrate the ionosphere and escape into space instead of reflecting.",
    [
      "Note: from pre-rationalised syllabus (Communication Systems). Think ionospheric reflection vs critical frequency!",
    ],
    "• **Sky wave communication:** A mode of long-distance radio transmission in which radio waves (frequency ~3 MHz to 30 MHz, short-wave band) sent upward by a transmitting antenna are **reflected back to Earth by the ionosphere** (charged layer in the upper atmosphere), allowing signals to reach receivers far beyond the horizon.\n• **Frequency limit (~30 MHz):** The ionosphere bends and reflects EM waves only up to a maximum (critical) frequency (~30 MHz). Waves of higher frequency penetrate straight through the ionosphere and escape into outer space, so sky wave propagation cannot be used above a few tens of MHz.",
    [
      "Define sky wave propagation (ionospheric reflection, 3–30 MHz).",
      "Explain limit: above ~30 MHz waves penetrate ionosphere and escape to space.",
    ],
    "Legacy Ch. 15 concept: ≤ 30 MHz bounces off ionosphere; > 30 MHz escapes to space!",
    "3–30 MHz ki radio waves ionosphere se reflect hokar door tak jaati hain (sky wave); isse upar frequency wali waves ionosphere cheer kar space mein nikal jaati hain.",
    { ncertRef: "Pre-rationalised NCERT Class 12 Physics (Communication Systems — Legacy)" }
  ),

  // Q110 [2011] — 2M VSA (diagram)
  sub(
    110, 2, 2011, "Medium", T_DISP, S_AMPERE_MAX,
    "A parallel plate capacitor is being charged by a time varying current. Explain briefly how Ampere's circuital law is generalized to incorporate the effect due to the displacement current.",
    "Original law gives ∮B⃗·dl⃗ = μ₀I_c on flat disc S₁ around the wire but 0 on pot-shaped surface S₂ crossing the capacitor gap. Adding Maxwell's displacement current I_d = ε₀ dΦ_E/dt yields ∮B⃗·dl⃗ = μ₀(I_c + ε₀ dΦ_E/dt), valid for all surfaces.",
    [
      "Show S₁ vs S₂ inconsistency, then write generalised Ampere–Maxwell law.",
    ],
    "Apply original Ampere's law ∮B⃗·dl⃗ = μ₀ I_c to a circular loop C around the wire charging the capacitor:\n1. Flat surface **S₁** pierced by the wire yields ∮B⃗·dl⃗ = μ₀ I_c.\n2. Pot-shaped surface **S₂** bounded by C passing between the plates yields 0 (no free charge crosses the gap).\nTo resolve this inconsistency, Maxwell added the **displacement current I_d = ε₀ (dΦ_E/dt)** caused by the changing electric flux between the plates (with I_d = I_c). The generalised **Ampere–Maxwell law** is:\n**∮B⃗·dl⃗ = μ₀(I_c + I_d) = μ₀(I_c + ε₀ dΦ_E/dt)**,\nwhich now gives identical results for every surface bounded by C.",
    [
      "Show contradiction between S₁ (μ₀I_c) and S₂ (0).",
      "Add I_d = ε₀ dΦ_E/dt (equal to I_c).",
      "Write ∮B⃗·dl⃗ = μ₀(I_c + ε₀ dΦ_E/dt).",
    ],
    "Loop C + flat S₁ + pot S₂ → add ε₀ dΦ_E/dt.",
    "S₁ par μ₀I_c aur S₂ par 0 aata hai — Maxwell ne I_d = ε₀ dΦ_E/dt add karke Ampere–Maxwell law banaya.",
    {
      ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.2)",
      img: "c12-phy-ch08-capacitor-id",
      alt: "Generalising Ampere's circuital law with displacement current across a capacitor gap",
    }
  ),

  // Q111 [2011 • Set 55-1-1] — 2M VSA
  sub(
    111, 2, 2011, "Easy", T_SPEC, S_IR,
    "How are infrared waves produced? Why are these referred to as heat waves? Write their one important use.",
    "Produced by hot bodies and vibrating/rotating atoms and molecules. Called heat waves because water molecules in most substances absorb IR readily, raising thermal kinetic energy and temperature. Use: physiotherapy / TV remote controls / thermal imaging.",
    [
      "Exact repeat pattern of Q83 — write production + heat-wave reason + 1 clear use.",
    ],
    "• **Production:** Infrared (IR) waves are produced by **hot bodies and vibrating/rotating atoms and molecules** (e.g., Sun, glowing filaments, IR lamps/LEDs).\n• **Why called heat waves:** Water molecules present in most materials absorb IR strongly, increasing molecular thermal motion and raising temperature.\n• **One important use:** Physiotherapy heat lamps for deep muscle relaxation (or remote switches of TV sets / night-vision cameras).",
    [
      "Production: hot bodies and molecular vibrations.",
      "Reason: absorbed strongly by water molecules → heating.",
      "One use: physiotherapy / remote controls.",
    ],
    "Hot bodies → water absorbs IR → heats up!",
    "IR hot bodies se banti hain; paani absorb karke garam hota hai so heat waves kehte hain. Use: physiotherapy ya TV remote.",
    { set: "55-1-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q112 [2011 • Set 55-2-1] — 2M VSA (diagram)
  sub(
    112, 2, 2011, "Medium", T_DISP, S_AMPERE_MAX,
    "Show how the equation for Ampere's circuital law, viz. ∮ B⃗ · dl⃗ = μ₀ I, is modified in the presence of displacement current.",
    "In a charging capacitor, flat surface S₁ gives μ₀I_c while pot-shaped surface S₂ crossing the gap gives 0. Adding displacement current I_d = ε₀ dΦ_E/dt modifies it to ∮B⃗·dl⃗ = μ₀(I_c + ε₀ dΦ_E/dt).",
    [
      "Include BOTH I_c and ε₀ dΦ_E/dt inside the bracket.",
    ],
    "For a circular loop C encircling the wire charging a capacitor, original Ampere's law ∮B⃗·dl⃗ = μ₀ I_c yields μ₀ I_c for a flat disc **S₁** pierced by the wire, but 0 for a pot-shaped surface **S₂** passing through the gap between plates (since no charge crosses the gap).\nTo eliminate this contradiction, Maxwell introduced displacement current **I_d = ε₀ (dΦ_E/dt)** produced by the changing electric flux between the plates. Replacing I with total current (I_c + I_d) modifies Ampere's law to the **Ampere–Maxwell law**:\n**∮B⃗·dl⃗ = μ₀(I_c + ε₀ dΦ_E/dt)**.",
    [
      "Explain flaw on charging capacitor (S₁ gives μ₀I_c; S₂ gives 0).",
      "Define I_d = ε₀ (dΦ_E/dt).",
      "Write modified equation: ∮B⃗·dl⃗ = μ₀(I_c + ε₀ dΦ_E/dt).",
    ],
    "Modified form = μ₀(I_c + ε₀ dΦ_E/dt) — keep BOTH terms!",
    "Original law mein contradiction tha; total current (I_c + I_d) rakhte hi law ban jaata hai ∮B⃗·dl⃗ = μ₀(I_c + ε₀ dΦ_E/dt).",
    {
      set: "55-2-1",
      ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.2)",
      img: "c12-phy-ch08-capacitor-id",
      alt: "Modified Ampere-Maxwell law showing both conduction and displacement current",
    }
  ),

  // Q113 [2010] — 2M VSA
  sub(
    113, 2, 2010, "Easy", T_SPEC, S_ORDER,
    "Arrange the following electromagnetic radiations in ascending order of their frequencies:\n(i) Microwave\n(ii) Radio wave\n(iii) X-rays\n(iv) Gamma rays\nWrite two uses of any one of these.",
    "Ascending order: Radio waves < Microwaves < X-rays < Gamma rays.\nUses (e.g., X-rays): (1) Medical radiography (bone fractures), (2) Studying crystal structure via X-ray diffraction.",
    [
      "Ascending = lowest frequency first (Radio wave) to highest last (Gamma rays).",
    ],
    "Approximate frequency ranges:\n• Radio waves: ~10⁴ to 10⁹ Hz\n• Microwaves: ~10⁹ to 3 × 10¹¹ Hz\n• X-rays: ~3 × 10¹⁶ to 3 × 10¹⁹ Hz\n• Gamma rays: > 3 × 10¹⁹ Hz\n\n**Ascending order of frequencies:** **Radio waves < Microwaves < X-rays < Gamma rays**.\n\n**Two uses of X-rays:**\n1. Medical diagnosis (detecting bone fractures and internal imaging / CT scans).\n2. Determining atomic arrangement in solids via X-ray crystallography.",
    [
      "Order lowest→highest: Radio < Microwave < X-ray < Gamma.",
      "Write 2 clear uses of any one chosen radiation (e.g., X-rays or Microwaves).",
    ],
    "Radio < Micro < X-ray < Gamma (RMIVUXG order).",
    "Frequency badhte order mein: Radio < Microwave < X-rays < Gamma rays. X-rays ke 2 uses: bone imaging aur crystal structure.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q114 [2009] — 2M VSA (diagram)
  sub(
    114, 2, 2009, "Easy", T_EMW, S_GEOM,
    "How does a charge q oscillating at certain frequency produce electromagnetic waves?\nSketch a schematic diagram depicting electric and magnetic fields for an electromagnetic wave propagating along the Z-direction.",
    "An oscillating (accelerating) charge produces a time-varying E⃗ field, inducing a time-varying B⃗ field and vice versa; they propagate as an EM wave of the same frequency. Along +z: E⃗ along ±x (x–z plane) and B⃗ along ±y (y–z plane), in phase (î × ĵ = k̂). See diagram.",
    [
      "Explain oscillating charge → E⃗ ↔ B⃗, then sketch z-axis wave with î × ĵ = k̂.",
    ],
    "• **Production:** A charge q oscillating at frequency ν is continuously accelerated, producing a time-varying electric field E⃗. By Ampere–Maxwell law this generates a time-varying magnetic field B⃗, which in turn generates a changing E⃗ (Faraday's law). These mutually perpendicular fields sustain each other and propagate outward as an EM wave of frequency **ν**.\n• **Schematic diagram (+Z propagation):** Draw horizontal +z axis (propagation). Draw **E⃗ = E₀ sin(kz − ωt) î** in the x–z plane and **B⃗ = B₀ sin(kz − ωt) ĵ** in the y–z plane, strictly in phase with coincident crests and zeros (î × ĵ = k̂).",
    [
      "Explain accelerating charge → time-varying E⃗ ↔ B⃗ → EM wave of same ν.",
      "Draw +z propagation with E⃗ along ±x and B⃗ along ±y, peaks aligned.",
    ],
    "î × ĵ = k̂ ⇒ E along x, B along y for +z wave.",
    "Oscillating charge E⃗ aur B⃗ ko mutually regenerate karke same ν ki wave banata hai. +z wave ke liye E⃗ x-axis aur B⃗ y-axis par.",
    {
      ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)",
      img: "c12-phy-ch08-em-wave-z-exby",
      alt: "Schematic of EM wave propagating along +z with E along x and B along y",
    }
  ),

  // Q115 [2009] — 2M VSA
  sub(
    115, 2, 2009, "Easy", T_SPEC, S_MIXED_SPEC,
    "Answer the following questions:\n(a) Optical and radio telescopes are built on the ground while X-ray astronomy is possible only from satellites orbiting the Earth. Why?\n(b) The small ozone layer on top of the stratosphere is crucial for human survival. Why?",
    "(a) Earth's atmosphere absorbs celestial X-rays (O₂/N₂), preventing them from reaching the ground, whereas visible light and radio waves pass through atmospheric windows.\n(b) Ozone absorbs harmful solar UV-B & UV-C rays, protecting life from DNA damage, skin cancer and cataracts.",
    [
      "Compare atmospheric transparency for X-rays vs visible/radio waves in (a).",
    ],
    "**(a)** Earth's atmosphere (chiefly oxygen and nitrogen gases) **strongly absorbs incoming celestial X-rays**, so they never reach the ground — hence X-ray telescopes must orbit above the atmosphere on satellites. By contrast, the atmosphere has transparent windows for **visible light and radio waves**, so optical and radio telescopes work effectively on the ground.\n**(b)** The stratospheric **ozone (O₃) layer** absorbs most harmful high-energy solar **ultraviolet (UV)** radiation (UV-B & UV-C), shielding living organisms from DNA damage, skin cancer, cataracts, and ecological disruption.",
    [
      "(a) Atmosphere absorbs X-rays (needs orbiting satellites); transparent to visible & radio waves.",
      "(b) Ozone shields Earth from harmful solar UV radiation.",
    ],
    "Atmospheric window = visible + radio; X-rays & UV get absorbed!",
    "(a) Atmosphere X-rays ko absorb kar leta hai (so satellites needed), visible & radio pass ho jaati hain. (b) Ozone harmful UV absorb karke humein bachati hai.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q116 [2008] — 2M VSA (Cross-Chapter Linked: Ch. 5 Magnetism and Matter)
  sub(
    116, 2, 2008, "Easy", T_LINK, S_SUSC,
    "Define magnetic susceptibility of a material. Name two elements, one having positive susceptibility and the other having negative susceptibility. What does negative susceptibility signify?",
    "χ_m = M/H (ratio of magnetisation M to magnetising intensity H; dimensionless). Positive χ_m (paramagnetic): Aluminium (Al). Negative χ_m (diamagnetic): Bismuth (Bi). Negative χ_m signifies magnetisation opposite to the applied field (diamagnetism / feeble repulsion).",
    [
      "Note: Cross-chapter question from Class 12 Physics Ch. 5 (Magnetism and Matter) included in this PDF compilation.",
    ],
    "• **Magnetic susceptibility (χ_m):** Defined as the ratio of the **magnetisation (M)** induced in a material to the **magnetising field intensity (H)** producing it: **χ_m = M / H** (dimensionless quantity).\n• **Element with positive χ_m (paramagnetic):** **Aluminium (Al)** (also sodium, platinum, oxygen).\n• **Element with negative χ_m (diamagnetic):** **Bismuth (Bi)** (also copper, lead, gold).\n• **Significance of negative χ_m:** Magnetisation M⃗ is directed **opposite** to the applied field H⃗; such materials are feebly repelled by a magnet (characteristic of **diamagnetism**).",
    [
      "Define χ_m = M / H (dimensionless).",
      "Positive χ_m element: Al (paramagnetic); Negative χ_m element: Bi (diamagnetic).",
      "Negative χ_m means M⃗ opposes H⃗ (diamagnetic repulsion).",
    ],
    "Cross-chapter Ch. 5: χ_m = M/H; +ve = Al (para), −ve = Bi (dia).",
    "Ye Ch. 5 ka question hai: χ_m = M/H. Positive = Aluminium (paramagnetic), Negative = Bismuth (diamagnetic — field ke opposite magnetise hota hai).",
    { ncertRef: "NCERT Class 12 Physics, Ch. 5 (Magnetism and Matter — Cross-Chapter Linked)" }
  ),

  // Q117 [2008] — 2M VSA (diagram)
  sub(
    117, 2, 2008, "Easy", T_EMW, S_GEOM,
    "What is meant by the transverse nature of electromagnetic waves? Draw a diagram showing the propagation of an electromagnetic wave along the x-direction, indicating clearly the directions of the oscillating electric and magnetic fields associated with it.",
    "Transverse nature means E⃗ and B⃗ oscillate perpendicular to the direction of wave propagation and perpendicular to each other (no field component along propagation). Along +x: E⃗ along ±y (ĵ), B⃗ along ±z (k̂), in phase. See diagram.",
    [
      "Clearly state 'perpendicular to propagation direction' AND show ĵ × k̂ = î.",
    ],
    "• **Transverse nature:** In an EM wave, both the oscillating electric field **E⃗** and magnetic field **B⃗** are **perpendicular to the direction of wave propagation** (and mutually perpendicular to each other), with zero field component along the propagation axis.\n• **Diagram (+x direction):** Draw horizontal +x axis (propagation). Sketch E⃗ = E₀ sin(kx − ωt) ĵ oscillating along ±y (x–y plane) and B⃗ = B₀ sin(kx − ωt) k̂ oscillating along ±z (x–z plane), strictly in phase with aligned crests and zeros (ĵ × k̂ = î).",
    [
      "Define transverse: E⃗ ⊥ propagation and B⃗ ⊥ propagation (and E⃗ ⊥ B⃗).",
      "Sketch +x propagation, E⃗ in x–y plane, B⃗ in x–z plane, peaks aligned.",
    ],
    "Transverse = zero field along propagation axis (+x).",
    "Transverse ka matlab E⃗ aur B⃗ dono propagation direction ke perpendicular oscillate karte hain (+x ke liye E⃗ y par, B⃗ z par).",
    {
      ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)",
      img: "c12-phy-ch08-em-wave-x",
      alt: "Transverse EM wave along +x direction with E along y and B along z",
    }
  ),

  // Q118 [2004] — 2M VSA
  sub(
    118, 2, 2004, "Easy", T_SPEC, S_X_GAMMA,
    "Find the wavelength of electromagnetic waves of frequency 5 × 10¹⁹ Hz in free space. Give its two applications.",
    "λ = c/ν = (3 × 10⁸)/(5 × 10¹⁹) = 6 × 10⁻¹² m (gamma rays). Applications: (1) Cancer radiotherapy (destroying malignant cells), (2) Sterilisation of surgical instruments & food.",
    [
      "Watch powers of 10: (3/5) × 10⁸⁻¹⁹ = 0.6 × 10⁻¹¹ = 6 × 10⁻¹² m!",
    ],
    "Using **c = νλ** in free space:\nλ = c / ν = (3 × 10⁸ m s⁻¹) / (5 × 10¹⁹ s⁻¹) = 0.6 × 10⁻¹¹ m = **6 × 10⁻¹² m**.\nThis wavelength (< 10⁻¹¹ m) lies in the **gamma-ray** region.\n**Two applications of gamma rays:**\n1. Radiotherapy in medicine to destroy cancerous/malignant tumour cells.\n2. Sterilisation of surgical instruments and food (killing microbes).",
    [
      "Formula: λ = c / ν.",
      "Substitute: λ = 3×10⁸ / 5×10¹⁹ = 0.6 × 10⁻¹¹ m = 6 × 10⁻¹² m (γ-rays).",
      "Give 2 uses: cancer radiotherapy + sterilising medical tools/food.",
    ],
    "0.6 × 10⁻¹¹ = 6 × 10⁻¹² m (gamma rays)!",
    "λ = 3×10⁸ / 5×10¹⁹ = 6×10⁻¹² m (gamma rays). Uses: cancer radiotherapy aur surgical tools ki sterilisation.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),
];
