import { useId, useState } from 'react';

import type { FillQuestion } from '@/data/questions';
import { normalizeAnswer } from '@/lib/question-utils';

import { Button } from '../ui/button';

import { QuestionHeading } from './QuestionParts';

interface Props {
  question: FillQuestion;
  locked: boolean;
  onSubmit: (correct: boolean) => void;
}

export function FillBlank({ question, locked, onSubmit }: Props) {
  const [value, setValue] = useState('');
  const inputId = useId();

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (locked || !value.trim()) return;
    const correct = question.answers.some((answer) => normalizeAnswer(answer) === normalizeAnswer(value));
    onSubmit(correct);
  }

  return (
    <form data-ev-id="ev_eb555dcd62" onSubmit={handleSubmit} className="flex flex-col gap-6">
			<QuestionHeading instruction="Complete a frase:" prompt={question.prompt} />
			<div data-ev-id="ev_a0c2529e6b" className="flex flex-col gap-2">
				<label data-ev-id="ev_87485c36ef" htmlFor={inputId} className="text-sm font-medium text-slate-600">
					Sua resposta (em inglês)
				</label>
				<input data-ev-id="ev_48875316be"
        id={inputId}
        type="text"
        lang="en"
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
        value={value}
        disabled={locked}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Digite a palavra que falta"
        className="h-14 w-full max-w-md rounded-xl border-2 border-border bg-white px-4 font-display text-lg font-semibold text-navy outline-none transition-colors placeholder:font-sans placeholder:text-base placeholder:font-normal placeholder:text-slate-400 focus:border-primary focus:ring-4 focus:ring-primary/20 disabled:bg-muted" />
        
			</div>
			{!locked &&
      <Button type="submit" disabled={!value.trim()} className="self-start">
					Verificar
				</Button>
      }
    </form>
  );
}