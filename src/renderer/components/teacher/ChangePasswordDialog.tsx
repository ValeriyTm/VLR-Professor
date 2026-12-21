import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/renderer/components/ui/dialog';
import { Button } from '@/renderer/components/ui/button';
import { Input } from '@/renderer/components/ui/input';
import { Label } from '@/renderer/components/ui/label';

export default function ChangePasswordDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { t } = useTranslation();
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [repeat, setRepeat] = useState('');
  const [busy, setBusy] = useState(false);

  const reset = () => {
    setCurrent('');
    setNext('');
    setRepeat('');
  };

  const submit = async () => {
    if (busy) return;
    if (next !== repeat) {
      toast.error(t('changePassword.mismatch'));
      return;
    }
    setBusy(true);
    try {
      const res = await window.api.auth.changeTeacherPassword({
        current,
        next,
      });
      if (res.ok) {
        toast.success(t('changePassword.changed'));
        reset();
        onOpenChange(false);
      } else if (res.reason === 'wrong_current') {
        toast.error(t('changePassword.wrongCurrent'));
      } else {
        toast.error(t('changePassword.invalidNew'));
      }
    } catch {
      toast.error(t('changePassword.changeError'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        if (!o) reset();
        onOpenChange(o);
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t('changePassword.title')}</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="cp-current">{t('changePassword.current')}</Label>
            <Input
              id="cp-current"
              type="password"
              value={current}
              onChange={(e) => setCurrent(e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="cp-next">{t('changePassword.newPassword')}</Label>
            <Input
              id="cp-next"
              type="password"
              value={next}
              onChange={(e) => setNext(e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="cp-repeat">{t('changePassword.repeatNew')}</Label>
            <Input
              id="cp-repeat"
              type="password"
              value={repeat}
              onChange={(e) => setRepeat(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && submit()}
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            {t('common.cancel')}
          </Button>
          <Button
            onClick={submit}
            disabled={busy || !current || !next || !repeat}
          >
            {t('changePassword.change')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
