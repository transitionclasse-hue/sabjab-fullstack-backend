import {
  mcq,
  AR_OPTS,
  T_DISP,
  T_EMW,
  T_SPEC,
  S_ID_CONCEPT,
  S_SOURCES,
  S_SPEED,
  S_GEOM,
  S_ORDER,
  S_RADIO_MW,
  S_IR,
  S_UV,
  S_X_GAMMA,
} from "./helpers.js";

export const PART1 = [
  // Q1 [2026 • Set 55-1-1]
  mcq(
    1, 2026, "Easy", T_EMW, S_SPEED,
    "An electromagnetic wave passes from vacuum into a dielectric medium with relative electrical permittivity (3/2) and relative magnetic permeability (8/3). Then, its:",
    [
      "wavelength is doubled and frequency remains unchanged.",
      "wavelength is doubled and frequency is halved.",
      "wavelength is halved and frequency remains unchanged.",
      "wavelength and frequency both will remain unchanged.",
    ],
    2,
    "(C) wavelength is halved and frequency remains unchanged.",
    [
      "Frequency depends only on the source of the wave, never on the medium.",
      "Find refractive index n = √(μ_r ε_r) and use λ_med = λ_vac / n.",
    ],
    "When an EM wave enters a medium from vacuum, its frequency ν stays fixed by the source. The refractive index of the medium is n = √(μ_r ε_r) = √((8/3) × (3/2)) = √4 = 2. Hence wave speed becomes v = c/n = c/2, and wavelength becomes λ_med = v/ν = λ_vac/n = λ_vac/2 (halved).",
    [
      "Compute n = √(μ_r ε_r) = √((8/3)(3/2)) = √4 = 2.",
      "Speed in medium: v = c/n = c/2.",
      "Frequency is source-determined ⇒ unchanged; λ_med = λ_vac/n = λ_vac/2.",
    ],
    "n = √((3/2)(8/3)) = √4 = 2 ⇒ λ halved, ν unchanged → (C).",
    "Medium change hone par frequency kabhi change nahi hoti. n = √(μ_r ε_r) = √4 = 2, isliye wavelength half ho jayegi → (C).",
    { set: "55-1-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q2 [2026 • Set 55-1-1]
  mcq(
    2, 2026, "Easy", T_SPEC, S_X_GAMMA,
    "Electromagnetic waves used in a diagnostic tool in medicine have a wavelength range:",
    ["1 nm to 10⁻³ nm", "400 nm to 1 nm", "1 mm to 700 nm", "0.1 m to 1 mm"],
    0,
    "(A) 1 nm to 10⁻³ nm",
    [
      "Diagnostic medical imaging of bones uses X-rays.",
      "Recall NCERT Table 8.1 wavelength bounds for X-rays.",
    ],
    "Medical diagnostic imaging (radiography / CT scans) uses X-rays, which span approximately 1 nm down to 10⁻³ nm (10⁻⁹ m to 10⁻¹² m). Option (B) is UV, (C) is infrared, and (D) is microwaves.",
    [
      "Diagnostic tool in medicine = X-rays.",
      "NCERT X-ray wavelength range: 1 nm to 10⁻³ nm (10⁻⁹ m to 10⁻¹² m).",
      "Match with options ⇒ Option (A).",
    ],
    "X-rays = 1 nm to 10⁻³ nm → (A).",
    "Bone X-ray diagnostics mein X-rays use hoti hain jinki wavelength 1 nm se 10⁻³ nm hoti hai → (A).",
    { set: "55-1-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q3 [2026 • Set 55-1-2]
  mcq(
    3, 2026, "Easy", T_SPEC, S_UV,
    "Electromagnetic waves used for purification of water are:",
    ["X-rays", "Ultraviolet rays", "Infrared rays", "Ultrasonic rays"],
    1,
    "(B) Ultraviolet rays",
    [
      "Water purifiers use germicidal lamps that destroy microbial DNA.",
      "Note that ultrasonic waves are sound waves, not EM waves.",
    ],
    "Short-wavelength ultraviolet (UV-C, ~254 nm) rays kill bacteria and viruses in water purifiers by damaging their DNA/RNA. X-rays are used in medical imaging, infrared for heating, and ultrasonic rays are mechanical sound waves (not EM waves).",
    [
      "Exclude ultrasonic rays (mechanical sound waves, not EM).",
      "Identify germicidal EM band used in UV water purifiers: Ultraviolet (UV) rays.",
      "Correct option: (B).",
    ],
    "Water purifier / germ killer = UV rays → (B).",
    "Water purifier mein germs maarne ke liye UV rays use hoti hain; ultrasonic sound wave hai, EM nahi → (B).",
    { set: "55-1-2", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q4 [2026 • Set 55-1-3]
  mcq(
    4, 2026, "Easy", T_SPEC, S_UV,
    "Welders wear special glass goggles or face masks with glass windows to protect their eyes from:",
    ["Infrared rays", "Ultraviolet rays", "X-rays", "Microwaves"],
    1,
    "(B) Ultraviolet rays",
    [
      "Welding arcs emit large amounts of a high-energy radiation absorbed by glass.",
      "That radiation causes photokeratitis ('welder's flash').",
    ],
    "Electric welding arcs emit intense ultraviolet (UV) radiation along with bright visible and some IR light. Ordinary glass absorbs UV rays strongly, so welders wear special glass goggles/masks primarily to protect their eyes from harmful UV rays.",
    [
      "Welding arcs produce large amounts of harmful UV rays.",
      "Special glass absorbs UV radiation to prevent corneal damage ('welder's flash').",
      "Correct option: (B).",
    ],
    "Welding goggles always protect against UV rays → (B).",
    "Welding arc se intense UV radiation nikalta hai jo aankhon ko damage kar sakta hai → (B).",
    { set: "55-1-3", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q5 [2026 • Set 55-2-1]
  mcq(
    5, 2026, "Easy", T_EMW, S_GEOM,
    "An electromagnetic wave is propagating along x-axis. At any instant, the phase difference (in radian) between the electric field (E⃗) and the magnetic field (B⃗) associated with the wave is:",
    ["zero", "π/4", "π/2", "π"],
    0,
    "(A) zero",
    [
      "Do not confuse perpendicular spatial direction (90°) with phase difference.",
      "Write E⃗ = E₀ sin(kx − ωt) ĵ and B⃗ = B₀ sin(kx − ωt) k̂ and compare phases.",
    ],
    "In a plane EM wave, E⃗ and B⃗ carry the exact same phase factor (kx − ωt), reaching their maxima, zeros, and minima simultaneously. Thus their phase difference is Δφ = 0. They are perpendicular in space (90°), not out of phase in time.",
    [
      "E⃗ = E₀ sin(kx − ωt) ĵ and B⃗ = B₀ sin(kx − ωt) k̂.",
      "Phase difference Δφ = (kx − ωt) − (kx − ωt) = 0.",
      "Correct option: (A) zero.",
    ],
    "Direction angle = 90°, Phase difference = 0° → (A).",
    "E⃗ aur B⃗ space mein 90° par hote hain, par saath-saath peak aur zero hote hain — phase difference zero hai → (A).",
    { set: "55-2-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q6 [2026 • Set 55-2-2]
  mcq(
    6, 2026, "Medium", T_EMW, S_SPEED,
    "The expressions of magnetic fields associated with four electromagnetic waves are given below:\nI. B₁ = (4 × 10⁻⁷ T) sin[0.7 × 10³ x + 1.4 × 10¹¹ t]\nII. B₂ = (2 × 10⁻⁷ T) sin[0.6 × 10³ x + 1.5 × 10¹¹ t]\nIII. B₃ = (3 × 10⁻⁶ T) sin[0.5 × 10³ x + 1.5 × 10¹¹ t]\nIV. B₄ = (5 × 10⁻⁷ T) sin[0.2 × 10⁴ x + 4.8 × 10¹¹ t]\nWhich wave is travelling in free space?",
    ["I", "II", "III", "IV"],
    2,
    "(C) III",
    [
      "In free space, wave speed v = ω/k must equal c = 3 × 10⁸ m/s.",
      "Read ω as the coefficient of t and k as the coefficient of x.",
    ],
    "Comparing with sin(kx + ωt), phase speed is v = ω/k:\n• Wave I: v₁ = (1.4 × 10¹¹)/(0.7 × 10³) = 2.0 × 10⁸ m/s\n• Wave II: v₂ = (1.5 × 10¹¹)/(0.6 × 10³) = 2.5 × 10⁸ m/s\n• Wave III: v₃ = (1.5 × 10¹¹)/(0.5 × 10³) = 3.0 × 10⁸ m/s = c\n• Wave IV: v₄ = (4.8 × 10¹¹)/(0.2 × 10⁴) = 2.4 × 10⁸ m/s\nOnly Wave III travels at c = 3 × 10⁸ m/s, so it propagates in free space.",
    [
      "v = ω/k (coeff. of t ÷ coeff. of x).",
      "Wave I: 2.0×10⁸; II: 2.5×10⁸; III: 3.0×10⁸; IV: 2.4×10⁸ m/s.",
      "Free space requires v = c = 3.0×10⁸ m/s ⇒ Wave III → (C).",
    ],
    "Check ω/k = 3×10⁸: 1.5/0.5 = 3 ⇒ Wave III → (C).",
    "Free space ke liye ω/k = 3×10⁸ m/s hona chahiye. Sirf Wave III mein 1.5×10¹¹ / 500 = 3×10⁸ aata hai → (C).",
    { set: "55-2-2", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q7 [2026 • Set 55-2-3]
  mcq(
    7, 2026, "Easy", T_EMW, S_SPEED,
    "The electric field and the magnetic field components of an electromagnetic wave travelling in vacuum are represented as E = m sin(αz − βt) and B = n sin(αz − βt), where m, n, α and β are constants characterising the wave. Then:",
    ["m/n = α/β", "m/n = β/α", "n/m = β/α", "n/m = αβ"],
    1,
    "(B) m/n = β/α",
    [
      "For an EM wave in vacuum, c = E₀/B₀ = ω/k.",
      "Identify E₀ = m, B₀ = n, k = α (with z), and ω = β (with t).",
    ],
    "Comparing E = m sin(αz − βt) and B = n sin(αz − βt) with standard plane-wave forms, amplitudes are E₀ = m and B₀ = n, wavenumber is k = α, and angular frequency is ω = β. Since c = E₀/B₀ = ω/k, we obtain m/n = β/α.",
    [
      "E₀ = m, B₀ = n, k = α, ω = β.",
      "Wave speed relation: c = E₀/B₀ = ω/k.",
      "Substitute ⇒ m/n = β/α → (B).",
    ],
    "E₀/B₀ = ω/k ⇒ m/n = β/α → (B).",
    "c = E₀/B₀ aur c = ω/k dono equal hain. yahan ω = β (t ke saath) aur k = α (z ke saath), so m/n = β/α → (B).",
    { set: "55-2-3", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q8 [2026 • Set 55-3-1]
  mcq(
    8, 2026, "Easy", T_EMW, S_SPEED,
    "A plane electromagnetic wave travels through a medium and the magnetic field associated with it is given by B = 5 × 10⁻⁸ sin(3 × 10¹⁰ t − 150x) T, where x is in metres and t is in seconds. The velocity of the wave is:",
    ["2.0 × 10⁸ m s⁻¹", "4.5 × 10⁷ m s⁻¹", "3.5 × 10⁷ m s⁻¹", "2.5 × 10⁸ m s⁻¹"],
    0,
    "(A) 2.0 × 10⁸ m s⁻¹",
    [
      "Compare sin(3×10¹⁰ t − 150x) with sin(ωt − kx).",
      "Phase speed is v = ω/k.",
    ],
    "From B = 5 × 10⁻⁸ sin(3 × 10¹⁰ t − 150x) T, ω = 3 × 10¹⁰ rad s⁻¹ and k = 150 m⁻¹. The wave speed is v = ω/k = (3 × 10¹⁰)/150 = 2.0 × 10⁸ m s⁻¹ (corresponding to refractive index n = c/v = 1.5).",
    [
      "Read ω = 3 × 10¹⁰ rad s⁻¹ and k = 150 m⁻¹.",
      "Compute v = ω/k = (3 × 10¹⁰)/150.",
      "Result: v = 2.0 × 10⁸ m s⁻¹ → (A).",
    ],
    "v = 3×10¹⁰ / 150 = 2×10⁸ m s⁻¹ → (A).",
    "ω ko t ka coefficient (3×10¹⁰) aur k ko x ka coefficient (150) lo: v = ω/k = 2.0×10⁸ m/s → (A).",
    { set: "55-3-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q9 [2026 • Set 55-4-1]
  mcq(
    9, 2026, "Easy", T_EMW, S_SPEED,
    "The ratio of amplitude of electric field to the amplitude of the magnetic field associated with an electromagnetic wave propagating in glass (n = 1.5) is:",
    ["3 × 10⁸ m s⁻¹", "2 × 10⁸ m s⁻¹", "3.3 × 10⁻⁹ m s⁻¹", "5 × 10⁻⁹ m s⁻¹"],
    1,
    "(B) 2 × 10⁸ m s⁻¹",
    [
      "In any medium, E₀/B₀ equals the wave speed v in that medium, NOT c.",
      "Use v = c/n with n = 1.5.",
    ],
    "For an EM wave propagating in a medium of refractive index n, E₀/B₀ = v = c/n. For glass (n = 1.5): E₀/B₀ = (3 × 10⁸)/1.5 = 2 × 10⁸ m s⁻¹. Option (A) is the vacuum ratio, while (C) and (D) invert the ratio.",
    [
      "In a medium: E₀/B₀ = v = c/n.",
      "Substitute c = 3 × 10⁸ m s⁻¹, n = 1.5.",
      "E₀/B₀ = 2 × 10⁸ m s⁻¹ → (B).",
    ],
    "Glass (n = 1.5): E₀/B₀ = c/1.5 = 2×10⁸ m/s → (B).",
    "Medium ke andar E₀/B₀ vacuum wala c nahi, balki v = c/n hota hai: 3×10⁸ / 1.5 = 2×10⁸ m/s → (B).",
    { set: "55-4-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q10 [2026 • Set 55-5-1]
  mcq(
    10, 2026, "Easy", T_EMW, S_SPEED,
    "The magnetic field in a plane electromagnetic wave travelling in glass (n = 1.5) is given by B_y = (2 × 10⁻⁷ T) sin(αx + 1.5 × 10¹¹ t), where x is in metres and t is in seconds. The value of α is:",
    ["0.5 × 10³ m⁻¹", "6.0 × 10² m⁻¹", "7.5 × 10² m⁻¹", "1.5 × 10³ m⁻¹"],
    2,
    "(C) 7.5 × 10² m⁻¹",
    [
      "First find the wave speed in glass: v = c/n.",
      "Then use α = k = ω/v.",
    ],
    "Speed in glass (n = 1.5): v = c/n = (3 × 10⁸)/1.5 = 2 × 10⁸ m s⁻¹. From B_y, angular frequency ω = 1.5 × 10¹¹ rad s⁻¹. Since v = ω/k = ω/α, α = (1.5 × 10¹¹)/(2 × 10⁸) = 750 m⁻¹ = 7.5 × 10² m⁻¹.",
    [
      "Speed in glass: v = c/n = 3×10⁸ / 1.5 = 2×10⁸ m s⁻¹.",
      "From wave equation: ω = 1.5 × 10¹¹ rad s⁻¹.",
      "Wavenumber α = ω/v = 1.5×10¹¹ / 2×10⁸ = 750 m⁻¹ = 7.5 × 10² m⁻¹ → (C).",
    ],
    "v = 2×10⁸ ⇒ α = 1.5×10¹¹ / 2×10⁸ = 7.5×10² m⁻¹ → (C).",
    "Pehle glass mein speed nikalo v = 3×10⁸ / 1.5 = 2×10⁸. Phir k = ω/v = 750 = 7.5×10² m⁻¹ → (C).",
    { set: "55-5-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q11 [2025 • Set 55-1-1] — FIXED PDF KEY ERROR (B) → (A) based on printed graph labels P (top), R (middle), Q (bottom)
  mcq(
    11, 2025, "Medium", T_SPEC, S_ORDER,
    "The given diagram exhibits the relationship between the wavelength of the electromagnetic waves and the energy of photon associated with them. The three points P, Q and R marked on the diagram may correspond respectively to:",
    [
      "X-rays, microwaves, UV radiation",
      "X-rays, UV radiation, microwaves",
      "UV radiation, microwaves, X-rays",
      "Microwaves, UV radiation, X-rays",
    ],
    0,
    "(A) X-rays, microwaves, UV radiation (graph labels top→bottom are P, R, Q; compilation key B swapped Q & R)",
    [
      "Use E = hc/λ: higher photon energy means shorter wavelength.",
      "Read the exact point labels on the curve carefully: P is at top-left, R is in the middle, and Q is at bottom-right!",
    ],
    "Since photon energy E = hν = hc/λ, energy is inversely proportional to wavelength (E ∝ 1/λ). Reading the printed curve from highest energy (shortest λ) to lowest energy (longest λ): P is top-left → X-rays; R is middle → UV radiation; Q is bottom-right → microwaves. Therefore, the ordered triple (P, Q, R) is (X-rays, microwaves, UV radiation), which matches Option (A). (Note: the source PDF answer key erroneously prints Option (B) by reading the points as P, Q, R instead of P, R, Q as drawn on the graph.)",
    [
      "Use E = hc/λ ⇒ shorter λ corresponds to higher E.",
      "Read points from the printed curve: P (highest E) = X-rays, R (middle E) = UV, Q (lowest E) = microwaves.",
      "List in asked order (P, Q, R): X-rays, microwaves, UV radiation → Option (A).",
    ],
    "Graph order top→bottom is P, R, Q ⇒ (P, Q, R) = (X-ray, microwave, UV) → (A).",
    "Graph ko dhyan se dekho! Upar P (X-rays), beech mein R (UV), aur neeche Q (microwaves) likha hai. Question ne (P, Q, R) poocha hai, isliye (A) sahi hai. PDF key (B) ne Q aur R swap kar diya tha!",
    {
      set: "55-1-1",
      ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)",
      img: "c12-phy-ch08-q11-energy-wavelength",
      alt: "Photon energy E versus wavelength lambda hyperbola showing points P (top-left), R (middle), and Q (bottom-right)",
    }
  ),

  // Q12 [2025 • Set 55-1-2]
  mcq(
    12, 2025, "Easy", T_SPEC, S_ORDER,
    "Which one of the following correctly represents the change in wave characteristics (all in vacuum) from microwaves to X-rays in electromagnetic spectrum?",
    [
      "Speed: Remains same; Wavelength: Decreases; Frequency: Remains same",
      "Speed: Remains same; Wavelength: Decreases; Frequency: Increases",
      "Speed: Increases; Wavelength: Increases; Frequency: Decreases",
      "Speed: Remains same; Wavelength: Increases; Frequency: Remains same",
    ],
    1,
    "(B) Speed: Remains same; Wavelength: Decreases; Frequency: Increases",
    [
      "All EM waves travel at speed c in vacuum.",
      "Compare wavelength and frequency moving from microwaves (~10¹⁰ Hz) to X-rays (~10¹⁸ Hz).",
    ],
    "In vacuum, every EM wave travels at the same constant speed c = 1/√(μ₀ε₀) = 3 × 10⁸ m s⁻¹. Moving from microwaves (~10¹⁰ Hz, λ ~ 1 cm) to X-rays (~10¹⁸ Hz, λ ~ 1 Å), frequency increases while wavelength decreases (since λ = c/ν).",
    [
      "Speed in vacuum: constant = c (remains same).",
      "Frequency: microwaves (~10¹⁰ Hz) → X-rays (~10¹⁸ Hz) (increases).",
      "Wavelength: λ = c/ν decreases → (B).",
    ],
    "Vacuum ⇒ speed same; Microwave→X-ray ⇒ λ ↓, ν ↑ → (B).",
    "Vacuum mein speed hamesha c hi rehti hai. Microwave se X-ray jaane par frequency badhti hai aur wavelength ghatti hai → (B).",
    { set: "55-1-2", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q13 [2025 • Set 55-1-3]
  mcq(
    13, 2025, "Easy", T_SPEC, S_X_GAMMA,
    "X-rays are more harmful to human beings than ultraviolet radiations because X-rays:",
    [
      "have frequency lower than that of ultraviolet radiations.",
      "have wavelength smaller than that of ultraviolet radiations.",
      "move faster than ultraviolet radiations in air.",
      "are mechanical waves but ultraviolet radiations are electromagnetic waves.",
    ],
    1,
    "(B) have wavelength smaller than that of ultraviolet radiations.",
    [
      "Photon energy is E = hc/λ — smaller wavelength gives higher energy.",
      "X-rays (~10 keV photons) ionise atoms much more strongly than UV (~10 eV).",
    ],
    "Biological damage rises with photon energy E = hν = hc/λ. X-rays have much smaller wavelengths (~10⁻¹⁰ m) and higher frequencies than UV rays (~100 nm), giving much higher photon energy (~keV vs ~eV) and deeper ionising penetration. Both are EM waves moving at speed c in air/vacuum.",
    [
      "E = hc/λ ⇒ smaller λ means higher photon energy.",
      "λ_X-ray (~10⁻¹⁰ m) < λ_UV (~10⁻⁷ m) ⇒ E_X-ray ≫ E_UV.",
      "Correct option: (B).",
    ],
    "Smaller λ ⇒ higher energy (E = hc/λ) ⇒ more harmful → (B).",
    "X-rays ki wavelength UV se chhoti hoti hai, isliye unke photons zyada energetic aur harmful hote hain → (B).",
    { set: "55-1-3", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q14 [2025 • Set 55-2-1]
  mcq(
    14, 2025, "Medium", T_SPEC, S_RADIO_MW,
    "Assertion (A): Out of Infrared and radio waves, the radio waves show more diffraction effect.\nReason (R): Radio waves have greater frequency than infrared waves.",
    AR_OPTS,
    2,
    "(C) Assertion (A) is true, but Reason (R) is false.",
    [
      "Diffraction increases with wavelength (longer λ bends more easily around obstacles).",
      "Compare λ and ν for radio waves vs infrared waves.",
    ],
    "Diffraction is pronounced when obstacle size is comparable to wavelength. Radio waves have much longer wavelengths (m to km) than infrared (~10⁻⁶ m), so radio waves diffract much more — Assertion (A) is true. However, since ν = c/λ, radio waves have a LOWER frequency than infrared waves — Reason (R) is false.",
    [
      "A: λ_radio ≫ λ_IR ⇒ radio waves show more diffraction (TRUE).",
      "R: ν = c/λ ⇒ ν_radio < ν_IR, not greater (FALSE).",
      "Result: (C).",
    ],
    "Long λ ⇒ more diffraction (A True), lower ν (R False) → (C).",
    "Radio waves ki wavelength bahut lambi hoti hai so diffraction zyada (A True), par frequency IR se kam hoti hai (R False) → (C).",
    { set: "55-2-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q15 [2025 • Set 55-4-1]
  mcq(
    15, 2025, "Easy", T_EMW, S_SPEED,
    "The amplitude of electric field in an electromagnetic wave in free space is 1000 V m⁻¹. The amplitude of the magnetic field in this electromagnetic wave is:",
    ["3.0 × 10⁻⁶ T", "3.33 × 10⁻⁶ T", "3.0 × 10⁻¹¹ T", "3.33 × 10⁻¹¹ T"],
    1,
    "(B) 3.33 × 10⁻⁶ T",
    [
      "In vacuum, E₀ = cB₀ ⇒ B₀ = E₀/c.",
      "Take c = 3 × 10⁸ m s⁻¹.",
    ],
    "Using E₀/B₀ = c in free space: B₀ = E₀/c = 1000 / (3 × 10⁸) = 0.333 × 10⁻⁵ T = 3.33 × 10⁻⁶ T.",
    [
      "Formula: B₀ = E₀ / c.",
      "Substitute E₀ = 10³ V m⁻¹, c = 3 × 10⁸ m s⁻¹.",
      "B₀ = (1/3) × 10⁻⁵ = 3.33 × 10⁻⁶ T → (B).",
    ],
    "B₀ = 10³/3×10⁸ = 3.33×10⁻⁶ T → (B).",
    "B₀ = E₀/c = 1000 / (3×10⁸) = 3.33×10⁻⁶ T → (B).",
    { set: "55-4-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q16 [2025 • Set 55-4-2]
  mcq(
    16, 2025, "Easy", T_DISP, S_ID_CONCEPT,
    "The electric field in space between the plates of a parallel plate capacitor (each of area 2.5 × 10⁻³ m²) is changing at the rate of 4 × 10⁶ V m⁻¹ s⁻¹. The displacement current between the plates of the capacitor is:",
    ["1.8 × 10⁻⁵ A", "3.47 × 10⁻⁸ A", "8.85 × 10⁻⁸ A", "6.32 × 10⁻⁴ A"],
    2,
    "(C) 8.85 × 10⁻⁸ A",
    [
      "Use I_d = ε₀ dΦ_E/dt = ε₀ A (dE/dt).",
      "Notice 2.5 × 4 = 10, making powers of 10 trivial!",
    ],
    "Displacement current is I_d = ε₀ (dΦ_E/dt) = ε₀ A (dE/dt). Substituting ε₀ = 8.85 × 10⁻¹² F m⁻¹, A = 2.5 × 10⁻³ m², and dE/dt = 4 × 10⁶ V m⁻¹ s⁻¹ gives I_d = 8.85 × 10⁻¹² × (2.5 × 4) × 10³ = 8.85 × 10⁻⁸ A.",
    [
      "I_d = ε₀ A (dE/dt).",
      "I_d = (8.85 × 10⁻¹²)(2.5 × 10⁻³)(4 × 10⁶).",
      "I_d = 88.5 × 10⁻⁹ A = 8.85 × 10⁻⁸ A → (C).",
    ],
    "2.5 × 4 = 10 ⇒ I_d = 8.85 × 10⁻¹²⁺¹⁻³⁺⁶ = 8.85 × 10⁻⁸ A → (C).",
    "I_d = ε₀ A dE/dt mein 2.5 × 4 = 10 kat jaata hai: seedha 8.85 × 10⁻⁸ A milta hai → (C).",
    { set: "55-4-2", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.2)" }
  ),

  // Q17 [2025 • Set 55-4-3]
  mcq(
    17, 2025, "Easy", T_EMW, S_SPEED,
    "In an electromagnetic wave travelling in free space, the amplitude of magnetic field is 6.0 × 10⁻⁴ T. The amplitude of its electric field is:",
    ["2 × 10⁻⁴ V m⁻¹", "1.5 × 10¹² V m⁻¹", "1.8 × 10⁵ V m⁻¹", "0.3 × 10⁴ V m⁻¹"],
    2,
    "(C) 1.8 × 10⁵ V m⁻¹",
    [
      "In free space, E₀ = cB₀.",
      "Multiply 3 × 10⁸ by 6.0 × 10⁻⁴.",
    ],
    "Using E₀ = cB₀ with c = 3 × 10⁸ m s⁻¹ and B₀ = 6.0 × 10⁻⁴ T: E₀ = (3 × 10⁸)(6.0 × 10⁻⁴) = 18 × 10⁴ = 1.8 × 10⁵ V m⁻¹.",
    [
      "Formula: E₀ = c B₀.",
      "E₀ = (3 × 10⁸)(6.0 × 10⁻⁴) = 18 × 10⁴ V m⁻¹.",
      "Scientific notation: E₀ = 1.8 × 10⁵ V m⁻¹ → (C).",
    ],
    "3×6 = 18, 10⁸⁻⁴ = 10⁴ ⇒ 1.8×10⁵ V m⁻¹ → (C).",
    "E₀ = c B₀ = 3×10⁸ × 6×10⁻⁴ = 1.8×10⁵ V/m → (C).",
    { set: "55-4-3", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q18 [2025 • Set 55-5-1]
  mcq(
    18, 2025, "Easy", T_SPEC, S_IR,
    "Which of the following rays coming from the Sun plays an important role in maintaining the Earth's warmth?",
    ["Infrared rays", "γ rays", "UV rays", "Visible light rays"],
    0,
    "(A) Infrared rays",
    [
      "Think about the greenhouse effect and greenhouse gases (CO₂, H₂O vapour).",
      "Which rays are called 'heat waves'?",
    ],
    "Infrared (IR) radiation emitted by the Sun and re-emitted by Earth's warm surface is trapped by greenhouse gases (water vapour, CO₂, CH₄), producing the natural greenhouse effect that maintains Earth's warmth.",
    [
      "Greenhouse gases absorb and trap infrared (IR) rays.",
      "This heat-trapping keeps Earth's average surface temperature warm.",
      "Correct option: (A) Infrared rays.",
    ],
    "Earth's warmth / greenhouse effect = Infrared rays → (A).",
    "Greenhouse effect mein CO₂ aur H₂O vapour Infrared rays ko trap karke Earth ko garam rakhte hain → (A).",
    { set: "55-5-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q19 [2025 • Set 55-5-1]
  mcq(
    19, 2025, "Easy", T_EMW, S_SPEED,
    "The dimensions of (με), where ε is permittivity and μ is permeability of a medium, are:",
    ["[M⁰ L⁻¹ T]", "[M⁰ L⁻² T²]", "[M⁻¹ L⁻² T⁻¹]", "[M¹ L¹ T⁻¹]"],
    1,
    "(B) [M⁰ L⁻² T²]",
    [
      "Use v = 1/√(με) instead of memorising [μ] and [ε] separately.",
      "So [με] = [1/v²].",
    ],
    "The speed of an EM wave in a medium is v = 1/√(με). Squaring gives με = 1/v². Since [v] = [L T⁻¹], [v²] = [L² T⁻²], so [με] = [L⁻² T²] = [M⁰ L⁻² T²].",
    [
      "v = 1/√(με) ⇒ με = 1/v².",
      "[v²] = [L T⁻¹]² = [L² T⁻²].",
      "[με] = [M⁰ L⁻² T²] → (B).",
    ],
    "c = 1/√(με) ⇒ [με] = [1/c²] = [M⁰ L⁻² T²] → (B).",
    "μ aur ε ke alag dimensions yaad karne ki zarurat nahi! Seedha με = 1/v² ⇒ [M⁰ L⁻² T²] → (B).",
    { set: "55-5-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q20 [2025 • Set 55-7-1]
  mcq(
    20, 2025, "Medium", T_EMW, S_GEOM,
    "Assertion (A): EM waves do not require a medium for their propagation.\nReason (R): EM waves are transverse waves.\nSelect the correct answer:",
    AR_OPTS,
    1,
    "(B) Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of the Assertion (A).",
    [
      "Check both statements individually: can EM waves travel in vacuum? Are they transverse?",
      "Ask: does being transverse explain why no medium is needed (mechanical strings are transverse too!)?",
    ],
    "Assertion (A) is TRUE: EM waves propagate through vacuum because oscillating E⃗ and B⃗ fields continuously regenerate each other via Maxwell's equations. Reason (R) is also TRUE: E⃗ and B⃗ vibrate perpendicular to the propagation direction. However, being transverse is a geometric property (waves on a string are transverse yet need a medium); it does NOT explain medium-free propagation. Hence (B).",
    [
      "A: EM waves travel without medium (TRUE — due to E⃗↔B⃗ mutual induction).",
      "R: EM waves are transverse (TRUE — orientation property).",
      "R does not explain A ⇒ (B).",
    ],
    "Both true, but 'transverse' ≠ 'needs no medium' → (B).",
    "String wave bhi transverse hoti hai par medium chahiye! So A aur R dono true hain par R correct explanation nahi hai → (B).",
    { set: "55-7-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q21 [2024 • Set 55-1-1]
  mcq(
    21, 2024, "Easy", T_DISP, S_ID_CONCEPT,
    "In the four regions, I, II, III and IV, the electric fields are described as:\nRegion I: E_y = E₀ sin(kz − ωt)\nRegion II: E_y = E₀\nRegion III: E_y = E₀ sin kz\nRegion IV: E_y = E₀ cos kz\nThe displacement current will exist in the region:",
    ["I", "IV", "II", "III"],
    0,
    "(A) I",
    [
      "Displacement current requires ∂E/∂t ≠ 0.",
      "Look for the ONLY expression that explicitly contains time t.",
    ],
    "Displacement current I_d = ε₀ dΦ_E/dt exists only where the electric field varies with time (∂E/∂t ≠ 0). Regions II, III and IV depend only on constants or position z (∂E_y/∂t = 0). Only Region I contains time t: ∂E_y/∂t = −ωE₀ cos(kz − ωt) ≠ 0.",
    [
      "Condition for I_d ≠ 0: electric field must vary with time t.",
      "Only Region I has ωt in its argument; II, III, IV are time-independent.",
      "Correct option: (A) I.",
    ],
    "Only expression with 't' is Region I → (A).",
    "Displacement current tabhi hoti hai jab E time (t) ke saath badle. Sirf Region I mein 't' hai → (A).",
    { set: "55-1-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.2)" }
  ),

  // Q22 [2024 • Set 55-1-2]
  mcq(
    22, 2024, "Easy", T_EMW, S_GEOM,
    "The electric and magnetic fields of electromagnetic waves are:",
    [
      "In the same phase and perpendicular to each other.",
      "In the same phase and not perpendicular to each other.",
      "Not in the same phase but are perpendicular to each other.",
      "Neither in the same phase nor perpendicular to each other.",
    ],
    0,
    "(A) In the same phase and perpendicular to each other.",
    [
      "Check both phase argument (same vs shifted) and vector angle (E⃗ ⊥ B⃗).",
    ],
    "In a plane EM wave (e.g., E⃗ = E₀ sin(kz − ωt) î and B⃗ = B₀ sin(kz − ωt) ĵ), both fields share the same phase (kz − ωt) so they reach maxima and zeros together (in phase), while pointing along mutually perpendicular axes (E⃗ ⊥ B⃗ ⊥ propagation).",
    [
      "Same phase term (kz − ωt) ⇒ in the same phase.",
      "Orthogonal unit vectors (î ⊥ ĵ) ⇒ perpendicular to each other.",
      "Correct option: (A).",
    ],
    "EM wave = same phase + mutually perpendicular → (A).",
    "E⃗ aur B⃗ dono same phase mein hote hain aur ek doosre ke perpendicular hote hain → (A).",
    { set: "55-1-2", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q23 [2024 • Set 55-1-3]
  mcq(
    23, 2024, "Easy", T_EMW, S_SOURCES,
    "The first scientist who produced and observed electromagnetic waves of wavelengths in the range 25 mm – 5 mm was:",
    ["J.C. Maxwell", "H.R. Hertz", "J.C. Bose", "G. Marconi"],
    2,
    "(C) J.C. Bose",
    [
      "Distinguish wavelength scales: Hertz = few metres (~6 m), J.C. Bose = millimetre/centimetre (25 mm – 5 mm).",
    ],
    "Around 1895, Indian physicist Jagadish Chandra Bose (J.C. Bose) produced and observed short EM waves (millimetre waves / microwaves) of wavelengths 25 mm to 5 mm. Maxwell predicted EM waves theoretically; Hertz generated metre-scale waves; Marconi achieved long-distance wireless transmission.",
    [
      "Maxwell: theoretical prediction (1865).",
      "Hertz: metre-scale waves (1887); Marconi: long-distance radio.",
      "J.C. Bose: 25 mm – 5 mm waves (~1895) → (C).",
    ],
    "25 mm – 5 mm = J.C. Bose; few metres = Hertz → (C).",
    "Meter-range waves Hertz ne banayi thi, par 25 mm – 5 mm short waves J.C. Bose ne → (C).",
    { set: "55-1-3", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q24 [2024 • Set 55-2-1]
  mcq(
    24, 2024, "Easy", T_SPEC, S_X_GAMMA,
    "Electromagnetic waves with wavelength 10 nm are called:",
    ["Infrared waves", "Ultraviolet rays", "Gamma rays", "X-rays"],
    3,
    "(D) X-rays",
    [
      "Convert 10 nm to metres: 10 × 10⁻⁹ m = 10⁻⁸ m.",
      "Check which NCERT band starts around 10⁻⁸ m (10 nm) down to 10⁻¹¹ m.",
    ],
    "10 nm = 10 × 10⁻⁹ m = 10⁻⁸ m. In the standard EM spectrum classification, X-rays span from roughly 10⁻⁸ m (10 nm) down to 10⁻¹¹ m (or 1 nm to 10⁻³ nm for hard/diagnostic X-rays). UV spans about 4 × 10⁻⁷ m to 10⁻⁸ m (400 nm to 10 nm), IR is longer, and gamma rays are below 10⁻¹¹ m. Hence 10 nm corresponds to X-rays (CBSE 2024 official key: D).",
    [
      "Convert: λ = 10 nm = 10⁻⁸ m.",
      "Compare NCERT bands: X-rays (~10⁻⁸ m to 10⁻¹¹ m); gamma (<10⁻¹¹ m); UV (~400 nm to 10 nm).",
      "Match official classification ⇒ X-rays → (D).",
    ],
    "10 nm = 10⁻⁸ m marks the start of the X-ray band → (D).",
    "10 nm = 10⁻⁸ m X-rays band ki boundary par aata hai (CBSE official key: D) → (D).",
    { set: "55-2-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q25 [2024 • Set 55-2-2]
  mcq(
    25, 2024, "Easy", T_SPEC, S_UV,
    "Welders wear special glass goggles or face masks with glass windows to protect their eyes from radiations produced by welding arcs. These radiations are:",
    ["X-rays", "Ultraviolet rays", "Infrared waves", "Gamma rays"],
    1,
    "(B) Ultraviolet rays",
    [
      "Same concept as Q4: welding arcs emit intense UV radiation.",
    ],
    "Welding arcs produce large amounts of harmful ultraviolet (UV) radiation that can damage the cornea (photokeratitis / 'welder's flash'). Special dark glass windows absorb UV radiation strongly, protecting the welder's eyes.",
    [
      "Welding arc hazard = intense UV radiation.",
      "Protective glass goggles absorb UV rays.",
      "Correct option: (B).",
    ],
    "Welding mask/goggles = Ultraviolet protection → (B).",
    "Welding arc se nikalne wali harmful UV rays ko rokne ke liye special glass goggles pehnte hain → (B).",
    { set: "55-2-2", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q26 [2024 • Set 55-2-3]
  mcq(
    26, 2024, "Easy", T_EMW, S_SPEED,
    "In four regions I, II, III and IV, the magnetic field is given by:\nI. B_y = B₀ sin kz\nII. B_y = B₀ cos kz\nIII. B_y = B₀ sin(kz − ωt)\nIV. B_y = B₀ sin kz + B₀ cos kz\nThe electromagnetic wave will exist in the region:",
    ["IV", "I", "III", "II"],
    2,
    "(C) III",
    [
      "A propagating EM wave must vary with BOTH position (z) and time (t).",
      "Check which option has the travelling-wave form sin(kz − ωt).",
    ],
    "A genuine travelling EM wave must have a phase term combining space and time, such as (kz − ωt) or (kz + ωt). Regions I, II and IV depend only on z (time-independent static spatial fields). Only Region III, B_y = B₀ sin(kz − ωt), is a travelling wave along +z with speed ω/k.",
    [
      "Travelling EM wave requires both position z and time t in (kz ± ωt).",
      "Only Region III satisfies this condition.",
      "Note option letters carefully: III is Option (C)!",
    ],
    "Look for 'kz − ωt' → Region III (Option C, don't mix up with A/B!).",
    "Travelling EM wave ke liye z aur t dono chahiye. Sirf Region III mein (kz − ωt) hai, jo Option (C) par hai → (C).",
    { set: "55-2-3", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q27 [2024 • Set 55-3-1]
  mcq(
    27, 2024, "Easy", T_SPEC, S_ORDER,
    "Which one of the following has the highest frequency?",
    ["Infrared rays", "Gamma rays", "Radio waves", "Microwaves"],
    1,
    "(B) Gamma rays",
    [
      "Recall increasing frequency order: Radio < Micro < IR < Visible < UV < X-ray < Gamma.",
    ],
    "In the EM spectrum, frequency increases as: Radio waves < Microwaves < Infrared < Visible < Ultraviolet < X-rays < Gamma rays. Gamma rays sit at the extreme high-frequency end (> 3 × 10¹⁹ Hz).",
    [
      "Order: Radio < Micro < IR < Gamma.",
      "Highest frequency = Gamma rays (> 3 × 10¹⁹ Hz).",
      "Correct option: (B).",
    ],
    "Highest frequency & shortest λ = Gamma rays → (B).",
    "Pure EM spectrum mein sabse zyada frequency Gamma rays ki hoti hai → (B).",
    { set: "55-3-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q28 [2024 • Set 55-3-2]
  mcq(
    28, 2024, "Easy", T_SPEC, S_X_GAMMA,
    "Electromagnetic waves with frequency 1.0 × 10¹⁸ Hz are known as:",
    ["Infrared rays", "Ultraviolet rays", "X-rays", "Gamma rays"],
    2,
    "(C) X-rays",
    [
      "Find λ = c/ν = (3×10⁸)/(1×10¹⁸) = 3 × 10⁻¹⁰ m = 0.3 nm.",
      "Recall X-rays span ~3×10¹⁶ Hz to 3×10¹⁹ Hz (10 nm to 10⁻³ nm).",
    ],
    "For ν = 1.0 × 10¹⁸ Hz, wavelength is λ = c/ν = 3 × 10⁻¹⁰ m = 0.3 nm (photon energy E = hν ≈ 4.1 keV). This lies squarely inside the X-ray region (frequency ~3 × 10¹⁶ Hz to 3 × 10¹⁹ Hz).",
    [
      "Compute λ = c/ν = 3×10⁸ / 1.0×10¹⁸ = 3 × 10⁻¹⁰ m (0.3 nm).",
      "X-ray band: 3 × 10¹⁶ Hz to 3 × 10¹⁹ Hz.",
      "Match ⇒ X-rays → (C).",
    ],
    "10¹⁸ Hz ⇒ λ = 0.3 nm = X-rays → (C).",
    "λ = c/ν = 3×10⁻¹⁰ m = 3 Å, jo X-rays ke beech aata hai → (C).",
    { set: "55-3-2", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q29 [2024 • Set 55-3-3]
  mcq(
    29, 2024, "Easy", T_EMW, S_GEOM,
    "A plane electromagnetic wave is travelling in air in +x direction. At a particular moment, its electric field E⃗ is along +y direction. At that moment, the magnetic field B⃗ is along:",
    [
      "+z direction and in phase with E⃗",
      "−z direction and in phase with E⃗",
      "+z direction and out of phase with E⃗",
      "−z direction and out of phase with E⃗",
    ],
    0,
    "(A) +z direction and in phase with E⃗",
    [
      "Propagation direction is along Ê × B̂.",
      "Solve ŷ × B̂ = x̂, and remember E⃗ and B⃗ are always in phase.",
    ],
    "For an EM wave, propagation direction is along E⃗ × B⃗. With propagation along +x (î) and E⃗ along +y (ĵ), we need ĵ × B̂ = î ⇒ B̂ = +k̂ (+z direction). Moreover, E⃗ and B⃗ always oscillate in phase in a plane EM wave.",
    [
      "Direction rule: Ê × B̂ = n̂ ⇒ ĵ × B̂ = î.",
      "Since ĵ × k̂ = î, B⃗ points along +z.",
      "E⃗ and B⃗ are strictly in phase ⇒ Option (A).",
    ],
    "ŷ × ẑ = x̂ ⇒ B⃗ along +z, always in phase → (A).",
    "E⃗ × B⃗ = direction of propagation: ĵ × k̂ = î, isliye B⃗ +z mein aur E⃗ ke in phase hai → (A).",
    { set: "55-3-3", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q30 [2024 • Set 55-4-1]
  mcq(
    30, 2024, "Easy", T_EMW, S_GEOM,
    "The phase difference between electric field E⃗ and magnetic field B⃗ in an electromagnetic wave propagating along z-axis is:",
    ["zero", "π", "π/2", "π/4"],
    0,
    "(A) zero",
    [
      "E⃗ and B⃗ are perpendicular spatially (90°), not shifted in phase.",
    ],
    "For a plane EM wave along the z-axis, E⃗ = E₀ sin(kz − ωt) î and B⃗ = B₀ sin(kz − ωt) ĵ. Because both fields share the identical phase term (kz − ωt), their phase difference is Δφ = 0.",
    [
      "Both E⃗ and B⃗ vary as sin(kz − ωt).",
      "Δφ = (kz − ωt) − (kz − ωt) = 0.",
      "Correct option: (A) zero.",
    ],
    "Phase difference in any EM wave = 0 → (A).",
    "Propagation kisi bhi axis par ho, E⃗ aur B⃗ ka phase difference hamesha zero hota hai → (A).",
    { set: "55-4-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q31 [2024 • Set 55-5-1]
  mcq(
    31, 2024, "Easy", T_SPEC, S_UV,
    "The electromagnetic waves used to purify water are:",
    ["Infrared rays", "Ultraviolet rays", "X-rays", "Gamma rays"],
    1,
    "(B) Ultraviolet rays",
    [
      "Germicidal UV-C lamps disinfect drinking water.",
    ],
    "Water purifiers use ultraviolet (UV-C, ~254 nm) radiation to disrupt microbial DNA and RNA, rendering bacteria and viruses harmless. IR only heats water, while X-rays and gamma rays are too hazardous for domestic purification.",
    [
      "Water purification uses germicidal UV-C lamps.",
      "Correct option: (B) Ultraviolet rays.",
    ],
    "Water purification = UV rays → (B).",
    "Paani saaf karne (RO/UV purifiers) mein UV rays bacteria aur viruses ko maarti hain → (B).",
    { set: "55-5-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q32 [2023 • Set 55-1-1]
  mcq(
    32, 2023, "Easy", T_DISP, S_ID_CONCEPT,
    "In the process of charging of a capacitor, the current produced between the plates of the capacitor is (where symbols have their usual meanings):",
    ["μ₀ (dφ_E / dt)", "(1/μ₀)(dφ_E / dt)", "ε₀ (dφ_E / dt)", "(1/ε₀)(dφ_E / dt)"],
    2,
    "(C) ε₀ (dφ_E / dt)",
    [
      "Recall Maxwell's definition of displacement current I_d.",
      "Check SI units: ε₀ × (V·m)/s = (C²/N·m²)(N·m²/C·s) = C/s = Ampere.",
    ],
    "Between the plates of a charging capacitor, there is no flow of free charges, only a changing electric flux φ_E. Maxwell introduced the displacement current I_d = ε₀ (dφ_E/dt), which equals the conduction current in the connecting wires.",
    [
      "Displacement current arises from changing electric flux φ_E.",
      "I_d = ε₀ (dφ_E/dt) (unit: Ampere).",
      "Correct option: (C).",
    ],
    "I_d = ε₀ dφ_E/dt → (C).",
    "Charging capacitor ke plates ke beech displacement current I_d = ε₀ dφ_E/dt hoti hai → (C).",
    { set: "55-1-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.2)" }
  ),

  // Q33 [2023 • Set 55-2-1]
  mcq(
    33, 2023, "Easy", T_EMW, S_GEOM,
    "E⃗ and B⃗ represent the electric and the magnetic field of an electromagnetic wave respectively. The direction of propagation of the wave is along:",
    ["B⃗", "E⃗", "E⃗ × B⃗", "B⃗ × E⃗"],
    2,
    "(C) E⃗ × B⃗",
    [
      "Direction of energy flow is given by the Poynting vector S⃗ = (1/μ₀)(E⃗ × B⃗).",
    ],
    "In an EM wave, E⃗, B⃗, and the propagation vector form a right-handed orthogonal triad. The direction of energy flow and propagation follows the Poynting vector S⃗ = (1/μ₀)(E⃗ × B⃗), i.e., along E⃗ × B⃗ (NOT B⃗ × E⃗).",
    [
      "Poynting vector: S⃗ = (1/μ₀)(E⃗ × B⃗).",
      "Propagation direction is parallel to E⃗ × B⃗.",
      "Correct option: (C).",
    ],
    "Order matters: E⃗ × B⃗ (alphabetical: E before B) → (C).",
    "Propagation direction hamesha E⃗ × B⃗ ke along hoti hai (alphabetical yaad rakho: E phir B) → (C).",
    { set: "55-2-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q34 [2023 • Set 55-2-2]
  mcq(
    34, 2023, "Easy", T_EMW, S_SPEED,
    "The ratio of the magnitudes of the electric field and magnetic field of a plane electromagnetic wave is:",
    ["1", "1/c", "c", "c²"],
    2,
    "(C) c",
    [
      "Recall E = cB for a plane EM wave in vacuum.",
    ],
    "At every point and instant in a plane EM wave travelling in vacuum, the electric and magnetic field magnitudes satisfy E = cB (and E₀ = cB₀), so |E|/|B| = c ≈ 3 × 10⁸ m s⁻¹.",
    [
      "Relation in free space: E = cB.",
      "Divide by B: E/B = c.",
      "Correct option: (C).",
    ],
    "E/B = c (and B/E = 1/c) → (C).",
    "Plane EM wave mein |E|/|B| = c hota hai (3×10⁸ m/s) → (C).",
    { set: "55-2-2", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q35 [2023 • Set 55-2-3]
  mcq(
    35, 2023, "Easy", T_EMW, S_SOURCES,
    "An electromagnetic wave is produced by a charge:",
    [
      "moving with a constant velocity",
      "moving with a constant speed parallel to a magnetic field",
      "moving with an acceleration",
      "at rest",
    ],
    2,
    "(C) moving with an acceleration",
    [
      "Static charge gives static E⃗; uniform velocity gives steady E⃗ and B⃗.",
      "Only acceleration produces self-propagating EM waves.",
    ],
    "A charge at rest produces only a static electric field. A charge moving at constant velocity (or parallel to a magnetic field, where force qvB sin 0° = 0) experiences zero acceleration and does not radiate. Only an accelerating (e.g., oscillating) charge radiates EM waves.",
    [
      "Rest ⇒ static E⃗ (no radiation).",
      "Constant velocity or v⃗ ∥ B⃗ ⇒ a = 0 (no radiation).",
      "Accelerating charge ⇒ radiates EM waves → (C).",
    ],
    "No acceleration = no EM wave → (C).",
    "Rest ya constant velocity charge wave radiate nahi karta; sirf accelerating charge EM waves banata hai → (C).",
    { set: "55-2-3", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q36 [2023 • Set 55-3-1]
  mcq(
    36, 2023, "Easy", T_SPEC, S_UV,
    "The electromagnetic radiations used to kill germs in water purifiers are called:",
    ["Infrared waves", "X-rays", "Gamma rays", "Ultraviolet rays"],
    3,
    "(D) Ultraviolet rays",
    [
      "UV-C (~254 nm) destroys microbial DNA in water purifiers.",
    ],
    "Germicidal UV-C lamps (~254 nm) emit ultraviolet rays that damage the DNA/RNA of bacteria, viruses and other germs, making them unable to reproduce. Note: here Ultraviolet rays is Option (D).",
    [
      "Water purifiers rely on ultraviolet (UV) rays.",
      "Match letter carefully ⇒ Option (D).",
    ],
    "Kill germs in water = UV rays → (D).",
    "Water purifiers mein germs maarne ke liye UV rays use hoti hain (Option D) → (D).",
    { set: "55-3-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q37 [2023 • Set 55-3-2]
  mcq(
    37, 2023, "Easy", T_EMW, S_SOURCES,
    "Electromagnetic waves of wavelength of the order of a few meters were first produced and detected in the laboratory by:",
    ["J.C. Maxwell", "J.C. Bose", "H.R. Hertz", "G. Marconi"],
    2,
    "(C) H.R. Hertz",
    [
      "1887 spark-gap experiment producing ~60 MHz (λ ~ 5 m) waves.",
    ],
    "Maxwell predicted EM waves theoretically in 1865. Heinrich Rudolf Hertz first generated and detected EM waves of wavelength a few metres (~5 m) in the laboratory in 1887 using a spark-gap LC oscillator and receiver loop. J.C. Bose later produced shorter millimetre waves (5–25 mm).",
    [
      "Metre-scale EM waves in lab (1887): H.R. Hertz.",
      "Correct option: (C).",
    ],
    "Few metres = H.R. Hertz; 5–25 mm = J.C. Bose → (C).",
    "Lab mein sabse pehle kuch meter wavelength ki EM waves H.R. Hertz (1887) ne banayi → (C).",
    { set: "55-3-2", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.3)" }
  ),

  // Q38 [2023 • Set 55-3-3]
  mcq(
    38, 2023, "Easy", T_DISP, S_ID_CONCEPT,
    "A capacitor is charged by a battery. Between the plates, during process of charging:",
    [
      "only displacement current exists.",
      "only conduction current exists.",
      "both displacement current and conduction current exist.",
      "no current exists.",
    ],
    0,
    "(A) only displacement current exists.",
    [
      "Look specifically at the insulating gap BETWEEN the plates, not the connecting wires.",
    ],
    "During charging of an ideal capacitor, conduction current I_c flows in the connecting wires, while NO charge crosses the vacuum/air gap between the plates (I_c = 0). Inside the gap, the time-varying electric flux produces only displacement current I_d = ε₀ dΦ_E/dt.",
    [
      "Inside the wire: only I_c.",
      "Between the plates (gap): no free charge flows (I_c = 0), only changing flux (I_d ≠ 0).",
      "Correct option: (A).",
    ],
    "Wire = I_c only; Capacitor gap = I_d only → (A).",
    "Wire mein sirf conduction current aur plates ke beech gap mein sirf displacement current hoti hai → (A).",
    { set: "55-3-3", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.2)" }
  ),

  // Q39 [2023 • Set 55-4-1]
  mcq(
    39, 2023, "Easy", T_SPEC, S_RADIO_MW,
    "The electromagnetic waves used in radar systems are:",
    ["Infrared waves", "Ultraviolet rays", "Microwaves", "X-rays"],
    2,
    "(C) Microwaves",
    [
      "RADAR needs short-wavelength waves that form narrow beams and reflect well off metallic aircraft.",
    ],
    "Radar (RAdio Detection And Ranging) systems use microwaves (frequencies ~1–100 GHz, λ ~ 3 mm to 30 cm). Their short wavelength permits focused narrow beams, strong reflection off metallic aircraft, and low atmospheric attenuation through clouds/rain.",
    [
      "Aircraft navigation & speed-gun radar use microwaves.",
      "Correct option: (C).",
    ],
    "RADAR = Microwaves → (C).",
    "Aircraft radar aur speed guns mein microwaves use hoti hain → (C).",
    { set: "55-4-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q40 [2023 • Set 55-4-3]
  mcq(
    40, 2023, "Easy", T_SPEC, S_IR,
    "Name the electromagnetic waves also known as 'heat waves'.",
    ["Radio waves", "Microwaves", "X-rays", "Infrared waves"],
    3,
    "(D) Infrared waves",
    [
      "Thermal radiation emitted by warm bodies at ~300 K lies in this band.",
    ],
    "Infrared (IR) waves are called 'heat waves' because water molecules and most materials strongly absorb IR, raising molecular vibrational/kinetic energy and producing a strong heating sensation.",
    [
      "Thermal radiation from warm bodies = infrared (IR).",
      "Correct option: (D) Infrared waves.",
    ],
    "Heat waves = Infrared → (D).",
    "Infrared rays ko heat waves kehte hain kyunki absorb hone par ye objects ko garam karti hain → (D).",
    { set: "55-4-3", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q41 [2023 • Set 55-5-1]
  mcq(
    41, 2023, "Easy", T_SPEC, S_ORDER,
    "Which one of the following electromagnetic radiation has the least wavelength?",
    ["Gamma rays", "Microwaves", "Visible light", "X-rays"],
    0,
    "(A) Gamma rays",
    [
      "Highest frequency corresponds to shortest (least) wavelength (λ = c/ν).",
    ],
    "In the EM spectrum, decreasing wavelength order is Radio > Micro > IR > Visible > UV > X-rays > Gamma rays. Gamma rays have the highest frequency and hence the least wavelength (typically λ < 10⁻¹² m).",
    [
      "Compare wavelengths: λ_gamma < λ_X-ray < λ_visible < λ_micro.",
      "Least wavelength = Gamma rays → (A).",
    ],
    "Least λ = highest ν = Gamma rays → (A).",
    "Sabse chhoti wavelength Gamma rays ki hoti hai (< 10⁻¹² m) → (A).",
    { set: "55-5-1", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),

  // Q42 [2023 • Set 55-5-2]
  mcq(
    42, 2023, "Easy", T_SPEC, S_ORDER,
    "Choose the correct option related to wavelengths (λ) of different parts of electromagnetic spectrum.",
    [
      "λ_X-rays < λ_microwaves < λ_visible",
      "λ_visible > λ_X-rays > λ_radio waves",
      "λ_radio waves > λ_visible > λ_X-rays",
      "λ_visible < λ_microwaves < λ_radio waves < λ_X-rays",
    ],
    2,
    "(C) λ_radio waves > λ_visible > λ_X-rays",
    [
      "Descending wavelength order: Radio > Micro > IR > Visible > UV > X-ray > Gamma.",
    ],
    "Checking each inequality:\n• (A) FALSE: λ_visible (~500 nm) is smaller than λ_microwaves (~1 cm).\n• (B) FALSE: λ_radio waves are longest, not shortest.\n• (C) TRUE: λ_radio (m) > λ_visible (~10⁻⁷ m) > λ_X-rays (~10⁻¹⁰ m).\n• (D) FALSE: λ_X-rays are shorter than λ_visible, not longer.",
    [
      "Descending wavelength: radio > microwave > visible > X-ray.",
      "Check options (A)–(D) ⇒ only (C) holds.",
    ],
    "RMIVUXG: Radio longest, X-rays shortest here → (C).",
    "Wavelength ghatte order mein: Radio > Visible > X-rays → (C).",
    { set: "55-5-2", ncertRef: "NCERT Class 12 Physics, Ch. 8 (Sec. 8.4)" }
  ),
];
