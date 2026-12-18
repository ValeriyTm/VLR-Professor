import writeXlsxFile from 'write-excel-file/node';

type Cell = string | number | boolean | Date | null;

export async function exportRowsXlsx(
  path: string,
  header: string[],
  rows: Cell[][],
): Promise<void> {
  await writeXlsxFile([[...header], ...rows]).toFile(path);
}
