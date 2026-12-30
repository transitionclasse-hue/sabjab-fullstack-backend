import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "../src/config/connect.js";
import { EduTopic } from "../src/models/education.js";

const CH11_TOPICS = [
  {
    exam: "class12",
    subject: "Biology",
    chapter: "Organisms and Populations",
    code: "11.1.1",
    title: "Population Attributes",
    order: 1,
    subtopics: [
      "Individual vs Population Attributes",
      "Age Pyramids (Expanding, Stable & Declining)",
      "Measuring Population Density & Birth Rate",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Biology",
    chapter: "Organisms and Populations",
    code: "11.1.2",
    title: "Population Growth",
    order: 2,
    subtopics: [
      "Density Fluctuations & Flux Equation (B, I, D, E)",
      "Intrinsic Rate r & Exponential Growth (J-Curve)",
      "Carrying Capacity K & Logistic Growth (S-Curve)",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Biology",
    chapter: "Organisms and Populations",
    code: "11.1.3",
    title: "Life History Variation",
    order: 3,
    subtopics: [
      "Reproductive Strategies & Darwinian Fitness",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Biology",
    chapter: "Organisms and Populations",
    code: "11.1.4",
    title: "Population Interactions",
    order: 4,
    subtopics: [
      "Interaction Matrix & Comparisons (Table 11.1)",
      "Predation, Biological Control & Plant Defences",
      "Competition, Gause's Principle & Resource Partitioning",
      "Parasitism & Brood Parasitism",
      "Commensalism",
      "Mutualism & Co-evolution (Fig–Wasp, Ophrys, Mycorrhizae)",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Biology",
    chapter: "Organisms and Populations",
    code: "Pre-2023",
    title: "Pre-2023 Syllabus (Organism & Environment)",
    order: 5,
    subtopics: [
      "Regulators, Conformers & Polar Size Rule",
      "Migrate & Suspend (Hibernation, Aestivation, Diapause)",
      "Altitude Sickness & Acclimatisation",
      "Desert, Mangrove, Osmoregulation & Biome Adaptations",
    ],
    source: "manager",
    isActive: true,
  },
];

const run = async () => {
  await connectDB(process.env.MONGO_URI);
  for (const t of CH11_TOPICS) {
    await EduTopic.findOneAndUpdate(
      { exam: t.exam, subject: t.subject, chapter: t.chapter, title: t.title },
      { $set: t },
      { upsert: true }
    );
  }
  console.log(`✅ Seeded ${CH11_TOPICS.length} EduTopics for Ch. 11: Organisms and Populations.`);
  await mongoose.disconnect();
};

run().catch((err) => {
  console.error("Topic seed failed:", err);
  process.exit(1);
});
