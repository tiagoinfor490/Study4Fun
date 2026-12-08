import { Check } from 'lucide-react';
import { useRef, useState } from 'react';

import type { MatchQuestion } from '@/data/questions';

import { QuestionHeading } from './QuestionParts';

interface Props {
  question: MatchQuestion;
  right: string[];
  locked: boolean;
  /** final = true: a atividade termina mesmo com erros. */
  onSubmit: (correct: boolean, final?: boolean) => void;
}

const ITEM =
'flex min-h-14 w-full items-center justify-between gap-2 rounded-xl border-2 px-4 py-3 text-left font-display text-base font-semibold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 disabled:cursor-default';

export function MatchPairs({ question, right, locked, onSubmit }: Props) {
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [wrongRight, setWrongRight] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);

  const pairMap = new Map(question.pairs);
  const matchedRight = matched.map((left) => pairMap.get(left));

  function chooseRight(value: string) {
    if (!selectedLeft || locked) return;
    if (pairMap.get(selectedLeft) === value) {
      const next = [...matched, selectedLeft];
      setMatched(next);
      setSelectedLeft(null);
      if (next.length === question.pairs.length) onSubmit(mistakes === 0, true);
    } else {
      setMistakes((count) => count + 1);
      setWrongRight(value);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setWrongRight(null), 700);
    }
  }

  return (
    <div data-ev-id="ev_ff456a9779" className="flex flex-col gap-6">
			<QuestionHeading instruction="Relacione as colunas: escolha um item à esquerda e depois o seu par à direita." />
			<div data-ev-id="ev_9d73d95e25" className="grid grid-cols-2 gap-3 sm:gap-6">
				<ul data-ev-id="ev_cb44b19745" className="flex flex-col gap-3" aria-label="Coluna A">
					{question.pairs.map(([left]) => {
            const isMatched = matched.includes(left);
            const isSelected = selectedLeft === left;
            return (
              <li data-ev-id="ev_c0d8d8c4be" key={left}>
								<button data-ev-id="ev_69fb90793c"
                type="button"
                lang="en"
                disabled={isMatched || locked}
                aria-pressed={isSelected}
                onClick={() => setSelectedLeft(left)}
                className={`${ITEM} ${
                isMatched ?
                'border-success bg-green-50 text-success' :
                isSelected ?
                'border-primary bg-[#eff6ff] text-navy ring-2 ring-primary/20' :
                'border-border bg-white text-navy hover:border-primary/50'}`
                }>
                  
									{left}
									{isMatched && <Check className="h-5 w-5" aria-label="Par encontrado" />}
								</button>
							</li>);

          })}
				</ul>
				<ul data-ev-id="ev_ae5e061b88" className="flex flex-col gap-3" aria-label="Coluna B">
					{right.map((value) => {
            const isMatched = matchedRight.includes(value);
            const isWrong = wrongRight === value;
            return (
              <li data-ev-id="ev_5ab9ec2b37" key={value}>
								<button data-ev-id="ev_985f2eae9e"
                type="button"
                disabled={isMatched || locked || !selectedLeft}
                onClick={() => chooseRight(value)}
                className={`${ITEM} ${
                isMatched ?
                'border-success bg-green-50 text-success' :
                isWrong ?
                'option-shake border-destructive bg-red-50 text-destructive' :
                'border-border bg-white text-navy enabled:hover:border-primary/50 disabled:opacity-70'}`
                }>
                  
									{value}
									{isMatched && <Check className="h-5 w-5" aria-label="Par encontrado" />}
									{isWrong && <span data-ev-id="ev_29704e3864" className="text-xs">Não combina</span>}
								</button>
							</li>);

          })}
				</ul>
			</div>
			<p data-ev-id="ev_20a2be605a" className="text-sm text-slate-500" aria-live="polite">
				{matched.length} de {question.pairs.length} pares · {mistakes} {mistakes === 1 ? 'erro' : 'erros'}
			</p>
		</div>);

}