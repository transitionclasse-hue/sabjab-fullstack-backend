import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "../src/config/connect.js";
import { EduTopic } from "../src/models/education.js";

const PHY_CH06_TOPICS = [
  {
    exam: "class12",
    subject: "Physics",
    chapter: "Electromagnetic Induction",
    code: "6.2",
    title: "The Experiments of Faraday and Henry",
    order: 1,
    subtopics: [
      "Coil–Magnet & Coil–Coil Experiments",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Physics",
    chapter: "Electromagnetic Induction",
    code: "6.3",
    title: "Magnetic Flux",
    order: 2,
    subtopics: [
      "Definition, Units & Dot Product (ΦB = B⃗·A⃗ = BA cos θ)",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Physics",
    chapter: "Electromagnetic Induction",
    code: "6.4",
    title: "Faraday's Law of Induction",
    order: 3,
    subtopics: [
      "Statement, Rate of Change of Flux & Induced Charge",
      "Time-Varying Fields & Graphical Problems (B–t, Φ–t, I–t)",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Physics",
    chapter: "Electromagnetic Induction",
    code: "6.5",
    title: "Lenz's Law and Conservation of Energy",
    order: 4,
    subtopics: [
      "Direction of Induced Current (Loops, Coils, Magnets & Capacitor Polarity)",
      "Conservation of Energy & Cut/Open Ring Cases",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Physics",
    chapter: "Electromagnetic Induction",
    code: "6.6",
    title: "Motional Electromotive Force",
    order: 5,
    subtopics: [
      "Straight Conductor / Sliding Arm (ε = Blv, Force & Power)",
      "Rotating Rod, Disc & Wheel Spoke (ε = ½Bωl²)",
      "Earth's Magnetic Field (Falling Rods & Aircraft Wings)",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Physics",
    chapter: "Electromagnetic Induction",
    code: "6.7",
    title: "Inductance",
    order: 6,
    subtopics: [
      "Self-Inductance, Solenoid Formula & Dimensions",
      "Mutual Inductance (Coaxial Solenoids & Concentric Coils)",
      "Energy Stored in an Inductor & Magnetic Energy Density",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Physics",
    chapter: "Electromagnetic Induction",
    code: "6.8",
    title: "AC Generator",
    order: 7,
    subtopics: [
      "Principle, Construction, Working & Induced EMF (ε = NBAω sin ωt)",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Physics",
    chapter: "Electromagnetic Induction",
    code: "Linked",
    title: "Cross-Chapter Linked Questions (Ch. 4, 7 & Eddy Currents)",
    order: 8,
    subtopics: [
      "Eddy Currents & Electromagnetic Damping (Legacy / NCERT Box)",
      "Transformers (Step-Up, Step-Down & Energy Losses)",
      "AC Circuits, Reactance & Magnetic Moment",
    ],
    source: "manager",
    isActive: true,
  },
];

const run = async () => {
  await connectDB(process.env.MONGO_URI);
  for (const t of PHY_CH06_TOPICS) {
    await EduTopic.findOneAndUpdate(
      { exam: t.exam, subject: t.subject, chapter: t.chapter, title: t.title },
      { $set: t },
      { upsert: true }
    );
  }
  console.log(`✅ Seeded ${PHY_CH06_TOPICS.length} NCERT topics for Class 12 Physics — Electromagnetic Induction`);
  await mongoose.disconnect();
};

run().catch((err) => {
  console.error("Failed to seed Ch. 6 topics:", err);
  process.exit(1);
});
