import {
  mcq,
  AR_OPTS,
  T_MENDEL,
  T_CHROM,
  T_SEX,
  T_MUT,
  T_DIS,
  S_EXP,
  S_MONO,
  S_INCOMP,
  S_DIHYB,
  S_LINKAGE,
  S_HETERO,
  S_BEE,
  S_PED,
  S_MEND_D,
  S_CHR_D,
} from "./helpers.js";

// Section A (Part 1): Q1–Q45 (45 MCQs · 1M each = 45 marks · CBSE 2026–2025)
export const PART1 = [
  mcq(
    1, 2026, "Easy", T_MENDEL, S_DIHYB,
    "In the following figure, two ways of pairing of two homologous pairs of chromosomes are shown. Which of the following phenomena is expressed?",
    ["Linkage of genes", "Independent assortment of genes", "Multiple alleles", "Incomplete dominance"],
    1,
    "(B) Independent assortment of genes",
    [
      "Compare the two metaphase I orientations of the two chromosome pairs (A/a and B/b).",
      "Both arrangements occur with equal probability, yielding four distinct gamete types.",
    ],
    "During meiosis I (metaphase I), two homologous chromosome pairs can align independently in two equally probable ways — producing gametes (A, B), (a, b), (A, b), and (a, B) in equal 1:1:1:1 proportions. This chromosomal behaviour directly explains Mendel's Law of Independent Assortment.",
    [
      "Possibility 1 aligns A with B and a with b → gametes AB and ab.",
      "Possibility 2 aligns A with b and a with B → gametes Ab and aB.",
      "Equal likelihood of both alignments produces all 4 combinations → Independent assortment.",
    ],
    "2 orientations → 4 equal gametes → Independent assortment.",
    "Metaphase I par homologous pairs 2 barabar tarikon se align ho sakte hain — isse 4 type ke gametes bante hain (Independent assortment).",
    {
      img: "c12-bio-ch04-q01-meiosis-alignment",
      alt: "Schematic showing two metaphase I alignments of homologous chromosome pairs A/a and B/b",
      ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.4)",
      kw: ["independent assortment", "metaphase I", "chromosomal theory"],
    }
  ),

  mcq(
    2, 2026, "Medium", T_MENDEL, S_DIHYB,
    "In a dihybrid cross, 2400 individuals are produced in F2 generation. Approximately how many will be phenotypically similar to parents?",
    ["2000", "1500", "580", "450"],
    1,
    "(B) 1500",
    [
      "Recall the standard Mendelian dihybrid F2 phenotypic ratio: 9 : 3 : 3 : 1.",
      "The first class (9/16) and last class (1/16) represent the two parental phenotypes.",
    ],
    "In a Mendelian dihybrid cross (e.g. YYRR × yyrr), the F2 phenotypic ratio is 9 (Round Yellow, parental) : 3 (Round Green, recombinant) : 3 (Wrinkled Yellow, recombinant) : 1 (Wrinkled Green, parental). Total parental phenotypes = (9 + 1)/16 = 10/16 = 5/8. Among 2400 individuals: (10/16) × 2400 = 1500.",
    [
      "Dihybrid F2 phenotypic ratio = 9 : 3 : 3 : 1 (total 16 parts).",
      "Parental phenotypes = 9 + 1 = 10 parts out of 16.",
      "Count = (10 / 16) × 2400 = 1500 individuals.",
    ],
    "Parental = 10/16 = 5/8 of total F2 → 5/8 × 2400 = 1500.",
    "9:3:3:1 mein 9 aur 1 parental hote hain — 10/16 × 2400 = 1500.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.4)", kw: ["dihybrid cross", "9:3:3:1", "parental"] }
  ),

  mcq(
    3, 2026, "Hard", T_DIS, S_MEND_D,
    "A woman having genes for haemophilia on one X chromosome and a gene for colour blindness on another X chromosome marries a normal man. The progeny will show",
    [
      "50% haemophilic and colour-blind sons, 50% normal sons.",
      "50% haemophilic carrier daughter, 50% colour-blind carrier daughters.",
      "All sons and daughters colour-blind and haemophilic.",
      "Only haemophilic and colour-blind daughters.",
    ],
    0,
    "(A) 50% haemophilic and colour-blind sons, 50% normal sons.",
    [
      "Write the mother's genotype (trans arrangement): XʰXᶜ, and the father's: XY.",
      "Trace which X chromosome passes to each son (with Y) and each daughter (with father's X).",
    ],
    "CBSE official answer key gives (A) — note on genetic accuracy: in the trans arrangement (XʰXᶜ × XY), sons inherit either Xʰ with Y (50% haemophilic, normal vision) or Xᶜ with Y (50% colour-blind, normal clotting), and daughters are 50% XᴴXʰ (haemophilia carrier) and 50% XᶜX (colour-blindness carrier). Only if both mutant alleles lay on the SAME X chromosome (cis: XʰᶜX × XY) would sons split 50% doubly affected : 50% normal.",
    [
      "Mother (trans): XʰXᶜ produces eggs Xʰ and Xᶜ (ignoring rare crossing over).",
      "Father: XY produces sperms X and Y.",
      "True cross: 25% XʰX (carrier daughter), 25% XᶜX (carrier daughter), 25% XʰY (haemophilic son), 25% XᶜY (colour-blind son).",
      "Official board key records (A) assuming cis linkage (XʰᶜX) for the two X-linked traits.",
    ],
    "Trans (XʰXᶜ): 50% haemophilic sons + 50% colour-blind sons. Key marks (A) (cis caveat).",
    "Cis (XʰᶜX) mein 50% dono affected + 50% normal sons hote hain (key A); trans (XʰXᶜ) mein alag-alag 50%.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.2)", kw: ["haemophilia", "colour blindness", "x-linked"] }
  ),

  mcq(
    4, 2026, "Easy", T_MENDEL, S_EXP,
    "Which of the following traits studied by Mendel in pea plant is a recessive trait?",
    ["Tall stem", "Green pod", "Green seed", "Violet flower"],
    2,
    "(C) Green seed",
    [
      "Check Mendel's 7 pairs of contrasting traits in Pisum sativum carefully.",
      "Do not confuse pod colour (green is dominant) with seed colour (yellow is dominant).",
    ],
    "In garden pea (Pisum sativum), yellow seed colour is dominant over green seed colour. Tall stem, green pod colour, and violet flower colour are all dominant traits.",
    [
      "Stem height: Tall (dominant) vs Dwarf (recessive).",
      "Pod colour: Green (dominant) vs Yellow (recessive).",
      "Seed colour: Yellow (dominant) vs Green (recessive).",
      "Flower colour: Violet (dominant) vs White (recessive).",
    ],
    "Green POD = Dominant; Green SEED = Recessive.",
    "Pod ka hara rang dominant hai, lekin seed (beej) ka hara rang recessive hai!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Table 4.1)", kw: ["mendel traits", "pisum sativum", "recessive"] }
  ),

  mcq(
    5, 2026, "Medium", T_DIS, S_PED,
    "Study the given pedigree and identify the disease represented.",
    ["Sickle cell Anaemia", "Haemophilia", "Colour blindness", "Down's syndrome"],
    1,
    "(B) Haemophilia",
    [
      "Observe which sex is affected across generations and how the trait transmits from parents to grandchildren.",
      "Unaffected carrier mothers pass an X-linked recessive condition specifically to sons.",
    ],
    "In this classic royal-family pedigree pattern, unaffected parents have an affected son and an unaffected carrier daughter, whose own son is again affected — exclusively affecting males across generations via carrier females. This hallmark X-linked recessive transmission identifies Haemophilia (note: the original compilation PDF misprinted an autosomal recessive chart here, replaced with the accurate X-linked pedigree).",
    [
      "Generation I: unaffected carrier mother (XᴴXʰ) × unaffected father (XᴴY).",
      "Generation II: affected son (XʰY) and unaffected carrier daughter (XᴴXʰ).",
      "Generation III: carrier daughter × normal male produces affected grandson (XʰY) → X-linked recessive.",
      "Between haemophilia and colour blindness, the CBSE pedigree specifically illustrates Queen Victoria's Haemophilia lineage.",
    ],
    "Only males affected + skips through carrier daughters → X-linked recessive (Haemophilia).",
    "Sirf males affected aur carrier daughters se agli peedhi mein jaaye → X-linked recessive (Haemophilia).",
    {
      img: "c12-bio-ch04-q05-xlinked-pedigree",
      alt: "Family pedigree showing unaffected parents with an affected son and a carrier daughter having an affected son",
      ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.1–4.7.2)",
      kw: ["pedigree", "haemophilia", "x-linked recessive"],
    }
  ),

  mcq(
    6, 2026, "Easy", T_MENDEL, S_MONO,
    "What would be the minimum possibility of a dominant trait being expressed in an offspring after a monohybrid test cross?",
    ["25%", "50%", "75%", "100%"],
    1,
    "(B) 50%",
    [
      "A monohybrid test cross crosses a dominant-phenotype plant (TT or Tt) with homozygous recessive (tt).",
      "Compare the percentage of dominant offspring produced in both cases.",
    ],
    "In a monohybrid test cross, an individual showing the dominant trait is crossed with the homozygous recessive parent (tt): (1) if TT × tt → 100% dominant offspring; (2) if Tt × tt → 50% dominant (Tt) and 50% recessive (tt). Hence the minimum probability of expressing the dominant trait is 50%.",
    [
      "Case 1 (Homozygous dominant): TT × tt → 100% Tt (dominant).",
      "Case 2 (Heterozygous): Tt × tt → 50% Tt (dominant) : 50% tt (recessive).",
      "Minimum possibility = 50%.",
    ],
    "Test cross: TT×tt = 100%, Tt×tt = 50% → min = 50%.",
    "Homozygous test cross mein 100% aur heterozygous mein 50% dominant aate hain — minimum 50%.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.2)", kw: ["test cross", "monohybrid"] }
  ),

  mcq(
    7, 2026, "Easy", T_MENDEL, S_INCOMP,
    "Assertion (A): The human blood group 'AB' exemplifies co-dominance.\nReason (R): The gene for human blood group trait exists in three allelic forms Iᴬ, Iᴮ and i.",
    AR_OPTS,
    1,
    "(B) Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
    [
      "Test whether AB blood group demonstrates co-dominance (A).",
      "Test whether multiple allelism (3 alleles) is the reason co-dominance happens (R).",
    ],
    "Assertion (A) is true because in genotype IᴬIᴮ, both alleles express their respective sugars (A and B) equally on the RBC surface — codominance. Reason (R) is also true (gene I has three alleles: Iᴬ, Iᴮ, i), but multiple allelism does NOT explain why Iᴬ and Iᴮ are co-dominant.",
    [
      "Verify (A): IᴬIᴮ shows both A and B antigens → co-dominance (TRUE).",
      "Verify (R): Gene I exists as Iᴬ, Iᴮ, and i in the population → multiple allelism (TRUE).",
      "Check link: 3 alleles explain multiple allelism, not equal co-expression of Iᴬ and Iᴮ → (B).",
    ],
    "Co-dominance = equal expression; 3 alleles = multiple allelism → both true, unrelated → (B).",
    "Dono statements sahi hain par 3 alleles (multiple allelism) co-dominance ka reason nahi hai → (B).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.3)", kw: ["abo", "codominance", "multiple alleles"] }
  ),

  mcq(
    8, 2026, "Easy", T_CHROM, S_LINKAGE,
    "Select the correct statement. All genes located on the same chromosome:",
    [
      "form different groups depending upon their relative distance.",
      "form one linkage group.",
      "will not form linkage groups.",
      "form interactive groups that affect the phenotype.",
    ],
    1,
    "(B) form one linkage group.",
    [
      "Define a linkage group in classical genetics.",
      "How many linkage groups does a haploid chromosome set contain?",
    ],
    "All genes physically located on the same chromosome tend to be inherited together and constitute a single linkage group. Therefore, the number of linkage groups in a species equals its haploid number of chromosomes (n) — e.g. 23 in humans (or 24 considering X and Y separately).",
    [
      "Genes on the same chromosome are physically linked.",
      "Together they form exactly ONE linkage group.",
    ],
    "1 chromosome = 1 linkage group.",
    "Ek hi chromosome par baithe saare genes ek hi linkage group banate hain.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.4)", kw: ["linkage group"] }
  ),

  mcq(
    9, 2026, "Easy", T_SEX, S_HETERO,
    "Which one of the following statements is correct?",
    [
      "Homozygous sex chromosomes (ZZ) determine female sex in birds.",
      "XO type of sex chromosomes determine male sex in grasshoppers.",
      "XXY condition in humans is found in Turner's syndrome.",
      "Homozygous sex chromosomes (XX) produce males in Drosophila.",
    ],
    1,
    "(B) XO type of sex chromosomes determine male sex in grasshoppers.",
    [
      "Eliminate the three false statements involving birds, humans, and Drosophila.",
      "Recall male heterogamety in insects (grasshopper).",
    ],
    "Grasshoppers exhibit XX–XO male heterogamety: females are XX and males have only one X chromosome (XO), producing two types of sperms (with X or without X). All other options are incorrect: ZZ birds are males, XXY humans have Klinefelter's syndrome (Turner's is XO), and XX Drosophila are females.",
    [
      "(A) False — ZZ = male bird, ZW = female bird.",
      "(B) True — XO = male grasshopper (XX = female).",
      "(C) False — XXY = Klinefelter's, XO = Turner's.",
      "(D) False — XX = female Drosophila, XY = male Drosophila.",
    ],
    "Grasshopper male = XO; Birds male = ZZ; Human Klinefelter = XXY.",
    "Grasshopper mein male XO hota hai; birds mein ZZ male aur human Turner's XO hota hai.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.5)", kw: ["xo type", "grasshopper", "sex determination"] }
  ),

  mcq(
    10, 2026, "Easy", T_MENDEL, S_MONO,
    "In Pisum sativum, the flower colour may be violet (V) or white (v). What proportion of the offspring in a cross of 'VV' × 'vv' would be expected to be violet?",
    ["25%", "50%", "75%", "100%"],
    3,
    "(D) 100%",
    [
      "Determine the genotype of every F1 gamete fusion between VV and vv.",
      "Apply Mendel's Law of Dominance to Vv.",
    ],
    "Crossing homozygous dominant violet (VV) with homozygous recessive white (vv) produces 100% heterozygous progeny (Vv). Because violet (V) is completely dominant over white (v), all (100%) F1 offspring bear violet flowers.",
    [
      "Gametes: V (from VV) × v (from vv).",
      "All F1 offspring = Vv (100%).",
      "Phenotype of Vv = Violet → 100%.",
    ],
    "VV × vv → all Vv → 100% Violet.",
    "Pure dominant × pure recessive = sab F1 hybrid Vv = 100% violet!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.2)", kw: ["monohybrid cross", "dominance"] }
  ),

  mcq(
    11, 2026, "Easy", T_DIS, S_PED,
    "If a genetic disease is transferred from a phenotypically normal but carrier female to only some of the male progeny, the disease is:",
    ["autosomal dominant", "autosomal recessive", "sex-linked dominant", "sex-linked recessive"],
    3,
    "(D) sex-linked recessive",
    [
      "Can an unaffected mother carry a dominant allele?",
      "If only males express the disease transmitted from a carrier female, which chromosome carries the allele?",
    ],
    "A phenotypically normal female can be a carrier only for a recessive trait. Because she transmits the disorder strictly to some of her sons (XY) and not daughters (XX), the gene resides on the X chromosome — making it a sex-linked (X-linked) recessive disease (e.g. haemophilia, colour blindness).",
    [
      "Normal carrier mother → trait MUST be recessive (rules out A & C).",
      "Only male progeny affected (XᵃY) while daughters inherit normal Xᴬ from father → X-linked recessive.",
    ],
    "Carrier mother → affected sons only = X-linked recessive.",
    "Normal carrier mother se sirf kuch sons affected hon = sex-linked recessive.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.2)", kw: ["sex-linked recessive", "carrier female"] }
  ),

  mcq(
    12, 2025, "Medium", T_DIS, S_MEND_D,
    "A man whose father was colour-blind marries a woman who had a colour-blind mother and normal father. What percentage of male children of this couple will be colour-blind?",
    ["25%", "0%", "50%", "75%"],
    2,
    "(C) 50%",
    [
      "A man receives his Y chromosome (not X) from his father, so his genotype is XY.",
      "The woman received one Xᶜ from her colour-blind mother and one normal X from her father → XᶜX.",
    ],
    "The man is normal (XY) because sons inherit only the Y chromosome from their father. The woman has normal vision with a colour-blind mother (XᶜXᶜ), so she must be a carrier (XᶜX). In the cross XY × XᶜX, sons inherit Y from father and either X (50% normal) or Xᶜ (50% colour-blind) from mother — so 50% of male children will be colour-blind.",
    [
      "Man's genotype = XY (Y from colour-blind father, normal X from mother).",
      "Woman's genotype = XᶜX (Xᶜ from colour-blind mother, normal X from father).",
      "Male offspring: 1/2 XY (normal) : 1/2 XᶜY (colour-blind) = 50%.",
    ],
    "XY × XᶜX → 50% of sons are XᶜY (colour-blind).",
    "Man normal (XY) hai aur woman carrier (XᶜX) — aadhe bete (50%) colour-blind honge.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.2)", kw: ["colour blindness", "x-linked"] }
  ),

  mcq(
    13, 2025, "Easy", T_CHROM, S_LINKAGE,
    "Assertion (A): When the two genes in a dihybrid cross are situated on the same chromosome, the proportion of parental gene combinations is much higher than non-parental type.\nReason (R): Higher parental gene combinations can be attributed to crossing over between two genes.",
    AR_OPTS,
    2,
    "(C) Assertion (A) is true, but Reason (R) is false.",
    [
      "What keeps parental gene combinations together on the same chromosome?",
      "Does crossing over increase parental combinations or recombinant (non-parental) ones?",
    ],
    "Assertion (A) is true: genes on the same chromosome show linkage, keeping parental combinations far more frequent than recombinants. Reason (R) is false: higher parental combinations are due to LINKAGE (physical association), whereas crossing over breaks linkage to generate NON-parental (recombinant) combinations.",
    [
      "(A) True — linked genes stay together, boosting parental types.",
      "(R) False — crossing over produces recombinants, NOT parental types.",
    ],
    "Linkage → Parental; Crossing over → Recombinants.",
    "Parental combinations linkage se badhte hain, crossing over se recombinants bante hain → (C).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.4)", kw: ["linkage", "crossing over", "recombination"] }
  ),

  mcq(
    14, 2025, "Easy", T_MENDEL, S_DIHYB,
    "A dihybrid cross is done between two parent pea plants (pure line) who differ in two pairs of contrasting traits: seed colour and seed shape. In the F2 generation the number of phenotypes and genotypes will be:",
    [
      "phenotypes = 4; genotypes = 16",
      "phenotypes = 9; genotypes = 14",
      "phenotypes = 4; genotypes = 8",
      "phenotypes = 4; genotypes = 9",
    ],
    3,
    "(D) phenotypes = 4; genotypes = 9",
    [
      "Apply the formulae 2ⁿ (phenotypes) and 3ⁿ (genotypes) for n = 2 heterozygous gene pairs.",
      "Do not confuse 16 Punnett-square boxes with the number of distinct genotypes.",
    ],
    "For a dihybrid cross (n = 2): distinct phenotypes = 2² = 4 (ratio 9:3:3:1), and distinct genotypes = 3² = 9 (ratio 1:2:1:2:4:2:1:2:1) spread across 16 Punnett-square combinations.",
    [
      "Number of heterozygous pairs n = 2.",
      "Distinct phenotypes = 2² = 4.",
      "Distinct genotypes = 3² = 9 (not 16, which is total zygote boxes).",
    ],
    "Dihybrid (n=2): Pheno = 2² = 4, Geno = 3² = 9.",
    "16 total boxes hote hain, par unique phenotypes 4 aur unique genotypes 9 hote hain!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.4)", kw: ["dihybrid cross", "phenotypes", "genotypes"] }
  ),

  mcq(
    15, 2025, "Easy", T_MENDEL, S_DIHYB,
    "Which of the following is correct for the condition when plant YyRr is back crossed with the double recessive parent?",
    [
      "9:3:3:1 ratio of phenotypes only",
      "9:3:3:1 ratio of genotypes only",
      "1:1:1:1 ratio of phenotypes only",
      "1:1:1:1 ratio of phenotypes and genotypes",
    ],
    3,
    "(D) 1:1:1:1 ratio of phenotypes and genotypes",
    [
      "List the 4 gametes of YyRr and the single gamete of yyrr.",
      "Compare both phenotypic and genotypic counts of the 4 offspring classes.",
    ],
    "Crossing YyRr with double recessive yyrr is a dihybrid test cross. Gametes YR, Yr, yR, yr fuse with yr to produce 1 YyRr : 1 Yyrr : 1 yyRr : 1 yyrr — a 1:1:1:1 ratio for BOTH phenotypes and genotypes.",
    [
      "YyRr gametes: YR, Yr, yR, yr (each 1/4).",
      "yyrr gamete: yr (1).",
      "Offspring: YyRr, Yyrr, yyRr, yyrr → 1:1:1:1 both genotypically and phenotypically.",
    ],
    "Dihybrid test cross → 1:1:1:1 BOTH pheno & geno.",
    "Test cross mein har phenotype ka ek hi genotype hota hai, isliye dono 1:1:1:1.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.4)", kw: ["dihybrid test cross", "1:1:1:1"] }
  ),

  mcq(
    16, 2025, "Medium", T_MENDEL, S_INCOMP,
    "A child with blood group A has father with blood group B and the mother with blood group AB. Choose the option that gives the correct genotypes of father, mother and the child:",
    ["Iᴬi, Iᴮi, Iᴬi", "IᴬIᴮ, Iᴬi, IᴬIᴬ", "Iᴮi, IᴬIᴮ, Iᴬi", "IᴮIᴮ, IᴬIᴮ, IᴬIᴬ"],
    2,
    "(C) Iᴮi, IᴬIᴮ, Iᴬi",
    [
      "Blood group AB has only ONE possible genotype: IᴬIᴮ.",
      "To produce a blood-group-A child with an AB mother, the B father must contribute allele i.",
    ],
    "Mother (AB) must be IᴬIᴮ. The child (A) receives Iᴬ from mother and CANNOT receive Iᴮ from father (that would give AB), so the father must supply allele i — making the father heterozygous Iᴮi and the child Iᴬi.",
    [
      "Mother (group AB) → only genotype is IᴬIᴮ.",
      "Father (group B) must pass i (not Iᴮ) for child to be A → father = Iᴮi.",
      "Child receives Iᴬ (mother) + i (father) → child = Iᴬi.",
    ],
    "Mother AB = IᴬIᴮ; only option C matches Iᴮi, IᴬIᴮ, Iᴬi.",
    "AB mother ka genotype fix IᴬIᴮ hai; baccha A tabhi banega jab B father 'i' de → Iᴮi, IᴬIᴮ, Iᴬi.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.3)", kw: ["abo blood group", "genotypes"] }
  ),

  mcq(
    17, 2025, "Easy", T_DIS, S_PED,
    "In a pedigree chart, the given symbol (circle joined to square by two horizontal lines) represents:",
    [
      "unrelated mating",
      "affected individuals",
      "mating between relatives (consanguineous mating)",
      "Non-identical twins",
    ],
    2,
    "(C) mating between relatives (consanguineous mating)",
    [
      "Compare a single horizontal bar with a double horizontal bar joining a square and a circle.",
    ],
    "In standard human pedigree notation (NCERT Fig. 4.13), a single horizontal line joins unrelated parents, whereas a DOUBLE horizontal line between a circle (female) and square (male) denotes mating between relatives (consanguineous mating).",
    [
      "Square = male; Circle = female; unshaded = unaffected.",
      "Double horizontal bar = consanguineous mating (mating between relatives).",
    ],
    "Double line = Consanguineous mating (relatives).",
    "Do horizontal lines ka matlab rishtedaaron ke beech shaadi (consanguineous mating).",
    {
      img: "c12-bio-ch04-q17-consanguineous-symbol",
      alt: "Pedigree symbol showing a circle and square joined by two parallel horizontal lines",
      ncertRef: "NCERT Class 12 Biology, Ch. 4 (Fig. 4.13)",
      kw: ["pedigree symbol", "consanguineous mating"],
    }
  ),

  mcq(
    18, 2025, "Easy", T_MENDEL, S_DIHYB,
    "A diploid organism is heterozygous for three loci, how many types of gametes can be produced by that organism?",
    ["4", "8", "16", "32"],
    1,
    "(B) 8",
    ["Use the formula 2ⁿ where n is the number of heterozygous loci."],
    "Number of distinct gamete types = 2ⁿ, where n = number of heterozygous gene pairs. For n = 3 (e.g. AaBbCc), types of gametes = 2³ = 8.",
    [
      "Identify heterozygous loci: n = 3.",
      "Apply 2ⁿ = 2³ = 8 gamete types (ABC, ABc, AbC, Abc, aBC, aBc, abC, abc).",
    ],
    "2ⁿ rule: n = 3 → 2³ = 8.",
    "Teen heterozygous pairs (AaBbCc) → 2³ = 8 gametes!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.4)", kw: ["gametes", "trihybrid", "2^n"] }
  ),

  mcq(
    19, 2025, "Easy", T_SEX, S_HETERO,
    "Assertion (A): 'XX–XY' type of sex-determination mechanism is an example of male heterogamety.\nReason (R): In birds male heterogamety is observed as males produce two different types of gametes.",
    AR_OPTS,
    2,
    "(C) Assertion (A) is true, but Reason (R) is false.",
    [
      "Humans & Drosophila have XX–XY — which sex makes two gamete types?",
      "Birds have ZZ–ZW — which sex makes two gamete types?",
    ],
    "Assertion (A) is true: in XX–XY (humans, Drosophila), males produce two sperm types (X and Y), so males are heterogametic. Reason (R) is false: birds follow ZZ–ZW FEMALE heterogamety — male birds are ZZ (homogametic) and female birds are ZW (heterogametic).",
    [
      "(A) True — XY males produce X and Y sperms (male heterogamety).",
      "(R) False — male birds are ZZ (homogametic); females are ZW (heterogametic).",
    ],
    "XY = male heterogamety; Birds ZW = female heterogamety.",
    "Humans/Drosophila mein male XY heterogametic; birds mein female ZW heterogametic hoti hai → (C).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.5)", kw: ["male heterogamety", "birds", "zw"] }
  ),

  mcq(
    20, 2025, "Easy", T_SEX, S_BEE,
    "Which of the following features correctly show the mechanism of sex-determination in honey-bees?\n(i) A zygote formed from the union of a sperm and an egg develops into a male.\n(ii) Males have half the number of chromosomes as that of females.\n(iii) The females are diploid having 32 chromosomes.\n(iv) Males have a father and can produce sons.\nChoose the correct option:",
    ["(i) and (ii)", "(ii) and (iii)", "(i) and (iv)", "(ii) and (iv)"],
    1,
    "(B) (ii) and (iii)",
    [
      "Recall haplodiploidy in honey bees: Queen/worker = 2n (32), Drone = n (16).",
      "Which sex develops from fertilised vs unfertilised eggs?",
    ],
    "In honey bees (haplodiploidy), fertilised eggs (egg + sperm → zygote) develop into diploid females (32 chromosomes), while unfertilised eggs develop parthenogenetically into haploid males/drones (16 chromosomes — half of females). Hence males have no father and cannot produce sons, but have a grandfather and grandsons. Only (ii) and (iii) are true.",
    [
      "(i) False — fertilised zygote becomes female (queen/worker).",
      "(ii) True — male = 16 (n), female = 32 (2n).",
      "(iii) True — females are diploid with 32 chromosomes.",
      "(iv) False — males have no father and cannot have sons.",
    ],
    "Honey bee: ♀ = 32 (2n, fertilised), ♂ = 16 (n, unfertilised) → (ii) & (iii).",
    "Female 32 (fertilised) aur male 16 (unfertilised, bina father/son ke) → (B).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.5.2)", kw: ["honey bee", "haplodiploidy"] }
  ),

  mcq(
    21, 2025, "Easy", T_MENDEL, S_MONO,
    "In a pea plant (Pisum sativum) inflated pod shape is dominant over constricted pod shape. The expected ratio of phenotypes of the offspring in a cross between both the parents with heterozygous inflated pod shape will be:",
    ["1 : 0", "1 : 1", "2 : 1", "3 : 1"],
    3,
    "(D) 3 : 1",
    ["Perform a monohybrid cross between two heterozygotes (Ii × Ii)."],
    "Crossing two heterozygous inflated-pod pea plants (Ii × Ii) yields 1 II : 2 Ii : 1 ii. With complete dominance of inflated (I) over constricted (i), 3 inflated : 1 constricted = 3 : 1 phenotypic ratio.",
    [
      "Cross: Ii × Ii → II, Ii, Ii, ii.",
      "Inflated (II, Ii, Ii) = 3; Constricted (ii) = 1 → 3 : 1.",
    ],
    "Heterozygote × heterozygote → 3 : 1 phenotypic ratio.",
    "Dono hybrid (Ii × Ii) ka monohybrid phenotypic ratio hamesha 3 : 1 hota hai.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.2)", kw: ["monohybrid", "inflated pod", "3:1"] }
  ),

  mcq(
    22, 2025, "Easy", T_MENDEL, S_INCOMP,
    "Assertion (A): ABO blood grouping in humans is an example of multiple allelism.\nReason (R): More than two genes in a population govern the same character in ABO blood grouping in humans.",
    AR_OPTS,
    2,
    "(C) Assertion (A) is true, but Reason (R) is false.",
    [
      "Read Reason (R) carefully: does it say 'more than two ALLELES' or 'more than two GENES'?",
    ],
    "Assertion (A) is true: ABO blood grouping is a classic example of multiple allelism (alleles Iᴬ, Iᴮ, and i). Reason (R) is FALSE because it says 'more than two GENES' — in fact a SINGLE gene (I) exists in three allelic forms (multiple alleles), whereas more than two genes controlling one trait is polygenic inheritance.",
    [
      "(A) True — ABO shows 3 alleles (Iᴬ, Iᴮ, i) of gene I.",
      "(R) False — ONE gene governs ABO blood group (multiple alleles, NOT multiple genes).",
    ],
    "Word trap: 'genes' ≠ 'alleles'! ABO = 1 gene, 3 alleles → (C).",
    "Trap pakdo! 'More than two genes' polygenic hota hai; ABO mein 1 gene ke 3 alleles hain → (C).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.3)", kw: ["multiple allelism", "abo"] }
  ),

  mcq(
    23, 2025, "Medium", T_DIS, S_PED,
    "In the given pedigree chart, a cross between a normal couple resulted in a son who was haemophilic and a normal daughter. In course of time, when the daughter was married to a normal man, to their surprise the grandson was also haemophilic. Choose the option that indicates the correct inheritance of trait in the above pedigree chart:",
    [
      "Autosome linked dominant trait",
      "Sex-linked dominant trait",
      "Autosomal recessive trait",
      "Sex-linked recessive trait",
    ],
    3,
    "(D) Sex-linked recessive trait",
    [
      "Notice the skipping of generation through a normal daughter to her son.",
      "Only males express the trait in both generations II and III.",
    ],
    "The trait skips a generation via an unaffected carrier mother (Gen I) and carrier daughter (Gen II), appearing exclusively in males (son and grandson). This criss-cross, male-biased skipping pattern is diagnostic of a sex-linked (X-linked) recessive trait such as haemophilia.",
    [
      "Normal parents → affected son rules out dominant traits.",
      "Unaffected daughter passes trait to grandson (only males affected) → X-linked recessive.",
    ],
    "Normal mother → affected son → carrier daughter → affected grandson = X-linked recessive.",
    "Haemophilia carrier daughter ke through male grandchildren mein dikhta hai → sex-linked recessive.",
    {
      img: "c12-bio-ch04-q23-xlinked-pedigree",
      alt: "Three-generation pedigree showing normal parents, affected son, normal daughter marrying normal male, and affected grandson",
      ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.1–4.7.2)",
      kw: ["haemophilia", "pedigree", "x-linked recessive"],
    }
  ),

  mcq(
    24, 2025, "Easy", T_MENDEL, S_MONO,
    "In pea plant (Pisum sativum) axial flower position is dominant over terminal flower position. The expected ratio of phenotypes of the offspring in a cross between both the parents with heterozygous axial flower will be:",
    ["3 : 1", "2 : 1", "1 : 1", "1 : 0"],
    0,
    "(A) 3 : 1",
    ["Cross two heterozygotes: Aa × Aa."],
    "Crossing Aa × Aa gives genotypes 1 AA : 2 Aa : 1 aa, which expresses as 3 axial : 1 terminal (3 : 1 phenotypic ratio).",
    ["Cross: Aa × Aa → AA, Aa, Aa, aa.", "Axial : Terminal = 3 : 1."],
    "Aa × Aa → 3 : 1.",
    "Dono heterozygous axial (Aa × Aa) ka phenotypic ratio 3 : 1 hai.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.2)", kw: ["axial flower", "monohybrid", "3:1"] }
  ),

  mcq(
    25, 2025, "Easy", T_DIS, S_MEND_D,
    "A colourblind man marries a woman with normal sight who has no history of colourblindness in her family. What is the probability of their son being colourblind?",
    ["0.5", "1", "Nil", "0.25"],
    2,
    "(C) Nil",
    [
      "Where does a son get his X chromosome from — mother or father?",
      "If mother has no family history, her genotype is homozygous normal (XX).",
    ],
    "The cross is XᶜY (colour-blind father) × XX (normal mother). Sons always receive the Y chromosome from the father and one normal X chromosome from the mother, making 100% of sons XY (normal). Probability of a colour-blind son = 0 (Nil).",
    [
      "Father: XᶜY (passes Y to sons).",
      "Mother: XX (passes normal X to sons).",
      "All sons = XY (normal) → Nil (0%).",
    ],
    "Father XᶜY never passes Xᶜ to his son → Nil.",
    "Beta apna X maa se leta hai, baap se sirf Y — isliye son colour-blind hone ka chance Nil (0%)!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.2)", kw: ["colour blindness", "father to son"] }
  ),

  mcq(
    26, 2025, "Easy", T_MENDEL, S_MONO,
    "In a pea plant (Pisum sativum) green pod colour is dominant over yellow pod colour. The expected ratio of phenotypes of the first generation offspring in a cross between both the parents with heterozygous green pod colour will be:",
    ["0 : 1", "1 : 1", "2 : 1", "3 : 1"],
    3,
    "(D) 3 : 1",
    ["Cross Gg × Gg and count green vs yellow pod phenotypes."],
    "Crossing two heterozygous green-pod plants (Gg × Gg) yields 1 GG : 2 Gg : 1 gg — giving a 3 green : 1 yellow (3 : 1) phenotypic ratio.",
    ["Cross: Gg × Gg → GG, Gg, Gg, gg.", "Green : Yellow = 3 : 1."],
    "Gg × Gg → 3 : 1.",
    "Dono hybrid green pod (Gg × Gg) → 3 green : 1 yellow.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.2)", kw: ["green pod", "monohybrid", "3:1"] }
  ),

  mcq(
    27, 2025, "Easy", T_DIS, S_MEND_D,
    "Thalassemia and Sickle Cell Anaemia are both caused due to problem in globin molecule synthesis. Select the correct statement:",
    [
      "Both are due to a quantitative defect in globin chain synthesis.",
      "Thalassemia is due to less synthesis of globin molecules.",
      "Sickle cell anaemia is due to a quantitative problem of globin molecules.",
      "Both are due to qualitative defect in globin chain synthesis.",
    ],
    1,
    "(B) Thalassemia is due to less synthesis of globin molecules.",
    [
      "Distinguish quantitative (amount of globin) vs qualitative (faulty structure of globin).",
    ],
    "Thalassemia is a QUANTITATIVE problem — too few α- or β-globin chains are synthesised. Sickle-cell anaemia is a QUALITATIVE problem — a single point mutation (GAG → GUG; Glu → Val) produces an incorrectly functioning β-globin molecule.",
    [
      "Thalassemia = reduced quantity of globin chains (quantitative defect).",
      "Sickle-cell anaemia = altered amino acid sequence (qualitative defect).",
    ],
    "Thalassemia = Quantity (less); Sickle-cell = Quality (faulty).",
    "Thalassemia matlab kam globin banna (quantitative); Sickle-cell matlab galat globin banna (qualitative).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.2)", kw: ["thalassemia", "sickle cell anaemia"] }
  ),

  mcq(
    28, 2025, "Medium", T_DIS, S_PED,
    "A pedigree chart is shown below for a disease that is autosomal dominant. The genetic make-up of the first generation is:",
    ["AA, Aa", "Aa, aa", "Aa, AA", "Aa, Aa"],
    1,
    "(B) Aa, aa",
    [
      "For an autosomal dominant trait, an unaffected individual MUST be homozygous recessive (aa).",
      "Look at Gen I: affected mother (filled circle) × unaffected father (open square).",
    ],
    "In an autosomal dominant pedigree, the unaffected father in Gen I must be homozygous recessive (aa). The affected mother must be heterozygous (Aa) because in Gen II–III unaffected grandchildren and offspring appear, proving she carries a recessive 'a' allele (corrected from the source PDF key misprint A: AA, Aa).",
    [
      "Autosomal dominant → unaffected = aa; affected = AA or Aa.",
      "Gen I father is unaffected (open square) → must be aa.",
      "Gen I mother is affected (filled circle) and has affected + normal progeny lines → Aa.",
      "Hence Gen I genotypes = Aa, aa (Option B).",
    ],
    "Dominant unaffected = aa → only (B) Aa, aa has aa!",
    "Dominant disease mein normal parent hamesha 'aa' hota hai — sirf Option (B) mein 'aa' hai!",
    {
      img: "c12-bio-ch04-q28-dominant-pedigree",
      alt: "Three-generation autosomal dominant pedigree with affected mother and unaffected father in Generation I",
      ncertRef: "NCERT Class 12 Biology, Ch. 4 (Fig. 4.14a)",
      kw: ["autosomal dominant", "pedigree", "genotypes"],
    }
  ),

  mcq(
    29, 2025, "Easy", T_CHROM, S_LINKAGE,
    "Assertion (A): Gene pairs present on the same chromosome may be tightly linked or loosely linked.\nReason (R): Frequency of recombination between gene pairs on different chromosomes as a measure of the distance between genes can be used for 'mapping' their position on the chromosomes.",
    AR_OPTS,
    2,
    "(C) Assertion (A) is true, but Reason (R) is false.",
    ["Can you map genes on DIFFERENT chromosomes using recombination frequency?"],
    "Assertion (A) is true: genes on the same chromosome vary from tightly linked (low recombination, e.g. y–w 1.3%) to loosely linked (higher recombination, e.g. w–m 37.2%). Reason (R) is FALSE because Sturtevant mapped gene distances using recombination frequency between genes on the SAME chromosome (not different chromosomes).",
    [
      "(A) True — tight vs loose linkage occurs on the same chromosome.",
      "(R) False — genetic mapping measures distance on the SAME chromosome, not different chromosomes.",
    ],
    "Trap: mapping = SAME chromosome, not 'different chromosomes' → (C).",
    "Sturtevant ne SAME chromosome par gene distance map ki thi, different par nahi → (C).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.4)", kw: ["linkage", "gene mapping", "sturtevant"] }
  ),

  mcq(
    30, 2025, "Easy", T_DIS, S_CHR_D,
    "Which of the following is not an example of aneuploidy?",
    ["Turner's syndrome", "Down's syndrome", "Phenylketonuria", "Klinefelter's syndrome"],
    2,
    "(C) Phenylketonuria",
    ["Which option is a single-gene Mendelian disorder rather than a gain/loss of a chromosome?"],
    "Phenylketonuria (PKU) is an autosomal recessive MENDELIAN (single-gene) disorder causing deficiency of phenylalanine hydroxylase. Turner's (45, X0), Down's (trisomy 21), and Klinefelter's (47, XXY) are all chromosomal aneuploidies.",
    [
      "Turner's (44+X0), Down's (trisomy 21), Klinefelter's (44+XXY) = aneuploidy.",
      "PKU = inborn error of metabolism (single gene on chromosome 12) = Mendelian disorder.",
    ],
    "PKU = Mendelian (enzyme); other 3 = Chromosomal aneuploidy.",
    "Baaki teeno chromosome number change (aneuploidy) hain, PKU ek single-gene enzyme disease hai.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.2–4.7.3)", kw: ["aneuploidy", "phenylketonuria"] }
  ),

  mcq(
    31, 2025, "Easy", T_MENDEL, S_MONO,
    "During a monohybrid cross involving a tall pea plant with a dwarf pea plant, the offspring populations were tall and dwarf in equal ratio. Find out the genotype of parent pea plants.",
    ["Tt × tt", "TT × Tt", "tt × tt", "Tt × Tt"],
    0,
    "(A) Tt × tt",
    ["Which cross gives a 1 : 1 (equal) ratio of tall and dwarf progeny?"],
    "A 1 : 1 ratio of tall : dwarf offspring arises only from a monohybrid test cross between a heterozygous tall plant (Tt) and a homozygous dwarf plant (tt): 50% Tt (tall) : 50% tt (dwarf).",
    [
      "Tt × tt → 50% Tt (tall) : 50% tt (dwarf) = 1:1.",
      "TT × Tt → 100% tall; tt × tt → 100% dwarf; Tt × Tt → 3:1.",
    ],
    "1:1 ratio = Test cross (Tt × tt).",
    "50% tall : 50% dwarf sirf test cross (Tt × tt) se milta hai.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.2)", kw: ["test cross", "1:1 ratio"] }
  ),

  mcq(
    32, 2025, "Medium", T_DIS, S_PED,
    "In the pedigree chart given below, what should be the genotype of the indicated member ('?')?",
    ["AA", "Aa", "XY", "aa"],
    3,
    "(D) aa",
    [
      "First decide whether the pedigree is dominant or recessive (unaffected parents have affected children!).",
      "Check whether the '?' member is shaded (affected) or unshaded.",
    ],
    "Unaffected parents in Generation I produce affected children (male and female) in Generation II, proving an autosomal recessive trait. Because '?' points directly to a FILLED circle (affected female), she MUST be homozygous recessive — genotype aa (corrected from the source PDF key misprint B: Aa).",
    [
      "Unaffected Gen I parents → affected Gen II children = autosomal recessive.",
      "Affected individual in a recessive pedigree always carries two recessive alleles.",
      "'?' marks an affected female (filled circle) → genotype = aa (Option D).",
    ],
    "Recessive pedigree + shaded '?' = homozygous recessive (aa).",
    "Unaffected parents ke affected bacche → recessive; '?' shaded (affected) female hai, isliye aa!",
    {
      img: "c12-bio-ch04-q32-pedigree-question-mark",
      alt: "Autosomal recessive pedigree chart with a question mark beneath an affected female in Generation II",
      ncertRef: "NCERT Class 12 Biology, Ch. 4 (Fig. 4.14b)",
      kw: ["pedigree", "autosomal recessive", "aa"],
    }
  ),

  mcq(
    33, 2025, "Easy", T_MENDEL, S_INCOMP,
    "Match the terms in Column-I with their description in Column-II and choose the correct option.\na. Dominance — (i) Many genes govern a single character.\nb. Codominance — (ii) In a heterozygote organism, only one allele expresses itself.\nc. Pleiotropy — (iii) In a heterozygous organism, both alleles express themselves fully.\nd. Polygenic inheritance — (iv) A single gene influences many characters.",
    [
      "a-(ii), b-(iii), c-(iv), d-(i)",
      "a-(iv), b-(i), c-(ii), d-(iii)",
      "a-(iv), b-(iii), c-(i), d-(ii)",
      "a-(ii), b-(i), c-(iv), d-(iii)",
    ],
    0,
    "(A) a-(ii), b-(iii), c-(iv), d-(i)",
    ["Match each genetics term directly with its textbook definition."],
    "Dominance = only one allele expresses in a heterozygote (ii). Codominance = both alleles express fully together (iii). Pleiotropy = single gene affects multiple phenotypic traits (iv). Polygenic inheritance = many genes govern one trait (i).",
    [
      "a (Dominance) → (ii).",
      "b (Codominance) → (iii).",
      "c (Pleiotropy) → (iv).",
      "d (Polygenic) → (i).",
    ],
    "a-ii, b-iii, c-iv, d-i → Option (A).",
    "Pleiotropy = 1 gene, many traits; Polygenic = many genes, 1 trait → (A).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1–4.3)", kw: ["dominance", "codominance", "pleiotropy", "polygenic"] }
  ),

  mcq(
    34, 2025, "Easy", T_MENDEL, S_MONO,
    "In a pea plant (Pisum sativum), green pod colour is dominant over yellow pod colour. The expected ratio of the phenotypes of the offsprings (F1) in a cross between parents with heterozygous green pod colour and homozygous yellow pod will be:",
    ["1 : 1", "2 : 1", "3 : 1", "4 : 1"],
    0,
    "(A) 1 : 1",
    ["This is a monohybrid test cross: Gg × gg."],
    "Crossing heterozygous green pod (Gg) with homozygous yellow pod (gg) yields 50% Gg (green) and 50% gg (yellow) — a 1 : 1 phenotypic ratio.",
    ["Cross: Gg × gg → Gg, gg.", "Green : Yellow = 1 : 1."],
    "Test cross Gg × gg → 1 : 1.",
    "Hybrid green (Gg) × yellow (gg) test cross hai → 1 : 1.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.2)", kw: ["test cross", "green pod", "1:1"] }
  ),

  mcq(
    35, 2025, "Easy", T_DIS, S_PED,
    "Study the pedigree chart of a family showing the inheritance of myotonic dystrophy. The trait under study is:",
    [
      "dominant X-linked trait",
      "recessive X-linked trait",
      "autosomal dominant trait",
      "autosomal recessive trait",
    ],
    2,
    "(C) autosomal dominant trait",
    [
      "Does the trait appear in every generation without skipping?",
      "Are both males and females affected equally across generations?",
    ],
    "NCERT's classic pedigree of myotonic dystrophy shows the trait in EVERY generation (vertical transmission, never skipping) and affecting both males and females equally — textbook autosomal dominant inheritance.",
    [
      "Present in Gen I, II, and III (no generation skipped) → Dominant.",
      "Males and females both affected equally → Autosomal.",
      "NCERT textbook example of autosomal dominant = Myotonic dystrophy.",
    ],
    "Myotonic dystrophy = Autosomal Dominant (appears every generation).",
    "Myotonic dystrophy har peedhi mein dikhta hai aur male-female dono ko hota hai → Autosomal dominant.",
    {
      img: "c12-bio-ch04-q35-myotonic-pedigree",
      alt: "Three-generation pedigree chart of myotonic dystrophy showing vertical transmission across both sexes",
      ncertRef: "NCERT Class 12 Biology, Ch. 4 (Fig. 4.14a)",
      kw: ["myotonic dystrophy", "autosomal dominant", "pedigree"],
    }
  ),

  mcq(
    36, 2025, "Medium", T_CHROM, S_LINKAGE,
    "Assertion (A): In dihybrid crosses involving sex-linked genes in Drosophila, generation of non-parental gene combinations are observed.\nReason (R): Two genes present on different chromosomes show linkage and recombination in Drosophila.",
    AR_OPTS,
    2,
    "(C) Assertion (A) is true, but Reason (R) is false.",
    [
      "Did Morgan see 1.3% and 37.2% non-parental combinations in Drosophila?",
      "Are linked genes on DIFFERENT chromosomes or the SAME chromosome?",
    ],
    "Assertion (A) is true: Morgan observed non-parental (recombinant) types in Drosophila sex-linked dihybrid crosses (1.3% for y–w, 37.2% for w–m). Reason (R) is FALSE because linkage occurs between genes located on the SAME chromosome (not different chromosomes).",
    [
      "(A) True — Morgan obtained recombinants (1.3% and 37.2%) in Drosophila.",
      "(R) False — linkage applies strictly to genes on the SAME chromosome.",
    ],
    "Same chromosome = linkage; different chromosome = independent assortment → (C).",
    "Linkage sirf ek hi (same) chromosome par hoti hai, different chromosomes par nahi → (C).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.4)", kw: ["drosophila", "morgan", "linkage"] }
  ),

  mcq(
    37, 2025, "Easy", T_DIS, S_PED,
    "Study the pedigree chart of a family sharing the inheritance of sickle cell anemia. The trait traced in the above pedigree chart is:",
    ["Dominant X-linked", "Autosomal dominant", "Recessive X-linked", "Autosomal recessive"],
    3,
    "(D) Autosomal recessive",
    ["Unaffected parents produce both an affected son and an affected daughter."],
    "In this NCERT Fig. 4.14(b) pedigree, unaffected parents in Generation I have both an affected son and an affected daughter in Generation II (trait skips a generation and affects both sexes equally) — confirming autosomal recessive inheritance (sickle-cell anaemia).",
    [
      "Unaffected parents → affected offspring (skips generation) → Recessive.",
      "Both son and daughter affected from unaffected father → Autosomal (not X-linked).",
    ],
    "Unaffected parents → affected daughter + son = Autosomal recessive.",
    "Sickle cell anaemia aur unaffected parents se affected beta-beti dono = Autosomal recessive.",
    {
      img: "c12-bio-ch04-q37-sickle-cell-pedigree",
      alt: "Three-generation autosomal recessive pedigree of sickle-cell anaemia with unaffected parents and affected children",
      ncertRef: "NCERT Class 12 Biology, Ch. 4 (Fig. 4.14b)",
      kw: ["sickle cell anaemia", "autosomal recessive", "pedigree"],
    }
  ),

  mcq(
    38, 2025, "Easy", T_CHROM, S_LINKAGE,
    "Which of the following do not follow the law of independent assortment?",
    [
      "Genes on non-homologous chromosomes and absence of linkage",
      "Two or more genes on homologous chromosomes",
      "Linked genes located on the same chromosomes",
      "Two or more distant genes present on the same chromosome",
    ],
    2,
    "(C) Linked genes located on the same chromosomes",
    ["Which genes stay physically attached during meiosis and violate 9:3:3:1?"],
    "Tightly linked genes situated close together on the same chromosome tend to be inherited together rather than assorting independently, so they deviate from Mendel's Law of Independent Assortment (9:3:3:1).",
    [
      "Genes on separate chromosomes assort independently.",
      "Linked genes on the same chromosome do NOT assort independently.",
    ],
    "Exception to independent assortment = Linked genes on same chromosome.",
    "Ek hi chromosome par linked genes sath inherit hote hain — independent assortment follow nahi karte.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.4)", kw: ["linked genes", "independent assortment"] }
  ),

  mcq(
    39, 2025, "Medium", T_MENDEL, S_DIHYB,
    "When a pure tall pea plant (Pisum sativum) with green pod is crossed with dwarf pea plant with yellow pod, how many dwarf pea plants, out of 16, will be produced in F2 generation?",
    ["9", "3", "4", "1"],
    2,
    "(C) 4",
    [
      "Out of 16 boxes in a 9:3:3:1 F2 grid, count BOTH dwarf green (3) AND dwarf yellow (1).",
    ],
    "TTGG × ttgg gives TtGg in F1. Selfing TtGg yields 9 Tall Green : 3 Tall Yellow : 3 Dwarf Green : 1 Dwarf Yellow. Total dwarf plants = 3 + 1 = 4 out of 16 (matching the monohybrid 1/4 recessive proportion).",
    [
      "Dwarf green (ttG_) = 3/16.",
      "Dwarf yellow (ttgg) = 1/16.",
      "Total dwarf = 3 + 1 = 4 out of 16.",
    ],
    "Ignore pod colour → 1/4 of 16 = 4 dwarf plants.",
    "Dwarf = 3 dwarf green + 1 dwarf yellow = total 4/16!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.4)", kw: ["dihybrid cross", "dwarf", "9:3:3:1"] }
  ),

  mcq(
    40, 2025, "Easy", T_DIS, S_MEND_D,
    "Inheritance of which of the following traits is shown in the cross given below?\nNormal man (XY) × Carrier woman (XXᶜ) → Carrier daughter, Normal daughter, Normal son, Genetic disorder (diseased son).",
    [
      "Autosomal recessive trait",
      "X-linked dominant trait",
      "X-linked recessive trait",
      "Autosomal dominant trait",
    ],
    2,
    "(C) X-linked recessive trait",
    ["Look at the sex-chromosome allele superscript Xᶜ and the unaffected carrier mother."],
    "The defective allele is carried on the X chromosome (XXᶜ). The heterozygous mother is phenotypically normal (carrier) while 50% of her sons (XᶜY) express the disease — defining an X-linked recessive trait.",
    [
      "Symbol XXᶜ places the mutant allele on the X chromosome.",
      "Heterozygous female is a normal carrier → recessive.",
      "Together → X-linked recessive trait.",
    ],
    "XXᶜ carrier mother → diseased son XᶜY = X-linked recessive.",
    "XXᶜ carrier maa aur diseased beta XᶜY → X-linked recessive.",
    {
      img: "c12-bio-ch04-q40-carrier-cross",
      alt: "Cross between normal man XY and carrier woman XXc yielding carrier daughter, normal daughter, normal son, and affected son",
      ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.2)",
      kw: ["x-linked recessive", "carrier cross"],
    }
  ),

  mcq(
    41, 2025, "Easy", T_DIS, S_PED,
    "In a pedigree chart, if two unaffected individuals have a child with the trait, what is the most likely mode of inheritance for this trait?",
    ["Autosomal dominant", "Autosomal recessive", "X-linked dominant", "X-linked recessive"],
    1,
    "(B) Autosomal recessive",
    ["If neither parent shows the trait but the child does, the trait MUST be recessive."],
    "Two unaffected parents can produce an affected child ONLY when both parents are hidden carriers (Aa × Aa → aa) of a recessive trait. Since no sex bias is specified (child could be male or female), the most likely standard mode is autosomal recessive.",
    [
      "Unaffected parents + affected child rules out dominant traits immediately.",
      "With no sex restriction specified → Autosomal recessive (Aa × Aa → 25% aa).",
    ],
    "Unaffected parents → affected child = recessive (Autosomal recessive).",
    "Normal parents ka affected baccha hamesha recessive trait hota hai → Autosomal recessive.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.1)", kw: ["pedigree", "autosomal recessive"] }
  ),

  mcq(
    42, 2025, "Easy", T_DIS, S_MEND_D,
    "A normal couple produces half the sons as haemophilic and half the daughters as carriers. Choose the option that correctly indicates the chromosome on which the gene for this trait is located.",
    [
      "X-chromosome of father",
      "Y-chromosome of father",
      "One X-chromosome of mother",
      "Both the X-chromosomes of the mother",
    ],
    2,
    "(C) One X-chromosome of mother",
    ["If the couple is normal, can the mother carry the allele on both X chromosomes?"],
    "Since both parents are phenotypically normal, father is XᴴY and mother must be heterozygous carrier XᴴXʰ (one mutant X-chromosome). Their cross yields 50% haemophilic sons (XʰY) and 50% carrier daughters (XᴴXʰ).",
    [
      "Normal father = XᴴY (no mutant allele on X or Y).",
      "Both XʰXʰ would make mother haemophilic → ruled out.",
      "Mother = XᴴXʰ (one mutant X-chromosome) → 50% XʰY sons, 50% XᴴXʰ daughters.",
    ],
    "Normal mother + haemophilic sons = ONE X-chromosome of mother.",
    "Couple normal hai par bete haemophilic → maa ke ek X chromosome par gene hai.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.2)", kw: ["haemophilia", "carrier mother"] }
  ),

  mcq(
    43, 2025, "Easy", T_DIS, S_MEND_D,
    "Assertion (A): A male individual always inherits haemophilia from his mother.\nReason (R): The gene for haemophilia lies on X-chromosome.",
    AR_OPTS,
    0,
    "(A) Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
    ["From which parent does a human male (XY) receive his sole X chromosome?"],
    "Haemophilia is an X-linked recessive disorder (R is true). Because a human male (XY) inherits his ONLY X chromosome from his mother and his Y chromosome from his father, he always inherits haemophilia from his mother (A is true, and R directly explains A).",
    [
      "(R) True — haemophilia gene resides on the X chromosome.",
      "(A) True — a son inherits X exclusively from his mother (Y from father).",
      "(R) directly explains (A) → Option (A).",
    ],
    "Son gets X only from mother + gene is on X → Option (A).",
    "Haemophilia gene X par hota hai aur beta X sirf maa se leta hai → (A).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.2)", kw: ["haemophilia", "x-chromosome"] }
  ),

  mcq(
    44, 2025, "Easy", T_SEX, S_HETERO,
    "Which of the following conditions correctly describes the manner of determining the sex in the given options?",
    [
      "Homozygous sex chromosomes (ZZ) determine female sex in birds.",
      "XO type of chromosomes determine male sex in grasshoppers.",
      "XO condition in humans determines female sex.",
      "Homozygous sex chromosomes (XX) produce male in Drosophila.",
    ],
    1,
    "(B) XO type of chromosomes determine male sex in grasshoppers.",
    ["Check standard NCERT sex-determination systems: Grasshopper, Birds, Drosophila, Humans."],
    "In grasshoppers, females are XX and males have one X chromosome (XO) — male heterogamety. In birds ZZ = male, in Drosophila XX = female, and in humans XO causes sterile Turner's syndrome (abnormal female, not normal sex determination).",
    [
      "(A) False — ZZ = male bird.",
      "(B) True — XO = male grasshopper.",
      "(C) False — XO in humans = Turner's syndrome abnormality.",
      "(D) False — XX = female Drosophila.",
    ],
    "Grasshopper XO = Male (normal).",
    "Grasshopper mein male XO hota hai; human XO ek disorder (Turner's) hai.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.5)", kw: ["sex determination", "grasshopper", "xo"] }
  ),

  mcq(
    45, 2025, "Easy", T_SEX, S_HETERO,
    "Assertion (A): Human male is referred to as heterogametic.\nReason (R): The male produces millions of sperms of the same kind.",
    AR_OPTS,
    2,
    "(C) Assertion (A) is true, but Reason (R) is false.",
    ["Does a human male make ONE kind of sperm or TWO kinds (X-bearing and Y-bearing)?"],
    "Assertion (A) is true: human males (44 + XY) are heterogametic because they produce TWO genetically distinct types of sperms — 50% (22 + X) and 50% (22 + Y). Reason (R) is FALSE because it says sperms are 'of the same kind'.",
    [
      "(A) True — human male is XY (heterogametic).",
      "(R) False — produces TWO types of sperms (50% X, 50% Y), not one.",
    ],
    "Heterogametic = 2 different gametes (X and Y) → (C).",
    "Human male 2 alag type ke sperms (50% X, 50% Y) banata hai, 'same kind' nahi → (C).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.5.1)", kw: ["human male", "heterogametic"] }
  ),
];
