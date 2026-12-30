import "dotenv/config";
import fs from "fs";
import path from "path";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const PNG_DIR = "/tmp/sabjab_ch11_diagrams";
const NAMES = [
  "c12-bio-ch11-q09-curves-mcq",
  "c12-bio-ch11-q12-curves-mcq",
  "c12-bio-ch11-q15-urn-pyramid",
  "c12-bio-ch11-growth-curves-ab",
  "c12-bio-ch11-q47-carrying-capacity",
  "c12-bio-ch11-flux-ba",
  "c12-bio-ch11-flux-abcd",
  "c12-bio-ch11-flux-1234",
  "c12-bio-ch11-q52b-expanding",
  "c12-bio-ch11-age-pyramids-abc",
  "c12-bio-ch11-q53-petri-dishes",
  "c12-bio-ch11-q58b-solar",
  "c12-bio-ch11-q116-response",
  "c12-bio-ch11-q121-barnacles",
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
