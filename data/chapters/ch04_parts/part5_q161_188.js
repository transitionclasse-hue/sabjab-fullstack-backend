import {
  sub,
  T_MENDEL,
  T_SEX,
  T_MUT,
  T_DIS,
  S_EXP,
  S_MONO,
  S_INCOMP,
  S_DIHYB,
  S_HETERO,
  S_POINT,
  S_PED,
  S_MEND_D,
  S_CHR_D,
} from "./helpers.js";

// Section C (Part 5): Q161–Q185 (25 × 3M = 75M) + Section D: Q186–Q188 (3 × 4M = 12M) = 28 Qs · 87 marks · CBSE 2026–2003
export const PART5 = [
  sub(
    161, 3, 2020, "Easy", T_DIS, S_MEND_D,
    "Differentiate between the pattern of inheritance in humans of the blood diseases, haemophilia and thalassemia.",
    "Haemophilia: X-linked (sex-linked) recessive clotting disorder affecting mostly males via carrier mothers (criss-cross). Thalassemia: autosomal recessive (chr 16/11) quantitative globin defect affecting males and females equally when both parents are carriers.",
    ["Compare chromosome location, sex prevalence, inheritance pattern, and molecular defect."],
    "Comparison of haemophilia vs thalassemia:\n1. Chromosome & type: Haemophilia is sex-linked (X-linked) recessive; Thalassemia is autosomal recessive (HBA1/HBA2 on chr 16 for α, HBB on chr 11 for β).\n2. Sex affected: Haemophilia mostly affects males (females rarely affected); Thalassemia affects males and females equally.\n3. Carrier transmission: Haemophilia passes from carrier mother (XᴴXʰ) to 50% of sons (criss-cross); Thalassemia requires BOTH parents to be carriers (Aa × Aa → 25% affected).\n4. Biochemical defect: Absence/defect of blood-clotting factor vs reduced synthesis of globin chains (quantitative defect).",
    [
      "Location: X-linked recessive vs Autosomal recessive (chr 11/16).",
      "Sex distribution: Predominantly males vs Equal in both sexes.",
      "Transmission: Carrier mother → sons vs Both carrier parents → 25% affected.",
    ],
    "Haemophilia = X-linked (clotting); Thalassemia = Autosomal (less globin).",
    "Haemophilia X-linked (clotting protein); Thalassemia autosomal (globin chain kam banna).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.2)", kw: ["haemophilia", "thalassemia"] }
  ),

  sub(
    162, 3, 2020, "Easy", T_MENDEL, S_INCOMP,
    "Differentiate between Dominance, Incomplete dominance and Co-dominance with the help of a suitable example of each.",
    "Dominance: one allele masks the other (Pea Tt → Tall, F2 3:1). Incomplete dominance: intermediate phenotype (Snapdragon Rr → Pink, F2 1:2:1). Co-dominance: both alleles express fully together (ABO IᴬIᴮ → AB blood group).",
    ["Present all three cleanly with heterozygote phenotype, F2 ratio, and example."],
    "1. Dominance (Complete dominance): In a heterozygote, only the dominant allele expresses itself while the recessive is suppressed. Example: Pisum sativum height (Tt = tall; F2 = 3:1 phenotypic, 1:2:1 genotypic).\n2. Incomplete dominance: Neither allele dominates completely; the heterozygote displays an intermediate phenotype. Example: Antirrhinum majus (snapdragon) flower colour (RR red × rr white → Rr pink; F2 = 1:2:1 both phenotypic & genotypic).\n3. Co-dominance: Both alleles express themselves equally and independently in the heterozygote. Example: Human ABO blood group (IᴬIᴮ = blood group AB expressing both A and B antigens on RBCs).",
    [
      "Dominance: 1 allele expressed (Pea Tt = Tall; F2 3:1).",
      "Incomplete: intermediate blend (Snapdragon Rr = Pink; F2 1:2:1).",
      "Co-dominance: both alleles equally expressed (ABO IᴬIᴮ = AB).",
    ],
    "1 wins = Dom; blend = Incomp; both equal = Codom.",
    "Dominance (ek), Incomplete (intermediate/pink), Codominance (dono barabar/AB).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.2–4.1.3)", kw: ["dominance", "incomplete dominance", "codominance"] }
  ),

  sub(
    163, 3, 2020, "Easy", T_MENDEL, S_MONO,
    "You are asked to find the genotype of a pea plant bearing violet flowers, growing in your school garden. Give your explanation to get the solution.",
    "Perform a test cross with a homozygous recessive white-flowered pea plant (vv). If 100% violet → VV (homozygous dominant). If 50% violet : 50% white (1:1) → Vv (heterozygous).",
    ["Write both Punnett squares using V/v symbols."],
    "Because violet flower colour is dominant over white, the violet plant's genotype may be VV or Vv. Cross it with a homozygous recessive white-flowered plant (vv) — a test cross:\n• Case 1 (VV × vv): all progeny are Vv → 100% violet ⇒ plant is homozygous dominant (VV).\n• Case 2 (Vv × vv): progeny are 50% Vv (violet) : 50% vv (white) (1:1 ratio) ⇒ plant is heterozygous (Vv).",
    [
      "Name the method: Test cross (unknown violet × white vv).",
      "VV × vv → 100% violet (homozygous).",
      "Vv × vv → 1 violet : 1 white (heterozygous).",
    ],
    "Violet × vv → all violet (VV) OR 1:1 (Vv).",
    "White (vv) se test cross karo: sab violet toh VV, aadhe violet aadhe white toh Vv.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.2)", kw: ["test cross", "violet flower"] }
  ),

  sub(
    164, 3, 2020, "Easy", T_MENDEL, S_MONO,
    "State Mendel's law of dominance. How did he deduce the law? Explain with the help of a suitable example.",
    "Law of Dominance: (1) Characters are controlled by discrete units (factors); (2) Factors occur in pairs; (3) In a dissimilar pair, one dominates (dominant) over the other (recessive). Deduced from monohybrid cross (TT × tt → F1 all Tt tall; F2 3 tall : 1 dwarf).",
    ["Connect F1 uniformity (all tall) + F2 3:1 ratio to the three postulates."],
    "Mendel's Law of Dominance states: (i) Characters are controlled by discrete units called factors; (ii) Factors occur in pairs; (iii) In a dissimilar pair of factors, one member (dominant) dominates the other (recessive).\nDeduction & example: In a monohybrid cross between pure tall (TT) and dwarf (tt) pea plants, ALL F1 progeny (Tt) were tall (only one parental trait appeared). On selfing F1 (Tt × Tt), F2 showed 3 tall : 1 dwarf — demonstrating that the 'tall' factor dominated 'dwarf' in Tt while remaining intact.",
    [
      "State the 3 postulates of Law of Dominance.",
      "Cross: TT × tt → F1 all Tt (tall).",
      "Self F1 (Tt × Tt) → F2 3 tall : 1 dwarf (explains dominance & F1 expression of one trait).",
    ],
    "3 postulates + TT × tt → F1 Tt (tall) → F2 3:1.",
    "F1 mein sirf ek trait (tall) dikhna hi Law of Dominance ka proof hai (TT × tt → Tt).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.2)", kw: ["law of dominance", "monohybrid"] }
  ),

  sub(
    165, 3, 2020, "Easy", T_MENDEL, S_MONO,
    "You are asked to find the genotypes of a tall pea plant growing in your school garden. Name the cross and explain how would you confirm the genotypes.",
    "Test cross (with dwarf pea plant, tt). All tall offspring → homozygous dominant (TT). 50% tall : 50% dwarf (1:1) → heterozygous (Tt).",
    ["Name 'Test cross' explicitly and show both TT×tt and Tt×tt outcomes."],
    "Cross name: Test cross (crossing the dominant-phenotype organism with a homozygous recessive parent, tt).\n• If unknown tall plant is TT: TT × tt → 100% Tt (all tall progeny).\n• If unknown tall plant is Tt: Tt × tt → 50% Tt (tall) : 50% tt (dwarf) — 1:1 ratio.\nThus observing progeny phenotypes confirms the exact genotype.",
    [
      "Cross name: Test cross (tall × dwarf tt).",
      "TT × tt → 100% tall.",
      "Tt × tt → 1 tall : 1 dwarf (50% each).",
    ],
    "Test cross with tt: 100% tall = TT; 1:1 = Tt.",
    "Dwarf (tt) ke saath Test Cross: sab tall = TT, 1:1 ratio = Tt.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.2)", kw: ["test cross", "tall pea"] }
  ),

  sub(
    166, 3, 2020, "Easy", T_MENDEL, S_MONO,
    "Explain Mendel's 'Law of segregation' in a typical monohybrid cross with the help of a suitable example.",
    "Law of Segregation: Alleles do not show blending and both characters recover unchanged in F2; during gamete formation, paired alleles separate so each gamete receives only one allele. Example: TT × tt → F1 Tt (gametes T, t) → F2 1 TT : 2 Tt : 1 tt (3 tall : 1 dwarf).",
    ["Explicitly mention 'no blending' and 'one allele per gamete'."],
    "Mendel's Law of Segregation (Purity of Gametes) states that although parents contain two alleles of a gene, these alleles do NOT blend; during gamete formation they segregate from each other so each gamete receives only ONE allele.\nExample (height in garden pea): P: TT × tt → F1: Tt (all tall; produces 50% T and 50% t gametes). Selfing F1 (Tt × Tt) yields F2: 1 TT (tall) : 2 Tt (tall) : 1 tt (dwarf) — 3:1 phenotypic ratio, proving the recessive dwarf allele reappears unblended.",
    [
      "Statement: alleles segregate without blending; 1 allele per gamete.",
      "P: TT × tt → F1: Tt (gametes T and t in 1:1).",
      "F2: 1 TT : 2 Tt : 1 tt (dwarf recovers pure in 25%).",
    ],
    "No blending + 1 allele/gamete = Law of Segregation.",
    "Gametes banne ke time alleles bina mix hue alag ho jaate hain — yahi Law of Segregation hai.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.2)", kw: ["law of segregation", "purity of gametes"] }
  ),

  sub(
    167, 3, 2019, "Medium", T_MENDEL, S_DIHYB,
    "A tall pea plant bearing violet flowers is crossed with a tall pea plant bearing white flowers. In the F1 progeny, there were tall pea plants with white flowers, tall pea plants with violet flowers, dwarf pea plants with violet flowers and dwarf pea plants with white flowers. Work out the cross to show how is it possible.",
    "Parents: TtVv (tall violet) × Ttvv (tall white). Offspring ratio: 3 tall violet : 3 tall white : 1 dwarf violet : 1 dwarf white.",
    ["Dwarf offspring from two tall parents forces Tt × Tt; white offspring from violet × white forces Vv × vv."],
    "Deduce parental genotypes:\n• Height: Tall × Tall produced dwarf (tt) → BOTH parents must be heterozygous (Tt × Tt).\n• Flower colour: Violet × White produced white (vv) → violet parent must be heterozygous (Vv × vv).\nTherefore cross = TtVv (tall violet) × Ttvv (tall white). Gametes: (TV, Tv, tV, tv) × (Tv, tv) → 8 boxes yielding 3 Tall Violet (TTVv, 2 TtVv) : 3 Tall White (TTvv, 2 Ttvv) : 1 Dwarf Violet (ttVv) : 1 Dwarf White (ttvv).",
    [
      "Height: Tall × Tall → Dwarf ⇒ Tt × Tt.",
      "Colour: Violet × White → White ⇒ Vv × vv.",
      "Cross TtVv × Ttvv → 3 Tall Violet : 3 Tall White : 1 Dwarf Violet : 1 Dwarf White.",
    ],
    "TtVv × Ttvv → 3 : 3 : 1 : 1.",
    "Dwarf aaya toh Tt×Tt; white aaya toh Vv×vv → cross TtVv × Ttvv (3:3:1:1).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.4)", kw: ["dihybrid cross", "TtVv x Ttvv"] }
  ),

  sub(
    168, 3, 2019, "Medium", T_MUT, S_POINT,
    "Given below is the representation of a relevant part of amino acid composition of the β-chain of haemoglobin (Val–His–Leu–Thr–Pro–Glu–Glu; gene CTC/GAG, mRNA GAG), related to the shape of human red blood cells:\n(a) Is this representation of the sequence of amino acids indicating a normal human or a sufferer from a certain blood related genetic disease? Give reason in support of your answer.\n(b) Why is the disease referred to as a Mendelian disorder? Explain.\nOR\nName the kind of diseases/disorders and any two symptoms that are likely to occur in humans if (a) Mutation in the gene that codes for an enzyme phenylalanine hydroxylase occurs. (b) The karyotype is XXY.",
    "(a) NORMAL human (HbA peptide) — the 6th amino acid is Glutamic acid (Glu), coded by GAG (NOT Valine/GUG seen in sickle-cell anaemia).\n(b) Sickle-cell anaemia is called a Mendelian disorder because it is caused by a single-gene point mutation (HBB on chr 11) and follows Mendel's laws (traceable by pedigree).\nOR: (a) Phenylketonuria (PKU) — autosomal recessive; mental retardation, reduced hair/skin pigmentation (phenylpyruvic acid excreted in urine). (b) Klinefelter's syndrome (47, XXY) — tall sterile male, gynaecomastia.",
    ["LOOK closely at amino acid #6 in the diagram — it says Glu (NORMAL), NOT Val!"],
    "(a) This peptide represents a NORMAL human (HbA β-globin chain) because the 6th amino acid is GLUTAMIC ACID (Glu, mRNA codon GAG, template DNA CTC). In sickle-cell anaemia (HbS), a single-base substitution (GAG → GUG) replaces Glu with Valine (Val) (fixing the source PDF which wrongly labelled the normal peptide as diseased).\n(b) Sickle-cell anaemia is a Mendelian disorder because it results from a point mutation in a single gene (HBB) and transmits from parents to offspring following Mendelian autosomal recessive inheritance, traceable by pedigree analysis.\nOR: (a) Phenylketonuria (inborn error of metabolism / autosomal recessive Mendelian): mental retardation, reduced hair and skin pigmentation, phenylpyruvic acid in urine. (b) Klinefelter's syndrome (chromosomal disorder): overall masculine build with gynaecomastia and sterility.",
    [
      "(a) Check position 6: Glu (GAG) → NORMAL HbA (Val/GUG would be HbS sickle-cell).",
      "(b) Single-gene mutation obeying Mendelian autosomal recessive rules & pedigree analysis.",
      "OR: (a) PKU (mental retardation, low pigmentation); (b) Klinefelter's (gynaecomastia, sterility).",
    ],
    "Pos 6 = Glu (GAG) = Normal HbA; Pos 6 = Val (GUG) = Sickle-cell.",
    "6th amino acid Glu (GAG) hai isliye yeh NORMAL HbA chain hai (PDF ne galti se sick likha tha)!",
    {
      img: "c12-bio-ch04-q168-hba-peptide",
      alt: "Beta-globin haemoglobin chain positions 1 to 7 showing Val-His-Leu-Thr-Pro-Glu-Glu with gene CTC/GAG and mRNA GAG",
      ncertRef: "NCERT Class 12 Biology, Ch. 4 (Fig. 4.15 & Sec. 4.7.2)",
      kw: ["hba peptide", "sickle cell", "point mutation", "pku"],
    }
  ),

  sub(
    169, 3, 2019, "Easy", T_MENDEL, S_INCOMP,
    "Explain the phenomena of dominance, multiple allelism and co-dominance taking human ABO blood group as an example.",
    "Dominance: Iᴬi → A, Iᴮi → B (Iᴬ & Iᴮ dominate i). Multiple allelism: 3 alleles (Iᴬ, Iᴮ, i) of gene I in population. Co-dominance: IᴬIᴮ → AB (both A & B antigens expressed equally).",
    ["Cover all three terms explicitly using gene I alleles."],
    "Human ABO blood grouping (gene I) illustrates all three phenomena together:\n1. Dominance: Alleles Iᴬ and Iᴮ are completely dominant over allele i — so Iᴬi gives blood group A and Iᴮi gives blood group B (only the dominant sugar polymer forms).\n2. Multiple allelism: Gene I exists in THREE allelic forms (Iᴬ, Iᴮ, and i) within the human population (more than the usual two alleles).\n3. Co-dominance: When Iᴬ and Iᴮ are present together (IᴬIᴮ), BOTH express their respective sugar polymers equally on the RBC surface, giving blood group AB.",
    [
      "Dominance: Iᴬ > i and Iᴮ > i (Iᴬi = A, Iᴮi = B).",
      "Multiple allelism: 3 alleles Iᴬ, Iᴮ, i in the population.",
      "Co-dominance: IᴬIᴮ expresses both A & B antigens (AB).",
    ],
    "Iᴬi/Iᴮi = Dom; 3 alleles = Multiple; IᴬIᴮ = Codom.",
    "Ek hi ABO example se teeno: Iᴬ>i (Dominance), 3 alleles (Multiple allelism), IᴬIᴮ (Co-dominance)!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.3)", kw: ["abo blood group", "dominance", "multiple allelism", "codominance"] }
  ),

  sub(
    170, 3, 2019, "Easy", T_MENDEL, S_INCOMP,
    "A woman with 'O blood group' marries a man with 'AB blood group'. Work out the cross to show all the possible phenotypes and genotypes of the progeny with respect to blood groups. Explain the pattern of inheritance observed in this cross.",
    "Cross: ii (O) × IᴬIᴮ (AB) → 50% Iᴬi (blood group A) : 50% Iᴮi (blood group B). Demonstrates co-dominance (IᴬIᴮ parent), multiple allelism (Iᴬ, Iᴮ, i), and complete dominance (Iᴬ, Iᴮ over i).",
    ["Notice: NEITHER child can have the parent's O or AB blood group!"],
    "Mother (blood group O) = ii (gamete: i). Father (blood group AB) = IᴬIᴮ (gametes: Iᴬ, Iᴮ).\nPunnett square → 50% Iᴬi (blood group A) and 50% Iᴮi (blood group B) — 1:1 ratio (zero O or AB children).\nPattern of inheritance: Multiple allelism (3 alleles Iᴬ, Iᴮ, i), complete dominance of Iᴬ and Iᴮ over i in the children (giving A and B phenotypes), and co-dominance in the AB father (IᴬIᴮ).",
    [
      "Parents: ii × IᴬIᴮ.",
      "Progeny: 50% Iᴬi (group A) : 50% Iᴮi (group B).",
      "Patterns: Dominance (A/B over i), Co-dominance (AB parent), Multiple allelism (3 alleles).",
    ],
    "O × AB → 50% A (Iᴬi) : 50% B (Iᴮi) — never O or AB!",
    "O × AB couple ke bacche sirf A ya B honge (kabhi O ya AB nahi)!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.3)", kw: ["abo cross", "O x AB"] }
  ),

  sub(
    171, 3, 2017, "Easy", T_DIS, S_CHR_D,
    "During a medical investigation, an infant was found to possess an extra chromosome 21. Describe the symptoms the child is likely to develop later in the life.",
    "Down's syndrome (trisomy 21). Symptoms: short stature, small round head, furrowed tongue, partially open mouth, broad palm with characteristic palm crease, and retarded physical/psychomotor/mental development.",
    ["Name Down's syndrome first, then list 5–6 crisp NCERT symptoms."],
    "The infant has Down's syndrome (trisomy of chromosome 21; 47 chromosomes). Expected symptoms: (1) short statured with small round head; (2) furrowed tongue and partially open mouth; (3) broad palm with characteristic palm crease; (4) retarded physical, psychomotor, and mental development.",
    [
      "Disorder: Down's syndrome (trisomy 21).",
      "List NCERT physical + developmental symptoms cleanly.",
    ],
    "Extra chr 21 = Down's syndrome.",
    "Extra 21st chromosome = Down's syndrome (short stature, small round head, furrowed tongue, palm crease).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.3)", kw: ["down syndrome", "trisomy 21"] }
  ),

  sub(
    172, 3, 2017, "Easy", T_DIS, S_CHR_D,
    "Explain the cause of chromosomal disorders in humans. Describe the effect of such disorders with the help of an example each involving (i) autosomes, and (ii) sex chromosomes.",
    "Cause: Failure of chromatid segregation during cell division (nondisjunction → aneuploidy: gain or loss of chromosomes).\n(i) Autosomes: Down's syndrome (trisomy 21; small head, furrowed tongue, palm crease).\n(ii) Sex chromosomes: Klinefelter's syndrome (47, XXY; tall sterile male with gynaecomastia) or Turner's syndrome (45, X0; short sterile female).",
    ["Give one autosomal example AND one sex-chromosomal example with karyotypes & symptoms."],
    "Cause: Chromosomal disorders arise from absence, excess, or abnormal arrangement of one or more chromosomes — primarily aneuploidy caused by failure of chromatid segregation (nondisjunction) during meiosis.\n(i) Autosomal example — Down's syndrome (trisomy 21, 47): short stature, small round head, furrowed tongue, partially open mouth, broad palm crease, retarded physical/mental development.\n(ii) Sex-chromosomal example — Klinefelter's syndrome (44 + XXY = 47): masculine build with gynaecomastia and sterility (or Turner's syndrome 44 + X0 = 45: sterile female with rudimentary ovaries).",
    [
      "Cause: Nondisjunction → aneuploidy (trisomy/monosomy).",
      "(i) Autosome: Down's syndrome (trisomy 21).",
      "(ii) Sex chr: Klinefelter's (XXY) or Turner's (X0).",
    ],
    "Autosome = Down's (21); Sex chr = Klinefelter's (XXY) / Turner's (X0).",
    "Autosome example = Down's (trisomy 21); Sex chr example = Klinefelter's (XXY) ya Turner's (X0).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.3)", kw: ["chromosomal disorders", "down", "klinefelter", "turner"] }
  ),

  sub(
    173, 3, 2017, "Medium", T_DIS, S_MEND_D,
    "One of the twins born to parents having normal colour vision was colour blind whereas the other twin had normal vision. Work out the cross. Give two reasons how it is possible.",
    "Cross: XY (normal father) × XᶜX (carrier mother) → 25% XX, 25% XᶜX, 25% XY (normal son), 25% XᶜY (colour-blind son).\nTwo reasons: (1) Mother is a heterozygous carrier (XᶜX); (2) The twins are DIZYGOTIC (fraternal, from two separate fertilised ova — one carrying Xᶜ and one normal X).",
    ["Ask yourself: could IDENTICAL (monozygotic) twins differ in colour-blindness genotype?"],
    "Since both parents have normal vision yet one twin is colour-blind, the father must be normal (XY) and the mother must be a carrier (XᶜX). Cross XY × XᶜX yields: 25% XX, 25% XᶜX (normal daughters), 25% XY (normal son), 25% XᶜY (colour-blind son).\nTwo reasons this happened:\n1. Mother is a heterozygous carrier (XᶜX) carrying the recessive X-linked allele.\n2. The twins are DIZYGOTIC (non-identical/fraternal) — formed from two separate eggs fertilised by two separate sperms, so one twin inherited XᶜY while the other inherited XY (or XX / XᶜX).",
    [
      "Cross: XY × XᶜX → normal & colour-blind offspring possible.",
      "Reason 1: Mother is a carrier (XᶜX).",
      "Reason 2: Twins are dizygotic (fraternal — genetically distinct zygotes).",
    ],
    "Carrier mother (XᶜX) + Dizygotic (fraternal) twins.",
    "Identical twins ka DNA same hota hai — ek colour-blind aur ek normal matlab woh DIZYGOTIC (fraternal) twins hain!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.2)", kw: ["colour blindness", "dizygotic twins"] }
  ),

  sub(
    174, 3, 2017, "Easy", T_DIS, S_MEND_D,
    "Both Haemophilia and Thalassemia are blood related disorders in humans. Write their causes and the difference between the two. Name the category of genetic disorder they both come under.",
    "Category: Mendelian disorders (single-gene defects). Haemophilia: X-linked recessive, defective clotting protein causing non-stop bleeding. Thalassemia: autosomal recessive (HBA1/HBA2 on chr 16; HBB on chr 11), quantitative reduction in globin chains causing anaemia.",
    ["Cover all 3 asks: causes, difference, and common category (Mendelian disorders)."],
    "Category: Both are MENDELIAN DISORDERS (single-gene mutations traceable by pedigree).\n• Haemophilia: caused by defect in a single protein involved in blood clotting (X-linked recessive; mostly males affected; minor cuts cause continuous bleeding).\n• Thalassemia: caused by mutation/deletion reducing synthesis of α- or β-globin chains of haemoglobin (autosomal recessive; quantitative defect; affects both sexes equally, causing severe anaemia).",
    [
      "Common category: Mendelian disorders.",
      "Haemophilia: X-linked recessive, clotting-protein defect, male-biased.",
      "Thalassemia: autosomal recessive, reduced globin synthesis (quantitative), equal in both sexes.",
    ],
    "Both = Mendelian disorders | Haemophilia (X, clotting) vs Thalassemia (Autosome, globin).",
    "Dono Mendelian disorders hain: Haemophilia = X-linked clotting; Thalassemia = autosomal kam globin.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.2)", kw: ["haemophilia", "thalassemia", "mendelian disorders"] }
  ),

  sub(
    175, 3, 2016, "Easy", T_MENDEL, S_MONO,
    "What is a test cross? How can it decipher the heterozygosity of a plant?",
    "Test cross: crossing an F1/dominant-phenotype individual with the homozygous recessive parent. If progeny split 1 : 1 (50% dominant : 50% recessive), the tested plant is heterozygous; if 100% dominant, it is homozygous dominant.",
    ["Illustrate with Tt × tt (1:1) vs TT × tt (100% dominant)."],
    "A test cross is a cross between an organism exhibiting a dominant phenotype (unknown genotype: e.g. TT or Tt) and its homozygous recessive parent (tt).\nHow it confirms heterozygosity:\n• Homozygous dominant (TT × tt) → 100% Tt (all dominant phenotype).\n• Heterozygous (Tt × tt) → 50% Tt (dominant) : 50% tt (recessive) — a 1:1 phenotypic ratio proves the plant is heterozygous.",
    [
      "Define: Dominant unknown × homozygous recessive parent.",
      "100% dominant → homozygous (TT).",
      "1:1 dominant : recessive → heterozygous (Tt).",
    ],
    "Test cross = × recessive; 1:1 proves heterozygosity.",
    "Recessive se cross karne pe agar 1:1 ratio mile toh plant pakka heterozygous (Tt) hai!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.2)", kw: ["test cross", "heterozygosity"] }
  ),

  sub(
    176, 3, 2015, "Easy", T_MENDEL, S_MONO,
    "A teacher wants his/her students to find the genotype of pea plants bearing purple coloured flowers in their school garden. Name and explain the cross that will make it possible.",
    "Test cross — cross the purple-flowered plant (PP or Pp) with a homozygous recessive white-flowered plant (pp). All purple progeny → PP (homozygous). 50% purple : 50% white (1:1) → Pp (heterozygous).",
    ["Use P/p symbols and explain both Punnett squares."],
    "Cross name: Test cross.\nExplanation: Purple flower colour (P) is dominant over white (p), so a purple plant can be PP or Pp. Cross it with homozygous recessive white (pp):\n• PP × pp → 100% Pp (all purple) ⇒ plant is homozygous dominant (PP).\n• Pp × pp → 50% Pp (purple) : 50% pp (white) (1:1 ratio) ⇒ plant is heterozygous (Pp).",
    [
      "Cross: Test cross (with white-flowered pp).",
      "All purple → PP; 50% purple : 50% white → Pp.",
    ],
    "Purple × pp → all purple (PP) or 1:1 (Pp).",
    "White (pp) se test cross karo: sab purple toh PP, aadhe purple aadhe white toh Pp.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.2)", kw: ["test cross", "purple flower"] }
  ),

  sub(
    177, 3, 2014, "Easy", T_DIS, S_MEND_D,
    "A colourblind child is born to a normal couple. Work out a cross to show how it is possible. Mention the sex of this child.\nOR\nMendel published his work on inheritance of characters in 1865, but it remained unrecognized till 1900. Give three reasons for the delay in accepting his work.",
    "Father XY (normal) × Mother XᶜX (carrier) → 25% XX, 25% XᶜX, 25% XY, 25% XᶜY (colour-blind). The affected child MUST be a MALE (son, XᶜY).\nOR: (1) Poor communication; (2) Discrete unblending factors rejected; (3) New mathematical approach; (4) No physical proof of factors.",
    ["Remember to state the SEX of the colour-blind child explicitly: Male (son)!"],
    "Normal father = XY; normal mother who produces a colour-blind child must be a carrier = XᶜX.\nCross XY × XᶜX → XX (normal daughter), XᶜX (carrier daughter), XY (normal son), XᶜY (colour-blind son).\nSex of the colour-blind child: MALE (son, XᶜY) — a daughter cannot be colour-blind because she receives a normal X from her father.\nOR: Reasons for Mendel's delay (1865–1900): poor communication, unaccepted concept of discrete non-blending factors, unfamiliar statistical/mathematical approach, lack of physical proof for factors.",
    [
      "Parents: XY × XᶜX (carrier mother).",
      "Only XᶜY (25%) is colour-blind → Sex = MALE.",
      "OR: 3–4 classic NCERT reasons for Mendel's delay.",
    ],
    "Normal parents → colour-blind child = SON (XᶜY).",
    "Normal parents ka colour-blind baccha sirf beta (son, XᶜY) ho sakta hai!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.2 & 4.4)", kw: ["colour blindness", "mendel delay"] }
  ),

  sub(
    178, 3, 2014, "Medium", T_DIS, S_PED,
    "A cross between a normal couple resulted in a son who was haemophilic and a normal daughter. In course of time, when the daughter was married to a normal man, to their surprise, the grandson was also haemophilic.\n(a) Represent this cross in the form of a pedigree chart. Give the genotypes of the daughter and her husband.\n(b) Write the conclusion you draw of the inheritance pattern of this disease.",
    "(a) Gen I: Normal father (XᴴY) × Carrier mother (XᴴXʰ) → Gen II: Affected son (XʰY) & Carrier daughter (XᴴXʰ) × Normal husband (XᴴY) → Gen III: Affected grandson (XʰY). Daughter = XᴴXʰ; Husband = XᴴY.\n(b) Conclusion: Haemophilia is a sex-linked (X-linked) recessive disorder showing criss-cross / carrier-mediated transmission.",
    ["Draw standard squares/circles across 3 generations and write exact genotypes of daughter and husband."],
    "(a) Three-generation pedigree:\n• Gen I: □ (XᴴY, normal father) — ○ (XᴴXʰ, carrier mother).\n• Gen II: ■ (XʰY, haemophilic son) and ○ (XᴴXʰ, carrier daughter) — □ (XᴴY, normal husband).\n• Gen III: ■ (XʰY, haemophilic grandson).\nGenotypes: Daughter = XᴴXʰ (heterozygous carrier); Husband = XᴴY (normal).\n(b) Conclusion: Haemophilia is an X-linked (sex-linked) recessive disorder transmitted through unaffected carrier females to male progeny (skipping generations).",
    [
      "Gen I: XᴴY × XᴴXʰ.",
      "Gen II: son XʰY; daughter XᴴXʰ × husband XᴴY.",
      "Gen III: grandson XʰY.",
      "Conclusion: X-linked recessive inheritance.",
    ],
    "Daughter = XᴴXʰ, Husband = XᴴY; X-linked recessive.",
    "Carrier beti (XᴴXʰ) × normal husband (XᴴY) → affected grandson (XʰY) = X-linked recessive!",
    {
      img: "c12-bio-ch04-q23-xlinked-pedigree",
      alt: "Three-generation pedigree showing normal parents, haemophilic son, normal carrier daughter married to normal man, and haemophilic grandson",
      ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.1–4.7.2)",
      kw: ["haemophilia pedigree", "criss-cross"],
    }
  ),

  sub(
    179, 3, 2014, "Easy", T_SEX, S_HETERO,
    "Women are often blamed for producing female children. Consequently, they are ill treated and ostracized. How will you address this issue scientifically if you were to conduct an awareness programme to highlight the values involved?",
    "Scientific explanation: Humans follow XX–XY male heterogamety. Mother (XX) contributes ONLY an X chromosome to every child. Father (XY) produces 50% X-bearing and 50% Y-bearing sperms — so the FATHER's sperm determines the child's sex (50:50 chance each pregnancy). Values: gender equality, scientific temper, respect for women.",
    ["Combine the clear XX × XY genetic proof with social/ethical values."],
    "Scientific basis: Human females are homogametic (44 + XX) and produce only ONE type of ovum (22 + X). Human males are heterogametic (44 + XY) and produce two equal types of sperms — 50% (22 + X) and 50% (22 + Y). If an X-sperm fertilises the ovum → daughter (XX); if a Y-sperm fertilises → son (XY). Thus, biologically, the FATHER's sperm (never the mother) determines the sex of the child, with a 50:50 probability each time.\nValues promoted: scientific temper, gender equality, ending discrimination and myths against women.",
    [
      "Mother (XX) gives ONLY X egg (100%).",
      "Father (XY) gives 50% X sperm (→ daughter) or 50% Y sperm (→ son).",
      "Values: gender equality, scientific awareness, dignity for women.",
    ],
    "Mother = only X; Father = X or Y (50:50) → father's sperm decides sex.",
    "Maa sirf X egg deti hai; sperm mein X (beti) ya Y (beta) papa se aata hai — blame bilkul galat hai!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.5.1)", kw: ["sex determination", "humans", "awareness"] }
  ),

  sub(
    180, 3, 2013, "Easy", T_MENDEL, S_INCOMP,
    "(a) Why is human ABO blood group gene considered a good example of multiple alleles?\n(b) Work out a cross up to F1 generation only, between a mother with blood group A (homozygous) and the father with blood group B (homozygous). Explain the pattern of inheritance exhibited.",
    "(a) Because gene I has THREE allelic forms (Iᴬ, Iᴮ, and i) in the human population (more than two).\n(b) Mother IᴬIᴬ × Father IᴮIᴮ → F1: 100% IᴬIᴮ (blood group AB). Pattern: Co-dominance (both Iᴬ and Iᴮ express equally).",
    ["Cross ONLY up to F1 generation as instructed."],
    "(a) Normally a gene exists in two allelic forms, but gene I controlling human ABO blood groups has THREE alleles in the population (Iᴬ, Iᴮ, and i), making it a classic example of multiple allelism.\n(b) Cross (up to F1): Mother (IᴬIᴬ, homozygous A) × Father (IᴮIᴮ, homozygous B) → gametes Iᴬ × Iᴮ → F1: 100% IᴬIᴮ (blood group AB).\nPattern: Co-dominance — both dominant alleles Iᴬ and Iᴮ express simultaneously without blending, forming both A and B antigens on RBCs.",
    [
      "(a) 3 alleles (Iᴬ, Iᴮ, i) of single gene I in population → multiple alleles.",
      "(b) IᴬIᴬ × IᴮIᴮ → F1: 100% IᴬIᴮ (AB) → Co-dominance.",
    ],
    "IᴬIᴬ × IᴮIᴮ → 100% AB (Co-dominance).",
    "Pure A × Pure B → F1 mein 100% AB (IᴬIᴮ) — Co-dominance!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.3)", kw: ["multiple alleles", "codominance"] }
  ),

  sub(
    181, 3, 2012, "Easy", T_MENDEL, S_INCOMP,
    "(a) Explain the phenomena of multiple allelism and co-dominance taking ABO blood group as an example.\n(b) What is the phenotype of the following: (i) Iᴬi (ii) ii.",
    "(a) Multiple allelism: 3 alleles (Iᴬ, Iᴮ, i) of gene I in population. Co-dominance: IᴬIᴮ expresses both A and B sugar polymers equally (group AB).\n(b) (i) Blood group A; (ii) Blood group O.",
    ["Remember: Iᴬ dominates i, while i produces no surface sugar."],
    "(a) Multiple allelism: ABO blood group gene I exists in three allelic forms (Iᴬ, Iᴮ, i) in the population (though an individual holds only two). Co-dominance: in heterozygote IᴬIᴮ, both alleles express fully, placing both A and B oligosaccharide antigens on RBC plasma membranes (blood group AB).\n(b) Phenotypes: (i) Iᴬi → Blood group A (Iᴬ is completely dominant over i); (ii) ii → Blood group O (neither A nor B antigen).",
    [
      "(a) Define multiple allelism (3 alleles) & co-dominance (IᴬIᴮ).",
      "(b) (i) Iᴬi = Blood group A; (ii) ii = Blood group O.",
    ],
    "Iᴬi = A; ii = O.",
    "(i) Iᴬi = Blood group A; (ii) ii = Blood group O.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.3)", kw: ["multiple allelism", "codominance", "abo"] }
  ),

  sub(
    182, 3, 2010, "Easy", T_SEX, S_HETERO,
    "(i) Why are grasshopper and Drosophila said to show male heterogamety? Explain.\n(ii) Explain female heterogamety with the help of an example.",
    "(i) Grasshopper (XO) and Drosophila (XY) males produce TWO genetically distinct sperm types (50% X & 50% O; 50% X & 50% Y), whereas females (XX) produce only X eggs.\n(ii) Female heterogamety: females produce two types of eggs — e.g. Birds (ZZ–ZW): female ZW produces 50% Z & 50% W eggs, while male ZZ produces only Z sperms.",
    ["Show both XO (grasshopper) and XY (Drosophila) under male heterogamety."],
    "(i) Male heterogamety means males produce two different types of gametes while females are homogametic (XX):\n• Grasshopper (XX–XO): males have one X chromosome (XO) and form 50% X-bearing sperms + 50% sperms with no sex chromosome.\n• Drosophila (XX–XY): males are XY and form 50% X-bearing sperms + 50% Y-bearing sperms.\n(ii) Female heterogamety means females produce two different types of eggs — e.g. Birds (ZZ–ZW): female birds (ZW) form 50% Z eggs and 50% W eggs, determining the offspring's sex (males are homogametic ZZ).",
    [
      "(i) Grasshopper (XO → X / 0 sperms) & Drosophila (XY → X / Y sperms).",
      "(ii) Birds (ZW female → Z / W eggs; ZZ male → Z sperms only).",
    ],
    "Male het: XO (grasshopper), XY (Drosophila); Female het: ZW (birds).",
    "Male 2 types ke sperm banaye (XO/XY) = male heterogamety; Female 2 types ke egg banaye (ZW birds) = female heterogamety.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.5)", kw: ["male heterogamety", "female heterogamety"] }
  ),

  sub(
    183, 3, 2009, "Medium", T_DIS, S_MEND_D,
    "Recently a girl baby has been reported to suffer from haemophilia. How is it possible? Explain with the help of a cross.\nOR\nWhat are satellite DNA in a genome? Explain their role in DNA fingerprinting.",
    "A haemophilic girl (XʰXʰ) is born only when her FATHER is haemophilic (XʰY) AND her MOTHER is at least a carrier (XᴴXʰ) — cross XʰY × XᴴXʰ gives 25% XʰXʰ (haemophilic girl).\nOR: Satellite DNA = short tandem repetitive non-coding DNA sequences (micro-/mini-satellites/VNTRs) forming minor density peaks; show high polymorphism and serve as the basis of DNA fingerprinting.",
    ["State the exact parental condition required for XʰXʰ."],
    "Because haemophilia is X-linked recessive, a girl baby needs TWO defective X chromosomes (XʰXʰ) — one from each parent. This is rare but possible when a haemophilic father (XʰY) marries a carrier mother (XᴴXʰ) (or haemophilic mother XʰXʰ). Cross XʰY × XᴴXʰ → XᴴXʰ (25% carrier daughter), XʰXʰ (25% haemophilic daughter), XᴴY (25% normal son), XʰY (25% haemophilic son).\nOR: Satellite DNA consists of repetitive, non-coding DNA forming a small peak in density-gradient centrifugation (classified as mini-/micro-satellites). They exhibit high polymorphism, are inheritable from parents to children, and provide the unique banding profile in DNA fingerprinting.",
    [
      "Girl must be XʰXʰ → 1 Xʰ from father + 1 Xʰ from mother.",
      "Parents: XʰY (haemophilic father) × XᴴXʰ (carrier mother) → 25% haemophilic girl (XʰXʰ).",
    ],
    "Haemophilic girl (XʰXʰ) = Haemophilic dad (XʰY) × Carrier mom (XᴴXʰ).",
    "Ladki tabhi haemophilic (XʰXʰ) hogi jab papa haemophilic (XʰY) aur maa carrier (XᴴXʰ) ho!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.2; OR Ch. 5 Sec. 5.10)", kw: ["haemophilic girl", "satellite dna"] }
  ),

  sub(
    184, 3, 2008, "Easy", T_DIS, S_PED,
    "Study the given pedigree chart (NCERT Fig. 4.14b) and answer:\n(a) Is the trait recessive or dominant?\n(b) Is the trait sex-linked or autosomal?\n(c) Give the genotypes of the parents in generation I and of their third and fourth child in generation II.",
    "(a) Recessive (unaffected Gen I parents produce affected Gen II children).\n(b) Autosomal (affected 3rd child is a daughter from an unaffected father).\n(c) Gen I parents: I-1 = Aa, I-2 = Aa (both carriers). Gen II: 3rd child (affected daughter) = aa; 4th child (affected son) = aa.",
    ["Source PDF omitted the pedigree image — reconstructed NCERT Fig. 4.14(b) attached!"],
    "Using NCERT's classic Fig. 4.14(b) autosomal recessive pedigree (reconstructed here since the source PDF omitted the figure):\n(a) RECESSIVE — neither parent in Gen I exhibits the trait, yet two children in Gen II are affected.\n(b) AUTOSOMAL — the affected 3rd child (II-3) is a daughter whose father (I-1) is unaffected (impossible in X-linked recessive).\n(c) Genotypes: Parents I-1 = Aa, I-2 = Aa; 3rd child (II-3, affected daughter) = aa; 4th child (II-4, affected son) = aa.",
    [
      "(a) Unaffected I-1 × I-2 → affected II-3, II-4 ⇒ Recessive.",
      "(b) Affected daughter II-3 from normal father I-1 ⇒ Autosomal.",
      "(c) I-1 = Aa, I-2 = Aa; II-3 = aa; II-4 = aa.",
    ],
    "Recessive, Autosomal; Parents Aa × Aa; II-3 & II-4 = aa.",
    "Gen I dono carrier (Aa × Aa); affected bacche II-3 aur II-4 dono aa!",
    {
      img: "c12-bio-ch04-q184-recessive-pedigree",
      alt: "Reconstructed NCERT Fig 4.14(b) pedigree showing unaffected parents in Gen I and affected 3rd (daughter) and 4th (son) children in Gen II",
      ncertRef: "NCERT Class 12 Biology, Ch. 4 (Fig. 4.14b)",
      kw: ["pedigree", "autosomal recessive", "genotypes"],
    }
  ),

  sub(
    185, 3, 2003, "Easy", T_DIS, S_CHR_D,
    "What is the cytological basis of Down's syndrome? Give two physical symptoms of this disorder. Explain why the children born to younger women seldom show this abnormality.",
    "Cytological basis: Trisomy of chromosome 21 (47 chromosomes; extra chr 21 via nondisjunction during meiosis). Symptoms: small round head, furrowed tongue (also palm crease, short stature, open mouth). Younger women seldom have affected children because meiotic nondisjunction rises steeply with advancing maternal age (aging primary oocytes arrested in prophase I).",
    ["Explain arrested oocytes / aging meiotic spindle for the maternal-age effect."],
    "• Cytological basis: Nondisjunction (failure of chromosome 21 pair/chromatids to segregate) during meiosis produces a gamete with 24 chromosomes (two copies of chr 21); fertilisation yields trisomy 21 (47 chromosomes).\n• Two physical symptoms: (1) small round head with short stature; (2) furrowed tongue and partially open mouth (also broad palm with characteristic crease).\n• Maternal age effect: Human primary oocytes remain arrested in meiosis I (diplotene) from birth until ovulation. In younger women, oocytes are younger and spindle apparatus functions reliably, so nondisjunction of chromosome 21 is much rarer than in women over ~35–40 years.",
    [
      "Cytology: Trisomy of chromosome 21 (47 chromosomes) from meiotic nondisjunction.",
      "Symptoms: small round head, furrowed tongue, partially open mouth, palm crease.",
      "Younger mothers: healthier spindle fidelity in younger prophase-I-arrested oocytes → lower nondisjunction risk.",
    ],
    "Trisomy 21; younger oocytes = fewer nondisjunction errors.",
    "Basis = Trisomy 21 (47 chr); kam age mein eggs/spindle healthy hone se nondisjunction rare hota hai.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.3)", kw: ["down syndrome", "maternal age", "trisomy 21"] }
  ),

  // Section D: 4-Mark Case Studies (Q186–Q188 = 12 marks)
  sub(
    186, 4, 2026, "Medium", T_MENDEL, S_MONO,
    "A student performed some crosses in plants and represented the result in the form of bar graphs (Cross I: 500 Tall / 0 Dwarf; Cross II: 375 Tall / 125 Dwarf; Cross III: 250 Tall / 250 Dwarf). Study the graphs and answer:\n(a) What can you infer about the genotype of parents in crosses I and II?\nOR (a) Which genetic cross is represented by these crosses?\n(b) Looking at bar graph of cross III, identify the type of cross performed and its importance in genetics.\n(c) What conclusion can you draw from the results of bar graphs of crosses I and II? Name the genetic principle illustrated.",
    "(a) Cross I (500:0 = all tall): TT × tt (or TT × TT / TT × Tt — parental F1 cross). Cross II (375:125 = 3:1): Tt × Tt (F1 selfing → F2 monohybrid). OR (a) Monohybrid cross (inheritance of one gene).\n(b) Cross III (250:250 = 1:1): Test cross (Tt × tt); determines whether a dominant-phenotype plant is homozygous (TT) or heterozygous (Tt).\n(c) Alleles do not blend and segregate discretely (hidden dwarf reappears in F2 at 25%); illustrates Mendel's Law of Dominance and Law of Segregation.",
    ["Check exact bar heights carefully: I = 500/0, II = 375/125 (3:1), III = 250/250 (1:1)!"],
    "Exact ratios from the bar graph (fixing the scrambled order in the source PDF solution):\n• Cross I (500 Tall : 0 Dwarf → 100% Tall): Parents are TT × tt (or TT × TT / TT × Tt).\n• Cross II (375 Tall : 125 Dwarf → 3:1): Parents are both heterozygous tall (Tt × Tt), classic F2 monohybrid selfing.\n• Cross III (250 Tall : 250 Dwarf → 1:1): TEST CROSS (Tt × tt).\n(a) Cross I: TT × tt (or at least one TT parent); Cross II: Tt × Tt. OR: Monohybrid cross.\n(b) Test cross (Tt × tt) — importance: determines the unknown genotype (homozygous vs heterozygous) of an individual showing a dominant trait.\n(c) Conclusion: recessive dwarf factor stays unexpressed in F1 heterozygotes (TT × tt → Tt) yet reappears unchanged in 1/4 of F2 progeny without blending — illustrating Mendel's Law of Dominance and Law of Segregation.",
    [
      "Read exact bars: I = 500:0 (all tall), II = 375:125 (3:1), III = 250:250 (1:1).",
      "(a) I: TT × tt (or TT×TT); II: Tt × Tt. OR: Monohybrid cross.",
      "(b) III = Test cross (Tt × tt) → confirms genotype/heterozygosity.",
      "(c) Laws of Dominance & Segregation (no blending; recessive recovers in F2).",
    ],
    "I = 500:0 (TT×tt); II = 375:125 (3:1, Tt×Tt); III = 250:250 (1:1, Test cross).",
    "Exact graph values: I=500:0 (F1), II=375:125 (3:1 F2), III=250:250 (1:1 Test cross)!",
    {
      img: "c12-bio-ch04-q186-bar-graph",
      alt: "Bar graph showing Tall vs Dwarf progeny counts: Cross I (500/0), Cross II (375/125), Cross III (250/250)",
      ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.2)",
      kw: ["bar graph", "monohybrid", "test cross", "case study"],
    }
  ),

  sub(
    187, 4, 2023, "Medium", T_DIS, S_PED,
    "The following pedigree chart shows the inheritance of a genetic disorder up to three generations of a family (Generation I: A | Generation II: C | Generation III). Observe the chart and answer the questions that follow. (Editorial note: the source PDF misprinted an unrelated nicotine graph and omitted the sub-questions; standard NCERT Fig. 4.14b three-generation autosomal recessive pedigree analysis is provided.)",
    "Inheritance pattern: Autosomal recessive (e.g. sickle-cell anaemia). Gen I unaffected parents are heterozygous carriers (Aa × Aa); Gen II shows affected son & daughter (aa) plus unaffected carrier/normal siblings (AA or Aa); Gen III shows affected child (aa) from unaffected carrier parents.",
    ["Analyse Gen I (unaffected parents), Gen II (affected male & female), and Gen III (skipping)."],
    "Editorial note: the source compilation PDF accidentally printed a smoking/nicotine graph here and dropped the printed sub-questions. Using the standard NCERT 3-generation autosomal recessive pedigree (Fig. 4.14b):\n1. Mode of inheritance: RECESSIVE (unaffected parents in Gen I produce affected children in Gen II; skips generation).\n2. Chromosome type: AUTOSOMAL (an affected daughter in Gen II comes from an unaffected father in Gen I, ruling out X-linked recessive).\n3. Representative genotypes: Gen I parents = Aa × Aa; affected individuals in Gen II & III = aa; unaffected carrier parent in Gen II leading to affected Gen III child = Aa; other unaffected offspring = AA or Aa.",
    [
      "Generation I: unaffected parents must both be carriers (Aa × Aa).",
      "Generation II: affected son & daughter = aa (proves autosomal recessive).",
      "Generation III: unaffected carrier couple → affected child = aa.",
    ],
    "PDF misprinted nicotine graph → replaced with 3-gen autosomal recessive pedigree.",
    "Source PDF mein galat graph tha — standard 3-generation autosomal recessive pedigree analysis diya hai.",
    {
      img: "c12-bio-ch04-q187-pedigree-3gen",
      alt: "Three-generation autosomal recessive family pedigree chart",
      ncertRef: "NCERT Class 12 Biology, Ch. 4 (Fig. 4.14b)",
      kw: ["pedigree", "case study", "autosomal recessive"],
    }
  ),

  sub(
    188, 4, 2023, "Easy", T_DIS, S_CHR_D,
    "Read the passage on human chromosomes (44+XY male, 44+XX female) and nondisjunction during meiosis, and answer:\n(a) State what is aneuploidy.\n(b) If during spermatogenesis, the chromatids of sex chromosomes fail to segregate during meiosis, write only the different types of gametes with altered chromosome number that could possibly be produced.\n(c) A normal human sperm (22 + Y) fertilises an ovum with karyotype '22 + XX'. Name the disorder the offspring thus produced would suffer from and write any two symptoms of the disorder.\nOR (c) Name a best known and most common autosomal aneuploid abnormality in human and write any two symptoms.",
    "(a) Gain or loss of one or more chromosomes due to failure of chromatid segregation during cell division.\n(b) 22 + XY, 22 + XX, 22 + YY, and 22 + 0.\n(c) Klinefelter's syndrome (47, XXY) — tall masculine build with gynaecomastia (enlarged breasts) & sterility.\nOR (c) Down's syndrome (trisomy 21) — small round head, furrowed tongue, partially open mouth, palm crease.",
    ["Part (b): cover BOTH meiosis I nondisjunction (22+XY, 22+0) AND meiosis II nondisjunction (22+XX, 22+YY, 22+0)!"],
    "(a) Aneuploidy is the failure of segregation of chromatids during cell division resulting in the gain (trisomy) or loss (monosomy) of one or more chromosomes.\n(b) Altered sperms from sex-chromosome nondisjunction during spermatogenesis:\n• If failure occurs in Meiosis I: (22 + XY) and (22 + 0).\n• If failure occurs in Meiosis II: (22 + XX), (22 + YY), and (22 + 0).\nCombined altered gametes: 22 + XY, 22 + XX, 22 + YY, and 22 + 0.\n(c) (22 + Y) + (22 + XX) = 44 + XXY (47) → Klinefelter's syndrome. Symptoms: tall stature, overall masculine development with feminine features like breast development (gynaecomastia), and sterility.\nOR (c) Down's syndrome (trisomy of chromosome 21). Symptoms: short stature, small round head, furrowed tongue, partially open mouth, broad palm crease, retarded physical/mental development.",
    [
      "(a) Gain/loss of chromosome(s) due to failed chromatid segregation.",
      "(b) 22+XY, 22+XX, 22+YY, 22+0 (Meiosis I & II nondisjunction).",
      "(c) Klinefelter's syndrome (47, XXY) — gynaecomastia & sterility.",
      "OR (c): Down's syndrome (trisomy 21) — furrowed tongue, small round head, palm crease.",
    ],
    "Altered sperms: 22+XY, 22+XX, 22+YY, 22+0; XX+Y = Klinefelter's.",
    "Meiosis I se (22+XY, 22+0) aur Meiosis II se (22+XX, 22+YY, 22+0) sperms ban sakte hain!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.3)", kw: ["aneuploidy", "nondisjunction", "klinefelter", "down syndrome"] }
  ),
];
