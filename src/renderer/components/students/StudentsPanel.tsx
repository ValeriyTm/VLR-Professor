import { useState } from 'react';
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from '@/renderer/components/ui/tabs';
import StudentsTable from './StudentsTable';
import StudentsImportPanel from './StudentsImportPanel';
import StudentsTemplatePanel from './StudentsTemplatePanel';
import StatsPanel from './StatsPanel';

export default function StudentsPanel() {
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <Tabs defaultValue="list" className="flex flex-col gap-4">
      <TabsList>
        <TabsTrigger value="list">Список</TabsTrigger>
        <TabsTrigger value="template">Скачать шаблон</TabsTrigger>
        <TabsTrigger value="import">Загрузить студентов</TabsTrigger>
        <TabsTrigger value="stats">Статистика</TabsTrigger>
      </TabsList>
      <TabsContent value="list">
        <StudentsTable
          refreshKey={refreshKey}
          onChanged={() => setRefreshKey((k) => k + 1)}
        />
      </TabsContent>
      <TabsContent value="template">
        <StudentsTemplatePanel />
      </TabsContent>
      <TabsContent value="import">
        <StudentsImportPanel onImported={() => setRefreshKey((k) => k + 1)} />
      </TabsContent>
      <TabsContent value="stats">
        <StatsPanel refreshKey={refreshKey} />
      </TabsContent>
    </Tabs>
  );
}
