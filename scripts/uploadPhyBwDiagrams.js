import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import { v2 as cloudinary } from "cloudinary";

dotenv.config({ path: path.resolve(process.cwd(), ".env") });

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const PNG_DIR = "/tmp/sabjab_phy_bw_diagrams";
const OUT_JSON = path.resolve(process.cwd(), "scripts/phy_bw_diagram_urls.json");

const run = async () => {
  const files = fs.readdirSync(PNG_DIR).filter((f) => f.endsWith("-bw.png")).sort();
  const urls = fs.existsSync(OUT_JSON) ? JSON.parse(fs.readFileSync(OUT_JSON, "utf8")) : {};
  for (const file of files) {
    const key = file.replace(/-bw\.png$/, "");
    const full = path.join(PNG_DIR, file);
    const res = await cloudinary.uploader.upload(full, {
      folder: "sabjab_edu_diagrams",
      public_id: file.replace(/\.png$/, ""),
      overwrite: true,
      resource_type: "image",
    });
    urls[key] = res.secure_url;
    console.log(`Uploaded ${key} -> ${res.secure_url}`);
  }
  fs.writeFileSync(OUT_JSON, JSON.stringify(urls, null, 2) + "\n", "utf8");
  console.log(`Saved ${Object.keys(urls).length} B&W URLs to ${OUT_JSON}`);
};

run().catch((err) => {
  console.error("Upload failed:", err);
  process.exit(1);
});
