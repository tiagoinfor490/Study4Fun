import { RotateCcw } from 'lucide-react';
import { useState } from 'react';

import type { OrderQuestion } from '@/data/questions';
import { normalizeAnswer, type WordToken } from '@/lib/question-utils';

import { Button } from '../ui/button';

import { QuestionHeading } from './QuestionParts';

interface Props {
  question: OrderQuestion;
  words: WordToken[];
  locked: boolean;
  onSubmit: (correct: boolean) => void;
}

const CHIP =
'rounded-xl border-2 border-navy bg-white px-4 py-2.5 font-display text-base font-semibold text-navy shadow-[0_3px_0_#172554] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 active:translate-y-[2px] active:shadow-none disabled:pointer-events-none';

export function WordOrder({ question, words, locked, onSubmit }: Props) {
  const [picked, setPicked] = useState<number[]>([]);
  const byId = new Map(words.map((token) => [token.id, token.text]));
  const bank = words.filter((token) => !picked.includes(token.id));

  function check() {
    if (locked || picked.length === 0) return;
    const built = picked.map((id) => byId.get(id) ?? '').join(' ');
    onSubmit(normalizeAnswer(built) === normalizeAnswer(question.answer));
  }

  return (
    <div data-ev-id="ev_0494d4bacd" className="flex flex-col gap-6">
			<QuestionHeading instruction="Organize as palavras para formar a frase:" />

			<div data-ev-id="ev_4923710792"
      lang="en"
      aria-label="Sua frase"
      className="flex min-h-20 flex-wrap items-center gap-2 rounded-2xl border-2 border-dashed border-primary/40 bg-[#eff6ff] p-3">
        
				{picked.length === 0 && <span data-ev-id="ev_f9c6ac36b7" className="px-2 text-sm text-slate-500">Toque nas palavras abaixo para montar a frase</span>}
				{picked.map((id) =>
        <button data-ev-id="ev_6fc4f98ab3"
        key={id}
        type="button"
        disabled={locked}
        onClick={() => setPicked((prev) => prev.filter((item) => item !== id))}
        className={CHIP}
        aria-label={`Remover "${byId.get(id)}"`}>
          
						{byId.get(id)}
					</button>
        )}
			</div>

			<div data-ev-id="ev_9c6466fc26" lang="en" className="flex min-h-14 flex-wrap gap-2" aria-label="Palavras disponíveis">
				{bank.map((token) =>
        <button data-ev-id="ev_7fc8a12061"
        key={token.id}
        type="button"
        disabled={locked}
        onClick={() => setPicked((prev) => [...prev, token.id])}
        className={CHIP}>
          
						{token.text}
					</button>
        )}
			</div>

			{!locked &&
      <div data-ev-id="ev_c5b5b5bfee" className="flex flex-wrap gap-3">
					<Button onClick={check} disabled={picked.length !== words.length}>
						Verificar
					</Button>
					<Button variant="ghost" onClick={() => setPicked([])} disabled={picked.length === 0}>
						<RotateCcw className="h-4 w-4" aria-hidden="true" />
						Limpar
					</Button>
				</div>
      }
		</div>);

}