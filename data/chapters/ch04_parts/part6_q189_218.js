import {
  sub,
  T_MENDEL,
  T_POLY,
  T_CHROM,
  T_DIS,
  S_MONO,
  S_INCOMP,
  S_DIHYB,
  S_POLY_S,
  S_LINKAGE,
  S_MEND_D,
  S_CHR_D,
} from "./helpers.js";

// Section E: Q189–Q218 (30 Qs × 5M = 150 marks · CBSE 2026–2010)
export const PART6 = [
  sub(
    189, 5, 2026, "Medium", T_MENDEL, S_INCOMP,
    "(a) Work out separate monohybrid crosses up to F2 generation between two pea plants and two Antirrhinum plants, both having contrasting traits with respect to the colour of the flower. Comment on the patterns of inheritance in the crosses carried out in such two cases.\nOR\n(b) (i) How does a chromosomal disorder differ from a Mendelian disorder? Write one example for each.\n(ii) Name the phenomenon that leads to situations like 'XO' abnormality in humans. Also name this genetic disorder. How are individuals with an XO chromosomal abnormality affected? Write its symptoms as well as karyotype.",
    "(a) Pea (VV×vv → F1 Vv violet → F2 3 violet : 1 white pheno, 1:2:1 geno; Complete dominance). Antirrhinum (RR×rr → F1 Rr pink → F2 1 red : 2 pink : 1 white both pheno & geno; Incomplete dominance).\nOR (b)(i) Mendelian: single-gene mutation (e.g. Haemophilia/Sickle-cell); Chromosomal: gain/loss/rearrangement of chromosome(s) (e.g. Down's/Turner's). (ii) Aneuploidy (monosomy X via nondisjunction); Turner's syndrome; karyotype 44+X0 (45); sterile female, rudimentary ovaries, short stature, underdeveloped secondary feminine characters.",
    ["Compare F1, F2 phenotypic ratio, and F2 genotypic ratio side by side for part (a)."],
    "(a) Garden Pea (Pisum sativum) — VV (Violet) × vv (White) → F1: all Vv (Violet). F2 (Vv × Vv): 1 VV : 2 Vv : 1 vv (genotypic 1:2:1; phenotypic 3 Violet : 1 White). Pattern: Complete dominance (Law of Dominance — only dominant allele expresses in heterozygote).\nAntirrhinum majus (Snapdragon) — RR (Red) × rr (White) → F1: all Rr (Pink). F2 (Rr × Rr): 1 RR (Red) : 2 Rr (Pink) : 1 rr (White) (BOTH genotypic and phenotypic ratios = 1:2:1). Pattern: Incomplete dominance (intermediate phenotype; deviation from Mendel's dominance).\nOR (b)(i) Mendelian disorders result from mutation/alteration in a single gene, obey Mendel's laws, and are traceable by pedigree (e.g. sickle-cell anaemia, haemophilia). Chromosomal disorders result from absence, excess, or abnormal arrangement of one or more chromosomes (e.g. Down's syndrome, Turner's syndrome). (ii) Phenomenon: Aneuploidy (monosomy from nondisjunction). Disorder: Turner's syndrome (karyotype 44 + X0 = 45). Symptoms: sterile females with rudimentary ovaries, short stature, lack of other secondary sexual characters.",
    [
      "(a) Pea: F1 violet, F2 3:1 pheno & 1:2:1 geno (complete dominance).",
      "(a) Antirrhinum: F1 pink, F2 1:2:1 both (incomplete dominance).",
      "OR (b)(i) Single-gene vs chromosome number/structure + examples.",
      "(b)(ii) Aneuploidy → Turner's syndrome (44+X0 = 45) + sterile female symptoms.",
    ],
    "Pea 3:1 (complete) vs Snapdragon 1:2:1 (incomplete); XO = Turner's (45).",
    "Pea mein F1 violet aur F2 3:1; Snapdragon mein F1 pink aur F2 1:2:1 (incomplete dominance)!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.3 & 4.7.3)", kw: ["pea vs antirrhinum", "turner syndrome", "mendelian vs chromosomal"] }
  ),

  sub(
    190, 5, 2025, "Medium", T_DIS, S_MEND_D,
    "(A) (i) Perform a cross between two sickle cell carriers. What ratio is obtained between carrier, disease free and diseased individuals in F1 progeny? Name the nitrogenous base substituted in the haemoglobin molecule in this disease.\n(ii) Explain the difference in inheritance pattern of flower colour in garden pea plant and snapdragon plant with the help of monohybrid crosses.\nOR\n(B) Explain with the help of well-labelled diagrams how lac operon operates in E. coli: (i) In presence of an inducer. (ii) In absence of an inducer.",
    "(A)(i) HbᴬHbˢ × HbᴬHbˢ → 1 HbᴬHbᴬ (disease-free) : 2 HbᴬHbˢ (carrier) : 1 HbˢHbˢ (diseased) → asked order (carrier : disease-free : diseased) = 2 : 1 : 1. Base substituted: Adenine (A) → Thymine (T) on coding DNA / A → U in mRNA (GAG → GUG; Glu → Val).\n(ii) Pea = complete dominance (3:1 pheno, 1:2:1 geno); Snapdragon = incomplete dominance (1:2:1 both).\nOR (B) Lac operon ON (lactose binds repressor → RNA pol transcribes z, y, a) vs OFF (repressor binds operator → transcription blocked).",
    ["Watch the exact ratio order asked in (A)(i): CARRIER : DISEASE FREE : DISEASED = 2 : 1 : 1!"],
    "(A)(i) Cross: HbᴬHbˢ × HbᴬHbˢ → 1 HbᴬHbᴬ (disease-free, 25%) : 2 HbᴬHbˢ (carriers, 50%) : 1 HbˢHbˢ (diseased, 25%). In the requested order (carrier : disease-free : diseased) = 2 : 1 : 1. Single base substitution in β-globin gene (HBB): Adenine (A) replaced by Thymine (T) in the coding DNA strand (template CTC → CAC; mRNA codon GAG → GUG), changing 6th amino acid from Glutamic acid (Glu) to Valine (Val).\n(ii) Pea (VV × vv → F1 Vv violet → F2 3:1 pheno, 1:2:1 geno: complete dominance) vs Snapdragon (RR × rr → F1 Rr pink → F2 1:2:1 pheno & geno: incomplete dominance).\nOR (B) Lac operon in E. coli: (i) Presence of inducer (lactose/allolactose) binds and inactivates repressor protein → operator stays free → RNA polymerase transcribes lac z (β-galactosidase), lac y (permease), lac a (transacetylase) → operon ON. (ii) Absence of inducer: active repressor binds operator → blocks RNA polymerase → operon OFF.",
    [
      "(i) HbᴬHbˢ × HbᴬHbˢ → Carrier : Disease-free : Diseased = 2 : 1 : 1.",
      "Base change: GAG → GUG (A → U in mRNA / A → T in coding DNA; Glu → Val).",
      "(ii) Pea (3:1) vs Snapdragon (1:2:1).",
    ],
    "Watch order! Carrier : Normal : Diseased = 2 : 1 : 1; A→U (GAG→GUG).",
    "Order dhyan se padho! Carrier (2) : Disease-free (1) : Diseased (1) = 2:1:1!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.2 & 4.1.3; OR Ch. 5 Sec. 5.8)", kw: ["sickle cell", "2:1:1", "lac operon"] }
  ),

  sub(
    191, 5, 2025, "Hard", T_DIS, S_MEND_D,
    "(A) (i) Haemophilia and red green colourblindness is usually observed in men. Why?\n(ii) Perform a cross(es) where haemophilic daughter(s) and haemophilic son(s) are produced in same ratio.\nOR\n(B) (i) Where do transcription and translation occur in bacteria and eukaryotes respectively?\n(ii) Draw a labelled schematic sketch of replication fork of DNA.\n(iii) A DNA segment has a total of 1000 nucleotides, out of which 240 of them are Adenine containing nucleotides. How many pyrimidine bases this segment possesses?",
    "(A)(i) Both are X-linked recessive — males (XY) have only one X chromosome (hemizygous), so one mutant allele causes disease; females (XX) need two mutant alleles.\n(ii) Cross: XʰY (haemophilic father) × XᴴXʰ (carrier mother) → 1 XᴴXʰ : 1 XʰXʰ (25% haemophilic daughter) : 1 XᴴY : 1 XʰY (25% haemophilic son) → 1:1 ratio! (Also XʰY × XʰXʰ gives 1:1.)\nOR (B)(i) Bacteria: both in cytoplasm (coupled). Eukaryotes: transcription in nucleus, translation in cytoplasm. (ii) Replication fork: 3'→5' template = continuous leading strand (5'→3'); 5'→3' template = discontinuous lagging strand (Okazaki fragments joined by DNA ligase). (iii) 500 pyrimidines (by Chargaff's rule: Purines = Pyrimidines = 1000/2 = 500).",
    ["Shortcut for (B)(iii): In ANY dsDNA, total pyrimidines (C+T) = exactly half of total nucleotides!"],
    "(A)(i) Haemophilia and red-green colour blindness are X-linked recessive traits. Males carry only ONE X chromosome (XY, hemizygous), so inheriting a single defective X chromosome from a carrier mother expresses the disease. Females (XX) must inherit two defective alleles (one from father, one from mother), which is rare.\n(ii) Cross producing equal ratio of haemophilic daughters and haemophilic sons: Haemophilic father (XʰY) × Carrier mother (XᴴXʰ) → 25% XᴴXʰ (carrier daughter), 25% XʰXʰ (haemophilic daughter), 25% XᴴY (normal son), 25% XʰY (haemophilic son). Ratio = 1:1 (25% each).\nOR (B)(i) Prokaryotes: transcription & translation both in cytoplasm (coupled). Eukaryotes: transcription in nucleus; translation in cytoplasm/ribosomes. (ii) Draw replication fork showing 3'→5' & 5'→3' templates, continuous leading strand, discontinuous Okazaki fragments, DNA polymerase III. (iii) Total = 1000 nt → A = 240 ⇒ T = 240; G + C = 1000 − 480 = 520 ⇒ G = 260, C = 260. Pyrimidines (T + C) = 240 + 260 = 500.",
    [
      "(A)(i) X-linked recessive; males hemizygous (XY) vs females XX.",
      "(A)(ii) XʰY × XᴴXʰ → 25% XʰXʰ (daughter) : 25% XʰY (son) = 1 : 1.",
      "OR (B)(iii): T=240, G=C=260 → Pyrimidines (T+C) = 500.",
    ],
    "Equal haemophilic ♀:♂ = XʰY × XᴴXʰ; Pyrimidines = N/2 = 500.",
    "XʰY × XᴴXʰ mein 25% daughter aur 25% son haemophilic (1:1); dsDNA mein pyrimidines hamesha N/2 = 500!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.2; OR Ch. 5 Sec. 5.1, 5.4, 5.5)", kw: ["haemophilia", "replication fork", "chargaff"] }
  ),

  sub(
    192, 5, 2025, "Medium", T_MENDEL, S_DIHYB,
    "(A) (i) You are given axial pea flowers with violet colour whose genotypes are unknown. How would you find the genotype of these plants? Explain with the help of cross.\n(ii) Explain Haplodiploidy in honey-bees.\nOR\n(B) Explain the steps of DNA fingerprinting that will help in processing of the two blood samples R and S picked up from the crime scene.",
    "(A)(i) Dihybrid test cross against homozygous recessive terminal white plant (aavv): 4 possible outcomes — (1) AAVV×aavv → 100% axial violet; (2) AAVv×aavv → 1:1 axial violet : axial white; (3) AaVV×aavv → 1:1 axial violet : terminal violet; (4) AaVv×aavv → 1:1:1:1 all four phenotypes.\n(ii) Honey bee haplodiploidy: queen (2n=32, meiosis → eggs n=16); drone (n=16, mitosis → sperms n=16); fertilised → female (32); unfertilised (parthenogenesis) → male (16).\nOR (B) Steps: Isolation → Digestion (restriction endonucleases) → Gel electrophoresis → Southern blotting → Hybridisation (radiolabelled VNTR probe) → Autoradiography.",
    ["Show ALL 4 possible unknown genotypes for axial violet (AAVV, AAVv, AaVV, AaVv) × aavv!"],
    "(A)(i) An axial violet pea plant can have four possible genotypes: AAVV, AAVv, AaVV, or AaVv. Cross it with a double-recessive terminal white plant (aavv) (dihybrid test cross):\n• AAVV × aavv → 100% AaVv (all axial violet).\n• AAVv × aavv → 50% AaVv (axial violet) : 50% Aavv (axial white) — 1:1.\n• AaVV × aavv → 50% AaVv (axial violet) : 50% aaVv (terminal violet) — 1:1.\n• AaVv × aavv → 1 AaVv : 1 Aavv : 1 aaVv : 1 aavv — 1:1:1:1.\n(ii) Haplodiploidy: diploid queen (2n=32) makes eggs (n=16) by meiosis; haploid drone (n=16) makes sperms (n=16) by mitosis. Fertilised eggs become diploid females (32); unfertilised eggs develop via parthenogenesis into haploid males (16).\nOR (B) DNA fingerprinting (Alec Jeffreys) steps on samples R & S: (1) DNA isolation, (2) restriction digestion, (3) agarose gel electrophoresis, (4) Southern blotting onto nitrocellulose/nylon membrane, (5) hybridisation with labelled VNTR probe, (6) autoradiography to compare band patterns.",
    [
      "(i) Cross with terminal white (aavv) — check 4 ratios: 100%, 1:1, 1:1, or 1:1:1:1.",
      "(ii) Queen (32, meiosis) + Drone (16, mitosis) + Parthenogenesis.",
      "OR (B): 6 standard DNA fingerprinting steps.",
    ],
    "4 possible genotypes × aavv → 4 distinct ratios!",
    "Axial violet ke 4 possible genotypes hain — aavv se test cross karke ratio se pakdo!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.4 & 4.5.2; OR Ch. 5 Sec. 5.10)", kw: ["dihybrid test cross", "haplodiploidy", "dna fingerprinting"] }
  ),

  sub(
    193, 5, 2025, "Medium", T_DIS, S_MEND_D,
    "(a) (i) What is a test cross? How can we find out the zygosity of a plant by the use of test cross?\n(ii) Why are human females rarely haemophilic? Explain with the help of a cross. Under what conditions can a haemophilic female be born? How do haemophilic patients suffer?\nOR\n(b) Name the two events 'a' and 'c' shown in the diagram below. (i) Mention where in the cell these events take place. (ii) Explain the changes taking place during event 'b' and mention why these are needed.",
    "(a)(i) Test cross (unknown dominant × recessive tt): 100% dominant → homozygous (TT); 1:1 → heterozygous (Tt). (ii) Female needs two mutant alleles (XʰXʰ): rare because father must be haemophilic (XʰY) AND mother at least carrier (XᴴXʰ); patients suffer prolonged/non-stop bleeding from simple cuts.\nOR (b) 'a' = Transcription (nucleus); 'c' = Translation (cytoplasm/ribosomes). Event 'b' = Post-transcriptional processing of hnRNA in nucleus: 5'-capping (methyl guanosine triphosphate), 3'-tailing (poly-A, 200–300 adenylate residues), and splicing (removing introns, joining exons) to produce functional mature mRNA.",
    ["Part (b) diagram clearly labels DNA → a → Primary transcript → b → Mature mRNA → c → Protein."],
    "(a)(i) A test cross mates an individual showing a dominant trait with a homozygous recessive parent (tt): all tall progeny → homozygous (TT); 50% tall : 50% dwarf (1:1) → heterozygous (Tt).\n(ii) Females (XX) rarely suffer from X-linked recessive haemophilia because a single Xʰ produces a healthy carrier (XᴴXʰ). A haemophilic girl (XʰXʰ) requires a haemophilic father (XʰY) AND at least a carrier mother (XᴴXʰ) (cross XʰY × XᴴXʰ → 25% XʰXʰ). Affected patients lack functional clotting protein, so even a minor cut leads to non-stop bleeding.\nOR (b) Events in eukaryotic gene expression:\n• 'a' = Transcription (takes place in the nucleus).\n• 'c' = Translation (takes place in the cytoplasm on ribosomes).\n• (ii) Event 'b' = hnRNA processing (in the nucleus): (1) Capping (adding methyl guanosine triphosphate to 5'-end); (2) Tailing/Polyadenylation (adding 200–300 adenylate residues at 3'-end); (3) Splicing (removal of non-coding introns and joining of exons). Needed to protect mRNA from enzymatic degradation, aid ribosome binding/nuclear export, and form a continuous coding sequence.",
    [
      "(a)(i) Test cross: 100% dom = TT; 1:1 = Tt.",
      "(a)(ii) Rare XʰXʰ needs XʰY dad + XᴴXʰ mom; symptom = non-stop bleeding.",
      "OR (b): a=Transcription (nucleus), b=hnRNA capping+tailing+splicing (nucleus), c=Translation (cytoplasm).",
    ],
    "a = Transcription, b = Processing (cap/tail/splice), c = Translation.",
    "b mein hnRNA mature mRNA banta hai: 5' capping, 3' poly-A tailing, aur intron splicing!",
    {
      img: "c12-bio-ch04-q193-gene-expression",
      alt: "Eukaryotic gene expression flowchart from Gene DNA through Primary Transcript and Mature mRNA to Protein labelled a, b and c",
      ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.2 & 4.7.2; OR Ch. 5 Sec. 5.5)",
      kw: ["test cross", "haemophilia", "hnrna processing", "transcription", "translation"],
    }
  ),

  sub(
    194, 5, 2024, "Medium", T_MENDEL, S_INCOMP,
    "(a) Many patterns of inheritance deviate considerably from the pattern of inheritance as explained by Mendel. List any four such inheritance patterns and explain any three with the help of an example each.\nOR\n(b) (i) Construct a transcription unit with a coding strand given below with proper labelling:\n5'-ATGCTGATGCGA-3'\n(ii) When does a coding strand become a template strand?\n(iii) Why does a double-helix DNA molecule transcribe into a single-stranded RNA molecule?",
    "(a) Four non-Mendelian patterns: (1) Incomplete dominance (Snapdragon Rr = Pink), (2) Co-dominance (ABO IᴬIᴮ = AB), (3) Multiple allelism (ABO: Iᴬ, Iᴮ, i), (4) Polygenic inheritance / Pleiotropy / Linkage.\nOR (b)(i) Promoter (5') — Coding strand 5'-ATGCTGATGCGA-3' / Template strand 3'-TACGACTACGCT-5' — Terminator (3'). (ii) If promoter/terminator positions are reversed or another gene uses the opposite strand. (iii) Both strands transcribing would make two complementary RNAs → dsRNA blocking translation & coding two different proteins.",
    ["Pick any 3 non-Mendelian patterns and explain each clearly with an exact textbook example."],
    "(a) Four deviations from Mendelian inheritance: (1) Incomplete dominance, (2) Co-dominance, (3) Multiple allelism, (4) Polygenic inheritance (also Pleiotropy, Linkage).\n• Incomplete dominance: Antirrhinum majus (snapdragon) — RR × rr → F1 pink (Rr), F2 = 1:2:1.\n• Co-dominance: Human AB blood group (IᴬIᴮ) — both A and B antigens expressed equally on RBCs.\n• Multiple allelism: Human ABO gene I exists in 3 alleles (Iᴬ, Iᴮ, i) in the population.\nOR (b)(i) Transcription unit: Promoter at 5'-end of coding strand; Coding strand 5'-ATGCTGATGCGA-3'; Template strand 3'-TACGACTACGCT-5'; Terminator at 3'-end. (ii) Reversing promoter and terminator swaps coding and template strands (or a different gene on the opposite strand). (iii) If both strands acted as templates: (1) two different proteins would arise from one DNA segment, complicating genetic information; (2) complementary RNA strands would hybridise into dsRNA, preventing translation.",
    [
      "(a) List 4: Incomplete dominance, Co-dominance, Multiple allelism, Polygenic (or Linkage/Pleiotropy).",
      "(a) Explain 3 with exact examples.",
      "OR (b): Template = 3'-TACGACTACGCT-5'; explain dsRNA & 2-protein issue.",
    ],
    "4 deviations: Incomp Dom, Co-dom, Multiple alleles, Polygenic/Linkage.",
    "Mendel ke 4 exceptions: Incomplete dominance (pink), Co-dominance (AB), Multiple alleles (ABO), Polygenic/Linkage.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.3–4.4; OR Ch. 5 Sec. 5.5)", kw: ["non-mendelian", "transcription unit"] }
  ),

  sub(
    195, 5, 2024, "Easy", T_MENDEL, S_INCOMP,
    "(a) (i) Compare the pattern of inheritance of flower colour in garden pea plant (violet/white) with snapdragon plant (red/white) on the basis of: (1) F1 phenotypic expression; (2) expected phenotypic and genotypic expression of F2 generation; (3) the conclusion reached.\n(ii) List any two characteristics of pattern of inheritance of human blood group ABO.\nOR\n(b) (i) Draw a schematic, self-explanatory labelled diagram of lac operon in a 'switched on condition'. (ii) Why is regulation of lac operon referred to as negative regulation?",
    "(a)(i) (1) F1: Pea = all violet (Vv); Snapdragon = all pink (Rr). (2) F2: Pea = 3:1 pheno / 1:2:1 geno; Snapdragon = 1:2:1 both. (3) Pea shows complete dominance; Snapdragon shows incomplete dominance.\n(ii) ABO exhibits multiple allelism (3 alleles), co-dominance (IᴬIᴮ), and dominance (Iᴬ/Iᴮ over i).\nOR (b)(ii) Negative regulation because binding of the repressor protein to the operator turns transcription OFF (operon controlled negatively by a repressor).",
    ["Include all 3 numbered comparison criteria for (a)(i)!"],
    "(a)(i) Comparison:\n1. F1 phenotype: Pea (VV×vv) = 100% Violet (Vv); Snapdragon (RR×rr) = 100% Pink (Rr).\n2. F2 ratios: Pea = 3 Violet : 1 White (phenotypic) and 1 VV : 2 Vv : 1 vv (genotypic); Snapdragon = 1 Red : 2 Pink : 1 White (phenotypic) and 1 RR : 2 Rr : 1 rr (genotypic).\n3. Conclusion: Garden pea follows Mendel's Law of Dominance (complete dominance); Snapdragon exhibits Incomplete Dominance (intermediate heterozygote).\n(ii) Characteristics of ABO blood group: (1) Multiple allelism (3 alleles Iᴬ, Iᴮ, i); (2) Co-dominance (IᴬIᴮ expresses both A & B antigens); (3) Complete dominance (Iᴬ, Iᴮ over i).\nOR (b) Lac operon ON: lactose (inducer) inactivates repressor → RNA polymerase transcribes z, y, a → β-galactosidase, permease, transacetylase. Negative regulation: regulated by a repressor protein blocking operator (turns operon OFF).",
    [
      "(1) F1: Violet vs Pink.",
      "(2) F2: 3:1/1:2:1 vs 1:2:1/1:2:1.",
      "(3) Complete vs Incomplete dominance.",
      "(ii) ABO: multiple allelism + co-dominance.",
    ],
    "F1 Violet vs Pink; F2 3:1 vs 1:2:1; ABO = multiple alleles + codom.",
    "Pea complete dominance (3:1), Snapdragon incomplete (1:2:1), lac operon negative = repressor control!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.3; OR Ch. 5 Sec. 5.8)", kw: ["pea vs snapdragon", "abo", "lac operon"] }
  ),

  sub(
    196, 5, 2024, "Easy", T_MENDEL, S_DIHYB,
    "(a) (i) State Mendel's law of independent assortment.\n(ii) Explain this law by taking the example of a cross between two heterozygous parents of pea plants with respect to flower colour and flower position using Punnett Square.\nOR\n(b) Explain Griffith's experiment conducted in search of genetic material and write the conclusion he arrived at. How did Avery, MacLeod and McCarty establish the biochemical nature of the 'Genetic Material' identified by Griffith?",
    "(a)(i) When two pairs of traits are combined in a hybrid, segregation of one pair of characters is independent of the other pair.\n(ii) VvAa × VvAa → gametes (VA, Va, vA, va) × (VA, Va, vA, va) → 16-box Punnett square giving 9 Violet Axial : 3 Violet Terminal : 3 White Axial : 1 White Terminal.\nOR (b) Griffith (1928, S. pneumoniae): S→dies, R→lives, heat-killed S→lives, heat-killed S + live R→dies (transforming principle). Avery-MacLeod-McCarty (1944): Protease & RNase did NOT stop transformation; DNase stopped it → DNA is genetic material.",
    ["Use the exact symbols requested: V/v (violet/white) and A/a (axial/terminal)!"],
    "(a)(i) Law of Independent Assortment: When two pairs of traits are combined in a hybrid, segregation of one pair of characters is independent of the other pair of characters.\n(ii) Cross: VvAa × VvAa (heterozygous violet axial). Gametes: VA, Va, vA, va from each parent. The 4×4 (16-box) Punnett square gives F2 phenotypic ratio:\n• 9 Violet Axial (V_A_)\n• 3 Violet Terminal (V_aa)\n• 3 White Axial (vvA_)\n• 1 White Terminal (vvaa)\nShowing independent assortment of flower colour (3:1) and flower position (3:1).\nOR (b) Griffith (1928) transformed live R-strain Streptococcus pneumoniae into virulent S-strain using heat-killed S-strain in mice ('transforming principle'). Avery, MacLeod & McCarty (1944) purified biochemicals from heat-killed S cells: proteases and RNases did NOT prevent transformation, whereas DNases inhibited it — proving DNA is the transforming genetic material.",
    [
      "(i) Exact NCERT statement of Independent Assortment.",
      "(ii) VvAa × VvAa → 16 boxes → 9 V–A– : 3 V–aa : 3 vvA– : 1 vvaa.",
      "OR (b): Griffith (4 mice injections) + Avery-MacLeod-McCarty (DNase stops transformation).",
    ],
    "VvAa × VvAa → 9:3:3:1; DNase killed transformation → DNA!",
    "VvAa × VvAa ka 16-box Punnett square = 9:3:3:1; OR mein Griffith + DNase proof!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.4; OR Ch. 5 Sec. 5.2)", kw: ["independent assortment", "griffith", "avery"] }
  ),

  sub(
    197, 5, 2024, "Easy", T_MENDEL, S_INCOMP,
    "(a) 'The influence of both the alleles in a heterozygous state is clearly expressed in codominance.' Explain with the help of inheritance of ABO blood group in humans.\nOR\n(b) 'A group of genes are regulated and expressed together as a unit in lac operon.' (i) Explain the mechanism of switching 'on' of the structural genes of lac operon. (ii) 'Regulation of lac operon is referred to be negatively regulated.' Justify giving a reason.",
    "(a) In genotype IᴬIᴮ, both alleles produce their respective sugar polymers (A and B) equally on RBC membranes — yielding blood group AB (complete table of 6 genotypes / 4 phenotypes).\nOR (b)(i) Lactose (inducer) binds repressor → inactivates it → RNA polymerase binds promoter and transcribes z, y, a. (ii) Repressor protein negatively controls/blocks transcription when lactose is absent.",
    ["Tabulate all 6 genotypes of ABO (IᴬIᴬ, Iᴬi, IᴮIᴮ, Iᴮi, IᴬIᴮ, ii) to earn full 5/5 marks!"],
    "(a) Human ABO blood grouping is controlled by gene I (alleles Iᴬ, Iᴮ, i). Iᴬ produces sugar polymer A, Iᴮ produces sugar polymer B, and i produces no sugar on the RBC plasma membrane. When Iᴬ and Iᴮ occur together (IᴬIᴮ), BOTH alleles express equally without blending — placing both A and B antigens on RBCs (blood group AB). Include table: IᴬIᴬ/Iᴬi → A; IᴮIᴮ/Iᴮi → B; IᴬIᴮ → AB (codominance); ii → O.\nOR (b)(i) In presence of lactose (inducer/allolactose), inducer binds repressor protein and inactivates it so it cannot bind the operator; RNA polymerase accesses the promoter and transcribes lac z (β-galactosidase), lac y (permease), and lac a (transacetylase).\n(ii) Referred to as negative regulation because the repressor protein actively turns the operon OFF by binding to the operator in the absence of lactose.",
    [
      "(a) Gene I produces A & B sugar polymers on RBCs; IᴬIᴮ expresses BOTH → codominance.",
      "Include full 6-genotype → 4-phenotype table.",
      "OR (b): Inducer inactivates repressor → ON; repressor shuts operon OFF → negative regulation.",
    ],
    "IᴬIᴮ expresses BOTH sugars → AB (codominance).",
    "ABO ke 6 genotypes table banao aur highlight karo IᴬIᴮ = A aur B dono antigen (codominance)!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.3; OR Ch. 5 Sec. 5.8)", kw: ["codominance", "abo", "lac operon"] }
  ),

  sub(
    198, 5, 2024, "Easy", T_MENDEL, S_DIHYB,
    "(a) Work out a dihybrid cross upto F2 generation between pea plants bearing violet coloured axial flowers and white coloured terminal flowers using Punnett's square. Give their F2 phenotypic ratio. State the Mendel's law of inheritance that was derived from such a cross.\nOR\n(b) Explain the process of transcription in prokaryotes. How is it different from transcription in eukaryotes?",
    "(a) VVAA × vvaa → F1: VvAa (all violet axial). F2 (VvAa × VvAa) → 9 Violet Axial : 3 Violet Terminal : 3 White Axial : 1 White Terminal. Law derived: Law of Independent Assortment.\nOR (b) Prokaryotes: single RNA polymerase (initiation with σ factor, elongation, termination with ρ factor; coupled translation in cytoplasm, no splicing). Eukaryotes: 3 RNA polymerases (I, II, III), nucleus, post-transcriptional capping/tailing/splicing.",
    ["Use exact symbols V/v and A/a and build the 16-box F2 Punnett square."],
    "(a) P: VVAA (violet axial) × vvaa (white terminal) → F1: all VvAa (violet axial). Selfing F1 (VvAa × VvAa): gametes (VA, Va, vA, va) × (VA, Va, vA, va) give 16 boxes → 9 Violet Axial : 3 Violet Terminal : 3 White Axial : 1 White Terminal.\nLaw derived: Law of Independent Assortment (segregation of one pair of characters is independent of the other).\nOR (b) Prokaryotic transcription uses a single RNA polymerase with σ (initiation) and ρ (termination) factors in the cytoplasm (polycistronic, no splicing, coupled with translation). Eukaryotic transcription occurs in the nucleus using RNA Pol I (rRNA), II (hnRNA), and III (tRNA/5S rRNA/snRNA), followed by 5'-capping, 3'-poly-A tailing, and intron splicing.",
    [
      "(a) VVAA × vvaa → F1 VvAa → F2 9:3:3:1 (16 boxes).",
      "Law: Law of Independent Assortment.",
      "OR (b): 1 RNA Pol + σ/ρ + coupled vs 3 RNA Pols + nucleus + splicing/capping/tailing.",
    ],
    "VVAA × vvaa → 9:3:3:1 → Law of Independent Assortment.",
    "Pure violet axial × white terminal → F2 mein 9:3:3:1 → Law of Independent Assortment!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.4; OR Ch. 5 Sec. 5.5)", kw: ["dihybrid cross", "independent assortment", "transcription"] }
  ),

  sub(
    199, 5, 2023, "Easy", T_MENDEL, S_INCOMP,
    "(a) 'It is sometimes observed that the F1 progeny shows a phenotype that resembles both the parents.' Explain this type of inheritance using the example of A, B, O blood groups in human.\nOR\n(b) (i) Explain the process of aminoacylation of tRNA and its role in the process of translation. (ii) How does initiation of the translation process occur in prokaryotes? Explain. (iii) Where are the untranslated regions located on mRNA and why?",
    "(a) Co-dominance — exemplified by blood group AB (IᴬIᴮ), where both alleles express equally producing both A and B sugar polymers on RBC surfaces (include 6-genotype table).\nOR (b)(i) Amino acids activated with ATP and linked to cognate tRNA (charging) → provides energy for peptide bond formation. (ii) Small ribosomal subunit binds mRNA at AUG; initiator tRNA matches AUG; large subunit joins (A/P sites). (iii) UTRs lie at 5'-end (before start codon AUG) and 3'-end (after stop codon) for efficient translation.",
    ["Part (b)(iii): UTRs are at BOTH ends (before start codon AND after stop codon)!"],
    "(a) Phenomenon: Co-dominance — F1 heterozygote expresses BOTH parental alleles equally and independently. Human ABO gene I has alleles Iᴬ, Iᴮ, and i (multiple allelism). Iᴬ produces antigen A, Iᴮ produces antigen B, i produces none. When Iᴬ and Iᴮ are inherited together (IᴬIᴮ), both antigens protrude from the RBC plasma membrane → blood group AB (resembles both parents).\nOR (b)(i) Aminoacylation (charging of tRNA): amino acid is activated using ATP and linked to its cognate tRNA; brings two charged tRNAs close so peptide bond formation is energetically favourable.\n(ii) Prokaryotic translation initiation: small subunit (30S) binds mRNA and recognises start codon AUG → initiator tRNA (fMet-tRNA) pairs with AUG → large subunit (50S) attaches creating P and A sites.\n(iii) UTRs (untranslated regions): located at 5'-end (before AUG) and 3'-end (after stop codon UAA/UAG/UGA); required for efficient translation.",
    [
      "(a) Co-dominance: IᴬIᴮ produces both A & B RBC surface sugars (group AB).",
      "OR (b): charging (ATP→tRNA), 30S+AUG+initiator tRNA+50S, UTRs at 5' & 3' ends.",
    ],
    "F1 matches BOTH parents = Co-dominance (IᴬIᴮ).",
    "Dono parents jaisa F1 = Co-dominance (ABO IᴬIᴮ); UTRs 5' (AUG se pehle) aur 3' (stop ke baad) hote hain.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.3; OR Ch. 5 Sec. 5.7)", kw: ["codominance", "aminoacylation", "utr"] }
  ),

  sub(
    200, 5, 2020, "Easy", T_MENDEL, S_DIHYB,
    "A cross was carried out between two pea plants homozygous dominant for yellow and round seeds with homozygous recessive for the same trait. The F2 progeny of such a cross showed phenotypic ratio of 9:3:3:1.\n(a) State the different laws of Mendel that could be derived from such a cross.\n(b) Write the possible genotypes for the progeny having (i) yellow and wrinkled seeds, (ii) green and round seeds.",
    "(a) Law of Dominance, Law of Segregation, and Law of Independent Assortment.\n(b) (i) Yellow and wrinkled: YYrr and Yyrr. (ii) Green and round: yyRR and yyRr.",
    ["List ALL three Mendel laws for (a), and BOTH genotypes for each recombinant class in (b)!"],
    "Cross: YYRR (Yellow Round) × yyrr (Green Wrinkled) → F1: YyRr → F2: 9:3:3:1.\n(a) Laws derived from a dihybrid cross: (1) Law of Dominance (F1 expresses only dominant traits Y and R); (2) Law of Segregation (alleles Y/y and R/r separate unchanged during gamete formation); (3) Law of Independent Assortment (segregation of seed colour is independent of seed shape).\n(b) Possible recombinant genotypes:\n• (i) Yellow & wrinkled: YYrr (1/16) and Yyrr (2/16).\n• (ii) Green & round: yyRR (1/16) and yyRr (2/16).",
    [
      "(a) Dominance + Segregation + Independent Assortment.",
      "(b)(i) Yellow wrinkled = YYrr, Yyrr.",
      "(b)(ii) Green round = yyRR, yyRr.",
    ],
    "YW = YYrr, Yyrr; GR = yyRR, yyRr; all 3 Mendel laws.",
    "Teeno laws milte hain; yellow wrinkled (YYrr, Yyrr) aur green round (yyRR, yyRr).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.4)", kw: ["dihybrid cross", "mendel laws", "genotypes"] }
  ),

  sub(
    201, 5, 2020, "Easy", T_MENDEL, S_DIHYB,
    "A group of F1 pea plants produce round and yellow seeds. However, when selfed their offsprings provided a 9:3:3:1 phenotypic ratio for seed shape and colour, with some seeds being wrinkled and green and others wrinkled and yellow.\n(a) With the help of a Punnett square explain F2 generation, their phenotypes, genotypes and their given phenotypic ratios of F2-population.\n(b) State Mendel's law that can be deduced only from such a cross.",
    "(a) Selfing RrYy × RrYy → 16-box Punnett square: 9 Round Yellow (RRYY, 2RRYy, 2RrYY, 4RrYy) : 3 Round Green (RRyy, 2Rryy) : 3 Wrinkled Yellow (rrYY, 2rrYy) : 1 Wrinkled Green (rryy); genotypic ratio 1:2:1:2:4:2:1:2:1.\n(b) Law of Independent Assortment (deduced ONLY from a dihybrid cross).",
    ["State exact 9-class genotypic ratio 1:2:1:2:4:2:1:2:1!"],
    "(a) F1 (RrYy) × F1 (RrYy) yields gametes RY, Ry, rY, ry from each parent. Across the 16 Punnett boxes:\n• Round Yellow (9/16): 1 RRYY, 2 RRYy, 2 RrYY, 4 RrYy\n• Round Green (3/16): 1 RRyy, 2 Rryy\n• Wrinkled Yellow (3/16): 1 rrYY, 2 rrYy\n• Wrinkled Green (1/16): 1 rryy\nGenotypic ratio = 1:2:1:2:4:2:1:2:1 (9 distinct genotypes). Phenotypic ratio = 9:3:3:1.\n(b) Law deduced exclusively from a dihybrid cross: Law of Independent Assortment.",
    [
      "(a) RrYy × RrYy → 16 boxes → 4 phenotypes (9:3:3:1) & 9 genotypes (1:2:1:2:4:2:1:2:1).",
      "(b) Law of Independent Assortment.",
    ],
    "9 geno (1:2:1:2:4:2:1:2:1), 4 pheno (9:3:3:1) → Independent Assortment.",
    "Dihybrid se hi sirf Law of Independent Assortment deduce hota hai!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.4)", kw: ["dihybrid punnett", "independent assortment"] }
  ),

  sub(
    202, 5, 2020, "Easy", T_MENDEL, S_DIHYB,
    "How do certain phenotypes appear in F2 populations when none of the parents originally exhibited them in a dihybrid cross conducted by G. Mendel in pea plants. Explain. Prepare Punnett's square to substantiate your answer.",
    "Non-parental (recombinant) phenotypes (Round Green & Wrinkled Yellow) arise because the two gene pairs assort independently during gamete formation (Law of Independent Assortment), creating new gametes (Ry, rY) alongside parental (RY, ry). Show YYRR × yyrr → YyRr → 16-box F2 (9:3:3:1).",
    ["Highlight the recombinant gametes Ry and rY generated by F1 (RrYy)!"],
    "In Mendel's dihybrid cross (RRYY × rryy → F1 RrYy), seed shape (R/r) and seed colour (Y/y) assort independently during meiosis I. Thus F1 plants produce not only parental gametes (RY, ry) but also TWO NEW recombinant gametes (Ry, rY). Fertilisation combines these to produce two novel non-parental phenotypes absent in the original P generation: Round Green (3/16: RRyy, Rryy) and Wrinkled Yellow (3/16: rrYY, rrYy) inside the 9:3:3:1 F2 Punnett square.",
    [
      "F1 (RrYy) generates 4 gametes equally: RY, ry (parental) + Ry, rY (recombinant).",
      "16-box Punnett square yields 9 Round Yellow : 3 Round Green (new) : 3 Wrinkled Yellow (new) : 1 Wrinkled Green.",
      "Mechanism: Law of Independent Assortment.",
    ],
    "New gametes (Ry, rY) → 2 new phenotypes (3+3 = 6/16).",
    "Independent assortment se naye gametes (Ry, rY) bante hain — isliye 3/16 Round Green aur 3/16 Wrinkled Yellow dikhte hain!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.4)", kw: ["recombinant phenotypes", "independent assortment"] }
  ),

  sub(
    203, 5, 2020, "Medium", T_CHROM, S_LINKAGE,
    "(a) Why did T.H. Morgan select Drosophila melanogaster for his experiments?\n(b) How did he disprove Mendelian dihybrid F2 phenotypic ratio of 9:3:3:1? Explain giving reasons.",
    "(a) Simple lab medium, ~2-week life cycle, huge progeny per mating, clear sex dimorphism, visible variations.\n(b) Crossing X-linked traits in Drosophila gave heavily skewed parental ratios instead of 9:3:3:1: Cross A (yellow, white) = 98.7% parental : 1.3% recombinant (tight linkage); Cross B (white, miniature) = 62.8% parental : 37.2% recombinant (loose linkage), because genes on the SAME chromosome fail to assort independently.",
    ["Give exact NCERT percentages (98.7/1.3 and 62.8/37.2) for both Cross A and Cross B!"],
    "(a) Reasons Morgan chose Drosophila: grown easily on simple synthetic medium; completes life cycle in ~2 weeks; single mating produces large numbers of progeny; clear male/female differentiation; many hereditary variations visible under low-power microscopy.\n(b) Disproving 9:3:3:1: Morgan performed dihybrid crosses with sex-linked genes on the X chromosome. Instead of assorting independently into 9:3:3:1, genes located on the same chromosome stayed linked together:\n• Cross A (yellow body 'y' × white eye 'w'): F2 = 98.7% parental, 1.3% recombinant (tight linkage — very close genes).\n• Cross B (white eye 'w' × miniature wing 'm'): F2 = 62.8% parental, 37.2% recombinant (loose linkage — farther apart).",
    [
      "(a) 5 NCERT reasons for Drosophila.",
      "(b) Cross A (y, w): 98.7% parental : 1.3% recombinant.",
      "(b) Cross B (w, m): 62.8% parental : 37.2% recombinant.",
      "Reason: Linkage on the same X chromosome prevents independent assortment.",
    ],
    "Cross A: 98.7/1.3 (tight); Cross B: 62.8/37.2 (loose) ≠ 9:3:3:1.",
    "Drosophila ke y–w mein 1.3% aur w–m mein 37.2% recombinants mile — 9:3:3:1 disprove ho gaya!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.4, Fig. 4.11)", kw: ["morgan", "drosophila", "linkage"] }
  ),

  sub(
    204, 5, 2019, "Easy", T_MENDEL, S_DIHYB,
    "Mendel crossed a homozygous pea plant having yellow and round seeds with another pea plant bearing green and wrinkled seeds. He found that in some of the F2 population new combination of parental characters were observed. How will you explain the appearance of a new combination of parental characters in F2-offsprings? Support your answer with the help of Punnett square.\nOR\nDescribe S.L. Miller's experiment. Comment on the observations he made and his contribution towards the origin of life on Earth.",
    "Independent assortment of Y/y and R/r yields recombinant gametes (Yr, yR) → new phenotypes: Yellow Wrinkled (3/16) and Green Round (3/16) alongside parental 9:1 in the 16-box Punnett square (9:3:3:1).\nOR: Miller (1953) sparked CH₄, H₂, NH₃ + water vapour at 800°C in a closed flask → formed amino acids (alanine, glycine, aspartic acid), experimentally validating Oparin–Haldane chemical evolution.",
    ["Draw the 16-box Punnett square highlighting the 3+3 non-parental classes."],
    "P: YYRR (Yellow Round) × yyrr (Green Wrinkled) → F1: YyRr (Yellow Round). During meiosis in F1, seed colour (Y/y) and seed shape (R/r) assort independently, producing 4 gametes equally (YR, Yr, yR, yr). Combining these in a 16-box Punnett square produces 9 Yellow Round (parental) : 3 Yellow Wrinkled (NEW) : 3 Green Round (NEW) : 1 Green Wrinkled (parental). Thus Law of Independent Assortment accounts for the new combinations.\nOR: S.L. Miller (1953) recreated primitive Earth conditions in a spark-discharge apparatus containing CH₄, NH₃, H₂ (2:1:2) and water vapour at 800°C. After a week he detected amino acids (and related organic compounds), proving abiogenic chemical evolution (Oparin–Haldane theory).",
    [
      "P: YYRR × yyrr → F1: YyRr.",
      "4 gametes: YR, Yr, yR, yr → 16-box Punnett square.",
      "New combos: 3 Yellow Wrinkled + 3 Green Round (Independent assortment).",
    ],
    "Independent assortment → Yr & yR gametes → 3+3 new combos.",
    "Yr aur yR recombinant gametes se 3 Yellow Wrinkled aur 3 Green Round naye combinations aate hain.",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.4; OR Ch. 6 Sec. 6.1)", kw: ["independent assortment", "miller experiment"] }
  ),

  sub(
    205, 5, 2019, "Easy", T_MENDEL, S_DIHYB,
    "(a) Work out a cross upto F2-generation between true breeding tall pea plants bearing violet flowers and dwarf pea plants bearing white flowers.\n(b) Explain Mendel's laws of segregation and independent assortment on the basis of the cross.\nOR\nAnswer based on S.L. Miller's 1953 experiment: (a) Name the gases present in the closed flask. (b) Why was the flask fitted with electrodes? (c) Write the observation he made. (d) State the significance.",
    "(a) TTVV × ttvv → F1: TtVv (all tall violet) → F2 (16-box Punnett): 9 Tall Violet : 3 Tall White : 3 Dwarf Violet : 1 Dwarf White.\n(b) Segregation: alleles T/t and V/v separate cleanly into gametes without blending. Independent assortment: height pair (3:1) and colour pair (3:1) assort independently → 9:3:3:1.\nOR: (a) CH₄, H₂, NH₃, water vapour (H₂O). (b) Electric discharge simulating lightning. (c) Formation of amino acids. (d) Supported chemical evolution / abiogenesis of organic molecules.",
    ["Use exact symbols T/t and V/v."],
    "(a) P: TTVV (tall violet) × ttvv (dwarf white) → F1: all TtVv (tall violet). F1 gametes: TV, Tv, tV, tv. Selfing F1 yields 16-box F2: 9 Tall Violet (T_V_) : 3 Tall White (T_vv) : 3 Dwarf Violet (ttV_) : 1 Dwarf White (ttvv).\n(b) Law of Segregation: each allele pair (T/t and V/v) separates unchanged during meiosis so gametes receive only one allele of each gene. Law of Independent Assortment: inheritance of plant height is completely independent of flower colour, yielding both parental and recombinant phenotypes (9:3:3:1).\nOR: Miller (1953): (a) CH₄, H₂, NH₃, water vapour at 800°C; (b) electrodes discharged sparks simulating primitive lightning; (c) amino acids formed; (d) experimentally supported Oparin–Haldane chemical evolution.",
    [
      "(a) TTVV × ttvv → F1 TtVv → F2 9:3:3:1.",
      "(b) Segregation (alleles separate unblended) + Independent assortment (height independent of colour).",
      "OR: CH₄, H₂, NH₃, H₂O + lightning spark → amino acids.",
    ],
    "TTVV × ttvv → 9:3:3:1 (Tall Violet / White, Dwarf Violet / White).",
    "9 Tall Violet : 3 Tall White : 3 Dwarf Violet : 1 Dwarf White — Segregation + Independent Assortment!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.4; OR Ch. 6 Sec. 6.1)", kw: ["dihybrid cross", "miller 1953"] }
  ),

  sub(
    206, 5, 2019, "Medium", T_DIS, S_MEND_D,
    "A normal couple has a colour-blind child, whereas a child suffering from thalassemia is born to normal parents. Compare the pattern of inheritance of these two traits in the said cases. State the reasons how is it possible.\nOR\n(a) State the reasons for which Hershey and Chase carried out their experiments. (b) (i) Name the different radioactive isotopes they used, and explain how they used them. (ii) Why did they need to agitate and spin their culture? (iii) Write their observations and conclusions.",
    "Colour blindness (X-linked recessive): normal father (XY) × carrier mother (XᶜX) → affected child is always a SON (XᶜY, 25%); criss-cross male-biased.\nThalassemia (autosomal recessive): BOTH parents are carriers (Aa × Aa) → affected child (aa, 25%) can be son OR daughter equally.\nOR: Hershey–Chase (1952) proved DNA (not protein) is genetic material using ³²P (DNA) and ³⁵S (protein coat) in T2 bacteriophages; blending detached coats, centrifugation pelleted bacteria → ³²P in pellet, ³⁵S in supernatant.",
    ["Compare BOTH crosses (XY × XᶜX vs Aa × Aa) and sex of affected child!"],
    "Comparison:\n1. Colour blindness (X-linked recessive): Father is normal (XY); mother MUST be a heterozygous carrier (XᶜX). Cross XY × XᶜX → 25% XᶜY (colour-blind son). Only a son can inherit the disorder (criss-cross pattern; single mutant X suffices in males).\n2. Thalassemia (autosomal recessive, chr 11/16): BOTH normal parents must be heterozygous carriers (Aa × Aa). Cross Aa × Aa → 25% aa (thalassemic child), affecting sons and daughters equally.\nOR: Hershey–Chase (1952) aimed to unequivocally establish whether DNA or protein is the genetic material. Grew T2 phages in ³²P (labels DNA) and ³⁵S (labels protein coat). Agitated (blending) to strip viral coats off E. coli, then centrifuged: ³⁵S stayed in supernatant (protein did not enter bacteria), ³²P entered the bacterial pellet → DNA is the genetic material.",
    [
      "Colour blindness: X-linked recessive, XY × XᶜX → only SON (XᶜY) affected.",
      "Thalassemia: Autosomal recessive, Aa × Aa → SON or DAUGHTER (aa) equally.",
      "OR: Hershey–Chase: ³²P (pellet/DNA) vs ³⁵S (supernatant/protein).",
    ],
    "Colour blindness: 1 carrier parent (♂ child); Thalassemia: 2 carrier parents (♂/♀ child).",
    "Colour blindness mein sirf maa carrier (beta affected); Thalassemia mein dono parents carrier (beta ya beti)!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.2; OR Ch. 5 Sec. 5.2)", kw: ["colour blindness", "thalassemia", "hershey chase"] }
  ),

  sub(
    207, 5, 2019, "Easy", T_MENDEL, S_MONO,
    "(a) How would you find out whether a given tall garden pea plant is homozygous or heterozygous? Substantiate your answer with the help of Punnett squares.\n(b) Given below are the F2-phenotypic ratios of two independently carried monohybrid crosses: (i) 1 : 2 : 1, (ii) 3 : 1. Mention what does each ratio suggest.\nOR\n(a) Why did Hershey and Chase use radioactive ³²P and ³⁵S in their experiments? Explain. (b) Following the experiments conducted by them, write what conclusion did they arrive at and how.",
    "(a) Test cross with homozygous recessive dwarf (tt): TT×tt → 100% tall (homozygous); Tt×tt → 1:1 tall : dwarf (heterozygous).\n(b) (i) 1:2:1 F2 phenotypic ratio suggests INCOMPLETE DOMINANCE (e.g. Snapdragon). (ii) 3:1 F2 phenotypic ratio suggests COMPLETE DOMINANCE (e.g. Garden pea).\nOR: ³²P selectively labels DNA (contains P, no S); ³⁵S selectively labels protein (contains S, no P). After infection, blending, and centrifugation, ³²P entered bacteria while ³⁵S stayed in supernatant → DNA is the genetic material.",
    ["Match 1:2:1 phenotypic ratio to incomplete dominance (NOT just genotypic ratio!)."],
    "(a) Test cross the tall plant with a homozygous recessive dwarf plant (tt):\n• Case 1 (TT × tt): Punnett square gives 100% Tt (all tall) ⇒ plant is homozygous dominant (TT).\n• Case 2 (Tt × tt): Punnett square gives 50% Tt (tall) : 50% tt (dwarf) (1:1) ⇒ plant is heterozygous (Tt).\n(b) (i) 1:2:1 F2 phenotypic ratio → Incomplete dominance (e.g. Antirrhinum majus: 1 Red : 2 Pink : 1 White). (ii) 3:1 F2 phenotypic ratio → Complete dominance (Mendelian monohybrid, e.g. pea 3 Tall : 1 Dwarf).\nOR: Hershey–Chase chose ³²P (present in DNA, absent in protein) and ³⁵S (present in protein amino acids Cys/Met, absent in DNA). Finding ³²P inside bacterial cells (pellet) and ³⁵S outside (supernatant) proved DNA is the genetic material.",
    [
      "(a) Test cross × tt: all tall = TT; 1:1 = Tt.",
      "(b)(i) 1:2:1 = Incomplete dominance; (ii) 3:1 = Complete dominance.",
      "OR: ³²P labels DNA; ³⁵S labels protein → ³²P in pellet proves DNA.",
    ],
    "F2 pheno 1:2:1 = Incomplete dominance; 3:1 = Complete dominance.",
    "F2 phenotypic 1:2:1 matlab Incomplete dominance; 3:1 matlab Complete dominance!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.2–4.1.3; OR Ch. 5 Sec. 5.2)", kw: ["test cross", "1:2:1", "3:1", "hershey chase"] }
  ),

  sub(
    208, 5, 2019, "Easy", T_MENDEL, S_INCOMP,
    "(a) Work out the crosses so as to obtain the phenotypic ratios given below: (i) 1 : 2 : 1 (in F2 generation), (ii) 3 : 1 (in F2 generation), (iii) 1 : 1 (in F1 generation).\n(b) Differentiate between pleiotropy and polygenic inheritance patterns.\nOR\n(a) Describe the process of amino acylation. (b) 'Process of transcription and translation are coupled in prokaryotes, but not in eukaryotes.' Explain.",
    "(a)(i) Snapdragon RR×rr → Rr → self → F2 1 Red : 2 Pink : 1 White (1:2:1). (ii) Pea TT×tt → Tt → self → F2 3 Tall : 1 Dwarf (3:1). (iii) Monohybrid test cross Tt×tt → 1 Tall : 1 Dwarf (1:1).\n(b) Pleiotropy: 1 gene controls multiple traits (e.g. PKU). Polygenic: 3+ genes additively control 1 quantitative trait (e.g. human skin colour).\nOR: Aminoacylation = ATP-driven activation & tRNA charging. Coupled in prokaryotes because no nuclear membrane separates transcription & translation; separated in eukaryotes by nuclear envelope + splicing.",
    ["Draw all three Punnett crosses cleanly under (a)."],
    "(a)(i) Incomplete dominance (Snapdragon): RR (red) × rr (white) → F1 Rr (pink) → self Rr × Rr → F2: 1 RR (Red) : 2 Rr (Pink) : 1 rr (White) = 1:2:1.\n(ii) Complete dominance (Pea): TT (tall) × tt (dwarf) → F1 Tt (tall) → self Tt × Tt → F2: 3 tall (1 TT, 2 Tt) : 1 dwarf (tt) = 3:1.\n(iii) Test cross (Pea): Tt (tall) × tt (dwarf) → F1: 1 Tt (tall) : 1 tt (dwarf) = 1:1.\n(b) Pleiotropy (single gene → multiple traits, e.g. PKU/starch synthesis) vs Polygenic inheritance (multiple additive genes → single quantitative trait, e.g. human skin colour/height).\nOR: (a) Amino acid + ATP + tRNA → aminoacyl-tRNA (provides energy for peptide bond). (b) Prokaryotes lack a nucleus and mRNA requires no processing, so ribosomes begin translating nascent mRNA while transcription is still running; eukaryotes compartmentalise transcription (nucleus + splicing) from translation (cytoplasm).",
    [
      "(i) Rr×Rr (snapdragon) → 1:2:1.",
      "(ii) Tt×Tt (pea) → 3:1.",
      "(iii) Tt×tt (test cross) → 1:1.",
      "(b) Pleiotropy (1→many) vs Polygenic (many→1).",
    ],
    "1:2:1 = Snapdragon; 3:1 = Pea F2; 1:1 = Test cross.",
    "1:2:1 = Snapdragon; 3:1 = Pea F2; 1:1 = Test cross; Pleiotropy (1→many) vs Polygenic (many→1).",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1–4.3; OR Ch. 5 Sec. 5.5, 5.7)", kw: ["ratios", "pleiotropy", "polygenic"] }
  ),

  sub(
    209, 5, 2017, "Easy", T_MENDEL, S_DIHYB,
    "State and explain the 'law of independent assortment' in a typical Mendelian dihybrid cross.\nOR\n(a) How do the observations made during moth collection in pre- and post-industrialized era in England support evolution by Natural Selection? (b) Explain the phenomenon well represented by Darwin's finches other than natural selection.",
    "Law of Independent Assortment: when two pairs of traits are combined in a hybrid, segregation of one pair of characters is independent of the other. Cross YYRR × yyrr → F1 YyRr → F2 16-box Punnett square (9:3:3:1: 9 Yellow Round, 3 Yellow Wrinkled, 3 Green Round, 1 Green Wrinkled).\nOR: (a) Industrial melanism in Biston betularia (lichen-covered light bark favoured white-winged moths pre-1850; soot-darkened trees favoured dark/melanic moths post-1920 — natural selection, neither wiped out). (b) Adaptive radiation.",
    ["State exact law + show 4 gametes + 16-box Punnett square + 9:3:3:1 ratio."],
    "Statement: 'When two pairs of traits are combined in a hybrid, segregation of one pair of characters is independent of the other pair of characters.'\nExplanation: Cross homozygous Yellow Round (YYRR) with Green Wrinkled (yyrr) → F1: all YyRr (Yellow Round). On selfing YyRr, meiosis produces 4 equal gametes (YR, Yr, yR, yr). Across 16 Punnett boxes, F2 shows 9 Yellow Round : 3 Yellow Wrinkled : 3 Green Round : 1 Green Wrinkled — proving colour (3:1) and shape (3:1) assort independently.\nOR: (a) Pre-industrial England: light lichen-covered trees camouflaged white-winged moths while predators spotted dark ones. Post-industrial soot darkened trunks, flipping advantage to melanic moths — directional natural selection. (b) Adaptive radiation (evolution of diverse beak shapes from a common ancestral finch in Galápagos).",
    [
      "State Law of Independent Assortment verbatim.",
      "Cross YYRR × yyrr → F1 YyRr → 4 gametes → 16-box F2 (9:3:3:1).",
      "OR: Industrial melanism + adaptive radiation (Darwin's finches).",
    ],
    "YYRR × yyrr → 9:3:3:1 → Independent assortment.",
    "Colour (3:1) aur shape (3:1) independently assort hote hain → 9:3:3:1!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.4; OR Ch. 6 Sec. 6.3–6.4)", kw: ["independent assortment", "industrial melanism", "darwin finches"] }
  ),

  sub(
    210, 5, 2017, "Medium", T_CHROM, S_LINKAGE,
    "Describe the dihybrid cross carried on Drosophila melanogaster by Morgan and his group. How did they explain linkage, recombination and gene mapping on the basis of their observations?\nOR\nDescribe the interaction of tRNA, mRNA and ribosomes during the events of translation.",
    "Morgan's X-linked dihybrid crosses in Drosophila: Cross A (yellow body 'y', white eye 'w') → 98.7% parental, 1.3% recombinant (tight linkage); Cross B (white eye 'w', miniature wing 'm') → 62.8% parental, 37.2% recombinant (loose linkage). Sturtevant used recombination % as map distance (1% = 1 cM) to map genes on chromosomes.\nOR: Initiation (small subunit + AUG + initiator tRNA + large subunit), Elongation (charged tRNA at A site, peptide bond via 23S rRNA ribozyme, translocation), Termination (release factor at stop codon).",
    ["Include Sturtevant's gene mapping alongside linkage and recombination!"],
    "Morgan's Drosophila experiments (sex-linked X-chromosome genes):\n• Cross A (yellow, white × wild type): F2 yielded 98.7% parental and only 1.3% recombinant — tight linkage.\n• Cross B (white, miniature × wild type): F2 yielded 62.8% parental and 37.2% recombinant — loose linkage.\nConcepts derived:\n1. Linkage: physical association of genes on the same chromosome causing parental types to exceed Mendelian expectations.\n2. Recombination: generation of non-parental gene combinations via crossing over.\n3. Gene mapping (Alfred Sturtevant): used recombination frequency between gene pairs on the same chromosome as a measure of distance between them to map linear gene positions.\nOR: Translation: mRNA brings codon code; ribosomes (small + large subunit with P & A sites, 23S rRNA peptidyl transferase) hold mRNA; charged tRNAs decode codons sequentially by anticodon–codon pairing, building a polypeptide until stop codon (UAA/UAG/UGA) binds release factor.",
    [
      "Cross A (y, w): 98.7% parental / 1.3% recombinant (tight).",
      "Cross B (w, m): 62.8% parental / 37.2% recombinant (loose).",
      "Sturtevant: % recombination = map distance on chromosome.",
    ],
    "y–w: 1.3% (tight); w–m: 37.2% (loose); Sturtevant = gene mapping.",
    "Linkage (paas ke genes), Recombination (naye combos), aur Sturtevant ki gene mapping (% = distance)!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.4; OR Ch. 5 Sec. 5.7)", kw: ["morgan", "linkage", "recombination", "gene mapping"] }
  ),

  sub(
    211, 5, 2017, "Easy", T_POLY, S_POLY_S,
    "(a) Explain Polygenic inheritance and Multiple allelism with the help of suitable examples.\n(b) 'Phenylketonuria is a good example that explains Pleiotropy.' Justify.\nOR\n(a) What is an operon? (b) Explain how a polycistronic structural gene is regulated by a common promoter and a combination of regulatory genes in a lac-operon.",
    "(a) Polygenic inheritance: 3+ genes additively control one continuous trait (human skin colour: A, B, C — AABBCC darkest, aabbcc lightest). Multiple allelism: >2 alleles of a single gene in population (ABO gene I: Iᴬ, Iᴮ, i).\n(b) PKU: mutation in ONE gene (phenylalanine hydroxylase) causes multiple effects — mental retardation, reduced hair & skin pigmentation, phenylpyruvic acid in urine → pleiotropy.\nOR: Operon = polycistronic structural gene regulated by common promoter & regulatory genes (lac operon: i, p, o, z, y, a — ON with lactose, OFF without lactose).",
    ["Clearly list PKU's multiple phenotypic symptoms stemming from ONE mutated gene!"],
    "(a) Polygenic inheritance: traits governed by three or more genes acting additively (with environmental influence) producing a continuous spectrum — e.g. human skin colour (A, B, C: AABBCC darkest, AaBbCc intermediate, aabbcc lightest). Multiple allelism: presence of more than two allelic forms of a single gene within a population — e.g. human ABO blood group gene I (Iᴬ, Iᴮ, i).\n(b) Phenylketonuria (PKU) exemplifies pleiotropy because mutation in a SINGLE gene coding for the enzyme phenylalanine hydroxylase blocks conversion of phenylalanine to tyrosine, accumulating phenylpyruvic acid and causing MULTIPLE symptoms: (1) mental retardation, (2) reduction in hair and skin pigmentation, (3) excretion of phenylpyruvic acid in urine.\nOR: Operon is a unit of transcriptionally co-regulated polycistronic structural genes (z, y, a) under a common promoter (p), operator (o), and repressor gene (i) — switched OFF by repressor binding operator, ON when lactose inactivates repressor.",
    [
      "(a) Polygenic = skin colour (A,B,C); Multiple allelism = ABO (Iᴬ, Iᴮ, i).",
      "(b) PKU: 1 mutated gene (PAH) → mental retardation + low pigment + urinary acid → Pleiotropy.",
    ],
    "PKU = 1 enzyme gene → 3+ symptoms (Pleiotropy).",
    "PKU mein ek gene (phenylalanine hydroxylase) kharab hone se mental retardation + kam pigment + urine acid — Pleiotropy!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.3, 4.2, 4.3; OR Ch. 5 Sec. 5.8)", kw: ["polygenic", "multiple allelism", "pku", "pleiotropy"] }
  ),

  sub(
    212, 5, 2017, "Easy", T_MENDEL, S_MONO,
    "(a) A pea plant bearing axial flowers is crossed with a pea plant bearing terminal flowers. The cross is carried out to find the genotype of the pea plant bearing axial flowers. Work out the cross to show the conclusions you arrive at.\n(b) State the Mendel's law of inheritance that is universally acceptable.\nOR\n(a) Absence of lactose in the culture medium affects the expression of a lac-operon in E. coli. Why and how? Explain. (b) Write any two ways in which the gene expression is regulated in eukaryotes.",
    "(a) Test cross (axial × terminal aa): Case 1 AA × aa → 100% axial (Aa) ⇒ homozygous (AA). Case 2 Aa × aa → 50% axial (Aa) : 50% terminal (aa) ⇒ heterozygous (Aa).\n(b) Law of Segregation (universally accepted with NO exceptions!).\nOR: (a) Without lactose, active repressor binds operator → blocks RNA polymerase → operon OFF. (b) Eukaryotic regulation at transcriptional, processing (splicing), mRNA transport, or translational levels.",
    ["Remember: Law of Segregation is the ONLY Mendel law without any exception!"],
    "(a) This is a monohybrid test cross using axial (A) dominant over terminal (a):\n• Case 1 (AA × aa): all offspring Aa → 100% axial flowers ⇒ axial parent is homozygous dominant (AA).\n• Case 2 (Aa × aa): 50% Aa (axial) : 50% aa (terminal) (1:1 ratio) ⇒ axial parent is heterozygous (Aa).\n(b) Universally acceptable law: Law of Segregation — alleles of a gene always separate cleanly without blending during gamete formation (has zero exceptions, unlike dominance and independent assortment).\nOR: (a) Absent lactose, i-gene repressor stays active and binds operator, preventing RNA polymerase from transcribing z, y, a (operon OFF). (b) Eukaryotes regulate gene expression at (1) transcriptional level (primary transcript formation), (2) processing/splicing level, (3) transport from nucleus to cytoplasm, and (4) translational level.",
    [
      "(a) AA×aa → 100% axial; Aa×aa → 1:1 axial : terminal.",
      "(b) Law of Segregation (universal, no exceptions).",
      "OR: No lactose → repressor blocks operator (OFF); 4 eukaryotic regulation levels.",
    ],
    "Universal Mendel law (no exceptions) = Law of Segregation.",
    "Sabse universal law = Law of Segregation (koi exception nahi hai)!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.2; OR Ch. 5 Sec. 5.8)", kw: ["test cross", "law of segregation", "lac operon"] }
  ),

  sub(
    213, 5, 2016, "Easy", T_MENDEL, S_DIHYB,
    "Give a genetic explanation for the following cross. When a tall pea plant with round seeds was crossed with a dwarf pea plant with wrinkled seeds then all the individuals of F1-populations were tall with round seeds. However selfing among F1-population led to a 9 : 3 : 3 : 1 phenotypic ratio.\nOR\n(a) Describe the series of experiments of F. Griffith. Comment on the significance of the results obtained. (b) State the contribution of MacLeod, McCarty and Avery.",
    "TTRR (tall round) × ttrr (dwarf wrinkled) → F1 TtRr (all tall round — Law of Dominance). Selfing TtRr × TtRr yields 4 gametes (TR, Tr, tR, tr) → 16-box Punnett square: 9 Tall Round : 3 Tall Wrinkled : 3 Dwarf Round : 1 Dwarf Wrinkled (Laws of Segregation & Independent Assortment).\nOR: Griffith (1928) transforming principle in S. pneumoniae; Avery-MacLeod-McCarty (1944) proved via DNase that DNA is the transforming substance.",
    ["Use exact T/t (height) and R/r (seed shape) symbols."],
    "P: TTRR (tall round) × ttrr (dwarf wrinkled) → F1: 100% TtRr (all tall round, showing tall dominates dwarf and round dominates wrinkled — Law of Dominance).\nSelfing F1 (TtRr × TtRr): alleles T/t and R/r segregate independently into 4 equal gametes (TR, Tr, tR, tr). Across the 16-box Punnett square: 9 Tall Round (T_R_) : 3 Tall Wrinkled (T_rr) : 3 Dwarf Round (ttR_) : 1 Dwarf Wrinkled (ttrr) — proving Law of Segregation and Law of Independent Assortment.\nOR: Griffith (1928) injected mice with S, R, heat-killed S, and heat-killed S + live R → live S recovered (transforming principle). Avery, MacLeod & McCarty (1944) used proteases, RNases, and DNases — only DNase blocked transformation, establishing DNA as the genetic material.",
    [
      "P: TTRR × ttrr → F1: TtRr (tall round).",
      "Self F1 → 4 gametes → 16-box F2 (9:3:3:1).",
      "Laws: Dominance, Segregation & Independent Assortment.",
    ],
    "TTRR × ttrr → F2 9:3:3:1 (Tall Round/Wrinkled, Dwarf Round/Wrinkled).",
    "TtRr × TtRr ka 16-box square → 9 Tall Round : 3 Tall Wrinkled : 3 Dwarf Round : 1 Dwarf Wrinkled!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.4; OR Ch. 5 Sec. 5.2)", kw: ["dihybrid cross", "griffith", "avery"] }
  ),

  sub(
    214, 5, 2016, "Easy", T_POLY, S_POLY_S,
    "(a) What is polygenic inheritance? Explain with the help of a suitable example.\n(b) How are pleiotropy and Mendelian pattern of inheritance different from polygenic pattern of inheritance?\nOR\n(a) Name the stage in the cell cycle where DNA replication occurs. (b) Explain the mechanism of DNA replication. Highlight the role of enzymes in the process. (c) Why is DNA replication said to be semiconservative?",
    "(a) Polygenic inheritance: trait controlled by ≥3 genes additively (human skin colour: A, B, C — AABBCC darkest, AaBbCc intermediate, aabbcc lightest).\n(b) Mendelian: 1 gene controls 1 discrete trait (3:1). Pleiotropy: 1 gene controls MULTIPLE traits (PKU). Polygenic: ≥3 genes additively control 1 CONTINUOUS quantitative trait.\nOR: (a) S-phase of interphase. (b) Helicase unwinds; DNA-dependent DNA polymerase (5'→3') synthesises continuous leading & discontinuous lagging strands; DNA ligase joins Okazaki fragments. (c) Each daughter duplex keeps 1 parental strand + 1 new strand.",
    ["Distinguish all three cleanly by gene-to-trait cardinality (1:1 vs 1:many vs many:1)!"],
    "(a) Polygenic inheritance: a quantitative character controlled by three or more genes acting additively (plus environmental effect) — e.g. human skin colour (A, B, C). Dominant alleles add melanin equally: AABBCC (darkest), AaBbCc (intermediate), aabbcc (lightest).\n(b) Differences:\n• Mendelian inheritance: 1 gene → 1 discrete contrasting trait (e.g. tall vs dwarf pea; no intermediates).\n• Pleiotropy: 1 gene → multiple distinct traits (e.g. PKU gene causes mental retardation & low pigmentation).\n• Polygenic inheritance: many genes (≥3) → 1 continuous quantitative trait (e.g. skin colour/height).\nOR: (a) S-phase. (b) Enzymes: helicase (unwinding), DNA-dependent DNA polymerase (5'→3' synthesis; continuous on 3'→5' template, Okazaki fragments on 5'→3' template), DNA ligase (joins fragments). (c) Semiconservative because each daughter DNA molecule retains one old parental strand and one newly synthesised strand.",
    [
      "(a) Polygenic = skin colour (A, B, C; continuous spectrum).",
      "(b) 1→1 (Mendelian) vs 1→many (Pleiotropy) vs many→1 (Polygenic).",
      "OR: S-phase; helicase + DNA Pol + ligase; 1 old + 1 new strand.",
    ],
    "1→1 Mendelian | 1→many Pleiotropy | many→1 Polygenic.",
    "Mendelian (1:1), Pleiotropy (1:many), Polygenic (many:1) — ek line mein teeno clear!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.2–4.3; OR Ch. 5 Sec. 5.4)", kw: ["polygenic", "pleiotropy", "dna replication"] }
  ),

  sub(
    215, 5, 2015, "Easy", T_MENDEL, S_INCOMP,
    "Explain the genetic basis of blood grouping in human population.\nOR\nHow did Hershey and Chase establish that DNA is transferred from virus to bacteria?",
    "Gene I (3 alleles: Iᴬ, Iᴮ, i) controls sugar polymers protruding from RBC membranes — demonstrates multiple allelism, dominance (Iᴬ/Iᴮ over i), and co-dominance (IᴬIᴮ = AB), producing 6 genotypes and 4 phenotypes (A, B, AB, O).\nOR: Hershey–Chase (1952) labelled T2 phages with ³²P (DNA) or ³⁵S (protein), blended off coats, centrifuged: ³²P found inside bacterial pellet (DNA transferred), ³⁵S in supernatant.",
    ["Always include the 6-genotype → 4-phenotype table for ABO blood grouping."],
    "Human ABO blood grouping is governed by gene I with 3 alleles: Iᴬ (sugar polymer A), Iᴮ (sugar polymer B), and i (no sugar). Because humans are diploid, each individual carries two alleles (6 genotypes → 4 phenotypes):\n• IᴬIᴬ, Iᴬi → Group A (antigen A)\n• IᴮIᴮ, Iᴮi → Group B (antigen B)\n• IᴬIᴮ → Group AB (both A & B antigens — co-dominance)\n• ii → Group O (no antigen)\nShows: multiple allelism (3 alleles in population), dominance (Iᴬ/Iᴮ over i), and co-dominance (IᴬIᴮ).\nOR: Hershey & Chase (1952) grew T2 bacteriophages in ³²P (DNA) and ³⁵S (protein). After infection, blending removed coats and centrifugation pelleted E. coli: radioactive ³²P appeared in the bacterial pellet while ³⁵S stayed in the supernatant — proving DNA enters bacteria as the genetic material.",
    [
      "Gene I: 3 alleles (Iᴬ, Iᴮ, i) regulating RBC surface sugars.",
      "6 genotypes → 4 phenotypes (A, B, AB, O).",
      "Demonstrates dominance, co-dominance & multiple allelism.",
    ],
    "ABO: 3 alleles, 6 genotypes, 4 phenotypes.",
    "Gene 'I' ke 3 alleles → 6 genotypes → 4 blood groups (A, B, AB, O)!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.3; OR Ch. 5 Sec. 5.2)", kw: ["abo blood group", "hershey chase"] }
  ),

  sub(
    216, 5, 2013, "Easy", T_DIS, S_MEND_D,
    "A child suffering from Thalassemia is born to a normal couple. But the mother is being blamed by the family for delivering a sick baby.\n(a) What is Thalassemia?\n(b) How would you counsel the family not to blame the mother for delivering a child suffering from this disease? Explain.\n(c) List the values your counselling can propagate in the families.",
    "(a) Autosomal recessive blood disorder caused by mutation/deletion reducing synthesis of α- or β-globin chains of haemoglobin (severe anaemia).\n(b) Both normal parents are heterozygous carriers (Aa × Aa); each contributed one recessive allele 'a' (25% risk of aa child each pregnancy) — blaming the mother alone is scientifically baseless.\n(c) Values: scientific temper, empathy, gender equality, family support, genetic counselling awareness.",
    ["Draw Aa × Aa → 1 AA : 2 Aa : 1 aa to support your counselling!"],
    "(a) Thalassemia is an autosome-linked recessive blood disorder (α-thalassemia: HBA1/HBA2 on chr 16; β-thalassemia: HBB on chr 11) caused by mutation or deletion resulting in reduced synthesis of globin chains (quantitative defect) and abnormal haemoglobin/anaemia.\n(b) Because thalassemia is autosomal recessive, BOTH normal parents must be heterozygous carriers (Aa × Aa). Every child has a 25% chance of inheriting 'a' from BOTH father and mother (aa — affected). Thus the mother alone is NOT responsible — both parents contributed equally.\n(c) Values promoted: scientific temper, elimination of superstition/blame, empathy and emotional support for mother and child, gender equality, awareness of pre-marital/prenatal genetic counselling.",
    [
      "(a) Define autosomal recessive quantitative globin defect.",
      "(b) Cross Aa × Aa → 25% aa (both parents pass 'a' equally).",
      "(c) List values: scientific temper, empathy, equality, genetic counselling.",
    ],
    "Both parents = Aa carriers (equal 25% risk); never blame mother.",
    "Thalassemia autosomal recessive hai — maa aur baap dono carrier (Aa × Aa) hain, dono ka barabar role hai!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.7.2)", kw: ["thalassemia", "counselling", "autosomal recessive"] }
  ),

  sub(
    217, 5, 2011, "Medium", T_MENDEL, S_INCOMP,
    "Describe the mechanism of pattern of inheritance of ABO blood groups in humans.\nOR\n(a) Why is haemophilia generally observed in human males? Explain the conditions under which a human female can be haemophilic.\n(b) A pregnant human female was advised to undergo M.T.P. It was diagnosed by her doctor that the foetus she is carrying has developed from a zygote formed by an XX-egg fertilized by Y-carrying sperm. Why was she advised to undergo M.T.P.?",
    "ABO: gene I (alleles Iᴬ, Iᴮ, i) controls RBC surface sugar polymers → 6 genotypes, 4 phenotypes; exhibits dominance, co-dominance & multiple allelism.\nOR (a) X-linked recessive: males (XY) need 1 Xʰ; females (XX) need 2 (XʰXʰ → haemophilic father XʰY × carrier mother XᴴXʰ).\n(b) (22+XX) + (22+Y) = 44+XXY (47) → Klinefelter's syndrome (chromosomal abnormality: tall sterile male with gynaecomastia & developmental defects — MTP advised to prevent severe chromosomal disorder).",
    ["OR (b): recognise XX egg + Y sperm = 47, XXY Klinefelter's syndrome!"],
    "ABO blood group inheritance: controlled by gene I with 3 alleles (Iᴬ → sugar A, Iᴮ → sugar B, i → no sugar) on RBC plasma membrane. Diploid humans carry 2 alleles (6 genotypes, 4 phenotypes): IᴬIᴬ/Iᴬi = A; IᴮIᴮ/Iᴮi = B; IᴬIᴮ = AB (co-dominance); ii = O. Illustrates dominance, co-dominance, and multiple allelism.\nOR (a) Haemophilia is X-linked recessive: hemizygous males (XY) express disease from a single Xʰ; females (XX) require two Xʰ alleles (possible only if father is haemophilic XʰY and mother is at least carrier XᴴXʰ).\n(b) Fertilisation of an abnormal 'XX' egg by a 'Y' sperm yields karyotype 44 + XXY (47) — Klinefelter's syndrome. MTP was advised because the foetus suffers from an irreversible chromosomal aneuploidy resulting in overall masculine development with feminine traits (gynaecomastia) and sterility.",
    [
      "ABO: gene I, 3 alleles, RBC surface sugars, 6 genotypes → 4 phenotypes.",
      "OR (a): Hemizygous male (XʰY) vs rare female (XʰXʰ = XʰY × XᴴXʰ).",
      "OR (b): XX egg + Y sperm = 47, XXY (Klinefelter's syndrome).",
    ],
    "XX egg + Y sperm = 47, XXY (Klinefelter's syndrome).",
    "XX egg + Y sperm = Klinefelter's syndrome (47, XXY) — irreversible chromosomal disorder!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.3, 4.7.2 & 4.7.3)", kw: ["abo", "haemophilia", "klinefelter", "mtp"] }
  ),

  sub(
    218, 5, 2010, "Easy", T_MENDEL, S_DIHYB,
    "(a) State the law of independent assortment.\n(b) Using Punnett Square demonstrate the law of independent assortment in a dihybrid cross involving two heterozygous parents.\nOR\nHow did Alfred Hershey and Martha Chase arrive at the conclusion that DNA is the genetic material?",
    "(a) When two pairs of traits are combined in a hybrid, segregation of one pair of characters is independent of the other pair.\n(b) YyRr × YyRr → gametes (YR, Yr, yR, yr) → 16-box Punnett square yielding 9 Yellow Round : 3 Yellow Wrinkled : 3 Green Round : 1 Green Wrinkled.\nOR: Hershey–Chase (1952) labelled T2 phages with ³²P (DNA) and ³⁵S (protein), blended, centrifuged → ³²P inside bacterial pellet, ³⁵S in supernatant → DNA is genetic material.",
    ["Draw the full 4×4 Punnett square and clearly count 9:3:3:1!"],
    "(a) Law of Independent Assortment: 'When two pairs of traits are combined in a hybrid, segregation of one pair of characters is independent of the other pair of characters.'\n(b) Dihybrid cross between two heterozygous Yellow Round pea plants (YyRr × YyRr): each produces 4 gametes equally (YR, Yr, yR, yr). The 16-box Punnett square produces:\n• 9 Yellow Round (Y_R_)\n• 3 Yellow Wrinkled (Y_rr)\n• 3 Green Round (yyR_)\n• 1 Green Wrinkled (yyrr)\nRatio = 9:3:3:1 (seed colour 3:1 × seed shape 3:1), proving independent assortment.\nOR: Hershey & Chase (1952) used radioactive ³²P (labels DNA) and ³⁵S (labels protein coat) on T2 bacteriophages infecting E. coli, followed by blending and centrifugation. ³²P entered the bacterial pellet while ³⁵S remained in the supernatant — conclusively establishing DNA as the genetic material.",
    [
      "(a) State Law of Independent Assortment.",
      "(b) YyRr × YyRr → 16-box Punnett square → 9:3:3:1.",
      "OR: Hershey–Chase ³²P (pellet) vs ³⁵S (supernatant).",
    ],
    "YyRr × YyRr → 9:3:3:1 (3:1 × 3:1); ³²P enters, ³⁵S stays out.",
    "YyRr × YyRr = 9:3:3:1 (Independent Assortment); OR mein Hershey–Chase ³²P vs ³⁵S!",
    { ncertRef: "NCERT Class 12 Biology, Ch. 4 (Sec. 4.1.4; OR Ch. 5 Sec. 5.2)", kw: ["independent assortment", "hershey chase"] }
  ),
];
