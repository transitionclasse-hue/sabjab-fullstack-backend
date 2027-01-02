import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "../src/config/connect.js";
import { EduHomeComponent } from "../src/models/education.js";

const NEW_ITEMS = [
  { label: "Mock Test", screen: "TestSeries", bg: "#FFF1F2", color: "#E11D48", icon: "Target" },
  { label: "Practice Qs", screen: "PracticeQuestions", bg: "#ECFDF5", color: "#059669", icon: "Zap" },
  { label: "Paper Gen", screen: "PaperGenerator", bg: "#EEF2FF", color: "#4338CA", icon: "FileSpreadsheet", badge: "Teacher" },
  { label: "Homework", screen: "HomeworkGenerator", bg: "#FEF3C7", color: "#B45309", icon: "ClipboardList", badge: "Teacher" },
  { label: "Mistakes", screen: "MistakeVault", bg: "#F0F9FF", color: "#0284C7", icon: "Brain" },
  { label: "Books", screen: "SchoolStore", params: { itemType: "books" }, bg: "#FFF7ED", color: "#EA580C", icon: "Layers" },
  { label: "Uniforms", screen: "SchoolStore", params: { itemType: "uniforms" }, bg: "#F5F3FF", color: "#7C3AED", icon: "ShoppingBag" },
];

const run = async () => {
  await connectDB(process.env.MONGO_URI);
  const res = await EduHomeComponent.findOneAndUpdate(
    { componentKey: "edu-quick-grid" },
    { $set: { items: NEW_ITEMS } },
    { new: true }
  );
  console.log("✅ Updated edu-quick-grid:", res?.items?.map((i) => i.label));
  await EduHomeComponent.findOneAndUpdate(
    { componentKey: "edu-pyq-tracks" },
    { $set: { subtitle: "Class 10, Class 12, NEET, JEE Main & JEE Advanced" } }
  );
  await mongoose.disconnect();
};

run().catch((err) => {
  console.error("Failed to update edu-quick-grid:", err);
  process.exit(1);
});
