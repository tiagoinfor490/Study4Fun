import { Link } from '@tanstack/react-router';
import { ArrowLeft, ListChecks, Play, RotateCcw, Star } from 'lucide-react';
import { useState } from 'react';

import { getQuestionsByTopic } from '@/data/questions';
import type { Topic } from '@/data/topics';
import { recordExerciseSession, registerAnswer, useProgress } from '@/lib/progress-store';
import { getAnswerText, prepareQuestion, QUESTION_TYPE_LABELS, shuffle, type PreparedQuestion } from '@/lib/question-utils';

import { CharacterImage, SpeechBubble } from '../Character';
import { ResultCard } from '../ResultCard';
import { Button, buttonClasses } from '../ui/button';
import { ProgressBar } from '../ui/ProgressBar';

import { Feedback, type FeedbackStatus } from './Feedback';
import { FillBlank } from './FillBlank';
import { MatchPairs } from './MatchPairs';
import { MultipleChoice } from './MultipleChoice';
import { WordOrder } from './WordOrder';

const MAX_QUESTIONS = 10;
const MAX_ATTEMPTS = 2;

type Status = 'answering' | FeedbackStatus;

export function ExerciseRunner({ topic }: {topic: Topic;}) {
  const progress = useProgress();
  const pool = getQuestionsByTopic(topic.id);
  const total = Math.min(MAX_QUESTIONS, pool.length);
  const types = Array.from(new Set(pool.map((question) => question.type)));
  const record = progress.exercises[topic.id];

  const [questions, setQuestions] = useState<PreparedQuestion[] | null>(null);
  const [index, setIndex] = useState(0);
  const [status, setStatus] = useState<Status>('answering');
  const [attempts, setAttempts] = useState(0);
  const [score, setScore] = useState(0);
  const [matchFinished, setMatchFinished] = useState(false);
  const [finished, setFinished] = useState(false);
  const [round, setRound] = useState(0);

  function start() {
    setQuestions(shuffle(pool).slice(0, MAX_QUESTIONS).map(prepareQuestion));
    setIndex(0);
    setStatus('answering');
    setAttempts(0);
    setScore(0);
    setMatchFinished(false);
    setFinished(false);
    setRound((value) => value + 1);
  }

  function handleSubmit(correct: boolean, final = false) {
    if (correct) {
      if (attempts === 0) {
        setScore((value) => value + 1);
        registerAnswer(true);
        setStatus('correct');
      } else {
        registerAnswer(false);
        setStatus('retryCorrect');
      }
      return;
    }
    if (final || attempts + 1 >= MAX_ATTEMPTS) {
      registerAnswer(false);
      setMatchFinished(final);
      setStatus('revealed');
      return;
    }
    setAttempts((value) => value + 1);
    setStatus('wrong');
  }

  function next() {
    if (!questions) return;
    if (index >= questions.length - 1) {
      recordExerciseSession(topic.id, score, questions.length);
      setFinished(true);
      return;
    }
    setIndex((value) => value + 1);
    setStatus('answering');
    setAttempts(0);
    setMatchFinished(false);
  }

  /* ---------- Tela inicial ---------- */
  if (!questions) {
    return (
      <section data-ev-id="ev_36cfe246e1" className="overflow-hidden rounded-3xl border border-border bg-white">
				<div data-ev-id="ev_73a098c13f" className="grid items-center gap-6 p-6 sm:p-10 md:grid-cols-[1fr_auto]">
					<div data-ev-id="ev_b38595ce0e" className="flex flex-col gap-5">
						<Link data-ev-id="ev_55369dca73" to="/exercicios" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
							<ArrowLeft className="h-4 w-4" aria-hidden="true" />
							Todos os exercícios
						</Link>
						<div data-ev-id="ev_5db008679d" className="flex flex-col gap-2">
							<p data-ev-id="ev_34fefcba05" className="text-sm font-semibold text-slate-500">
								Exercícios · {topic.kind === 'grammar' ? 'Gramática' : 'Vocabulário'}
							</p>
							<h1 data-ev-id="ev_64962187fa" className="font-display text-3xl font-bold text-navy sm:text-4xl">{topic.title}</h1>
							<p data-ev-id="ev_e668af2d49" className="text-slate-600">{topic.description}</p>
						</div>
						<ul data-ev-id="ev_d5c2e60a22" className="flex flex-wrap gap-2" aria-label="Formatos de exercício">
							{types.map((type) =>
              <li data-ev-id="ev_d7357f0dbf" key={type} className="rounded-lg bg-muted px-3 py-1.5 text-sm font-medium text-navy">
									{QUESTION_TYPE_LABELS[type]}
								</li>
              )}
						</ul>
						<dl data-ev-id="ev_642d07a821" className="flex flex-wrap gap-6 text-sm">
							<div data-ev-id="ev_22fdbb3bb0" className="flex items-center gap-2">
								<ListChecks className="h-5 w-5 text-primary" aria-hidden="true" />
								<dt data-ev-id="ev_b5afb9ad03" className="sr-only">Questões</dt>
								<dd data-ev-id="ev_c151761214" className="font-semibold text-navy">{total} questões</dd>
							</div>
							<div data-ev-id="ev_d5105c8027" className="flex items-center gap-2">
								<Star className="h-5 w-5 fill-xp text-[#ca8a04]" aria-hidden="true" />
								<dt data-ev-id="ev_fef953ae82" className="sr-only">Recompensa</dt>
								<dd data-ev-id="ev_2b7dbcef99" className="font-semibold text-navy">+10 XP por acerto</dd>
							</div>
							{record &&
              <div data-ev-id="ev_f4f163db15" className="flex items-center gap-2">
									<dt data-ev-id="ev_78ce2b2571" className="text-slate-500">Melhor resultado:</dt>
									<dd data-ev-id="ev_f51c431826" className="font-semibold text-navy">
										{record.best} / {record.total}
									</dd>
								</div>
              }
						</dl>
						<Button size="lg" onClick={start} className="self-start">
							<Play className="h-5 w-5" aria-hidden="true" />
							Começar exercícios
						</Button>
					</div>
					<div data-ev-id="ev_419cb43e29" className="hidden flex-col items-center gap-3 md:flex">
						<SpeechBubble tail="bottom">Let&apos;s practice!</SpeechBubble>
						<CharacterImage id="bunny" className="h-56" animated eager />
					</div>
				</div>
			</section>);

  }

  /* ---------- Resultado ---------- */
  if (finished) {
    const percent = Math.round(score / questions.length * 100);
    return (
      <ResultCard
        title="Exercício concluído!"
        score={score}
        total={questions.length}
        xp={score * 10}
        character="bunny"
        phrase={percent >= 70 ? 'Can you beat me?' : 'One more challenge!'}
        actions={
        <>
						<Button onClick={start}>
							<RotateCcw className="h-4 w-4" aria-hidden="true" />
							Tentar novamente
						</Button>
						<Link data-ev-id="ev_cf7b191bf9" to="/aprender" className={buttonClasses('secondary')}>
							Continuar estudando
						</Link>
						<Link data-ev-id="ev_b7a65c9ae0" to="/quiz" className={buttonClasses('ghost')}>
							Fazer o quiz
						</Link>
					</>
        } />);


  }

  /* ---------- Questão atual ---------- */
  const current = questions[index];
  const question = current.question;
  const locked = status === 'correct' || status === 'retryCorrect' || status === 'revealed';
  const key = `${round}-${index}`;

  return (
    <section data-ev-id="ev_67508af648" className="flex flex-col gap-5">
			<div data-ev-id="ev_1a36e3fc8a" className="flex flex-col gap-3 rounded-2xl border border-border bg-white p-4 sm:p-5">
				<div data-ev-id="ev_6224ed941b" className="flex items-center justify-between gap-3">
					<p data-ev-id="ev_a33782b28f" className="font-display text-sm font-semibold text-navy">
						{topic.title} · Questão {index + 1} de {questions.length}
					</p>
					<p data-ev-id="ev_be28a46ecf" className="flex items-center gap-1.5 text-sm font-semibold text-slate-600">
						<Star className="h-4 w-4 fill-xp text-[#ca8a04]" aria-hidden="true" />
						{score} {score === 1 ? 'acerto' : 'acertos'}
					</p>
				</div>
				<ProgressBar value={(index + (locked ? 1 : 0)) / questions.length * 100} label="Progresso do exercício" />
			</div>

			<article data-ev-id="ev_9d7b496dbb" className="rounded-3xl border border-border bg-white p-5 sm:p-8" aria-label={`Questão ${index + 1}`}>
				<p data-ev-id="ev_d0f2c0c81c" className="mb-4 inline-block rounded-lg bg-muted px-2.5 py-1 text-xs font-semibold text-slate-600">
					{QUESTION_TYPE_LABELS[question.type]}
					{status === 'wrong' && ` · última tentativa`}
				</p>

				{(question.type === 'mc' || question.type === 'image') &&
        <MultipleChoice key={key} question={question} options={current.options} locked={locked} onSubmit={handleSubmit} />
        }
				{question.type === 'fill' && <FillBlank key={key} question={question} locked={locked} onSubmit={handleSubmit} />}
				{question.type === 'order' &&
        <WordOrder key={key} question={question} words={current.words} locked={locked} onSubmit={handleSubmit} />
        }
				{question.type === 'match' &&
        <MatchPairs key={key} question={question} right={current.right} locked={locked} onSubmit={handleSubmit} />
        }

				{status !== 'answering' &&
        <Feedback
          key={`${key}-${status}-${attempts}`}
          status={status}
          answerText={getAnswerText(question)}
          explanation={question.explanation}
          matchFinished={matchFinished}
          isLast={index === questions.length - 1}
          onNext={next} />

        }
		      </article>
    </section>
  );
}