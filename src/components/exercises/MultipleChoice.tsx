import { useState } from 'react';

import type { ImageQuestion, MCQuestion } from '@/data/questions';

import { Button } from '../ui/button';

import { LETTERS, OptionButton, QuestionHeading, QuestionVisual, type OptionState } from './QuestionParts';

interface Props {
  question: MCQuestion | ImageQuestion;
  options: string[];
  locked: boolean;
  onSubmit: (correct: boolean) => void;
}

export function MultipleChoice({ question, options, locked, onSubmit }: Props) {
  const [selected, setSelected] = useState<string | null>(null);
  const [wrongPicks, setWrongPicks] = useState<string[]>([]);

  function check() {
    if (!selected || locked) return;
    const correct = selected === question.answer;
    if (!correct) {
      setWrongPicks((prev) => [...prev, selected]);
      setSelected(null);
    }
    onSubmit(correct);
  }

  function stateFor(option: string): OptionState {
    if (locked && option === question.answer) return 'correct';
    if (wrongPicks.includes(option)) return 'wrong';
    if (selected === option) return 'selected';
    if (locked) return 'dim';
    return 'idle';
  }

  const instruction =
  question.type === 'image' ?
  'Observe a imagem e escolha a alternativa correta:' :
  question.instruction ?? 'Escolha a alternativa correta:';

  return (
    <div data-ev-id="ev_71aaafd844" className="flex flex-col gap-6">
			<QuestionHeading instruction={instruction} prompt={question.prompt} />
			{question.type === 'image' && <QuestionVisual image={question.image} />}
			<div data-ev-id="ev_22bf6ec6e2" className="grid gap-3 sm:grid-cols-2" role="group" aria-label="Alternativas">
				{options.map((option, index) =>
        <OptionButton
          key={option}
          label={option}
          letter={LETTERS[index]}
          state={stateFor(option)}
          disabled={locked || wrongPicks.includes(option)}
          onClick={() => setSelected(option)} />

        )}
			</div>
			{!locked &&
      <Button onClick={check} disabled={!selected} className="self-start">
					Verificar
				</Button>
      }
		</div>);

}