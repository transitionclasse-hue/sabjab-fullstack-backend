import "dotenv/config";
import fs from "fs";
import path from "path";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const PNG_DIR = "/tmp/sabjab_phy_ch01_diagrams";
const NAMES = fs
  .readdirSync(PNG_DIR)
  .filter((f) => f.startsWith("c12-phy-ch01-") && f.endsWith(".png"))
  .map((f) => f.replace(/\.png$/, ""))
  .sort();

const run = async () => {
  const out = {};
  for (const name of NAMES) {
    const filePath = path.join(PNG_DIR, `${name}.png`);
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
  const mapPath = path.resolve(process.cwd(), "scripts/phy_ch01_diagram_urls.json");
  fs.writeFileSync(mapPath, JSON.stringify(out, null, 2), "utf8");
  console.log(`Saved ${NAMES.length} URLs to ${mapPath}`);
};

run().catch((err) => {
  console.error("Upload failed:", err.message);
  process.exit(1);
});
