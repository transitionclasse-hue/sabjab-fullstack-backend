import {
  sub,
  T_DISP,
  T_EMW,
  T_SPEC,
  S_AMPERE_MAX,
  S_IC_VS_ID,
  S_SOURCES,
  S_SPEED,
  S_GEOM,
  S_ENERGY,
  S_RADIO_MW,
  S_IR,
  S_UV,
  S_MIXED_SPEC,
} from "./helpers.js";

export const PART4 = [
  // Q119 [2026 • Set 55-2-1] — 3M SA
  sub(
    119, 3, 2026, "Easy", T_SPEC, S_MIXED_SPEC,
    "Name the electromagnetic waves which are used for:\n(i) detection of fractures in bones\n(ii) physiotherapy\n(iii) radar systems\nAlso write their wavelength range.",
    "(i) X-rays (10⁻⁸ m to 10⁻¹¹ m / 1 nm to 10⁻³ nm); (ii) Infrared waves (700 nm to 1 mm); (iii) Microwaves (1 mm to 0.3 m / 0.1 m).",
    [
      "Always quote BOTH the wave name and its wavelength range for full 3 marks.",
    ],
    "• **(i) Detection of bone fractures:** **X-rays** — pass through soft tissue but absorbed by bone. *Wavelength range:* **~1 nm to 10⁻³ nm** (10⁻⁹ m to 10⁻¹² m; broader band ~10⁻⁸ m to 10⁻¹¹ m).\n• **(ii) Physiotherapy:** **Infrared (IR) waves** — deep heating relaxes strained muscles. *Wavelength range:* **~700 nm to 1 mm** (7 × 10⁻⁷ m to 10⁻³ m).\n• **(iii) Radar systems:** **Microwaves** — short wavelength gives narrow directional beams reflected by metal aircraft. *Wavelength range:* **~1 mm to 0.3 m** (10⁻³ m to ~0.1–0.3 m).",
    [
      "(i) Bone fractures → X-rays (~10⁻⁸ m to 10⁻¹¹ m).",
      "(ii) Physiotherapy → Infrared (~7 × 10⁻⁷ m to 10⁻³ m).",
      "(iii) Radar systems → Microwaves (~10⁻³ m to 0.3 m).",
    ],
    "Bones = X-ray; Heat/physio = IR; Radar = Microwave.",
    "(i) X-rays (10⁻⁸–10⁻¹¹ m), (ii) Infrared (700 nm–1 mm), (iii) Microwaves (1 mm–0.3 m). Range zaroor likho!",
    { set: "55-2-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q120 [2026 • Set 55-2-2] — 3M SA
  sub(
    120, 3, 2026, "Easy", T_SPEC, S_MIXED_SPEC,
    "Name the electromagnetic waves which are used:\n(i) as a diagnostic tool in medicine\n(ii) in remote switches for TV sets\n(iii) in water purifiers\nAlso write their wavelength range.",
    "(i) X-rays (1 nm to 10⁻³ nm / 10⁻⁸–10⁻¹¹ m); (ii) Infrared waves (700 nm to 1 mm); (iii) Ultraviolet (UV) rays (400 nm to 1 nm).",
    [
      "Pair each application with its exact NCERT band and wavelength range.",
    ],
    "• **(i) Diagnostic tool in medicine:** **X-rays** (radiography & CT scans). *Wavelength range:* **~10⁻⁸ m to 10⁻¹¹ m** (NCERT diagnostic band: 1 nm to 10⁻³ nm).\n• **(ii) Remote switches for TV sets:** **Infrared (IR) waves** (LEDs ~940 nm). *Wavelength range:* **~700 nm to 1 mm** (7 × 10⁻⁷ m to 10⁻³ m).\n• **(iii) Water purifiers:** **Ultraviolet (UV) rays** (UV-C ~254 nm destroys germs). *Wavelength range:* **~400 nm to 1 nm** (4 × 10⁻⁷ m to 10⁻⁹ m).",
    [
      "(i) Medical diagnosis → X-rays (1 nm to 10⁻³ nm).",
      "(ii) TV remote → Infrared (700 nm to 1 mm).",
      "(iii) Water purifier → UV rays (400 nm to 1 nm).",
    ],
    "Diagnostic = X-ray; Remote = IR; Purifier = UV.",
    "(i) X-rays (1 nm–10⁻³ nm), (ii) Infrared (700 nm–1 mm), (iii) UV (400 nm–1 nm).",
    { set: "55-2-2", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q121 [2026 • Set 55-2-3] — 3M SA
  sub(
    121, 3, 2026, "Easy", T_SPEC, S_MIXED_SPEC,
    "Name the electromagnetic waves which are (i) also known as 'heat waves', (ii) used in LASIK eye surgery, (iii) used to destroy cancer cells. Also write their wavelength range.",
    "(i) Infrared waves (700 nm to 1 mm); (ii) Ultraviolet (UV) rays (400 nm to 1 nm — excimer laser ~193 nm); (iii) Gamma rays (< 10⁻¹² m / < 10⁻³ nm).",
    [
      "Match all 3 names + wavelength ranges carefully (NCERT lists UV for LASIK).",
    ],
    "• **(i) 'Heat waves':** **Infrared (IR) waves** — absorbed readily by water molecules, raising temperature. *Wavelength range:* **~700 nm to 1 mm** (7 × 10⁻⁷ m to 10⁻³ m).\n• **(ii) LASIK eye surgery:** **Ultraviolet (UV) rays** (argon-fluoride excimer laser ~193 nm reshapes the cornea precisely). *Wavelength range:* **~400 nm to 1 nm** (4 × 10⁻⁷ m to 10⁻⁹ m).\n• **(iii) Destroying cancer cells (radiotherapy):** **Gamma rays** — very high-energy photons destroy malignant tumour cells. *Wavelength range:* **< 10⁻¹² m** (less than ~10⁻³ nm).",
    [
      "(i) Heat waves → Infrared (7 × 10⁻⁷ m to 10⁻³ m).",
      "(ii) LASIK eye surgery → UV rays (4 × 10⁻⁷ m to 10⁻⁹ m).",
      "(iii) Cancer cells → Gamma rays (< 10⁻¹² m).",
    ],
    "Heat = IR; LASIK = UV; Cancer = Gamma rays.",
    "(i) IR (700 nm–1 mm), (ii) UV (400 nm–1 nm, LASIK), (iii) Gamma rays (< 10⁻¹² m, cancer radiotherapy).",
    { set: "55-2-3", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q122 [2026 • Set 55-3-1] — 3M SA (diagram)
  sub(
    122, 3, 2026, "Medium", T_EMW, S_GEOM,
    "(a) Depict the variation of electric field (E⃗) and magnetic field (B⃗) with respect to the direction of propagation of an electromagnetic wave. Write their two important characteristics.\n(b) Show that 1/√(ε₀μ₀) gives the velocity of an electromagnetic wave in free space.",
    "(a) Along +x: E⃗ = E₀ sin(kx − ωt) ĵ (x–y plane), B⃗ = B₀ sin(kx − ωt) k̂ (x–z plane), in phase (see diagram). Characteristics: transverse (E⃗ ⊥ B⃗ ⊥ k⃗) and travel in vacuum at c = 3 × 10⁸ m s⁻¹ with E₀ = cB₀.\n(b) Comparing Maxwell's wave equation ∂²E/∂x² = μ₀ε₀ (∂²E/∂t²) with ∂²E/∂x² = (1/v²)(∂²E/∂t²) gives v = 1/√(μ₀ε₀) = 3 × 10⁸ m s⁻¹ = c (also check dimensionally: [1/√(ε₀μ₀)] = [L T⁻¹]).",
    [
      "For (b), compare Maxwell's wave equation with standard 1D wave equation AND plug in μ₀ = 4π×10⁻⁷, ε₀ = 8.85×10⁻¹²!",
    ],
    "**(a) Diagram & Characteristics:** For propagation along +x, **E⃗ = E₀ sin(kx − ωt) ĵ** oscillates vertically in the x–y plane and **B⃗ = B₀ sin(kx − ωt) k̂** oscillates horizontally in the x–z plane, strictly in phase (aligned crests/zeros; ĵ × k̂ = î). *Two characteristics:*\n1. Transverse nature: E⃗, B⃗ and propagation direction are mutually perpendicular.\n2. Need no material medium; travel in vacuum at c = 3 × 10⁸ m s⁻¹ with E₀ = cB₀.\n\n**(b) Proof that 1/√(ε₀μ₀) = c:**\nFrom Maxwell's equations in charge-free vacuum, the electric field obeys:\n∂²E/∂x² = μ₀ε₀ (∂²E/∂t²).\nComparing with the standard 1D wave equation ∂²E/∂x² = (1/v²)(∂²E/∂t²):\n1/v² = μ₀ε₀ ⇒ **v = 1/√(ε₀μ₀)**.\nSubstituting μ₀ = 4π × 10⁻⁷ T m A⁻¹ and ε₀ = 8.85 × 10⁻¹² C² N⁻¹ m⁻²:\nv = 1/√[(4π × 10⁻⁷)(8.85 × 10⁻¹²)] ≈ **3 × 10⁸ m s⁻¹ = c** (speed of light in vacuum).\n*(Dimensional check: [ε₀] = M⁻¹L⁻³T⁴A², [μ₀] = MLT⁻²A⁻² ⇒ [ε₀μ₀] = L⁻²T² ⇒ [1/√(ε₀μ₀)] = LT⁻¹.)*",
    [
      "(a) Sketch +x EM wave (E⃗ along y, B⃗ along z, in phase) + 2 properties.",
      "(b) Compare ∂²E/∂x² = μ₀ε₀ ∂²E/∂t² with standard wave equation ∂²E/∂x² = (1/v²) ∂²E/∂t².",
      "Substitute μ₀ and ε₀ to obtain v = 1/√(ε₀μ₀) ≈ 3 × 10⁸ m s⁻¹ = c.",
    ],
    "Include numeric check: 1/√(4π×10⁻⁷ × 8.85×10⁻¹²) = 3×10⁸ m/s!",
    "(a) +x wave draw karo (E⃗ y par, B⃗ z par) + 2 properties. (b) Wave equation compare karke v = 1/√(ε₀μ₀) = 3×10⁸ m/s prove karo.",
    {
      set: "55-3-1",
      ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)",
      img: "c12-phy-ch08-em-wave-x",
      alt: "Plane EM wave propagating along +x with E along y and B along z",
    }
  ),

  // Q123 [2026 • Set 55-4-2] — 3M SA
  sub(
    123, 3, 2026, "Easy", T_SPEC, S_RADIO_MW,
    "What are microwaves? How are they produced? Give any two uses of microwaves.",
    "Short-wavelength radio waves (λ ~ 0.1 m to 1 mm; ν ~ 3 GHz to 300 GHz). Produced by special vacuum tubes: klystrons, magnetrons and Gunn diodes. Uses: (1) RADAR systems (aircraft navigation, speed guns), (2) Microwave ovens (heating water-containing food).",
    [
      "Don't miss naming klystrons, magnetrons and Gunn diodes!",
    ],
    "• **Microwaves:** Electromagnetic waves lying between radio waves and infrared, with wavelength approximately **0.1 m to 1 mm** (10⁻¹ m to 10⁻³ m; broader range ~1 m to 1 mm) and frequency **~3 × 10⁹ Hz to 3 × 10¹¹ Hz** (GHz band).\n• **Production:** Generated by special high-frequency electronic vacuum-tube/solid-state oscillators: **klystrons, magnetrons and Gunn diodes**.\n• **Two uses:**\n  1. **RADAR systems** for aircraft navigation and traffic speed guns (short wavelength allows sharp narrow beams).\n  2. **Microwave ovens** for cooking/heating food (frequency ~2.45 GHz matches resonant rotation of polar water molecules).",
    [
      "Define microwaves with wavelength/frequency range (~1 mm–0.1 m, GHz).",
      "Production: klystrons, magnetrons, Gunn diodes.",
      "Two uses: RADAR systems + microwave ovens.",
    ],
    "Microwaves = Klystron/Magnetron/Gunn diode → RADAR & ovens!",
    "Microwaves (1 mm–0.1 m) klystron, magnetron aur Gunn diode se banti hain. Uses: RADAR aur microwave oven.",
    { set: "55-4-2", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q124 [2026 • Set 55-5-1] — 3M SA (diagram) — fixed typo i_c → i_d in source PDF final answer
  sub(
    124, 3, 2026, "Medium", T_DISP, S_AMPERE_MAX,
    "What is displacement current (i_d)? Considering the case of charging of a capacitor, show that i_d = ε₀ (dΦ_E / dt). What is the value of i_d for a conductor across which a constant voltage is applied?",
    "Displacement current i_d is the current arising from a time-varying electric flux: i_d = ε₀ (dΦ_E/dt). For a charging capacitor, E = q/(ε₀A) ⇒ Φ_E = EA = q/ε₀ ⇒ i_d = ε₀ dΦ_E/dt = dq/dt = i_c. For a conductor across a constant voltage, E is constant ⇒ dΦ_E/dt = 0 ⇒ i_d = 0.",
    [
      "Prove i_d = i_c via Φ_E = q/ε₀, then apply dE/dt = 0 for constant DC voltage across a conductor.",
    ],
    "• **Displacement current (i_d):** The current arising in a region due to a time-varying electric field (changing electric flux Φ_E), without actual flow of charges: **i_d = ε₀ (dΦ_E/dt)**.\n• **Derivation for a charging capacitor:** Let a parallel plate capacitor of plate area A hold instantaneous charge q. Uniform field between plates is E = σ/ε₀ = q/(ε₀A). Electric flux across the gap area A is Φ_E = EA = q/ε₀.\nDifferentiating:\n**i_d = ε₀ (dΦ_E/dt) = ε₀ d/dt(q/ε₀) = dq/dt = i_c**.\nThus displacement current equals conduction current and restores continuity across the gap.\n• **Constant voltage across a conductor:** Steady voltage produces a constant electric field inside the conductor (dE/dt = 0 ⇒ dΦ_E/dt = 0). Hence **i_d = 0** (only steady conduction current i_c flows). *(Note: source PDF final summary had a typo writing i_c instead of i_d; exact definition is i_d = ε₀ dΦ_E/dt.)*",
    [
      "Define displacement current i_d = ε₀ (dΦ_E/dt).",
      "Derive E = q/(ε₀A) → Φ_E = q/ε₀ → i_d = ε₀ dΦ_E/dt = dq/dt = i_c.",
      "Constant voltage ⇒ dE/dt = 0 ⇒ i_d = 0.",
    ],
    "Constant V ⇒ constant E ⇒ i_d = 0!",
    "i_d = ε₀ dΦ_E/dt charging capacitor mein i_c ke equal hoti hai. Constant voltage wale conductor mein E constant hai, isliye i_d = 0!",
    {
      set: "55-5-1",
      ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.2)",
      img: "c12-phy-ch08-capacitor-id",
      alt: "Charging parallel plate capacitor illustrating i_d = epsilon_0 dPhi_E/dt",
    }
  ),

  // Q125 [2026 • Set 55-5-2] — 3M SA (diagram)
  sub(
    125, 3, 2026, "Medium", T_DISP, S_IC_VS_ID,
    "Differentiate between conduction current and displacement current. A capacitor is connected across a source providing time-dependent current. Explain how the total current at an instant is the sum of conduction current and displacement current in the circuit at that instant.",
    "I_c = dq/dt (actual charge flow in conductors) vs I_d = ε₀ dΦ_E/dt (changing electric flux, even in vacuum). In the wires I_d = 0 so I = I_c; in the gap I_c = 0 so I = I_d; since I_d = dq/dt = I_c at every instant, I = I_c + I_d stays identical everywhere around the circuit.",
    [
      "Show clearly what I_c and I_d equal in the wires vs inside the capacitor gap.",
    ],
    "• **Differences:**\n  1. *Origin:* Conduction current **I_c = dq/dt** comes from actual flow of free charges in a conductor; displacement current **I_d = ε₀ dΦ_E/dt** arises from a time-varying electric flux with no charge motion.\n  2. *Medium:* I_c requires a material conductor (obeys Ohm's law); I_d exists even in vacuum/dielectric gaps.\n• **Total current continuity:** For a capacitor of area A carrying time-varying charge q(t):\n  – *Inside connecting wires:* I_d = 0, so total current I = I_c + 0 = I_c = dq/dt.\n  – *Inside capacitor gap:* I_c = 0, while E = q/(ε₀A) gives Φ_E = q/ε₀ and I_d = ε₀ dΦ_E/dt = dq/dt = I_c, so total current I = 0 + I_d = I_d.\nHence **I = I_c + I_d** has the exact same instantaneous value at every point of the circuit (Ampere–Maxwell law).",
    [
      "Compare I_c vs I_d (origin, formula, medium).",
      "Show wires: I = I_c (I_d = 0); gap: I = I_d (I_c = 0).",
      "Prove I_d = dq/dt = I_c ⇒ I = I_c + I_d is continuous everywhere.",
    ],
    "Wires: I_c + 0; Gap: 0 + I_d; I_c = I_d ⇒ I_c + I_d continuous!",
    "Wire mein sirf I_c, gap mein sirf I_d, aur har instant par I_d = dq/dt = I_c — isliye total current (I_c + I_d) har jagah same rehta hai.",
    {
      set: "55-5-2",
      ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.2)",
      img: "c12-phy-ch08-capacitor-id",
      alt: "Total current I = I_c + I_d continuity across wires and capacitor gap",
    }
  ),

  // Q126 [2025 • Set 55-1-1] — 3M SA (diagram)
  sub(
    126, 3, 2025, "Medium", T_DISP, S_AMPERE_MAX,
    "(a) A parallel plate capacitor is charged by an ac source. Show that the sum of conduction current (I_c) and the displacement current (I_d) has the same value at all points of the circuit.\n(b) In case (a) above, is Kirchhoff's first rule (junction rule) valid at each plate of the capacitor? Explain.",
    "(a) E = q/(ε₀A) ⇒ Φ_E = q/ε₀ ⇒ I_d = ε₀ dΦ_E/dt = dq/dt = I_c; thus I_c + I_d = I_c (in wires) = I_d (in gap) everywhere.\n(b) Yes — Kirchhoff's junction rule is valid at each plate provided displacement current I_d is included along with I_c (I_c entering plate = I_d leaving into gap).",
    [
      "(b) Classic conceptual trap: junction rule holds ONLY when I_d is counted as part of total current!",
    ],
    "**(a)** Let instantaneous charge on each plate (area A) be q(t). Electric field E = q/(ε₀A) and electric flux Φ_E = EA = q/ε₀.\n• In connecting wires: I_c = dq/dt (and I_d = 0), so I_c + I_d = dq/dt.\n• Between capacitor plates: I_c = 0, while **I_d = ε₀ (dΦ_E/dt) = ε₀ A (dE/dt) = ε₀ A · [1/(ε₀A)](dq/dt) = dq/dt = I_c**, so I_c + I_d = dq/dt.\nHence **I_c + I_d has the exact same value at every point** of the AC circuit.\n**(b) Yes**, Kirchhoff's first rule (junction rule) is **valid at each plate**, provided **displacement current I_d is included** along with conduction current I_c. At one plate, conduction current I_c arrives via the wire and equal displacement current I_d (= I_c) leaves into the gap (and vice versa at the other plate), keeping net current entering equal to net current leaving.",
    [
      "(a) Derive I_d = ε₀ A (dE/dt) = dq/dt = I_c ⇒ I_c + I_d constant around loop.",
      "(b) State YES, when I_d is included: I_c entering plate = I_d leaving into gap.",
    ],
    "Junction rule works at capacitor plates ONLY if you include I_d!",
    "(a) I_d = dq/dt = I_c, so I_c + I_d har jagah same hai. (b) Haan, Kirchhoff's junction rule valid hai agar conduction ke saath displacement current I_d bhi jodein.",
    {
      set: "55-1-1",
      ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.2)",
      img: "c12-phy-ch08-capacitor-id",
      alt: "Capacitor plate junction showing I_c entering and equal I_d leaving across gap",
    }
  ),

  // Q127 [2025 • Set 55-2-1] — 3M SA
  sub(
    127, 3, 2025, "Easy", T_SPEC, S_MIXED_SPEC,
    "(a) The electric field E⃗ of an electromagnetic wave propagating in north direction is oscillating in up and down direction. Describe the direction of magnetic field B⃗ of the wave.\n(b) Are the wavelength of radio waves and microwaves longer or shorter than those detectable by human eyes?\n(c) Write main use of each of the following in human life:\n(i) Infrared waves\n(ii) Gamma rays",
    "(a) Horizontal east–west direction (perpendicular to both vertical E⃗ and northward propagation, keeping E⃗ × B⃗ pointing north).\n(b) Longer (visible light is 400–700 nm; microwaves ~1 mm–0.1 m and radio waves > 0.1 m).\n(c)(i) Infrared: physiotherapy / TV remotes / thermal imaging; (ii) Gamma rays: cancer radiotherapy / sterilising medical equipment.",
    [
      "For (a), E⃗ oscillates up AND down, so B⃗ oscillates along the east–west line (horizontal)!",
    ],
    "**(a)** Propagation is towards **north**, and E⃗ oscillates vertically (**up and down**). Since E⃗, B⃗ and propagation direction are mutually perpendicular with E⃗ × B⃗ pointing north, **B⃗ oscillates horizontally along the east–west direction** (when E⃗ points up, B⃗ points east; when E⃗ points down, B⃗ points west).\n**(b)** **Longer.** Human eyes detect visible light (~400 nm to 700 nm). Microwaves (~1 mm to 0.1 m) and radio waves (> 0.1 m) have much longer wavelengths.\n**(c) Main uses:**\n  (i) **Infrared waves:** Remote controls, physiotherapy heat therapy, and thermal imaging/night-vision cameras.\n  (ii) **Gamma rays:** Radiotherapy for cancer treatment and sterilisation of surgical tools.",
    [
      "(a) Perpendicular to vertical (up–down) and north ⇒ east–west (horizontal).",
      "(b) Compare with visible (400–700 nm) ⇒ longer.",
      "(c) Write 1 clear human-life use each for IR and γ-rays.",
    ],
    "Up × East = North ⇒ B⃗ oscillates east–west!",
    "(a) Vertical (up-down) aur North ke perpendicular East–West line par B⃗ oscillate karega. (b) Radio & microwaves visible se lambi hoti hain. (c) IR: remote/physiotherapy; Gamma: cancer radiotherapy.",
    { set: "55-2-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3 & 8.4)" }
  ),

  // Q128 [2025 • Set 55-2-2] — 3M SA
  sub(
    128, 3, 2025, "Medium", T_EMW, S_GEOM,
    "(a) How is an electromagnetic wave produced?\n(b) An electromagnetic wave is travelling in vertically upward direction. At an instant, its electric field vector points in west direction. In which direction does the magnetic field vector point at that instant?\n(c) Estimate the ratio of shortest wavelength of radio waves to the longest wavelength of gamma waves.",
    "(a) By accelerating/oscillating charges producing mutually regenerating time-varying E⃗ and B⃗ fields.\n(b) South (−ŷ, since East = +x̂, North = +ŷ, Up = +ẑ and (−x̂) × (−ŷ) = +ẑ).\n(c) ~10⁻¹ m / 10⁻¹² m = 10¹¹.",
    [
      "(b) Assign x̂ = East, ŷ = North, ẑ = Up; solve (−x̂) × B̂ = +ẑ!",
      "(c) Shortest radio λ ≈ 0.1 m (10⁻¹ m); longest gamma λ ≈ 10⁻¹² m (or 10⁻¹¹ m → 10¹⁰–10¹¹).",
    ],
    "**(a)** An EM wave is produced by an **accelerating (oscillating) electric charge**. The oscillating charge creates a time-varying E⃗ field, which induces a time-varying B⃗ field (Ampere–Maxwell law), which induces E⃗ (Faraday's law). These mutually sustain and propagate outward at the same frequency.\n**(b)** Take **East = +x̂, North = +ŷ, Up = +ẑ**. Propagation is **+ẑ** and E⃗ points **west (−x̂)**. Using E⃗ × B⃗ ∥ +ẑ: (−x̂) × B̂ = +ẑ ⇒ **B̂ = −ŷ**, which points **south**.\n**(c)** Shortest radio wavelength ≈ **10⁻¹ m** (0.1 m) and longest gamma wavelength ≈ **10⁻¹² m** (NCERT boundary ~10⁻¹¹–10⁻¹² m):\nRatio = λ_{radio,min} / λ_{gamma,max} = 10⁻¹ / 10⁻¹² = **10¹¹** (order of 10¹¹).",
    [
      "(a) Accelerating/oscillating charge → mutually regenerating E⃗ ↔ B⃗.",
      "(b) Set coordinates (E=+x̂, N=+ŷ, Up=+ẑ); (−x̂)×(−ŷ) = +ẑ ⇒ South.",
      "(c) Compute 10⁻¹ / 10⁻¹² = 10¹¹.",
    ],
    "West × South = Up ⇒ B⃗ points South; Ratio ≈ 10⁻¹/10⁻¹² = 10¹¹.",
    "(a) Oscillating charge se E⃗↔B⃗ bante hain. (b) West (−î) × South (−ĵ) = Up (+k̂) ⇒ B⃗ South mein. (c) 10⁻¹ / 10⁻¹² = 10¹¹.",
    { set: "55-2-2", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3 & 8.4)" }
  ),

  // Q129 [2025 • Set 55-2-3] — 3M SA
  sub(
    129, 3, 2025, "Medium", T_EMW, S_ENERGY,
    "(a) The amplitude of a light wave becomes n times. This results in intensity of the wave becoming m times. What is the relation between n and m?\n(b) White light is incident on three identical surfaces — a black surface, a yellow surface and a white surface, one by one. For which surface, the pressure exerted on the surface by the incident light will be (i) maximum (ii) minimum? Justify your answer.",
    "(a) m = n² (since intensity I ∝ A²).\n(b)(i) Maximum on white surface (reflects almost all light → momentum reverses ⇒ P ≈ 2I/c); (ii) Minimum on black surface (absorbs almost all light ⇒ P ≈ I/c).",
    [
      "Complete reflection doubles momentum transfer compared to complete absorption!",
    ],
    "**(a)** Intensity of an EM/light wave is proportional to the square of its amplitude: **I ∝ A²**. If amplitude becomes nA, new intensity becomes I' ∝ (nA)² = n²A² = n²I. Given I' = mI, we get **m = n²**.\n**(b)** Radiation pressure depends on momentum transfer per unit time per unit area:\n• Complete absorption: P = I/c.\n• Complete reflection: momentum reverses (+p → −p), doubling change Δp = 2p ⇒ P = 2I/c.\n  **(i) Maximum pressure:** **White surface** — reflects almost all incident white light (P ≈ 2I/c).\n  **(ii) Minimum pressure:** **Black surface** — absorbs almost all incident light (P ≈ I/c). (Yellow surface reflects only part, lying in between.)",
    [
      "(a) I ∝ A² ⇒ (nA)² = n²A² ⇒ m = n².",
      "(b) Compare P_abs = I/c vs P_refl = 2I/c.",
      "Conclude max = white (reflects most), min = black (absorbs most).",
    ],
    "m = n²; White = 2I/c (Max), Black = I/c (Min).",
    "(a) I ∝ A² se sidha m = n². (b) White surface reflect karke double momentum transfer karta hai (2I/c = Max), black absorb karta hai (I/c = Min).",
    { set: "55-2-3", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q130 [2025 • Set 55-4-1] — 3M SA
  sub(
    130, 3, 2025, "Easy", T_EMW, S_GEOM,
    "(a) State any three characteristics of electromagnetic waves.\n(b) Briefly explain how and where the displacement current exists during the charging of a capacitor.",
    "(a) (1) Transverse (E⃗ ⊥ B⃗ ⊥ propagation, in phase); (2) Travel in vacuum at c = 1/√(μ₀ε₀) = 3 × 10⁸ m s⁻¹ with no medium needed; (3) Carry energy and momentum (E₀ = cB₀; uncharged, undeflected by E⃗ or B⃗ fields).\n(b) Exists in the insulating/air/vacuum gap between capacitor plates due to the changing electric flux Φ_E (I_d = ε₀ dΦ_E/dt = I_c).",
    [
      "Answer BOTH 'how' (changing electric flux) and 'where' (gap between plates) in (b).",
    ],
    "**(a) Three characteristics of EM waves:**\n1. **Transverse nature:** E⃗, B⃗ and direction of propagation are mutually perpendicular, with E⃗ and B⃗ oscillating in phase.\n2. **Speed & medium:** Require no material medium; travel through vacuum at constant speed c = 1/√(μ₀ε₀) = 3 × 10⁸ m s⁻¹.\n3. **Energy, momentum & neutrality:** Carry energy and momentum (p = U/c), obey E₀ = cB₀, and are undeflected by electric or magnetic fields.\n**(b) Displacement current in charging capacitor:**\n• *Where:* Inside the **space/gap between the capacitor plates** (where conduction current I_c = 0).\n• *How:* Charge accumulating on the plates raises the electric field E(t) and hence electric flux Φ_E(t) between them. This time-varying flux produces displacement current **I_d = ε₀ (dΦ_E/dt)**, equal to conduction current I_c in the wires, keeping current continuous across the gap.",
    [
      "(a) State 3 distinct EM wave properties.",
      "(b) Where: space between plates. How: changing electric flux ⇒ I_d = ε₀ dΦ_E/dt (= I_c).",
    ],
    "Don't miss 'where' (between plates) and 'how' (changing Φ_E)!",
    "(a) Transverse, speed c in vacuum, energy+momentum carry karti hain. (b) Plates ke beech gap mein changing electric flux se I_d = ε₀ dΦ_E/dt banti hai.",
    { set: "55-4-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.2 & 8.3)" }
  ),

  // Q131 [2025 • Set 55-6-1] — 3M SA
  sub(
    131, 3, 2025, "Easy", T_SPEC, S_MIXED_SPEC,
    "Name the electromagnetic wave used (i) in radar, (ii) in eye surgery and (iii) as diagnostic tool in medicine. Write their wavelength range also.",
    "(i) Microwaves (1 mm to 0.3 m / 0.1 m); (ii) Ultraviolet (UV) rays (400 nm to 1 nm — excimer laser ~193 nm for LASIK); (iii) X-rays (1 nm to 10⁻³ nm / 10⁻⁸ m to 10⁻¹¹ m).",
    [
      "CBSE awards marks separately for each wave name AND its wavelength range.",
    ],
    "• **(i) Radar:** **Microwaves** — wavelength range **~1 mm to 30 cm** (10⁻³ m to 0.1–0.3 m).\n• **(ii) Eye surgery (LASIK):** **Ultraviolet (UV) rays** (excimer laser ~193 nm) — wavelength range **~400 nm to 1 nm** (4 × 10⁻⁷ m to 10⁻⁹ m; NCERT Table 8.1).\n• **(iii) Diagnostic tool in medicine:** **X-rays** — wavelength range **~1 nm to 10⁻³ nm** (10⁻⁹ m to 10⁻¹² m; broader band ~10⁻⁸ m to 10⁻¹¹ m).",
    [
      "(i) Radar → Microwaves (1 mm – 30 cm).",
      "(ii) Eye surgery (LASIK) → UV (1 nm – 400 nm).",
      "(iii) Medical diagnosis → X-rays (10⁻¹¹ m – 10⁻⁸ m).",
    ],
    "Never skip wavelength ranges in 3-mark naming questions!",
    "(i) Radar: Microwaves (1 mm–30 cm), (ii) Eye surgery: UV (1–400 nm), (iii) Medical diagnosis: X-rays (10⁻¹¹–10⁻⁸ m).",
    { set: "55-6-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q132 [2025 • Set 55-7-1] — 3M SA
  sub(
    132, 3, 2025, "Medium", T_DISP, S_IC_VS_ID,
    "(a) Differentiate between 'conduction current' and 'displacement current', giving one similarity and one dissimilarity between them.\n(b) Explain the existence of electromagnetic waves in free space, using the concept of displacement current.",
    "(a) Similarity: both produce magnetic fields & have SI unit ampere (A). Dissimilarity: I_c requires actual charge flow in a conductor; I_d arises from changing electric flux even in vacuum.\n(b) By Ampere–Maxwell law (changing E⃗ → changing B⃗) and Faraday's law (changing B⃗ → changing E⃗), both fields mutually regenerate in vacuum and propagate at c = 1/√(μ₀ε₀).",
    [
      "Pair Ampere–Maxwell law (displacement current!) with Faraday's law for (b).",
    ],
    "**(a) Conduction current (I_c = dq/dt) vs Displacement current (I_d = ε₀ dΦ_E/dt):**\n• *Similarity:* Both produce a magnetic field around them and share the same SI unit, the **ampere (A)** (both enter Ampere–Maxwell law).\n• *Dissimilarity:* I_c involves **actual flow of free charges** through a conducting medium, whereas I_d involves **no charge flow** and exists even in **vacuum** wherever the electric field changes with time.\n\n**(b) Existence of EM waves in free space:**\nIn free space (I_c = 0), displacement current turns Ampere–Maxwell law into **∮B⃗·dl⃗ = μ₀ε₀ (dΦ_E/dt)** (a changing E⃗ creates a changing B⃗). Meanwhile, Faraday's law states **∮E⃗·dl⃗ = −(dΦ_B/dt)** (a changing B⃗ creates a changing E⃗). Together, time-varying E⃗ and B⃗ fields **mutually regenerate each other** continuously, propagating through vacuum as self-sustaining EM waves at c = 1/√(μ₀ε₀) = 3 × 10⁸ m s⁻¹.",
    [
      "(a) One similarity (both produce B⃗, SI unit ampere) + one dissimilarity (charge flow vs changing flux in vacuum).",
      "(b) Write free-space Ampere–Maxwell law + Faraday's law → mutual regeneration of E⃗ ↔ B⃗ at speed c.",
    ],
    "Ampere–Maxwell (Ė→B) + Faraday (Ḃ→E) = self-sustaining EM wave!",
    "(a) Similarity: dono B⃗ banate hain (unit A). Difference: I_c mein charge flow, I_d mein sirf changing flux. (b) Changing E⃗ se B⃗ aur changing B⃗ se E⃗ lagataar banta rehta hai!",
    { set: "55-7-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.2 & 8.3)" }
  ),

  // Q133 [2025 • Set 55-7-2] — 3M SA
  sub(
    133, 3, 2025, "Easy", T_SPEC, S_MIXED_SPEC,
    "(a) How are electromagnetic waves produced?\n(b) Write the wavelength range and one use of:\n(i) Microwaves, and\n(ii) Ultraviolet waves.",
    "(a) By accelerating/oscillating charges producing mutually regenerating time-varying E⃗ and B⃗ fields.\n(b)(i) Microwaves: 1 mm to 0.1 m (30 cm) — RADAR / microwave ovens. (ii) Ultraviolet waves: 400 nm to 1 nm — water purification / sterilisation / LASIK eye surgery.",
    [
      "Clean 3-part board answer: production + microwave range/use + UV range/use.",
    ],
    "**(a) Production:** EM waves are produced by **accelerating (oscillating) electric charges**. An oscillating charge sets up a time-varying E⃗ field, which induces a time-varying B⃗ field (Ampere–Maxwell law), which in turn induces a changing E⃗ (Faraday's law). These self-sustaining fields travel outward at c = 3 × 10⁸ m s⁻¹ with frequency equal to that of the oscillating charge.\n**(b) Wavelength range & use:**\n  **(i) Microwaves:** **~1 mm to 0.1 m (30 cm)** (10⁻³ m to 0.1–0.3 m). *Use:* RADAR systems for aircraft navigation / microwave ovens.\n  **(ii) Ultraviolet (UV) waves:** **~400 nm to 1 nm** (4 × 10⁻⁷ m to 10⁻⁹ m). *Use:* Killing germs in water purifiers / sterilising surgical instruments / LASIK eye surgery.",
    [
      "(a) Accelerating/oscillating charge → E⃗ ↔ B⃗ wave.",
      "(b)(i) Microwaves: 1 mm–0.1/0.3 m + RADAR/oven.",
      "(b)(ii) UV: 1–400 nm + water purifier/sterilisation.",
    ],
    "MW = 1 mm–0.3 m (RADAR); UV = 1–400 nm (water purifier).",
    "(a) Accelerating charge se E⃗↔B⃗ regenerate hote hain. (b)(i) Microwaves (1 mm–30 cm): RADAR; (ii) UV (1–400 nm): water purifier.",
    { set: "55-7-2", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3 & 8.4)" }
  ),

  // Q134 [2025 • Set 55-7-3] — 3M SA
  sub(
    134, 3, 2025, "Easy", T_SPEC, S_MIXED_SPEC,
    "Name the electromagnetic radiations and write their frequency range:\n(a) Used to take the photograph of the bones\n(b) Produced by hot bodies\n(c) Used in television communication systems",
    "(a) X-rays (~3 × 10¹⁶ Hz to 3 × 10¹⁹ Hz);\n(b) Infrared rays (~3 × 10¹¹ Hz to 4 × 10¹⁴ Hz);\n(c) Radio waves (TV/VHF–UHF bands ~5 × 10⁷ Hz to 10⁹ Hz; radio waves overall < ~3 × 10⁹ Hz).",
    [
      "Careful: question asks for FREQUENCY range (Hz), NOT wavelength range!",
    ],
    "• **(a) Photographs of bones:** **X-rays** — frequency range **~3 × 10¹⁶ Hz to 3 × 10¹⁹ Hz**.\n• **(b) Produced by hot bodies:** **Infrared (IR) rays** — frequency range **~3 × 10¹¹ Hz to 4 × 10¹⁴ Hz**.\n• **(c) Television communication systems:** **Radio waves** (VHF/UHF bands) — TV frequency range **~5 × 10⁷ Hz to 10⁹ Hz** (overall radio waves span below ~3 × 10⁹ Hz).",
    [
      "(a) Bones → X-rays (3×10¹⁶ – 3×10¹⁹ Hz).",
      "(b) Hot bodies → Infrared (3×10¹¹ – 4×10¹⁴ Hz).",
      "(c) TV communication → Radio waves (5×10⁷ – 10⁹ Hz).",
    ],
    "Check units: question asks FREQUENCY (Hz), not metres!",
    "Dhyan do: FREQUENCY (Hz) poocha hai! (a) X-rays (3×10¹⁶–3×10¹⁹ Hz), (b) Infrared (3×10¹¹–4×10¹⁴ Hz), (c) Radio waves (5×10⁷–10⁹ Hz).",
    { set: "55-7-3", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q135 [2024 • Set 55-1-1] — 3M SA
  sub(
    135, 3, 2024, "Medium", T_SPEC, S_MIXED_SPEC,
    "(a) “The wavelength of the electromagnetic wave is often correlated with the characteristic size of the system that radiates.” Give two examples to justify this statement.\n(b)(i) Long distance radio broadcasts use short-wave bands. Why?\n(ii) Optical and radio telescopes are built on the ground, but X-ray astronomy is possible only from satellites orbiting the Earth. Why?",
    "(a) (1) Radio broadcast antennas have length ~λ/2 (several metres for MHz radio waves); (2) Atoms (~10⁻¹⁰ m) emit visible/UV light, while nuclei (~10⁻¹⁴–10⁻¹⁵ m) emit ultra-short gamma rays.\n(b)(i) Short-wave bands (3–30 MHz) reflect off the ionosphere back to Earth (sky wave).\n(b)(ii) Atmosphere absorbs X-rays (O₂/N₂), whereas visible and radio pass through atmospheric windows.",
    [
      "For (a), contrast antenna (m) vs atom (Å) vs nucleus (fm)!",
    ],
    "**(a)** A radiating system emits most efficiently when its physical size is comparable to the wavelength emitted. Two examples:\n1. **Broadcast antennas:** Radiate radio waves best when antenna length L ~ λ/2 (e.g., several metres long for MHz radio waves with metre-scale wavelengths).\n2. **Atomic vs nuclear radiators:** An atom (size ~10⁻¹⁰ m) emits short optical/UV/X-ray wavelengths, while a nucleus (size ~10⁻¹⁴ m) emits gamma rays of correspondingly tiny wavelengths (< 10⁻¹² m).\n**(b)(i)** **Short-wave bands** (3–30 MHz) are **reflected back to Earth by the ionosphere** (sky-wave propagation), allowing long-distance broadcasts far beyond the horizon.\n**(b)(ii)** Earth's atmosphere strongly absorbs celestial **X-rays**, so X-ray detectors must orbit above it on satellites. Visible light and radio waves pass through transparent atmospheric windows, allowing ground-based optical and radio telescopes.",
    [
      "(a) Example 1: antenna size ~ λ/2 (metres). Example 2: atoms/nuclei emit short λ matching tiny size.",
      "(b)(i) Short-wave band reflects off ionosphere.",
      "(b)(ii) Atmosphere absorbs X-rays; transparent to visible & radio waves.",
    ],
    "Size ↔ λ: Antenna (m), Atom (Å), Nucleus (fm)!",
    "(a) Antenna length ~ λ/2 (radio), aur chhote atom/nucleus se chhoti λ (light/gamma) nikalti hai. (b)(i) Short-wave ionosphere se reflect hoti hai; (ii) X-rays atmosphere absorb kar leta hai.",
    { set: "55-1-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q136 [2024 • Set 55-2-1] — 3M SA (diagram)
  sub(
    136, 3, 2024, "Easy", T_EMW, S_GEOM,
    "(a) On what factors does the speed of an electromagnetic wave in a medium depend?\n(b) How is an electromagnetic wave produced?\n(c) Sketch a schematic diagram depicting the electric and magnetic fields for an electromagnetic wave propagating along z-axis.",
    "(a) Permittivity (ε) and permeability (μ) of the medium: v = 1/√(με) = c/√(μ_r ε_r).\n(b) By accelerating/oscillating charges setting up mutually regenerating E⃗ and B⃗ fields.\n(c) Wave along +z, E⃗ along ±x (x–z plane), B⃗ along ±y (y–z plane), in phase (î × ĵ = k̂). See diagram.",
    [
      "Speed does NOT depend on wave frequency/amplitude in a non-dispersive medium — only ε and μ!",
    ],
    "**(a) Factors controlling speed in a medium:** Given by **v = 1/√(με) = c/√(μ_r ε_r)**, so speed depends solely on the **electrical permittivity (ε)** and **magnetic permeability (μ)** (i.e., ε_r and μ_r) of the medium — not on wave amplitude or intensity.\n**(b) Production:** Produced by an **accelerating (oscillating) charge** that creates a time-varying E⃗ field, which produces a time-varying B⃗ field, regenerating each other as they propagate outward at the oscillation frequency.\n**(c) Schematic (+z propagation):** Draw horizontal +z axis (propagation), E⃗ = E₀ sin(kz − ωt) î in the x–z plane, and B⃗ = B₀ sin(kz − ωt) ĵ in the y–z plane, oscillating strictly in phase (î × ĵ = k̂).",
    [
      "(a) Write v = 1/√(με) = c/√(μ_r ε_r); depends on ε and μ.",
      "(b) Accelerating/oscillating charge → E⃗ ↔ B⃗.",
      "(c) Sketch +z wave with E⃗ along ±x, B⃗ along ±y, peaks aligned.",
    ],
    "Speed depends on ε and μ ONLY: v = 1/√(με)!",
    "(a) Sirf medium ki permittivity (ε) aur permeability (μ) par. (b) Oscillating charge se. (c) +z par propagation, x par E⃗, y par B⃗.",
    {
      set: "55-2-1",
      ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)",
      img: "c12-phy-ch08-em-wave-z-exby",
      alt: "Schematic of EM wave along +z with E along x and B along y",
    }
  ),

  // Q137 [2024 • Set 55-3-1] — 3M SA (Numerical!)
  sub(
    137, 3, 2024, "Medium", T_EMW, S_SPEED,
    "The electric field in an electromagnetic wave in vacuum is given by:\nE⃗ = (6.3 N/C) [cos((1.5 rad/m) y + (4.5 × 10⁸ rad/s) t)] î\n(a) Find the wavelength and frequency of the wave.\n(b) What is the amplitude of the magnetic field of the wave?\n(c) Write an expression for the magnetic field of this wave.",
    "(a) λ = 2π/k = 2π/1.5 ≈ 4.19 m; ν = ω/(2π) = (4.5 × 10⁸)/(2π) ≈ 7.16 × 10⁷ Hz (71.6 MHz).\n(b) B₀ = E₀/c = 6.3 / (3 × 10⁸) = 2.1 × 10⁻⁸ T.\n(c) B⃗ = (2.1 × 10⁻⁸ T) [cos((1.5 rad/m) y + (4.5 × 10⁸ rad/s) t)] k̂.",
    [
      "Argument is (ky + ωt) ⇒ propagation is along −ĵ!",
      "Solve î × B̂ = −ĵ carefully using the cyclic triad (î, ĵ, k̂).",
    ],
    "Comparing with E⃗ = E₀ cos(ky + ωt) î: **E₀ = 6.3 N/C**, **k = 1.5 rad/m**, **ω = 4.5 × 10⁸ rad/s**.\n**(a)** Wavelength: **λ = 2π/k = 2π/1.5 ≈ 4.19 m**.\nFrequency: **ν = ω/(2π) = (4.5 × 10⁸)/(2π) ≈ 7.16 × 10⁷ Hz ≈ 71.6 MHz**.\n**(b)** Magnetic field amplitude: **B₀ = E₀/c = 6.3 / (3 × 10⁸) = 2.1 × 10⁻⁸ T**.\n**(c)** Phase **(ky + ωt)** propagates along **−y (−ĵ)**. Since E⃗ points along **+î** and E⃗ × B⃗ must point along **−ĵ**, we need î × B̂ = −ĵ ⇒ **B̂ = +k̂** (because î × k̂ = −ĵ). Both fields share the exact same phase:\n**B⃗ = (2.1 × 10⁻⁸ T) [cos((1.5 rad/m) y + (4.5 × 10⁸ rad/s) t)] k̂**.",
    [
      "Read E₀ = 6.3 N/C, k = 1.5 rad/m, ω = 4.5 × 10⁸ rad/s.",
      "(a) λ = 2π/1.5 = 4.19 m; ν = 4.5×10⁸ / (2π) = 71.6 MHz.",
      "(b) B₀ = 6.3 / (3×10⁸) = 2.1 × 10⁻⁸ T.",
      "(c) +(ky + ωt) ⇒ −ĵ; î × k̂ = −ĵ ⇒ B⃗ along +k̂ with same cos argument.",
    ],
    "î × k̂ = −ĵ! Keep the exact same cos(1.5y + 4.5×10⁸t) phase!",
    "E₀ = 6.3, k = 1.5, ω = 4.5×10⁸. (a) λ = 4.19 m, ν = 71.6 MHz. (b) B₀ = 2.1×10⁻⁸ T. (c) +ωt hai toh −ĵ propagation ⇒ î × k̂ = −ĵ so B⃗ k̂ mein!",
    { set: "55-3-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q138 [2024 • Set 55-4-1] — 3M SA
  sub(
    138, 3, 2024, "Easy", T_SPEC, S_MIXED_SPEC,
    "Name the electromagnetic waves with their wavelength range which are used for:\n(i) FM radio broadcast\n(ii) detection of fracture in bones\n(iii) treatment of muscular strain",
    "(i) Radio waves (FM band: ~2.8–3.4 m; overall radio waves > 0.1 m);\n(ii) X-rays (10⁻¹¹ m to 10⁻⁸ m / 1 nm to 10⁻³ nm);\n(iii) Infrared waves (700 nm to 1 mm).",
    [
      "FM broadcast is 88–108 MHz (λ = c/ν ≈ 2.8 m to 3.4 m).",
    ],
    "• **(i) FM radio broadcast:** **Radio waves** — FM band (88–108 MHz) corresponds to **~2.8 m to 3.4 m** (overall radio waves span **> 0.1 m** up to several kilometres).\n• **(ii) Detection of bone fractures:** **X-rays** — wavelength range **~10⁻¹¹ m to 10⁻⁸ m** (1 nm to 10⁻³ nm).\n• **(iii) Treatment of muscular strain:** **Infrared (IR) waves** — wavelength range **~700 nm to 1 mm** (7 × 10⁻⁷ m to 10⁻³ m).",
    [
      "(i) FM broadcast → Radio waves (~2.8–3.4 m; general > 0.1 m).",
      "(ii) Bone fractures → X-rays (10⁻¹¹–10⁻⁸ m).",
      "(iii) Muscular strain → Infrared (700 nm–1 mm).",
    ],
    "FM = Radio (2.8–3.4 m); Bones = X-ray; Muscle = IR.",
    "(i) FM: Radio waves (2.8–3.4 m, overall >0.1 m), (ii) Bone fracture: X-rays (10⁻¹¹–10⁻⁸ m), (iii) Muscle strain: IR (700 nm–1 mm).",
    { set: "55-4-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q139 [2024 • Set 55-4-2] — 3M SA (diagram)
  sub(
    139, 3, 2024, "Medium", T_DISP, S_AMPERE_MAX,
    "What is meant by displacement current? How is this current different from the conduction current? A capacitor is being charged by a source of emf. Justify the continuity of current in the circuit.",
    "I_d = ε₀ dΦ_E/dt arises from changing electric flux (exists even in vacuum), unlike I_c = dq/dt (actual charge flow in conductors). During charging, E = q/(ε₀A) ⇒ Φ_E = q/ε₀ ⇒ I_d = dq/dt = I_c, so I_c + I_d stays continuous around the entire circuit.",
    [
      "Include all 3 parts: definition + I_c vs I_d difference + proof I_d = I_c for continuity.",
    ],
    "• **Displacement current (I_d):** Current arising in a region from a time-varying electric field (changing electric flux Φ_E): **I_d = ε₀ (dΦ_E/dt)**.\n• **Difference from conduction current (I_c):** Conduction current **I_c = dq/dt** is due to actual motion of free charges in a conductor (requires a conducting medium). Displacement current **I_d** involves no real charge flow and exists even in vacuum/capacitor gaps.\n• **Continuity during charging:** In connecting wires, I_c = dq/dt flows (I_d = 0). Inside the capacitor gap, no charge crosses (I_c = 0), but plate charge q produces E = q/(ε₀A) and flux Φ_E = EA = q/ε₀, giving **I_d = ε₀ (dΦ_E/dt) = ε₀ · (1/ε₀)(dq/dt) = dq/dt = I_c**. Hence total current I_c + I_d is identical everywhere, preserving continuity.",
    [
      "Define I_d = ε₀ (dΦ_E/dt).",
      "Contrast I_d vs I_c (changing flux in vacuum vs charge flow in conductor).",
      "Prove I_d = ε₀ d(q/ε₀)/dt = dq/dt = I_c across the charging capacitor.",
    ],
    "Continuity proof: I_d (gap) = dq/dt = I_c (wire).",
    "I_d = ε₀ dΦ_E/dt changing flux se banti hai (vacuum mein bhi), I_c free charge flow se. Charging ke dauran I_d = dq/dt = I_c, isliye current continuous rehta hai.",
    {
      set: "55-4-2",
      ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.2)",
      img: "c12-phy-ch08-capacitor-id",
      alt: "Current continuity through wires and capacitor gap via displacement current",
    }
  ),

  // Q140 [2024 • Set 55-4-3] — 3M SA
  sub(
    140, 3, 2024, "Medium", T_SPEC, S_MIXED_SPEC,
    "Explain the following giving reasons:\n(i) 'Electromagnetic waves differ considerably in their mode of interaction with matter'.\n(ii) 'Food items to be heated in microwave oven must contain water'.\n(iii) 'Welders wear face mask with glasses during welding'.",
    "(i) Their wavelengths/photon energies span >14 orders of magnitude (radio moves free e⁻, IR vibrates molecules, visible/UV excite atomic electrons, X/γ ionise).\n(ii) Oven microwaves (~2.45 GHz) match resonant rotation of polar water molecules, transferring energy as heat.\n(iii) Welding arcs emit intense UV (plus bright visible light); dark glass absorbs UV to protect eyes from corneal burns.",
    [
      "Give the physical mechanism for each of the 3 NCERT textbook reasoning questions!",
    ],
    "**(i) Interaction with matter:** EM waves span wavelengths from >10³ m to <10⁻¹² m (photon energies E = hc/λ spanning over 14 orders of magnitude). Low-energy radio waves drive oscillating currents in antennas, IR waves excite molecular vibrations, visible/UV cause electronic transitions, and X/γ-rays ionise atoms and penetrate deep matter — producing very different interactions.\n**(ii) Water in microwave ovens:** Microwave ovens operate near **2.45 GHz**, matching the resonant rotational/dipolar frequency of polar **water molecules**. Energy transfers efficiently to water molecules, increasing their kinetic energy and heating the food; dry items lacking water heat poorly.\n**(iii) Welders' face masks:** Electric welding arcs emit intense **ultraviolet (UV)** radiation (plus blinding visible light). UV damages the cornea ('welder's flash') and skin; special dark glass absorbs UV and attenuates intense light to protect the welder's eyes.",
    [
      "(i) Wide span of λ and photon energy E = hc/λ causes distinct quantum/classical interactions.",
      "(ii) Microwave frequency matches resonant frequency of polar water molecules → heat.",
      "(iii) Special glass absorbs harmful UV rays from welding arc.",
    ],
    "Direct NCERT Intext/Exercise trio: (i) E = hc/λ range, (ii) water resonance, (iii) UV shield!",
    "(i) Photon energy E = hc/λ 14+ orders badalti hai. (ii) Microwave frequency water molecules ki resonant frequency se match karti hai. (iii) Glass mask harmful UV rokta hai.",
    { set: "55-4-3", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q141 [2024 • Set 55-5-1] — 3M SA
  sub(
    141, 3, 2024, "Medium", T_SPEC, S_MIXED_SPEC,
    "(a) Name the parts of the electromagnetic spectrum which are (i) also known as 'heat waves' and (ii) absorbed by ozone layer in the atmosphere.\n(b) Write briefly one method each, of the production and detection of these radiations.",
    "(a)(i) Infrared (IR) waves; (ii) Ultraviolet (UV) rays.\n(b) IR — production: hot bodies / vibrating molecules (IR lamps); detection: thermopile / bolometer / IR photographic film. UV — production: special UV lamps / mercury-vapour arcs / very hot bodies (Sun); detection: photocells / photographic film / fluorescence.",
    [
      "NCERT Table 8.1 classic: pair BOTH production AND detection methods cleanly!",
    ],
    "**(a)**\n  (i) 'Heat waves': **Infrared (IR) radiation** (~700 nm to 1 mm).\n  (ii) Absorbed by stratospheric ozone layer: **Ultraviolet (UV) radiation** (~400 nm to 1 nm).\n**(b) Production and Detection:**\n• **Infrared waves:**\n  – *Production:* Hot bodies and vibrating/rotating atoms and molecules (e.g., heated filaments, IR LEDs).\n  – *Detection:* **Thermopiles**, **bolometers**, and **IR photographic film** (or semiconductor IR detectors).\n• **Ultraviolet rays:**\n  – *Production:* Special lamps (mercury-vapour/arc lamps), electric sparks, and very hot bodies like the Sun (inner-shell atomic transitions).\n  – *Detection:* **Photocells** (photoelectric effect), **photographic plates/film**, and fluorescence on certain screens.",
    [
      "(a)(i) Heat waves → IR; (ii) Absorbed by ozone → UV.",
      "(b) IR: produced by hot bodies; detected by thermopile/bolometer.",
      "(b) UV: produced by special lamps/hot bodies; detected by photocells/photographic film.",
    ],
    "IR detector = thermopile/bolometer; UV detector = photocell/film.",
    "(a)(i) IR, (ii) UV. (b) IR: hot bodies → thermopile/bolometer; UV: mercury lamp/Sun → photocell/film.",
    { set: "55-5-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q142 [2024 • Set 55-5-2] — 3M SA
  sub(
    142, 3, 2024, "Easy", T_SPEC, S_MIXED_SPEC,
    "Name the part of the electromagnetic spectrum which are:\n(i) stopped by face mask worn by welders.\n(ii) used in detectors in Earth satellites.\n(iii) used in 'short-wave band' in communication.\nAlso write the order of wavelengths, in each case.",
    "(i) Ultraviolet (UV) rays (~1 nm to 400 nm / 10⁻⁹–4 × 10⁻⁷ m);\n(ii) Infrared waves / Microwaves (NCERT: infrared detectors in Earth satellites observe crop growth ~700 nm to 1 mm; microwave radar/remote sensing ~1 mm to 0.1 m);\n(iii) Radio waves (~10 m to 100 m; 3–30 MHz).",
    [
      "Check part (ii): NCERT Ch. 8 notes BOTH IR detectors (crop growth/weather) and microwave detectors on satellites — state Infrared clearly with Microwaves mentioned cleanly!",
    ],
    "• **(i) Stopped by welders' face mask:** **Ultraviolet (UV) rays** — order of wavelength **~1 nm to 400 nm** (10⁻⁹ m to 4 × 10⁻⁷ m).\n• **(ii) Used in detectors in Earth satellites:** **Infrared (IR) waves** (used in Earth satellites to observe crop growth and military/weather imaging; **~700 nm to 1 mm**, i.e., ~10⁻⁶ to 10⁻³ m). *(Note: microwave radar/remote-sensing detectors on satellites operate around 1 mm to 0.1 m as well — the source compilation lists microwaves here; NCERT Sec. 8.4 explicitly highlights IR detectors for Earth satellites!)*\n• **(iii) Short-wave band communication:** **Radio waves** (3–30 MHz) — order of wavelength **~10 m to 100 m**.",
    [
      "(i) Welders' mask → UV rays (10⁻⁹ to 4 × 10⁻⁷ m).",
      "(ii) Earth satellite detectors → Infrared (~700 nm to 1 mm; note microwaves ~1 mm–0.1 m also used for radar sensing).",
      "(iii) Short-wave band → Radio waves (~10 m to 100 m).",
    ],
    "Welders = UV; Satellite crop/IR detectors = IR (MW for radar); Short-wave = Radio (10–100 m).",
    "(i) UV (1–400 nm), (ii) Earth satellite detectors: Infrared (700 nm–1 mm; remote sensing mein microwaves 1 mm–0.1 m bhi use hoti hain), (iii) Short-wave: Radio waves (10–100 m).",
    { set: "55-5-2", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q143 [2022 • Set 55-2-1] — 3M SA (diagram)
  sub(
    143, 3, 2022, "Easy", T_EMW, S_GEOM,
    "(i) Depict a plane electromagnetic wave propagating along the x-axis. Write the expressions for its oscillating electric and magnetic fields.\n(ii) Write three characteristics of electromagnetic waves.",
    "(i) E⃗ = E₀ sin(kx − ωt) ĵ (x–y plane), B⃗ = B₀ sin(kx − ωt) k̂ (x–z plane), in phase, moving along +x (see diagram).\n(ii) (1) Transverse (E⃗ ⊥ B⃗ ⊥ k⃗, in phase); (2) Need no medium; speed in vacuum c = 1/√(μ₀ε₀) = 3 × 10⁸ m s⁻¹; (3) Carry energy & momentum with E₀/B₀ = c.",
    [
      "Include diagram, vector equations (with î/ĵ/k̂), and 3 distinct properties.",
    ],
    "**(i) Wave along +x-axis:** Draw horizontal +x axis (propagation). Sketch **E⃗** oscillating vertically in the x–y plane and **B⃗** oscillating horizontally in the x–z plane, strictly in phase (crests and zeros coincide; ĵ × k̂ = î).\n*Field equations:*\n**E⃗ = E₀ sin(kx − ωt) ĵ**\n**B⃗ = B₀ sin(kx − ωt) k̂**\nwhere k = 2π/λ and ω = 2πν.\n**(ii) Three characteristics:**\n1. Transverse waves with mutually perpendicular E⃗, B⃗ and propagation direction.\n2. Require no material medium; travel in vacuum at c = 1/√(μ₀ε₀) = 3 × 10⁸ m s⁻¹.\n3. Carry energy and momentum (p = U/c), and satisfy E₀/B₀ = c (undeflected by E⃗ or B⃗ fields).",
    [
      "(i) Sketch +x wave + write E⃗ = E₀ sin(kx − ωt) ĵ and B⃗ = B₀ sin(kx − ωt) k̂.",
      "(ii) State 3 distinct EM wave characteristics.",
    ],
    "Don't forget unit vectors ĵ and k̂ in the field equations!",
    "(i) E⃗ = E₀ sin(kx−ωt) ĵ aur B⃗ = B₀ sin(kx−ωt) k̂ draw karo. (ii) Transverse, speed c in vacuum, aur energy/momentum carry karti hain.",
    {
      set: "55-2-1",
      ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)",
      img: "c12-phy-ch08-em-wave-x",
      alt: "Plane EM wave propagating along +x with E along y and B along z",
    }
  ),

  // Q144 [2022 • Set 55-2-1] — 3M SA
  sub(
    144, 3, 2022, "Easy", T_SPEC, S_MIXED_SPEC,
    "Name the electromagnetic waves which are produced by the following:\n(i) Radioactive decays of nucleus\n(ii) Welding arcs\n(iii) Hot bodies\nWrite one use each of these waves.",
    "(i) Gamma rays — cancer radiotherapy / sterilisation;\n(ii) Ultraviolet (UV) rays — water purification / sterilisation / LASIK;\n(iii) Infrared (IR) rays — physiotherapy / TV remote controls / thermal imaging.",
    [
      "Match each source strictly to its EM band + write 1 concrete use each.",
    ],
    "• **(i) Radioactive decay of nucleus:** **Gamma rays (γ-rays)** (emitted when excited nuclei de-excite). *Use:* Radiotherapy to destroy cancerous cells (and sterilising surgical instruments).\n• **(ii) Welding arcs:** **Ultraviolet (UV) rays** (intense arcs emit rich UV alongside bright visible light). *Use:* Killing germs in water purifiers / sterilisation / LASIK eye surgery.\n• **(iii) Hot bodies:** **Infrared (IR) rays** (thermal vibrations/rotations of molecules). *Use:* Physiotherapy heat therapy / TV remote controls / night-vision thermal cameras.",
    [
      "(i) Nuclear decay → Gamma rays (cancer radiotherapy).",
      "(ii) Welding arcs → UV rays (water purification/sterilisation).",
      "(iii) Hot bodies → IR rays (physiotherapy/remotes).",
    ],
    "Nucleus = γ; Welding = UV; Hot body = IR.",
    "(i) Gamma rays (cancer therapy), (ii) UV rays (water purifier), (iii) Infrared rays (physiotherapy/TV remote).",
    { set: "55-2-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q145 [2022 • Set 55-3-1] — 3M SA
  sub(
    145, 3, 2022, "Easy", T_SPEC, S_MIXED_SPEC,
    "Electromagnetic waves of wavelengths λ₁, λ₂ and λ₃ are used in radar systems, in water purifiers and in remote switches of TV, respectively.\n(i) Identify the electromagnetic waves, and\n(ii) Write one source of each of them.",
    "(i) λ₁ = Microwaves, λ₂ = Ultraviolet (UV) rays, λ₃ = Infrared (IR) rays.\n(ii) Sources: Microwaves → klystron/magnetron/Gunn diode; UV → mercury-vapour/UV lamp (or Sun/electric arcs); IR → hot bodies / IR LEDs.",
    [
      "Write exact matching sources (magnetron/klystron, UV lamp/Sun, hot bodies/IR LED)!",
    ],
    "**(i) Identification:**\n  • **λ₁ (radar systems):** **Microwaves**\n  • **λ₂ (water purifiers):** **Ultraviolet (UV) rays**\n  • **λ₃ (TV remote switches):** **Infrared (IR) rays**\n**(ii) One source of each:**\n  • **Microwaves:** **Klystron, magnetron or Gunn diode**.\n  • **UV rays:** **Low-pressure mercury-vapour / UV lamp** (or electric arcs / the Sun).\n  • **IR rays:** **Hot bodies / vibrating molecules** (or IR-emitting LEDs inside TV remotes).",
    [
      "(i) λ₁ = Microwaves, λ₂ = UV rays, λ₃ = IR rays.",
      "(ii) Sources: klystron/magnetron (MW), UV lamp/Sun (UV), hot bodies/IR LED (IR).",
    ],
    "Radar→MW (magnetron), Purifier→UV (Hg lamp), Remote→IR (LED/hot body).",
    "λ₁ Microwaves (klystron/magnetron), λ₂ UV rays (mercury-vapour lamp/Sun), λ₃ Infrared (hot bodies/IR LED).",
    { set: "55-3-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),
];
