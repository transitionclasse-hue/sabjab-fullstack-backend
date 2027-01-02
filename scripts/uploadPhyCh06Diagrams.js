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

const uploadDir = async (pngDir, outJson, suffixToStrip) => {
  const files = fs.readdirSync(pngDir).filter((f) => f.endsWith(".png") && !f.startsWith("_")).sort();
  const urls = fs.existsSync(outJson) ? JSON.parse(fs.readFileSync(outJson, "utf8")) : {};
  for (const file of files) {
    const key = file.replace(suffixToStrip, "");
    const full = path.join(pngDir, file);
    const res = await cloudinary.uploader.upload(full, {
      folder: "sabjab_edu_diagrams",
      public_id: file.replace(/\.png$/, ""),
      overwrite: true,
      resource_type: "image",
    });
    urls[key] = res.secure_url;
    console.log(`Uploaded ${key} -> ${res.secure_url}`);
  }
  fs.writeFileSync(outJson, JSON.stringify(urls, null, 2) + "\n", "utf8");
  console.log(`Saved ${Object.keys(urls).length} URLs to ${outJson}`);
};

const run = async () => {
  await uploadDir(
    "/tmp/sabjab_phy_ch06_bw",
    path.resolve(process.cwd(), "scripts/phy_ch06_bw_diagram_urls.json"),
    /-bw\.png$/
  );
  await uploadDir(
    "/tmp/sabjab_phy_ch06_sol",
    path.resolve(process.cwd(), "scripts/phy_ch06_diagram_urls.json"),
    /\.png$/
  );
};

run().catch((err) => {
  console.error("Upload failed:", err);
  process.exit(1);
});
