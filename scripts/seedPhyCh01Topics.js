import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "../src/config/connect.js";
import { EduTopic } from "../src/models/education.js";

const PHY_CH01_TOPICS = [
  {
    exam: "class12",
    subject: "Physics",
    chapter: "Electric Charges and Fields",
    code: "1.2",
    title: "Electric Charge",
    order: 1,
    subtopics: [
      "Conductors, Insulators & Charging by Induction/Contact",
      "Electrostatic Equilibrium & Shielding of Conductors",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Physics",
    chapter: "Electric Charges and Fields",
    code: "1.5",
    title: "Coulomb's Law",
    order: 2,
    subtopics: [
      "Force Between Two Point Charges & Vector Form",
      "Forces Between Multiple Charges (Superposition & Equilibrium)",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Physics",
    chapter: "Electric Charges and Fields",
    code: "1.6",
    title: "Electric Field",
    order: 3,
    subtopics: [
      "Electric Field Due to Point Charges, Rings & Superposition",
      "Motion of Charged Particles in Uniform Electric Field",
      "Electric Field Lines & Properties",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Physics",
    chapter: "Electric Charges and Fields",
    code: "1.7",
    title: "Electric Flux",
    order: 4,
    subtopics: [
      "Flux Formula, Area Vector & SI Units/Dimensions",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Physics",
    chapter: "Electric Charges and Fields",
    code: "1.8",
    title: "Electric Dipole",
    order: 5,
    subtopics: [
      "Dipole Moment, Axial & Equatorial Electric Field",
      "Dipole in Uniform & Non-Uniform Electric Field (Torque, Work & Potential Energy)",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Physics",
    chapter: "Electric Charges and Fields",
    code: "1.9",
    title: "Gauss's Law",
    order: 6,
    subtopics: [
      "Statement, Proof & Enclosed Charge Calculations",
      "Non-Uniform Field Flux Through Cube & Cylinder",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Physics",
    chapter: "Electric Charges and Fields",
    code: "1.10",
    title: "Applications of Gauss's Law",
    order: 7,
    subtopics: [
      "Field Due to Infinitely Long Straight Charged Wire",
      "Field Due to Uniformly Charged Infinite Plane Sheet & Parallel Sheets",
      "Field Due to Uniformly Charged Thin Spherical Shell & Concentric Shells",
    ],
    source: "ncert",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Physics",
    chapter: "Electric Charges and Fields",
    code: "Linked",
    title: "Cross-Chapter Linked Questions (Ch. 2, Ch. 3 & Ch. 4)",
    order: 8,
    subtopics: [
      "Potential, Potential Energy & Equipotential Links",
      "Capacitor, Circuit & Crossed-Field OR Branches",
    ],
    source: "manager",
    isActive: true,
  },
  {
    exam: "class12",
    subject: "Physics",
    chapter: "Electric Charges and Fields",
    code: "Legacy",
    title: "Pre-Rationalised Syllabus (Van de Graaff Generator)",
    order: 9,
    subtopics: [
      "Van de Graaff Generator (Principle, Working & Limitations)",
    ],
    source: "manager",
    isActive: true,
  },
];

const run = async () => {
  await connectDB(process.env.MONGO_URI);
  for (const t of PHY_CH01_TOPICS) {
    await EduTopic.findOneAndUpdate(
      { exam: t.exam, subject: t.subject, chapter: t.chapter, title: t.title },
      { $set: t },
      { upsert: true }
    );
  }
  console.log(`✅ Seeded ${PHY_CH01_TOPICS.length} EduTopics for Physics Ch. 1: Electric Charges and Fields.`);
  await mongoose.disconnect();
};

run().catch((err) => {
  console.error("Physics Ch. 1 topic seed failed:", err);
  process.exit(1);
});
