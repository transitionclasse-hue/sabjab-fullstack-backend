import "dotenv/config";
import fs from "fs";
import path from "path";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const PNG_DIR = "/tmp/sabjab_ch01_diagrams";
const NAMES = [
  "c12-bio-ch01-q03-megasporogenesis",
  "c12-bio-ch01-q10-apple-ts",
  "c12-bio-ch01-q13-dicot-embryo-stages",
  "c12-bio-ch01-q18-monocot-seed",
  "c12-bio-ch01-q33-venn-seeds",
  "c12-bio-ch01-q43-anther-ts",
  "c12-bio-ch01-q45-fertilised-embryo-sac",
  "c12-bio-ch01-q52-dicot-embryo-labels",
  "c12-bio-ch01-q86-mature-anther",
  "c12-bio-ch01-q113-wind-flower",
  "c12-bio-ch01-q114-dichogamy",
  "c12-bio-ch01-q148-pollination-ab",
  "c12-bio-ch01-q151-pollination-123",
];

const run = async () => {
  const out = {};
  for (const name of NAMES) {
    const filePath = path.join(PNG_DIR, `${name}.png`);
    if (!fs.existsSync(filePath)) {
      throw new Error(`Missing PNG: ${filePath}`);
    }
    const res = await cloudinary.uploader.upload(filePath, {
      folder: "sabjab_edu_diagrams",
      public_id: name,
      overwrite: true,
      resource_type: "image",
      format: "png",
    });
    out[name] = res.secure_url;
    console.log(`${name} => ${res.secure_url}`);
  }
  console.log("JSON:", JSON.stringify(out, null, 2));
};

run().catch((err) => {
  console.error("Upload failed:", err.message);
  process.exit(1);
});
