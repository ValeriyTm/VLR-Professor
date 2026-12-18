import { useState } from 'react';
import { Button } from '@/renderer/components/ui/button';
import { Input } from '@/renderer/components/ui/input';
import { Label } from '@/renderer/components/ui/label';
import logo from '../../../logo.png';

export default function TeacherLogin({
  onLogin,
  onBack,
}: {
  onLogin: () => void;
  onBack: () => void;
}) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    if (busy || !password) return;
    setBusy(true);
    try {
      const ok = await window.api.auth.verifyTeacherPassword(password);
      if (ok) {
        onLogin();
      } else {
        setError(true);
        setPassword('');
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex h-screen w-full flex-col items-center justify-center gap-8">
      <img src={logo} alt="VLR Professor" className="h-24 w-auto" />
      <h2 className="text-2xl font-semibold">Вход для преподавателя</h2>
      <div className="flex w-80 flex-col gap-2">
        <Label htmlFor="teacher-password">Пароль</Label>
        <Input
          id="teacher-password"
          type="password"
          value={password}
          autoFocus
          aria-invalid={error}
          className={error ? 'border-destructive' : undefined}
          onChange={(e) => {
            setPassword(e.target.value);
            setError(false);
          }}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
        />
        {error && <p className="text-sm text-destructive">Неверный пароль</p>}
      </div>
      <div className="flex gap-3">
        <Button onClick={submit} disabled={busy || !password}>
          Войти
        </Button>
        <Button variant="ghost" onClick={onBack}>
          ← Назад
        </Button>
      </div>
    </div>
  );
}
