import { useEffect, useState } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/renderer/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/renderer/components/ui/table';
import type { QuestionRecord } from '@/shared/types';

const ANSWER_LETTERS = ['A', 'B', 'C', 'D'];
const ALL = '__all__';

export default function QuestionsTable({ refreshKey }: { refreshKey: number }) {
  const [questions, setQuestions] = useState<QuestionRecord[]>([]);
  const [chapters, setChapters] = useState<string[]>([]);
  const [disciplines, setDisciplines] = useState<string[]>([]);
  const [chapter, setChapter] = useState<string>(ALL);
  const [discipline, setDiscipline] = useState<string>(ALL);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.api.db.questions
      .disciplines()
      .then(setDisciplines)
      .catch(() => setDisciplines([]));
  }, [refreshKey]);

  // список глав зависит от выбранной дисциплины
  useEffect(() => {
    window.api.db.questions
      .chapters(discipline === ALL ? undefined : discipline)
      .then(setChapters)
      .catch(() => setChapters([]));
  }, [discipline, refreshKey]);

  const onDisciplineChange = (value: string) => {
    setDiscipline(value);
    setChapter(ALL);
  };

  useEffect(() => {
    setLoading(true);
    window.api.db.questions
      .list(
        chapter === ALL ? undefined : chapter,
        discipline === ALL ? undefined : discipline,
      )
      .then(setQuestions)
      .catch(() => setQuestions([]))
      .finally(() => setLoading(false));
  }, [chapter, discipline, refreshKey]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-sm text-muted-foreground">Дисциплина:</span>
        <Select value={discipline} onValueChange={onDisciplineChange}>
          <SelectTrigger className="w-56">
            <SelectValue placeholder="Все дисциплины" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>Все дисциплины</SelectItem>
            {disciplines.map((d) => (
              <SelectItem key={d} value={d}>
                {d}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <span className="text-sm text-muted-foreground">Глава:</span>
        <Select value={chapter} onValueChange={setChapter}>
          <SelectTrigger className="w-56">
            <SelectValue placeholder="Все главы" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>Все главы</SelectItem>
            {chapters.map((c) => (
              <SelectItem key={c} value={c}>
                {c}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <span className="text-sm text-muted-foreground">
          {questions.length} вопросов
        </span>
      </div>

      <div className="max-h-[70vh] overflow-auto rounded-md border border-border">
        <Table containerClassName="overflow-visible" className="table-fixed">
          <TableHeader>
            <TableRow>
              <TableHead className="sticky top-0 h-auto whitespace-normal break-words w-[10%] bg-background">
                Дисциплина
              </TableHead>
              <TableHead className="sticky top-0 h-auto whitespace-normal break-words w-[10%] bg-background">
                Глава
              </TableHead>
              <TableHead className="sticky top-0 h-auto whitespace-normal break-words bg-background">
                Вопрос
              </TableHead>
              <TableHead className="sticky top-0 h-auto whitespace-normal break-words w-[8%] bg-background">
                Примечание
              </TableHead>
              <TableHead className="sticky top-0 h-auto whitespace-normal break-words w-[8%] bg-background">
                Изображение
              </TableHead>
              <TableHead className="sticky top-0 h-auto whitespace-normal break-words w-[10%] bg-background">
                A
              </TableHead>
              <TableHead className="sticky top-0 h-auto whitespace-normal break-words w-[10%] bg-background">
                B
              </TableHead>
              <TableHead className="sticky top-0 h-auto whitespace-normal break-words w-[10%] bg-background">
                C
              </TableHead>
              <TableHead className="sticky top-0 h-auto whitespace-normal break-words w-[10%] bg-background">
                D
              </TableHead>
              <TableHead className="sticky top-0 h-auto whitespace-normal break-words w-[5%] bg-background">
                Ответ
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading && (
              <TableRow>
                <TableCell
                  colSpan={10}
                  className="text-center text-muted-foreground"
                >
                  Загрузка…
                </TableCell>
              </TableRow>
            )}
            {!loading && questions.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={10}
                  className="text-center text-muted-foreground"
                >
                  Банк вопросов пуст — загрузите xlsx-файл
                </TableCell>
              </TableRow>
            )}
            {!loading &&
              questions.map((q) => (
                <TableRow key={q.id}>
                  <TableCell className="align-top break-words whitespace-normal">
                    {q.discipline}
                  </TableCell>
                  <TableCell className="align-top break-words whitespace-normal">
                    {q.chapter}
                  </TableCell>
                  <TableCell className="align-top break-words whitespace-normal">
                    {q.text}
                  </TableCell>
                  <TableCell className="align-top break-words whitespace-normal text-muted-foreground">
                    {q.note}
                  </TableCell>
                  <TableCell className="align-top break-all whitespace-normal text-muted-foreground">
                    {q.image || '—'}
                  </TableCell>
                  <TableCell className="align-top break-words whitespace-normal">
                    {q.optionA}
                  </TableCell>
                  <TableCell className="align-top break-words whitespace-normal">
                    {q.optionB}
                  </TableCell>
                  <TableCell className="align-top break-words whitespace-normal">
                    {q.optionC}
                  </TableCell>
                  <TableCell className="align-top break-words whitespace-normal">
                    {q.optionD}
                  </TableCell>
                  <TableCell className="align-top font-semibold whitespace-normal">
                    {ANSWER_LETTERS[q.correctAnswer - 1] ?? q.correctAnswer}
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
