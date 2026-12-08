import { Star, Target, Trophy } from 'lucide-react';
import type { ReactNode } from 'react';

import type { CharacterId } from '@/data/characters';

import { CharacterImage, SpeechBubble } from './Character';

interface ResultCardProps {
  title: string;
  score: number;
  total: number;
  xp: number;
  rating?: string;
  character: CharacterId;
  phrase: string;
  actions: ReactNode;
}

export function ResultCard({ title, score, total, xp, rating, character, phrase, actions }: ResultCardProps) {
  const percent = total > 0 ? Math.round(score / total * 100) : 0;

  return (
    <section data-ev-id="ev_8671ebb227" className="feedback-in overflow-hidden rounded-3xl border border-border bg-white" aria-live="polite">
			<div data-ev-id="ev_9bee81f069" className="grid items-center gap-6 p-6 sm:p-10 md:grid-cols-[1fr_auto]">
				<div data-ev-id="ev_f4298f244a" className="flex flex-col gap-6">
					<div data-ev-id="ev_aeddcfda03" className="flex flex-col gap-2">
						<p data-ev-id="ev_f227b72a8d" className="flex items-center gap-2 text-sm font-semibold text-primary">
							<Trophy className="h-4 w-4" aria-hidden="true" />
							Resultado
						</p>
						<h2 data-ev-id="ev_15ea4ea855" className="font-display text-3xl font-bold text-navy sm:text-4xl">{title}</h2>
						{rating && <p data-ev-id="ev_9c7ee677bf" className="font-display text-xl font-semibold text-primary">{rating}</p>}
					</div>

					<dl data-ev-id="ev_e18cae4e36" className="grid grid-cols-3 gap-3">
						<div data-ev-id="ev_76f23400db" className="rounded-2xl bg-muted p-4">
							<dt data-ev-id="ev_24a014c1fc" className="text-xs font-medium text-slate-500">Acertos</dt>
							<dd data-ev-id="ev_4d38a02db9" className="font-display text-2xl font-bold text-navy sm:text-3xl">
								{score} / {total}
							</dd>
						</div>
						<div data-ev-id="ev_2f1c419a7e" className="rounded-2xl bg-muted p-4">
							<dt data-ev-id="ev_aefc5c84fa" className="flex items-center gap-1 text-xs font-medium text-slate-500">
								<Target className="h-3.5 w-3.5" aria-hidden="true" />
								Aproveitamento
							</dt>
							<dd data-ev-id="ev_8a7141e0a8" className="font-display text-2xl font-bold text-navy sm:text-3xl">{percent}%</dd>
						</div>
						<div data-ev-id="ev_07eaa805c2" className="rounded-2xl bg-xp/25 p-4">
							<dt data-ev-id="ev_3988ca79d4" className="flex items-center gap-1 text-xs font-medium text-navy/70">
								<Star className="h-3.5 w-3.5" aria-hidden="true" />
								XP ganho
							</dt>
							<dd data-ev-id="ev_706f86cf81" className="font-display text-2xl font-bold text-navy sm:text-3xl">+{xp}</dd>
						</div>
					</dl>
					<p data-ev-id="ev_7cfbcbddae" className="text-slate-600">{percent}% de acerto</p>

					<div data-ev-id="ev_081717364c" className="flex flex-wrap gap-3">{actions}</div>
				</div>

				<div data-ev-id="ev_3e5277b4d9" className="flex flex-col items-center gap-3">
					<SpeechBubble tail="bottom">{phrase}</SpeechBubble>
					<CharacterImage id={character} className="cheer h-48 sm:h-56" />
				</div>
			</div>
		</section>);

}