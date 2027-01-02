import {
  mcq,
  sub,
  AR_OPTS,
  T_MENDEL,
  T_POLY,
  T_PLEIO,
  T_CHROM,
  T_SEX,
  T_DIS,
  S_EXP,
  S_MONO,
  S_INCOMP,
  S_SUTTON,
  S_LINKAGE,
  S_HETERO,
  S_BEE,
  S_POLY_S,
  S_PLEIO_S,
  S_PED,
  S_MEND_D,
  S_CHR_D,
} from "./helpers.js";

// Section A (Part 2): Q46–Q85 (27 MCQs + 13 1M Subjective = 40 Qs · 40 marks · CBSE 2025–2010)
export const PART2 = [
  mcq(
    46, 2025, "Medium", T_MENDEL, S_MONO,
    "A dwarf pea plant was treated with gibberellic acid and it becomes as tall as a tall pea plant. If these treated pea plants are crossed with pure tall pea plants, the phenotypic ratio in F1 generation will be:",
    ["All tall", "50% tall, 50% dwarf", "75% tall, 25% dwarf", "25% tall, 75% dwarf"],
    0,
    "(A) All tall",
    [
      "Hormone treatment (gibberellic acid) changes the PHENOTYPE, not the DNA/genotype.",
      "Cross the treated dwarf's true genotype (tt) with pure tall (TT).",
    ],
    "Gibberellic acid induces stem elongation only phenotypically — the plant's genotype stays homozygous recessive (tt). Crossing it with a PURE tall plant (TT) yields 100% heterozygous Tt progeny, all phenotypically tall (corrected from the source PDF key misprint B: 50% tall, 50% dwarf, which wrongly assumed Tt).",
    [
      "Treated dwarf plant still carries genotype tt (hormone does not alter DNA).",
      "Pure tall plant has genotype TT.",
      "Cross: tt × TT → 100% Tt → All tall (Option A).",
    ],
    "GA doesn't change genes: tt × TT = 100% Tt (All tall).",
    "Gibberellic acid sirf height badhata hai, gene nahi! tt × TT = 100% Tt (All tall, Option A).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.2)", kw: ["gibberellic acid", "pure tall", "genotype"] }
  ),

  mcq(
    47, 2024, "Easy", T_CHROM, S_LINKAGE,
    "Assertion (A): Linked genes do not show dihybrid F2 ratio 9:3:3:1.\nReason (R): Linked genes do not undergo independent assortment.",
    AR_OPTS,
    0,
    "(A) Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
    ["Does independent assortment produce the 9:3:3:1 dihybrid ratio?"],
    "Assertion (A) is true because linked genes fail to give Mendel's 9:3:3:1 ratio (they skew heavily toward parental combinations). Reason (R) is true and directly explains (A): genes closely placed on the same chromosome remain physically linked and do not assort independently.",
    [
      "(A) True — linked genes deviate sharply from 9:3:3:1.",
      "(R) True — physical linkage prevents independent assortment.",
      "(R) directly explains (A) → Option (A).",
    ],
    "No independent assortment → no 9:3:3:1 → (A).",
    "Linked genes independently assort nahi karte, isliye 9:3:3:1 nahi aata → (A).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.4)", kw: ["linked genes", "9:3:3:1"] }
  ),

  mcq(
    48, 2024, "Easy", T_DIS, S_CHR_D,
    "Select the incorrect match from the following:\n(A) 45 + XX — Broad palm with characteristic palm crease\n(B) 44 + XXY — Overall feminine development\n(C) 44 + XO — Sterile females as ovaries are rudimentary\n(D) 44 + XY — Normal male",
    [
      "45+XX - Broad palm with characteristic palm crease",
      "44+XXY - Overall feminine development",
      "44+XO - Sterile females as ovaries are rudimentary",
      "44+XY - Normal male",
    ],
    1,
    "(B) 44+XXY - Overall feminine development",
    ["Recall the karyotype and sex of Klinefelter's syndrome (47, XXY)."],
    "44 + XXY (47, XXY) is Klinefelter's syndrome: individuals have an overall MASCULINE development, though they also show feminine features such as gynaecomastia (development of breast) and are sterile. All other matches are correct (45+XX = Down's female; 44+XO = Turner's sterile female; 44+XY = normal male).",
    [
      "(A) Correct — 45+XX (trisomy 21 female) shows Down's syndrome palm crease.",
      "(B) Incorrect — 44+XXY (Klinefelter's) shows overall MASCULINE development with some feminine traits (gynaecomastia).",
      "(C) Correct — 44+XO (Turner's syndrome) females are sterile with rudimentary ovaries.",
      "(D) Correct — 44+XY is a normal human male.",
    ],
    "Klinefelter's (XXY) = overall MASCULINE (not feminine)!",
    "44+XXY (Klinefelter's) male hota hai — overall masculine development with gynaecomastia!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.3)", kw: ["klinefelter", "turner", "down syndrome"] }
  ),

  mcq(
    49, 2024, "Easy", T_MENDEL, S_INCOMP,
    "Match the items in Column I with those in Column II and select the correctly matched option:\n1. Mendelian monohybrid — (i) 1:2:1 (F2)\n2. Mendelian dihybrid — (ii) 1:1\n3. Incomplete dominance — (iii) 3:1 (F2)\n4. Test cross (monohybrid) — (iv) 9:3:3:1 (F2)",
    [
      "1-(i), 2-(iv), 3-(ii), 4-(iii)",
      "1-(iii), 2-(i), 3-(iv), 4-(ii)",
      "1-(iii), 2-(iv), 3-(i), 4-(ii)",
      "1-(i), 2-(ii), 3-(iii), 4-(iv)",
    ],
    2,
    "(C) 1-(iii), 2-(iv), 3-(i), 4-(ii)",
    ["Match the classic phenotypic ratios of the 4 foundational crosses."],
    "Monohybrid F2 phenotypic ratio = 3:1 (iii); Dihybrid F2 = 9:3:3:1 (iv); Incomplete dominance F2 (snapdragon) = 1:2:1 (i); Monohybrid test cross = 1:1 (ii).",
    ["1 → (iii) 3:1", "2 → (iv) 9:3:3:1", "3 → (i) 1:2:1", "4 → (ii) 1:1"],
    "1-iii, 2-iv, 3-i, 4-ii → Option (C).",
    "Mono 3:1, Di 9:3:3:1, Incomplete 1:2:1, Test cross 1:1 → (C).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1)", kw: ["ratios", "monohybrid", "dihybrid", "test cross"] }
  ),

  mcq(
    50, 2024, "Medium", T_DIS, S_MEND_D,
    "A woman with normal vision has a colour blind father. She marries a man with normal vision. The percentage chance of their progeny being colour blind is:",
    ["25%", "50%", "75%", "100%"],
    0,
    "(A) 25%",
    [
      "A normal woman with a colour-blind father (XᶜY) must be a carrier (XᶜX).",
      "Cross XᶜX × XY and count affected offspring out of ALL 4 progeny.",
    ],
    "Father = XᶜY → daughter inherits Xᶜ, and since her vision is normal she is carrier XᶜX. Crossing carrier woman (XᶜX) × normal man (XY) yields: 25% XᶜX (carrier daughter), 25% XX (normal daughter), 25% XY (normal son), and 25% XᶜY (colour-blind son). Hence 25% of total progeny are colour-blind.",
    [
      "Woman: XᶜX (carrier); Man: XY (normal).",
      "Progeny: XᶜX, XX, XY, XᶜY.",
      "Colour-blind fraction = 1/4 = 25% of all children (note: 50% of sons).",
    ],
    "XᶜX × XY → 1/4 (25%) of total progeny colour-blind.",
    "Kul progeny (4) mein se sirf 1 (XᶜY) colour-blind hai = 25%!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.2)", kw: ["colour blindness", "25%"] }
  ),

  mcq(
    51, 2024, "Easy", T_DIS, S_PED,
    "Which one of the following options denotes mating between relatives in human pedigree analysis?",
    ["Option A", "Option B", "Option C", "Option D"],
    3,
    "(D) Option D",
    ["Identify the standard NCERT symbol with a double horizontal line between circle and square."],
    "In standard pedigree symbols (NCERT Fig. 4.13), Option D shows a female (circle) and male (square) joined by TWO parallel horizontal lines, representing consanguineous mating (mating between relatives). Corrected from source PDF key misprint (B).",
    [
      "Option A: single line = unrelated mating.",
      "Option B: parents with offspring circle = normal family line.",
      "Option C: shaded/unspecified symbol mismatch.",
      "Option D: DOUBLE horizontal line = consanguineous mating (mating between relatives).",
    ],
    "Double bar between ○ and □ = Option D.",
    "Rishtedaaron ke beech shaadi ka symbol double horizontal line hota hai → Option (D).",
    {
      img: "c12-bio-ch04-q51-pedigree-symbols-abcd",
      alt: "Four standard pedigree symbol choices labelled A, B, C and D",
      ncertRef: "NCERT Class 12 Biology, Ch. 4 (Fig. 4.13)",
      kw: ["pedigree symbols", "consanguineous"],
    }
  ),

  mcq(
    52, 2024, "Easy", T_MENDEL, S_MONO,
    "The expected phenotypic ratio amongst the progeny of 60 individuals, obtained from a cross between heterozygous tall pea plant and dwarf pea plant is:",
    ["45 tall and 15 dwarf", "40 tall and 20 dwarf", "30 tall and 30 dwarf", "35 tall and 25 dwarf"],
    2,
    "(C) 30 tall and 30 dwarf",
    ["Tt × tt gives a 1 : 1 phenotypic ratio."],
    "A cross between heterozygous tall (Tt) and dwarf (tt) is a monohybrid test cross yielding 1 tall : 1 dwarf (50% each). Out of 60 individuals: 30 tall and 30 dwarf.",
    ["Cross: Tt × tt → 1/2 Tt (tall) : 1/2 tt (dwarf).", "60 × 1/2 = 30 tall and 30 dwarf."],
    "1:1 of 60 = 30 : 30.",
    "Test cross (Tt × tt) 1:1 deta hai — 60 mein se 30 tall aur 30 dwarf.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.2)", kw: ["test cross", "1:1"] }
  ),

  mcq(
    53, 2024, "Easy", T_MENDEL, S_INCOMP,
    "A Snapdragon plant bearing pink colour flowers is crossed with a Snapdragon plant bearing white colour flowers. The expected phenotypic percentage of the offspring is:",
    [
      "50% Red : 50% White",
      "25% Red : 50% Pink : 25% White",
      "50% Pink : 50% White",
      "25% Pink : 50% Red : 25% White",
    ],
    2,
    "(C) 50% Pink : 50% White",
    ["Snapdragon (Antirrhinum) shows incomplete dominance: RR = Red, Rr = Pink, rr = White."],
    "Crossing pink (Rr) × white (rr) yields gametes R, r (from pink) and r (from white). Offspring genotypes: 50% Rr (Pink) and 50% rr (White).",
    ["Parents: Rr (pink) × rr (white).", "Offspring: 1 Rr (pink) : 1 rr (white) = 50% Pink : 50% White."],
    "Rr × rr in snapdragon → 50% Pink : 50% White.",
    "Pink (Rr) × White (rr) = 50% Rr (Pink) : 50% rr (White).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.3)", kw: ["snapdragon", "incomplete dominance"] }
  ),

  mcq(
    54, 2024, "Easy", T_DIS, S_CHR_D,
    "In which of the given chromosomal disorders does the individual have tall stature with feminised character?",
    ["Klinefelter's syndrome", "Down's syndrome", "Turner's syndrome", "Edwards' syndrome"],
    0,
    "(A) Klinefelter's syndrome",
    ["Contrast tall sterile male with feminine breast development vs short sterile female."],
    "Klinefelter's syndrome (47, XXY) occurs due to an extra X chromosome in a male, producing tall stature, overall masculine development with feminised characters (e.g. gynaecomastia), and sterility.",
    ["Klinefelter's (44+XXY): tall, masculine + gynaecomastia, sterile.", "Turner's (44+X0): short, sterile female.", "Down's (trisomy 21): short, small head, furrowed tongue."],
    "Tall + feminised = Klinefelter's (XXY).",
    "Lamba kad + feminised character (gynaecomastia) = Klinefelter's syndrome.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.3)", kw: ["klinefelter syndrome"] }
  ),

  mcq(
    55, 2024, "Easy", T_MENDEL, S_INCOMP,
    "A Snapdragon plant bearing red colour flowers was crossed with a Snapdragon plant bearing white colour flowers. The F1 progeny on selfing produced the progeny in the ratio of:",
    [
      "50% Red : 50% White",
      "25% Pink : 50% White : 25% Red",
      "50% Red : 50% Pink",
      "25% Red : 50% Pink : 25% White",
    ],
    3,
    "(D) 25% Red : 50% Pink : 25% White",
    ["In incomplete dominance, F1 is all pink (Rr); selfing Rr × Rr gives 1:2:1."],
    "RR (Red) × rr (White) → F1 all Rr (Pink). Selfing Rr × Rr produces F2 in 1 RR (Red, 25%) : 2 Rr (Pink, 50%) : 1 rr (White, 25%).",
    ["F1: all Rr (Pink).", "F2: 1 RR (25% Red) : 2 Rr (50% Pink) : 1 rr (25% White) → Option (D)."],
    "Incomplete dominance F2 = 1:2:1 (25% Red : 50% Pink : 25% White).",
    "Watch option order! (D) mein 25% Red : 50% Pink : 25% White hai.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.3)", kw: ["snapdragon", "1:2:1"] }
  ),

  mcq(
    56, 2024, "Easy", T_DIS, S_CHR_D,
    "In which of the following chromosomal disorders do individuals have short stature, underdeveloped feminine character and sterile ovaries?",
    ["Down's syndrome", "Turner's syndrome", "Klinefelter's syndrome", "Patau's syndrome"],
    1,
    "(B) Turner's syndrome",
    ["Which syndrome results from loss of one X chromosome (45, X0) in females?"],
    "Turner's syndrome (45, X0; 44 + X0) is caused by absence of one X chromosome. Affected females have short stature, rudimentary (sterile) ovaries, and underdeveloped secondary sexual characters.",
    ["Karyotype: 44 + X0 (45 chromosomes).", "Features: short stature, sterile rudimentary ovaries, underdeveloped feminine characters."],
    "45, X0 = Turner's (short + sterile female).",
    "Chhota kad + sterile ovaries = Turner's syndrome (45, X0).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.3)", kw: ["turner syndrome", "45 X0"] }
  ),

  mcq(
    57, 2024, "Easy", T_DIS, S_CHR_D,
    "In which of the following chromosomal disorders do the individuals have short stature, small head, furrowed tongue and partially open mouth?",
    ["Turner's syndrome", "Down's syndrome", "Klinefelter's syndrome", "Edwards' syndrome"],
    1,
    "(B) Down's syndrome",
    ["Which autosomal disorder results from trisomy of chromosome 21?"],
    "Down's syndrome (trisomy 21; 47 chromosomes) produces short stature, small round head, furrowed tongue, partially open mouth, broad palm with characteristic palm crease, and retarded physical/mental development.",
    ["Trisomy 21 → extra copy of chromosome 21.", "Key textbook features: small round head, furrowed tongue, partially open mouth."],
    "Furrowed tongue + open mouth + small head = Down's syndrome.",
    "Chhota gol sar, furrowed tongue aur khula munh = Down's syndrome (Trisomy 21).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.3)", kw: ["down syndrome", "trisomy 21"] }
  ),

  mcq(
    58, 2024, "Medium", T_DIS, S_PED,
    "Identify the category of genetic disorder depicted in the pedigree chart given below:",
    ["X-Linked recessive", "X-Linked dominant", "Autosomal recessive", "Autosomal dominant"],
    0,
    "(A) X-Linked recessive",
    ["Trace transmission from unaffected mother → affected son & carrier daughter → affected grandson."],
    "Unaffected parents produce an affected son and a phenotypically normal carrier daughter whose son is affected. Male-exclusive expression skipping via a carrier female is classic X-linked recessive inheritance.",
    ["Skips a generation → recessive.", "Exclusively males affected via carrier daughter → X-linked recessive."],
    "Carrier daughter transmits to son only = X-linked recessive.",
    "Sirf males affected aur maa/beti carrier bankar pass kare → X-linked recessive.",
    {
      img: "c12-bio-ch04-q58-xlinked-pedigree",
      alt: "Three-generation pedigree chart showing unaffected parents, affected son, carrier daughter, and affected grandson",
      ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.1–4.7.2)",
      kw: ["x-linked recessive", "pedigree"],
    }
  ),

  mcq(
    59, 2024, "Easy", T_DIS, S_CHR_D,
    "Turner's syndrome in humans occurs due to:",
    ["Aneuploidy", "Euploidy", "Polyploidy", "Autosomal abnormality"],
    0,
    "(A) Aneuploidy",
    ["Define gain or loss of one/few chromosomes vs whole chromosome sets."],
    "Aneuploidy is the failure of chromatid segregation during cell division leading to gain or loss of a chromosome(s). Turner's syndrome (45, X0) results from loss of one X chromosome (sex-chromosomal monosomy = aneuploidy).",
    ["Loss of 1 chromosome (2n − 1 = 45) → monosomy → type of aneuploidy.", "Euploidy/polyploidy involve entire chromosome sets (3n, 4n)."],
    "Loss/gain of 1 chromosome = Aneuploidy.",
    "Ek chromosome kam ya zyada hona = Aneuploidy (Turner's = 45, X0).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.3)", kw: ["turner syndrome", "aneuploidy"] }
  ),

  mcq(
    60, 2024, "Easy", T_PLEIO, S_PLEIO_S,
    "A single gene that controls the expression of more than one trait is said to show:",
    ["Multiple allelism", "Polygenic inheritance", "Incomplete dominance", "Pleiotropism"],
    3,
    "(D) Pleiotropism",
    ["Contrast 1 gene → many traits vs many genes → 1 trait."],
    "When a single gene exhibits multiple phenotypic expressions, the phenomenon is called pleiotropy (pleiotropism) — e.g. phenylketonuria (PKU) and starch synthesis/seed shape in pea.",
    ["1 gene → >1 phenotypic trait = Pleiotropism.", "Many genes → 1 trait = Polygenic inheritance."],
    "1 gene, many traits = Pleiotropism.",
    "Ek gene, kayi traits = Pleiotropism!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.3)", kw: ["pleiotropy", "pleiotropism"] }
  ),

  mcq(
    61, 2024, "Easy", T_DIS, S_MEND_D,
    "If both the parents are carriers for thalassaemia, the chances of an afflicted child to be born to them is:",
    ["25%", "50%", "75%", "100%"],
    0,
    "(A) 25%",
    ["Thalassemia is an autosomal recessive disorder: carrier × carrier = Aa × Aa."],
    "Both parents are heterozygous carriers (Aa × Aa). Offspring: 25% AA (normal), 50% Aa (carriers), and 25% aa (afflicted with thalassemia).",
    ["Cross: Aa × Aa → 1 AA : 2 Aa : 1 aa.", "Afflicted (aa) = 1/4 = 25%."],
    "Carrier × Carrier (recessive) = 25% affected.",
    "Dono parents carrier (Aa × Aa) → 25% chance ki baccha disease wala (aa) ho.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.2)", kw: ["thalassemia", "carrier cross"] }
  ),

  mcq(
    62, 2024, "Easy", T_SEX, S_HETERO,
    "Assertion (A): In birds the sex of the offspring is determined by males.\nReason (R): Males are homogametic while females are heterogametic.",
    AR_OPTS,
    3,
    "(D) Assertion (A) is false, but Reason (R) is true.",
    ["Who determines sex in birds (ZZ male × ZW female)?"],
    "In birds, males are ZZ (homogametic — produce only Z sperms) and females are ZW (heterogametic — produce Z and W eggs). Therefore, Reason (R) is TRUE, and the sex of offspring is determined by FEMALES (not males), making Assertion (A) FALSE.",
    [
      "(A) False — sex in birds is determined by the heterogametic FEMALE (ZW).",
      "(R) True — males are ZZ (homogametic), females are ZW (heterogametic).",
    ],
    "Birds: ♀ ZW decides sex → (A) false, (R) true → (D).",
    "Birds mein male ZZ sab same sperm banata hai; female ZW decide karti hai → (D).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.5)", kw: ["birds", "zz-zw", "female heterogamety"] }
  ),

  mcq(
    63, 2024, "Easy", T_DIS, S_CHR_D,
    "A person with trisomy of 21st chromosome shows:\n(i) Furrowed tongue\n(ii) Characteristic palm crease\n(iii) Rudimentary ovaries\n(iv) Gynaecomastia\nSelect the correct option:",
    ["(ii) and (iv)", "(i), (ii) and (iv)", "(ii) and (iii)", "(i) and (ii)"],
    3,
    "(D) (i) and (ii)",
    ["Separate Down's syndrome (trisomy 21) symptoms from Turner's and Klinefelter's symptoms."],
    "Trisomy 21 causes Down's syndrome, characterised by furrowed tongue (i) and broad palm with characteristic palm crease (ii) — note: correcting an inaccurate explanation in the source compilation PDF that mislabelled (ii) as 'slanting eyes'. Rudimentary ovaries (iii) = Turner's syndrome; Gynaecomastia (iv) = Klinefelter's syndrome.",
    [
      "(i) Furrowed tongue → Down's syndrome ✓",
      "(ii) Characteristic palm crease → Down's syndrome ✓",
      "(iii) Rudimentary ovaries → Turner's syndrome ✗",
      "(iv) Gynaecomastia → Klinefelter's syndrome ✗",
    ],
    "Down's = furrowed tongue + palm crease → (i) & (ii).",
    "(iii) Turner's aur (iv) Klinefelter's ka symptom hai; Down's mein (i) aur (ii) hote hain.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.3)", kw: ["trisomy 21", "down syndrome"] }
  ),

  mcq(
    64, 2024, "Easy", T_DIS, S_PED,
    "Study the pedigree chart of a family showing the inheritance pattern of a certain disorder. Select the option that correctly identifies the nature of the trait depicted in the pedigree chart.",
    ["Dominant X - linked", "Recessive X - linked", "Autosomal dominant", "Autosomal recessive"],
    3,
    "(D) Autosomal recessive",
    ["Unaffected parents in Gen I give rise to both an affected son and an affected daughter."],
    "Unaffected parents produce affected children (skips generation → recessive). Because an affected daughter arises from an unaffected father, X-linked recessive is ruled out — proving autosomal recessive inheritance (NCERT Fig. 4.14b).",
    [
      "Unaffected parents → affected offspring → Recessive.",
      "Affected daughter from unaffected father rules out X-linked recessive → Autosomal recessive.",
    ],
    "Unaffected father + affected daughter = Autosomal recessive.",
    "Normal parents ke affected beta aur beti dono → Autosomal recessive.",
    {
      img: "c12-bio-ch04-q64-autosomal-recessive",
      alt: "Three-generation pedigree chart showing unaffected parents with affected son and daughter",
      ncertRef: "NCERT Class 12 Biology, Ch. 4 (Fig. 4.14b)",
      kw: ["autosomal recessive", "pedigree"],
    }
  ),

  mcq(
    65, 2024, "Easy", T_CHROM, S_LINKAGE,
    "Which one of the following chromosomal event will not result in genetic variation amongst the offsprings?",
    ["Independent assortment", "Crossing over", "Linkage", "Mutation"],
    2,
    "(C) Linkage",
    ["Which phenomenon preserves parental gene combinations instead of reshuffling them?"],
    "Linkage keeps alleles on the same chromosome inherited together as parental combinations, suppressing recombination and therefore NOT generating new genetic variation. Independent assortment, crossing over, and mutation all create variation.",
    [
      "Independent assortment, crossing over, and mutation generate new allele combinations.",
      "Linkage restricts recombination → preserves parental combinations (no new variation).",
    ],
    "Linkage = preserves parental (NO new variation).",
    "Linkage genes ko baandh kar rakhta hai, naye combinations nahi banata!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.4)", kw: ["linkage", "variation"] }
  ),

  mcq(
    66, 2023, "Medium", T_CHROM, S_LINKAGE,
    "Which one of the following processes results in the production of recombinants in future generations?\n(i) Mutation\n(ii) Independent assortment during meiosis I\n(iii) Independent assortment during meiosis II\n(iv) Crossing over of bivalents",
    ["(iv) only", "(ii) and (iv)", "(i), (ii) and (iii)", "(i), (ii), (iii) and (iv)"],
    1,
    "(B) (ii) and (iv)",
    ["Distinguish recombination events in meiosis I from mutation and meiosis II."],
    "Genetic recombinants (reshuffled allelic combinations) arise from two meiotic processes during meiosis I: (ii) independent assortment of homologous chromosomes at metaphase I and (iv) crossing over of non-sister chromatids of bivalents at pachytene. Mutation creates new alleles rather than recombination of existing ones.",
    [
      "(i) Mutation creates new alleles, not meiotic recombinants.",
      "(ii) Independent assortment in meiosis I produces recombinants ✓",
      "(iii) Independent assortment is a meiosis I event (homologous pairs), not meiosis II.",
      "(iv) Crossing over of bivalents produces recombinants ✓",
    ],
    "Recombinants = Indep. assortment (Meiosis I) + Crossing over → (ii) & (iv).",
    "Recombination ke 2 engine: Meiosis I ka independent assortment (ii) aur crossing over (iv).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.4)", kw: ["recombinants", "crossing over", "meiosis I"] }
  ),

  mcq(
    67, 2023, "Easy", T_SEX, S_HETERO,
    "Assertion (A): Birds like pigeon have heterogametic females whereas the males are homogametic.\nReason (R): In pigeons, females have Z and W sex chromosomes whereas males have ZZ sex chromosomes.",
    AR_OPTS,
    0,
    "(A) Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
    ["Does ZW female / ZZ male directly explain female heterogamety and male homogamety?"],
    "Both statements are true and Reason (R) directly explains Assertion (A): because female pigeons possess two different sex chromosomes (ZW), they produce two egg types (heterogametic), while ZZ males produce only Z-bearing sperms (homogametic).",
    [
      "(R) True — pigeon females = ZW, males = ZZ.",
      "(A) True — ZW makes females heterogametic, ZZ makes males homogametic.",
      "(R) directly explains (A) → Option (A).",
    ],
    "ZW female (2 egg types) + ZZ male (1 sperm type) → (A).",
    "Female ZW hai isliye heterogametic, male ZZ hai isliye homogametic → (A).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.5)", kw: ["pigeon", "zw", "female heterogamety"] }
  ),

  mcq(
    68, 2023, "Medium", T_CHROM, S_LINKAGE,
    "Three genes R, S and T are located on the same chromosome. If the recombinant percentage between R and S is 20%, R and T is 35% and S and T is 15% respectively, can you predict the correct order of these genes on the chromosome?",
    ["R-T-S", "R-S-T", "S-R-T", "S-T-R"],
    1,
    "(B) R-S-T",
    ["Place the two genes with the LARGEST recombination distance (35%) at the two ends."],
    "Map distance is directly proportional to recombination frequency (1% = 1 cM). R–T = 35% is the largest distance, so R and T occupy the ends. Since R–S (20%) + S–T (15%) = 35%, gene S lies strictly between R and T — giving order R–S–T (note: uses the actual stem values 20/35/15%, fixing the source PDF explanation that cited 5/7/12%).",
    [
      "Largest distance = R–T = 35 cM → R and T at ends.",
      "Check middle gene S: R–S (20) + S–T (15) = 35 = R–T.",
      "Correct gene sequence = R–S–T (Option B).",
    ],
    "20 + 15 = 35 → S sits between R and T → R–S–T.",
    "Sabse bada distance R–T (35%) ends par rakho; 20+15=35, toh beech mein S → R–S–T.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.4)", kw: ["gene mapping", "recombination frequency"] }
  ),

  mcq(
    69, 2023, "Easy", T_POLY, S_POLY_S,
    "Assertion (A): In humans the genotype with all the dominant alleles (AABBCC) will have the darkest skin colour.\nReason (R): In a polygenic trait, phenotype reflects the contribution of each allele.",
    AR_OPTS,
    0,
    "(A) Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
    ["Recall additive effect of polygenes (A, B, C) on human melanin/skin colour."],
    "Human skin colour is a polygenic trait controlled by three genes (A, B, C) with additive effects: each dominant allele contributes equally to melanin production. Hence AABBCC produces the darkest skin colour (aabbcc = lightest). Both (A) and (R) are true and (R) explains (A).",
    [
      "(R) True — every dominant allele contributes additively to the phenotype.",
      "(A) True — AABBCC carries all 6 dominant alleles → darkest skin colour.",
      "(R) directly explains (A) → Option (A).",
    ],
    "Polygenic = additive contribution of each allele → AABBCC darkest → (A).",
    "Har dominant allele melanin badhata hai (additive effect), isliye AABBCC sabse dark → (A).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.2)", kw: ["polygenic inheritance", "skin colour"] }
  ),

  sub(
    70, 1, 2023, "Medium", T_DIS, S_PED,
    "Study the pedigree chart (individuals A–H) and answer: Is the disease sex-linked or autosomal as per the chart? Give reasons in support of your answer.",
    "Sex-linked (X-linked) recessive — an affected father (A) passes the trait through his unaffected carrier daughter (E) to her affected son (H), while males are predominantly affected.",
    ["Trace transmission across generations from affected male A to grandson H via unaffected daughter E."],
    "The disorder shown in the reconstructed A–H pedigree is X-linked (sex-linked) recessive. Reasons: (1) it passes from affected male A → unaffected carrier daughter E → affected grandson H (criss-cross inheritance); (2) no affected male (A) passes the trait to his normal son (C); (3) daughter D is affected because her carrier mother (B) and affected father (A) each contribute an Xᵃ allele.",
    [
      "Observation 1: Skips from affected male A through carrier daughter E to grandson H.",
      "Observation 2: Father A does NOT transmit the trait to son C (rules out Y-linked/dominant male-to-male).",
      "Conclusion: Sex-linked (X-linked) recessive disorder.",
    ],
    "A → carrier E → H (criss-cross) = X-linked recessive.",
    "Affected dad (A) se carrier beti (E) aur phir grandson (H) — yeh criss-cross X-linked recessive pattern hai.",
    {
      img: "c12-bio-ch04-q70-73-pedigree",
      alt: "Reconstructed reference pedigree chart showing individuals A to H across three generations",
      ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.1)",
      kw: ["pedigree A-H", "sex-linked recessive"],
    }
  ),

  sub(
    71, 1, 2023, "Easy", T_DIS, S_PED,
    "Referring to the same pedigree chart (individuals A–H): Is it a recessive or a dominant disorder?",
    "Recessive disorder.",
    ["Check unaffected parents E and G who have an affected child H."],
    "It is a RECESSIVE disorder because two phenotypically unaffected parents (E and G) produce an affected son (H). A dominant trait cannot skip a generation between two unaffected parents.",
    [
      "Couple E (unaffected) × G (unaffected) produce affected child H.",
      "Trait skips a generation → Recessive disorder.",
    ],
    "Normal E × Normal G → Affected H = Recessive.",
    "Unaffected parents E aur G ka affected beta H hai — isliye yeh recessive disorder hai.",
    {
      img: "c12-bio-ch04-q70-73-pedigree",
      alt: "Reconstructed reference pedigree chart showing individuals A to H across three generations",
      ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.1)",
      kw: ["pedigree A-H", "recessive disorder"],
    }
  ),

  sub(
    72, 1, 2023, "Medium", T_DIS, S_PED,
    "Referring to the same pedigree chart (individuals A–H): Write the genotypes of the individuals 'C', 'D' and 'H'. (Note: the source PDF misprinted 'E' in place of 'H' in its answer text.)",
    "C = XᴬY (unaffected male); D = XᵃXᵃ (affected female); H = XᵃY (affected male).",
    ["Use Xᴬ (normal) and Xᵃ (recessive disease allele) on the reconstructed A–H chart."],
    "With allele 'a' denoting the X-linked recessive allele: A = XᵃY, B = XᴬXᵃ (carrier). Their children: C (unaffected male) = XᴬY; D (affected female) = XᵃXᵃ (one Xᵃ from A, one from B); E (unaffected carrier female) = XᴬXᵃ; F (affected male) = XᵃY. E × normal male G (XᴬY) yields affected grandson H = XᵃY.",
    [
      "C is an unaffected male → XᴬY.",
      "D is an affected female → XᵃXᵃ.",
      "H is an affected male (son of E × G) → XᵃY.",
    ],
    "C = XᴬY, D = XᵃXᵃ, H = XᵃY.",
    "C normal male (XᴬY), D affected female (XᵃXᵃ), H affected male (XᵃY).",
    {
      img: "c12-bio-ch04-q70-73-pedigree",
      alt: "Reconstructed reference pedigree chart showing individuals A to H across three generations",
      ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.1)",
      kw: ["pedigree A-H", "genotypes"],
    }
  ),

  sub(
    73, 1, 2023, "Medium", T_DIS, S_PED,
    "Referring to the pedigree chart (individuals A–H):\n(a) If the female 'D' marries a normal man, what will be the probability of their daughter being a sufferer of this disease?\nOR\n(b) If the mother 'B' is a carrier of the disease, what will be the probability of their daughter being a sufferer of this disease?",
    "(a) 0% (no daughter suffers; 100% daughters are carriers XᴬXᵃ).\nOR (b) 50% (1/2 of daughters are affected XᵃXᵃ; 1/2 are carriers XᴬXᵃ).",
    ["Cross D (XᵃXᵃ) × XᴬY for part (a), and B (XᴬXᵃ) × A (XᵃY) for part (b)."],
    "(a) Affected female D (XᵃXᵃ) × normal man (XᴬY): every daughter gets Xᴬ from her father and Xᵃ from her mother → genotype XᴬXᵃ (carrier, phenotypically normal). Probability of a suffering daughter = 0 (0%).\nOR (b) Carrier mother B (XᴬXᵃ) × affected father A (XᵃY): daughters get Xᵃ from father and either Xᴬ (50% XᴬXᵃ carrier) or Xᵃ (50% XᵃXᵃ sufferer) from mother. Probability of a suffering daughter = 1/2 (50%).",
    [
      "(a) XᵃXᵃ × XᴬY → daughters are all XᴬXᵃ → 0% sufferer.",
      "(b) XᴬXᵃ × XᵃY → daughters are 50% XᴬXᵃ : 50% XᵃXᵃ → 50% sufferer.",
    ],
    "(a) D × normal = 0% daughter affected; (b) B × A = 50% daughter affected.",
    "(a) Normal papa beti ko Xᴬ dega → 0% sufferer; (b) A (XᵃY) × B (XᴬXᵃ) → 50% sufferer beti.",
    {
      img: "c12-bio-ch04-q70-73-pedigree",
      alt: "Reconstructed reference pedigree chart showing individuals A to H across three generations",
      ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.1)",
      kw: ["pedigree A-H", "probability"],
    }
  ),

  mcq(
    74, 2023, "Easy", T_MENDEL, S_MONO,
    "Assertion (A): In a monohybrid cross between tall plants and dwarf plants, the F2 generation showed tall and dwarf plants in the ratio of 3:1.\nReason (R): There is no blending of traits/characters in the F2 generation.",
    AR_OPTS,
    0,
    "(A) Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
    ["Does discrete segregation (no blending) explain why recessive dwarf reappears as 1 out of 4?"],
    "In Mendel's monohybrid cross, alleles remain discrete and segregate cleanly without blending during gamete formation, so both tall and dwarf traits reappear unaltered in the classic 3:1 F2 ratio. Both (A) and (R) are true and (R) explains (A).",
    [
      "(A) True — F2 phenotypic ratio is 3 tall : 1 dwarf.",
      "(R) True — alleles do not blend; they segregate unchanged (Law of Segregation).",
      "(R) explains why parental phenotypes reappear intact in 3:1 → (A).",
    ],
    "No blending → pure reappearance in 3:1 ratio → (A).",
    "Traits blend nahi hote, isliye F2 mein 3:1 ratio mein wapas saaf dikhte hain → (A).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.2)", kw: ["law of segregation", "no blending"] }
  ),

  mcq(
    75, 2023, "Easy", T_SEX, S_BEE,
    "Which of the following statements are true about the males in a colony of honey bees?\n(i) They have 16 chromosomes per cell.\n(ii) They produce sperms by meiosis.\n(iii) They have a grandfather but no father.\n(iv) All males in the colony are haploid except one.",
    ["(i) and (iii) only", "(ii) and (iii) only", "(iii) and (iv) only", "(ii) and (iv) only"],
    0,
    "(A) (i) and (iii) only",
    ["Remember male honey bees (drones) are haploid (n=16), produce sperm by MITOSIS, and develop parthenogenetically."],
    "Male honey bees (drones) develop from unfertilised eggs (parthenogenesis), so they are ALL haploid (n = 16 chromosomes — (i) is true), have a maternal grandfather but NO father ((iii) is true), and form sperms by MITOSIS (not meiosis — (ii) is false). Statement (iv) is false because ALL drones are haploid (corrected from the source PDF's unrelated human/Drosophila explanation).",
    [
      "(i) True — drones have 16 chromosomes (n).",
      "(ii) False — drones produce sperms by MITOSIS.",
      "(iii) True — no father, but a maternal grandfather.",
      "(iv) False — ALL drones in the colony are haploid.",
    ],
    "Drones: n=16, mitosis, grandfather/no father → (i) & (iii).",
    "Male honey bee haploid (16), mitosis se sperm banata hai, grandfather hota hai father nahi → (A).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.5.2)", kw: ["honey bee", "drone", "haplodiploidy"] }
  ),

  mcq(
    76, 2020, "Easy", T_DIS, S_MEND_D,
    "The autosomal disorder/disease in humans is:",
    ["Colour blindness", "Thalassemia", "Haemophilia", "Turner's Syndrome"],
    1,
    "(B) Thalassemia",
    ["Eliminate the two X-linked disorders and the sex-chromosomal aneuploidy."],
    "Thalassemia is an autosomal recessive blood disorder (linked to genes on chromosome 16 for α-thalassemia and chromosome 11 for β-thalassemia). Colour blindness and haemophilia are X-linked recessive, while Turner's syndrome is a sex-chromosome aneuploidy (45, X0).",
    [
      "Colour blindness & haemophilia → X-linked recessive.",
      "Turner's syndrome → sex chromosome monosomy (X0).",
      "Thalassemia → autosomal recessive Mendelian disorder.",
    ],
    "Thalassemia = Autosomal recessive.",
    "Baaki teeno sex-chromosome se jude hain; Thalassemia autosomal hai!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.2)", kw: ["thalassemia", "autosomal disorder"] }
  ),

  sub(
    77, 1, 2019, "Easy", T_DIS, S_CHR_D,
    "Name a human genetic disorder due to the following:\n(a) An additional X-chromosome in a male\n(b) Deletion of one X-chromosome in a female\nOR\nState what does aneuploidy lead to.",
    "(a) Klinefelter's syndrome (47, XXY). (b) Turner's syndrome (45, X0).\nOR: Aneuploidy leads to gain or loss of one or more chromosomes (e.g. trisomy/monosomy), causing chromosomal disorders.",
    ["Match XXY and X0 to their named syndromes."],
    "(a) An additional X-chromosome in a male gives karyotype 44 + XXY = 47, causing Klinefelter's syndrome. (b) Loss of one X-chromosome in a female gives karyotype 44 + X0 = 45, causing Turner's syndrome.\nOR: Failure of chromatid segregation during cell division causes aneuploidy (gain/loss of chromosomes), resulting in conditions like Down's syndrome (trisomy 21), Klinefelter's syndrome, and Turner's syndrome.",
    [
      "(a) 44 + XXY → Klinefelter's syndrome.",
      "(b) 44 + X0 → Turner's syndrome.",
      "OR: Aneuploidy → trisomy (2n+1) or monosomy (2n−1) chromosomal disorders.",
    ],
    "XXY = Klinefelter's; X0 = Turner's.",
    "Extra X male mein Klinefelter's; missing X female mein Turner's.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.3)", kw: ["klinefelter", "turner", "aneuploidy"] }
  ),

  sub(
    78, 1, 2019, "Easy", T_MENDEL, S_INCOMP,
    "Name the pattern of inheritance where F1 phenotype:\n(a) resembles only one of the two parents.\n(b) does not resemble either of the two parents and is in between the two.",
    "(a) Complete dominance (Law of Dominance). (b) Incomplete dominance.",
    ["Compare Mendel's pea flower cross with snapdragon (Antirrhinum) flower cross."],
    "(a) When the F1 phenotype matches only the dominant parent (e.g. tall × dwarf pea → tall), it is complete dominance. (b) When F1 shows an intermediate phenotype between both parents (e.g. red × white snapdragon → pink), it is incomplete dominance.",
    [
      "(a) Complete dominance — e.g. Tt expresses only Tall.",
      "(b) Incomplete dominance — e.g. Rr expresses Pink (intermediate).",
    ],
    "Matches one parent = Dominance; Intermediate = Incomplete dominance.",
    "Ek parent jaisa = Complete dominance; beech ka = Incomplete dominance.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.2–4.1.3)", kw: ["dominance", "incomplete dominance"] }
  ),

  sub(
    79, 1, 2017, "Easy", T_CHROM, S_SUTTON,
    "State the fate of a pair of autosomes during gamete formation.",
    "A pair of homologous autosomes segregates (separates) during meiosis I so that each gamete receives only one chromosome of the pair.",
    ["Relate Mendel's Law of Segregation to chromosomal behaviour at Anaphase I."],
    "During gamete formation (meiosis I, anaphase I), homologous autosomes separate independently from each other, ensuring each haploid gamete carries only one member (one allele) of every autosomal pair.",
    [
      "Homologous autosomal pair aligns at metaphase I.",
      "Separates at anaphase I → each gamete receives one autosome from the pair.",
    ],
    "Segregation → 1 autosome per gamete.",
    "Meiosis mein dono homologous autosomes alag ho jaate hain — har gamete ko sirf ek milta hai.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.4)", kw: ["autosomes", "segregation"] }
  ),

  sub(
    80, 1, 2017, "Easy", T_SEX, S_HETERO,
    "Mention the combination(s) of sex chromosomes in a male and a female bird.",
    "Male bird: ZZ (homogametic). Female bird: ZW (heterogametic).",
    ["Birds reverse the human XX/XY pattern — females are heterogametic."],
    "Birds exhibit the ZZ–ZW sex-determination mechanism: males have two identical sex chromosomes (ZZ) and females have two different sex chromosomes (ZW).",
    ["Male bird = ZZ (homogametic).", "Female bird = ZW (heterogametic)."],
    "Birds: ♂ ZZ, ♀ ZW.",
    "Birds mein male ZZ aur female ZW hoti hai!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.5)", kw: ["birds", "zz-zw"] }
  ),

  sub(
    81, 1, 2017, "Easy", T_MENDEL, S_MONO,
    "Name the type of cross that would help to find the genotype of a pea plant bearing violet flowers.",
    "Test cross (crossing the violet-flowered plant with a homozygous recessive white-flowered plant, vv).",
    ["To distinguish VV from Vv, cross against the pure recessive phenotype."],
    "A test cross (violet plant × homozygous recessive white plant, vv) distinguishes homozygous dominant (VV → 100% violet) from heterozygous (Vv → 50% violet : 50% white).",
    ["Cross unknown violet plant with white (vv).", "All violet → VV; 1:1 violet : white → Vv."],
    "Unknown genotype → Test cross (× vv).",
    "Genotype pata karne ke liye hamesha recessive (vv) ke saath Test Cross karo.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.2)", kw: ["test cross", "violet flower"] }
  ),

  sub(
    82, 1, 2016, "Easy", T_SEX, S_BEE,
    "A male honeybee has 16 chromosomes whereas its female has 32 chromosomes. Give one reason.",
    "Male honeybees (drones) develop from unfertilised eggs by parthenogenesis (haploid, n = 16), whereas females develop from fertilised eggs (diploid, 2n = 32).",
    ["Recall haplodiploidy in honey bees."],
    "Honey bees follow haplodiploid sex determination: males (drones) develop parthenogenetically from unfertilised haploid eggs (n = 16), whereas females (queen and workers) arise from fertilised diploid zygotes (2n = 32).",
    ["Unfertilised egg (n = 16) → Male (drone).", "Fertilised egg (n + n = 32) → Female (queen/worker)."],
    "Male = unfertilised (n=16); Female = fertilised (2n=32).",
    "Male unfertilised egg se banta hai (n=16), female fertilised egg se (2n=32).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.5.2)", kw: ["honey bee", "parthenogenesis"] }
  ),

  sub(
    83, 1, 2015, "Easy", T_MENDEL, S_EXP,
    "A geneticist interested in studying variations and patterns of inheritance in living beings prefers to choose organisms for experiments with shorter life cycle. Provide a reason.",
    "A shorter life cycle enables the researcher to study many generations and analyse large numbers of progeny quickly within a short span of time.",
    ["Think why both Mendel (pea) and Morgan (Drosophila, 2-week cycle) picked fast-reproducing species."],
    "Organisms with a short life cycle allow geneticists to observe several successive generations quickly, obtain statistically reliable large sample sizes, and trace inheritance patterns rapidly (e.g. Drosophila completes its life cycle in ~2 weeks).",
    ["Short life cycle → multiple generations in less time → faster, statistically robust inheritance analysis."],
    "Short cycle = many generations quickly.",
    "Chhota life cycle hoga toh kam time mein bahut saari generations study kar paoge.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.4)", kw: ["short life cycle", "drosophila"] }
  ),

  sub(
    84, 1, 2012, "Easy", T_MENDEL, S_EXP,
    "A garden pea plant produced axial white flowers. Another of the same species produced terminal violet flowers. Identify the dominant traits.",
    "Axial flower position and Violet flower colour.",
    ["Check Mendel's Table 4.1 for flower position and flower colour."],
    "In Pisum sativum, axial flower position is dominant over terminal flower position, and violet flower colour is dominant over white flower colour.",
    ["Flower position: Axial (dominant) vs Terminal (recessive).", "Flower colour: Violet (dominant) vs White (recessive)."],
    "Dominant: Axial + Violet.",
    "Axial position aur Violet colour dono dominant traits hain.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Table 4.1)", kw: ["dominant traits", "axial", "violet"] }
  ),

  sub(
    85, 1, 2010, "Easy", T_DIS, S_MEND_D,
    "Name one autosomal dominant and one autosomal recessive Mendelian disorder in humans.",
    "Autosomal dominant: Myotonic dystrophy. Autosomal recessive: Sickle-cell anaemia (also Phenylketonuria / Thalassemia / Cystic fibrosis).",
    ["Recall the two textbook pedigree examples in NCERT Fig. 4.14."],
    "NCERT illustrates Myotonic dystrophy (Fig. 4.14a) as an autosomal dominant disorder and Sickle-cell anaemia (Fig. 4.14b) as an autosomal recessive Mendelian disorder (other valid autosomal recessive examples: phenylketonuria, thalassemia).",
    ["Autosomal dominant: Myotonic dystrophy.", "Autosomal recessive: Sickle-cell anaemia (or PKU / Thalassemia)."],
    "AD = Myotonic dystrophy; AR = Sickle-cell anaemia.",
    "Autosomal dominant = Myotonic dystrophy; Autosomal recessive = Sickle-cell anaemia.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Fig. 4.14)", kw: ["myotonic dystrophy", "sickle cell anaemia"] }
  ),
];
