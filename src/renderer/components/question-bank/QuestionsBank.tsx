import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from '@/renderer/components/ui/tabs';
import QuestionsTable from './QuestionsTable';
import ImportPanel from './ImportPanel';
import TemplatePanel from './TemplatePanel';
import ThresholdsPanel from './ThresholdsPanel';

export default function QuestionsBank() {
  const { t } = useTranslation();
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <Tabs defaultValue="questions" className="flex flex-col gap-4">
      <TabsList>
        <TabsTrigger value="questions">
          {t('questionsBank.tabQuestions')}
        </TabsTrigger>
        <TabsTrigger value="template">
          {t('questionsBank.tabTemplate')}
        </TabsTrigger>
        <TabsTrigger value="import">{t('questionsBank.tabImport')}</TabsTrigger>
        <TabsTrigger value="thresholds">
          {t('questionsBank.tabThresholds')}
        </TabsTrigger>
      </TabsList>
      <TabsContent value="questions">
        <QuestionsTable refreshKey={refreshKey} />
      </TabsContent>
      <TabsContent value="template">
        <TemplatePanel />
      </TabsContent>
      <TabsContent value="import">
        <ImportPanel onImported={() => setRefreshKey((k) => k + 1)} />
      </TabsContent>
      <TabsContent value="thresholds">
        <ThresholdsPanel />
      </TabsContent>
    </Tabs>
  );
}
