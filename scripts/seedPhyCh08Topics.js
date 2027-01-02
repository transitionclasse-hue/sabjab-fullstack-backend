import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "../src/config/connect.js";
import { EduTopic } from "../src/models/education.js";

const PHY_CH08_TOPICS = [
  {
    exam: "class12",
    subject: "Physics",
    chapter: "Electromagnetic Waves",
    code: "8.2",
    title: "Displacement Current",
    order: 1,
    subtopics: [
      "Concept, Formula & Changing Electric Flux (Id = ε₀ dΦE/dt)",
      "Ampere–Maxwell Law & Consistency Across Capacitor Plates",
      "Conduction vs Displacement Current & Steady-State/AC Capacitors",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Physics",
    chapter: "Electromagnetic Waves",
    code: "8.3",
    title: "Electromagnetic Waves",
    order: 2,
    subtopics: [
      "Sources of EM Waves (Accelerating/Oscillating Charges & Historical Experiments)",
      "Nature, Speed (c = 1/√μ₀ε₀, E₀/B₀ = c) & Wave Equation",
      "Transverse Field Geometry, Phase & Schematic Sketches",
      "Energy Density, Intensity, Momentum & Radiation Pressure",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Physics",
    chapter: "Electromagnetic Waves",
    code: "8.4",
    title: "Electromagnetic Spectrum",
    order: 3,
    subtopics: [
      "Spectrum Ordering, Wavelength/Frequency Bands & Photon Energy",
      "Radio Waves & Microwaves (Production, Radar & Communication)",
      "Infrared Waves (Heat Waves, Greenhouse Effect & Remote Sensing)",
      "Visible Light & Ultraviolet Rays (Ozone Layer, Welding & Sterilisation)",
      "X-Rays & Gamma Rays (Production, Radiography, Crystals & Radiotherapy)",
      "Mixed Spectrum Identification & Comparative Properties",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Physics",
    chapter: "Electromagnetic Waves",
    code: "Linked",
    title: "Cross-Chapter Linked Questions (Ch. 5: Magnetism and Matter)",
    order: 4,
    subtopics: [
      "Magnetic Susceptibility (Diamagnetic & Paramagnetic Materials)",
    ],
    source: "manager",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Physics",
    chapter: "Electromagnetic Waves",
    code: "Legacy",
    title: "Pre-Rationalised Syllabus (Communication Systems)",
    order: 5,
    subtopics: [
      "Ground, Sky & Space Wave Propagation Modes",
      "Need for Modulation & Amplitude Modulation (AM)",
    ],
    source: "manager",
    isActive: true,
  },
];

const run = async () => {
  await connectDB(process.env.MONGO_URI);
  for (const t of PHY_CH08_TOPICS) {
    await EduTopic.findOneAndUpdate(
      { exam: t.exam, subject: t.subject, chapter: t.chapter, title: t.title },
      { $set: t },
      { upsert: true }
    );
  }
  console.log(`✅ Seeded ${PHY_CH08_TOPICS.length} NCERT topics for Class 12 Physics — Electromagnetic Waves`);
  await mongoose.disconnect();
};

run().catch((err) => {
  console.error("Failed to seed Ch. 8 topics:", err);
  process.exit(1);
});
