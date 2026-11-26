import sharp from "sharp";
import { readdir, unlink } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";

const serviceDir = "public/images/services/core-surgery";
const entries = await readdir(serviceDir);
for (const name of entries) {
  if (!/^(\d{2})\.png$/.test(name)) continue;
  const input = join(serviceDir, name);
  const output = input.replace(/\.png$/, ".webp");
  await sharp(input).resize({ width: 1254, withoutEnlargement: true }).webp({ quality: 74 }).toFile(output);
  await unlink(input);
}

const assetDir = "src/assets/Home/Hero";
for (const name of ["1.png", "Untitled design (4).png"]) {
  const input = join(assetDir, name);
  if (!existsSync(input)) continue;
  const output = input.replace(/\.png$/, ".webp");
  await sharp(input).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 76 }).toFile(output);
  await unlink(input);
}
