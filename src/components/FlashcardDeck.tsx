import { ArrowLeft, ArrowRight, Check, RefreshCw, RotateCcw, Star } from 'lucide-react';
import { useState } from 'react';

import { VOCAB_LESSONS } from '@/data/lessons';
import { recordFlashcard, useProgress } from '@/lib/progress-store';

import { SpeakButton } from './SpeakButton';
import { Button } from './ui/button';
import { ProgressBar } from './ui/ProgressBar';

export function FlashcardDeck({ topicId }: {topicId: string;}) {
  const progress = useProgress();
  const words = VOCAB_LESSONS[topicId]?.words ?? [];
  const record = progress.flashcards[topicId];
  const knownIds = record?.known ?? [];
  const reviewIds = record?.review ?? [];

  const [mode, setMode] = useState<'all' | 'review'>('all');
  const [reviewList, setReviewList] = useState<string[]>([]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [roundDone, setRoundDone] = useState(false);
  const [justCompleted, setJustCompleted] = useState(false);

  const cardId = (en: string) => `${topicId}:${en}`;
  const cards = mode === 'review' ? words.filter((word) => reviewList.includes(cardId(word.en))) : words;
  const safeIndex = Math.min(index, Math.max(cards.length - 1, 0));
  const card = cards[safeIndex];

  function go(delta: number) {
    setFlipped(false);
    setIndex((value) => Math.max(0, Math.min(cards.length - 1, value + delta)));
  }

  function mark(known: boolean) {
    if (!card) return;
    const completedNow = recordFlashcard(topicId, cardId(card.en), known, words.length);
    if (completedNow) setJustCompleted(true);
    if (safeIndex >= cards.length - 1) {
      setRoundDone(true);
      setFlipped(false);
    } else {
      go(1);
    }
  }

  function restart(nextMode: 'all' | 'review') {
    setMode(nextMode);
    if (nextMode === 'review') setReviewList(reviewIds);
    setIndex(0);
    setFlipped(false);
    setRoundDone(false);
    setJustCompleted(false);
  }

  if (words.length === 0) return null;

  const answeredCount = knownIds.length + reviewIds.length;

  /* ---------- Fim da rodada ---------- */
  if (roundDone || !card) {
    return (
      <div data-ev-id="ev_4d0dc6b4ee" className="feedback-in flex flex-col items-center gap-5 rounded-3xl border border-border bg-white p-8 text-center sm:p-12">
				<span data-ev-id="ev_ed37119128" className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-50">
					<Check className="h-8 w-8 text-success" aria-hidden="true" />
				</span>
				<h2 data-ev-id="ev_50b9243c8c" className="font-display text-2xl font-bold text-navy sm:text-3xl">Rodada concluída!</h2>
				{justCompleted &&
        <p data-ev-id="ev_87d56907b6" className="flex items-center gap-2 rounded-xl bg-xp/25 px-4 py-2 font-display font-bold text-navy">
						<Star className="h-4 w-4 fill-navy" aria-hidden="true" />
						Deck completo: +15 XP
					</p>
        }
				<p data-ev-id="ev_7d27f56222" className="max-w-md text-slate-600">
					Você sabia <strong data-ev-id="ev_9c8ba14e57" className="text-success">{knownIds.length}</strong> e precisa revisar{' '}
					<strong data-ev-id="ev_d1061d8d45" className="text-destructive">{reviewIds.length}</strong> de {words.length} cards.
				</p>
				<div data-ev-id="ev_9474577079" className="flex flex-wrap justify-center gap-3">
					{reviewIds.length > 0 &&
          <Button onClick={() => restart('review')}>
							<RefreshCw className="h-4 w-4" aria-hidden="true" />
							Revisar marcados ({reviewIds.length})
						</Button>
          }
					<Button variant="secondary" onClick={() => restart('all')}>
						<RotateCcw className="h-4 w-4" aria-hidden="true" />
						Recomeçar deck
					</Button>
				</div>
			</div>);

  }

  const id = cardId(card.en);
  const cardStatus = knownIds.includes(id) ? 'known' : reviewIds.includes(id) ? 'review' : null;

  return (
    <div data-ev-id="ev_71f42f7b85" className="flex flex-col gap-5">
			<div data-ev-id="ev_3346da39e2" className="flex flex-col gap-2">
				<div data-ev-id="ev_077b8865b9" className="flex flex-wrap items-center justify-between gap-2 text-sm">
					<p data-ev-id="ev_859ad63f00" className="font-display font-semibold text-navy">
						Card {safeIndex + 1} de {cards.length}
						{mode === 'review' && <span data-ev-id="ev_1c2b1de159" className="ml-2 font-sans font-medium text-slate-500">· modo revisão</span>}
					</p>
					<p data-ev-id="ev_f442194d82" className="text-slate-500">
						{answeredCount} de {words.length} respondidos
					</p>
				</div>
				<ProgressBar value={(safeIndex + 1) / cards.length * 100} label="Posição no deck" size="sm" />
			</div>

			<div data-ev-id="ev_64ce85ca87" className="flip-scene mx-auto w-full max-w-xl">
				<button data-ev-id="ev_be6667e37d"
        type="button"
        onClick={() => setFlipped((value) => !value)}
        aria-label={flipped ? `Verso: ${card.pt}. Toque para ver a frente` : `Frente: What does ${card.en} mean? Toque para virar`}
        className={`flip-card block h-72 w-full rounded-3xl text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/40 sm:h-80 ${flipped ? 'is-flipped' : ''}`}>
          
					<span data-ev-id="ev_682d49e792" className="flip-face flex flex-col justify-between rounded-3xl border-2 border-navy bg-white p-6 shadow-[0_6px_0_#172554] sm:p-8">
						<span data-ev-id="ev_45bd2b8f74" className="flex items-center justify-between text-xs font-semibold text-slate-500">
							Frente
							{cardStatus &&
              <span data-ev-id="ev_78f3357bf4"
              className={`rounded-md px-2 py-1 ${cardStatus === 'known' ? 'bg-green-50 text-success' : 'bg-red-50 text-destructive'}`}>
                
									{cardStatus === 'known' ? 'Você sabia' : 'Revisar'}
								</span>
              }
						</span>
						<span data-ev-id="ev_6e254d2d39" lang="en" className="text-center font-display text-3xl font-bold text-navy text-balance sm:text-4xl">
							What does &ldquo;{card.en}&rdquo; mean?
						</span>
						<span data-ev-id="ev_416860efd8" className="text-center text-sm text-slate-500">Toque no card para virar</span>
					</span>
					<span data-ev-id="ev_2dd99649ac" className="flip-face flip-back flex flex-col justify-between rounded-3xl border-2 border-navy bg-navy p-6 text-white shadow-[0_6px_0_#0b1235] sm:p-8">
						<span data-ev-id="ev_28fce7d8f8" className="text-xs font-semibold text-blue-100/70">Verso</span>
						<span data-ev-id="ev_df62cbfab9" className="flex flex-col items-center gap-3 text-center">
							<span data-ev-id="ev_4757641635" className="font-display text-4xl font-bold text-xp sm:text-5xl">{card.pt}</span>
							<span data-ev-id="ev_4537806b0e" lang="en" className="text-base text-blue-50">
								&ldquo;{card.example}&rdquo;
							</span>
						</span>
						<span data-ev-id="ev_c75bb04730" className="text-center text-sm text-blue-100/70">{card.en}</span>
					</span>
				</button>
			</div>

			<div data-ev-id="ev_3bf78f0b30" className="mx-auto flex w-full max-w-xl flex-col gap-3">
				<div data-ev-id="ev_bb5353790b" className="grid grid-cols-2 gap-3">
					<Button variant="secondary" onClick={() => mark(false)}>
						<RefreshCw className="h-4 w-4" aria-hidden="true" />
						Preciso revisar
					</Button>
					<Button onClick={() => mark(true)}>
						<Check className="h-4 w-4" aria-hidden="true" />
						Eu sabia
					</Button>
				</div>
				<div data-ev-id="ev_dfea937f4d" className="flex items-center justify-between gap-2">
					<Button variant="ghost" size="sm" onClick={() => go(-1)} disabled={safeIndex === 0}>
						<ArrowLeft className="h-4 w-4" aria-hidden="true" />
						Anterior
					</Button>
					<div data-ev-id="ev_6290fa797b" className="flex items-center gap-1">
						<SpeakButton text={card.en} />
						<Button variant="ghost" size="sm" onClick={() => setFlipped((value) => !value)}>
							<RotateCcw className="h-4 w-4" aria-hidden="true" />
							Virar
						</Button>
					</div>
					<Button variant="ghost" size="sm" onClick={() => go(1)} disabled={safeIndex >= cards.length - 1}>
						Próxima
						<ArrowRight className="h-4 w-4" aria-hidden="true" />
					</Button>
				</div>
			</div>
		</div>);

}