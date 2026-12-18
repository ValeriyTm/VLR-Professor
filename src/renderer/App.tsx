import { useEffect, useState } from 'react';
import { Toaster } from 'sonner';
import logo from '../../logo.png';
import { Button } from './components/ui/button';
import TeacherLogin from './screens/TeacherLogin';
import TeacherShell from './screens/TeacherShell';

type Screen = 'splash' | 'menu' | 'student' | 'teacherLogin' | 'teacher';

const SPLASH_MS = 1500;

export default function App() {
  const [screen, setScreen] = useState<Screen>('splash');

  useEffect(() => {
    window.api
      ?.ping()
      .then((r) => console.log('[ipc] ping →', r))
      .catch((e) => console.error('[ipc] ping failed', e));
  }, []);

  useEffect(() => {
    if (screen !== 'splash') return;
    const t = setTimeout(() => setScreen('menu'), SPLASH_MS);
    return () => clearTimeout(t);
  }, [screen]);

  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      {screen === 'splash' && (
        <div className="flex h-screen w-full items-center justify-center">
          <img
            src={logo}
            alt="VLR Professor"
            className="max-h-[60vh] max-w-[80vw]"
          />
        </div>
      )}

      {screen === 'menu' && (
        <div className="flex h-screen w-full flex-col items-center justify-center gap-8">
          <h1 className="text-4xl font-bold tracking-wide">VLR Professor</h1>
          <div className="flex flex-col gap-4">
            <Button
              variant="default"
              className="w-64 text-lg"
              onClick={() => setScreen('student')}
            >
              Студент
            </Button>
            <Button
              variant="secondary"
              className="w-64 text-lg"
              onClick={() => setScreen('teacherLogin')}
            >
              Преподаватель
            </Button>
          </div>
        </div>
      )}

      {screen === 'student' && (
        <Placeholder title="Студент" onBack={() => setScreen('menu')} />
      )}
      {screen === 'teacherLogin' && (
        <TeacherLogin
          onLogin={() => setScreen('teacher')}
          onBack={() => setScreen('menu')}
        />
      )}
      {screen === 'teacher' && (
        <TeacherShell onLogout={() => setScreen('menu')} />
      )}

      <Toaster theme="dark" />
    </div>
  );
}

function Placeholder({ title, onBack }: { title: string; onBack: () => void }) {
  return (
    <div className="flex h-screen w-full flex-col items-center justify-center gap-6">
      <h2 className="text-3xl font-semibold">{title}</h2>
      <p className="text-muted-foreground">Раздел в разработке</p>
      <Button variant="ghost" onClick={onBack}>
        ← В главное меню
      </Button>
    </div>
  );
}
