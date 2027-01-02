import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "../src/config/connect.js";
import { EduTopic } from "../src/models/education.js";

const CH05_TOPICS = [
  {
    exam: "class12",
    subject: "Biology",
    chapter: "Molecular Basis of Inheritance",
    code: "5.1",
    title: "The DNA",
    order: 1,
    subtopics: [
      "Structure of Polynucleotide Chain & Double Helix",
      "Chargaff's Rule & DNA Length Numericals",
      "Packaging of DNA Helix (Nucleosome, Histones & Chromatin)",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Biology",
    chapter: "Molecular Basis of Inheritance",
    code: "5.2",
    title: "The Search for Genetic Material",
    order: 2,
    subtopics: [
      "Griffith's Transforming Principle & Avery–MacLeod–McCarty",
      "Hershey–Chase Experiment (Bacteriophage)",
      "Properties of Genetic Material (DNA vs RNA)",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Biology",
    chapter: "Molecular Basis of Inheritance",
    code: "5.3",
    title: "RNA World",
    order: 3,
    subtopics: [
      "RNA World Hypothesis, Ribozyme & Splicing",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Biology",
    chapter: "Molecular Basis of Inheritance",
    code: "5.4",
    title: "Replication",
    order: 4,
    subtopics: [
      "Semi-Conservative Proof (Meselson–Stahl & Taylor)",
      "Replication Machinery, Enzymes & Fork",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Biology",
    chapter: "Molecular Basis of Inheritance",
    code: "5.5",
    title: "Transcription",
    order: 5,
    subtopics: [
      "Transcription Unit & Strands (Template vs Coding)",
      "Transcription in Prokaryotes",
      "Eukaryotic RNA Polymerases & hnRNA Processing",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Biology",
    chapter: "Molecular Basis of Inheritance",
    code: "5.6",
    title: "Genetic Code",
    order: 6,
    subtopics: [
      "Codon Features, Reading Frames & Calculations",
      "Mutations (Point, Sickle-Cell & Frameshift)",
      "tRNA – The Adapter Molecule",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Biology",
    chapter: "Molecular Basis of Inheritance",
    code: "5.7",
    title: "Translation",
    order: 7,
    subtopics: [
      "Aminoacylation (Charging of tRNA)",
      "Ribosomal Steps, Peptide Bond & UTRs",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Biology",
    chapter: "Molecular Basis of Inheritance",
    code: "5.8",
    title: "Regulation of Gene Expression",
    order: 8,
    subtopics: [
      "The Lac Operon & Negative Inducible Control",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Biology",
    chapter: "Molecular Basis of Inheritance",
    code: "5.9",
    title: "Human Genome Project",
    order: 9,
    subtopics: [
      "Goals & Methodologies (ESTs, Sequence Annotation, BAC/YAC)",
      "Salient Features, SNPs & Chromosome Data",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Biology",
    chapter: "Molecular Basis of Inheritance",
    code: "5.10",
    title: "DNA Fingerprinting",
    order: 10,
    subtopics: [
      "VNTR, Polymorphism, Procedure & Applications",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Biology",
    chapter: "Molecular Basis of Inheritance",
    code: "Linked",
    title: "Cross-Chapter Linked Questions (Ch. 4 & Ch. 6)",
    order: 11,
    subtopics: [
      "Genetic Disorders & Sex Determination (Ch. 4)",
    ],
    source: "manager",
    isActive: true,
  },
];

const run = async () => {
  await connectDB(process.env.MONGO_URI);
  for (const t of CH05_TOPICS) {
    await EduTopic.findOneAndUpdate(
      { exam: t.exam, subject: t.subject, chapter: t.chapter, title: t.title },
      { $set: t },
      { upsert: true }
    );
  }
  console.log(`✅ Seeded ${CH05_TOPICS.length} EduTopics for Ch. 5: Molecular Basis of Inheritance.`);
  await mongoose.disconnect();
};

run().catch((err) => {
  console.error("Topic seed failed:", err);
  process.exit(1);
});
