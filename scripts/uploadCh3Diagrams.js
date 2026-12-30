import "dotenv/config";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const FILES = [
  { code: "c12-bio-ch3-q18", path: "/tmp/sabjab_diagrams/q18-vasectomy.png", publicId: "c12-bio-ch3-q18-vasectomy" },
  { code: "c12-bio-ch3-q15", path: "/tmp/sabjab_diagrams/q15-icsi.png", publicId: "c12-bio-ch3-q15-icsi" },
  { code: "c12-bio-ch3-q46", path: "/tmp/sabjab_diagrams/q46-amniocentesis.png", publicId: "c12-bio-ch3-q46-amniocentesis" },
];

const run = async () => {
  const out = {};
  for (const f of FILES) {
    const res = await cloudinary.uploader.upload(f.path, {
      folder: "sabjab_edu_diagrams",
      public_id: f.publicId,
      overwrite: true,
      resource_type: "image",
      format: "png",
    });
    out[f.code] = res.secure_url;
    console.log(`${f.code} => ${res.secure_url}`);
  }
  console.log("JSON:", JSON.stringify(out));
};

run().catch((err) => {
  console.error("Upload failed:", err.message);
  process.exit(1);
});
