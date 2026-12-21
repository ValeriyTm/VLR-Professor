import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import {
  mkdtempSync,
  mkdirSync,
  rmSync,
  writeFileSync,
  existsSync,
  readFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  imagesDir,
  isSafeImageName,
  copyQuestionImages,
  removeOrphanImages,
  storeQuestionImage,
} from '../main/images';

describe('isSafeImageName', () => {
  it('принимает имена файлов браузерных форматов', () => {
    for (const n of ['a.png', 'B.JPG', 'c.Jpeg', 'd.gif', 'e.webp', 'f.bmp', 'g.svg', 'h.avif']) {
      expect(isSafeImageName(n)).toBe(true);
    }
  });

  it('отклоняет пути, обход каталога и прочие расширения', () => {
    for (const n of [
      '..\\evil.png',
      '../evil.png',
      'sub/dir.png',
      'a.exe',
      'noext',
      '',
      '.',
      '..',
    ]) {
      expect(isSafeImageName(n)).toBe(false);
    }
  });
});

describe('imagesDir', () => {
  it('возвращает <userData>/images', () => {
    expect(imagesDir('/data/user')).toBe(join('/data/user', 'images'));
  });
});

describe('copyQuestionImages / removeOrphanImages', () => {
  let src: string;
  let dst: string;

  beforeEach(() => {
    const base = mkdtempSync(join(tmpdir(), 'vlr-img-'));
    src = join(base, 'src');
    dst = join(base, 'dst');
    mkdirSync(src, { recursive: true });
    writeFileSync(join(src, 'ok.png'), 'PNG');
    writeFileSync(join(src, 'UPPER.JPG'), 'JPG');
    writeFileSync(join(src, 'evil.exe'), 'EXE');
  });

  afterEach(() => {
    rmSync(join(src, '..'), { recursive: true, force: true });
  });

  it('копирует найденные файлы, собирает missing', () => {
    const { copied, missing } = copyQuestionImages(src, dst, [
      'ok.png',
      'UPPER.JPG',
      'absent.png',
      'evil.exe',
      '..\\x.png',
    ]);
    expect(copied).toEqual(new Set(['ok.png', 'UPPER.JPG']));
    expect(missing).toEqual(['absent.png', 'evil.exe', '..\\x.png']);
    expect(readFileSync(join(dst, 'ok.png'), 'utf8')).toBe('PNG');
    expect(existsSync(join(dst, 'evil.exe'))).toBe(false);
  });

  it('пустой список — no-op', () => {
    const { copied, missing } = copyQuestionImages(src, dst, []);
    expect(copied.size).toBe(0);
    expect(missing).toHaveLength(0);
    expect(existsSync(dst)).toBe(false);
  });

  it('removeOrphanImages удаляет только файлы вне keep', () => {
    mkdirSync(dst, { recursive: true });
    writeFileSync(join(dst, 'keep.png'), 'K');
    writeFileSync(join(dst, 'old.webp'), 'O');
    writeFileSync(join(dst, 'notes.txt'), 'T');
    writeFileSync(join(dst, 'evil.exe'), 'E');

    removeOrphanImages(dst, new Set(['keep.png']));

    expect(existsSync(join(dst, 'keep.png'))).toBe(true);
    expect(existsSync(join(dst, 'old.webp'))).toBe(false);
    // не-whitelisted файлы не трогаем
    expect(existsSync(join(dst, 'notes.txt'))).toBe(true);
    expect(existsSync(join(dst, 'evil.exe'))).toBe(true);
  });

  it('removeOrphanImages на несуществующем каталоге — no-op', () => {
    expect(() =>
      removeOrphanImages(join(src, 'nope'), new Set()),
    ).not.toThrow();
  });
});

describe('storeQuestionImage', () => {
  let base: string;
  let src: string;
  let dst: string;

  beforeEach(() => {
    base = mkdtempSync(join(tmpdir(), 'vlr-store-img-'));
    src = join(base, 'picked');
    dst = join(base, 'images');
    mkdirSync(src, { recursive: true });
    writeFileSync(join(src, 'photo.png'), 'PNGDATA');
    writeFileSync(join(src, 'doc.txt'), 'TXT');
  });

  afterEach(() => {
    rmSync(base, { recursive: true, force: true });
  });

  it('копирует файл и возвращает basename', () => {
    const name = storeQuestionImage(join(src, 'photo.png'), dst);
    expect(name).toBe('photo.png');
    expect(readFileSync(join(dst, 'photo.png'), 'utf8')).toBe('PNGDATA');
  });

  it('отклоняет неподдерживаемое расширение и несуществующий файл', () => {
    expect(storeQuestionImage(join(src, 'doc.txt'), dst)).toBeNull();
    expect(storeQuestionImage(join(src, 'absent.png'), dst)).toBeNull();
    expect(existsSync(dst)).toBe(false);
  });
});
