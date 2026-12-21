import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Toaster } from 'sonner';
import logo from '../../logo.png';
import { setLanguage } from './i18n';
import { Button } from './components/ui/button';
import TeacherLogin from './screens/TeacherLogin';
import TeacherShell from './screens/TeacherShell';
import StudentLogin from './screens/StudentLogin';
import StudentShell from './screens/StudentShell';
import Titlebar from './components/Titlebar';
import type { StudentRecord } from '../shared/types';

type Screen =
  | 'splash'
  | 'menu'
  | 'studentLogin'
  | 'student'
  | 'teacherLogin'
  | 'teacher';

const SPLASH_MS = 1500;
const FADE_MS = 400;

export default function App() {
  const { t } = useTranslation();
  const [screen, setScreen] = useState<Screen>('splash');
  const [student, setStudent] = useState<StudentRecord | null>(null);
  const [logoVisible, setLogoVisible] = useState(false);
  const [universityName, setUniversityName] = useState('');

  useEffect(() => {
    window.api
      ?.ping()
      ?.then((r) => console.log('[ipc] ping →', r))
      .catch((e) => console.error('[ipc] ping failed', e));
  }, []);

  // Язык интерфейса: настройка из БД ?? детект локали ОС (main).
  useEffect(() => {
    window.api.db.settings
      .getLanguage()
      .then(setLanguage)
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (screen !== 'menu') return;
    window.api.db.settings
      .getUniversityName()
      .then(setUniversityName)
      .catch(() => setUniversityName(''));
  }, [screen]);

  useEffect(() => {
    if (screen !== 'splash') return;
    const raf = requestAnimationFrame(() => setLogoVisible(true));
    const fadeOut = setTimeout(() => setLogoVisible(false), SPLASH_MS);
    const done = setTimeout(() => setScreen('menu'), SPLASH_MS + FADE_MS);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(fadeOut);
      clearTimeout(done);
    };
  }, [screen]);

  return (
    <div className="flex h-screen w-full flex-col bg-background text-foreground">
      <Titlebar />
      <div className="flex min-h-0 flex-1 flex-col">
        {screen === 'splash' && (
          <div className="flex h-full w-full items-center justify-center">
            <img
              src={logo}
              alt="VLR Professor"
              className={`max-h-[60vh] max-w-[80vw] transition-opacity duration-500 ${logoVisible ? 'opacity-100' : 'opacity-0'}`}
            />
          </div>
        )}

        {screen === 'menu' && (
          <div className="flex h-full w-full flex-col items-center justify-center gap-8">
            <h1 className="text-4xl font-bold tracking-wide">VLR Professor</h1>
            {universityName && (
              <p className="text-lg text-muted-foreground">{universityName}</p>
            )}
            <div className="flex flex-col gap-4">
              <Button
                variant="default"
                className="w-64 text-lg"
                onClick={() => setScreen('studentLogin')}
              >
                {t('menu.student')}
              </Button>
              <Button
                variant="secondary"
                className="w-64 text-lg"
                onClick={() => setScreen('teacherLogin')}
              >
                {t('menu.teacher')}
              </Button>
            </div>
          </div>
        )}

        {screen === 'studentLogin' && (
          <StudentLogin
            onLogin={(s) => {
              setStudent(s);
              setScreen('student');
            }}
            onBack={() => setScreen('menu')}
          />
        )}
        {screen === 'student' && student && (
          <StudentShell
            student={student}
            onLogout={() => {
              setStudent(null);
              setScreen('menu');
            }}
          />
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
    </div>
  );
}
