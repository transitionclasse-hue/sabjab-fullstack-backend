import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "../src/config/connect.js";
import { EduTopic } from "../src/models/education.js";

const CH01_TOPICS = [
  {
    exam: "class12",
    subject: "Biology",
    chapter: "Sexual Reproduction in Flowering Plants",
    code: "1.2",
    title: "Pre-fertilisation: Structures and Events",
    order: 1,
    subtopics: [
      "Stamen, Microsporangium & Pollen Grain",
      "Pistil, Megasporangium (Ovule) & Embryo Sac",
      "Pollination Modes (Autogamy, Geitonogamy, Xenogamy)",
      "Agents of Pollination (Wind, Water & Insects)",
      "Outbreeding Devices & Artificial Hybridisation",
      "Pollen–Pistil Interaction & Self-Incompatibility",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Biology",
    chapter: "Sexual Reproduction in Flowering Plants",
    code: "1.3",
    title: "Double Fertilisation",
    order: 2,
    subtopics: [
      "Syngamy, Triple Fusion & Ploidy Calculations",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Biology",
    chapter: "Sexual Reproduction in Flowering Plants",
    code: "1.4",
    title: "Post-fertilisation: Structures and Events",
    order: 3,
    subtopics: [
      "Endosperm Development (Free-Nuclear & Cellular)",
      "Embryo Development (Dicot & Monocot)",
      "Seed Structure, Perisperm & Dormancy",
      "True, False & Parthenocarpic Fruits",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Biology",
    chapter: "Sexual Reproduction in Flowering Plants",
    code: "1.5",
    title: "Apomixis and Polyembryony",
    order: 4,
    subtopics: [
      "Apomixis, Hybrid Vigour & Farmers' Advantage",
      "Polyembryony & Nucellar Embryony",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Biology",
    chapter: "Sexual Reproduction in Flowering Plants",
    code: "Pre-2023",
    title: "Pre-2023 Syllabus (Reproduction in Organisms)",
    order: 5,
    subtopics: [
      "Vegetative Propagules & Life Cycle Phases",
      "Gamete Transfer, Syngamy & Oviparity / Viviparity",
    ],
    source: "manager",
    isActive: true,
  },
];

const run = async () => {
  await connectDB(process.env.MONGO_URI);
  for (const t of CH01_TOPICS) {
    await EduTopic.findOneAndUpdate(
      { exam: t.exam, subject: t.subject, chapter: t.chapter, title: t.title },
      { $set: t },
      { upsert: true }
    );
  }
  console.log(`✅ Seeded ${CH01_TOPICS.length} EduTopics for Ch. 1: Sexual Reproduction in Flowering Plants.`);
  await mongoose.disconnect();
};

run().catch((err) => {
  console.error("Topic seed failed:", err);
  process.exit(1);
});
