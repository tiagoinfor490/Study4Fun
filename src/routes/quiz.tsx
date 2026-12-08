import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, CircleCheck, CircleX, Lightbulb, ListChecks, Play, RotateCcw, Signal, Star } from 'lucide-react';
import { useState } from 'react';

import { AppShell } from '../components/AppShell';
import { CharacterImage, SpeechBubble } from '../components/Character';
import { LETTERS, OptionButton, QuestionHeading, QuestionVisual, type OptionState } from '../components/exercises/QuestionParts';
import { ResultCard } from '../components/ResultCard';
import { Button, buttonClasses } from '../components/ui/button';
import { ProgressBar } from '../components/ui/ProgressBar';
import { getQuizPool, type ImageQuestion, type MCQuestion } from '../data/questions';
import { getTopic } from '../data/topics';
import { recordQuiz, registerAnswer, useProgress, XP_REWARDS } from '../lib/progress-store';
import { shuffle } from '../lib/question-utils';
import { pageHead } from '../lib/seo';

export const Route = createFileRoute('/quiz')({
  head: () =>
  pageHead(
    'Quiz de Inglês | Study4Fun',
    'Teste seus conhecimentos com 10 perguntas aleatórias de gramática e vocabulário. Ganhe XP e veja sua classificação.',
    '/quiz'
  ),
  component: QuizPage
});

const QUIZ_SIZE = 10;

interface QuizItem {
  question: MCQuestion | ImageQuestion;
  options: string[];
}

/** Sorteia perguntas evitando repetir as do último quiz. */
function buildQuiz(recentIds: string[]): QuizItem[] {
  const pool = getQuizPool();
  const fresh = shuffle(pool.filter((question) => !recentIds.includes(question.id)));
  const recent = shuffle(pool.filter((question) => recentIds.includes(question.id)));
  return [...fresh, ...recent].slice(0, QUIZ_SIZE).map((question) => ({ question, options: shuffle(question.options) }));
}

function getRating(percent: number) {
  if (percent >= 90) return 'Excelente!';
  if (percent >= 70) return 'Muito bem!';
  if (percent >= 50) return 'Continue praticando!';
  return 'Continue estudando!';
}

function QuizPage() {
  const progress = useProgress();
  const [items, setItems] = useState<QuizItem[] | null>(null);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  function start() {
    setItems(buildQuiz(progress.recentQuizIds));
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  }

  function choose(option: string) {
    if (!items || selected) return;
    const correct = option === items[index].question.answer;
    setSelected(option);
    if (correct) setScore((value) => value + 1);
    registerAnswer(correct);
  }

  function next() {
    if (!items) return;
    if (index >= items.length - 1) {
      recordQuiz(
        score,
        items.length,
        items.map((item) => item.question.id)
      );
      setFinished(true);
      return;
    }
    setIndex((value) => value + 1);
    setSelected(null);
  }

  /* ---------- Tela inicial ---------- */
  if (!items) {
    const lastQuiz = progress.quizzes[progress.quizzes.length - 1];
    return (
      <AppShell>
				<section data-ev-id="ev_39695ab8c8" className="overflow-hidden rounded-3xl bg-navy text-white">
					<div data-ev-id="ev_245a8b20e2" className="grid items-center gap-6 p-6 sm:p-10 md:grid-cols-[1fr_auto] lg:p-14">
						<div data-ev-id="ev_ed035bd5f6" className="flex flex-col gap-6">
							<p data-ev-id="ev_cbafdb2229" className="font-display text-sm font-semibold text-xp">Quiz · com a Nina</p>
							<h1 data-ev-id="ev_8bcc397e54" className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">Quiz de Inglês</h1>
							<p data-ev-id="ev_8aca1b876f" className="max-w-lg text-lg text-blue-100/85">
								Um desafio com perguntas sorteadas de todos os conteúdos. Uma tentativa por pergunta — mostre o que você sabe!
							</p>
							<dl data-ev-id="ev_7ec5cf70b3" className="flex flex-wrap gap-3">
								<div data-ev-id="ev_d466597ef3" className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5">
									<ListChecks className="h-5 w-5 text-xp" aria-hidden="true" />
									<dt data-ev-id="ev_0c95d139c3" className="sr-only">Quantidade</dt>
									<dd data-ev-id="ev_e4cf21f1c2" className="font-display font-semibold">{QUIZ_SIZE} perguntas</dd>
								</div>
								<div data-ev-id="ev_c351820769" className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5">
									<Signal className="h-5 w-5 text-xp" aria-hidden="true" />
									<dt data-ev-id="ev_3c52b51c3e" className="sr-only">Nível</dt>
									<dd data-ev-id="ev_60c94c5a90" className="font-display font-semibold">Nível: Iniciante</dd>
								</div>
								<div data-ev-id="ev_e1e330ea22" className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5">
									<Star className="h-5 w-5 fill-xp text-xp" aria-hidden="true" />
									<dt data-ev-id="ev_01f50dd46e" className="sr-only">Recompensa</dt>
									<dd data-ev-id="ev_f85345e5c0" className="font-display font-semibold">+10 XP por acerto +{XP_REWARDS.quiz} ao concluir</dd>
								</div>
							</dl>
							<div data-ev-id="ev_6062bd7cbd" className="flex flex-wrap items-center gap-4">
								<Button variant="xp" size="lg" onClick={start}>
									<Play className="h-5 w-5 fill-navy" aria-hidden="true" />
									Começar Quiz
								</Button>
								{lastQuiz &&
                <p data-ev-id="ev_caf9b1a281" className="text-sm text-blue-100/75">
										Último resultado: {lastQuiz.score}/{lastQuiz.total}
									</p>
                }
							</div>
						</div>
						<div data-ev-id="ev_e78daa0952" className="flex flex-col items-center gap-3">
							<SpeechBubble tail="bottom">Ready for the quiz?</SpeechBubble>
							<CharacterImage id="nina" className="h-56 sm:h-64" animated eager />
						</div>
					</div>
				</section>
			</AppShell>);

  }

  /* ---------- Resultado ---------- */
  if (finished) {
    const percent = Math.round(score / items.length * 100);
    return (
      <AppShell>
				<ResultCard
          title="Quiz concluído!"
          score={score}
          total={items.length}
          xp={score * 10 + XP_REWARDS.quiz}
          rating={getRating(percent)}
          character="nina"
          phrase={percent >= 70 ? 'Great score!' : "Let's see what you know."}
          actions={
          <>
							<Button onClick={start}>
								<RotateCcw className="h-4 w-4" aria-hidden="true" />
								Tentar novamente
							</Button>
							<Link data-ev-id="ev_7e4b138d69" to="/progresso" className={buttonClasses('secondary')}>
								Ver progresso
							</Link>
							<Link data-ev-id="ev_2b4a95ef15" to="/aprender" className={buttonClasses('ghost')}>
								Continuar estudando
							</Link>
						</>
          } />
        
			</AppShell>);

  }

  /* ---------- Pergunta ---------- */
  const { question, options } = items[index];
  const answered = selected !== null;
  const correct = selected === question.answer;
  const topic = getTopic(question.topic);

  function stateFor(option: string): OptionState {
    if (!answered) return 'idle';
    if (option === question.answer) return 'correct';
    if (option === selected) return 'wrong';
    return 'dim';
  }

  return (
    <AppShell>
			<section data-ev-id="ev_2f205ad02b" className="flex flex-col gap-5">
				<div data-ev-id="ev_7842923a03" className="flex items-center gap-4 rounded-2xl border border-border bg-white p-4 sm:p-5">
					<CharacterImage id="nina" className="hidden h-14 sm:block" decorative />
					<div data-ev-id="ev_4d9c0a7fe4" className="flex flex-1 flex-col gap-2">
						<div data-ev-id="ev_6a5112ef19" className="flex items-center justify-between gap-3">
							<p data-ev-id="ev_ca73ed5c85" className="font-display text-sm font-semibold text-navy">
								Questão {index + 1} de {items.length}
							</p>
							<p data-ev-id="ev_0646960894" className="flex items-center gap-1.5 text-sm font-semibold text-slate-600">
								<Star className="h-4 w-4 fill-xp text-[#ca8a04]" aria-hidden="true" />
								{score} {score === 1 ? 'acerto' : 'acertos'}
							</p>
						</div>
						<ProgressBar value={(index + (answered ? 1 : 0)) / items.length * 100} label="Progresso do quiz" />
					</div>
				</div>

				<article data-ev-id="ev_f4bf90a3c0" key={question.id} className="feedback-in rounded-3xl border border-border bg-white p-5 sm:p-8">
					{topic && <p data-ev-id="ev_cde25cec4d" className="mb-4 inline-block rounded-lg bg-muted px-2.5 py-1 text-xs font-semibold text-slate-600">{topic.title}</p>}
					<div data-ev-id="ev_9a2fd88ae0" className="flex flex-col gap-6">
						<QuestionHeading
              instruction={
              question.type === 'image' ?
              'Observe a imagem e escolha a alternativa correta:' :
              question.instruction ?? 'Escolha a alternativa correta:'
              }
              prompt={question.prompt} />
            
						{question.type === 'image' && <QuestionVisual image={question.image} />}
						<div data-ev-id="ev_b11c4ef3f6" className="grid gap-3 sm:grid-cols-2" role="group" aria-label="Alternativas">
							{options.map((option, optionIndex) =>
              <OptionButton
                key={option}
                label={option}
                letter={LETTERS[optionIndex]}
                state={stateFor(option)}
                disabled={answered}
                onClick={() => choose(option)} />

              )}
						</div>
					</div>

					{answered &&
          <div data-ev-id="ev_6d72df5fe1"
          role="status"
          aria-live="polite"
          className={`feedback-in mt-6 flex flex-col gap-4 rounded-2xl border-2 p-5 sm:flex-row sm:items-center ${
          correct ? 'border-success/40 bg-green-50' : 'border-destructive/30 bg-red-50'}`
          }>
            
							<div data-ev-id="ev_9722ce37c5" className="flex flex-1 items-start gap-3">
								{correct ?
              <CircleCheck className="mt-0.5 h-7 w-7 shrink-0 text-success" aria-hidden="true" /> :

              <CircleX className="mt-0.5 h-7 w-7 shrink-0 text-destructive" aria-hidden="true" />
              }
								<div data-ev-id="ev_9bc181be00" className="flex flex-col gap-1">
									<p data-ev-id="ev_6353b34835" className={`font-display text-xl font-bold ${correct ? 'text-success' : 'text-destructive'}`}>
										{correct ? 'Resposta correta!' : 'Não foi dessa vez!'}
									</p>
									{correct ?
                <p data-ev-id="ev_6783990eb6" className="font-display font-bold text-navy">+10 XP</p> :

                <p data-ev-id="ev_2b79b8f816" className="text-slate-700">
											Resposta correta:{' '}
											<strong data-ev-id="ev_0e459f6c50" lang="en" className="text-navy">
												{question.answer}
											</strong>
										</p>
                }
									{question.explanation &&
                <p data-ev-id="ev_bf9ca914a5" className="mt-1 flex items-start gap-1.5 text-sm text-slate-600">
											<Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#ca8a04]" aria-hidden="true" />
											{question.explanation}
										</p>
                }
								</div>
							</div>
							<Button onClick={next} variant={correct ? 'primary' : 'dark'} className="shrink-0" autoFocus>
								{index >= items.length - 1 ? 'Ver resultado' : 'Próxima questão'}
								<ArrowRight className="h-4 w-4" aria-hidden="true" />
							</Button>
						</div>
          }
				</article>
			</section>
		</AppShell>);

}