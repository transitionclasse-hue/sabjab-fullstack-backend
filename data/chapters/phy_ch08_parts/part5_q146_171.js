import {
  sub,
  T_DISP,
  T_EMW,
  T_SPEC,
  T_LEGACY,
  S_AMPERE_MAX,
  S_IC_VS_ID,
  S_SOURCES,
  S_SPEED,
  S_GEOM,
  S_ENERGY,
  S_ORDER,
  S_MIXED_SPEC,
  S_PROP,
  S_MOD,
} from "./helpers.js";

export const PART5 = [
  // Q146 [2022 • Set 55-4-1] — 3M SA
  sub(
    146, 3, 2022, "Easy", T_SPEC, S_MIXED_SPEC,
    "Identify electromagnetic waves which:\n(i) are used in radar system.\n(ii) affect a photographic plate.\n(iii) are used in surgery.\nWrite their frequency range.",
    "(i) Microwaves (~10⁹ Hz to 3 × 10¹¹ Hz);\n(ii) Ultraviolet rays (~7.5 × 10¹⁴ Hz to 3 × 10¹⁶ Hz) — visible light and X-rays also affect film, with UV strongly reactive;\n(iii) Laser radiation — UV excimer (~1.5 × 10¹⁵ Hz for LASIK) / Infrared CO₂ (~2.8 × 10¹³ Hz) / visible lasers.",
    [
      "Check carefully: question asks for FREQUENCY range (Hz)!",
    ],
    "• **(i) Used in radar systems:** **Microwaves** — frequency range **~10⁹ Hz to 3 × 10¹¹ Hz** (1 GHz to 300 GHz).\n• **(ii) Affect a photographic plate:** **Ultraviolet (UV) rays** (strongly blacken silver-halide emulsion; note visible/X-rays also expose plates) — frequency range **~7.5 × 10¹⁴ Hz to 3 × 10¹⁶ Hz**.\n• **(iii) Used in surgery:** **Lasers** in the **UV** (e.g., 193 nm excimer LASIK, ~1.5 × 10¹⁵ Hz), **visible**, or **infrared** (e.g., 10.6 μm CO₂ surgical laser, ~2.8 × 10¹³ Hz; general IR ~3 × 10¹¹–4 × 10¹⁴ Hz) region.",
    [
      "(i) Radar → Microwaves (10⁹–3×10¹¹ Hz).",
      "(ii) Photographic plate → UV rays (7.5×10¹⁴–3×10¹⁶ Hz).",
      "(iii) Surgery → UV/IR/visible lasers (quote frequency range clearly).",
    ],
    "Read carefully: FREQUENCY (Hz) asked, not wavelength!",
    "(i) Radar: Microwaves (10⁹–3×10¹¹ Hz). (ii) Photographic plate: UV (7.5×10¹⁴–3×10¹⁶ Hz). (iii) Surgery: UV/IR lasers (~10¹³–1.5×10¹⁵ Hz).",
    { set: "55-4-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q147 [2022 • Set 55-5-1] — 3M SA
  sub(
    147, 3, 2022, "Easy", T_SPEC, S_ORDER,
    "(i) Arrange the following electromagnetic radiation in the ascending order of their frequencies:\nX-rays, microwaves, gamma rays, radio waves\n(ii) Write two uses of any two of these radiation.",
    "(i) Radio waves < Microwaves < X-rays < Gamma rays.\n(ii) X-rays: (1) medical radiography (bone fractures), (2) X-ray crystallography. Microwaves: (1) RADAR navigation, (2) microwave ovens.",
    [
      "Ascending frequency = lowest ν first (Radio) → highest ν last (Gamma).",
    ],
    "**(i) Ascending order of frequency:**\nRadio waves (~10⁴–10⁹ Hz) < Microwaves (~10⁹–3×10¹¹ Hz) < X-rays (~3×10¹⁶–3×10¹⁹ Hz) < Gamma rays (>3×10¹⁹ Hz).\nOrder: **Radio waves < Microwaves < X-rays < Gamma rays**.\n\n**(ii) Two uses of any two radiations:**\n• **X-rays:** (1) Medical radiography to detect bone fractures and internal defects. (2) Determining crystal structure via X-ray diffraction.\n• **Microwaves:** (1) RADAR systems for aircraft navigation and speed guns. (2) Microwave ovens for cooking/heating food.",
    [
      "(i) Ascending ν: Radio < Microwave < X-ray < Gamma.",
      "(ii) Write 2 clear uses each for any two listed waves.",
    ],
    "Ascending ν = descending λ: Radio < Micro < X-ray < Gamma.",
    "(i) Radio < Microwave < X-rays < Gamma rays. (ii) X-rays: bone imaging, crystal structure. Microwaves: RADAR, microwave oven.",
    { set: "55-5-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q148 [2020 • Set 55-1-1] — 3M SA
  sub(
    148, 3, 2020, "Easy", T_EMW, S_SPEED,
    "Write the expression for the speed of light in a material medium of relative permittivity ε_r and relative magnetic permeability μ_r.",
    "v = 1 / √(με) = 1 / √(μ_r μ₀ ε_r ε₀) = c / √(μ_r ε_r).",
    [
      "Substitute μ = μ_r μ₀ and ε = ε_r ε₀ into v = 1/√(με), then pull out c = 1/√(μ₀ε₀).",
    ],
    "The speed of an electromagnetic wave in any linear medium of permittivity ε and permeability μ is:\nv = 1 / √(με).\nWriting μ = μ_r μ₀ and ε = ε_r ε₀:\nv = 1 / √(μ_r μ₀ ε_r ε₀) = (1 / √(μ_r ε_r)) · (1 / √(μ₀ ε₀)).\nSince the speed of light in vacuum is c = 1/√(μ₀ε₀) ≈ 3 × 10⁸ m s⁻¹:\n**v = c / √(μ_r ε_r)**,\nwhere n = √(μ_r ε_r) is the refractive index of the medium (so v = c/n).",
    [
      "Start with v = 1/√(με).",
      "Substitute μ = μ_r μ₀ and ε = ε_r ε₀.",
      "Use c = 1/√(μ₀ε₀) to get v = c / √(μ_r ε_r).",
    ],
    "n = √(μ_r ε_r) ⇒ v = c / √(μ_r ε_r).",
    "μ = μ_r μ₀ aur ε = ε_r ε₀ put karo: v = c / √(μ_r ε_r).",
    { set: "55-1-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q149 [2020 • Set 55-1-1] — 3M SA
  sub(
    149, 3, 2020, "Easy", T_SPEC, S_MIXED_SPEC,
    "Write the wavelength range and name of the electromagnetic waves which are used in (i) radar systems for aircraft navigation, and (ii) Earth satellites to observe the growth of the crops.",
    "(i) Microwaves (1 mm to 0.3 m / 0.1 m);\n(ii) Infrared (IR) waves (700 nm to 1 mm — near-IR strongly reflected by healthy vegetation).",
    [
      "Part (ii) is a classic NCERT Sec. 8.4 line: IR detectors observe crop growth from Earth satellites.",
    ],
    "• **(i) Radar systems for aircraft navigation:** **Microwaves** — wavelength range **~1 mm to 30 cm** (10⁻³ m to 0.1–0.3 m; frequency ~1–300 GHz). They travel in straight narrow beams and reflect strongly off metal aircraft.\n• **(ii) Earth satellites observing crop growth:** **Infrared (IR) radiation** (chiefly near-IR) — wavelength range **~700 nm to 1 mm** (7 × 10⁻⁷ m to 10⁻³ m). Healthy green crops reflect near-IR strongly, enabling vegetation monitoring from orbit.",
    [
      "(i) Radar (aircraft navigation) → Microwaves (1 mm to 30 cm).",
      "(ii) Crop growth from satellites → Infrared waves (700 nm to 1 mm).",
    ],
    "Crop growth from Earth satellites = Infrared (IR)!",
    "(i) Aircraft radar: Microwaves (1 mm–30 cm). (ii) Satellites se crop growth dekhne ke liye: Infrared (700 nm–1 mm).",
    { set: "55-1-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q150 [2020 • Set 55-4-1] — 3M SA
  sub(
    150, 3, 2020, "Easy", T_SPEC, S_MIXED_SPEC,
    "Name the electro-magnetic waves with their frequency range, produced in:\n(a) some radioactive decay\n(b) sparks during electric welding\n(c) TV remote",
    "(a) Gamma rays (> 3 × 10¹⁹ Hz, up to ~10²² Hz);\n(b) Ultraviolet (UV) rays (~7.5 × 10¹⁴ Hz to 3 × 10¹⁶ Hz);\n(c) Infrared (IR) rays (~3 × 10¹¹ Hz to 4 × 10¹⁴ Hz).",
    [
      "Question asks for FREQUENCY range (Hz) for each source.",
    ],
    "• **(a) Radioactive decay:** **Gamma rays** — emitted during nuclear de-excitation. *Frequency range:* **> 3 × 10¹⁹ Hz** (up to ~10²² Hz).\n• **(b) Sparks during electric welding:** **Ultraviolet (UV) rays** — produced by high-temperature electric arcs/sparks. *Frequency range:* **~7.5 × 10¹⁴ Hz to 3 × 10¹⁶ Hz** (λ ~ 400 nm to 10–1 nm).\n• **(c) TV remote:** **Infrared (IR) rays** — emitted by IR LEDs (~940 nm). *Frequency range:* **~3 × 10¹¹ Hz to 4 × 10¹⁴ Hz** (λ ~ 1 mm to 700 nm).",
    [
      "(a) Radioactive decay → Gamma rays (> 3 × 10¹⁹ Hz).",
      "(b) Welding sparks → UV rays (7.5 × 10¹⁴ – 3 × 10¹⁶ Hz).",
      "(c) TV remote → IR rays (3 × 10¹¹ – 4 × 10¹⁴ Hz).",
    ],
    "Decay = γ (>3×10¹⁹ Hz); Welding = UV (~10¹⁵–10¹⁶ Hz); Remote = IR (~10¹¹–10¹⁴ Hz).",
    "(a) Gamma (>3×10¹⁹ Hz), (b) UV (7.5×10¹⁴–3×10¹⁶ Hz), (c) Infrared (3×10¹¹–4×10¹⁴ Hz).",
    { set: "55-4-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q151 [2020 • Set 55-4-2] — 3M SA
  sub(
    151, 3, 2020, "Easy", T_EMW, S_ENERGY,
    "(a) We feel the warmth of the sun light but not the pressure on our hands. Explain.\n(b) Which out of wavelength, frequency and speed of an electro-magnetic wave does not change on passing from one medium to another?\n(c) A thin ozone layer in the upper atmosphere is crucial for human survival on earth, why?",
    "(a) Solar intensity (~1 kW m⁻²) delivers noticeable heat energy, whereas radiation pressure P = I/c ≈ 3.3 × 10⁻⁶ Pa is minuscule because c = 3 × 10⁸ m s⁻¹ is huge.\n(b) Frequency.\n(c) Stratospheric ozone absorbs harmful solar UV-B & UV-C rays, preventing skin cancer, cataracts and DNA damage.",
    [
      "Show the quick calculation P = 1000 / (3 × 10⁸) ≈ 3.3 × 10⁻⁶ Pa for (a)!",
    ],
    "**(a)** Sunlight carries intensity **I ≈ 1000 W m⁻²** (1 kW m⁻²), enough energy to warm our hands noticeably. However, its radiation pressure is **P = I/c = 1000 / (3 × 10⁸) ≈ 3.3 × 10⁻⁶ Pa** (a few micropascals — about 10⁻¹¹ times atmospheric pressure!), far too tiny for our skin to sense.\n**(b)** **Frequency** remains unchanged across media (fixed by the oscillating source); both speed (v = c/n) and wavelength (λ = λ₀/n) change.\n**(c)** The stratospheric **ozone (O₃) layer** absorbs most harmful solar **ultraviolet (UV)** radiation (UV-B & UV-C), shielding life from DNA damage, skin cancer, cataracts and crop/ecosystem damage.",
    [
      "(a) Compute P = I/c ≈ 1000 / (3×10⁸) ≈ 3.3 μPa (too tiny to feel) vs high energy warmth.",
      "(b) Answer: Frequency (source-determined).",
      "(c) Ozone absorbs harmful solar UV rays.",
    ],
    "P = I/c ≈ 3.3 μPa; ν unchanged; Ozone shields UV!",
    "(a) Sunlight ki energy (~1 kW/m²) feel hoti hai par pressure I/c ≈ 3.3×10⁻⁶ Pa bahut chhota hai. (b) Frequency same rehti hai. (c) Ozone harmful UV rokti hai.",
    { set: "55-4-2", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3 & 8.4)" }
  ),

  // Q152 [2020 • Set 55-4-3] — 3M SA (diagram: B along +x, E along −y, prop along +z)
  sub(
    152, 3, 2020, "Medium", T_EMW, S_GEOM,
    "(a) How are electro-magnetic waves produced? Depict an electro-magnetic wave propagating in Z-direction with its magnetic field B⃗ oscillating along X-direction.\n(b) Write two characteristics of electro-magnetic waves.",
    "(a) By accelerating/oscillating charges. With propagation along +z (k̂) and B⃗ along +x (î), Ê × î = k̂ ⇒ E⃗ oscillates along −y (−ĵ): E⃗ = −E₀ sin(kz − ωt) ĵ and B⃗ = B₀ sin(kz − ωt) î, in phase (see diagram).\n(b) Transverse (E⃗ ⊥ B⃗ ⊥ k⃗) and travel in vacuum at c = 1/√(μ₀ε₀) = 3 × 10⁸ m s⁻¹ carrying energy & momentum.",
    [
      "Watch the sign trap! B⃗ is along +x (NOT E⃗), so Ê × î = +k̂ gives Ê = −ĵ (y-axis, inverted relative to +B⃗)!",
    ],
    "**(a) Production & Diagram:** EM waves are produced by **accelerating (oscillating) electric charges**, which generate mutually regenerating time-varying E⃗ and B⃗ fields moving outward at ν_wave = ν_charge.\nFor propagation along **+z (k̂)** with **B⃗ along +x (î)**, right-handed propagation requires Ê × B̂ = k̂ ⇒ Ê × î = k̂ ⇒ **Ê = −ĵ**. Thus:\n• **B⃗ = B₀ sin(kz − ωt) î** (x–z plane)\n• **E⃗ = −E₀ sin(kz − ωt) ĵ** (y–z plane, opposite phase sign to B⃗ so crests satisfy E⃗ × B⃗ ∥ +ẑ; see diagram).\n**(b) Two characteristics:**\n1. Transverse nature: E⃗, B⃗ and propagation direction are mutually perpendicular and oscillate in phase (magnitude-wise).\n2. Require no medium; travel in vacuum at c = 1/√(μ₀ε₀) = 3 × 10⁸ m s⁻¹ and carry energy & momentum.",
    [
      "(a) Accelerating charge → mutually regenerating E⃗ ↔ B⃗.",
      "Fix E⃗ direction using Ê × î = k̂ ⇒ Ê = −ĵ (along y-axis, inverted).",
      "Sketch +z propagation, B⃗ along ±x, E⃗ along ∓y (peaks line up at same z).",
      "(b) Write 2 properties (transverse; speed c in vacuum).",
    ],
    "Sign trap! B⃗ = +î, k⃗ = +k̂ ⇒ E⃗ = −ĵ because (−ĵ) × î = +k̂!",
    "Dhyan se sign check karo: B⃗ +x par hai aur wave +z par, isliye E⃗ −y par hoga kyunki (−ĵ) × î = +k̂!",
    {
      set: "55-4-3",
      ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)",
      img: "c12-phy-ch08-em-wave-z-bxe",
      alt: "EM wave propagating along +z with B along +x and E along -y",
    }
  ),

  // Q153 [2019 • Set 55-1-1] — 3M SA
  sub(
    153, 3, 2019, "Easy", T_SPEC, S_MIXED_SPEC,
    "Identify the part of the electromagnetic spectrum used in (i) radar and (ii) eye surgery. Write their frequency range.",
    "(i) Microwaves (~10⁹ Hz to 3 × 10¹¹ Hz);\n(ii) Ultraviolet (UV) rays — excimer laser ~193 nm (~7.5 × 10¹⁴ to 3 × 10¹⁶ Hz) for LASIK eye surgery (note: visible/IR lasers ~3 × 10¹¹–7 × 10¹⁴ Hz are also used in retinal procedures).",
    [
      "Frequency range (Hz) is asked — mention both NCERT's UV LASIK laser and IR/visible surgical lasers cleanly.",
    ],
    "• **(i) Radar:** **Microwaves** — frequency range **~10⁹ Hz to 3 × 10¹¹ Hz** (1 GHz to 300 GHz; λ ~ 0.3 m to 1 mm). Short wavelength yields sharp directional beams reflecting off aircraft/ships.\n• **(ii) Eye surgery:** **Ultraviolet (UV) rays** (NCERT highlights UV excimer lasers at ~193 nm for **LASIK** corneal surgery; UV band **~7.5 × 10¹⁴ Hz to 3 × 10¹⁶ Hz**). *(Note: retinal welding/surgery also uses infrared/visible lasers, ~3 × 10¹¹–7 × 10¹⁴ Hz, as cited in some marking schemes.)*",
    [
      "(i) Radar → Microwaves (~10⁹ to 3×10¹¹ Hz).",
      "(ii) Eye surgery (LASIK) → UV rays (~7.5×10¹⁴–3×10¹⁶ Hz; note IR/visible laser also used for retina).",
    ],
    "Radar = Microwaves (10⁹–3×10¹¹ Hz); LASIK eye surgery = UV (~10¹⁵–10¹⁶ Hz).",
    "(i) Radar: Microwaves (10⁹–3×10¹¹ Hz). (ii) Eye surgery (LASIK): UV excimer laser (7.5×10¹⁴–3×10¹⁶ Hz; retina ke liye IR/visible laser bhi).",
    { set: "55-1-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q154 [2019 • Set 55-1-1] — 3M SA (Proof)
  sub(
    154, 3, 2019, "Medium", T_EMW, S_ENERGY,
    "Prove that the average energy density of the oscillating electric field is equal to that of the oscillating magnetic field.",
    "⟨u_E⟩ = ½ε₀⟨E²⟩ = ½ε₀(E₀²/2) = ¼ε₀E₀². Using E₀ = cB₀ and c² = 1/(μ₀ε₀): ⟨u_E⟩ = ¼ε₀(c²B₀²) = ¼ε₀(1/μ₀ε₀)B₀² = B₀²/(4μ₀) = ⟨u_B⟩.",
    [
      "Remember the time-average of sin²(ωt − kz) over one full cycle is ½!",
    ],
    "Consider a plane EM wave in vacuum: E = E₀ sin(ωt − kz) and B = B₀ sin(ωt − kz).\n1. Instantaneous electric energy density: u_E = ½ε₀E².\nSince ⟨sin²(ωt − kz)⟩ = ½ over a full cycle, average electric energy density is:\n**⟨u_E⟩ = ½ε₀ · (E₀²/2) = ¼ε₀E₀²**.\n2. Instantaneous magnetic energy density: u_B = B²/(2μ₀).\nAverage magnetic energy density over a cycle is:\n**⟨u_B⟩ = (1/2μ₀) · (B₀²/2) = B₀²/(4μ₀)**.\n3. Using **E₀ = cB₀** and **c² = 1/(μ₀ε₀)**:\n⟨u_E⟩ = ¼ε₀(cB₀)² = ¼ε₀ · (1/μ₀ε₀) · B₀² = **B₀²/(4μ₀) = ⟨u_B⟩**.\nHence proved: average electric and magnetic energy densities are equal.",
    [
      "Write u_E = ½ε₀E² ⇒ ⟨u_E⟩ = ¼ε₀E₀² (using ⟨sin²⟩ = ½).",
      "Write u_B = B²/(2μ₀) ⇒ ⟨u_B⟩ = B₀²/(4μ₀).",
      "Substitute E₀ = cB₀ and c² = 1/(μ₀ε₀) to obtain ⟨u_E⟩ = ⟨u_B⟩.",
    ],
    "Don't drop the ½ from ⟨sin²⟩: average has factor ¼, not ½!",
    "⟨sin²⟩ = ½ lagao: ⟨u_E⟩ = ¼ε₀E₀², ⟨u_B⟩ = B₀²/4μ₀. Ab E₀ = cB₀ aur c² = 1/μ₀ε₀ daalte hi ⟨u_E⟩ = ⟨u_B⟩ proved!",
    { set: "55-1-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q155 [2019 • Set 55-3-1] — 3M SA
  sub(
    155, 3, 2019, "Easy", T_SPEC, S_MIXED_SPEC,
    "Name the radiation of the electromagnetic spectrum which is used for the following:\n(a) Radar\n(b) To photograph internal parts of human body\n(c) For taking photographs of the sky during night and foggy conditions\nGive the frequency range in each case.",
    "(a) Microwaves (~10⁹ Hz to 3 × 10¹¹ Hz);\n(b) X-rays (~3 × 10¹⁶ Hz to 3 × 10¹⁹ Hz);\n(c) Infrared waves (~3 × 10¹¹ Hz to 4 × 10¹⁴ Hz).",
    [
      "Question asks for FREQUENCY ranges (Hz), matching NCERT Table 8.1.",
    ],
    "• **(a) Radar:** **Microwaves** — frequency range **~10⁹ Hz to 3 × 10¹¹ Hz**.\n• **(b) Photographing internal parts of human body:** **X-rays** — frequency range **~3 × 10¹⁶ Hz to 3 × 10¹⁹ Hz** (penetrate soft tissue, absorbed by bone).\n• **(c) Sky photographs during night and fog:** **Infrared (IR) waves** — frequency range **~3 × 10¹¹ Hz to 4 × 10¹⁴ Hz** (longer λ scatters far less in fog/haze).",
    [
      "(a) Radar → Microwaves (~10⁹ – 3×10¹¹ Hz).",
      "(b) Internal body imaging → X-rays (~3×10¹⁶ – 3×10¹⁹ Hz).",
      "(c) Night/fog photography → Infrared (~3×10¹¹ – 4×10¹⁴ Hz).",
    ],
    "Radar = MW; Body imaging = X-ray; Fog photos = IR.",
    "(a) Microwaves (10⁹–3×10¹¹ Hz), (b) X-rays (3×10¹⁶–3×10¹⁹ Hz), (c) Infrared (3×10¹¹–4×10¹⁴ Hz).",
    { set: "55-3-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q156 [2019 • Set 55-3-2] — 3M SA (diagram)
  sub(
    156, 3, 2019, "Medium", T_DISP, S_AMPERE_MAX,
    "When a parallel plate capacitor is being charged by a dc battery, why does a galvanometer show a momentary deflection?\nObtain the expression for the displacement current and show how it is related to conduction current in a steady state.",
    "Transient charging current flows only until the capacitor is fully charged, causing a momentary deflection. Derivation: E = q/(ε₀A) ⇒ Φ_E = q/ε₀ ⇒ I_d = ε₀ dΦ_E/dt = dq/dt = I_c. In steady state, q is constant ⇒ dq/dt = 0 ⇒ I_c = I_d = 0.",
    [
      "Answer all 3 parts: transient deflection, full derivation of I_d, and steady-state relation (both zero!).",
    ],
    "• **Momentary deflection:** When connected to a DC battery, conduction current flows in the wires only during the brief charging interval. Once the capacitor reaches battery voltage, current ceases, so the galvanometer deflects only momentarily and returns to zero.\n• **Expression for displacement current:** At instant t with plate charge q and area A, E = σ/ε₀ = q/(ε₀A) and electric flux Φ_E = EA = q/ε₀. Thus:\n**I_d = ε₀ (dΦ_E/dt) = ε₀ d/dt(q/ε₀) = dq/dt = I_c**.\nDuring charging, I_d equals I_c at every instant, keeping circuit current continuous.\n• **Steady state relation:** When fully charged, q is constant ⇒ dq/dt = 0 ⇒ **I_c = I_d = 0**.",
    [
      "Explain brief charging transient → momentary galvanometer deflection.",
      "Derive I_d = ε₀ dΦ_E/dt = dq/dt = I_c.",
      "Steady state: q constant ⇒ I_c = I_d = 0.",
    ],
    "During charging: I_d = I_c ≠ 0; Steady state: I_d = I_c = 0!",
    "Charging thode time chalti hai so deflection momentary hota hai. Proof: I_d = ε₀ dΦ_E/dt = dq/dt = I_c. Steady state mein dono zero!",
    {
      set: "55-3-2",
      ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.2)",
      img: "c12-phy-ch08-capacitor-id",
      alt: "Charging parallel plate capacitor showing I_d = I_c",
    }
  ),

  // Q157 [2019 • Set 55-3-3] — 3M SA
  sub(
    157, 3, 2019, "Easy", T_SPEC, S_MIXED_SPEC,
    "Write the range of the wavelength of the following electromagnetic radiations:\n(a) Infrared rays\n(b) Ultraviolet rays\n(c) γ-rays\nWrite one use of each of the above.",
    "(a) Infrared: 700 nm to 1 mm — physiotherapy / TV remotes / thermal imaging;\n(b) Ultraviolet: 400 nm to 1 nm — water purification / sterilisation / LASIK;\n(c) γ-rays: < 10⁻¹² m (less than 10⁻³ nm) — cancer radiotherapy / sterilising surgical tools.",
    [
      "Match NCERT Table 8.1 wavelengths + 1 distinct use per band.",
    ],
    "• **(a) Infrared rays:** **700 nm to 1 mm** (7 × 10⁻⁷ m to 10⁻³ m). *Use:* Physiotherapy heat therapy / TV remote controls / thermal imaging.\n• **(b) Ultraviolet (UV) rays:** **400 nm to 1 nm** (4 × 10⁻⁷ m to 10⁻⁹ m). *Use:* Sterilising drinking water & surgical tools / LASIK eye surgery.\n• **(c) γ-rays:** **< 10⁻¹² m** (less than ~10⁻³ nm). *Use:* Radiotherapy in cancer treatment (destroying malignant cells).",
    [
      "(a) IR: 700 nm – 1 mm + 1 use.",
      "(b) UV: 400 nm – 1 nm + 1 use.",
      "(c) γ-rays: < 10⁻¹² m + 1 use.",
    ],
    "IR: 700 nm–1 mm | UV: 400–1 nm | γ: < 10⁻¹² m.",
    "(a) IR (700 nm–1 mm): remote/physio, (b) UV (400–1 nm): water purifier, (c) γ (<10⁻¹² m): cancer radiotherapy.",
    { set: "55-3-3", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q158 [2019 • Set 55-5-1] — 3M SA (diagram)
  sub(
    158, 3, 2019, "Medium", T_DISP, S_AMPERE_MAX,
    "Define displacement current. What role does it play while charging a capacitor by dc source? Is the value of displacement current same as that of the conduction current? Explain.",
    "Displacement current I_d = ε₀ (dΦ_E/dt) arises from time-varying electric flux. It bridges the capacitor gap (where I_c = 0) to maintain current continuity and produces the magnetic field there. Yes, I_d = I_c at every instant: E = q/(ε₀A) ⇒ Φ_E = q/ε₀ ⇒ I_d = dq/dt = I_c.",
    [
      "Answer all 3 parts: definition + role + 'Yes' with full proof.",
    ],
    "• **Definition:** Displacement current is the current arising wherever the electric flux changes with time (without real charge flow): **I_d = ε₀ (dΦ_E/dt)**.\n• **Role during DC charging:** Inside the insulating capacitor gap no free charge moves (I_c = 0), so displacement current maintains the **continuity of total current** across the gap and generates the magnetic field there, keeping Ampere–Maxwell law consistent for all surfaces.\n• **Is I_d = I_c? Yes.** With plate charge q and area A: E = q/(ε₀A) ⇒ Φ_E = EA = q/ε₀ ⇒ **I_d = ε₀ (dΦ_E/dt) = ε₀ d(q/ε₀)/dt = dq/dt = I_c** at every instant during charging (and both vanish once fully charged).",
    [
      "Define I_d = ε₀ (dΦ_E/dt).",
      "Role: bridges capacitor gap, keeps total current continuous & produces B⃗.",
      "State YES and prove I_d = ε₀ d(q/ε₀)/dt = dq/dt = I_c.",
    ],
    "Role = continuity across gap + magnetic field; Proof = I_d = I_c!",
    "I_d = ε₀ dΦ_E/dt. Role: capacitor gap mein current continuity aur B⃗ banati hai. Haan, I_d = dq/dt = I_c har instant par equal hoti hai.",
    {
      set: "55-5-1",
      ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.2)",
      img: "c12-phy-ch08-capacitor-id",
      alt: "Displacement current maintaining continuity in a DC charging capacitor",
    }
  ),

  // Q159 [2017] — 3M SA (diagram)
  sub(
    159, 3, 2017, "Easy", T_EMW, S_GEOM,
    "(a) How are electromagnetic waves produced? Explain.\n(b) A plane electromagnetic wave is travelling through a medium along the +ve z-direction. Depict the electromagnetic wave showing the directions of the oscillating electric and magnetic fields.",
    "(a) By accelerating/oscillating charges generating mutually regenerating time-varying E⃗ and B⃗ fields (ν_wave = ν_charge).\n(b) Along +z: E⃗ = E₀ sin(kz − ωt) î (x–z plane), B⃗ = B₀ sin(kz − ωt) ĵ (y–z plane), strictly in phase (î × ĵ = k̂). See diagram.",
    [
      "Note: stationary or constant-velocity charges never radiate EM waves.",
    ],
    "**(a) Production:** EM waves are produced by **accelerating (oscillating) electric charges**. An oscillating charge produces a time-varying E⃗ field; by Ampere–Maxwell law this creates a time-varying B⃗ field, which by Faraday's law creates a time-varying E⃗ field. These mutually perpendicular, self-sustaining fields detach and propagate outward at the oscillation frequency ν.\n**(b) Diagram (+z direction):** Draw horizontal +z axis (propagation). Draw **E⃗ = E₀ sin(kz − ωt) î** in the x–z plane and **B⃗ = B₀ sin(kz − ωt) ĵ** in the y–z plane, strictly in phase (coincident crests, troughs and zeros; î × ĵ = k̂).",
    [
      "(a) Explain accelerating charge → mutually regenerating E⃗ ↔ B⃗ (ν_wave = ν_charge).",
      "(b) Sketch +z wave with E⃗ along ±x, B⃗ along ±y, peaks aligned.",
    ],
    "î × ĵ = k̂ ⇒ E along x, B along y for +z wave.",
    "(a) Accelerating charge se mutually regenerating E⃗↔B⃗ bante hain. (b) +z wave ke liye E⃗ x-axis aur B⃗ y-axis par draw karo (in phase).",
    {
      ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)",
      img: "c12-phy-ch08-em-wave-z-exby",
      alt: "Plane EM wave propagating along +z with E along x and B along y",
    }
  ),

  // Q160 [2016] — 3M SA (diagram)
  sub(
    160, 3, 2016, "Easy", T_DISP, S_AMPERE_MAX,
    "(i) Identify the part of the electromagnetic spectrum which is:\n(a) suitable for radar system used in aircraft navigation,\n(b) produced by bombarding a metal target by high speed electrons.\n(ii) Why does a galvanometer show a momentary deflection at the time of charging or discharging a capacitor? Write the necessary expression to explain this observation.",
    "(i)(a) Microwaves; (b) X-rays.\n(ii) Current flows only transiently while charge q changes on the plates; continuity across the gap is maintained by displacement current I_d = ε₀ dΦ_E/dt = dq/dt = I_c. Once charging/discharging finishes, dΦ_E/dt = 0 and deflection vanishes.",
    [
      "Answer both (i)(a),(b) names and (ii) transient explanation + I_d expression.",
    ],
    "**(i)(a)** Aircraft-navigation radar → **Microwaves** (narrow directional beams, strong metal reflection).\n**(i)(b)** High-speed electrons striking a metal target → **X-rays** (rapid deceleration + inner-shell transitions).\n**(ii)** During charging or discharging, charge q on the capacitor plates changes only for a brief transient interval, creating a temporary conduction current I_c = dq/dt in the wires (and hence a **momentary deflection** on the galvanometer). Inside the gap, changing electric flux Φ_E = q/ε₀ produces an equal **displacement current I_d = ε₀ (dΦ_E/dt) = dq/dt = I_c**, keeping total current continuous until dΦ_E/dt becomes 0.",
    [
      "(i)(a) Radar → Microwaves; (b) Metal target + fast e⁻ → X-rays.",
      "(ii) Transient charging/discharging gives momentary current.",
      "Write I_d = ε₀ (dΦ_E/dt) = dq/dt = I_c.",
    ],
    "Transient current = momentary kick; I_d = ε₀ dΦ_E/dt = I_c.",
    "(i)(a) Microwaves, (b) X-rays. (ii) Charge/discharge short time ke liye hota hai so momentary deflection milta hai; I_d = ε₀ dΦ_E/dt = I_c.",
    {
      ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.2 & 8.4)",
      img: "c12-phy-ch08-capacitor-id",
      alt: "Capacitor charging and displacement current continuity",
    }
  ),

  // Q161 [2016] — 3M SA (diagram)
  sub(
    161, 3, 2016, "Easy", T_EMW, S_SOURCES,
    "How are electromagnetic waves produced? What is the source of energy of these waves? Write mathematical expressions for electric and magnetic fields of an electromagnetic wave propagating along the z-axis. Write any two important properties of electromagnetic waves.",
    "Produced by accelerating/oscillating charges; energy comes from the oscillating charges (external oscillator/driver). Along +z: E⃗ = E₀ sin(kz − ωt) î, B⃗ = B₀ sin(kz − ωt) ĵ. Properties: (1) Transverse (E⃗ ⊥ B⃗ ⊥ k⃗), (2) Travel in vacuum at c = 1/√(μ₀ε₀) = 3 × 10⁸ m s⁻¹.",
    [
      "4 crisp parts: production + energy source + vector equations along z + 2 properties.",
    ],
    "• **Production:** Accelerating (oscillating) electric charges generate mutually regenerating time-varying E⃗ and B⃗ fields (via Ampere–Maxwell & Faraday laws) propagating outward at frequency ν_wave = ν_charge.\n• **Source of energy:** Kinetic energy of the oscillating charges, supplied continuously by the external driving source (battery / AC generator / LC oscillator).\n• **Field expressions (+z-axis):**\n  **E⃗ = E₀ sin(kz − ωt) î**\n  **B⃗ = B₀ sin(kz − ωt) ĵ**\n  (where k = 2π/λ, ω = 2πν, and î × ĵ = k̂).\n• **Two properties:**\n  1. Transverse nature: E⃗, B⃗ and propagation direction are mutually perpendicular and in phase.\n  2. Require no material medium; travel in vacuum at c = 1/√(μ₀ε₀) = 3 × 10⁸ m s⁻¹.",
    [
      "Production: accelerating charge → E⃗ ↔ B⃗.",
      "Energy source: kinetic energy of oscillating charges (external source).",
      "Equations along +z: E⃗ = E₀ sin(kz−ωt) î; B⃗ = B₀ sin(kz−ωt) ĵ.",
      "Two properties: transverse + speed c in vacuum.",
    ],
    "4 checklist marks: production, energy source, E⃗/B⃗ equations, 2 properties!",
    "Accelerating charge se wave, external oscillator se energy. +z equations: E⃗ = E₀ sin(kz−ωt) î, B⃗ = B₀ sin(kz−ωt) ĵ.",
    {
      ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)",
      img: "c12-phy-ch08-em-wave-z-exby",
      alt: "EM wave propagating along +z with E along x and B along y",
    }
  ),

  // Q162 [2015] — 3M SA (diagram)
  sub(
    162, 3, 2015, "Easy", T_EMW, S_GEOM,
    "How are electromagnetic waves produced? What is the source of energy of these waves?\nDraw a schematic sketch of the electromagnetic waves propagating along the +x-axis. Indicate the directions of the electric and magnetic fields. Write the relation between the velocity of propagation and the magnitudes of electric and magnetic fields.",
    "Produced by accelerating/oscillating charges; energy comes from the oscillating charges (external source). Along +x: E⃗ along ±y (ĵ, x–y plane), B⃗ along ±z (k̂, x–z plane), in phase (see diagram). Velocity relation: c = E₀ / B₀ = 1 / √(μ₀ε₀) = 3 × 10⁸ m s⁻¹ (in medium v = E₀/B₀).",
    [
      "Check all 4 items: production, energy source, +x sketch, and c = E₀/B₀!",
    ],
    "• **Production:** Accelerating/oscillating charges create mutually regenerating time-varying E⃗ and B⃗ fields radiating at the oscillation frequency.\n• **Source of energy:** Kinetic energy of the oscillating charges, supplied by the external driving source.\n• **Schematic sketch (+x-axis):** Draw horizontal +x axis (propagation). Draw **E⃗** vertically in the x–y plane (along ±y) and **B⃗** horizontally in the x–z plane (along ±z), strictly in phase (coincident crests/zeros; ĵ × k̂ = î).\n• **Velocity relation:** **c = E₀ / B₀ = 1 / √(μ₀ε₀) = 3 × 10⁸ m s⁻¹** in vacuum (v = E₀/B₀ in a medium).",
    [
      "Accelerating charge + external source energy.",
      "Sketch +x wave (E⃗ in x–y plane, B⃗ in x–z plane, peaks aligned).",
      "Write c = E₀/B₀ = 1/√(μ₀ε₀).",
    ],
    "Keep E and B peaks aligned; write c = E₀/B₀!",
    "Accelerating charge se wave, external source se energy. +x wave: E⃗ y par, B⃗ z par; speed relation c = E₀/B₀.",
    {
      ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)",
      img: "c12-phy-ch08-em-wave-x",
      alt: "Schematic of EM wave along +x with E along y and B along z",
    }
  ),

  // Q163 [2015] — 3M SA
  sub(
    163, 3, 2015, "Easy", T_SPEC, S_MIXED_SPEC,
    "Name the parts of the electromagnetic spectrum which is:\n(a) suitable for radar systems used in aircraft navigation.\n(b) used to treat muscular strain.\n(c) used as a diagnostic tool in medicine.\nWrite in brief, how these waves can be produced.",
    "(a) Microwaves — produced by klystrons, magnetrons or Gunn diodes.\n(b) Infrared (IR) waves — produced by hot bodies and vibrating atoms/molecules (IR lamps/LEDs).\n(c) X-rays — produced by bombarding a heavy metal target (e.g., tungsten) with high-energy electrons.",
    [
      "Give BOTH the name AND brief production method for all three!",
    ],
    "• **(a) Radar systems (aircraft navigation):** **Microwaves** — produced by special vacuum-tube/solid-state oscillators such as **klystrons, magnetrons, and Gunn diodes**.\n• **(b) Treating muscular strain:** **Infrared (IR) waves** — produced by **hot bodies and thermal vibrations/rotations of atoms and molecules** (e.g., heated filaments, IR lamps, IR LEDs).\n• **(c) Diagnostic tool in medicine:** **X-rays** — produced in an X-ray tube by **bombarding a heavy metal target (such as tungsten) with fast-moving high-energy electrons** (sudden deceleration + inner-shell transitions).",
    [
      "(a) Radar → Microwaves (klystron/magnetron/Gunn diode).",
      "(b) Muscular strain → IR (hot bodies / molecular vibrations).",
      "(c) Medical diagnosis → X-rays (fast e⁻ striking tungsten target).",
    ],
    "MW = magnetron; IR = hot bodies; X-ray = fast e⁻ on metal!",
    "(a) Microwaves (klystron/magnetron), (b) IR (hot bodies/molecules), (c) X-rays (tungsten target par fast electrons).",
    { ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q164 [2014] — 3M SA
  sub(
    164, 3, 2014, "Easy", T_SPEC, S_MIXED_SPEC,
    "Answer the following:\n(a) Name the em waves which are suitable for radar systems used in aircraft navigation. Write the range of frequency of these waves.\n(b) If the earth did not have atmosphere, would its average surface temperature be higher or lower than what it is now? Explain.\n(c) An em wave exerts pressure on the surface on which it is incident. Justify.",
    "(a) Microwaves (~10⁹ Hz to 3 × 10¹¹ Hz).\n(b) Lower — without greenhouse gases (CO₂, H₂O vapour), infrared radiation re-emitted by Earth would escape into space instead of being trapped.\n(c) EM waves carry linear momentum (p = U/c; momentum density u/c). Upon absorption/reflection, momentum transfer per unit time produces force, and force per unit area is radiation pressure.",
    [
      "Part (b) is a classic NCERT Exercise Q8.12! Mention the greenhouse effect.",
    ],
    "**(a)** Aircraft-navigation radar uses **microwaves**, frequency range **~10⁹ Hz to 3 × 10¹¹ Hz** (1 GHz to 300 GHz).\n**(b)** **Lower.** Earth's atmosphere contains greenhouse gases (water vapour, CO₂, CH₄) that trap the **infrared radiation** re-emitted by the warm Earth (greenhouse effect). Without an atmosphere, this heat would radiate straight out to space, making Earth's average surface temperature much lower (chilly).\n**(c)** An EM wave carries **linear momentum** (momentum density u/c; total p = U/c on absorption). When incident on a surface and absorbed or reflected, momentum is transferred to the surface. By Newton's second law, rate of change of momentum is force; force per unit area is **radiation pressure**.",
    [
      "(a) Radar → Microwaves (~10⁹–3×10¹¹ Hz).",
      "(b) Lower — loss of greenhouse effect trapping IR rays.",
      "(c) Momentum transfer (p = U/c) ⇒ force (dp/dt) ⇒ radiation pressure.",
    ],
    "No atmosphere = no greenhouse effect = LOWER temperature!",
    "(a) Microwaves (10⁹–3×10¹¹ Hz). (b) LOWER — greenhouse gases ke bina IR heat space mein nikal jayegi. (c) Momentum transfer (p = U/c) se force aur radiation pressure lagta hai.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3 & 8.4)" }
  ),

  // Q165 [2014] — 3M SA
  sub(
    165, 3, 2014, "Easy", T_SPEC, S_MIXED_SPEC,
    "Answer the following:\n(a) Name the em waves which are used for the treatment of certain forms of cancer. Write their frequency range.\n(b) Thin ozone layer on top of stratosphere is crucial for human survival. Why?\n(c) Why is the amount of the momentum transferred by the em waves incident on the surface so small?",
    "(a) Gamma rays (> 3 × 10¹⁹ Hz, up to ~10²² Hz).\n(b) Ozone absorbs harmful solar UV-B & UV-C rays, preventing skin cancer, cataracts and DNA damage.\n(c) Momentum p = U/c is divided by the huge speed of light c = 3 × 10⁸ m s⁻¹, making p extremely small.",
    [
      "For (c), explicitly write p = U/c and point to c = 3 × 10⁸ m/s in the denominator!",
    ],
    "**(a)** Treatment of certain cancers (radiotherapy) uses **gamma rays** (frequency range **~3 × 10¹⁹ Hz to 10²² Hz** and above; λ < 10⁻¹² m).\n**(b)** The thin stratospheric **ozone (O₃) layer** absorbs nearly all harmful solar **UV** radiation (UV-B & UV-C), protecting humans, plants and aquatic life from DNA damage, skin cancer and cataracts.\n**(c)** Momentum transferred on absorption is **p = U/c**. Because the speed of light **c = 3 × 10⁸ m s⁻¹** is extraordinarily large, dividing energy U by c yields a minuscule momentum (so radiation pressure is negligible in everyday life).",
    [
      "(a) Cancer therapy → Gamma rays (> 3 × 10¹⁹ Hz).",
      "(b) Ozone shields harmful solar UV radiation.",
      "(c) p = U/c is tiny because c = 3 × 10⁸ m s⁻¹ is huge.",
    ],
    "Tiny momentum reason: denominator c = 3 × 10⁸ m/s!",
    "(a) Cancer radiotherapy: Gamma rays (>3×10¹⁹ Hz). (b) Ozone UV rokti hai. (c) p = U/c mein denominator c (3×10⁸) bahut bada hota hai, so momentum bahut chhota hota hai.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3 & 8.4)" }
  ),

  // Q166 [2014] — 3M SA
  sub(
    166, 3, 2014, "Easy", T_SPEC, S_MIXED_SPEC,
    "Answer the following questions:\n(a) Name the em waves which are produced during radioactive decay of a nucleus. Write their frequency range.\n(b) Welders wear special glass goggles while working. Why? Explain.\n(c) Why are infrared waves often called as heat waves? Give their one application.",
    "(a) Gamma rays (> 3 × 10¹⁹ Hz, up to ~10²² Hz).\n(b) Welding arcs emit intense harmful UV radiation (causing 'welder's flash'/cataracts) plus bright visible light; special glass absorbs UV.\n(c) Water molecules in most materials strongly absorb IR, raising molecular kinetic energy and temperature. Application: physiotherapy / TV remotes / thermal imaging.",
    [
      "Clean 3-part board question combining gamma, UV and IR!",
    ],
    "**(a)** Produced during radioactive decay of a nucleus: **Gamma rays** — frequency range **~3 × 10¹⁹ Hz to ~10²² Hz** (λ < 10⁻¹² m).\n**(b)** Electric welding arcs emit abundant harmful **ultraviolet (UV) radiation** (alongside bright visible and some IR light). Direct UV exposure damages the cornea ('welder's flash' / photokeratitis) and may lead to cataracts; special filter glass absorbs harmful UV to protect the eyes.\n**(c)** **Infrared (IR) waves** are called **heat waves** because water molecules and most substances readily absorb IR, increasing molecular vibrational kinetic energy and raising temperature. *One application:* Thermal imaging / night-vision cameras (or physiotherapy / TV remotes).",
    [
      "(a) Nuclear decay → Gamma rays (> 3×10¹⁹ Hz).",
      "(b) Welding glass blocks harmful UV from arc.",
      "(c) IR absorbed by water molecules → heats up + 1 application.",
    ],
    "Classic trio: γ (nucleus), UV (welding), IR (heat waves).",
    "(a) Gamma rays (>3×10¹⁹ Hz), (b) Glass mask harmful UV rokta hai, (c) IR paani absorb karke heat karta hai (use: thermal imaging / physiotherapy).",
    { ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q167 [2011] — 3M SA (Legacy: Communication Systems + FIXED missing sin in AM formula + diagram)
  sub(
    167, 3, 2011, "Medium", T_LEGACY, S_MOD,
    "Write briefly any two factors which demonstrate the need for modulating a signal.\nDraw a suitable diagram to show amplitude modulation using a sinusoidal signal as the modulating signal.",
    "Two factors: (1) Practical antenna height (L ≥ λ/4 requires km-tall antennas for low-frequency audio unless modulated onto a high-frequency carrier); (2) Effective power radiated by antenna (P ∝ (l/λ)², very small for large λ). AM wave: c_m(t) = (A_c + A_m sin ω_m t) sin ω_c t (see diagram).",
    [
      "Legacy syllabus (Communication Systems). Sketch 3 stacked waves: low-frequency message, constant high-frequency carrier, and AM wave inside dashed envelope!",
    ],
    "**Two factors demonstrating the need for modulation:**\n1. **Size of antenna/aerial:** Efficient radiation requires antenna height at least ~λ/4. Audio signals (20 Hz–20 kHz) have huge wavelengths (e.g., 15 km for 20 kHz), needing impractically tall antennas. Shifting to a high-frequency carrier shrinks λ to practical metre sizes.\n2. **Effective power radiated:** Power radiated by an antenna of length l scales as **(l/λ)²**. For low-frequency (large λ) baseband signals, radiated power is poor; high-frequency modulation increases power dramatically (and also prevents mixing of multiple channels).\n\n**Amplitude Modulation (AM) wave equation** *(corrected from source PDF OCR)*:\nFor message m(t) = A_m sin ω_m t and carrier c(t) = A_c sin ω_c t:\n**c_m(t) = (A_c + A_m sin ω_m t) sin ω_c t** *(equivalently with cos if using cosine carrier)*.\nSee attached diagram showing message, carrier, and amplitude-modulated waveform with dashed envelope.",
    [
      "Factor 1: Antenna size (h ≥ λ/4 — km-tall for unmodulated audio).",
      "Factor 2: Effective radiated power P ∝ (l/λ)² (poor at large λ).",
      "Sketch stacked Message m(t), Carrier c(t), and AM wave c_m(t) with envelope.",
    ],
    "Corrected formula: c_m(t) = (A_c + A_m sin ω_m t) sin ω_c t (PDF dropped 'sin'!).",
    "Legacy Ch. 15: Modulation chahiye (1) practical antenna height (λ/4) aur (2) high radiated power ((l/λ)²) ke liye. Exact formula: c_m(t) = (A_c + A_m sin ω_m t) sin ω_c t.",
    {
      ncertRef: "Pre-rationalised NCERT Class 12 Physics (Communication Systems — Legacy)",
      img: "c12-phy-ch08-q167-am-wave",
      alt: "Amplitude modulation showing message wave, carrier wave, and AM modulated envelope",
    }
  ),

  // Q168 [2011 • Set 55-1-1] — 3M SA (Legacy: Communication Systems + diagram)
  sub(
    168, 3, 2011, "Easy", T_LEGACY, S_PROP,
    "Draw a schematic diagram showing the (i) ground wave (ii) sky wave and (iii) space wave propagation modes for em waves.\nWrite the frequency range for each of the following:\n(i) Standard AM broadcast\n(ii) Television\n(iii) Satellite communication",
    "See diagram for ground wave (along Earth's surface), sky wave (reflected by ionosphere), and space wave (line-of-sight). Frequencies: (i) AM broadcast: 540–1600 kHz; (ii) Television: 54–890 MHz; (iii) Satellite: uplink ~5.925–6.425 GHz, downlink ~3.7–4.2 GHz.",
    [
      "Legacy syllabus (Communication Systems). Label Earth surface, Ionosphere, Tx, Rx₁, Rx₂ and all three wave paths!",
    ],
    "**Propagation Modes (see diagram):**\n• **(i) Ground wave:** Glides along the curved surface of Earth from Tx to Rx (low/medium frequencies).\n• **(ii) Sky wave:** Sent upward from Tx to the **ionosphere** and reflected back to a distant Rx beyond the horizon (3–30 MHz).\n• **(iii) Space wave (LOS):** Travels straight along line-of-sight directly from tall Tx tower to tall Rx tower (VHF/UHF/microwaves).\n\n**Standard Frequency Ranges:**\n• **(i) Standard AM broadcast:** **540 kHz to 1600 kHz** (medium frequency).\n• **(ii) Television:** **54 MHz to 890 MHz** (VHF & UHF).\n• **(iii) Satellite communication:** **5.925 GHz to 6.425 GHz** (uplink) and **3.7 GHz to 4.2 GHz** (downlink).",
    [
      "Sketch Earth curve, Ionosphere, Tx/Rx towers with labelled ground, sky & space wave paths.",
      "(i) AM: 540–1600 kHz; (ii) TV: 54–890 MHz; (iii) Satellite: 5.925–6.425 GHz uplink / 3.7–4.2 GHz downlink.",
    ],
    "AM (kHz), TV (MHz), Satellite (GHz)!",
    "Legacy Ch. 15: Ground (Earth surface), Sky (ionosphere), Space (straight LOS). Ranges: AM 540–1600 kHz, TV 54–890 MHz, Satellite ~3.7–6.4 GHz.",
    {
      set: "55-1-1",
      ncertRef: "Pre-rationalised NCERT Class 12 Physics (Communication Systems — Legacy)",
      img: "c12-phy-ch08-q168-prop-modes",
      alt: "Ground wave, sky wave reflecting from ionosphere, and space wave line-of-sight diagram",
    }
  ),

  // Q169 [2007] — 3M SA
  sub(
    169, 3, 2007, "Easy", T_EMW, S_GEOM,
    "Write four characteristics of electromagnetic waves. Give two uses each of (i) Radio-waves (ii) Micro-waves.",
    "Characteristics: (1) Transverse (E⃗ ⊥ B⃗ ⊥ k⃗, in phase); (2) Need no material medium; (3) Vacuum speed c = 1/√(μ₀ε₀) = 3 × 10⁸ m s⁻¹; (4) E₀/B₀ = c (carry energy & momentum, uncharged). Uses: (i) Radio waves — AM/FM & TV broadcasting, mobile/cellular communication; (ii) Microwaves — RADAR navigation, microwave ovens / satellite links.",
    [
      "Write 4 crisp properties + 2 distinct uses each for radio waves and microwaves.",
    ],
    "**Four characteristics of EM waves:**\n1. **Transverse nature:** E⃗, B⃗ and propagation direction are mutually perpendicular and oscillate in phase.\n2. **No medium required:** Can propagate through empty space (vacuum).\n3. **Constant speed in vacuum:** All travel at c = 1/√(μ₀ε₀) = 3 × 10⁸ m s⁻¹.\n4. **Field ratio & energy:** E₀/B₀ = c; they carry energy and momentum (p = U/c) and are undeflected by E⃗ or B⃗ fields.\n\n**Uses:**\n• **(i) Radio waves:** (1) Radio (AM/FM) and TV broadcasting. (2) Mobile/cellular communication.\n• **(ii) Microwaves:** (1) RADAR systems for aircraft navigation/speed detection. (2) Microwave ovens for cooking (and satellite communication).",
    [
      "List 4 properties (transverse, vacuum propagation, c = 1/√(μ₀ε₀), E₀/B₀ = c / momentum).",
      "(i) Radio: broadcasting + mobile comms.",
      "(ii) Microwaves: RADAR + microwave ovens.",
    ],
    "Classic high-scoring 3-marker — zero tricky maths!",
    "4 properties: transverse, no medium, speed c, E₀/B₀ = c. Radio: broadcasting/mobile. Microwaves: RADAR/oven.",
    { ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3 & 8.4)" }
  ),

  // Q170 [2007] — 3M SA
  sub(
    170, 3, 2007, "Easy", T_SPEC, S_MIXED_SPEC,
    "Name the following constituent radiations of electromagnetic spectrum which:\n(i) produce intense heating effect.\n(ii) is absorbed by the ozone layer in the atmosphere.\n(iii) is used for studying crystal structure.\nWrite one more application for each of these radiations.",
    "(i) Infrared (IR) rays — thermal imaging / TV remote controls / physiotherapy;\n(ii) Ultraviolet (UV) rays — water purification / sterilisation / detecting forged notes;\n(iii) X-rays — medical radiography (bone fractures) / detecting flaws in metals.",
    [
      "Remember to add 'ONE MORE application' distinct from the prompt clue!",
    ],
    "• **(i) Intense heating effect:** **Infrared (IR) rays**.\n  *One more application:* Thermal imaging / night-vision cameras (or TV remote controls / physiotherapy).\n• **(ii) Absorbed by ozone layer:** **Ultraviolet (UV) rays**.\n  *One more application:* Sterilising drinking water & surgical tools (or detecting forged banknotes via fluorescence).\n• **(iii) Studying crystal structure:** **X-rays** (X-ray diffraction).\n  *One more application:* Medical radiography to examine bone fractures / CT scans (or detecting cracks in metal castings).",
    [
      "(i) Heating → IR (+ 1 more use: remote/thermal imaging).",
      "(ii) Ozone-absorbed → UV (+ 1 more use: water purification).",
      "(iii) Crystal structure → X-rays (+ 1 more use: bone radiography).",
    ],
    "Never repeat the clue as the extra application!",
    "(i) Infrared (thermal imaging/remote), (ii) UV (water purifier/sterilisation), (iii) X-rays (bone radiography).",
    { ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q171 [2006] — 3M SA (diagram: Hertz's experimental setup)
  sub(
    171, 3, 2006, "Medium", T_EMW, S_SOURCES,
    "Draw a labelled diagram of Hertz's experimental set-up to produce electromagnetic waves. Explain the generation of electromagnetic waves using this set-up.",
    "Hertz (1887) used two metal plates P₁, P₂ wired to small spheres S₁, S₂ across a spark gap connected to an induction coil (high-frequency LC oscillator, ν = 1/(2π√LC)). Sparks ionise the air gap, oscillating charges accelerate back & forth radiating EM waves that induce a spark across a nearby unpowered receiver loop. See diagram.",
    [
      "Must label: metal plates P₁/P₂ (capacitance C), spark gap (S₁, S₂), induction coil, radiated EM waves, and receiver loop!",
    ],
    "**Apparatus (see labelled diagram):**\n• **Transmitter (oscillator):** Two large metal plates P₁, P₂ (capacitance C) each joined by a conducting rod (inductance L) to small brass spheres S₁, S₂ separated by a narrow air **spark gap**. The secondary of an **induction coil** supplies a very high alternating voltage across S₁–S₂.\n• **Detector (receiver):** A separate circular copper wire **loop** with tiny spheres leaving a narrow gap, placed a short distance away with no wired connection.\n\n**Generation & Detection of EM waves:**\n1. High voltage from the induction coil ionises air in the spark gap, producing sparks.\n2. The plates (C) and connecting wires (L) behave as a **high-frequency LC oscillator**, driving charge back and forth at natural frequency **ν = 1/(2π√LC)** (a few hundred MHz, λ ~ a few metres).\n3. These oscillating charges undergo continuous acceleration, generating mutually perpendicular, regenerating time-varying **E⃗ and B⃗ fields** that radiate outward as EM waves.\n4. Reaching the receiver loop, the oscillating fields induce an EMF and produce a spark across the detector gap, experimentally confirming Maxwell's prediction.",
    [
      "Sketch & label: plates P₁/P₂, spheres S₁/S₂, spark gap, induction coil, radiated waves, receiver loop.",
      "Explain LC oscillation at ν = 1/(2π√LC) ⇒ accelerating charges radiate EM waves.",
      "Explain detection via induced spark in separate receiver loop.",
    ],
    "LC oscillator ν = 1/(2π√LC) → accelerating charge → spark in receiver loop!",
    "Plates (C) + wires (L) induction coil ke saath LC oscillator banate hain (ν = 1/2π√LC). Accelerating charge EM wave radiate karta hai jo receiver loop mein spark banati hai.",
    {
      ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)",
      img: "c12-phy-ch08-q171-hertz-exp",
      alt: "Labelled diagram of Hertz's 1887 spark-gap LC oscillator and receiver loop",
    }
  ),
];
