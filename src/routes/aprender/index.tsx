import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, CircleCheck, Cpu, Layers } from 'lucide-react';

import { AppShell } from '@/components/AppShell';
import { CharacterImage, SpeechBubble } from '@/components/Character';
import { PageHeader } from '@/components/PageHeader';
import { TopicIcon } from '@/components/TopicIcon';
import { buttonClasses } from '@/components/ui/button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { VOCAB_LESSONS } from '@/data/lessons';
import { GRAMMAR_TOPICS, VOCAB_TOPICS, type Topic } from '@/data/topics';
import { useProgress, type Progress } from '@/lib/progress-store';
import { pageHead } from '@/lib/seo';
import { getTopicProgress } from '@/lib/stats';

export const Route = createFileRoute('/aprender/')({
  head: () =>
  pageHead(
    'Aprender — Gramática e Vocabulário | Study4Fun',
    'Estude Verb to Be, comparatives, superlatives e vocabulário de tecnologia, escola, família, comida e mais.',
    '/aprender'
  ),
  component: LearnPage
});

function ctaLabel(pct: number) {
  if (pct === 0) return 'Começar';
  if (pct === 100) return 'Revisar';
  return 'Continuar';
}

function LearnPage() {
  const progress = useProgress();
  const [featured, ...otherVocab] = [...VOCAB_TOPICS].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));

  return (
    <AppShell>
			<PageHeader
        eyebrow="Aprender"
        title="O que vamos estudar hoje?"
        description="Escolha um conteúdo de gramática com o Duke ou explore novas palavras com o Flick. Cada lição tem explicação, exemplos e exercícios."
        character="duke"
        phrase="Vamos aprender!" />
      

			{/* Gramática */}
			<section data-ev-id="ev_1b8a269e57" aria-labelledby="gramatica" className="mb-12 flex flex-col gap-5">
				<SectionTitle id="gramatica" title="Gramática" subtitle="Com o Duke · regras explicadas passo a passo" character="duke" phrase="Remember the rule!" />
				<div data-ev-id="ev_ea7afb7d20" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
					{GRAMMAR_TOPICS.map((topic) =>
          <GrammarCard key={topic.id} topic={topic} progress={progress} />
          )}
				</div>
			</section>

			{/* Vocabulário */}
			<section data-ev-id="ev_de37ceb132" aria-labelledby="vocabulario" className="flex flex-col gap-5">
				<SectionTitle
          id="vocabulario"
          title="Vocabulário"
          subtitle="Com o Flick · palavras novas com exemplos e flashcards"
          character="flick"
          phrase="Let's discover!" />
        
				<div data-ev-id="ev_b5f2e3fb84" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
					{featured && <FeaturedVocabCard topic={featured} progress={progress} />}
					{otherVocab.map((topic) =>
          <VocabCard key={topic.id} topic={topic} progress={progress} />
          )}
				</div>
			</section>
		</AppShell>);

}

function SectionTitle({
  id,
  title,
  subtitle,
  character,
  phrase






}: {id: string;title: string;subtitle: string;character: 'duke' | 'flick';phrase: string;}) {
  return (
    <div data-ev-id="ev_281f116614" className="flex items-center gap-4">
			<CharacterImage id={character} className="h-20 shrink-0" />
			<div data-ev-id="ev_45fcb0b974" className="flex flex-1 flex-col gap-0.5">
				<h2 data-ev-id="ev_98929c0b31" id={id} className="font-display text-2xl font-bold text-navy sm:text-3xl">
					{title}
				</h2>
				<p data-ev-id="ev_376b1e9de0" className="text-sm text-slate-600">{subtitle}</p>
			</div>
			<SpeechBubble className="hidden md:block">{phrase}</SpeechBubble>
		</div>);

}

function LevelTag({ level, dark = false }: {level: string;dark?: boolean;}) {
  return (
    <span data-ev-id="ev_402e394f23" className={`rounded-md px-2 py-1 text-xs font-semibold ${dark ? 'bg-white/10 text-white' : 'bg-[#eff6ff] text-primary'}`}>{level}</span>);

}

function GrammarCard({ topic, progress }: {topic: Topic;progress: Progress;}) {
  const pct = getTopicProgress(progress, topic);
  const done = progress.lessonsCompleted.includes(topic.id);
  return (
    <article data-ev-id="ev_565a4a13f9" className="flex flex-col rounded-3xl border border-border bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40">
			<div data-ev-id="ev_515e324118" className="flex items-center justify-between">
				<LevelTag level={topic.level} />
				{done &&
        <span data-ev-id="ev_4786f2e7c1" className="flex items-center gap-1 text-xs font-semibold text-success">
						<CircleCheck className="h-4 w-4" aria-hidden="true" />
						Lição concluída
					</span>
        }
			</div>
			<h3 data-ev-id="ev_a0d67da4aa" lang="en" className="mt-4 font-display text-xl font-bold text-navy">
				{topic.title}
			</h3>
			<p data-ev-id="ev_043c68010f" className="mt-1 text-sm text-slate-600">{topic.description}</p>
			<div data-ev-id="ev_3c837bf2fb" className="mt-auto flex flex-col gap-2 pt-6">
				<div data-ev-id="ev_10ec71fd4b" className="flex justify-between text-xs font-medium text-slate-500">
					<span data-ev-id="ev_6862f39f15">Progresso</span>
					<span data-ev-id="ev_71bc394108" className="font-display font-semibold text-navy">{pct}%</span>
				</div>
				<ProgressBar value={pct} size="sm" label={`Progresso em ${topic.title}`} />
			</div>
			<Link data-ev-id="ev_978c5a1507" to="/aprender/$slug" params={{ slug: topic.id }} className={buttonClasses('primary', 'sm', 'mt-4 w-full')}>
				{ctaLabel(pct)}
			</Link>
		</article>);

}

function VocabCard({ topic, progress }: {topic: Topic;progress: Progress;}) {
  const pct = getTopicProgress(progress, topic);
  const wordCount = VOCAB_LESSONS[topic.id]?.words.length ?? 0;
  return (
    <article data-ev-id="ev_d8c0c91fde" className="flex flex-col rounded-3xl border border-border bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40">
			<div data-ev-id="ev_9ecbdd3397" className="flex items-start gap-3">
				<span data-ev-id="ev_8f97ae6117" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-muted text-navy">
					<TopicIcon topicId={topic.id} className="h-5 w-5" />
				</span>
				<div data-ev-id="ev_2e58d3da27" className="flex flex-1 flex-col">
					<h3 data-ev-id="ev_8dc8a0e32a" lang="en" className="font-display text-xl font-bold text-navy">
						{topic.title}
					</h3>
					<p data-ev-id="ev_0b4dfdcb9e" className="text-sm text-slate-500">
						{topic.subtitle} · {wordCount} palavras
					</p>
				</div>
				<LevelTag level={topic.level} />
			</div>
			<p data-ev-id="ev_f1a1c0ed75" className="mt-3 text-sm text-slate-600">{topic.description}</p>
			<div data-ev-id="ev_14d5378bc1" className="mt-auto flex flex-col gap-2 pt-5">
				<div data-ev-id="ev_6c8082a119" className="flex justify-between text-xs font-medium text-slate-500">
					<span data-ev-id="ev_b6f0a50183">Progresso</span>
					<span data-ev-id="ev_f40cd5bef8" className="font-display font-semibold text-navy">{pct}%</span>
				</div>
				<ProgressBar value={pct} size="sm" label={`Progresso em ${topic.title}`} />
			</div>
			<div data-ev-id="ev_a5455f451f" className="mt-4 grid grid-cols-2 gap-2">
				<Link data-ev-id="ev_397d1679bc" to="/aprender/$slug" params={{ slug: topic.id }} className={buttonClasses('primary', 'sm')}>
					{ctaLabel(pct)}
				</Link>
				<Link data-ev-id="ev_91756454df" to="/flashcards" search={{ topic: topic.id }} className={buttonClasses('secondary', 'sm')}>
					<Layers className="h-4 w-4" aria-hidden="true" />
					Flashcards
				</Link>
			</div>
		</article>);

}

function FeaturedVocabCard({ topic, progress }: {topic: Topic;progress: Progress;}) {
  const pct = getTopicProgress(progress, topic);
  const words = VOCAB_LESSONS[topic.id]?.words ?? [];
  return (
    <article data-ev-id="ev_a3ab6ed2ef" className="relative flex flex-col overflow-hidden rounded-3xl bg-navy p-6 text-white sm:col-span-2 sm:p-8">
			<div data-ev-id="ev_b2a7fed2f1" className="relative z-10 flex flex-col gap-4 md:pr-40">
				<div data-ev-id="ev_b0ada3786d" className="flex flex-wrap items-center gap-2">
					<span data-ev-id="ev_893bae6981" className="inline-flex items-center gap-1.5 rounded-md bg-xp px-2 py-1 text-xs font-bold text-navy">
						<Cpu className="h-3.5 w-3.5" aria-hidden="true" />
						Destaque · Curso Técnico de Informática
					</span>
					<LevelTag level={topic.level} dark />
				</div>
				<div data-ev-id="ev_7b65b6378c" className="flex flex-col gap-1">
					<h3 data-ev-id="ev_b1cde32efd" lang="en" className="font-display text-3xl font-bold">
						{topic.title}
					</h3>
					<p data-ev-id="ev_a9879a282f" className="text-blue-100/80">{topic.description}</p>
				</div>
				<ul data-ev-id="ev_dc57589d6a" lang="en" className="flex flex-wrap gap-2" aria-label="Algumas palavras desta lição">
					{words.slice(0, 6).map((word) =>
          <li data-ev-id="ev_2b5cbd21c6" key={word.en} className="rounded-lg border border-white/15 px-2.5 py-1 text-sm font-medium text-blue-50">
							{word.en}
						</li>
          )}
				</ul>
				<div data-ev-id="ev_29a02dbe5f" className="flex flex-col gap-2">
					<div data-ev-id="ev_a5940b42ff" className="flex justify-between text-xs font-medium text-blue-100/80">
						<span data-ev-id="ev_6bbe409c1d">Progresso</span>
						<span data-ev-id="ev_d65ea45eae" className="font-display font-semibold text-white">{pct}%</span>
					</div>
					<ProgressBar value={pct} size="sm" tone="yellow" track="dark" label={`Progresso em ${topic.title}`} />
				</div>
				<div data-ev-id="ev_8f8867fa47" className="flex flex-wrap gap-3">
					<Link data-ev-id="ev_3b42314f9b" to="/aprender/$slug" params={{ slug: topic.id }} className={buttonClasses('xp', 'md')}>
						{ctaLabel(pct)}
						<ArrowRight className="h-4 w-4" aria-hidden="true" />
					</Link>
					<Link data-ev-id="ev_19129e0297"
          to="/flashcards"
          search={{ topic: topic.id }}
          className="inline-flex h-12 items-center gap-2 rounded-xl border-2 border-white/25 px-5 font-display text-[15px] font-semibold text-white transition-colors hover:bg-white/10">
            
						<Layers className="h-4 w-4" aria-hidden="true" />
						Flashcards
					</Link>
				</div>
			</div>
			<CharacterImage id="flick" className="pointer-events-none absolute -bottom-4 right-6 hidden h-60 md:block" decorative animated />
		</article>);

}