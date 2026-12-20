import { Jimp } from 'jimp';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(root, 'logo.png');
const OUT_DIR = path.join(root, 'build');

// NSIS-мастер: левая панель страниц welcome/finish (164×314)
// и шапка внутренних страниц (150×57). Чёрный фон — как в приложении.
const TARGETS = [
  { file: 'installerSidebar.bmp', width: 164, height: 314, logoRatio: 0.62 },
  { file: 'uninstallerSidebar.bmp', width: 164, height: 314, logoRatio: 0.62 },
  { file: 'installerHeader.bmp', width: 150, height: 57, logoRatio: 0.55 },
];

const src = await Jimp.read(await readFile(SRC));

for (const t of TARGETS) {
  const canvas = new Jimp({
    width: t.width,
    height: t.height,
    color: 0x000000ff,
  });
  const logoH = Math.floor(t.height * t.logoRatio);
  const scale = logoH / src.bitmap.height;
  const logo = src.clone();
  logo.scale(scale);
  canvas.composite(
    logo,
    Math.floor((t.width - logo.bitmap.width) / 2),
    Math.floor((t.height - logo.bitmap.height) / 2),
  );
  const buf = await canvas.getBuffer('image/bmp');
  await mkdir(OUT_DIR, { recursive: true });
  await writeFile(path.join(OUT_DIR, t.file), buf);
  console.log(`${t.file} written (${buf.length} bytes, ${t.width}x${t.height})`);
}
