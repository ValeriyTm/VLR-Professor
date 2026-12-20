import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  rmSync,
  statSync,
} from 'node:fs';
import path from 'node:path';

export const IMAGE_EXTENSIONS = new Set([
  '.png',
  '.jpg',
  '.jpeg',
  '.gif',
  '.webp',
  '.bmp',
  '.svg',
  '.avif',
]);

export function imagesDir(userDataPath: string): string {
  return path.join(userDataPath, 'images');
}

export function isSafeImageName(name: string): boolean {
  // отклоняем любые разделители путей (включая '\' на POSIX)
  if (name === '' || name.includes('/') || name.includes('\\')) {
    return false;
  }
  const ext = path.extname(name).toLowerCase();
  return IMAGE_EXTENSIONS.has(ext);
}

/**
 * Копирует файлы изображений из `sourceDir` в `destDir`.
 * Возвращает map имя→имя для скопированных и список имён,
 * которые не найдены или небезопасны.
 */
export function copyQuestionImages(
  sourceDir: string,
  destDir: string,
  names: string[],
): { copied: Set<string>; missing: string[] } {
  const unique = [...new Set(names.filter((n) => n !== ''))];
  const copied = new Set<string>();
  const missing: string[] = [];
  if (unique.length === 0) return { copied, missing };
  mkdirSync(destDir, { recursive: true });
  for (const name of unique) {
    if (!isSafeImageName(name)) {
      missing.push(name);
      continue;
    }
    const src = path.join(sourceDir, name);
    const dst = path.join(destDir, name);
    try {
      if (!existsSync(src) || !statSync(src).isFile()) {
        missing.push(name);
        continue;
      }
      copyFileSync(src, dst);
      copied.add(name);
    } catch {
      missing.push(name);
    }
  }
  return { copied, missing };
}

/** Удаляет файлы в `dir` с whitelisted расширениями, не входящие в `keep`. */
export function removeOrphanImages(dir: string, keep: Set<string>): void {
  if (!existsSync(dir)) return;
  for (const entry of readdirSync(dir)) {
    if (keep.has(entry)) continue;
    const full = path.join(dir, entry);
    try {
      if (statSync(full).isFile() && isSafeImageName(entry)) {
        rmSync(full, { force: true });
      }
    } catch {
      // игнорируем файлы, которые не удалось удалить
    }
  }
}
