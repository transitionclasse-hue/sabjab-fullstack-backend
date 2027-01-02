import {
  sub,
  T_MENDEL,
  T_POLY,
  T_CHROM,
  T_SEX,
  T_DIS,
  S_EXP,
  S_MONO,
  S_INCOMP,
  S_DIHYB,
  S_POLY_S,
  S_SUTTON,
  S_LINKAGE,
  S_HETERO,
  S_BEE,
  S_PED,
  S_MEND_D,
  S_CHR_D,
} from "./helpers.js";

// Section C (Part 4): Q126–Q160 (35 Qs × 3M = 105 marks · CBSE 2026–2020)
export const PART4 = [
  sub(
    126, 3, 2026, "Easy", T_DIS, S_PED,
    "(a) What is pedigree analysis? Mention its importance in human genetics (2 pts).\n(b) Analyse the following pedigree and write: (i) Pattern of inheritance, (ii) Give one example of disease showing such an inheritance pattern.",
    "(a) Analysis of traits in several generations of a family represented as a family tree. Importance: (1) Traces inheritance pattern (dominant/recessive, autosomal/sex-linked); (2) Genetic counselling / predicts risk in future offspring.\n(b) (i) Autosomal recessive; (ii) Sickle-cell anaemia (or Thalassemia / PKU).",
    ["Recall the definition and importance of pedigree analysis when controlled human crosses are impossible."],
    "(a) Pedigree analysis is the study of inheritance of a particular trait across several generations of a human family using a symbolic family-tree chart. Importance: (1) helps determine whether a trait is dominant/recessive and autosomal/sex-linked when controlled crosses are unethical/impossible in humans; (2) helps in genetic counselling to calculate recurrence risk for future children.\n(b) Because unaffected parents in Gen I produce affected male and female offspring in Gen II: (i) Autosomal recessive; (ii) Sickle-cell anaemia (also thalassemia / PKU).",
    [
      "(a) Family-tree analysis of trait inheritance across generations.",
      "Importance: identifies mode of inheritance + aids genetic counselling.",
      "(b) Unaffected parents → affected son & daughter → (i) Autosomal recessive; (ii) Sickle-cell anaemia.",
    ],
    "Pedigree = human family tree; Q126 chart = Autosomal recessive (Sickle-cell).",
    "Family tree se trait trace karna = Pedigree analysis; unaffected parents → affected kids = autosomal recessive.",
    {
      img: "c12-bio-ch04-q37-sickle-cell-pedigree",
      alt: "Three-generation pedigree chart showing unaffected parents with affected son and daughter",
      ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.1 & Fig. 4.14b)",
      kw: ["pedigree analysis", "autosomal recessive"],
    }
  ),

  sub(
    127, 3, 2026, "Easy", T_CHROM, S_SUTTON,
    "(a) Give the scientific name of the organism used by Morgan to study sex-linked traits.\n(b) Write any four reasons why this organism made it an ideal experimental model.",
    "(a) Drosophila melanogaster (fruit fly).\n(b) (1) Grown easily on simple synthetic medium; (2) Short life cycle (~2 weeks); (3) Single mating yields huge progeny; (4) Clear sex differentiation & easily visible hereditary variations.",
    ["Recall all 5 NCERT points justifying Drosophila melanogaster."],
    "(a) Scientific name: Drosophila melanogaster.\n(b) Four ideal features: (1) grows rapidly on simple synthetic medium in the lab; (2) completes life cycle in just ~2 weeks; (3) single mating produces a large number of progeny flies; (4) clear sexual dimorphism (male smaller, female larger) and many hereditary variations visible under low-power microscopy.",
    [
      "(a) Drosophila melanogaster.",
      "(b) 1. Simple lab medium, 2. ~2-week life cycle, 3. Large progeny per mating, 4. Clear sex distinction & visible mutations.",
    ],
    "Drosophila = Easy + Fast + Many + Visible sexes/traits.",
    "Simple food, 2-week cycle, zyada bacche, clear male-female — Morgan ka perfect model!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.4)", kw: ["drosophila melanogaster", "morgan"] }
  ),

  sub(
    128, 3, 2026, "Medium", T_CHROM, S_LINKAGE,
    "(a) Describe the experiment conducted by T.H. Morgan on Drosophila melanogaster involving eye colour and body colour.\n(b) How did the results deviate from Mendelian inheritance pattern?\n(c) Explain the two genetic terms used by Morgan for his observations.",
    "(a) Crossed yellow-bodied, white-eyed females (y w) with wild-type brown-bodied, red-eyed males (y⁺ w⁺) and intercrossed F1.\n(b) F2 deviated sharply from 9:3:3:1 — 98.7% parental and only 1.3% recombinant types.\n(c) Linkage (physical association of genes on same chromosome) and Recombination (generation of non-parental gene combinations).",
    ["Cite exact NCERT percentages: 98.7% parental vs 1.3% recombinant for Cross A (y, w)."],
    "(a) Morgan crossed yellow-bodied, white-eyed mutant females (y w) with brown-bodied, red-eyed wild-type males (y⁺ w⁺) and intercrossed their F1 progeny.\n(b) Instead of Mendelian 9:3:3:1 (independent assortment), genes y and w did NOT segregate independently — F2 showed 98.7% parental types and only 1.3% non-parental (recombinant) types because both genes lie tightly linked on the X chromosome.\n(c) Morgan coined: (i) Linkage — physical association of two genes on the same chromosome; (ii) Recombination — generation of non-parental gene combinations via crossing over.",
    [
      "(a) Cross A: yellow white (yw) × wild type (y⁺w⁺) → F1 intercrossed.",
      "(b) Deviation: 98.7% parental, 1.3% recombinant (instead of 9:3:3:1).",
      "(c) Linkage (physical association) & Recombination (non-parental combos).",
    ],
    "y–w cross: 98.7% parental : 1.3% recombinant → Linkage & Recombination.",
    "Morgan ke y–w cross mein 98.7% parental aur sirf 1.3% recombinant mile — isse Linkage & Recombination samjhe!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.4, Fig. 4.11)", kw: ["morgan", "linkage", "recombination"] }
  ),

  sub(
    129, 3, 2026, "Easy", T_POLY, S_POLY_S,
    "Explain the polygenic inheritance pattern with the help of a suitable example.",
    "Quantitative trait controlled by 3+ genes acting additively (e.g. human skin colour: genes A, B, C — AABBCC darkest, aabbcc lightest, AaBbCc intermediate; bell-shaped curve, also influenced by environment).",
    ["Mention additive effect, all 3 genes (A, B, C), extreme & intermediate genotypes, and environment."],
    "Polygenic inheritance controls traits distributed across a continuous gradient (e.g. human height, skin colour) rather than discrete categories. Three genes (A, B, C) govern melanin production in human skin: each dominant allele contributes equally (additive effect). Genotype AABBCC (6 dominant) = darkest skin; aabbcc (0 dominant) = lightest skin; AaBbCc (3 dominant) = intermediate skin colour. Environmental factors (e.g. sunlight) also modulate the final phenotype.",
    [
      "Definition: ≥3 genes govern one trait with additive effects.",
      "Example: Human skin colour (A, B, C).",
      "Genotypes: AABBCC (darkest), AaBbCc (intermediate), aabbcc (lightest) + environment influence.",
    ],
    "3 genes A, B, C → additive melanin → continuous gradient.",
    "Human skin colour 3 genes (A,B,C) se control hota hai — har dominant allele colour ko aur dark karta hai.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.2)", kw: ["polygenic inheritance", "skin colour"] }
  ),

  sub(
    130, 3, 2025, "Easy", T_MENDEL, S_MONO,
    "Using a Punnett square workout the distribution of an autosomal phenotypic feature in the first filial generation after a cross between a homozygous female and a heterozygous male for a single locus.",
    "Case 1: AA (♀) × Aa (♂) → 50% AA : 50% Aa → 100% dominant phenotype. Case 2: aa (♀) × Aa (♂) → 50% Aa : 50% aa → 50% dominant : 50% recessive (1:1).",
    ["Because 'homozygous female' could be AA OR aa, show BOTH Punnett squares for full 3/3 marks!"],
    "A homozygous female for a single autosomal locus may be either homozygous dominant (AA) or homozygous recessive (aa). Crossing with a heterozygous male (Aa):\n• Case 1 (AA ♀ × Aa ♂): Gametes A × (A, a) → F1: 2 AA : 2 Aa → 100% dominant phenotype (1:1 genotypic).\n• Case 2 (aa ♀ × Aa ♂): Gametes a × (A, a) → F1: 2 Aa : 2 aa → 50% dominant : 50% recessive (1:1 phenotypic & genotypic).",
    [
      "Case 1 (AA × Aa): outputs AA, Aa → 100% dominant phenotype.",
      "Case 2 (aa × Aa): outputs Aa, aa → 50% dominant : 50% recessive.",
    ],
    "Show BOTH: AA×Aa (100% dom) AND aa×Aa (1:1).",
    "Homozygous AA ya aa dono ho sakta hai — full marks ke liye dono Punnett squares dikhao!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.2)", kw: ["punnett square", "autosomal locus"] }
  ),

  sub(
    131, 3, 2025, "Easy", T_MENDEL, S_DIHYB,
    "Gregor Mendel conducted hybridisation experiments in garden pea for seven years and proposed the law of inheritance.\n(a) Why was he successful in his hybridisation experiments? Give two reasons.\n(b) State the law of independent assortment as proposed by Mendel after his dihybrid crosses.",
    "(a) (1) Large sampling size with mathematical/statistical analysis; (2) Pure true-breeding lines studied 1–2 traits at a time.\n(b) When two pairs of traits are combined in a hybrid, segregation of one pair of characters is independent of the other pair of characters.",
    ["Quote Mendel's exact NCERT wording for the Law of Independent Assortment."],
    "(a) Any two reasons: (1) Large sample size gave statistical credibility; (2) Selected true-breeding pea lines and tracked one or two contrasting traits at a time; (3) Garden pea had short life cycle, bisexual flowers, and clear contrasting characters.\n(b) Law of Independent Assortment: 'When two pairs of traits are combined in a hybrid, segregation of one pair of characters is independent of the other pair of characters' (explaining the 9:3:3:1 dihybrid F2 ratio).",
    [
      "(a) Large sample size + true-breeding lines (1–2 traits at a time).",
      "(b) Exact law: segregation of one pair of characters is independent of the other pair.",
    ],
    "Independent assortment = one pair segregates independently of the other.",
    "Dono pairs ke alleles alag-alag (independently) assort hote hain → 9:3:3:1.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.4)", kw: ["mendel success", "independent assortment"] }
  ),

  sub(
    132, 3, 2025, "Medium", T_CHROM, S_LINKAGE,
    "Thomas Hunt Morgan carried out several dihybrid crosses in Drosophila melanogaster to study genes that were sex linked.\n(a) Give four major reasons for using the tiny fruit flies by Morgan for his experiments.\n(b) How did Morgan and his group explain the physical association of the two genes on a chromosome to the frequency of recombination between gene pairs on the same chromosome?",
    "(a) Simple lab medium, ~2-week life cycle, large progeny per mating, distinct sexes & visible mutations.\n(b) Genes tightly linked (close on chromosome) show very low recombination (e.g. y–w: 1.3%); loosely linked (far apart) show higher recombination (e.g. w–m: 37.2%).",
    ["Cite both Cross A (y–w: 1.3%) and Cross B (w–m: 37.2%) plus Sturtevant's mapping idea."],
    "(a) Four reasons: (1) grown easily on simple synthetic medium; (2) completes life cycle in ~2 weeks; (3) single mating produces huge progeny; (4) clear differentiation of male and female flies with easily visible hereditary variations.\n(b) Morgan found that tightly linked genes located close together on the same chromosome exhibit very low recombination frequency (y & w = 1.3%), whereas loosely linked genes located far apart show much higher recombination frequency (w & m = 37.2%). Thus, recombination frequency directly reflects physical distance between genes on a chromosome (used by Sturtevant for gene mapping).",
    [
      "(a) Medium, 2-week cycle, high progeny, clear sex/mutations.",
      "(b) Close = tight linkage = low recomb (1.3%); Far = loose linkage = high recomb (37.2%).",
    ],
    "Distance ∝ Recombination % (1.3% y–w vs 37.2% w–m).",
    "Paas ke genes = kam recombination (1.3%); door ke genes = zyada recombination (37.2%).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.4)", kw: ["morgan", "drosophila", "linkage", "recombination"] }
  ),

  sub(
    133, 3, 2025, "Easy", T_MENDEL, S_MONO,
    "Gregor Mendel used true-breeding pea lines to conduct his hybridisation experiments in garden pea.\n(a) Explain what is meant by true-breeding pea lines.\n(b) State the three important points of law of dominance as proposed by Gregor Mendel.",
    "(a) True-breeding lines undergo continuous self-pollination and show stable trait inheritance for several generations.\n(b) (1) Characters are controlled by discrete units (factors); (2) Factors occur in pairs; (3) In a dissimilar pair, one factor dominates (dominant) over the other (recessive).",
    ["Recall the exact 3 bullet statements of NCERT Law of Dominance."],
    "(a) A true-breeding (pure) line is one that, having undergone continuous self-pollination, exhibits stable trait inheritance and expression for several successive generations (homozygous, e.g. TT or tt).\n(b) Three points of Mendel's Law of Dominance:\n(i) Characters are controlled by discrete units called factors.\n(ii) Factors occur in pairs.\n(iii) In a dissimilar pair of factors, one member of the pair dominates (dominant) the other (recessive).",
    [
      "(a) Continuous self-pollination → stable inheritance over generations (homozygous).",
      "(b) Discrete factors; occur in pairs; in dissimilar pair one dominates the other.",
    ],
    "True-breeding = stable selfed pure line; 3 points: Discrete, Pairs, Dominant>Recessive.",
    "True-breeding = kai peedhi tak same trait. Dominance: discrete factors, pair mein, ek dusre ko dabata hai.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.2)", kw: ["true-breeding", "law of dominance"] }
  ),

  sub(
    134, 3, 2025, "Easy", T_DIS, S_CHR_D,
    "During a medical investigation, an infant was found to possess an extra copy of chromosome no. 21. Identify the disorder the child is suffering from. Describe the symptoms the child is likely to develop later in life.",
    "Down's syndrome (trisomy 21). Symptoms: short stature, small round head, furrowed tongue, partially open mouth, broad palm with characteristic palm crease, retarded physical/psychomotor/mental development.",
    ["Give complete NCERT symptom cluster for Down's syndrome."],
    "Disorder: Down's syndrome (trisomy 21; 47 chromosomes). Symptoms likely to appear: (1) short statured with small round head; (2) furrowed tongue and partially open mouth; (3) broad palm with characteristic palm crease; (4) retarded physical, psychomotor, and mental development.",
    [
      "Identification: Down's syndrome (trisomy of chromosome 21).",
      "Symptoms: short stature, small round head, furrowed tongue, partially open mouth, broad palm crease, developmental delay.",
    ],
    "Extra chr 21 = Down's syndrome (6 classic NCERT traits).",
    "Trisomy 21 = Down's syndrome: chhota sar, furrowed tongue, open mouth, palm crease, delayed development.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.3)", kw: ["down syndrome", "trisomy 21"] }
  ),

  sub(
    135, 3, 2025, "Medium", T_MENDEL, S_INCOMP,
    "Study the diagram of genotype, RBC and phenotype for ABO blood groups given below and answer:\n(a) How many alleles are involved in blood grouping?\n(b) A person having 'AB' blood group has both dominant alleles. What is this inheritance type called?\n(c) A man with 'A' blood group marries a woman with 'B' blood group. Can they have a child with 'O' blood group? Explain with the help of a cross.",
    "(a) Three alleles (Iᴬ, Iᴮ, and i).\n(b) Co-dominance.\n(c) Yes — if both parents are heterozygous (Iᴬi × Iᴮi), 25% of their children can have blood group O (ii).",
    ["Complete subpart (c) with a Punnett square (Iᴬ, i) × (Iᴮ, i)."],
    "(a) Three alleles of gene I govern human ABO blood grouping: Iᴬ, Iᴮ, and i (multiple allelism).\n(b) Co-dominance — in IᴬIᴮ, both alleles express their respective A and B sugar polymers equally on the RBC surface.\n(c) YES, a couple with blood groups A and B can have an O-group child if both are heterozygous carriers of allele i: Man (Iᴬi) × Woman (Iᴮi) → gametes (Iᴬ, i) × (Iᴮ, i) → offspring: IᴬIᴮ (AB, 25%), Iᴬi (A, 25%), Iᴮi (B, 25%), ii (O, 25%) — completing subpart (c) omitted in the source PDF.",
    [
      "(a) 3 alleles: Iᴬ, Iᴮ, i.",
      "(b) Co-dominance.",
      "(c) Yes: Iᴬi × Iᴮi → 25% ii (blood group O).",
    ],
    "3 alleles, Co-dominance, Yes: Iᴬi × Iᴮi → 25% O.",
    "3 alleles (Iᴬ, Iᴮ, i), Co-dominance, aur haan Iᴬi × Iᴮi se 25% O baccha possible hai!",
    {
      img: "c12-bio-ch04-q135-abo-table",
      alt: "Table showing six ABO blood group genotypes, RBC surface antigens, and phenotypes",
      ncertRef: "NCERT Class 12 Biology, Ch. 4 (Table 4.2)",
      kw: ["abo table", "codominance", "multiple alleles"],
    }
  ),

  sub(
    136, 3, 2025, "Easy", T_DIS, S_MEND_D,
    "Name a blood related autosomal Mendelian disorder. Why is it called as Mendelian disorder? How is the disorder transmitted from parents to offspring?",
    "Sickle-cell anaemia (or Thalassemia). Called Mendelian because it results from a single-gene mutation (HBB on chr 11) following Mendel's laws. Transmitted as autosomal recessive: appears only when both parents carry/donate a mutant allele (HbᴬHbˢ × HbᴬHbˢ → 25% HbˢHbˢ).",
    ["Include both the reason it's Mendelian AND the carrier-cross transmission pattern."],
    "Example: Sickle-cell anaemia (autosomal recessive; point mutation GAG → GUG, Glu → Val at position 6 of β-globin). It is called a Mendelian disorder because it is caused by alteration in a SINGLE gene and follows Mendel's laws of inheritance (traceable by pedigree). Transmission: from both parents to offspring when both are heterozygous carriers (HbᴬHbˢ × HbᴬHbˢ → 25% HbᴬHbᴬ normal, 50% HbᴬHbˢ carriers, 25% HbˢHbˢ affected).",
    [
      "Name: Sickle-cell anaemia (or Thalassemia).",
      "Mendelian: single-gene mutation following Mendel's laws & traceable via pedigree.",
      "Transmission: autosomal recessive — HbᴬHbˢ × HbᴬHbˢ → 25% affected HbˢHbˢ.",
    ],
    "Sickle-cell anaemia: single gene (HBB) + autosomal recessive (25% if both carriers).",
    "Sickle-cell single gene defect hai (Mendelian); dono carrier parents se 25% bacche affected hote hain.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.2)", kw: ["sickle cell anaemia", "mendelian disorder"] }
  ),

  sub(
    137, 3, 2025, "Easy", T_DIS, S_CHR_D,
    "Name one commonly occurring genetic disorder in humans which is caused due to monosomy (one chromosome less than the normal number of chromosomes) of sex chromosome. Give its two symptoms.",
    "Turner's syndrome (45, X0). Symptoms: (1) Sterile females with rudimentary ovaries; (2) Short stature & underdeveloped secondary feminine characters.",
    ["Recall the only viable human sex-chromosomal monosomy."],
    "Disorder: Turner's syndrome (karyotype 44 + X0 = 45 chromosomes, caused by loss of one X chromosome). Two symptoms: (1) affected females are sterile because ovaries are rudimentary; (2) short stature and lack of other secondary sexual characters.",
    [
      "Disorder: Turner's syndrome (45, X0).",
      "Symptoms: sterile rudimentary ovaries + short stature / underdeveloped feminine traits.",
    ],
    "Monosomy X = Turner's syndrome (45, X0).",
    "Sex chromosome ki monosomy = Turner's syndrome (45, X0): sterile ovaries aur chhota kad.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.3)", kw: ["turner syndrome", "monosomy"] }
  ),

  sub(
    138, 3, 2025, "Easy", T_SEX, S_BEE,
    "Answer the following questions with respect to the sex determining mechanism observed in honey bee:\n(a) Name the type of sex determination system observed in honey bee.\n(b) Fill in the blanks (i), (ii) and (iii):\nParent: Male — Cell division during gamete formation: (i); Chromosomes in gametes: (ii); Chromosomes in diploid cell of progeny: (iii).\n(c) What will be the sex and chromosome number of the progeny formed from the unfertilised eggs of honey bee?",
    "(a) Haplodiploid sex-determination system (haplodiploidy).\n(b) (i) Mitosis; (ii) 16; (iii) 32.\n(c) Male (drone), 16 chromosomes (haploid).",
    ["Males are already haploid (n = 16), so they divide by mitosis — not meiosis!"],
    "(a) Haplodiploidy (haplodiploid sex-determination system).\n(b) Male drone (n = 16): (i) Mitosis; (ii) 16 chromosomes per sperm; (iii) 32 chromosomes in diploid female progeny formed upon fertilisation.\n(c) Unfertilised eggs develop parthenogenetically into MALES (drones) with 16 chromosomes (haploid) — completing subpart (c) omitted in the source PDF.",
    [
      "(a) Haplodiploidy.",
      "(b) (i) Mitosis, (ii) 16, (iii) 32.",
      "(c) Male (drone), 16 chromosomes.",
    ],
    "Haplodiploidy | (i) Mitosis (ii) 16 (iii) 32 | Male, 16.",
    "Drone mitosis se 16-chr sperm banata hai; fertilised female 32; unfertilised male (drone) 16!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.5.2)", kw: ["honey bee", "haplodiploidy"] }
  ),

  sub(
    139, 3, 2025, "Easy", T_SEX, S_HETERO,
    "Answer the following questions with respect to the sex determination mechanism in birds:\n(a) Name the type of heterogamety observed in most birds.\n(b) If the birds have 18 pairs of autosomal chromosomes and a pair of sex chromosomes, fill in the blanks (i), (ii), (iii) and (iv):\nMale bird: Total autosomes in a diploid cell (i); Sex chromosomes (ii).\nFemale bird: Total autosomes in a diploid cell (iii); Sex chromosomes (iv).",
    "(a) Female heterogamety (ZZ–ZW type).\n(b) (i) 36; (ii) ZZ; (iii) 36; (iv) ZW.",
    ["Careful: 18 PAIRS of autosomes = 18 × 2 = 36 total autosomes!"],
    "(a) Birds exhibit FEMALE heterogamety (ZZ–ZW system).\n(b) 18 pairs of autosomes = 36 autosomes in a diploid cell of BOTH sexes: (i) Male autosomes = 36; (ii) Male sex chromosomes = ZZ (homogametic); (iii) Female autosomes = 36; (iv) Female sex chromosomes = ZW (heterogametic) — completes the blanks omitted in the source PDF.",
    [
      "(a) Female heterogamety (ZZ–ZW).",
      "(b) Male: (i) 36 autosomes, (ii) ZZ; Female: (iii) 36 autosomes, (iv) ZW.",
    ],
    "18 pairs = 36 autosomes! ♂ 36+ZZ, ♀ 36+ZW.",
    "Pairs ko double karna mat bhulo! 18 pairs = 36 autosomes (Male ZZ, Female ZW).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.5)", kw: ["birds", "female heterogamety", "zz-zw"] }
  ),

  sub(
    140, 3, 2025, "Easy", T_SEX, S_BEE,
    "Answer the following questions with respect to the sex determining mechanism observed in honey bee:\n(a) What is the type of cell division involved in the formation of gametes in a female bee and a male bee respectively?\n(b) Name the type of sex determination system observed in honey bee.\n(c) What is the sex of honey bee formed from the unfertilised eggs? Write the number of chromosomes present in it.",
    "(a) Female (2n=32): Meiosis; Male (n=16): Mitosis.\n(b) Haplodiploidy (haplodiploid sex-determination system).\n(c) Male (drone), 16 chromosomes (haploid).",
    ["Keep female-then-male order exact."],
    "(a) Female honey bee (queen, 2n = 32) forms haploid eggs (n = 16) via MEIOSIS; male honey bee (drone, n = 16) forms haploid sperms (n = 16) via MITOSIS.\n(b) Haplodiploid sex-determination system.\n(c) Unfertilised eggs develop parthenogenetically into MALE honey bees (drones) with 16 chromosomes (completes subpart (c) omitted in the source PDF).",
    [
      "(a) Female = Meiosis; Male = Mitosis.",
      "(b) Haplodiploidy.",
      "(c) Male (drone) with 16 chromosomes.",
    ],
    "♀ Meiosis, ♂ Mitosis | Haplodiploidy | Male (16).",
    "Female Meiosis, Male Mitosis → Haplodiploidy; unfertilised egg = Male (16 chr).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.5.2)", kw: ["honey bee", "meiosis", "mitosis"] }
  ),

  sub(
    141, 3, 2024, "Medium", T_DIS, S_MEND_D,
    "In a family, the father, the daughter and the son are colour blind, whereas the mother has normal vision. Do you think the son and the daughter have inherited the disease from their father? Work out a cross to justify your answer.",
    "No — the son inherited Xᶜ from his carrier MOTHER (not father, who gives Y). The daughter inherited one Xᶜ from her father AND one Xᶜ from her carrier mother (XᶜY × XᶜX).",
    ["A normal mother with a colour-blind son AND daughter MUST be a carrier (XᶜX)."],
    "NO, not from the father alone. Father is colour-blind (XᶜY). Since the son (XᶜY) and daughter (XᶜXᶜ) are BOTH colour-blind while the mother has normal vision, the mother MUST be a carrier (XᶜX).\n• Cross: XᶜY (father) × XᶜX (carrier mother) → gametes (Xᶜ, Y) × (Xᶜ, X) → XᶜXᶜ (colour-blind daughter), XᶜX (carrier daughter), XᶜY (colour-blind son), XY (normal son).\n• Conclusion: Son inherited colour blindness strictly from MOTHER (father gave Y). Daughter inherited one Xᶜ from FATHER and one Xᶜ from MOTHER.",
    [
      "Genotypes: Father XᶜY × Mother XᶜX (carrier).",
      "Son (XᶜY): got Xᶜ from mother, Y from father.",
      "Daughter (XᶜXᶜ): got one Xᶜ from father + one Xᶜ from mother.",
    ],
    "Son ← mother only; Daughter ← BOTH parents (XᶜY × XᶜX).",
    "Beta Xᶜ maa se leta hai; beti ko ek Xᶜ papa se aur ek Xᶜ carrier maa se mila!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.2)", kw: ["colour blindness", "cross"] }
  ),

  sub(
    142, 3, 2024, "Easy", T_DIS, S_MEND_D,
    "Given below is a picture that shows the magnified blood smear of a patient under a microscope (normal biconcave discs mixed with crescent/sickle-shaped RBCs):\n(a) Name the disease the blood smear is indicative of. Write the symptoms of the disease and its cause.\n(b) Explain the inheritance pattern of the disease with the help of a suitable cross.",
    "(a) Sickle-cell anaemia. Symptoms: anaemia, fatigue, weakness, clogged small vessels. Cause: single base substitution (GAG → GUG) substituting Glu → Val at 6th position of β-globin chain.\n(b) Autosomal recessive: HbᴬHbˢ × HbᴬHbˢ → 1 HbᴬHbᴬ (normal) : 2 HbᴬHbˢ (carriers) : 1 HbˢHbˢ (diseased).",
    ["Include GAG → GUG (Glu → Val at 6th β-globin) and the carrier cross."],
    "(a) Disease: Sickle-cell anaemia. Symptoms: chronic anaemia, fatigue, shortness of breath, pain from sickled RBCs blocking capillaries. Cause: point mutation (single base substitution A → U in mRNA codon GAG → GUG) replacing hydrophilic Glutamic acid (Glu) with hydrophobic Valine (Val) at the 6th position of the β-globin chain; polymerisation under low O₂ deforms RBCs into sickle shapes.\n(b) Autosomal recessive inheritance: cross between two carrier parents (HbᴬHbˢ × HbᴬHbˢ) → 25% HbᴬHbᴬ (normal), 50% HbᴬHbˢ (unaffected carriers), 25% HbˢHbˢ (diseased).",
    [
      "(a) Sickle-cell anaemia; GAG → GUG (6th position β-globin Glu → Val).",
      "(b) Autosomal recessive: HbᴬHbˢ × HbᴬHbˢ → 1 : 2 : 1 (25% affected).",
    ],
    "GAG → GUG (Glu → Val) + HbᴬHbˢ × HbᴬHbˢ → 25% HbˢHbˢ.",
    "Crescent RBC = Sickle-cell anaemia (GAG→GUG, Glu→Val); dono carriers se 25% diseased.",
    {
      img: "c12-bio-ch04-q142-sickle-smear",
      alt: "Magnified blood smear schematic showing normal biconcave discs mixed with sickle-shaped red blood cells",
      ncertRef: "NCERT Class 12 Biology, Ch. 4 (Fig. 4.15)",
      kw: ["sickle cell anaemia", "blood smear", "gag gug"],
    }
  ),

  sub(
    143, 3, 2024, "Easy", T_DIS, S_CHR_D,
    "(a) (i) Write the karyotype and the genetic disorder of an individual who has developed from a zygote formed from an 'XX' egg fertilised by a 'Y' sperm.\n(ii) Mention any two symptoms of this genetic disorder.\n(iii) Write the possible reason that leads to the formation of this 'XX' egg.\nOR\n(b) In case of any dispute, a very small sample of tissue or even a drop of blood can help us to determine the paternity of a child. Provide a scientific explanation to substantiate the statement.",
    "(a) (i) 47, XXY (44 + XXY) — Klinefelter's syndrome. (ii) Tall sterile male, gynaecomastia (enlarged breasts). (iii) Nondisjunction (failure of segregation of X chromosomes) during meiosis.\nOR (b) DNA fingerprinting: every individual's DNA (extracted from blood/tissue) carries unique VNTR polymorphisms inherited 50% from each parent; amplified via PCR if sample is tiny.",
    ["Add '47' and '44 + XXY' explicitly for karyotype."],
    "(a)(i) Karyotype: 47, XXY (44 + XXY); Disorder: Klinefelter's syndrome.\n(ii) Symptoms: overall masculine development with feminine characters like breast development (gynaecomastia), tall stature, sterility.\n(iii) Cause of 'XX' egg: nondisjunction (failure of homologous X chromosomes / sister chromatids to segregate) during oogenesis.\nOR (b) DNA from any tissue/blood cell shows identical VNTR polymorphism unique to each individual (except identical twins). Because a child inherits 50% of DNA bands from each biological parent, comparing VNTR banding patterns (using PCR amplification for minute samples) conclusively resolves paternity.",
    [
      "(i) 44 + XXY (47) — Klinefelter's syndrome.",
      "(ii) Gynaecomastia + sterility / tall stature.",
      "(iii) Nondisjunction during meiosis (oogenesis).",
    ],
    "XX + Y = 47, XXY Klinefelter's (nondisjunction).",
    "XX egg + Y sperm = XXY (Klinefelter's syndrome, 47) — reason hai meiosis mein nondisjunction.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.3; OR Ch. 5 Sec. 5.10)", kw: ["klinefelter", "nondisjunction", "dna fingerprinting"] }
  ),

  sub(
    144, 3, 2024, "Easy", T_SEX, S_BEE,
    "(a) Explain the mechanism of haplo-diploid pattern of sex determination with the help of a suitable example. Why is this pattern so called?\nOR\n(b) T.H. Morgan and his colleagues worked with Drosophila melanogaster for their experiments. State the findings they arrived at and explain how.",
    "(a) Honey bee: females are diploid (2n=32, fertilised eggs) and males/drones are haploid (n=16, unfertilised eggs by parthenogenesis). Called haplodiploidy because males are haploid and females are diploid.\nOR (b) Morgan discovered sex-linkage, linkage & recombination (cross A y–w 1.3% vs cross B w–m 37.2% recombinants), showing genes on same chromosome vary in linkage strength.",
    ["Explicitly answer 'Why is this pattern so called?'"],
    "(a) In honey bees, sex is determined by the number of sets of chromosomes (haplodiploidy): diploid females (queen/workers, 2n = 32) arise from fertilised eggs (egg + sperm) and form eggs (n = 16) via meiosis. Haploid males/drones (n = 16) arise directly from unfertilised eggs by parthenogenesis and form sperms (n = 16) via mitosis. It is called 'haplo-diploid' because one sex (male) is haploid while the other (female) is diploid.\nOR (b) Working with sex-linked dihybrid crosses in Drosophila, Morgan found parental types far exceeded expected 9:3:3:1 (y–w: 98.7% parental, 1.3% recombinant; w–m: 62.8% parental, 37.2% recombinant), proving genes reside on chromosomes and show linkage inversely related to distance.",
    [
      "Example: Honey bee (queen 32, drone 16).",
      "Meiosis in females; mitosis + parthenogenesis for males.",
      "Name reason: males haploid (n) + females diploid (2n).",
    ],
    "Male haploid + Female diploid = Haplo-diploid.",
    "Isliye haplodiploid kehte hain kyunki male haploid (16) aur female diploid (32) hoti hai.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.5.2 & 4.4)", kw: ["haplodiploidy", "morgan"] }
  ),

  sub(
    145, 3, 2024, "Easy", T_MENDEL, S_INCOMP,
    "'Human blood group (ABO group) inheritance is a good example of multiple allelism and co-dominance.' Justify the statement.",
    "Multiple allelism: gene I has 3 alleles (Iᴬ, Iᴮ, i) in the population (more than 2 alleles). Co-dominance: in genotype IᴬIᴮ, both alleles express their own A and B sugar polymers equally on RBC membranes (blood group AB).",
    ["Give clear justification for BOTH terms separately."],
    "1. Multiple allelism: Normally a gene has 2 alleles, but the human ABO gene 'I' exists in THREE allelic forms in the population — Iᴬ, Iᴮ, and i (though any individual carries only two). Thus it exemplifies multiple allelism.\n2. Co-dominance: In heterozygote IᴬIᴮ, neither allele masks the other; BOTH alleles express their respective sugar-polymer antigens (A and B) equally and simultaneously on the RBC plasma membrane, producing blood group AB.",
    [
      "Multiple allelism: 3 alleles (Iᴬ, Iᴮ, i) of gene I in population.",
      "Co-dominance: IᴬIᴮ expresses BOTH A & B antigens equally (blood group AB).",
    ],
    "3 alleles = Multiple allelism; IᴬIᴮ = Co-dominance.",
    "Population mein 3 alleles (multiple allelism) aur IᴬIᴮ mein dono express (co-dominance).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.3)", kw: ["abo", "multiple allelism", "codominance"] }
  ),

  sub(
    146, 3, 2024, "Hard", T_MENDEL, S_DIHYB,
    "Three crosses were carried out in pea plants with respect to flower colour violet/white (V/v) and flower position axial/terminal (A/a):\n(a) Violet, axial × white, axial → 6/16 white axial, 2/16 white terminal, 6/16 violet axial, 2/16 violet terminal.\n(b) Violet, axial × white, terminal → 1/4 violet axial, 1/4 violet terminal, 1/4 white axial, 1/4 white terminal.\n(c) Violet, axial × violet, axial → 3/4 violet axial, 1/4 white axial.\nFind the genotypes of each of the parental pairs of crosses 'a', 'b' and 'c'.",
    "(a) VvAa × vvAa\n(b) VvAa × vvaa\n(c) VvAA × VvAA (or VvAA × VvAa).",
    ["Solve EACH trait (V/v and A/a) separately as independent monohybrid ratios!"],
    "Split each cross into two independent monohybrid crosses (exact solution — omitted by the source compilation PDF):\n• (a) Colour: 8 violet : 8 white = 1:1 → Vv × vv. Position: 12 axial : 4 terminal = 3:1 → Aa × Aa. Combine → VvAa × vvAa.\n• (b) Colour: 1 violet : 1 white → Vv × vv. Position: 1 axial : 1 terminal → Aa × aa. Combine → VvAa × vvaa (dihybrid test cross).\n• (c) Colour: 3/4 violet : 1/4 white = 3:1 → Vv × Vv. Position: 100% axial (no terminal progeny!) → at least one parent is AA → VvAA × VvAA (note: VvAA × VvAa also produces 100% axial and 3:1 violet:white!).",
    [
      "(a) V:v = 8:8 (1:1 → Vv×vv); A:a = 12:4 (3:1 → Aa×Aa) ⇒ VvAa × vvAa.",
      "(b) V:v = 1:1 (Vv×vv); A:a = 1:1 (Aa×aa) ⇒ VvAa × vvaa.",
      "(c) V:v = 3:1 (Vv×Vv); A:a = 1:0 (AA×AA or AA×Aa) ⇒ VvAA × VvAA (or VvAA × VvAa).",
    ],
    "Split into 2 monohybrid ratios: (a) VvAa×vvAa, (b) VvAa×vvaa, (c) VvAA×VvAA.",
    "Dono traits alag-alag solve karo — 3:1 = Aa×Aa, 1:1 = Aa×aa, 1:0 = AA×AA/Aa!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.4)", kw: ["dihybrid genotypes", "back calculation"] }
  ),

  sub(
    147, 3, 2024, "Easy", T_MENDEL, S_INCOMP,
    "(a) A man with blood group 'A' marries a woman with blood group 'AB'. The first child born to them has blood group 'B'. Work out a cross to find the genotype of the father. Give the possible blood groups and their genotypes of the children that could be born to this couple (use a Punnett square).\n(b) State the basis of 'ABO' blood grouping in humans.",
    "(a) Father = Iᴬi (must pass 'i' for child to be B, Iᴮi). Cross Iᴬi × IᴬIᴮ → IᴬIᴬ (A), IᴬIᴮ (AB), Iᴬi (A), Iᴮi (B) — ratio 50% A : 25% AB : 25% B.\n(b) Presence or absence of two surface antigens (sugar polymers A and B) on the plasma membrane of RBCs.",
    ["Remember to state part (b) explicitly — it was skipped in the source PDF!"],
    "(a) Woman (AB) = IᴬIᴮ. First child has blood group B, which cannot contain Iᴬ; thus the child is Iᴮi and inherited allele 'i' from the father — proving the father is heterozygous Iᴬi. Punnett square (Iᴬ, i) × (Iᴬ, Iᴮ) yields: IᴬIᴬ (Group A), IᴬIᴮ (Group AB), Iᴬi (Group A), Iᴮi (Group B) → 2 A : 1 AB : 1 B (50% A, 25% AB, 25% B).\n(b) Basis of ABO blood grouping: presence or absence of two sugar-polymer surface antigens (A and B) on the plasma membrane of red blood cells (RBCs).",
    [
      "(a) Child B (Iᴮi) forces father = Iᴬi.",
      "Punnett (Iᴬ, i) × (Iᴬ, Iᴮ): IᴬIᴬ (A), Iᴬi (A), IᴬIᴮ (AB), Iᴮi (B).",
      "(b) Basis: presence/absence of A & B sugar-polymer antigens on RBC membrane.",
    ],
    "Father = Iᴬi; Progeny 2 A : 1 AB : 1 B; Basis = A & B antigens on RBC.",
    "Child B (Iᴮi) se fix ki papa Iᴬi hain; basis = RBC surface par A & B sugar antigens.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.3)", kw: ["abo cross", "punnett square"] }
  ),

  sub(
    148, 3, 2024, "Easy", T_MENDEL, S_INCOMP,
    "With reference to flower colour two independent crosses were made, one between true breeding garden pea plants and another between true breeding Antirrhinum plants. Write the phenotypes of their F1-progeny. Justify your answer giving reason.",
    "Garden pea (VV × vv): F1 all Violet (complete dominance). Antirrhinum (RR × rr): F1 all Pink (incomplete dominance).",
    ["Compare complete dominance vs incomplete dominance."],
    "• Garden pea (Pisum sativum): True-breeding violet (VV) × white (vv) → F1 all VIOLET (Vv), because violet is completely dominant over white (Law of Dominance — only one allele expresses in heterozygote).\n• Snapdragon (Antirrhinum majus): True-breeding red (RR) × white (rr) → F1 all PINK (Rr), due to INCOMPLETE DOMINANCE — neither allele completely masks the other, yielding an intermediate phenotype.",
    [
      "Pea (VV × vv) → all Violet (Vv): complete dominance.",
      "Antirrhinum (RR × rr) → all Pink (Rr): incomplete dominance.",
    ],
    "Pea F1 = Violet (complete dom); Antirrhinum F1 = Pink (incomplete dom).",
    "Pea mein Vv violet banta hai (complete dominance); Antirrhinum mein Rr pink banta hai (incomplete dominance).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.3)", kw: ["pea", "antirrhinum", "incomplete dominance"] }
  ),

  sub(
    149, 3, 2024, "Easy", T_MENDEL, S_MONO,
    "A pea plant with purple flowers, when crossed with a plant with white, produced 50 plants with only purple flowers. On selfing these plants produced 482 plants with purple flower and 162 with white flowers. Explain the pattern of inheritance with the help of Punnett square.",
    "Complete dominance (Law of Dominance & Law of Segregation). PP × pp → 50 Pp (all purple F1). Selfing Pp × Pp → 482 purple : 162 white ≈ 2.98 : 1 ≈ 3 : 1 phenotypic ratio (1 PP : 2 Pp : 1 pp).",
    ["Calculate 482 / 162 ≈ 3 : 1 to prove the Mendelian monohybrid ratio!"],
    "Pattern of inheritance: Complete dominance / Mendelian monohybrid inheritance (Laws of Dominance and Segregation).\n• P generation: Pure purple (PP) × Pure white (pp) → F1: 50 Pp plants (100% purple — showing purple completely dominates white).\n• Selfing F1 (Pp × Pp): Punnett square gives 1 PP : 2 Pp : 1 pp = 3 purple : 1 white.\n• Observed F2: 482 / 162 = 2.98 ≈ 3 : 1, confirming alleles segregate unchanged without blending.",
    [
      "P: PP × pp → F1: 50 Pp (all purple).",
      "F1 self (Pp × Pp): Punnett outputs PP, Pp, Pp, pp (3:1).",
      "Ratio check: 482 : 162 ≈ 3 : 1 → Laws of Dominance & Segregation.",
    ],
    "482 ÷ 162 = 2.98 ≈ 3 : 1 (Monohybrid cross).",
    "482/162 lagbhag 3:1 hai — yeh classic monohybrid cross (Dominance + Segregation) hai!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.2)", kw: ["monohybrid cross", "3:1", "punnett square"] }
  ),

  sub(
    150, 3, 2024, "Easy", T_MENDEL, S_INCOMP,
    "Expression of different genes for different traits may show dominance, incomplete dominance or co-dominance. Write about expression of such genes with the help of one example each.",
    "Dominance: only dominant allele expresses in heterozygote (Pea tall Tt → Tall). Incomplete dominance: intermediate blend phenotype (Snapdragon Rr → Pink). Co-dominance: both alleles express equally (Human AB blood group IᴬIᴮ → both A & B).",
    ["Give definition + one exact NCERT example for all three."],
    "1. Dominance: In a heterozygote, only the dominant allele expresses itself, masking the recessive allele — e.g. garden pea height (Tt = tall; violet Vv = violet).\n2. Incomplete dominance: Neither allele is completely dominant, so the heterozygote shows an intermediate phenotype — e.g. snapdragon (Antirrhinum) flower colour (Rr = pink from red RR × white rr).\n3. Co-dominance: Both alleles express themselves fully and equally in the heterozygote — e.g. human ABO blood group (IᴬIᴮ = blood group AB with both A and B RBC surface antigens).",
    [
      "Dominance: 1 allele expressed (Pea Tt = Tall).",
      "Incomplete dominance: intermediate phenotype (Snapdragon Rr = Pink).",
      "Co-dominance: both alleles equally expressed (ABO IᴬIᴮ = AB).",
    ],
    "Dom = 1 wins; Incomp = blend; Codom = both win.",
    "Dominance (ek jeete: Tall), Incomplete (beech ka: Pink), Codominance (dono barabar: AB).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.2–4.1.3)", kw: ["dominance", "incomplete dominance", "codominance"] }
  ),

  sub(
    151, 3, 2023, "Medium", T_DIS, S_PED,
    "Study the given pedigree chart and answer:\n(a) Is the trait given in the chart dominant or recessive? Give reason in support of your answer.\n(b) Is this trait autosomal or sex-linked? Give reason in support of your answer.\n(c) Write the possible genotypes of the children numbers '1' and '3' of the second generation.",
    "(a) Recessive (unaffected parents produce affected children — skips generation).\n(b) Autosomal (affected daughter II-4 from unaffected father I-1 rules out X-linked recessive).\n(c) II-1 (unaffected male) = AA or Aa; II-3 (unaffected male, father of affected III-1) = Aa.",
    ["Carefully track child II-3's own affected son (III-1) — it locks II-3 as Aa!"],
    "(a) RECESSIVE — neither parent in Gen I shows the trait yet affected children (II-2, II-4) appear in Gen II.\n(b) AUTOSOMAL — daughter II-4 is affected even though her father I-1 is unaffected (for X-linked recessive, an affected daughter must have an affected father).\n(c) Second generation (parents I-1 = Aa × I-2 = Aa): child 1 (unaffected male, no affected offspring shown) = AA or Aa; child 3 (unaffected male who produces affected son III-1) MUST be heterozygous carrier = Aa.",
    [
      "(a) Unaffected Gen I → affected Gen II ⇒ Recessive.",
      "(b) Affected daughter II-4 from normal father I-1 ⇒ Autosomal.",
      "(c) II-1 = AA or Aa; II-3 = Aa (must pass 'a' to III-1).",
    ],
    "Recessive, Autosomal; II-1 = AA/Aa, II-3 = Aa.",
    "Normal baap ki affected beti = autosomal recessive; II-3 ka beta affected hai isliye II-3 pakka Aa!",
    {
      img: "c12-bio-ch04-q37-sickle-cell-pedigree",
      alt: "Three-generation autosomal recessive pedigree chart",
      ncertRef: "NCERT Class 12 Biology, Ch. 4 (Fig. 4.14b)",
      kw: ["pedigree", "autosomal recessive", "genotypes"],
    }
  ),

  sub(
    152, 3, 2023, "Medium", T_DIS, S_PED,
    "Study the pedigree chart (individuals 1–9) and answer:\n(i) Is this trait recessive or dominant? Give reason.\n(ii) Is this trait sex-linked or autosomal? Give reason.\n(iii) Among individuals 3, 4 and 7, which one is homozygous for the trait?",
    "(i) Recessive (unaffected parents 3 and 4 have affected son 7).\n(ii) Autosomal (affected father 5 transmits the trait directly to his son 9 — impossible for X-linked recessive).\n(iii) Individual 7 (affected, genotype aa).",
    ["Look at father 5 → son 9 to distinguish autosomal from X-linked!"],
    "(i) RECESSIVE — unaffected parents 3 and 4 produce an affected child (7), proving the trait skips a generation.\n(ii) AUTOSOMAL — affected father (5) transmits the trait directly to his son (9), which rules out X-linked recessive inheritance (fathers pass only Y to sons); thus it is autosomal recessive.\n(iii) Parents 3 and 4 are unaffected heterozygous carriers (Aa × Aa). Individual 7 is affected, hence homozygous recessive (aa).",
    [
      "(i) 3 (normal) × 4 (normal) → 7 (affected) ⇒ Recessive.",
      "(ii) Affected father 5 → affected son 9 (not X-linked) ⇒ Autosomal.",
      "(iii) Individual 7 = homozygous (aa).",
    ],
    "Recessive (3×4→7), Autosomal (5→9), Homozygous = 7 (aa).",
    "3×4 se 7 affected (recessive); papa 5 se beta 9 (autosomal); 7 = homozygous aa!",
    {
      img: "c12-bio-ch04-q152-pedigree-1to9",
      alt: "Three-generation pedigree chart numbered 1 through 9",
      ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.1)",
      kw: ["pedigree 1-9", "autosomal recessive"],
    }
  ),

  sub(
    153, 3, 2023, "Hard", T_DIS, S_PED,
    "Study the pedigree chart (individuals 1–8) and answer:\n(a) Is the disease a recessive or dominant disorder? Give reason.\n(b) Identify the female individual who for sure is homozygous.\n(c) Genotype of which one individual cannot be identified in this pedigree chart?\n(d) Identify a male who is definitely heterozygous.\n(e) Is this disease sex-linked or autosomal?",
    "(a) Recessive (unaffected 1×2 → 3; unaffected 4×5 → 6).\n(b) Female 3 (affected, aa).\n(c) Individual 7 or 8 (unaffected offspring of Aa×Aa can be AA or Aa).\n(d) Male 2 (or Male 5 — unaffected father of affected child).\n(e) Autosomal (affected daughter 3 has unaffected father 2).",
    ["Solve all 5 subparts systematically (note: fixes ambiguity from source PDF)."],
    "(a) RECESSIVE — unaffected parents (1 × 2) have affected daughter (3), and unaffected parents (4 × 5) have affected son (6).\n(b) Female 3 — affected by a recessive disorder, so definitively homozygous recessive (aa).\n(c) Individual 7 (or 8) — both are unaffected children of two carrier parents (Aa × Aa), so either could be AA or Aa (indeterminate).\n(d) Male 2 (also Male 5) — unaffected father who must pass one recessive allele 'a' to affected daughter 3 (or affected son 6), so definitely heterozygous (Aa).\n(e) AUTOSOMAL — affected daughter 3 comes from unaffected father 2, ruling out X-linked recessive.",
    [
      "(a) Recessive (skips generation twice: 1×2→3, 4×5→6).",
      "(b) Female 3 (aa).",
      "(c) 7 or 8 (AA or Aa).",
      "(d) Male 2 (or Male 5) — carrier Aa.",
      "(e) Autosomal (father 2 normal, daughter 3 affected).",
    ],
    "Recessive | ♀3 (aa) | 7 or 8 (AA/Aa) | ♂2 or ♂5 (Aa) | Autosomal.",
    "3 affected female = aa; 7 ya 8 indeterminate (AA/Aa); male 2 aur 5 pakka carrier Aa; autosomal!",
    {
      img: "c12-bio-ch04-q153-pedigree-1to8",
      alt: "Three-generation pedigree chart numbered 1 through 8",
      ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.1)",
      kw: ["pedigree 1-8", "autosomal recessive"],
    }
  ),

  sub(
    154, 3, 2020, "Easy", T_DIS, S_MEND_D,
    "Generally it is observed that human males suffer from hemophilia more than human females, who rarely suffer from it. Explain giving reasons.",
    "Haemophilia is X-linked recessive. Males (XY) have only one X chromosome, so a single recessive allele (XʰY) causes the disease. Females (XX) need two mutant alleles (XʰXʰ) — requiring both a haemophilic father (XʰY) and at least a carrier mother (XᴴXʰ), which is very rare.",
    ["Explain hemizygous males (XY) vs diploid X chromosomes in females (XX)."],
    "Haemophilia is an X-linked recessive disorder.\n• Males (XY) possess only ONE X chromosome (hemizygous): inheriting a single defective Xʰ from a carrier mother makes them haemophilic (XʰY).\n• Females (XX) possess TWO X chromosomes: one defective allele produces only a healthy carrier (XᴴXʰ). For a female to suffer (XʰXʰ), her father MUST be haemophilic (XʰY) AND her mother must be at least a carrier (XᴴXʰ) — an extremely rare combination (and severe haemophilic males rarely survived to fatherhood historically).",
    [
      "Haemophilia = X-linked recessive.",
      "Male (XY): 1 mutant Xʰ → diseased (XʰY).",
      "Female (XX): needs 2 mutant alleles (XʰXʰ) → requires haemophilic father + carrier mother (rare).",
    ],
    "Male = 1 X (hemizygous); Female = needs 2 Xʰ (rare).",
    "Male ke paas ek hi X hai toh ek Xʰ se disease ho jaata hai; female ko dono Xʰ chahiye (bahut rare).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.2)", kw: ["haemophilia", "males vs females"] }
  ),

  sub(
    155, 3, 2020, "Easy", T_MENDEL, S_INCOMP,
    "F1 progeny of pea plant bearing violet flowers and snapdragon plant bearing red flowers were selfed to produce their respective F2 progeny. Compare the phenotypes, the genotypes and the pattern of inheritance of their respective F2 progeny.",
    "Pea (complete dominance): F2 phenotypes 3 violet : 1 white; genotypes 1 VV : 2 Vv : 1 vv.\nSnapdragon (incomplete dominance): F2 phenotypes 1 red : 2 pink : 1 white; genotypes 1 RR : 2 Rr : 1 rr (phenotypic = genotypic ratio).",
    ["Make sure BOTH pea AND snapdragon F2 ratios are compared (source PDF skipped snapdragon!)."],
    "Side-by-side comparison of F2 progeny (completing snapdragon omitted by source PDF):\n• Garden Pea (VV × vv → F1 Vv violet): Complete dominance (Law of Dominance). F2 phenotypic ratio = 3 Violet : 1 White; genotypic ratio = 1 VV : 2 Vv : 1 vv (ratios differ).\n• Snapdragon / Antirrhinum (RR × rr → F1 Rr pink): Incomplete dominance (deviation from Mendel). F2 phenotypic ratio = 1 Red : 2 Pink : 1 White; genotypic ratio = 1 RR : 2 Rr : 1 rr (phenotypic & genotypic ratios are identical).",
    [
      "Pattern: Complete dominance (pea) vs Incomplete dominance (snapdragon).",
      "F2 Phenotypes: 3:1 (violet:white) vs 1:2:1 (red:pink:white).",
      "F2 Genotypes: 1:2:1 (VV:Vv:vv) vs 1:2:1 (RR:Rr:rr).",
    ],
    "Pea: 3:1 pheno / 1:2:1 geno; Snapdragon: 1:2:1 BOTH.",
    "Pea mein phenotypic 3:1 aur genotypic 1:2:1; Snapdragon mein dono 1:2:1 hote hain!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.3)", kw: ["pea vs snapdragon", "incomplete dominance"] }
  ),

  sub(
    156, 3, 2020, "Easy", T_SEX, S_BEE,
    "Study the schematic cross between the male and the female honey bees given below and answer:\n(a) Identify the cell divisions 'A' and 'B' that lead to gamete formation in female and male honey bees respectively.\n(b) Name the process 'C' that leads to the development of male honey bee (drone).",
    "(a) A = Meiosis (female, 2n=32 → eggs n=16); B = Mitosis (male, n=16 → sperms n=16).\n(b) C = Parthenogenesis.",
    ["Source PDF accidentally pasted a pedigree chart here — use the accurate honey bee diagram!"],
    "In honey bee haplodiploidy (replaces the wrongly pasted pedigree image in the source PDF):\n(a) A = Meiosis (diploid queen 2n = 32 produces haploid eggs n = 16); B = Mitosis (haploid male drone n = 16 produces haploid sperms n = 16).\n(b) C = Parthenogenesis (unfertilised egg develops directly into a haploid male drone with 16 chromosomes).",
    [
      "A (female 32 → egg 16) = Meiosis.",
      "B (male 16 → sperm 16) = Mitosis.",
      "C (unfertilised egg → drone) = Parthenogenesis.",
    ],
    "A = Meiosis, B = Mitosis, C = Parthenogenesis.",
    "A = Meiosis (queen), B = Mitosis (drone), C = Parthenogenesis (bina fertilisation drone).",
    {
      img: "c12-bio-ch04-q156-honeybee",
      alt: "Honey bee haplodiploid sex determination schematic labelled A, B and C",
      ncertRef: "NCERT Class 12 Biology, Ch. 4 (Fig. 4.12)",
      kw: ["honey bee", "parthenogenesis", "meiosis", "mitosis"],
    }
  ),

  sub(
    157, 3, 2020, "Easy", T_DIS, S_MEND_D,
    "A normal couple has their first child, who is haemophilic. Work out a cross to show how it is possible. State the possibility of the normal and the haemophilic children, along with their sexes, that can be born to them.",
    "Normal father (XᴴY) × Carrier mother (XᴴXʰ). Progeny: 25% normal daughter (XᴴXᴴ), 25% carrier daughter (XᴴXʰ), 25% normal son (XᴴY), 25% haemophilic son (XʰY) → 75% phenotypically normal : 25% haemophilic (son).",
    ["State BOTH phenotype % AND exact sexes (50% of sons haemophilic, 0% of daughters)."],
    "Because both parents are phenotypically normal yet have a haemophilic child, father = XᴴY and mother MUST be a heterozygous carrier (XᴴXʰ).\nCross: XᴴY × XᴴXʰ →\n• XᴴXᴴ (25%): normal daughter\n• XᴴXʰ (25%): carrier (phenotypically normal) daughter\n• XᴴY (25%): normal son\n• XʰY (25%): haemophilic son\nTotals: 75% phenotypically normal (all daughters + half of sons); 25% haemophilic (male only — 50% of sons).",
    [
      "Parents: XᴴY (normal male) × XᴴXʰ (carrier female).",
      "Offspring: XᴴXᴴ, XᴴXʰ, XᴴY, XʰY.",
      "75% normal (including 25% carrier daughters); 25% haemophilic (son).",
    ],
    "XᴴY × XᴴXʰ → 25% haemophilic son, 75% normal (25% carrier ♀).",
    "Normal couple = XᴴY × XᴴXʰ → sirf 25% chance ki beta haemophilic ho; beti normal/carrier rahegi.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.2)", kw: ["haemophilia", "carrier cross"] }
  ),

  sub(
    158, 3, 2020, "Easy", T_MENDEL, S_INCOMP,
    "A couple has four children with blood groups A, B, AB and O, respectively. The father of the children has blood group A and the mother has blood group B. Work out a cross to show how it is possible.",
    "Father = Iᴬi (heterozygous A), Mother = Iᴮi (heterozygous B). Punnett square yields IᴬIᴮ (AB), Iᴬi (A), Iᴮi (B), and ii (O) — all four blood groups (25% each).",
    ["An O child (ii) demands both parents carry allele 'i'."],
    "Because one child has blood group O (ii), each parent must carry recessive allele i. Thus father (group A) = Iᴬi and mother (group B) = Iᴮi. Punnett square (Iᴬ, i) × (Iᴮ, i) gives: IᴬIᴮ (AB, 25%), Iᴬi (A, 25%), Iᴮi (B, 25%), ii (O, 25%).",
    [
      "Parents: Iᴬi × Iᴮi.",
      "Punnett outputs: IᴬIᴮ (AB), Iᴬi (A), Iᴮi (B), ii (O) — 1:1:1:1.",
    ],
    "Iᴬi × Iᴮi → A, B, AB, O (1:1:1:1).",
    "Iᴬi × Iᴮi se chaaron blood groups (A, B, AB, O) 25-25% aa sakte hain!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.3)", kw: ["abo blood group", "four children"] }
  ),

  sub(
    159, 3, 2020, "Easy", T_DIS, S_MEND_D,
    "A woman with normal colour vision, whose father was colourblind, married a man with normal colour vision. Work out a cross to show the probability of children born to them with respect to colour vision.",
    "Woman = XᶜX (carrier, Xᶜ from father); Man = XY. Cross yields: 25% normal daughter (XX), 25% carrier daughter (XᶜX), 25% normal son (XY), 25% colour-blind son (XᶜY).",
    ["Make sure you list probabilities for daughters and sons separately AND total %."],
    "The woman inherited Xᶜ from her colour-blind father (XᶜY) and normal X from her mother → genotype XᶜX (carrier). Husband is normal (XY).\nCross XᶜX × XY:\n• 25% XX (normal daughter)\n• 25% XᶜX (carrier daughter, normal vision)\n• 25% XY (normal son)\n• 25% XᶜY (colour-blind son)\nOverall: 75% normal vision (25% carriers), 25% colour-blind (50% of sons).",
    [
      "Carrier woman XᶜX × Normal man XY.",
      "Progeny: XX, XᶜX, XY, XᶜY (1:1:1:1).",
      "Probability colour-blind = 25% of all children (50% of sons, 0% of daughters).",
    ],
    "XᶜX × XY → 25% colour-blind (son only); 25% carrier daughter.",
    "Normal maa jiske papa colour-blind hon woh carrier (XᶜX) hoti hai → 25% colour-blind son.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.2)", kw: ["colour blindness", "carrier cross"] }
  ),

  sub(
    160, 3, 2020, "Medium", T_SEX, S_BEE,
    "(a) Compare the mechanism of sex determination in humans with that of honey bees, with respect to chromosome number.\n(b) How is the gamete formation comparable in the above two cases?",
    "(a) Humans: both sexes diploid (46 chr; 44+XY male, 44+XX female; XX–XY system). Honey bees: females diploid (32 chr), males haploid (16 chr; haplodiploidy).\n(b) Both females produce haploid gametes by meiosis (humans n=23; honey bee n=16). Males differ: human males use meiosis (46→23), while honey bee drones use mitosis (16→16).",
    ["Compare chromosome numbers (46/46 vs 32/16) AND meiosis vs mitosis in males."],
    "(a) Chromosome number comparison:\n• Humans (XX–XY): Both males (44 + XY) and females (44 + XX) are diploid with 46 chromosomes.\n• Honey bees (haplodiploidy): Females (queen/workers) are diploid with 32 chromosomes (fertilised eggs), while males (drones) are haploid with 16 chromosomes (unfertilised eggs via parthenogenesis).\n(b) Gamete formation:\n• Females in both undergo MEIOSIS (human 46 → 23; bee queen 32 → 16).\n• Males differ: human males undergo MEIOSIS (46 → 23), whereas male honey bees are already haploid and produce sperms by MITOSIS (16 → 16).",
    [
      "(a) Humans: ♂ 46, ♀ 46 (XY/XX) vs Honey bees: ♂ 16 (n), ♀ 32 (2n).",
      "(b) Females: meiosis in both; Males: meiosis (human) vs mitosis (bee drone).",
    ],
    "Humans 46/46 (meiosis in both); Bees 16/32 (mitosis in ♂).",
    "Humans mein dono 46 (meiosis); honey bees mein ♂ 16 (mitosis) aur ♀ 32 (meiosis).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.5.1–4.5.2)", kw: ["humans vs honey bees", "chromosome number"] }
  ),
];
