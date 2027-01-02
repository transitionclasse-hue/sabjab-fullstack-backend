import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "../src/config/connect.js";
import { EduTopic } from "../src/models/education.js";

const CH04_TOPICS = [
  {
    exam: "class12",
    subject: "Biology",
    chapter: "Principles of Inheritance and Variation",
    code: "4.1",
    title: "Mendel's Laws of Inheritance",
    order: 1,
    subtopics: [
      "Mendel's Experiments & Seven Contrasting Traits",
      "Inheritance of One Gene (Dominance, Segregation & Test Cross)",
      "Incomplete Dominance, Co-dominance & Multiple Alleles (ABO)",
      "Inheritance of Two Genes (Dihybrid Cross & Independent Assortment)",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Biology",
    chapter: "Principles of Inheritance and Variation",
    code: "4.2",
    title: "Polygenic Inheritance",
    order: 2,
    subtopics: [
      "Additive Traits (Human Skin Colour & Height)",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Biology",
    chapter: "Principles of Inheritance and Variation",
    code: "4.3",
    title: "Pleiotropy",
    order: 3,
    subtopics: [
      "Single Gene, Multiple Effects (PKU & Starch Synthesis)",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Biology",
    chapter: "Principles of Inheritance and Variation",
    code: "4.4",
    title: "Chromosomal Theory of Inheritance",
    order: 4,
    subtopics: [
      "Sutton–Boveri Theory & Drosophila Model",
      "Linkage, Recombination & Gene Mapping (Morgan & Sturtevant)",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Biology",
    chapter: "Principles of Inheritance and Variation",
    code: "4.5",
    title: "Sex Determination",
    order: 5,
    subtopics: [
      "Heterogamety (XX–XY, XX–XO & ZZ–ZW Mechanisms)",
      "Haplodiploidy in Honey Bees",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Biology",
    chapter: "Principles of Inheritance and Variation",
    code: "4.6",
    title: "Mutation",
    order: 6,
    subtopics: [
      "Point Mutations & Molecular Basis (Sickle-Cell & β-Globin)",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Biology",
    chapter: "Principles of Inheritance and Variation",
    code: "4.7",
    title: "Genetic Disorders",
    order: 7,
    subtopics: [
      "Pedigree Analysis & Standard Symbols",
      "Mendelian Disorders (Haemophilia, Colour Blindness, Sickle-Cell, Thalassemia & PKU)",
      "Chromosomal Disorders (Down's, Klinefelter's & Turner's Syndromes)",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Biology",
    chapter: "Principles of Inheritance and Variation",
    code: "Linked",
    title: "Cross-Chapter Linked Questions (Ch. 5 & Ch. 6)",
    order: 8,
    subtopics: [
      "Molecular Basis & Evolution Links (OR Branches)",
    ],
    source: "manager",
    isActive: true,
  },
];

const run = async () => {
  await connectDB(process.env.MONGO_URI);
  for (const t of CH04_TOPICS) {
    await EduTopic.findOneAndUpdate(
      { exam: t.exam, subject: t.subject, chapter: t.chapter, title: t.title },
      { $set: t },
      { upsert: true }
    );
  }
  console.log(`✅ Seeded ${CH04_TOPICS.length} EduTopics for Ch. 4: Principles of Inheritance and Variation.`);
  await mongoose.disconnect();
};

run().catch((err) => {
  console.error("Topic seed failed:", err);
  process.exit(1);
});
