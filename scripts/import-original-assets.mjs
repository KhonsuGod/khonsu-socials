import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ASSETS = "assets/images";
const OUT = "public/gallery";
const items = [];

async function convert(file, slug, outName) {
  const input = await readFile(file);
  const buf = await sharp(input)
    .rotate()
    .resize({ width: 1200, height: 1600, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 80 })
    .toBuffer();
  await writeFile(path.join(OUT, outName), buf);
  const meta = await sharp(buf).metadata();
  items.push({
    id: slug,
    src: `/gallery/${outName}`,
    width: meta.width,
    height: meta.height,
    bytes: buf.byteLength,
    sourceFile: file,
  });
}

// Avatar dari logo brand
const logoBuf = await sharp(path.join(ASSETS, "brand/logo.png"))
  .rotate()
  .resize(512, 512, { fit: "cover" })
  .webp({ quality: 85 })
  .toBuffer();
await writeFile("public/avatar.webp", logoBuf);
console.log(`avatar.webp ${Math.round(logoBuf.byteLength / 1024)} KB`);

await mkdir(OUT, { recursive: true });

const groups = [
  ["instagram", "ig"],
  ["shopee", "shopee"],
  ["tiktok", "tiktok"],
];

for (const [folder, prefix] of groups) {
  const dir = path.join(ASSETS, "portfolio", folder);
  const files = (await readdir(dir)).filter((f) => f.endsWith(".jpg")).sort();
  for (const [i, file] of files.entries()) {
    const n = i + 1;
    await convert(
      path.join(dir, file),
      `${prefix}-${n}`,
      `${prefix}-${String(n).padStart(2, "0")}.webp`,
    );
  }
}

const manifestPath = "src/data/gallery-manifest.json";
await writeFile(manifestPath, JSON.stringify(items, null, 2) + "\n");
console.log(`${items.length} foto asli → public/gallery, manifest diperbarui`);
