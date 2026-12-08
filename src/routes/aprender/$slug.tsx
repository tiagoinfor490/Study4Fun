import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { ArrowLeft, ArrowRight, BookOpen, CircleCheck, Clock, Layers, Lightbulb, ListChecks, MessageSquareQuote, Star, Table } from 'lucide-react';
import { useEffect, type ReactNode } from 'react';

import { AppShell } from '@/components/AppShell';
import { CharacterImage, SpeechBubble } from '@/components/Character';
import { SpeakButton } from '@/components/SpeakButton';
import { Button, buttonClasses } from '@/components/ui/button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { CHARACTERS } from '@/data/characters';
import { GRAMMAR_LESSONS, VOCAB_LESSONS } from '@/data/lessons';
import { getQuestionsByTopic } from '@/data/questions';
import { getTopic, type Topic } from '@/data/topics';
import { completeLesson, markLessonStarted, useProgress } from '@/lib/progress-store';
import { pageHead } from '@/lib/seo';
import { getTopicProgress } from '@/lib/stats';

export const Route = createFileRoute('/aprender/$slug')({
  loader: ({ params }) => {
    const topic = getTopic(params.slug);
    if (!topic) throw notFound();
    return { topicId: topic.id };
  },
  head: ({ loaderData }) => {
    const topic = getTopic(loaderData?.topicId);
    if (!topic) return pageHead('Lição | Study4Fun', 'Lições de inglês da Study4Fun.', '/aprender');
    return pageHead(
      `${topic.title} — ${topic.subtitle} | Study4Fun`,
      `${topic.description} Explicação em português, exemplos em inglês e exercícios para praticar.`,
      `/aprender/${topic.id}`
    );
  },
  component: LessonPage
});

function LessonPage() {
  const { topicId } = Route.useLoaderData();
  const topic = getTopic(topicId) as Topic;
  const progress = useProgress();
  const character = CHARACTERS[topic.character];
  const done = progress.lessonsCompleted.includes(topic.id);
  const pct = getTopicProgress(progress, topic);
  const questionCount = getQuestionsByTopic(topic.id).length;

  useEffect(() => {
    markLessonStarted(topicId);
  }, [topicId]);

  return (
    <AppShell>
			<Link data-ev-id="ev_387a407baa" to="/aprender" className="mb-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
				<ArrowLeft className="h-4 w-4" aria-hidden="true" />
				Voltar para Aprender
			</Link>

			<header data-ev-id="ev_2f92b9619d" className="relative mb-8 overflow-hidden rounded-3xl bg-navy p-6 text-white sm:p-10">
				<div data-ev-id="ev_5cbed3a116" className="relative z-10 flex flex-col gap-3 sm:pr-48">
					<div data-ev-id="ev_199fe03a15" className="flex flex-wrap items-center gap-2 text-xs font-semibold">
						<span data-ev-id="ev_7abc574bd6" className="rounded-md bg-white/10 px-2 py-1">{topic.kind === 'grammar' ? 'Gramática' : `Vocabulário · ${topic.subtitle}`}</span>
						<span data-ev-id="ev_2958d0ec12" className="rounded-md bg-white/10 px-2 py-1">{topic.level}</span>
						{done &&
            <span data-ev-id="ev_b4aa0e6aba" className="flex items-center gap-1 rounded-md bg-xp px-2 py-1 text-navy">
								<CircleCheck className="h-3.5 w-3.5" aria-hidden="true" />
								Concluída
							</span>
            }
					</div>
					<h1 data-ev-id="ev_0fc216b8f8" lang="en" className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
						{topic.title}
					</h1>
					<p data-ev-id="ev_32b0e96e5d" className="max-w-xl text-lg text-blue-100/85">{topic.description}</p>
					<div data-ev-id="ev_60669ddb41" className="mt-2 flex max-w-sm flex-col gap-2">
						<div data-ev-id="ev_6fb0ea32a8" className="flex justify-between text-sm text-blue-100/80">
							<span data-ev-id="ev_97b7f959ce">Seu progresso</span>
							<span data-ev-id="ev_fa779c1303" className="font-display font-bold text-white">{pct}%</span>
						</div>
						<ProgressBar value={pct} tone="yellow" track="dark" label={`Progresso em ${topic.title}`} />
					</div>
				</div>
				<div data-ev-id="ev_489f884224" className="absolute bottom-0 right-6 hidden items-end gap-2 sm:flex">
					<CharacterImage id={topic.character} className="-mb-3 h-56" animated eager />
				</div>
			</header>

			<div data-ev-id="ev_95181d72f0" className="grid gap-6 lg:grid-cols-[1fr_300px]">
				<div data-ev-id="ev_6e79165743" className="flex min-w-0 flex-col gap-6">
					{topic.kind === 'grammar' ? <GrammarContent topicId={topic.id} /> : <VocabContent topicId={topic.id} />}
				</div>

				<aside data-ev-id="ev_21196d7aa8" className="flex flex-col gap-4 lg:sticky lg:top-8 lg:self-start">
					<div data-ev-id="ev_60f35b9acb" className="flex flex-col gap-4 rounded-3xl border border-border bg-white p-6">
						<div data-ev-id="ev_257c84b4d3" className="flex items-center gap-3">
							<CharacterImage id={topic.character} className="h-16" decorative />
							<SpeechBubble>{character.phrases[2]}</SpeechBubble>
						</div>
						<h2 data-ev-id="ev_eca874b026" className="font-display text-lg font-bold text-navy">Próximos passos</h2>
						{done ?
            <p data-ev-id="ev_9ad2ed3e2b" className="flex items-center gap-2 rounded-xl bg-green-50 px-3 py-2.5 text-sm font-semibold text-success">
								<CircleCheck className="h-5 w-5" aria-hidden="true" />
								Lição concluída
							</p> :

            <Button variant="xp" onClick={() => completeLesson(topic.id)}>
								<Star className="h-4 w-4 fill-navy" aria-hidden="true" />
								Concluir lição (+20 XP)
							</Button>
            }
						{topic.kind === 'vocabulary' &&
            <Link data-ev-id="ev_3a7cdf3ac2" to="/flashcards" search={{ topic: topic.id }} className={buttonClasses('secondary')}>
								<Layers className="h-4 w-4" aria-hidden="true" />
								Revisar com flashcards
							</Link>
            }
						{questionCount > 0 &&
            <Link data-ev-id="ev_f72a51f3dd" to="/exercicios" search={{ topic: topic.id }} className={buttonClasses('primary')}>
								Praticar agora
								<ArrowRight className="h-4 w-4" aria-hidden="true" />
							</Link>
            }
						<p data-ev-id="ev_983c867d1f" className="flex items-center gap-1.5 text-xs text-slate-500">
							<Clock className="h-3.5 w-3.5" aria-hidden="true" />
							{questionCount} questões disponíveis para este conteúdo
						</p>
					</div>
				</aside>
			</div>
		</AppShell>);

}

function Block({ icon, title, children, en = false }: {icon: ReactNode;title: string;children: ReactNode;en?: boolean;}) {
  return (
    <section data-ev-id="ev_8f7d86325c" className="rounded-3xl border border-border bg-white p-6 sm:p-8">
			<h2 data-ev-id="ev_b1f3d01dd7" lang={en ? 'en' : undefined} className="mb-4 flex items-center gap-2.5 font-display text-xl font-bold text-navy sm:text-2xl">
				<span data-ev-id="ev_7899836e45" className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#eff6ff] text-primary" aria-hidden="true">
					{icon}
				</span>
				{title}
			</h2>
			{children}
		</section>);

}

function GrammarContent({ topicId }: {topicId: string;}) {
  const lesson = GRAMMAR_LESSONS[topicId];
  if (!lesson) return null;
  return (
    <>
			<Block icon={<BookOpen className="h-5 w-5" />} title="O que é">
				<p data-ev-id="ev_b831407606" className="text-base leading-relaxed text-slate-700 text-pretty">{lesson.intro}</p>
			</Block>

			<Block icon={<ListChecks className="h-5 w-5" />} title="Quando utilizar">
				<ul data-ev-id="ev_6ee34ac293" className="flex flex-col gap-3">
					{lesson.whenToUse.map((item) =>
          <li data-ev-id="ev_5ff365bad9" key={item} className="flex items-start gap-3 text-slate-700">
							<CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
							{item}
						</li>
          )}
				</ul>
			</Block>

			<Block icon={<Table className="h-5 w-5" />} title="Tabela">
				<div data-ev-id="ev_6012582d74" className="-mx-2 overflow-x-auto px-2">
					<table data-ev-id="ev_d47b208e37" className="w-full min-w-[480px] border-separate border-spacing-0 overflow-hidden rounded-2xl border border-border text-left">
						<caption data-ev-id="ev_e2fd562a13" className="sr-only">{lesson.table.caption}</caption>
						<thead data-ev-id="ev_380eb9bed0">
							<tr data-ev-id="ev_9f6ce34d56" className="bg-navy text-white">
								{lesson.table.headers.map((header) =>
                <th data-ev-id="ev_7da9ae48d7" key={header} scope="col" className="px-4 py-3 font-display text-sm font-semibold">
										{header}
									</th>
                )}
							</tr>
						</thead>
						<tbody data-ev-id="ev_69d0bc5d6a">
							{lesson.table.rows.map((row, rowIndex) =>
              <tr data-ev-id="ev_bb05a17cb6" key={row.join('-')} className={rowIndex % 2 === 0 ? 'bg-white' : 'bg-muted'}>
									{row.map((cell, cellIndex) =>
                <td data-ev-id="ev_7d92fd9047"
                key={cellIndex}
                className={`border-t border-border px-4 py-3 text-[15px] ${
                cellIndex === 0 ? 'font-semibold text-navy' : 'font-medium text-slate-700'}`
                }>
                  
											{cell}
										</td>
                )}
								</tr>
              )}
						</tbody>
					</table>
				</div>
			</Block>

			<Block icon={<MessageSquareQuote className="h-5 w-5" />} title="Examples" en>
				<ul data-ev-id="ev_570a3917aa" className="grid gap-3 sm:grid-cols-2">
					{lesson.examples.map((example) =>
          <li data-ev-id="ev_44dfb690cb" key={example.en} className="flex items-start justify-between gap-2 rounded-2xl border-2 border-border p-4">
							<div data-ev-id="ev_d3fff0debc" className="flex flex-col gap-1">
								<p data-ev-id="ev_95022860a9" lang="en" className="font-display text-lg font-semibold text-navy">
									&ldquo;{example.en}&rdquo;
								</p>
								<p data-ev-id="ev_77d011d14a" className="text-sm text-slate-500">{example.pt}</p>
							</div>
							<SpeakButton text={example.en} />
						</li>
          )}
				</ul>
			</Block>

			<Notes notes={lesson.notes} />
		</>);

}

function VocabContent({ topicId }: {topicId: string;}) {
  const lesson = VOCAB_LESSONS[topicId];
  if (!lesson) return null;
  return (
    <>
			<Block icon={<BookOpen className="h-5 w-5" />} title="Sobre este vocabulário">
				<p data-ev-id="ev_bd7fa7accd" className="text-base leading-relaxed text-slate-700 text-pretty">{lesson.intro}</p>
			</Block>

			<Block icon={<MessageSquareQuote className="h-5 w-5" />} title="Words & Examples" en>
				<ul data-ev-id="ev_a4696de60a" className="grid gap-3 sm:grid-cols-2">
					{lesson.words.map((word) =>
          <li data-ev-id="ev_336fc19b68" key={word.en} className="flex items-start justify-between gap-2 rounded-2xl border-2 border-border p-4">
							<div data-ev-id="ev_83410f8a0d" className="flex flex-col gap-0.5">
								<p data-ev-id="ev_dc4f572607" className="flex flex-wrap items-baseline gap-x-2">
									<span data-ev-id="ev_a8c91922e1" lang="en" className="font-display text-lg font-bold text-navy">
										{word.en}
									</span>
									<span data-ev-id="ev_8b5e4c5721" className="text-sm font-medium text-primary">{word.pt}</span>
								</p>
								<p data-ev-id="ev_2111e06e8b" lang="en" className="text-sm text-slate-600">
									&ldquo;{word.example}&rdquo;
								</p>
							</div>
							<SpeakButton text={word.en} />
						</li>
          )}
				</ul>
			</Block>

			<Notes notes={lesson.notes} />
		</>);

}

function Notes({ notes }: {notes: string[];}) {
  return (
    <section data-ev-id="ev_75268d83d5" className="rounded-3xl border-2 border-xp bg-[#fefce8] p-6 sm:p-8">
			<h2 data-ev-id="ev_6ea7f9a0dc" className="mb-4 flex items-center gap-2.5 font-display text-xl font-bold text-navy sm:text-2xl">
				<span data-ev-id="ev_7c61ebe08d" className="flex h-9 w-9 items-center justify-center rounded-lg bg-xp text-navy" aria-hidden="true">
					<Lightbulb className="h-5 w-5" />
				</span>
				Observações
			</h2>
			<ul data-ev-id="ev_fb91a3f107" className="flex flex-col gap-2.5">
				{notes.map((note) =>
        <li data-ev-id="ev_d3e5b53ed6" key={note} className="flex items-start gap-2.5 text-slate-700">
						<span data-ev-id="ev_ccf34a9fee" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-navy" aria-hidden="true" />
						{note}
					</li>
        )}
			</ul>
		</section>);

}