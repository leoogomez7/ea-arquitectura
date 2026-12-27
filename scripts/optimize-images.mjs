import { mkdir, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import sharp from "sharp";

const assetsDir = fileURLToPath(new URL("../src/assets/", import.meta.url));
const outputDir = path.join(assetsDir, "optimized");
const imageWidths = [480, 768, 1024, 1280];
const imageNames = ["courtyard", "interior", "residence-hero", "stair", "terrace", "urban"];

await mkdir(outputDir, { recursive: true });

for (const name of imageNames) {
  const input = path.join(assetsDir, `${name}.webp`);
  const metadata = await sharp(input).metadata();

  for (const width of imageWidths) {
    if (width > metadata.width) continue;

    const output = path.join(outputDir, `${name}-${width}.webp`);
    await sharp(input)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 76, effort: 5 })
      .toFile(output);
    const { size } = await stat(output);
    console.log(`${path.basename(output)} ${Math.round(size / 1024)} KiB`);
  }
}

const logoOutput = path.join(outputDir, "logo.webp");
await sharp(path.join(assetsDir, "logo.png"))
  .resize({ width: 108, height: 108, fit: "inside", withoutEnlargement: true })
  .webp({ quality: 82, effort: 5 })
  .toFile(logoOutput);
const { size: logoSize } = await stat(logoOutput);
console.log(`logo.webp ${Math.round(logoSize / 1024)} KiB`);
