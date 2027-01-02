import {
  mcq,
  sub,
  T_DISP,
  T_EMW,
  T_SPEC,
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
} from "./helpers.js";

export const PART2 = [
  // Q43 [2021] — 1M VSA
  sub(
    43, 1, 2021, "Easy", T_EMW, S_GEOM,
    "What oscillates in an electromagnetic wave of frequency 10 MHz?",
    "The electric field (E⃗) and magnetic field (B⃗) vectors oscillate sinusoidally, mutually perpendicular to each other and to the direction of propagation, both at a frequency of 10 MHz.",
    [
      "No material particles vibrate in an EM wave.",
      "Name the two fields and mention their oscillation frequency.",
    ],
    "In an electromagnetic wave, mutually perpendicular electric field (E⃗) and magnetic field (B⃗) vectors oscillate sinusoidally with space and time. No material medium or particles oscillate. Both fields oscillate at the wave frequency ν = 10 MHz (10⁷ Hz).",
    [
      "State that electric field E⃗ and magnetic field B⃗ oscillate (not material particles).",
      "State they are mutually perpendicular and transverse to propagation.",
      "Both oscillate at ν = 10 MHz.",
    ],
    "Fields (E⃗ & B⃗) oscillate at 10 MHz — never write 'charges/particles'!",
    "EM wave mein koi particle nahi, balki E⃗ aur B⃗ fields 10 MHz par oscillate karte hain.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q44 [2021] — 1M VSA
  sub(
    44, 1, 2021, "Easy", T_SPEC, S_UV,
    "Name the electromagnetic radiation used for killing germs in water purifiers.",
    "Ultraviolet (UV) rays (specifically UV-C, λ ≈ 254 nm).",
    [
      "Which radiation breaks DNA/RNA in microbes inside RO/UV purifiers?",
    ],
    "Ultraviolet (UV) radiation — specifically short-wavelength UV-C (~254 nm) from low-pressure mercury vapour lamps — kills bacteria, viruses and protozoa in water purifiers by damaging their nucleic acids.",
    [
      "Name: Ultraviolet (UV) rays.",
      "Brief reason: UV-C (~254 nm) damages microbial DNA/RNA.",
    ],
    "Water purifier = UV-C rays (~254 nm).",
    "Paani ke germs maarne ke liye UV (UV-C, ~254 nm) rays use hoti hain.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q45 [2020 • Set 55-1-1] — 1M VSA
  sub(
    45, 1, 2020, "Easy", T_DISP, S_AMPERE_MAX,
    "Write the mathematical form of Ampere–Maxwell circuital law.",
    "∮ B⃗ · dl⃗ = μ₀(I_c + I_d) = μ₀(I_c + ε₀ dΦ_E/dt).",
    [
      "Add Maxwell's displacement current I_d = ε₀ dΦ_E/dt to the conduction current I_c.",
    ],
    "The generalised Ampere–Maxwell circuital law is:\n∮ B⃗ · dl⃗ = μ₀(I_c + I_d) = μ₀ I_c + μ₀ε₀ (dΦ_E/dt),\nwhere I_c is the conduction current, I_d = ε₀ (dΦ_E/dt) is the displacement current, Φ_E is electric flux through the surface bounded by the closed loop, μ₀ is permeability and ε₀ is permittivity of free space.",
    [
      "Write original Ampere's law: ∮ B⃗·dl⃗ = μ₀ I_c.",
      "Replace I_c with I_c + I_d where I_d = ε₀ dΦ_E/dt.",
      "Define each symbol (I_c, I_d, Φ_E, μ₀, ε₀).",
    ],
    "Always include BOTH I_c and ε₀ dΦ_E/dt inside μ₀(...).",
    "Ampere–Maxwell law mein μ₀ ke saath conduction (I_c) aur displacement (ε₀ dΦ_E/dt) dono aate hain.",
    { set: "55-1-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.2)" }
  ),

  // Q46 [2020 • Set 55-1-2] — 1M VSA
  sub(
    46, 1, 2020, "Easy", T_DISP, S_ID_CONCEPT,
    "How is displacement current produced between the plates of a parallel plate capacitor during charging?",
    "It is produced by the time-varying electric field (changing electric flux Φ_E) between the capacitor plates: I_d = ε₀ (dΦ_E/dt).",
    [
      "Does any free charge cross the air/vacuum gap between plates?",
      "What quantity changes continuously with time inside the gap?",
    ],
    "During charging, charge accumulates on the capacitor plates, causing the electric field E⃗ and hence electric flux Φ_E = EA across any surface inside the gap to increase with time. Although no free charges cross the gap, this changing electric flux produces the displacement current I_d = ε₀ (dΦ_E/dt), equal to the conduction current in the wires.",
    [
      "Growing plate charge q(t) creates a changing electric field E(t).",
      "Changing electric flux Φ_E(t) = EA produces I_d = ε₀ (dΦ_E/dt).",
    ],
    "No real charge moves in the gap — only changing Φ_E creates I_d.",
    "Charging ke time plates par charge badhne se electric field/flux change hota hai, usi se I_d = ε₀ dΦ_E/dt banti hai.",
    { set: "55-1-2", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.2)" }
  ),

  // Q47 [2020 • Set 55-1-3] — 1M VSA
  sub(
    47, 1, 2020, "Easy", T_DISP, S_IC_VS_ID,
    "Differentiate between conduction current and displacement current.",
    "Conduction current (I_c = dq/dt) is due to actual flow of free charges in a conductor; displacement current (I_d = ε₀ dΦ_E/dt) arises from a time-varying electric flux and exists even in vacuum/insulators without moving charges.",
    [
      "Compare cause/mechanism, formula, and medium required.",
    ],
    "1. Cause: Conduction current I_c is caused by actual motion of free electrons/charges (j⃗ = nev⃗_d). Displacement current I_d is caused by a time-varying electric field (changing electric flux Φ_E), with no actual flow of charges.\n2. Formula: I_c = dq/dt vs I_d = ε₀ (dΦ_E/dt).\n3. Medium: I_c needs a conducting medium and obeys Ohm's law; I_d can exist even in vacuum (e.g., capacitor gap). Both produce a magnetic field.",
    [
      "State cause: charge flow (I_c) vs changing electric flux (I_d).",
      "State formulas: I_c = dq/dt and I_d = ε₀ dΦ_E/dt.",
      "State medium: conductor needed (I_c) vs exists even in vacuum (I_d).",
    ],
    "I_c = moving charges (wires); I_d = changing flux (gap/vacuum).",
    "I_c free electrons ke flow se banti hai (conductor mein), I_d changing electric flux se (vacuum mein bhi).",
    { set: "55-1-3", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.2)" }
  ),

  // Q48 [2020 • Set 55-2-1] — MCQ
  mcq(
    48, 2020, "Easy", T_DISP, S_ID_CONCEPT,
    "Displacement current exists only when:",
    [
      "electric field is changing.",
      "magnetic field is changing.",
      "electric field is not changing.",
      "magnetic field is not changing.",
    ],
    0,
    "(A) electric field is changing.",
    [
      "Check I_d = ε₀ (dΦ_E/dt): what must be non-zero?",
    ],
    "By definition, I_d = ε₀ (dΦ_E/dt) = ε₀ A (dE/dt). Therefore I_d is non-zero only when the electric field (and hence electric flux) changes with time. A changing magnetic field induces an electric field (Faraday's law), not displacement current directly.",
    [
      "Formula: I_d = ε₀ (dΦ_E/dt).",
      "Non-zero I_d requires dE/dt ≠ 0 (changing electric field).",
      "Correct option: (A).",
    ],
    "Changing E ⇒ I_d; Changing B ⇒ induced E → (A).",
    "Displacement current sirf tabhi hoti hai jab electric field change ho (dΦ_E/dt ≠ 0) → (A).",
    { set: "55-2-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.2)" }
  ),

  // Q49 [2020 • Set 55-2-1] — MCQ
  mcq(
    49, 2020, "Easy", T_SPEC, S_X_GAMMA,
    "Electromagnetic waves used as a diagnostic tool in medicine are:",
    ["X-rays.", "ultraviolet rays.", "infrared radiation.", "ultrasonic waves."],
    0,
    "(A) X-rays.",
    [
      "Ultrasonic waves are mechanical sound waves, not EM waves.",
      "Which EM wave penetrates soft tissue but is absorbed by bone?",
    ],
    "X-rays penetrate soft tissue readily while being absorbed strongly by dense bone, producing high-contrast diagnostic radiographs and CT scans. Ultrasonic waves are mechanical sound waves (excluded), while UV and IR cannot image deep internal organs.",
    [
      "Exclude ultrasonic waves (sound, not EM).",
      "Identify medical radiography EM wave: X-rays → (A).",
    ],
    "Medical diagnostic EM wave = X-rays → (A).",
    "Haddiyon ki imaging (radiography/CT scan) mein X-rays use hoti hain → (A).",
    { set: "55-2-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q50 [2020 • Set 55-2-2] — MCQ
  mcq(
    50, 2020, "Easy", T_SPEC, S_UV,
    "A welder wears special glasses to protect his eyes mostly from the harmful effect of:",
    [
      "very intense visible light.",
      "infrared radiation.",
      "ultraviolet rays.",
      "microwaves.",
    ],
    2,
    "(C) ultraviolet rays.",
    [
      "Welding arcs emit strong UV that burns the cornea ('welder's flash').",
    ],
    "Intense electric welding arcs emit abundant ultraviolet (UV) radiation (along with visible and IR). UV radiation is the most harmful component to the eye, causing photokeratitis ('welder's flash') and cataracts. Special glass absorbs UV strongly.",
    [
      "Primary eye hazard from welding arcs: UV radiation.",
      "Correct option: (C) ultraviolet rays.",
    ],
    "Welder's glass = blocks harmful UV → (C).",
    "Welding goggles chiefly UV rays se aankhon ko bachate hain (Option C) → (C).",
    { set: "55-2-2", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q51 [2020 • Set 55-2-3] — MCQ
  mcq(
    51, 2020, "Easy", T_EMW, S_ENERGY,
    "In a travelling plane electromagnetic wave, which of the following have zero average value?",
    [
      "Magnetic energy and electric energy",
      "Magnetic field and electric field",
      "Magnetic energy and magnetic field",
      "Electric energy and electric field",
    ],
    1,
    "(B) Magnetic field and electric field",
    [
      "Compare average of sin(kx − ωt) vs average of sin²(kx − ωt) over one full cycle.",
    ],
    "Over one full cycle, sinusoidal fields E = E₀ sin(kx − ωt) and B = B₀ sin(kx − ωt) take equal positive and negative values, so their time averages are ZERO. By contrast, energy densities u_E = ½ε₀E² and u_B = B²/(2μ₀) are squared (always ≥ 0), with non-zero averages ¼ε₀E₀² and B₀²/(4μ₀).",
    [
      "⟨sin θ⟩ = 0 ⇒ ⟨E⃗⟩ = 0 and ⟨B⃗⟩ = 0.",
      "⟨sin² θ⟩ = ½ ⇒ ⟨u_E⟩ = ¼ε₀E₀² > 0 and ⟨u_B⟩ = B₀²/(4μ₀) > 0.",
      "Correct option: (B).",
    ],
    "Linear fields average to 0; squared energies never average to 0 → (B).",
    "E aur B sine waves hain so full cycle average zero, par energy (E², B²) hamesha positive hoti hai → (B).",
    { set: "55-2-3", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q52 [2020 • Set 55-3-1] — 1M VSA
  sub(
    52, 1, 2020, "Easy", T_EMW, S_SOURCES,
    "Mention the contribution of Indian physicist J.C. Bose in the production of electromagnetic waves.",
    "Around 1895, J.C. Bose produced and detected short-wavelength EM waves (microwaves/millimetre waves) of wavelength 5 mm to 25 mm and demonstrated their reflection, refraction and polarisation.",
    [
      "Remember the wavelength range: 5 mm to 25 mm (~1895).",
    ],
    "Indian physicist Jagadish Chandra Bose (J.C. Bose) succeeded (around 1895) in producing and observing electromagnetic waves of much shorter wavelengths (5 mm to 25 mm, millimetre/microwave band) using compact laboratory apparatus. He also demonstrated optical properties such as reflection, refraction and polarisation of these waves.",
    [
      "Produced and detected EM waves of λ = 5 mm to 25 mm (microwaves) around 1895.",
      "Demonstrated wave/optical properties like reflection, refraction and polarisation.",
    ],
    "J.C. Bose (1895) → 5–25 mm short microwaves.",
    "J.C. Bose ne 1895 mein 5 mm se 25 mm wavelength ki microwaves produce aur detect ki thi.",
    { set: "55-3-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q53 [2020 • Set 55-3-1] — 1M VSA
  sub(
    53, 1, 2020, "Easy", T_SPEC, S_X_GAMMA,
    "Write one use of the electromagnetic waves of frequency range from 10¹⁶ Hz to 10²⁰ Hz.",
    "X-rays (10¹⁶–10²⁰ Hz, extending into gamma rays at the upper edge) are used as a diagnostic tool in medicine (e.g., radiography of bones/fractures, CT scans) and in studying crystal structures.",
    [
      "Identify the band first using ν = 10¹⁶–10²⁰ Hz ⇒ X-rays.",
    ],
    "The frequency range 10¹⁶ Hz to 10²⁰ Hz corresponds primarily to X-rays (meeting hard X-rays / gamma rays near 3 × 10¹⁹ Hz). One major use of X-rays is medical diagnostic imaging (detecting bone fractures and examining internal organs via radiography/CT scans). Other uses include X-ray crystallography and cancer treatment (radiotherapy).",
    [
      "Identify band: 10¹⁶–10²⁰ Hz ⇒ X-rays.",
      "Give one clear use: medical diagnostic imaging of bones / fractures.",
    ],
    "10¹⁶–10²⁰ Hz = X-rays → medical bone radiography.",
    "10¹⁶ se 10²⁰ Hz X-rays ki range hai; use: bone fractures ki diagnostic imaging.",
    { set: "55-3-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q54 [2020 • Set 55-3-2] — 1M VSA
  sub(
    54, 1, 2020, "Easy", T_EMW, S_SPEED,
    "Which physical quantity associated with an electromagnetic wave does not change when it propagates from one medium into another medium?",
    "Frequency (ν).",
    [
      "Speed v = c/n and wavelength λ = λ₀/n both change; what stays fixed by the source?",
    ],
    "When an EM wave passes from one medium to another, its **frequency** remains unchanged because frequency is determined solely by the oscillating source. Both speed (v = c/n) and wavelength (λ = v/ν = λ₀/n) change.",
    [
      "Answer: Frequency.",
      "Reason: fixed by the source; speed and wavelength change with refractive index n.",
    ],
    "Medium change: v & λ change, Frequency stays constant.",
    "Ek medium se doosre medium mein jaane par frequency kabhi change nahi hoti.",
    { set: "55-3-2", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q55 [2020 • Set 55-3-3] — 1M VSA
  sub(
    55, 1, 2020, "Easy", T_SPEC, S_UV,
    "Name the electromagnetic radiations which may cause sunburn. Write their wavelength range.",
    "Ultraviolet (UV) rays (mainly UV-B); wavelength range ≈ 400 nm down to 1 nm (4 × 10⁻⁷ m to 1 × 10⁻⁹ m).",
    [
      "Sunburn / tanning is caused by solar UV radiation.",
    ],
    "Sunburn is caused by **ultraviolet (UV)** radiation from the Sun (primarily the UV-B component, ~280–315 nm). In NCERT Class 12 Physics Table 8.1, the full UV wavelength range is **400 nm to 1 nm** (4 × 10⁻⁷ m to 10⁻⁹ m; some references quote 100–400 nm for solar UV-A/B/C).",
    [
      "Name: Ultraviolet (UV) rays.",
      "Wavelength range: 400 nm to 1 nm (4 × 10⁻⁷ m to 10⁻⁹ m).",
    ],
    "Sunburn = UV rays (400 nm – 1 nm).",
    "Sunburn UV rays (khaaskar UV-B) se hota hai; NCERT wavelength range: 400 nm se 1 nm.",
    { set: "55-3-3", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q56 [2020 • Set 55-4-1] — 1M VSA
  sub(
    56, 1, 2020, "Medium", T_DISP, S_IC_VS_ID,
    "An A.C. source with variable frequency is connected to a parallel plate capacitor. How will the displacement current be affected with the decrease in frequency of the source?",
    "The displacement current decreases (because I_d = I_c = V / X_C = V·2πfC, so I_d ∝ f).",
    [
      "Use capacitive reactance X_C = 1/(2πfC) or differentiate E ∝ sin(2πft).",
    ],
    "During charging with an AC source of frequency f and voltage V = V₀ sin(2πft), the electric field between plates varies as E ∝ sin(2πft), so dE/dt ∝ 2πf cos(2πft). Thus displacement current I_d = ε₀ A (dE/dt) ∝ f (equivalently, I_d = I_c = V/X_C = 2πfCV). Therefore, **decreasing frequency decreases the displacement current**.",
    [
      "I_d = ε₀ A (dE/dt) with E = (V₀/d) sin(2πft).",
      "Peak displacement current I_{d0} = 2πfCV₀ ⇒ I_d ∝ f.",
      "Hence decreasing f decreases I_d.",
    ],
    "I_d = I_c = 2πfCV ⇒ f ↓ means I_d ↓.",
    "Capacitor ke saath I_d = I_c = 2πfCV hoti hai, isliye frequency kam karne par I_d bhi kam ho jayegi.",
    { set: "55-4-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.2)" }
  ),

  // Q57 [2020 • Set 55-5-1] — 1M VSA (diagram)
  sub(
    57, 1, 2020, "Easy", T_EMW, S_GEOM,
    "Depict the fields diagram of an electromagnetic wave propagating along positive X-axis with its electric field along Y-axis.",
    "E⃗ oscillates along ±Y (in XY plane), B⃗ oscillates along ±Z (in XZ plane), both in phase, propagating along +X (since ĵ × k̂ = î). See attached diagram.",
    [
      "Use right-hand rule: Ê × B̂ = propagation (+x) ⇒ ĵ × B̂ = î ⇒ B̂ = k̂ (+z).",
    ],
    "Since propagation is along +X (î) and electric field E⃗ oscillates along +Y (ĵ), the condition E⃗ × B⃗ ∥ +î gives ĵ × B̂ = î ⇒ B̂ = +k̂ (along Z-axis). Draw mutually perpendicular X, Y and Z axes: E⃗ = E₀ sin(kx − ωt) ĵ oscillates in the X–Y plane, B⃗ = B₀ sin(kx − ωt) k̂ oscillates in the X–Z plane, and both share identical crests, troughs and zeros (in phase).",
    [
      "Use right-hand cross-product: ĵ × k̂ = î ⇒ B⃗ is along Z-axis.",
      "Sketch X (+prop), Y (E⃗ curve in XY plane), Z (B⃗ curve in XZ plane).",
      "Align peaks and zeros of E⃗ and B⃗ to show zero phase difference.",
    ],
    "Always align crests & troughs of E and B along +X.",
    "X-axis par propagation, Y par E⃗ (sin wave) aur Z par B⃗ (sin wave) — dono peaks aur zeros ek jagah rakho!",
    {
      set: "55-5-1",
      ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)",
      img: "c12-phy-ch08-em-wave-x",
      alt: "Plane electromagnetic wave propagating along +x axis with electric field along y and magnetic field along z",
    }
  ),

  // Q58 [2019 • Set 55-2-1] — 1M VSA (OR)
  sub(
    58, 1, 2019, "Easy", T_SPEC, S_RADIO_MW,
    "Which part of the electromagnetic spectrum is used in RADAR? Give its frequency range.\nOR\nHow are electromagnetic waves produced by accelerating charges?",
    "Microwaves (~10⁹ Hz to 3 × 10¹¹ Hz, or ~1 GHz to 300 GHz).\nOR\nAn accelerating/oscillating charge produces a time-varying E⃗ field, which induces a time-varying B⃗ field; these mutually regenerate and propagate outward as an EM wave of the same frequency.",
    [
      "For Part 1: RADAR uses short-wavelength microwaves (GHz range).",
      "For OR: mention mutual regeneration of time-varying E⃗ and B⃗ fields.",
    ],
    "Part 1: **RADAR** uses **microwaves** (frequency range ~10⁹ Hz to 3 × 10¹¹ Hz, roughly 1 GHz to 300 GHz; λ ~ 0.3 m to 1 mm) because their short wavelength enables narrow, well-directed beams that reflect strongly off metal targets.\n\nOR: An accelerating (e.g., oscillating) electric charge creates a time-varying electric field E⃗ around it. By the Ampere–Maxwell law, this changing E⃗ generates a time-varying magnetic field B⃗, which in turn generates a changing E⃗ (Faraday's law). These mutually perpendicular, self-sustaining fields propagate outward at speed c as an EM wave of frequency equal to that of the oscillating charge.",
    [
      "Part 1: Name microwaves + frequency range (~10⁹ to 3 × 10¹¹ Hz).",
      "OR: State accelerating/oscillating charge → changing E⃗ ↔ changing B⃗ → propagating EM wave (ν_wave = ν_charge).",
    ],
    "RADAR = microwaves (~1–300 GHz); OR = changing E⃗ ↔ changing B⃗.",
    "RADAR mein microwaves (10⁹–3×10¹¹ Hz) use hoti hain. OR: oscillating charge E⃗ aur B⃗ ko mutually regenerate karke EM wave banata hai.",
    { set: "55-2-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3 & 8.4)" }
  ),

  // Q59 [2019 • Set 55-4-1] — 1M VSA (OR)
  sub(
    59, 1, 2019, "Easy", T_SPEC, S_UV,
    "The small ozone layer on top of the stratosphere is crucial for human survival. Why?\nOR\nIllustrate by giving suitable examples, how you can show that electromagnetic waves carry both energy and momentum.",
    "The ozone layer absorbs most harmful solar ultraviolet (UV) radiation (UV-B & UV-C), protecting life from skin cancer, cataracts and DNA damage.\nOR\nEnergy: sunlight warms Earth/solar heaters. Momentum: radiation pressure pushes solar sails and comet tails away from the Sun (p = U/c).",
    [
      "For Part 1: link ozone (O₃) directly to UV absorption.",
      "For OR: give one concrete example each for energy transfer and momentum transfer.",
    ],
    "Part 1: The stratospheric ozone (O₃) layer absorbs most of the Sun's harmful high-energy **ultraviolet (UV)** radiation (UV-B and UV-C). Without it, intense UV would reach Earth, damaging DNA and causing skin cancer, cataracts, and harm to crops and aquatic ecosystems.\n\nOR: EM waves carry **energy** (e.g., sunlight warms our skin and powers solar cells/solar water heaters). They also carry **momentum** p = U/c (e.g., radiation pressure pushes solar sails in space and drives comet dust tails away from the Sun; light exerts a small measurable force upon absorption/reflection).",
    [
      "Part 1: Ozone absorbs harmful UV rays → protects DNA/eyes/skin/ecosystems.",
      "OR: Energy example (solar heating/cells) + Momentum example (solar sail / comet tail, p = U/c).",
    ],
    "Ozone shields UV; Energy = heating, Momentum = p = U/c (radiation pressure).",
    "Ozone harmful UV ko absorb karti hai. OR: dhoop se garmi (energy) aur solar sail/comet tail push (momentum p = U/c).",
    { set: "55-4-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3 & 8.4)" }
  ),

  // Q60 [2018] — 1M VSA
  sub(
    60, 1, 2018, "Easy", T_SPEC, S_UV,
    "Name the electromagnetic radiations used for (a) water purification, and (b) eye surgery.",
    "(a) Ultraviolet (UV) rays; (b) Ultraviolet / Infrared–visible laser radiation (specifically UV excimer laser ~193 nm for LASIK cornea reshaping; note NCERT also lists UV rays for LASIK eye surgery).",
    [
      "Check NCERT Ch. 8 Sec. 8.4 uses for UV (water purifiers & LASIK eye surgery).",
    ],
    "(a) **Water purification:** **Ultraviolet (UV)** rays (UV-C lamps ~254 nm destroy bacteria and viruses).\n(b) **Eye surgery:** **Ultraviolet (UV)** rays (NCERT explicitly highlights UV excimer lasers at ~193 nm for **LASIK** eye surgery, which has much higher precision than conventional cutting; some surgical retina procedures also use IR/visible lasers).",
    [
      "(a) Water purification → Ultraviolet (UV) rays.",
      "(b) Eye surgery (LASIK) → Ultraviolet (UV) excimer laser (note: retina photocoagulation also uses visible/IR lasers).",
    ],
    "NCERT note: Both water purifier AND LASIK eye surgery → UV rays!",
    "NCERT mein dono (water purifier aur LASIK eye surgery) UV rays ke uses mein diye hain; retina surgery mein visible/IR laser bhi use hota hai.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q61 [2017] — 1M VSA
  sub(
    61, 1, 2017, "Easy", T_EMW, S_SPEED,
    "How is the speed of em-waves in vacuum determined by the electric and magnetic fields?",
    "c = E₀ / B₀ = 1 / √(μ₀ ε₀) ≈ 3 × 10⁸ m s⁻¹.",
    [
      "Write both the field-amplitude ratio E₀/B₀ and the vacuum constants formula 1/√(μ₀ε₀).",
    ],
    "In vacuum, the speed of an EM wave is fixed by the permittivity (ε₀) and permeability (μ₀) of free space: c = 1/√(μ₀ε₀) = 1/√((4π × 10⁻⁷)(8.85 × 10⁻¹²)) ≈ 3 × 10⁸ m s⁻¹. Equivalently, in terms of instantaneous/peak electric and magnetic field magnitudes, c = E/B = E₀/B₀.",
    [
      "Write c = 1/√(μ₀ε₀) ≈ 3 × 10⁸ m s⁻¹.",
      "Also state c = E₀ / B₀ (ratio of electric to magnetic field amplitudes).",
    ],
    "c = 1/√(μ₀ε₀) = E₀/B₀ = 3×10⁸ m/s.",
    "Vacuum mein speed c = E₀/B₀ = 1/√(μ₀ε₀) ≈ 3×10⁸ m/s hoti hai.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q62 [2017] — 1M VSA
  sub(
    62, 1, 2017, "Easy", T_EMW, S_SPEED,
    "Write the expression for speed of electromagnetic waves in a medium of electrical permittivity ε and magnetic permeability μ.",
    "v = 1 / √(με).",
    [
      "Replace vacuum constants μ₀, ε₀ with medium constants μ, ε.",
    ],
    "In a linear dielectric/magnetic medium of absolute permittivity ε and permeability μ, EM wave speed is given by v = 1/√(με) = c/√(μ_r ε_r) < c.",
    [
      "Replace μ₀ → μ and ε₀ → ε in c = 1/√(μ₀ε₀).",
      "Expression: v = 1/√(με).",
    ],
    "v = 1/√(με) (notice no subscript 0 for a general medium!).",
    "Medium mein speed v = 1/√(με) hoti hai.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q63 [2017] — 1M VSA
  sub(
    63, 1, 2017, "Easy", T_EMW, S_ENERGY,
    "Do electromagnetic waves carry energy and momentum?",
    "Yes, electromagnetic waves carry both energy (density u = ½ε₀E² + B²/2μ₀) and linear momentum (p = U/c for complete absorption), exerting radiation pressure.",
    [
      "Give a crisp 'Yes' and quote p = U/c.",
    ],
    "**Yes**, EM waves carry both energy and momentum. Energy flows along the Poynting vector S⃗ = (1/μ₀)(E⃗ × B⃗). If total energy U is transferred to a surface in time t (complete absorption), the momentum delivered is p = U/c (and 2U/c for complete reflection), producing a tiny force called radiation pressure.",
    [
      "Answer: Yes, both energy and momentum.",
      "State p = U/c (radiation pressure confirms momentum transfer).",
    ],
    "Yes — energy (S⃗) + momentum (p = U/c).",
    "Haan, EM waves energy aur momentum (p = U/c) dono carry karti hain.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q64 [2017] — 1M VSA
  sub(
    64, 1, 2017, "Easy", T_EMW, S_SPEED,
    "Write the relation for the speed of electromagnetic waves in terms of the amplitudes of electric and magnetic fields.",
    "c = E₀ / B₀ (in vacuum; v = E₀ / B₀ in a medium).",
    [
      "Remember electric field amplitude goes in the numerator!",
    ],
    "For a plane EM wave in vacuum, the speed of propagation is related to the electric field amplitude E₀ and magnetic field amplitude B₀ by **c = E₀ / B₀** (equivalently E₀ = cB₀; in a medium, v = E₀/B₀).",
    [
      "Formula: c = E₀ / B₀ (define E₀, B₀).",
    ],
    "c = E₀/B₀ (easy check: E = cB like alphabet E = c·B).",
    "c = E₀/B₀ — E₀ upar, B₀ neeche!",
    { ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q65 [2017] — 1M VSA
  sub(
    65, 1, 2017, "Easy", T_EMW, S_GEOM,
    "In which directions do the electric and magnetic field vectors oscillate in an electromagnetic wave propagating along the x-axis?",
    "Mutually perpendicular to each other and to the x-axis — e.g., E⃗ along the y-axis and B⃗ along the z-axis (since ĵ × k̂ = î), or E⃗ along z and B⃗ along −y.",
    [
      "Neither field can have an x-component (transverse wave!).",
    ],
    "Because EM waves are transverse, both E⃗ and B⃗ lie in the **y–z plane**, perpendicular to each other and to the x-axis of propagation, obeying E⃗ × B⃗ ∥ +x̂. By standard convention, **E⃗ oscillates along the y-axis** and **B⃗ oscillates along the z-axis** (ĵ × k̂ = î).",
    [
      "Propagation along +x ⇒ both E⃗ and B⃗ lie in the y–z plane.",
      "Standard choice satisfying E⃗ × B⃗ ∥ î: E⃗ along y-axis, B⃗ along z-axis.",
    ],
    "x-axis wave ⇒ E⃗ along y, B⃗ along z (ĵ × k̂ = î).",
    "x-axis propagation ke liye E⃗ y-axis par aur B⃗ z-axis par oscillate karte hain.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q66 [2016] — 1M VSA
  sub(
    66, 1, 2016, "Easy", T_DISP, S_ID_CONCEPT,
    "In which situation is there a displacement current but no conduction current?",
    "In the insulating/air/vacuum gap between the plates of a charging (or discharging) capacitor (I_c = 0, I_d = ε₀ dΦ_E/dt ≠ 0).",
    [
      "Think of a region where no free charges move, yet E(t) changes.",
    ],
    "Between the plates of a parallel plate capacitor (filled with vacuum, air, or ideal dielectric) **during charging or discharging**, no free charges cross the gap, so conduction current I_c = 0. However, the electric flux Φ_E changes continuously with time, giving a non-zero displacement current I_d = ε₀ (dΦ_E/dt).",
    [
      "State: Between the plates of a charging/discharging capacitor.",
      "Specify I_c = 0 (no free charge crosses gap) and I_d = ε₀ dΦ_E/dt ≠ 0.",
    ],
    "Gap of a charging capacitor ⇒ I_c = 0, I_d ≠ 0.",
    "Charging capacitor ke plates ke beech gap mein I_c = 0 par I_d ≠ 0 hoti hai.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.2)" }
  ),

  // Q67 [2014] — 1M VSA
  sub(
    67, 1, 2014, "Easy", T_SPEC, S_X_GAMMA,
    "To which part of the electromagnetic spectrum does a wave of frequency 5 × 10¹⁹ Hz belong?",
    "Gamma rays (λ = c/ν = 6 × 10⁻¹² m; > 3 × 10¹⁹ Hz).",
    [
      "Compute λ = c/ν = (3×10⁸)/(5×10¹⁹) = 6 × 10⁻¹² m.",
    ],
    "With ν = 5 × 10¹⁹ Hz, the wavelength is λ = c/ν = (3 × 10⁸)/(5 × 10¹⁹) = 6 × 10⁻¹² m. Since gamma rays occupy frequencies above ~3 × 10¹⁹ Hz (wavelengths below ~10⁻¹¹ m), this wave belongs to the **gamma-ray** region (upper boundary of hard X-rays / gamma rays).",
    [
      "λ = c/ν = 3×10⁸ / 5×10¹⁹ = 6 × 10⁻¹² m.",
      "Since ν > 3 × 10¹⁹ Hz (λ < 10⁻¹¹ m) ⇒ Gamma rays.",
    ],
    "ν > 3×10¹⁹ Hz ⇒ Gamma rays.",
    "5×10¹⁹ Hz par λ = 6×10⁻¹² m hoti hai, jo gamma rays region mein aata hai.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q68 [2013] — 1M VSA
  sub(
    68, 1, 2013, "Easy", T_DISP, S_IC_VS_ID,
    "A capacitor has been charged by a dc source. What are the magnitudes of conduction and displacement currents, when it is fully charged?",
    "Both are zero: I_c = 0 and I_d = 0.",
    [
      "In DC steady state (fully charged), q is constant and E between plates is constant.",
    ],
    "Once a capacitor is fully charged by a DC source (steady state), charge q on the plates stops changing (dq/dt = 0), so conduction current **I_c = 0**. Simultaneously, the electric field and flux Φ_E between the plates become constant (dΦ_E/dt = 0), so displacement current **I_d = 0**.",
    [
      "Steady state: q = constant ⇒ I_c = dq/dt = 0.",
      "Steady state: E = constant ⇒ I_d = ε₀ dΦ_E/dt = 0.",
    ],
    "Fully charged DC capacitor ⇒ I_c = I_d = 0.",
    "Fully charged DC capacitor mein steady state aa jaati hai, so I_c = 0 aur I_d = 0 dono zero.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.2)" }
  ),

  // Q69 [2012] — 1M VSA
  sub(
    69, 1, 2012, "Easy", T_SPEC, S_X_GAMMA,
    "Name the part of electromagnetic spectrum whose wavelength lies in the range of 10⁻¹⁰ m. Give its one use.",
    "X-rays (10⁻¹⁰ m = 1 Å). Use: medical radiography (detecting bone fractures) / X-ray crystallography.",
    [
      "10⁻¹⁰ m = 1 Å = 0.1 nm is the classic X-ray wavelength.",
    ],
    "λ = 10⁻¹⁰ m = 0.1 nm = 1 Å lies squarely inside the **X-ray** region (~1 nm to 10⁻³ nm, i.e., 10⁻⁹ m to 10⁻¹² m). One major use: diagnostic imaging in medicine (detecting fractures in bones, CT scans) or studying crystal structure via X-ray diffraction.",
    [
      "Identify band: λ = 10⁻¹⁰ m (1 Å) ⇒ X-rays.",
      "One use: medical diagnosis (bone fractures / radiography).",
    ],
    "1 Å (10⁻¹⁰ m) = X-rays.",
    "10⁻¹⁰ m (1 Å) X-rays hoti hain — bone fractures detect karne mein use hoti hain.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q70 [2012] — 1M VSA
  sub(
    70, 1, 2012, "Easy", T_EMW, S_GEOM,
    "What are the directions of electric and magnetic field vectors relative to each other and relative to the direction of propagation of electromagnetic waves?",
    "E⃗ and B⃗ are mutually perpendicular (90°) to each other, and both are perpendicular (90°) to the direction of propagation (with propagation along E⃗ × B⃗).",
    [
      "Mention BOTH relative angles and the right-handed cross-product rule.",
    ],
    "In an EM wave: (1) E⃗ and B⃗ are **mutually perpendicular** to each other (E⃗ ⊥ B⃗). (2) Both E⃗ and B⃗ are **perpendicular to the direction of propagation** (transverse nature). Together E⃗, B⃗ and the propagation direction form a right-handed set with propagation along **E⃗ × B⃗**.",
    [
      "E⃗ ⊥ B⃗ (mutually perpendicular).",
      "Both E⃗ and B⃗ are perpendicular to the propagation direction (k⃗ ∥ E⃗ × B⃗).",
    ],
    "E⃗ ⊥ B⃗ ⊥ k⃗, right-handed triad (E⃗ × B⃗ ∥ k⃗).",
    "E⃗, B⃗ aur propagation direction teeno ek doosre ke 90° par hote hain (propagation = E⃗ × B⃗).",
    { ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q71 [2012] — 1M VSA
  sub(
    71, 1, 2012, "Easy", T_EMW, S_SPEED,
    "Name the physical quantity which remains same for microwaves of wavelength 1 mm and UV radiations of 1600 Å in vacuum.",
    "Speed (velocity) of light in vacuum, c = 3 × 10⁸ m s⁻¹.",
    [
      "In vacuum, ALL EM waves share the same speed regardless of wavelength.",
    ],
    "Both microwaves and UV rays are electromagnetic waves. Every EM wave travels through **vacuum** with the exact same speed **c = 1/√(μ₀ε₀) = 3 × 10⁸ m s⁻¹**, independent of wavelength or frequency. (Different wavelengths simply imply different frequencies via c = νλ.)",
    [
      "Physical quantity: Speed in vacuum (c = 3 × 10⁸ m s⁻¹).",
    ],
    "Different λ in vacuum ⇒ Speed c stays identical!",
    "Vacuum mein wavelength alag ho (1 mm ya 1600 Å), speed hamesha c = 3×10⁸ m/s same rehti hai.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q72 [2012] — 1M VSA
  sub(
    72, 1, 2012, "Easy", T_SPEC, S_MIXED_SPEC,
    "Name the electromagnetic waves, which (i) maintain the Earth's warmth and (ii) are used in aircraft navigation.",
    "(i) Infrared rays; (ii) Microwaves (RADAR).",
    [
      "(i) Greenhouse heat trapping; (ii) Aircraft RADAR.",
    ],
    "(i) **Infrared (IR) rays:** trapped by atmospheric greenhouse gases (CO₂, water vapour) via the greenhouse effect, maintaining Earth's warmth.\n(ii) **Microwaves:** used in RADAR systems for aircraft navigation because they form narrow directional beams and reflect strongly off metallic aircraft.",
    [
      "(i) Maintain Earth's warmth → Infrared rays.",
      "(ii) Aircraft navigation (RADAR) → Microwaves.",
    ],
    "Warmth = IR; Aircraft radar = Microwaves.",
    "(i) Earth ki garmi → Infrared rays; (ii) Aircraft navigation (RADAR) → Microwaves.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q73 [2011 • Set 55-1-1] — 1M VSA
  sub(
    73, 1, 2011, "Easy", T_EMW, S_GEOM,
    "A plane electromagnetic wave travels in vacuum along z-direction. What can you say about the direction of electric and magnetic field vectors?",
    "Both E⃗ and B⃗ lie in the xy-plane, mutually perpendicular to each other and to the z-axis (e.g., E⃗ along x-axis and B⃗ along y-axis, since î × ĵ = k̂).",
    [
      "Propagation along +z ⇒ fields lie strictly in the perpendicular xy-plane.",
    ],
    "Since the wave propagates along the **z-direction** (+k̂), transverse fields E⃗ and B⃗ must both lie in the **xy-plane**, mutually perpendicular to each other and oscillating in phase. If E⃗ is along +x (î), then B⃗ is along +y (ĵ), since **î × ĵ = k̂**.",
    [
      "Transverse wave along z ⇒ E⃗ and B⃗ lie in the xy-plane.",
      "E⃗ ⊥ B⃗ ⊥ ẑ with E⃗ × B⃗ ∥ +ẑ (e.g., E⃗ ∥ x̂, B⃗ ∥ ŷ).",
    ],
    "z-wave ⇒ E⃗, B⃗ in xy-plane (î × ĵ = k̂).",
    "Wave z-direction mein chal rahi hai, so E⃗ aur B⃗ xy-plane mein mutually perpendicular honge (î × ĵ = k̂).",
    { set: "55-1-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q74 [2010] — 1M VSA
  sub(
    74, 1, 2010, "Easy", T_SPEC, S_X_GAMMA,
    "Which part of electromagnetic spectrum has largest penetrating power?",
    "Gamma rays.",
    [
      "Highest photon energy (E = hν) gives maximum penetrating power.",
    ],
    "**Gamma rays** have the highest frequency (> 3 × 10¹⁹ Hz), shortest wavelength (< 10⁻¹¹ m), and highest photon energy (E = hν) in the EM spectrum, giving them the **largest penetrating power** (they can pass through thick metal sheets; dense lead shielding is needed to stop them).",
    [
      "Penetrating power increases with photon energy E = hν.",
      "Highest frequency band = Gamma rays.",
    ],
    "Max ν = max E = max penetrating power = Gamma rays.",
    "Sabse zyada penetrating power Gamma rays ki hoti hai (highest frequency & energy).",
    { ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q75 [2009] — 1M VSA
  sub(
    75, 1, 2009, "Easy", T_SPEC, S_ORDER,
    "Write the following radiations in ascending order in respect of their frequencies: X-rays, microwaves, UV rays and radio waves.",
    "Radio waves < Microwaves < UV rays < X-rays.",
    [
      "Ascending = lowest frequency FIRST, highest frequency LAST.",
    ],
    "Using approximate frequencies: Radio waves (~10⁴–10⁸ Hz) < Microwaves (~10⁹–10¹¹ Hz) < UV rays (~10¹⁵–10¹⁷ Hz) < X-rays (~10¹⁷–10¹⁹ Hz). Hence ascending order is: **Radio waves < Microwaves < UV rays < X-rays**.",
    [
      "Check ascending direction: lowest ν → highest ν.",
      "Order: Radio waves < Microwaves < UV rays < X-rays.",
    ],
    "RMIVUXG gives ascending frequency: Radio < Micro < UV < X-ray.",
    "Frequency badhte order mein: Radio waves < Microwaves < UV rays < X-rays.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q76 [2009] — 1M VSA
  sub(
    76, 1, 2009, "Easy", T_SPEC, S_X_GAMMA,
    "Name the EM waves used for studying crystal structure of solids. What is its frequency range?",
    "X-rays; frequency range ≈ 3 × 10¹⁶ Hz to 3 × 10¹⁹ Hz (wavelength ~1 nm to 10⁻³ nm).",
    [
      "Atomic spacing in crystals is ~1 Å = 10⁻¹⁰ m — matching X-ray diffraction.",
    ],
    "**X-rays** are used to study the crystal structure of solids (X-ray crystallography / Bragg diffraction) because their wavelength (~0.1 nm = 1 Å) matches interatomic spacing in crystal lattices. Their approximate frequency range is **3 × 10¹⁶ Hz to 3 × 10¹⁹ Hz**.",
    [
      "Name: X-rays (λ ~ interatomic spacing ~ 1 Å).",
      "Frequency range: ~3 × 10¹⁶ Hz to 3 × 10¹⁹ Hz.",
    ],
    "Crystal structure = X-rays (3×10¹⁶ – 3×10¹⁹ Hz).",
    "Crystals ki structure X-rays se padhi jaati hai (ν ≈ 3×10¹⁶ se 3×10¹⁹ Hz).",
    { ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q77 [2008] — 1M VSA
  sub(
    77, 1, 2008, "Easy", T_SPEC, S_RADIO_MW,
    "Name the part of the electromagnetic spectrum of wavelength 10⁻² m and mention its one application.",
    "Microwaves (10⁻² m = 1 cm). Application: RADAR systems (aircraft navigation) / microwave ovens.",
    [
      "Convert 10⁻² m = 1 cm (between 1 mm and 0.1 m).",
    ],
    "Wavelength λ = 10⁻² m = 1 cm lies in the **microwave** band (0.1 m to 1 mm). One important application is **RADAR** (aircraft navigation and speed detection), or cooking food in microwave ovens.",
    [
      "Convert: λ = 10⁻² m = 1 cm ⇒ Microwaves.",
      "Application: RADAR systems / microwave ovens.",
    ],
    "1 cm (10⁻² m) = Microwaves → RADAR / microwave oven.",
    "10⁻² m = 1 cm microwaves mein aata hai; use: RADAR ya microwave oven.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q78 [2008] — 1M VSA
  sub(
    78, 1, 2008, "Easy", T_SPEC, S_MIXED_SPEC,
    "Identify the part of the electromagnetic spectrum to which the following wavelengths belong: (i) 1 mm (ii) 10⁻¹¹ m.",
    "(i) Microwaves (boundary with far-IR); (ii) Gamma rays (boundary with very hard X-rays).",
    [
      "Convert (i) 1 mm = 10⁻³ m and check (ii) 10⁻¹¹ m = 0.01 nm.",
    ],
    "(i) **1 mm = 10⁻³ m:** lies in the **microwave** region (0.1 m to 1 mm, near far-infrared boundary).\n(ii) **10⁻¹¹ m = 0.01 nm:** lies in the **gamma-ray** region (also at the boundary of very hard X-rays, since γ-rays have λ < 10⁻¹¹ m / 10⁻¹² m).",
    [
      "(i) 1 mm = 10⁻³ m ⇒ Microwaves.",
      "(ii) 10⁻¹¹ m = 10 pm ⇒ Gamma rays (very hard X-ray boundary).",
    ],
    "1 mm = Microwave; 10⁻¹¹ m = Gamma ray.",
    "(i) 1 mm → Microwaves; (ii) 10⁻¹¹ m → Gamma rays (hard X-ray boundary).",
    { ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q79 [2004] — 1M VSA
  sub(
    79, 1, 2004, "Easy", T_SPEC, S_IR,
    "What is the name given to that part of electromagnetic spectrum which is used for taking photographs of earth under foggy conditions from great heights?",
    "Infrared (IR) radiation.",
    [
      "Longer wavelength suffers much less Rayleigh scattering (∝ 1/λ⁴) by fog droplets.",
    ],
    "**Infrared (IR) radiation** is used for aerial/satellite photography through fog and haze. Because its wavelength is longer than visible light, it undergoes far less scattering (Rayleigh scattering ∝ 1/λ⁴) by fog, mist and dust particles, enabling clear photographs from great heights.",
    [
      "Name: Infrared (IR) rays.",
      "Reason: longer λ ⇒ less scattering by fog/haze.",
    ],
    "Fog/night photography from satellites = Infrared (IR).",
    "Fog mein door ki photos lene ke liye Infrared rays use hoti hain kyunki ye kam scatter hoti hain.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),
];
