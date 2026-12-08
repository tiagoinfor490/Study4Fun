import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, Layers } from 'lucide-react';

import { AppShell } from '@/components/AppShell';
import { ExerciseRunner } from '@/components/exercises/ExerciseRunner';
import { PageHeader } from '@/components/PageHeader';
import { TopicIcon } from '@/components/TopicIcon';
import { buttonClasses } from '../components/ui/button';
import { getQuestionsByTopic } from '@/data/questions';
import { GRAMMAR_TOPICS, getTopic, VOCAB_TOPICS, type Topic } from '@/data/topics';
import { useProgress } from '@/lib/progress-store';
import { pageHead } from '@/lib/seo';

export const Route = createFileRoute('/exercicios')({
  validateSearch: (search: Record<string, unknown>): {topic?: string;} => ({
    topic: typeof search.topic === 'string' ? search.topic : undefined
  }),
  head: () =>
  pageHead(
    'Exercícios de inglês | Study4Fun',
    'Pratique inglês com múltipla escolha, complete a frase, ordem das palavras, relacionar colunas e questões com imagem.',
    '/exercicios'
  ),
  component: ExercisesPage
});

function ExercisesPage() {
  const { topic: topicId } = Route.useSearch();
  const topic = getTopic(topicId);

  if (topic && getQuestionsByTopic(topic.id).length > 0) {
    return (
      <AppShell>
				<ExerciseRunner key={topic.id} topic={topic} />
			</AppShell>);

  }

  return (
    <AppShell>
			<PageHeader
        eyebrow="Exercícios"
        title="Hora de praticar com o Bunny"
        description="Escolha um conteúdo. Você tem duas tentativas por questão e ganha +10 XP a cada acerto de primeira."
        character="bunny"
        phrase="One more challenge!">
        
				<Link data-ev-id="ev_56a48f8409" to="/flashcards" className={buttonClasses('secondary', 'sm', 'mt-1 self-start')}>
					<Layers className="h-4 w-4" aria-hidden="true" />
					Prefere revisar? Abrir flashcards
				</Link>
			</PageHeader>

			<TopicGroup title="Gramática" topics={GRAMMAR_TOPICS} />
			<TopicGroup title="Vocabulário" topics={VOCAB_TOPICS} />
		</AppShell>);

}

function TopicGroup({ title, topics }: {title: string;topics: Topic[];}) {
  const progress = useProgress();
  return (
    <section data-ev-id="ev_204dadd062" className="mb-10 flex flex-col gap-4" aria-label={title}>
			<h2 data-ev-id="ev_4bc70c5ae6" className="font-display text-2xl font-bold text-navy">{title}</h2>
			<ul data-ev-id="ev_1fbd5bd985" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
				{topics.map((topic) => {
          const count = Math.min(10, getQuestionsByTopic(topic.id).length);
          const record = progress.exercises[topic.id];
          return (
            <li data-ev-id="ev_d55893bbea" key={topic.id}>
							<Link data-ev-id="ev_4307cc507d"
              to="/exercicios"
              search={{ topic: topic.id }}
              className="group flex items-center gap-4 rounded-2xl border-2 border-border bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-navy focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30">
                
								<span data-ev-id="ev_2ee0a0b0c1" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#eff6ff] font-display text-lg font-bold text-primary">
									{topic.kind === 'grammar' ? topic.title.slice(0, 2) : <TopicIcon topicId={topic.id} className="h-5 w-5" />}
								</span>
								<div data-ev-id="ev_fef4a48f7d" className="flex flex-1 flex-col">
									<span data-ev-id="ev_840dc1ed47" lang="en" className="font-display text-lg font-bold text-navy">
										{topic.title}
									</span>
									<span data-ev-id="ev_b22ce59d80" className="text-sm text-slate-500">
										{count} questões
										{record ? ` · melhor: ${record.best}/${record.total}` : ' · ainda não feito'}
									</span>
								</div>
								<ArrowRight className="h-5 w-5 text-primary transition-transform group-hover:translate-x-1" aria-hidden="true" />
							</Link>
						</li>);

        })}
			</ul>
		</section>);

}