import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { Button } from '@/renderer/components/ui/button';
import { Input } from '@/renderer/components/ui/input';
import { Label } from '@/renderer/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/renderer/components/ui/select';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/renderer/components/ui/card';
import type { StudentRecord } from '@/shared/types';

function fio(s: StudentRecord): string {
  return `${s.surname} ${s.name} ${s.patronymic}`;
}

export default function StudentLogin({
  onLogin,
  onBack,
}: {
  onLogin: (student: StudentRecord) => void;
  onBack: () => void;
}) {
  const { t } = useTranslation();
  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [group, setGroup] = useState('');
  const [studentId, setStudentId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    window.api.db.students
      .list()
      .then(setStudents)
      .catch(() => toast.error(t('studentLogin.loadError')));
  }, []);

  const groups = useMemo(
    () => [...new Set(students.map((s) => s.groupName))].sort(),
    [students],
  );
  const groupStudents = useMemo(
    () => students.filter((s) => s.groupName === group),
    [students, group],
  );
  const student = groupStudents.find((s) => String(s.id) === studentId);
  const needsSetPassword = student ? !student.passwordHash : false;

  const reset = () => {
    setGroup('');
    setStudentId('');
    setPassword('');
    setError('');
  };

  const submit = async () => {
    if (!student) return;
    setBusy(true);
    setError('');
    try {
      if (needsSetPassword) {
        const ok = await window.api.auth.setStudentPassword(
          student.id,
          password,
        );
        if (!ok) {
          setError(t('studentLogin.passwordLengthError'));
          return;
        }
        onLogin({ ...student, passwordHash: 'set' });
        return;
      }
      const res = await window.api.auth.verifyStudentPassword(
        student.id,
        password,
      );
      if (res === 'ok') {
        onLogin(student);
      } else if (res === 'no_password') {
        // пароль сброшен преподавателем — переходим к установке
        setStudents((prev) =>
          prev.map((s) =>
            s.id === student.id ? { ...s, passwordHash: null } : s,
          ),
        );
        setPassword('');
        setError('');
      } else {
        setError(t('studentLogin.wrongPassword'));
      }
    } catch {
      setError(t('studentLogin.loginError'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-6">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>{t('studentLogin.title')}</CardTitle>
          <CardDescription>{t('studentLogin.desc')}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label>{t('studentLogin.group')}</Label>
            <Select
              value={group}
              onValueChange={(v) => {
                setGroup(v);
                setStudentId('');
                setPassword('');
                setError('');
              }}
            >
              <SelectTrigger>
                <SelectValue placeholder={t('studentLogin.selectGroup')} />
              </SelectTrigger>
              <SelectContent>
                {groups.map((g) => (
                  <SelectItem key={g} value={g}>
                    {g}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label>{t('studentLogin.student')}</Label>
            <Select
              value={studentId}
              onValueChange={(v) => {
                setStudentId(v);
                setPassword('');
                setError('');
              }}
              disabled={!group}
            >
              <SelectTrigger>
                <SelectValue placeholder={t('studentLogin.selectStudent')} />
              </SelectTrigger>
              <SelectContent>
                {groupStudents.map((s) => (
                  <SelectItem key={s.id} value={String(s.id)}>
                    {fio(s)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {student && (
            <>
              <p className="text-sm text-muted-foreground">{fio(student)}</p>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="student-password">
                  {needsSetPassword
                    ? t('studentLogin.setPasswordLabel')
                    : t('studentLogin.enterPasswordLabel')}
                </Label>
                <Input
                  id="student-password"
                  type="password"
                  value={password}
                  autoFocus
                  aria-invalid={!!error}
                  className={error ? 'border-destructive' : ''}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError('');
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && password) void submit();
                  }}
                />
                {error && <p className="text-sm text-destructive">{error}</p>}
              </div>
              <Button onClick={submit} disabled={busy || !password}>
                {needsSetPassword
                  ? t('studentLogin.setPassword')
                  : t('studentLogin.login')}
              </Button>
            </>
          )}
          {!student && (
            <p className="text-sm text-muted-foreground">
              {group
                ? t('studentLogin.selectYourself')
                : t('studentLogin.selectGroupFirst')}
            </p>
          )}
          <Button variant="ghost" size="sm" onClick={reset}>
            {t('studentLogin.changeSelection')}
          </Button>
        </CardContent>
      </Card>
      <Button variant="ghost" onClick={onBack}>
        {t('common.backToMenu')}
      </Button>
    </div>
  );
}
