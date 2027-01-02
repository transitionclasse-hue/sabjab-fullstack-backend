import {
  sub,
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

// Section B: Q86–Q125 (40 Qs × 2M = 80 marks · CBSE 2026–2003)
export const PART3 = [
  sub(
    86, 2, 2026, "Easy", T_SEX, S_HETERO,
    "(a) Analyse the following two cases of sex determination in different organisms:\nCase I: Males have (XO) sex chromosomes and females have two copies of same sex chromosome (XX).\nCase II: Females have two different sex chromosomes (ZW) and males have two copies of same sex chromosome (ZZ).\nIdentify the type of heterogamety in each case, giving one example of each.\nOR\n(b) (i) Differentiate between a DNA and RNA nucleotide.\n(ii) Name the two types of bonds present within a single nucleotide.",
    "(a) Case I: Male heterogamety (XX–XO) — e.g. Grasshopper. Case II: Female heterogamety (ZZ–ZW) — e.g. Birds (pigeon/fowl).\nOR (b) (i) DNA nucleotide has deoxyribose sugar & T (no U); RNA has ribose sugar (2'-OH) & U (no T). (ii) N-glycosidic bond (base–sugar) and phosphoester bond (sugar–phosphate).",
    ["Identify which sex produces TWO different gamete types in each case."],
    "(a) Case I shows MALE heterogamety (XX–XO type): males produce 50% X-bearing and 50% O-lacking sperms (e.g. grasshopper). Case II shows FEMALE heterogamety (ZZ–ZW type): females produce 50% Z-bearing and 50% W-bearing eggs (e.g. birds).\nOR (b)(i) DNA nucleotide contains 2-deoxyribose sugar and bases A, G, C, T; RNA nucleotide contains ribose sugar (2'-OH group) and bases A, G, C, U. (ii) Within one nucleotide: N-glycosidic linkage joins nitrogenous base to pentose sugar, and phosphoester linkage joins phosphate to the 5'-OH of sugar.",
    [
      "Case I (XO male): Male heterogamety — example: Grasshopper.",
      "Case II (ZW female): Female heterogamety — example: Birds.",
      "OR (b): Deoxyribose/T vs Ribose/U; bonds = N-glycosidic + phosphoester.",
    ],
    "XO = Male het (Grasshopper); ZW = Female het (Birds).",
    "Grasshopper mein male XO (heterogametic), birds mein female ZW (heterogametic).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.5; OR Ch. 5 Sec. 5.1)", kw: ["heterogamety", "xo", "zw"] }
  ),

  sub(
    87, 2, 2026, "Easy", T_MENDEL, S_EXP,
    "(a) Mendel published his work on inheritance in 1865, but it remained unnoticed for over three decades. State the reasons why his work was not recognised during his life time (4 points).\nOR\n(b) What is adaptive radiation? Give one example from any habitat.",
    "(a) (1) Poor communication/obscure journal; (2) Genes ('factors') as discrete unblended units were not accepted; (3) Use of mathematics in biology was unfamiliar; (4) No physical proof of factors or their material basis.\nOR (b) Evolution of different species in a given geographical area starting from a point and radiating to other habitats — e.g. Darwin's finches (Galápagos Islands) or Australian marsupials.",
    ["List the 4 classic NCERT reasons for delayed recognition of Mendel (1865–1900)."],
    "(a) Mendel's work remained unrecognised until 1900 because: (1) communication was poor and his paper was not widely circulated; (2) the concept of stable, discrete factors (genes) without blending was rejected by contemporaries used to continuous variation; (3) his mathematical/statistical approach was entirely new and unacceptable to biologists; (4) he provided no physical proof of where factors resided or what they were made of.\nOR (b) Adaptive radiation is the evolutionary process of producing diverse species from a single ancestral stock radiating to varied niches in a geographical area — e.g. Darwin's finches (beak diversity in Galápagos).",
    [
      "Limited communication/publicity.",
      "Discrete, non-blending factors rejected.",
      "Statistical/mathematical biology unfamiliar.",
      "No physical proof of factors.",
    ],
    "4 Cs: Communication, Concept (non-blending), Calculation (math), Concrete proof missing.",
    "4 reasons: publicity kam thi, blending nahi maana gaya, maths naya tha, physical proof nahi tha.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.4; OR Ch. 6 Sec. 6.4)", kw: ["mendel unrecognised", "adaptive radiation"] }
  ),

  sub(
    88, 2, 2026, "Medium", T_MENDEL, S_MONO,
    "(a) Is it possible for a trait to be inherited by an organism but not expressed in its phenotype? Justify and illustrate your answer with a suitable Mendelian Cross.\nOR\n(b) Explain the two major approaches used while sequencing the total DNA from a cell.",
    "(a) Yes — a recessive allele can be inherited silently in a heterozygote (e.g. Tt is tall, hiding dwarf allele 't') and reappear in F2 (TT × tt → F1 all Tt tall → F2 3 tall : 1 dwarf).\nOR (b) (1) Expressed Sequence Tags (ESTs): sequencing only genes expressed as RNA; (2) Sequence Annotation: sequencing the whole genome (coding + non-coding) and assigning functions.",
    ["Use Mendel's tall × dwarf monohybrid cross up to F2 to demonstrate carrier inheritance."],
    "(a) Yes. A recessive trait can be inherited without being expressed when masked by a dominant allele in a heterozygous state. Cross: pure Tall (TT) × Dwarf (tt) → F1: all Tt (phenotypically tall, yet every plant inherits the hidden 't' allele). On selfing F1 (Tt × Tt) → F2: 1 TT : 2 Tt : 1 tt — the unexpressed dwarf trait reappears in 25% of F2 plants.\nOR (b) HGP used two approaches: (1) ESTs (identifying all genes expressed as RNA); (2) Sequence Annotation (blind sequencing of entire coding + non-coding genome followed by functional assignment).",
    [
      "Answer: Yes (via heterozygosity/recessive masking).",
      "Cross: TT × tt → F1 all Tt (tall, carries 't').",
      "Self F1 (Tt × Tt) → F2 1 TT : 2 Tt : 1 tt (dwarf reappears).",
    ],
    "Hidden allele 't' survives in Tt and reappears in F2.",
    "Haan! Tt mein dwarf allele 't' chhupa rehta hai aur F2 mein wapas dikhta hai.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.2; OR Ch. 5 Sec. 5.9)", kw: ["recessive masking", "monohybrid cross"] }
  ),

  sub(
    89, 2, 2026, "Easy", T_SEX, S_HETERO,
    "What did Henking observe in his experiments on insects that led to the discovery of sex chromosome? How did his observation contribute to our understanding of sex determination?",
    "Henking (1891) observed a specific nuclear structure ('X-body') in exactly 50% of insect sperms after spermatogenesis. This later proved to be the X chromosome, explaining male heterogamety and sex determination.",
    ["Remember Henking's 1891 'X-body' observation."],
    "In 1891, Henking traced a specific nuclear structure during spermatogenesis in insects and noticed that 50% of sperms received it while 50% did not. He named it the 'X-body' (unable to explain its significance). Later studies established that the X-body was a chromosome — renamed the X chromosome — revealing that eggs fertilised by X-bearing sperms form females (XX) while those lacking it form males (XO).",
    [
      "Observation (1891): specific nuclear body ('X-body') passed to 50% of insect sperms.",
      "Contribution: identified as X chromosome, forming the basis of chromosomal sex determination (XX–XO / XX–XY).",
    ],
    "Henking → X-body in 50% sperms → X chromosome discovery.",
    "Henking ne 50% insect sperms mein ek body dekhi (X-body) — baad mein yahi X chromosome nikla.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.5)", kw: ["henking", "x-body"] }
  ),

  sub(
    90, 2, 2026, "Easy", T_MENDEL, S_EXP,
    "State any four reasons why Mendel succeeded in his genetic hybridisation experiments on garden peas.",
    "(1) Large sample size giving reliable statistics; (2) Studied one/two traits at a time with true-breeding lines; (3) Garden pea had short life cycle, easy self/cross-pollination & 7 distinct contrasting traits; (4) Maintained accurate quantitative records across generations.",
    ["Recall the 4 classic NCERT reasons behind Mendel's success (7 years, 1856–1863)."],
    "Mendel succeeded because: (1) he chose garden pea (Pisum sativum) with clear, contrasting true-breeding traits, bisexual flowers, easy artificial cross-pollination, and short life cycle; (2) he analysed large sample sizes, giving statistically credible ratios; (3) he studied one or two characters at a time instead of whole organisms; (4) he kept meticulous quantitative records over successive generations (1856–1863).",
    [
      "Ideal plant (Pisum sativum — 7 contrasting pairs, short cycle).",
      "True-breeding pure lines & controlled pollination.",
      "Large sample size & statistical/mathematical record keeping.",
      "Focused on 1–2 characters at a time.",
    ],
    "Plant + Pure lines + Large sample + Quantitative records.",
    "Sahi plant (pea), pure lines, bada sample size aur mathematical records — Mendel ki success ka raaz!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1)", kw: ["mendel success", "pisum sativum"] }
  ),

  sub(
    91, 2, 2026, "Easy", T_SEX, S_BEE,
    "Study the schematic cross between male and female honey bee given below and answer the questions:\n(a) Identify the cell division 'A' and 'B' that leads to gamete formation.\n(b) Name the process 'C' that leads to development of male honey bee.\n(c) What type of sex-determination pattern is this?",
    "(a) A = Meiosis (in 2n female queen); B = Mitosis (in n male drone). (b) C = Parthenogenesis. (c) Haplodiploid sex-determination system.",
    ["Female is 2n (32) and makes n (16) eggs; Male is already n (16) and makes n (16) sperms."],
    "In honey bees: (a) A = Meiosis (diploid queen 2n=32 undergoes reductional division to form haploid eggs n=16); B = Mitosis (haploid male drone n=16 cannot undergo meiosis, so it produces sperms n=16 via mitosis). (b) C = Parthenogenesis (unfertilised egg develops directly into a haploid male drone; fixing the source PDF error that mislabelled C as fertilisation). (c) Pattern = Haplodiploid sex-determination system (haplodiploidy).",
    [
      "A (2n → n) = Meiosis.",
      "B (n → n) = Mitosis.",
      "C (unfertilised egg → drone) = Parthenogenesis.",
      "System = Haplodiploidy.",
    ],
    "A = Meiosis, B = Mitosis, C = Parthenogenesis (Haplodiploidy).",
    "Queen (32→16) Meiosis, Drone (16→16) Mitosis, bina fertilisation Drone = Parthenogenesis!",
    {
      img: "c12-bio-ch04-q91-honeybee",
      alt: "Schematic diagram of honey bee haplodiploid sex determination labelled A, B and C",
      ncertRef: "NCERT Class 12 Biology, Ch. 4 (Fig. 4.12)",
      kw: ["honey bee", "parthenogenesis", "haplodiploidy"],
    }
  ),

  sub(
    92, 2, 2026, "Medium", T_CHROM, S_LINKAGE,
    "Study the figures given below (Morgan's Drosophila Cross A: y, w and Cross B: w, m) and answer: Identify in which of the crosses the strength of linkage between the genes is higher. Give reason in support of your answer.",
    "Cross A (yellow body 'y' and white eye 'w') shows higher strength of linkage because the two genes lie very close together on the X chromosome (only 1.3% recombination vs 37.2% in Cross B).",
    ["Compare the physical distance separating (y, w) in Cross A vs (w, m) in Cross B."],
    "Strength of linkage is inversely proportional to the physical distance between two genes on a chromosome. In Cross A, genes yellow (y) and white (w) lie VERY CLOSE together on the X chromosome, so crossing over rarely separates them (98.7% parental, only 1.3% recombinant — tight linkage). In Cross B, white (w) and miniature wing (m) are much farther apart (62.8% parental, 37.2% recombinant — loose linkage).",
    [
      "Cross A (y, w): closely placed → tight linkage (1.3% recombination).",
      "Cross B (w, m): farther apart → loose linkage (37.2% recombination).",
      "Higher linkage strength = Cross A.",
    ],
    "Closer genes = stronger linkage → Cross A (y, w: 1.3%).",
    "Jitne paas genes honge utni strong linkage hogi — Cross A (y, w) mein sirf 1.3% recombination!",
    {
      img: "c12-bio-ch04-q92-morgan-crosses",
      alt: "Morgan's Drosophila X-chromosome linkage diagram comparing gene distances in Cross A (y, w) and Cross B (w, m)",
      ncertRef: "NCERT Class 12 Biology, Ch. 4 (Fig. 4.11)",
      kw: ["morgan crosses", "linkage strength", "drosophila"],
    }
  ),

  sub(
    93, 2, 2025, "Medium", T_DIS, S_CHR_D,
    "Study the cross given below (Parents: 44 + XY × 44 + XX; Gametes: 22 + XY, 22 + 0, 22 + X, 22 + X; Offsprings: 1 and 2). Identify the abnormalities '1' and '2' in the offsprings and distinguish between them.",
    "1 = Klinefelter's syndrome (44 + XXY = 47); 2 = Turner's syndrome (44 + X0 = 45).",
    ["Add the chromosomes of the connected gametes: (22+XY)+(22+X) for '1' and (22+0)+(22+X) for '2'."],
    "Offspring '1' = (22 + XY) + (22 + X) = 44 + XXY (47 chromosomes) → Klinefelter's syndrome: tall sterile male with overall masculine development and gynaecomastia (feminine breast development). Offspring '2' = (22 + 0) + (22 + X) = 44 + X0 (45 chromosomes) → Turner's syndrome: short sterile female with rudimentary ovaries and lack of secondary sexual characters.",
    [
      "1: (22+XY) + (22+X) = 47, XXY → Klinefelter's syndrome (male, trisomy of sex chr, gynaecomastia).",
      "2: (22+0) + (22+X) = 45, X0 → Turner's syndrome (female, monosomy of sex chr, rudimentary ovaries).",
    ],
    "1 = 47,XXY (Klinefelter's); 2 = 45,X0 (Turner's).",
    "1 = extra X male (Klinefelter's); 2 = missing X female (Turner's).",
    {
      img: "c12-bio-ch04-q93-nondisjunction",
      alt: "Non-disjunction cross diagram linking (22+XY)+(22+X) to Offspring 1 and (22+0)+(22+X) to Offspring 2",
      ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.3)",
      kw: ["klinefelter", "turner", "nondisjunction"],
    }
  ),

  sub(
    94, 2, 2025, "Medium", T_MENDEL, S_INCOMP,
    "Study the pedigree chart showing the inheritance pattern of blood group in a family (individuals 1–9). Answer:\n(a) Give the possible genotypes of individual 1 and 2.\n(b) Which antigen or antigens will be present on the plasma membranes of the RBCs of individuals '5' and '8'?",
    "(a) Individual 1 (group B) = Iᴮi; Individual 2 (group A) = Iᴬi.\n(b) Individual 5 (group AB) = Both A and B antigens; Individual 8 (group O) = Neither A nor B antigen (no antigen).",
    ["Look at Gen II child 8 (blood group O = ii) — both parents 3 (B) and 4 (A) must carry allele 'i'."],
    "(a) Because child 8 has blood group O (ii), parents 3 (B) and 4 (A) must be Iᴮi and Iᴬi respectively — meaning the original parents 1 (B) and 2 (A) must both carry the recessive allele 'i': 1 = Iᴮi, 2 = Iᴬi (note: completes the exact subparts skipped in the source PDF).\n(b) Individual 5 has blood group AB (IᴬIᴮ) → BOTH A and B sugar-polymer antigens on RBC membrane. Individual 8 has blood group O (ii) → NEITHER A nor B antigen on RBC membrane.",
    [
      "Child 8 = O (ii) → Gen I couple 3 (B) & 4 (A) = Iᴮi and Iᴬi.",
      "Therefore parents 1 (B) = Iᴮi and 2 (A) = Iᴬi.",
      "Individual 5 (AB): both A & B antigens; Individual 8 (O): no antigen.",
    ],
    "1=Iᴮi, 2=Iᴬi; 5=A & B, 8=None.",
    "Child 8 (O) se prove hota hai ki 1=Iᴮi aur 2=Iᴬi. AB pe A&B dono antigen, O pe koi nahi.",
    {
      img: "c12-bio-ch04-q94-blood-pedigree",
      alt: "Three-generation ABO blood group pedigree chart labelled individuals 1 to 9",
      ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.3)",
      kw: ["abo pedigree", "rbc antigens"],
    }
  ),

  sub(
    95, 2, 2025, "Medium", T_DIS, S_CHR_D,
    "Study the two different crosses given below:\nCross I: 44+XX × 44+XY → gametes (23+X, 21+X) × (22+X, 22+Y); Offspring 1 = (23+X) + (22+X).\nCross II: 44+XX × 44+XY → gametes (22+XX, 22+0) × (22+X, 22+Y); Offspring 2 = (22+0) + (22+X).\nIdentify the abnormalities 1 and 2 in the offsprings and distinguish between them.",
    "1 = Down's syndrome (45 + XX = 47, trisomy 21 — autosomal aneuploidy). 2 = Turner's syndrome (44 + X0 = 45, monosomy X — sex-chromosomal aneuploidy).",
    ["Sum autosomes and sex chromosomes carefully for each fused pair."],
    "Cross I: Offspring 1 = (23 + X) + (22 + X) = 45 + XX (47 chromosomes) — autosomal trisomy (commonly Down's syndrome, trisomy 21): short stature, small round head, furrowed tongue, broad palm with characteristic crease, mental retardation. Cross II: Offspring 2 = (22 + 0) + (22 + X) = 44 + X0 (45 chromosomes) — Turner's syndrome (sex-chromosome monosomy): short sterile female with rudimentary ovaries and underdeveloped feminine traits.",
    [
      "1: 45 + XX (47) → extra autosome → Down's syndrome (trisomy 21).",
      "2: 44 + X0 (45) → missing X chromosome → Turner's syndrome (monosomy X).",
    ],
    "1 = 45+XX (Down's); 2 = 44+X0 (Turner's).",
    "23+22 = 45 autosomes (Down's); 22+0+X = 44+X0 (Turner's).",
    {
      img: "c12-bio-ch04-q95-two-crosses",
      alt: "Two non-disjunction crosses linking (23+X)+(22+X) to Offspring 1 and (22+0)+(22+X) to Offspring 2",
      ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.3)",
      kw: ["down syndrome", "turner syndrome", "nondisjunction"],
    }
  ),

  sub(
    96, 2, 2025, "Medium", T_DIS, S_PED,
    "Study the pedigree analysis of Myotonic dystrophy given below:\n(a) Write genotype of A, B, C and D.\n(b) Identify whether the trait is (i) Sex linked or autosomal, (ii) Dominant or recessive.",
    "(a) A = Dd (affected mother), B = dd (unaffected father), C = Dd (affected son), D = dd (unaffected daughter).\n(b) (i) Autosomal; (ii) Dominant.",
    ["Myotonic dystrophy is autosomal dominant — every unaffected person is homozygous recessive (dd)."],
    "Myotonic dystrophy is an autosomal dominant disorder (affects both sexes equally, appears in every generation). Using 'D' (dominant disease allele) and 'd' (normal): (a) B (unaffected father) = dd; A (affected mother with unaffected children) = Dd; C (affected son of Dd × dd) = Dd; D (unaffected daughter) = dd (exact genotypes supplied, fixing the source PDF omission). (b) (i) Autosomal, (ii) Dominant.",
    [
      "Unaffected individuals (B and D) MUST be dd.",
      "A is affected with both normal & affected progeny → Dd.",
      "C is affected son of A (Dd) × B (dd) → Dd.",
      "(b) Autosomal dominant.",
    ],
    "A=Dd, B=dd, C=Dd, D=dd — Autosomal dominant.",
    "Normal log = dd (B, D); affected log with normal parent/child = Dd (A, C).",
    {
      img: "c12-bio-ch04-q96-myotonic-abcd",
      alt: "Myotonic dystrophy pedigree chart with labelled individuals A, B, C and D",
      ncertRef: "NCERT Class 12 Biology, Ch. 4 (Fig. 4.14a)",
      kw: ["myotonic dystrophy", "pedigree genotypes"],
    }
  ),

  sub(
    97, 2, 2025, "Medium", T_DIS, S_CHR_D,
    "Study the two different crosses given below:\nCross I: 44+XX × 44+XY → (22+0) + (22+X) = Offspring '1'.\nCross II: 44+XY × 44+XX → (22+X) + (23+X) = Offspring '2'.\nIdentify the abnormalities '1' and '2' in the offsprings and distinguish between them.",
    "1 = Turner's syndrome (44 + X0 = 45, monosomy X). 2 = Down's syndrome (45 + XX = 47, trisomy 21).",
    ["Cross I loses a sex chromosome; Cross II gains an autosome."],
    "Cross I: Offspring '1' = (22 + 0) + (22 + X) = 44 + X0 (45) → Turner's syndrome: sterile female with rudimentary ovaries, short stature, underdeveloped feminine features. Cross II: Offspring '2' = (22 + X) + (23 + X) = 45 + XX (47) → Down's syndrome (trisomy 21): short stature, small round head, furrowed tongue, partially open mouth, palm crease, retarded physical/mental development.",
    [
      "1: 44 + X0 = 45 → Turner's syndrome (sex-chr monosomy).",
      "2: 45 + XX = 47 → Down's syndrome (autosomal trisomy 21).",
    ],
    "1 = 44+X0 (Turner's); 2 = 45+XX (Down's).",
    "Q95 ka ulta order: 1 = Turner's (44+X0), 2 = Down's (45+XX)!",
    {
      img: "c12-bio-ch04-q97-two-crosses",
      alt: "Two non-disjunction crosses linking (22+0)+(22+X) to Offspring 1 and (22+X)+(23+X) to Offspring 2",
      ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.3)",
      kw: ["turner syndrome", "down syndrome"],
    }
  ),

  sub(
    98, 2, 2025, "Easy", T_DIS, S_PED,
    "Study the given pedigree chart in which neither of the parents shows the trait but the trait is present in both male and female children.\n(a) Write about the trait, also explain the inheritance of such trait in the progeny on the basis of given pedigree chart.\n(b) Give one example of such trait in human beings.",
    "(a) Autosomal recessive trait — both unaffected parents are heterozygous carriers (Aa × Aa), producing affected homozygous recessive children (aa) of both sexes.\n(b) Sickle-cell anaemia (also Phenylketonuria or Thalassemia).",
    ["Unaffected parents producing both affected son and affected daughter = autosomal recessive."],
    "(a) The trait is AUTOSOMAL RECESSIVE. Since neither parent expresses the trait yet both a son and a daughter are affected, the parents must both be heterozygous carriers (Aa × Aa). When each parent contributes the recessive allele 'a', offspring inherit genotype 'aa' and express the disorder regardless of sex (25% chance each child).\n(b) Examples: Sickle-cell anaemia, Phenylketonuria, Thalassemia.",
    [
      "Skips generation → recessive.",
      "Both son and daughter affected from unaffected father → autosomal.",
      "Cross: Aa × Aa → 25% aa affected.",
      "Example: Sickle-cell anaemia / Thalassemia / PKU.",
    ],
    "Aa × Aa → affected son + daughter (aa) = Autosomal recessive.",
    "Normal parents ke affected beta-beti dono = Autosomal recessive (e.g. Sickle-cell anaemia).",
    {
      img: "c12-bio-ch04-q98-recessive-pedigree",
      alt: "Two-generation pedigree chart showing unaffected parents with an affected son and affected daughter",
      ncertRef: "NCERT Class 12 Biology, Ch. 4 (Fig. 4.14b)",
      kw: ["autosomal recessive", "pedigree"],
    }
  ),

  sub(
    99, 2, 2025, "Easy", T_DIS, S_MEND_D,
    "(a) Write two closely linked genes that control α-thalassemia.\n(b) Differentiate between thalassemia and sickle cell anaemia on the basis of their effect on globin molecule of haemoglobin.",
    "(a) HBA1 and HBA2 (on chromosome 16).\n(b) Thalassemia is a quantitative defect (reduced synthesis of globin chains); Sickle-cell anaemia is a qualitative defect (incorrectly functioning mutant β-globin chain, Glu → Val at position 6).",
    ["Recall the α-globin genes on chromosome 16 vs β-globin gene HBB on chromosome 11."],
    "(a) α-Thalassemia is controlled by two closely linked genes, HBA1 and HBA2, located on chromosome 16 of each parent (total 4 alleles).\n(b) Difference: Thalassemia is a QUANTITATIVE problem of synthesising too few globin molecules (α or β chains). Sickle-cell anaemia is a QUALITATIVE problem resulting from a point mutation producing a structurally faulty β-globin chain (Glu → Val at 6th position).",
    [
      "(a) HBA1 and HBA2 on chromosome 16.",
      "(b) Thalassemia = quantitative (less globin); Sickle-cell = qualitative (abnormal globin).",
    ],
    "α-thalassemia: HBA1 & HBA2 (chr 16). Quantity vs Quality.",
    "HBA1 aur HBA2 (chr 16) α-thalassemia control karte hain. Thalassemia = quantity, Sickle-cell = quality.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.2)", kw: ["hba1", "hba2", "alpha thalassemia"] }
  ),

  sub(
    100, 2, 2025, "Easy", T_DIS, S_CHR_D,
    "A karyotype of a human suffering from a certain disorder is given below (22 normal autosome pairs + sex chromosomes XXY):\n(a) Identify the disorder.\n(b) Write the symptoms of the disorder.\n(c) Give reason for such a disorder.",
    "(a) Klinefelter's syndrome (47, XXY). (b) Tall stature, overall masculine development with feminine features such as gynaecomastia, sterile. (c) Presence of an extra X chromosome (aneuploidy due to nondisjunction during meiosis).",
    ["Count the sex chromosomes highlighted in the red box: X, X, Y."],
    "(a) The karyotype shows 22 normal autosome pairs plus sex chromosomes XXY (47, XXY) — specifically Klinefelter's syndrome (note: source PDF vaguely listed three syndromes).\n(b) Symptoms: tall stature, overall masculine development alongside feminine characteristics such as breast development (gynaecomastia), sparse body hair, and sterility.\n(c) Cause: Nondisjunction (failure of chromatid segregation) during meiosis producing an abnormal gamete (22+XX egg × 22+Y sperm, or 22+XY sperm × 22+X egg).",
    [
      "(a) Karyotype 47, XXY → Klinefelter's syndrome.",
      "(b) Masculine build + gynaecomastia + sterile.",
      "(c) Nondisjunction causing an additional X chromosome.",
    ],
    "47, XXY = Klinefelter's syndrome (nondisjunction).",
    "Red box mein XXY hai — isliye yeh exact Klinefelter's syndrome (47, XXY) hai!",
    {
      img: "c12-bio-ch04-q100-karyotype-xxy",
      alt: "Human karyotype showing 22 normal autosome pairs and sex chromosomes X, X, Y highlighted",
      ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.3)",
      kw: ["karyotype", "klinefelter syndrome", "47 XXY"],
    }
  ),

  sub(
    101, 2, 2025, "Easy", T_CHROM, S_SUTTON,
    "(a) Write the scientific name of the fruit fly.\n(b) Why did Morgan prefer to work with fruit flies for his experiments? State two reasons.",
    "(a) Drosophila melanogaster.\n(b) (1) Completes life cycle in ~2 weeks; (2) Single mating produces a large number of progeny (also clear sex differentiation & easy lab culture).",
    ["Check binomial nomenclature capitalisation: Drosophila melanogaster."],
    "(a) Scientific name: Drosophila melanogaster.\n(b) Reasons Morgan chose it: (1) easily grown on simple synthetic medium in the lab; (2) completes life cycle in about two weeks; (3) single mating produces a large number of progeny flies; (4) clear differentiation of male (smaller) and female (larger) sexes; (5) many hereditary variations visible under low-power microscope.",
    [
      "(a) Drosophila melanogaster.",
      "(b) Any 2: 2-week life cycle, huge progeny per mating, easy lab culture, distinct sexes, visible mutations.",
    ],
    "Drosophila melanogaster — fast (2 wks) + lots of progeny.",
    "Drosophila 2 hafte mein life cycle complete karti hai aur ek baar mein bahut bacche deti hai.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.4)", kw: ["drosophila melanogaster", "morgan"] }
  ),

  sub(
    102, 2, 2024, "Easy", T_DIS, S_MEND_D,
    "Although Haemophilia and sickle cell anemia are two blood related Mendelian disorders, yet, they differ in their pattern of inheritance. State any two differences.",
    "1. Haemophilia is X-linked (sex-linked) recessive; Sickle-cell anaemia is autosomal recessive.\n2. Haemophilia mostly affects males via carrier mothers (criss-cross); Sickle-cell affects males and females equally (defect in clotting protein vs β-globin HbS).",
    ["Compare chromosome location (X vs autosome 11) and sex distribution."],
    "Key differences between Haemophilia and Sickle-cell anaemia:\n1. Chromosome & inheritance: Haemophilia is X-linked recessive (sex-linked), whereas sickle-cell anaemia is autosomal recessive (HBB gene on chromosome 11).\n2. Sex incidence: Haemophilia mainly affects males (females rarely affected; carrier mothers transmit to sons), whereas sickle-cell anaemia affects both sexes equally.\n3. Defect: Haemophilia impairs a blood-clotting factor; sickle-cell anaemia results from Glu → Val substitution in β-globin causing sickled RBCs.",
    [
      "Location: X-linked recessive vs Autosomal recessive (chr 11).",
      "Expression: Predominantly males vs Equal in males and females.",
    ],
    "Haemophilia = X-linked (males); Sickle-cell = Autosomal (both sexes).",
    "Haemophilia X-linked (zyada males ko); Sickle-cell autosomal (dono sexes ko barabar).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.2)", kw: ["haemophilia", "sickle cell anaemia"] }
  ),

  sub(
    103, 2, 2023, "Easy", T_MENDEL, S_MONO,
    "By using Punnett square depict the genotypes and phenotypes of test crosses (where green pod colour (G) is dominant over yellow pod colour (g)) in Garden pea with unknown genotype.",
    "Case 1: GG × gg → all Gg (100% Green pod → homozygous). Case 2: Gg × gg → 1 Gg (50% Green) : 1 gg (50% Yellow → heterozygous).",
    ["Use the exact symbols requested in the question stem: G and g (NOT T and t!)."],
    "To determine the unknown genotype of a green-pod plant (GG or Gg), cross it with homozygous recessive yellow pod (gg):\n• Case 1 (GG × gg): Gametes G × g → Punnett square gives Gg, Gg (100% Green pods) → unknown parent is homozygous dominant (GG).\n• Case 2 (Gg × gg): Gametes (G, g) × g → Punnett square gives Gg (Green) : gg (Yellow) = 1:1 (50% each) → unknown parent is heterozygous (Gg).\n(Fixed from the source PDF which mistakenly used T/t instead of G/g.)",
    [
      "Case 1: GG × gg → all Gg → 100% Green pod (homozygous).",
      "Case 2: Gg × gg → 1 Gg : 1 gg → 50% Green : 50% Yellow (heterozygous).",
    ],
    "Symbols G/g: GG×gg = 100% Green; Gg×gg = 1:1.",
    "Question mein G/g pucha hai! GG×gg = sab green; Gg×gg = 50% green, 50% yellow.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.2)", kw: ["test cross", "green pod", "punnett square"] }
  ),

  sub(
    104, 2, 2020, "Easy", T_DIS, S_CHR_D,
    "Write the ploidy and number of chromosomes in human (a) meiocytes, and (b) gametes.",
    "(a) Meiocytes: Diploid (2n), 46 chromosomes. (b) Gametes: Haploid (n), 23 chromosomes.",
    ["Meiocytes undergo meiosis to produce haploid gametes."],
    "In humans, meiocytes (gamete mother cells) are diploid (2n) containing 46 chromosomes (23 pairs). After meiosis, they form haploid (n) gametes (sperm or ovum) each containing 23 chromosomes.",
    ["(a) Meiocyte: 2n = 46 chromosomes.", "(b) Gamete: n = 23 chromosomes."],
    "Meiocyte 2n = 46; Gamete n = 23.",
    "Meiocyte diploid (46) hota hai; gamete haploid (23) hota hai.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.5.1)", kw: ["meiocytes", "gametes", "ploidy"] }
  ),

  sub(
    105, 2, 2020, "Easy", T_DIS, S_CHR_D,
    "What is aneuploidy? Name a chromosomal disorder in humans caused due to (a) gain of an autosome, and (b) loss of a sex chromosome in females.",
    "Aneuploidy is the gain or loss of one or more chromosomes due to failure of chromatid segregation during cell division. (a) Down's syndrome (trisomy 21). (b) Turner's syndrome (45, X0).",
    ["Match 2n+1 autosome to Down's and 2n−1 sex chromosome to Turner's."],
    "Aneuploidy results from nondisjunction (failure of chromatids to segregate during cell division), causing gain or loss of a chromosome(s).\n(a) Gain of an autosome: Down's syndrome (extra copy of chromosome 21, 2n+1 = 47).\n(b) Loss of a sex chromosome in females: Turner's syndrome (44 + X0, 2n−1 = 45).",
    [
      "Definition: Gain/loss of chromosome(s) from failure of segregation.",
      "(a) Down's syndrome (trisomy 21).",
      "(b) Turner's syndrome (45, X0).",
    ],
    "Autosome gain = Down's; Female X loss = Turner's.",
    "Autosome badhe → Down's; female ka ek X ghate → Turner's.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.3)", kw: ["aneuploidy", "down syndrome", "turner syndrome"] }
  ),

  sub(
    106, 2, 2020, "Easy", T_DIS, S_CHR_D,
    "Write the cause of Down's Syndrome in humans. List any three identifying symptoms of this disorder.",
    "Cause: Trisomy of chromosome 21 (an extra copy of chr 21; 47 chromosomes). Symptoms: (1) Short stature & small round head; (2) Furrowed tongue & partially open mouth; (3) Broad palm with characteristic palm crease (plus mental retardation).",
    ["Give both the chromosomal cause (trisomy 21) and 3 distinct physical features."],
    "Cause: Presence of an additional copy of chromosome number 21 (trisomy 21, total 47 chromosomes), described by Langdon Down (1866). Three symptoms: (1) short statured with small round head; (2) furrowed tongue and partially open mouth; (3) broad palm with characteristic palm crease (also retarded physical, psychomotor, and mental development).",
    [
      "Cause: Trisomy of chromosome 21 (47 chromosomes).",
      "Symptoms: small round head, furrowed tongue/open mouth, broad palm crease.",
    ],
    "Trisomy 21 → small head, furrowed tongue, palm crease.",
    "Down's = Trisomy 21: chhota gol sar, furrowed tongue, khula munh, palm crease.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.3)", kw: ["down syndrome", "trisomy 21"] }
  ),

  sub(
    107, 2, 2020, "Easy", T_PLEIO, S_PLEIO_S,
    "State giving one example each, what are the following patterns of inheritance called, where:\n(a) A single gene controls more than one phenotypic expression.\n(b) Two, or more than two genes are involved in controlling a phenotypic character.",
    "(a) Pleiotropy — e.g. Phenylketonuria (PKU) or starch synthesis in pea. (b) Polygenic inheritance — e.g. Human skin colour or human height.",
    ["Don't swap pleiotropy and polygenic inheritance!"],
    "(a) Pleiotropy: a single gene produces multiple phenotypic effects — e.g. phenylketonuria (mutation in phenylalanine hydroxylase gene causes mental retardation, reduced hair & skin pigmentation). (b) Polygenic inheritance: two or more genes act additively to control a single quantitative trait — e.g. human skin colour (controlled by genes A, B, C) or height.",
    [
      "(a) 1 gene → many traits = Pleiotropy (e.g. PKU).",
      "(b) Many genes → 1 trait = Polygenic inheritance (e.g. skin colour).",
    ],
    "1→many = Pleiotropy (PKU); many→1 = Polygenic (Skin colour).",
    "(a) Ek gene kayi traits = Pleiotropy; (b) Kayi genes ek trait = Polygenic.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.2–4.3)", kw: ["pleiotropy", "polygenic inheritance"] }
  ),

  sub(
    108, 2, 2020, "Easy", T_DIS, S_CHR_D,
    "(a) Explain the cause responsible in a human to have sex chromosomes as 'XXY' instead of 'XX' or 'XY'.\n(b) List any two ways such individuals are different from the normal being.",
    "(a) Nondisjunction during meiosis producing an abnormal egg (22+XX) fertilised by Y sperm (22+Y), or normal egg (22+X) fertilised by abnormal sperm (22+XY) → 47, XXY (Klinefelter's syndrome).\n(b) (1) Breast development (gynaecomastia); (2) Sterility / tall stature with feminine features.",
    ["Explain nondisjunction AND mention gynaecomastia + sterility."],
    "(a) Presence of an extra X chromosome (XXY, Klinefelter's syndrome, 47 chromosomes) results from failure of sex-chromosome segregation (nondisjunction) during meiosis — e.g. fusion of an abnormal (22+XX) ovum with a (22+Y) sperm, or (22+XY) sperm with (22+X) ovum.\n(b) Such males differ from normal males in having: (1) feminine development such as enlarged breasts (gynaecomastia); (2) sterile testes (infertility) and often tall stature.",
    [
      "(a) Nondisjunction → 47, XXY (Klinefelter's syndrome).",
      "(b) Gynaecomastia (breast development) + sterility.",
    ],
    "Nondisjunction → 47, XXY → gynaecomastia & sterility.",
    "Meiosis mein nondisjunction se XXY banta hai → gynaecomastia aur sterility.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.3)", kw: ["klinefelter", "xxy", "nondisjunction"] }
  ),

  sub(
    109, 2, 2020, "Easy", T_MENDEL, S_INCOMP,
    "Two children one with blood group 'AB' and other with blood group 'O' are born to parents, where the father has blood group 'A' and the mother has blood group 'B'. Work out a cross to show how is it possible?",
    "Father = Iᴬi (heterozygous A), Mother = Iᴮi (heterozygous B). Cross yields 25% IᴬIᴮ (AB), 25% Iᴬi (A), 25% Iᴮi (B), and 25% ii (O).",
    ["For an O (ii) child to appear, both parents MUST carry recessive allele 'i'."],
    "Since one child has blood group O (ii), both parents must contribute an 'i' allele. Thus father (group A) is Iᴬi and mother (group B) is Iᴮi. Punnett square (Iᴬ, i) × (Iᴮ, i) gives: IᴬIᴮ (group AB), Iᴬi (group A), Iᴮi (group B), and ii (group O) — showing how both AB and O children occur in the same family.",
    [
      "Child O (ii) forces father = Iᴬi and mother = Iᴮi.",
      "Gametes: Iᴬ, i × Iᴮ, i → IᴬIᴮ (AB), Iᴬi (A), Iᴮi (B), ii (O).",
    ],
    "Iᴬi × Iᴮi → A, B, AB, and O all possible (25% each).",
    "O child (ii) ke liye dono parents ke paas 'i' hona zaroori hai: Iᴬi × Iᴮi!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.3)", kw: ["abo blood group", "cross"] }
  ),

  sub(
    110, 2, 2020, "Easy", T_CHROM, S_SUTTON,
    "Name the Scientists and write how did they explain Mendel's laws after the chromosomes were discovered.",
    "Walter Sutton and Theodore Boveri (1902). They noted that chromosome behaviour during meiosis parallels Mendel's genes — both occur in pairs, segregate into gametes, and assort independently (Chromosomal Theory of Inheritance).",
    ["Recall the 1902 duo who linked chromosomes to Mendel's factors."],
    "Walter Sutton and Theodore Boveri (1902) proposed the Chromosomal Theory of Inheritance. They demonstrated that pairing and separation of homologous chromosome pairs during meiosis directly explained the segregation of Mendelian gene pairs (alleles) they carried.",
    [
      "Scientists: Walter Sutton & Theodore Boveri (1902).",
      "Explanation: Pairing & separation of homologous chromosomes during meiosis carries genes/alleles apart, explaining Mendel's laws of segregation and independent assortment.",
    ],
    "Sutton & Boveri (1902) = Chromosomal Theory of Inheritance.",
    "Sutton aur Boveri ne bataya ki chromosomes ke alag hone se hi Mendel ke alleles alag hote hain.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.4)", kw: ["sutton and boveri", "chromosomal theory"] }
  ),

  sub(
    111, 2, 2020, "Easy", T_DIS, S_MEND_D,
    "State what are Mendelian disorders. 'Both thalassemia and colour blindness are categorised as Mendelian disorders.' Justify.",
    "Mendelian disorders arise from alteration/mutation in a single gene and follow Mendel's inheritance laws (traceable by pedigree). Both thalassemia (autosomal recessive, chr 11/16) and colour blindness (X-linked recessive) are single-gene defects traceable via pedigree.",
    ["Define single-gene mutation + pedigree traceability."],
    "Mendelian disorders are genetic diseases determined mainly by alteration or mutation in a SINGLE gene, transmitted to offspring according to Mendel's principles and traceable in families by pedigree analysis. Justification: Thalassemia (mutation/deletion in HBA1/HBA2 or HBB gene, autosomal recessive) and Colour blindness (mutation in X-linked colour-vision gene, X-linked recessive) are both single-gene defects obeying Mendelian inheritance.",
    [
      "Definition: Single-gene mutation, follows Mendelian laws, traceable by pedigree.",
      "Thalassemia: autosomal recessive single-gene defect (HBA/HBB).",
      "Colour blindness: X-linked recessive single-gene defect.",
    ],
    "Single-gene + pedigree = Mendelian disorder.",
    "Single gene mutation + pedigree se trace ho sake → Mendelian disorder (dono fit hain).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.2)", kw: ["mendelian disorders", "thalassemia", "colour blindness"] }
  ),

  sub(
    112, 2, 2019, "Easy", T_DIS, S_CHR_D,
    "Differentiate between Turner's syndrome and Down's syndrome.",
    "Turner's: 45, X0 (loss of X chromosome, sex-chromosomal monosomy), sterile female, rudimentary ovaries. Down's: 47 (trisomy 21, extra autosome), affects both sexes, small head, furrowed tongue, palm crease, mental retardation.",
    ["Compare karyotype, type of aneuploidy, sex affected, and key features."],
    "Key differences:\n1. Karyotype: Turner's = 45 (44 + X0, monosomy); Down's = 47 (45 + XX/XY, trisomy 21).\n2. Chromosome type: Sex-chromosome disorder vs Autosomal disorder.\n3. Sex affected: Only females vs Both males and females.\n4. Key symptoms: Rudimentary sterile ovaries & underdeveloped feminine traits vs small round head, furrowed tongue, open mouth, palm crease, mental retardation.",
    [
      "Turner's (44+X0, 45): monosomy X, females only, sterile rudimentary ovaries.",
      "Down's (trisomy 21, 47): extra autosome, both sexes, furrowed tongue & palm crease.",
    ],
    "Turner's = 45,X0 (monosomy); Down's = Trisomy 21 (47).",
    "Turner's mein ek X kam (45, female); Down's mein 21st extra (47, dono sexes).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.3)", kw: ["turner syndrome", "down syndrome"] }
  ),

  sub(
    113, 2, 2019, "Easy", T_DIS, S_CHR_D,
    "Mention the causes of chromosomal disorders in humans. How do these disorders occur?",
    "Absence, excess, or abnormal arrangement of one or more chromosomes — caused by failure of chromatid segregation (nondisjunction → aneuploidy) or failure of cytokinesis after telophase (→ polyploidy).",
    ["Include both nondisjunction (aneuploidy) and cytokinesis failure (polyploidy)."],
    "Chromosomal disorders arise from absence, excess, or abnormal arrangement of one or more chromosomes. They occur via: (1) Aneuploidy — failure of chromatids to segregate during cell division (nondisjunction), producing gain (trisomy, e.g. Down's/Klinefelter's) or loss (monosomy, e.g. Turner's) of chromosomes; (2) Polyploidy — failure of cytokinesis after telophase leading to an extra complete set of chromosomes (mainly in plants).",
    [
      "Cause: Absence, excess, or abnormal arrangement of chromosomes.",
      "Mechanism 1: Nondisjunction → aneuploidy (gain/loss of single chr).",
      "Mechanism 2: Failed cytokinesis → polyploidy (whole extra set).",
    ],
    "Nondisjunction = Aneuploidy; Failed cytokinesis = Polyploidy.",
    "Chromatid na tootna = aneuploidy; cytokinesis na hona = polyploidy.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.3)", kw: ["chromosomal disorders", "aneuploidy", "polyploidy"] }
  ),

  sub(
    114, 2, 2019, "Easy", T_DIS, S_CHR_D,
    "Name a disorder a human suffers from as a result of monosomy of the sex chromosome. Give the karyotype and write the symptoms.",
    "Turner's syndrome. Karyotype: 45, X0 (44 + X0). Symptoms: short stature, sterile females with rudimentary ovaries, lack of secondary sexual characters.",
    ["Monosomy = 2n − 1 (one X missing)."],
    "Disorder: Turner's syndrome (monosomy of the X chromosome). Karyotype: 44 + X0 (45 chromosomes total). Symptoms: affected females are sterile with rudimentary ovaries, short stature, and lack other secondary sexual characters.",
    [
      "Disorder: Turner's syndrome.",
      "Karyotype: 44 + X0 (45).",
      "Symptoms: sterile, rudimentary ovaries, short stature, underdeveloped feminine traits.",
    ],
    "Monosomy X = Turner's (44+X0 = 45).",
    "Monosomy = ek X missing → Turner's syndrome (45, X0).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.3)", kw: ["monosomy", "turner syndrome"] }
  ),

  sub(
    115, 2, 2019, "Easy", T_POLY, S_POLY_S,
    "Explain polygenic inheritance with the help of an example.",
    "Inheritance of a trait controlled by three or more genes with additive effects (plus environmental influence). Example: human skin colour (genes A, B, C — AABBCC darkest, aabbcc lightest, AaBbCc intermediate).",
    ["State additive contribution of every dominant allele."],
    "Polygenic inheritance occurs when a single trait is governed by three or more genes acting additively (e.g. human skin colour controlled by A, B, C). Each dominant allele contributes equally to melanin pigment: AABBCC = darkest, aabbcc = lightest, and AaBbCc = intermediate (bell-shaped continuous distribution). Environment also modulates the final phenotype.",
    [
      "Definition: ≥3 genes control one trait with additive allele effects.",
      "Example: Human skin colour (genes A, B, C).",
      "Range: AABBCC (darkest) → AaBbCc (intermediate) → aabbcc (lightest).",
    ],
    "Many genes + additive effect → skin colour (A, B, C).",
    "Kayi genes milkar ek trait (skin colour) chalate hain — har dominant allele thoda pigment add karta hai.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.2)", kw: ["polygenic inheritance", "skin colour"] }
  ),

  sub(
    116, 2, 2019, "Easy", T_DIS, S_MEND_D,
    "Write the genotypes of the parents of a child suffering from thalassemia. State the cause of this disease.",
    "Parents are both heterozygous carriers (Aa × Aa; using HBA/HBB normal vs mutant alleles). Cause: mutation or deletion leading to reduced synthesis of α- or β-globin chains of haemoglobin.",
    ["Thalassemia is autosomal recessive — an afflicted child (aa) gets one mutant allele from each parent."],
    "Because thalassemia is autosomal recessive, an affected child (aa) receives one mutant allele from each parent. If parents are normal, both must be heterozygous carriers (Aa × Aa). Cause: mutation or deletion in globin genes (HBA1/HBA2 on chr 16 for α-thalassemia; HBB on chr 11 for β-thalassemia) causing reduced synthesis of globin chains and abnormal haemoglobin/anaemia.",
    [
      "Parents: both carriers (Aa × Aa) — or one/both affected.",
      "Cause: mutation/deletion → reduced α- or β-globin chain synthesis (quantitative defect).",
    ],
    "Parents: Aa × Aa; Cause: reduced globin synthesis.",
    "Normal parents dono carrier (Aa × Aa) hote hain; wajah = globin chain kam banna.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.2)", kw: ["thalassemia", "carrier parents"] }
  ),

  sub(
    117, 2, 2019, "Easy", T_MENDEL, S_MONO,
    "You are given a tall pea plant and asked to find its genotype. How would you find its genotype? Explain.",
    "Perform a test cross with a homozygous recessive dwarf pea plant (tt). All tall (100% Tt) → TT; 50% tall : 50% dwarf (Tt : tt) → Tt.",
    ["Show both test-cross outcomes clearly."],
    "Carry out a test cross by crossing the tall pea plant (TT or Tt) with a homozygous recessive dwarf plant (tt):\n• If ALL progeny are tall (100% Tt) → the tall plant is homozygous dominant (TT).\n• If progeny show 50% tall (Tt) : 50% dwarf (tt) (1:1 ratio) → the tall plant is heterozygous (Tt).",
    [
      "Method: Test cross with dwarf (tt).",
      "Outcome 1: TT × tt → 100% tall (Tt).",
      "Outcome 2: Tt × tt → 50% tall (Tt) : 50% dwarf (tt).",
    ],
    "Test cross × tt: all tall = TT; 1:1 = Tt.",
    "Tall plant ko dwarf (tt) se cross karo: sab tall toh TT, aadhe tall/aadhe dwarf toh Tt.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.2)", kw: ["test cross", "tall pea"] }
  ),

  sub(
    118, 2, 2017, "Easy", T_MENDEL, S_INCOMP,
    "Explain codominance with the help of one example.\nOR\nWhat do the forelimbs of whales, bats and cheetah with respect to evolution signify? Provide one such example in plants.",
    "Codominance: in a heterozygote, BOTH alleles express themselves equally and independently (e.g. human AB blood group IᴬIᴮ produces both A and B antigens on RBCs).\nOR: Homologous organs signifying divergent evolution (common ancestry). Plant example: Thorns of Bougainvillea and tendrils of Cucurbita.",
    ["Give the exact IᴬIᴮ RBC antigen example for codominance."],
    "Codominance is a pattern where F1 progeny resemble BOTH parents because both alleles in a heterozygote express equally without blending. Example: human ABO blood group — genotype IᴬIᴮ produces both A and B oligosaccharide antigens on RBC plasma membranes (blood group AB).\nOR: Forelimbs of whales, bats, and cheetah share basic bone anatomy (humerus, radius, ulna, carpals, metacarpals, phalanges) adapted for different functions — homologous organs proving divergent evolution. Plant example: thorns of Bougainvillea and tendrils of Cucurbita (both axillary bud modifications).",
    [
      "Codominance: both alleles fully expressed in heterozygote (IᴬIᴮ → AB blood group).",
      "OR: Homology → divergent evolution; plant example: Bougainvillea thorns & Cucurbita tendrils.",
    ],
    "Codominance = IᴬIᴮ (both A & B expressed).",
    "Codominance mein dono alleles sath express hote hain — e.g. IᴬIᴮ blood group AB.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.3; OR Ch. 6 Sec. 6.3)", kw: ["codominance", "homologous organs"] }
  ),

  sub(
    119, 2, 2015, "Easy", T_SEX, S_HETERO,
    "Explain mechanism of sex-determination in birds.",
    "Birds show ZZ–ZW female heterogamety: males are ZZ (homogametic, one type of sperm with Z) and females are ZW (heterogametic, two types of eggs: 50% Z and 50% W). The egg determines the sex of the chick.",
    ["Clearly show Z sperm × Z/W egg → ZZ male and ZW female (50:50)."],
    "In birds, females are heterogametic (ZW) and males are homogametic (ZZ). Males produce only one type of sperm carrying a Z chromosome. Females produce two types of ova in equal ratio — 50% carry Z and 50% carry W. Fertilisation: Z + Z → ZZ (male, 50%); Z + W → ZW (female, 50%). Thus the female determines the sex of the offspring.",
    [
      "Parents: Male (ZZ) × Female (ZW).",
      "Gametes: Sperms all Z; Eggs 50% Z and 50% W.",
      "Offspring: 50% ZZ (male) : 50% ZW (female).",
    ],
    "Birds: ♂ ZZ × ♀ ZW → female decides sex.",
    "Birds mein female ZW (heterogametic) hai — Z egg se male, W egg se female banta hai.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.5)", kw: ["birds", "zz-zw"] }
  ),

  sub(
    120, 2, 2014, "Easy", T_MENDEL, S_INCOMP,
    "How does the gene 'I' control ABO blood groups in humans? Write the effect the gene has on the structure of red blood cells.\nOR\nWrite the types of sex-determination mechanisms the following crosses show. Give an example of each type: (i) Female XX with Male XO (ii) Female ZW with Male ZZ.",
    "Gene 'I' has 3 alleles (Iᴬ, Iᴮ, i) regulating sugar polymers protruding from RBC plasma membranes: Iᴬ produces sugar A, Iᴮ produces sugar B, 'i' produces no sugar; IᴬIᴮ produces both.\nOR: (i) Male heterogamety (XX–XO) — Grasshopper; (ii) Female heterogamety (ZZ–ZW) — Birds.",
    ["Link alleles Iᴬ, Iᴮ, i specifically to sugar polymers on the RBC plasma membrane."],
    "The ABO blood group is controlled by gene I with three alleles: Iᴬ, Iᴮ, and i. Alleles Iᴬ and Iᴮ produce slightly different forms of sugar polymers protruding from the RBC plasma membrane, whereas allele i does not produce any sugar. Because Iᴬ and Iᴮ are completely dominant over i and co-dominant with each other, 6 genotypes yield 4 blood groups (A, B, AB, O).\nOR: (i) XX–XO: Male heterogamety (e.g. grasshopper). (ii) ZZ–ZW: Female heterogamety (e.g. birds).",
    [
      "Gene I alleles: Iᴬ (sugar A), Iᴮ (sugar B), i (no sugar).",
      "RBC effect: sugar polymers protrude from the plasma membrane surface.",
      "Iᴬ & Iᴮ dominant over i; codominant with each other.",
    ],
    "Iᴬ→A sugar, Iᴮ→B sugar, i→none (on RBC membrane).",
    "Gene 'I' RBC membrane pe nikalne wale sugar polymers decide karta hai (A, B, dono, ya koi nahi).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.3 & 4.5)", kw: ["gene I", "abo", "rbc sugar"] }
  ),

  sub(
    121, 2, 2014, "Easy", T_MENDEL, S_MONO,
    "A cross was carried out between two pea plants showing the contrasting traits of height of the plant. The result of the cross showed 50% of parental characters.\n(i) Work out the cross with the help of a Punnett square.\n(ii) Name the type of the cross carried out.",
    "(i) Tt (tall) × tt (dwarf) → 50% Tt (tall) : 50% tt (dwarf). (ii) Test cross (monohybrid test cross).",
    ["50% tall : 50% dwarf indicates one parent is heterozygous (Tt) and the other is recessive (tt)."],
    "(i) Cross between heterozygous tall (Tt) and homozygous recessive dwarf (tt): gametes (T, t) × (t) give Punnett square outputs Tt (tall, 50%) and tt (dwarf, 50%), i.e. 1:1 ratio showing 50% of each parental character.\n(ii) Type of cross: Monohybrid test cross.",
    [
      "Parents: Tt × tt.",
      "Punnett outputs: Tt (50% tall), tt (50% dwarf).",
      "Name: Test cross.",
    ],
    "50% : 50% = Monohybrid Test Cross (Tt × tt).",
    "50% tall aur 50% dwarf = Test cross (Tt × tt).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.2)", kw: ["test cross", "height"] }
  ),

  sub(
    122, 2, 2013, "Easy", T_MENDEL, S_MONO,
    "In a cross between two tall pea plants some of the offsprings produced were dwarf. Show with the help of Punnett square how this is possible.",
    "Both tall parent plants must be heterozygous (Tt × Tt), yielding 1 TT (tall) : 2 Tt (tall) : 1 tt (dwarf, 25%).",
    ["Hidden recessive allele 't' in both tall parents unites in 1/4 of offspring."],
    "Two phenotypically tall plants can produce dwarf (tt) offspring only if BOTH parents are heterozygous (Tt), each carrying one hidden recessive allele 't'. Punnett square for Tt × Tt gives: TT (25% tall), Tt (50% tall), and tt (25% dwarf) — 3 tall : 1 dwarf.",
    [
      "Both parents: Tt (tall, heterozygous).",
      "Punnett square: T×T = TT, T×t = Tt, t×T = Tt, t×t = tt.",
      "25% progeny (tt) are dwarf.",
    ],
    "Tall × Tall → Dwarf proves BOTH parents are Tt.",
    "Dono tall parents hybrid (Tt × Tt) hon tabhi 25% dwarf (tt) banta hai.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.2)", kw: ["monohybrid cross", "heterozygous"] }
  ),

  sub(
    123, 2, 2008, "Easy", T_MENDEL, S_INCOMP,
    "A plant of Antirrhinum majus with red flowers was crossed with another plant of the same species with white flowers. The plants of the F1 generation bore pink flowers. Explain the pattern of inheritance with the help of a cross.\nOR\nA woman with blood group O married a man with AB group. Show the possible blood groups of the progeny. List the alleles involved in this inheritance.",
    "Incomplete dominance: RR (Red) × rr (White) → F1 all Rr (Pink); F2 = 1 RR (Red) : 2 Rr (Pink) : 1 rr (White).\nOR: ii × IᴬIᴮ → 50% Iᴬi (Group A) and 50% Iᴮi (Group B). Alleles involved: Iᴬ, Iᴮ, and i.",
    ["Show F1 (and F2) for Antirrhinum; show gametes (i × Iᴬ, Iᴮ) for ABO."],
    "Antirrhinum majus (snapdragon) shows INCOMPLETE DOMINANCE — neither allele completely masks the other. Red (RR) × White (rr) → F1: all Rr (Pink, intermediate). Selfing F1 (Rr × Rr) → F2: 1 RR (Red) : 2 Rr (Pink) : 1 rr (White) — phenotypic and genotypic ratios are identical (1:2:1).\nOR: Woman O (ii) × Man AB (IᴬIᴮ) → 50% Iᴬi (Blood group A) and 50% Iᴮi (Blood group B). Alleles involved: Iᴬ, Iᴮ, and i.",
    [
      "RR × rr → F1 all Rr (Pink) → Incomplete dominance.",
      "OR: ii × IᴬIᴮ → 50% A (Iᴬi), 50% B (Iᴮi); alleles Iᴬ, Iᴮ, i.",
    ],
    "Snapdragon = Incomplete dominance (1:2:1); O × AB = 50% A, 50% B.",
    "Antirrhinum mein pink = Incomplete dominance; O × AB se sirf A ya B bacche honge!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.3)", kw: ["antirrhinum", "incomplete dominance", "abo"] }
  ),

  sub(
    124, 2, 2003, "Easy", T_DIS, S_MEND_D,
    "Why do the sons of a haemophiliac father never suffer from this trait?",
    "Haemophilia is an X-linked recessive disorder. A father passes only his Y chromosome (never his mutant Xʰ chromosome) to his sons, so sons cannot inherit haemophilia from their father.",
    ["Which sex chromosome passes from father to son vs father to daughter?"],
    "The gene for haemophilia is located on the X chromosome (X-linked recessive). During fertilisation, a father (XʰY) contributes his Y chromosome to all sons and his Xʰ chromosome only to his daughters. Therefore, assuming a normal mother (XX), every son receives a normal X from the mother and Y from the father (XY), never inheriting the father's defective allele.",
    [
      "Gene location: X chromosome (Xʰ).",
      "Father transmits Y (not Xʰ) to every son → sons cannot inherit it from father.",
    ],
    "Father → Y to son (Xʰ goes only to daughter).",
    "Beta apna X maa se aur Y baap se leta hai — isliye baap ka haemophilia bete mein nahi jaata!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.2)", kw: ["haemophilia", "father to son"] }
  ),

  sub(
    125, 2, 2003, "Medium", T_DIS, S_MEND_D,
    "How does a sickle cell carrier have an advantage over the rest of the human population in a malaria ridden area?",
    "Heterozygous carriers (HbᴬHbˢ) survive malaria (Plasmodium falciparum) better because their RBCs sickle slightly when infected, suppressing parasite survival/multiplication — giving them a selective advantage over HbᴬHbᴬ (susceptible to malaria) and HbˢHbˢ (severe anaemia).",
    ["Recall heterozygote advantage in malaria-endemic regions."],
    "In malaria-endemic areas, sickle-cell carriers (HbᴬHbˢ) enjoy a selective advantage (heterozygote advantage): their red blood cells sickle partially under the low-oxygen stress created by Plasmodium infection, preventing parasite multiplication and protecting them from severe fatal malaria, while remaining largely free of the lethal anaemia seen in homozygotes (HbˢHbˢ).",
    [
      "HbᴬHbᴬ: normal RBCs, susceptible to severe malaria.",
      "HbˢHbˢ: severe lethal sickle-cell anaemia.",
      "HbᴬHbˢ (carrier): protected against severe malaria without lethal anaemia → selective advantage.",
    ],
    "HbᴬHbˢ = protected from malaria (heterozygote advantage).",
    "Carriers (HbᴬHbˢ) ke RBCs mein malaria parasite multiply nahi kar pata — survival advantage!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.2)", kw: ["sickle cell carrier", "malaria advantage"] }
  ),
];
