import { ArrowRight, CircleCheck, CircleX, Lightbulb, Star } from 'lucide-react';

import { CharacterImage } from '../Character';
import { Button } from '../ui/button';

export type FeedbackStatus = 'correct' | 'retryCorrect' | 'wrong' | 'revealed';

interface Props {
  status: FeedbackStatus;
  answerText: string;
  explanation?: string;
  matchFinished?: boolean;
  isLast: boolean;
  onNext: () => void;
}

export function Feedback({ status, answerText, explanation, matchFinished, isLast, onNext }: Props) {
  const positive = status === 'correct' || status === 'retryCorrect';
  const canContinue = status !== 'wrong';

  return (
    <div data-ev-id="ev_123c2b1a4d"
    role="status"
    aria-live="polite"
    className={`feedback-in mt-6 flex flex-col gap-4 rounded-2xl border-2 p-5 sm:flex-row sm:items-center ${
    positive ? 'border-success/40 bg-green-50' : 'border-destructive/30 bg-red-50'}`
    }>
      
			{status === 'correct' && <CharacterImage id="bunny" className="cheer hidden h-24 sm:block" decorative />}
			<div data-ev-id="ev_518b22d87b" className="flex flex-1 items-start gap-3">
				{positive ?
        <CircleCheck className="mt-0.5 h-7 w-7 shrink-0 text-success" aria-hidden="true" /> :

        <CircleX className="mt-0.5 h-7 w-7 shrink-0 text-destructive" aria-hidden="true" />
        }
				<div data-ev-id="ev_e5a96d1a9b" className="flex flex-col gap-1">
					<p data-ev-id="ev_a368f81b8f" className={`font-display text-xl font-bold ${positive ? 'text-success' : 'text-destructive'}`}>
						{positive ? 'Resposta correta!' : 'Não foi dessa vez!'}
					</p>
					{status === 'correct' &&
          <p data-ev-id="ev_ae1fa2170f" className="flex items-center gap-1.5 font-display font-bold text-navy">
							<Star className="h-4 w-4 fill-xp text-[#ca8a04]" aria-hidden="true" />
							+10 XP
						</p>
          }
					{status === 'retryCorrect' &&
          <p data-ev-id="ev_93277e4fba" className="text-sm text-slate-600">Você acertou na segunda tentativa. O XP vale só na primeira, mas continue assim!</p>
          }
					{status === 'wrong' && <p data-ev-id="ev_47bf42d1e8" className="text-slate-700">Tente novamente.</p>}
					{status === 'revealed' &&
          <p data-ev-id="ev_a14dc9a923" className="text-slate-700">
							{matchFinished ? 'Você completou com alguns erros. ' : ''}
							Resposta correta:{' '}
							<strong data-ev-id="ev_5b8c401b77" lang="en" className="font-semibold text-navy">
								{answerText}
							</strong>
						</p>
          }
					{explanation && status !== 'wrong' &&
          <p data-ev-id="ev_526482475e" className="mt-1 flex items-start gap-1.5 text-sm text-slate-600">
							<Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#ca8a04]" aria-hidden="true" />
							{explanation}
						</p>
          }
				</div>
			</div>
			{canContinue &&
      <Button onClick={onNext} variant={positive ? 'primary' : 'dark'} className="shrink-0" autoFocus>
					{isLast ? 'Ver resultado' : 'Próxima questão'}
					<ArrowRight className="h-4 w-4" aria-hidden="true" />
				</Button>
      }
		</div>);

}