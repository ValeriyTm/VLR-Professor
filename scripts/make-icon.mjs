import { Jimp } from 'jimp';
import pngToIco from 'png-to-ico';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(root, 'logo.png');
const OUT = path.join(root, 'build', 'icon.ico');
const SIZES = [16, 24, 32, 48, 64, 128, 256];

const src = await Jimp.read(await readFile(SRC));

const pngs = [];
for (const size of SIZES) {
  const img = src.clone();
  const scale = Math.min(size / img.bitmap.width, size / img.bitmap.height);
  img.scale(scale);
  const canvas = new Jimp({
    width: size,
    height: size,
    color: 0x000000ff,
  });
  canvas.composite(
    img,
    Math.floor((size - img.bitmap.width) / 2),
    Math.floor((size - img.bitmap.height) / 2),
  );
  pngs.push(await canvas.getBuffer('image/png'));
}

const ico = await pngToIco(pngs);
await mkdir(path.dirname(OUT), { recursive: true });
await writeFile(OUT, ico);
console.log(
  `icon.ico written (${ico.length} bytes, sizes: ${SIZES.join(',')})`,
);
