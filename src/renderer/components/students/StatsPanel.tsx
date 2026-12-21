import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { Button } from '@/renderer/components/ui/button';
import { Input } from '@/renderer/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/renderer/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/renderer/components/ui/table';
import type { ExamResultRecord } from '@/shared/types';

const ALL = '__all__';

const STATUS_KEY: Record<ExamResultRecord['status'], string> = {
  passed: 'stats.statusPassed',
  failed: 'stats.statusFailed',
  left: 'stats.statusLeft',
  cheated: 'stats.statusCheated',
};

function attemptLabel(r: ExamResultRecord) {
  return r.grade ?? '—';
}

export default function StatsPanel({ refreshKey }: { refreshKey: number }) {
  const { t, i18n } = useTranslation();
  const [results, setResults] = useState<ExamResultRecord[]>([]);
  const [disciplines, setDisciplines] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [surnameFilter, setSurnameFilter] = useState('');
  const [groupFilter, setGroupFilter] = useState<string>(ALL);
  const [disciplineFilter, setDisciplineFilter] = useState<string>(ALL);
  const [importing, setImporting] = useState(false);
  const [exporting, setExporting] = useState(false);

  const load = () => {
    setLoading(true);
    window.api.db.results
      .listAll()
      .then(setResults)
      .catch(() => setResults([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
    window.api.db.questions
      .disciplines()
      .then(setDisciplines)
      .catch(() => setDisciplines([]));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refreshKey]);

  const groups = useMemo(
    () => [...new Set(results.map((r) => r.groupName))].sort(),
    [results],
  );

  const averages = useMemo(() => {
    const sums = new Map<number, { total: number; count: number }>();
    for (const r of results) {
      if (r.status !== 'passed' && r.status !== 'failed') continue;
      if (r.grade === null) continue;
      const cur = sums.get(r.studentId) ?? { total: 0, count: 0 };
      cur.total += Number(r.grade);
      cur.count += 1;
      sums.set(r.studentId, cur);
    }
    const map = new Map<number, string>();
    for (const [id, { total, count }] of sums) {
      map.set(id, (total / count).toFixed(2).replace(/\.?0+$/, ''));
    }
    return map;
  }, [results]);

  const filtered = useMemo(() => {
    const q = surnameFilter.trim().toLowerCase();
    return results
      .filter(
        (r) =>
          (!q || r.surname.toLowerCase().includes(q)) &&
          (groupFilter === ALL || r.groupName === groupFilter) &&
          (disciplineFilter === ALL ||
            (disciplineFilter === '—'
              ? r.discipline === ''
              : r.discipline === disciplineFilter)),
      )
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }, [results, surnameFilter, groupFilter, disciplineFilter]);

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleString(i18n.language === 'en' ? 'en-GB' : 'ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const importStats = async () => {
    if (importing) return;
    setImporting(true);
    try {
      const path = await window.api.files.pickXlsx();
      if (!path) return;
      const res = await window.api.db.results.importXlsx(path);
      toast.success(
        t('stats.importDone', {
          added: res.added,
          duplicates: res.duplicates,
          skipped: res.skipped,
        }),
      );
      load();
    } catch {
      toast.error(t('stats.importError'));
    } finally {
      setImporting(false);
    }
  };

  const exportStats = async () => {
    if (exporting) return;
    setExporting(true);
    try {
      const path = await window.api.files.saveXlsx('statistics.xlsx');
      if (!path) return;
      await window.api.db.results.exportXlsx(path);
      toast.success(t('stats.exportDone'));
    } catch {
      toast.error(t('stats.exportError'));
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <Input
          placeholder={t('stats.surnameFilter')}
          value={surnameFilter}
          onChange={(e) => setSurnameFilter(e.target.value)}
          className="w-64"
        />
        <Select value={groupFilter} onValueChange={setGroupFilter}>
          <SelectTrigger className="w-56">
            <SelectValue placeholder={t('common.allGroups')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>{t('common.allGroups')}</SelectItem>
            {groups.map((g) => (
              <SelectItem key={g} value={g}>
                {g}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={disciplineFilter} onValueChange={setDisciplineFilter}>
          <SelectTrigger className="w-56">
            <SelectValue placeholder={t('common.allDisciplines')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>{t('common.allDisciplines')}</SelectItem>
            {disciplines.map((d) => (
              <SelectItem key={d} value={d}>
                {d}
              </SelectItem>
            ))}
            <SelectItem value="—">{t('stats.noDiscipline')}</SelectItem>
          </SelectContent>
        </Select>
        <div className="ml-auto flex gap-2">
          <Button variant="outline" onClick={importStats} disabled={importing}>
            {importing ? t('stats.importing') : t('stats.importBtn')}
          </Button>
          <Button variant="outline" onClick={exportStats} disabled={exporting}>
            {exporting ? t('stats.exporting') : t('stats.exportBtn')}
          </Button>
        </div>
      </div>

      <div className="rounded-md border border-border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t('stats.colFio')}</TableHead>
              <TableHead>{t('stats.colDiscipline')}</TableHead>
              <TableHead>{t('stats.colGroup')}</TableHead>
              <TableHead>{t('stats.colDate')}</TableHead>
              <TableHead>{t('stats.colResult')}</TableHead>
              <TableHead>{t('stats.colGrade')}</TableHead>
              <TableHead>{t('stats.colAvg')}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading && (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="text-center text-muted-foreground"
                >
                  {t('common.loading')}
                </TableCell>
              </TableRow>
            )}
            {!loading && filtered.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="text-center text-muted-foreground"
                >
                  {t('stats.empty')}
                </TableCell>
              </TableRow>
            )}
            {!loading &&
              filtered.map((r) => (
                <TableRow key={r.id}>
                  <TableCell>
                    {r.surname} {r.name} {r.patronymic}
                  </TableCell>
                  <TableCell>{r.discipline || '—'}</TableCell>
                  <TableCell>{r.groupName}</TableCell>
                  <TableCell>{formatDate(r.createdAt)}</TableCell>
                  <TableCell>{t(STATUS_KEY[r.status])}</TableCell>
                  <TableCell className="font-semibold">
                    {attemptLabel(r)}
                  </TableCell>
                  <TableCell>{averages.get(r.studentId) ?? '—'}</TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
