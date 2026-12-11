import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = "foto-sendiri-art-sendiri";
const OUT = "public/gallery";
const MANIFEST = "src/data/gallery-manifest.json";
const MAX_W = 1600;
const MAX_H = 2000;
const QUALITY = 78;

const slugify = (s) =>
  s
    .replace(/\.webp$/i, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

await mkdir(OUT, { recursive: true });
await mkdir(path.dirname(MANIFEST), { recursive: true });

const files = (await readdir(SRC)).filter((f) => f.toLowerCase().endsWith(".webp")).sort();
const items = [];

for (const [i, file] of files.entries()) {
  const input = await readFile(path.join(SRC, file));
  const buf = await sharp(input)
    .rotate()
    .resize({ width: MAX_W, height: MAX_H, fit: "inside", withoutEnlargement: true })
    .webp({ quality: QUALITY })
    .toBuffer();

  const meta = await sharp(buf).metadata();
  const slug = slugify(file) || `foto-${i + 1}`;
  const name = `${String(i + 1).padStart(2, "0")}-${slug}.webp`;
  await writeFile(path.join(OUT, name), buf);

  items.push({
    id: `gallery-${i + 1}`,
    src: `/gallery/${name}`,
    width: meta.width,
    height: meta.height,
    bytes: buf.byteLength,
    sourceFile: file,
  });

  console.log(`${name}  ${meta.width}x${meta.height}  ${(buf.byteLength / 1024).toFixed(0)} KB  (from ${file})`);
}

await writeFile(MANIFEST, JSON.stringify(items, null, 2) + "\n");
console.log(`\n${items.length} derivatives -> ${OUT}; manifest -> ${MANIFEST}`);
