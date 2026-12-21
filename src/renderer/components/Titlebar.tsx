import { useEffect, useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Copy,
  Info,
  Maximize,
  Minimize2,
  Minus,
  RefreshCw,
  Square,
  X,
} from 'lucide-react';
import { cn } from '@/renderer/lib/utils';
import logo from '../../../logo.png';
import type { WindowState } from '@/shared/types';
import AboutDialog from './AboutDialog';

const EXAM_EVENT = 'vlr:exam-active';

function TitleBarButton({
  onClick,
  disabled,
  title,
  danger,
  children,
}: {
  onClick: () => void;
  disabled?: boolean;
  title: string;
  danger?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      title={title}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        'flex h-8 w-9 items-center justify-center text-muted-foreground transition-colors',
        '[-webkit-app-region:no-drag] hover:bg-muted hover:text-foreground',
        'disabled:pointer-events-none disabled:opacity-40',
        danger && 'hover:bg-destructive hover:text-destructive-foreground',
      )}
    >
      {children}
    </button>
  );
}

export default function Titlebar() {
  const { t } = useTranslation();
  const [state, setState] = useState<WindowState>({
    maximized: false,
    fullscreen: false,
  });
  const [examActive, setExamActive] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);

  useEffect(() => {
    const off = window.api?.window.onStateChange(setState);
    const onExam = (e: Event) => {
      setExamActive(Boolean((e as CustomEvent).detail?.active));
    };
    document.addEventListener(EXAM_EVENT, onExam);
    return () => {
      off?.();
      document.removeEventListener(EXAM_EVENT, onExam);
    };
  }, []);

  const w = window.api?.window;

  return (
    <>
      <header
        className="flex h-9 w-full shrink-0 items-center border-b border-border bg-background text-foreground select-none [-webkit-app-region:drag]"
        onDoubleClick={() => void w?.toggleMaximize()}
      >
        <div className="flex min-w-0 flex-1 items-center gap-2 px-3">
          <img src={logo} alt="" className="h-5 w-5 shrink-0 object-contain" />
          <span className="truncate text-xs font-medium text-muted-foreground">
            VLR Professor
          </span>
        </div>
        <div className="flex items-center [-webkit-app-region:no-drag]">
          <button
            type="button"
            onClick={() => setAboutOpen(true)}
            className="flex h-8 items-center gap-1.5 px-3 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <Info className="h-3.5 w-3.5" />
            {t('titlebar.about')}
          </button>
          <TitleBarButton
            title={t('titlebar.reload')}
            disabled={examActive}
            onClick={() => void w?.reload()}
          >
            <RefreshCw className="h-4 w-4" />
          </TitleBarButton>
          <TitleBarButton
            title={
              state.fullscreen
                ? t('titlebar.exitFullscreen')
                : t('titlebar.fullscreen')
            }
            onClick={() => void w?.toggleFullscreen()}
          >
            {state.fullscreen ? (
              <Minimize2 className="h-4 w-4" />
            ) : (
              <Maximize className="h-4 w-4" />
            )}
          </TitleBarButton>
          <TitleBarButton
            title={t('titlebar.minimize')}
            onClick={() => void w?.minimize()}
          >
            <Minus className="h-4 w-4" />
          </TitleBarButton>
          <TitleBarButton
            title={
              state.maximized ? t('titlebar.restore') : t('titlebar.maximize')
            }
            onClick={() => void w?.toggleMaximize()}
          >
            {state.maximized ? (
              <Copy className="h-3.5 w-3.5" />
            ) : (
              <Square className="h-3.5 w-3.5" />
            )}
          </TitleBarButton>
          <TitleBarButton
            title={t('titlebar.close')}
            danger
            onClick={() => void w?.close()}
          >
            <X className="h-4 w-4" />
          </TitleBarButton>
        </div>
      </header>
      <AboutDialog open={aboutOpen} onOpenChange={setAboutOpen} />
    </>
  );
}
