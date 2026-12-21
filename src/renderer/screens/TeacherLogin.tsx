import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/renderer/components/ui/button';
import { Input } from '@/renderer/components/ui/input';
import { Label } from '@/renderer/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/renderer/components/ui/dialog';
import { toast } from 'sonner';
import logo from '../../../logo.png';

type Mode = 'loading' | 'setup' | 'login';

export default function TeacherLogin({
  onLogin,
  onBack,
}: {
  onLogin: () => void;
  onBack: () => void;
}) {
  const { t } = useTranslation();
  const [mode, setMode] = useState<Mode>('loading');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [masterPassword, setMasterPassword] = useState<string | null>(null);
  const [okCountdown, setOkCountdown] = useState(0);

  useEffect(() => {
    void window.api?.auth
      .teacherPasswordState()
      .then((s) => setMode(s === 'unset' ? 'setup' : 'login'))
      .catch(() => setMode('login'));
  }, []);

  useEffect(() => {
    if (masterPassword === null || okCountdown <= 0) return;
    const t = setTimeout(() => setOkCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [masterPassword, okCountdown]);

  const submitLogin = async () => {
    if (busy || !password) return;
    setBusy(true);
    setError(null);
    try {
      const ok = await window.api.auth.verifyTeacherPassword(password);
      if (ok) {
        onLogin();
      } else {
        setError(t('teacherLogin.wrongPassword'));
        setPassword('');
      }
    } finally {
      setBusy(false);
    }
  };

  const submitSetup = async () => {
    if (busy || !password || !confirm) return;
    if (password !== confirm) {
      setError(t('teacherLogin.passwordsMismatch'));
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const res = await window.api.auth.setInitialTeacherPassword({
        password,
      });
      if (res.status === 'ok') {
        toast.success(t('teacherLogin.passwordSet'));
        setMasterPassword(res.masterPassword);
        setOkCountdown(10);
        setPassword('');
        setConfirm('');
      } else {
        setError(t('teacherLogin.passwordLength'));
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-8">
      <img src={logo} alt="VLR Professor" className="h-24 w-auto" />
      {mode === 'loading' ? null : mode === 'setup' ? (
        <>
          <h2 className="text-2xl font-semibold">
            {t('teacherLogin.setupTitle')}
          </h2>
          <div className="flex w-80 flex-col gap-2">
            <Label htmlFor="teacher-new-password">
              {t('teacherLogin.password')}
            </Label>
            <Input
              id="teacher-new-password"
              type="password"
              value={password}
              autoFocus
              aria-invalid={Boolean(error)}
              className={error ? 'border-destructive' : undefined}
              onChange={(e) => {
                setPassword(e.target.value);
                setError(null);
              }}
              onKeyDown={(e) => e.key === 'Enter' && submitSetup()}
            />
            <Label htmlFor="teacher-confirm-password">
              {t('teacherLogin.repeatPassword')}
            </Label>
            <Input
              id="teacher-confirm-password"
              type="password"
              value={confirm}
              aria-invalid={Boolean(error)}
              className={error ? 'border-destructive' : undefined}
              onChange={(e) => {
                setConfirm(e.target.value);
                setError(null);
              }}
              onKeyDown={(e) => e.key === 'Enter' && submitSetup()}
            />
            {error && <p className="text-sm text-destructive">{error}</p>}
          </div>
          <div className="flex gap-3">
            <Button
              onClick={submitSetup}
              disabled={busy || !password || !confirm}
            >
              {t('common.save')}
            </Button>
            <Button variant="ghost" onClick={onBack}>
              {t('common.back')}
            </Button>
          </div>
        </>
      ) : (
        <>
          <h2 className="text-2xl font-semibold">
            {t('teacherLogin.loginTitle')}
          </h2>
          <div className="flex w-80 flex-col gap-2">
            <Label htmlFor="teacher-password">
              {t('teacherLogin.password')}
            </Label>
            <Input
              id="teacher-password"
              type="password"
              value={password}
              autoFocus
              aria-invalid={Boolean(error)}
              className={error ? 'border-destructive' : undefined}
              onChange={(e) => {
                setPassword(e.target.value);
                setError(null);
              }}
              onKeyDown={(e) => e.key === 'Enter' && submitLogin()}
            />
            {error && <p className="text-sm text-destructive">{error}</p>}
          </div>
          <div className="flex gap-3">
            <Button onClick={submitLogin} disabled={busy || !password}>
              {t('teacherLogin.login')}
            </Button>
            <Button variant="ghost" onClick={onBack}>
              {t('common.back')}
            </Button>
          </div>
        </>
      )}

      <Dialog
        open={masterPassword !== null}
        onOpenChange={(o) => {
          if (!o && okCountdown <= 0) {
            setMasterPassword(null);
            setMode('login');
          }
        }}
      >
        <DialogContent showCloseButton={false}>
          <DialogHeader>
            <DialogTitle>{t('teacherLogin.masterTitle')}</DialogTitle>
            <DialogDescription>
              {t('teacherLogin.masterDesc')}
            </DialogDescription>
          </DialogHeader>
          <div className="rounded-md border border-border bg-muted px-4 py-3 text-center font-mono text-xl tracking-widest select-all">
            {masterPassword}
          </div>
          <DialogFooter>
            <Button
              disabled={okCountdown > 0}
              onClick={() => {
                setMasterPassword(null);
                setMode('login');
              }}
            >
              {okCountdown > 0
                ? `${t('teacherLogin.ok')} (${okCountdown})`
                : t('teacherLogin.ok')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
