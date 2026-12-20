import { describe, it, expect } from 'vitest';
import {
  shuffle,
  sampleQuestions,
  buildServerQuestion,
  toPublicOptions,
  correctKeyOf,
  gradeFor,
  computeScore,
} from '../main/exam/engine';
import type { QuestionRecord } from '../shared/types';
import type { ServerQuestion } from '../main/exam/engine';

const q = (id: number, correct = 1): QuestionRecord => ({
  id,
  discipline: 'Д1',
  chapter: 'Г1',
  text: `Вопрос ${id}`,
  optionA: 'a',
  optionB: 'b',
  optionC: 'c',
  optionD: 'd',
  correctAnswer: correct,
  note: '',
  image: '',
});

describe('shuffle', () => {
  it('сохраняет все элементы', () => {
    const arr = [1, 2, 3, 4, 5];
    expect([...shuffle(arr)].sort()).toEqual(arr);
    expect(arr).toEqual([1, 2, 3, 4, 5]); // не мутирует вход
  });

  it('с инъецией rng даёт детерминированный результат', () => {
    const rng = () => 0;
    expect(shuffle([1, 2, 3, 4], rng)).toEqual([2, 3, 4, 1]);
  });
});

describe('sampleQuestions', () => {
  it('возвращает count элементов без повторов', () => {
    const items = Array.from({ length: 20 }, (_, i) => i);
    const s = sampleQuestions(items, 10);
    expect(s).toHaveLength(10);
    expect(new Set(s).size).toBe(10);
  });

  it('возвращает все элементы если их меньше count', () => {
    expect(sampleQuestions([1, 2, 3], 10)).toHaveLength(3);
  });

  it('бросает ошибку на пустом банке', () => {
    expect(() => sampleQuestions([], 5)).toThrow();
  });
});

describe('buildServerQuestion / toPublicOptions', () => {
  it('варианты содержат все 4 ключа и текст', () => {
    const sq = buildServerQuestion(q(1));
    const pub = toPublicOptions(sq.options);
    expect(pub.map((o) => o.key).sort()).toEqual(['A', 'B', 'C', 'D']);
    expect(pub.map((o) => o.text).sort()).toEqual(['a', 'b', 'c', 'd']);
  });

  it('буквы A–D идут по порядку позиций после перемешивания', () => {
    for (let seed = 0; seed < 20; seed++) {
      const sq = buildServerQuestion(q(seed + 1, (seed % 4) + 1));
      expect(sq.options.map((o) => o.key)).toEqual(['A', 'B', 'C', 'D']);
      // ровно один правильный
      expect(sq.options.filter((o) => o.correct)).toHaveLength(1);
    }
  });

  it('correctKeyOf находит верный вариант для любого correctAnswer', () => {
    for (const correct of [1, 2, 3, 4]) {
      const sq = buildServerQuestion(q(1, correct));
      const key = correctKeyOf(sq);
      const opt = sq.options.find((o) => o.key === key)!;
      expect(opt.correct).toBe(true);
    }
  });
});

describe('gradeFor', () => {
  const t = { grade5Percent: 90, grade4Percent: 75, grade3Percent: 60 };
  it('границы порогов', () => {
    expect(gradeFor(100, t)).toBe('5');
    expect(gradeFor(90, t)).toBe('5');
    expect(gradeFor(89, t)).toBe('4');
    expect(gradeFor(75, t)).toBe('4');
    expect(gradeFor(74, t)).toBe('3');
    expect(gradeFor(60, t)).toBe('3');
    expect(gradeFor(59, t)).toBe('2');
    expect(gradeFor(0, t)).toBe('2');
  });
});

describe('computeScore', () => {
  const makeQuestions = (): ServerQuestion[] =>
    [1, 2, 3, 4].map((id) => buildServerQuestion(q(id)));

  it('считает верные по ключам независимо от порядка вариантов', () => {
    const questions = makeQuestions();
    const answers = Object.fromEntries(
      questions.map((qq) => [qq.id, correctKeyOf(qq)]),
    );
    const res = computeScore(questions, answers);
    expect(res).toEqual({ correct: 4, total: 4, percent: 100 });
  });

  it('неотвеченные и неверные считаются неправильными', () => {
    const questions = makeQuestions();
    const answers: Record<number, 'A' | 'B' | 'C' | 'D'> = {};
    // отвечаем только на первый вопрос — верно
    const first = questions[0];
    const wrongKey = first.options.find((o) => !o.correct)!.key;
    answers[first.id] = wrongKey;
    answers[questions[1].id] = correctKeyOf(questions[1]);
    const res = computeScore(questions, answers);
    expect(res.correct).toBe(1);
    expect(res.total).toBe(4);
    expect(res.percent).toBe(25); // ceil(1/4*100)
  });

  it('percent округляется вверх', () => {
    const questions = makeQuestions();
    const answers: Record<number, 'A' | 'B' | 'C' | 'D'> = {
      [questions[0].id]: correctKeyOf(questions[0]),
    };
    // 1/4 = 25 ровно; проверим ceil на 1/3-подобном: 1 верный из 4 → уже 25
    // добавим сценарий: 2 верных из 3
    const three = questions.slice(0, 3);
    const ans3: Record<number, 'A' | 'B' | 'C' | 'D'> = {
      [three[0].id]: correctKeyOf(three[0]),
      [three[1].id]: correctKeyOf(three[1]),
    };
    expect(computeScore(three, ans3).percent).toBe(67); // ceil(66.67)
    expect(computeScore(questions, answers).percent).toBe(25);
  });
});
