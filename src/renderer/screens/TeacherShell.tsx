import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from '@/renderer/components/ui/tabs';
import { Button } from '@/renderer/components/ui/button';
import StudentsPanel from '@/renderer/components/students/StudentsPanel';
import QuestionsBank from '@/renderer/components/question-bank/QuestionsBank';
import ChangePasswordDialog from '@/renderer/components/teacher/ChangePasswordDialog';
import ExamParamsPanel from '@/renderer/components/exam-params/ExamParamsPanel';
import UniversityPanel from '@/renderer/components/teacher/UniversityPanel';
import TechInfoPanel from '@/renderer/components/teacher/TechInfoPanel';

export default function TeacherShell({ onLogout }: { onLogout: () => void }) {
  const { t } = useTranslation();
  const [tab, setTab] = useState('questions');
  const [pwOpen, setPwOpen] = useState(false);

  return (
    <div className="flex h-full w-full flex-col">
      <header className="flex items-center justify-between border-b border-border px-6 py-3">
        <h1 className="text-xl font-bold">{t('teacherShell.title')}</h1>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => setPwOpen(true)}>
            {t('teacherShell.changePassword')}
          </Button>
          <Button variant="ghost" size="sm" onClick={onLogout}>
            {t('teacherShell.logout')}
          </Button>
        </div>
      </header>
      <Tabs
        value={tab}
        onValueChange={setTab}
        className="flex flex-1 flex-col px-6 pt-4"
      >
        <TabsList>
          <TabsTrigger value="students">
            {t('teacherShell.tabStudents')}
          </TabsTrigger>
          <TabsTrigger value="questions">
            {t('teacherShell.tabQuestions')}
          </TabsTrigger>
          <TabsTrigger value="exam">{t('teacherShell.tabExam')}</TabsTrigger>
          <TabsTrigger value="university">
            {t('teacherShell.tabSettings')}
          </TabsTrigger>
          <TabsTrigger value="tech">{t('teacherShell.tabTech')}</TabsTrigger>
        </TabsList>
        <TabsContent value="students" className="flex-1 overflow-auto pt-6">
          <StudentsPanel />
        </TabsContent>
        <TabsContent value="questions" className="flex-1 overflow-auto pt-6">
          <QuestionsBank />
        </TabsContent>
        <TabsContent value="exam" className="pt-6">
          <ExamParamsPanel />
        </TabsContent>
        <TabsContent value="university" className="pt-6">
          <UniversityPanel />
        </TabsContent>
        <TabsContent value="tech" className="pt-6">
          <TechInfoPanel />
        </TabsContent>
      </Tabs>
      <ChangePasswordDialog open={pwOpen} onOpenChange={setPwOpen} />
    </div>
  );
}
