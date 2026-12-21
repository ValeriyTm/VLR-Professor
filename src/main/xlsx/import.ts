import { readSheet } from 'read-excel-file/node';
import writeXlsxFile from 'write-excel-file/node';
import { parseQuestionsSheet } from './questions';
import {
  addQuestions,
  listQuestions,
  replaceAllQuestions,
  type Db,
} from '../db/repo';
import type { SkippedRow } from './questions';
import type { Language } from '../../shared/i18n';
import { QUESTION_XLSX_HEADERS, mt } from '../../shared/i18n-dicts';
import { copyQuestionImages, removeOrphanImages } from '../images';

export interface ImportQuestionsResult {
  loaded: number;
  skipped: SkippedRow[];
  missingImages?: string[];
  duplicates?: number;
  mode?: 'replace' | 'append';
}

export interface ImportQuestionsNeedsImages {
  needsImagesDir: true;
  files: string[];
}

export type ImportQuestionsResponse =
  | ImportQuestionsResult
  | ImportQuestionsNeedsImages;

export interface ImportQuestionsOptions {
  /** 'replace' — полная замена банка, 'append' — дозагрузка с дедупликацией. */
  mode?: 'replace' | 'append';
  /** Папка с изображениями, выбранная пользователем (source). */
  sourceImagesDir?: string;
  /** Каталог изображений приложения (%APPDATA%/.../images). */
  imagesDir?: string;
  /** Язык интерфейса — для сообщений и причин пропуска. */
  lang?: Language;
}

/** Удаляет файлы-«сироты» по фактическому набору image в банке. */
export function pruneOrphanImages(db: Db, imagesDir: string): void {
  const keep = new Set(
    listQuestions(db)
      .map((q) => q.image)
      .filter((n) => n !== ''),
  );
  removeOrphanImages(imagesDir, keep);
}

export async function importQuestionsFile(
  path: string,
  db: Db,
  opts: ImportQuestionsOptions = {},
): Promise<ImportQuestionsResponse> {
  const mode = opts.mode ?? 'replace';
  const lang = opts.lang ?? 'ru';
  const sheet = await readSheet(path);
  const { valid, skipped } = parseQuestionsSheet(sheet, lang);
  if (valid.length === 0) {
    throw new Error(mt(lang, 'xlsx.q.noValidRows'));
  }

  const imageNames = [
    ...new Set(valid.map((q) => q.image ?? '').filter((n) => n !== '')),
  ];

  // Фаза 1: в файле есть изображения, папка ещё не выбрана —
  // ничего не записываем, просим renderer выбрать каталог.
  if (imageNames.length > 0 && !opts.sourceImagesDir) {
    return { needsImagesDir: true, files: imageNames };
  }

  let missingImages: string[] | undefined;
  if (opts.sourceImagesDir && opts.imagesDir && imageNames.length > 0) {
    const { copied, missing } = copyQuestionImages(
      opts.sourceImagesDir,
      opts.imagesDir,
      imageNames,
    );
    missingImages = missing;
    for (const q of valid) {
      const name = q.image ?? '';
      q.image = name !== '' && copied.has(name) ? name : '';
    }
  } else {
    for (const q of valid) q.image = '';
  }

  let loaded = 0;
  let duplicates: number | undefined;
  if (mode === 'append') {
    const res = addQuestions(db, valid, { dedupe: true });
    loaded = res.added;
    duplicates = res.duplicates;
    for (const i of res.duplicateIndexes) {
      skipped.push({
        row: valid[i].row,
        reason: mt(lang, 'xlsx.q.skipDuplicate'),
      });
    }
    skipped.sort((a, b) => a.row - b.row);
  } else {
    replaceAllQuestions(db, valid);
    loaded = valid.length;
  }

  // Чистим файлы-«сироты» по фактическому набору image в банке.
  if (opts.imagesDir) {
    pruneOrphanImages(db, opts.imagesDir);
  }

  return { loaded, skipped, missingImages, duplicates, mode };
}

export async function writeQuestionsTemplate(
  path: string,
  lang: Language = 'ru',
): Promise<void> {
  await writeXlsxFile([[...QUESTION_XLSX_HEADERS[lang]]]).toFile(path);
}
