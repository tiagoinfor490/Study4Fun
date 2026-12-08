import { createFileRoute, useNavigate } from '@tanstack/react-router';

import { AppShell } from '@/components/AppShell';
import { FlashcardDeck } from '@/components/FlashcardDeck';
import { PageHeader } from '@/components/PageHeader';
import { TopicIcon } from '@/components/TopicIcon';
import { VOCAB_TOPICS } from '@/data/topics';
import { useProgress } from '@/lib/progress-store';
import { pageHead } from '@/lib/seo';

export const Route = createFileRoute('/flashcards')({
  validateSearch: (search: Record<string, unknown>): {topic?: string;} => ({
    topic: typeof search.topic === 'string' ? search.topic : undefined
  }),
  head: () =>
  pageHead(
    'Flashcards de vocabulário | Study4Fun',
    'Revise palavras em inglês com flashcards: vire o card, marque o que você sabe e o que precisa revisar.',
    '/flashcards'
  ),
  component: FlashcardsPage
});

function FlashcardsPage() {
  const { topic } = Route.useSearch();
  const navigate = useNavigate({ from: '/flashcards' });
  const progress = useProgress();
  const active = VOCAB_TOPICS.find((item) => item.id === topic) ?? VOCAB_TOPICS[0];

  return (
    <AppShell>
			<PageHeader
        eyebrow="Flashcards"
        title="Revise palavras com o Flick"
        description="Toque no card para ver a tradução. Marque “Eu sabia” ou “Preciso revisar” e complete o deck para ganhar +15 XP."
        character="flick"
        phrase="What's this word?" />
      

			<div data-ev-id="ev_1f286a8c6c" className="flex flex-col gap-6">
				<nav data-ev-id="ev_188953cbec" aria-label="Escolha o vocabulário" className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
					<ul data-ev-id="ev_e81a8e6a72" className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
						{VOCAB_TOPICS.map((item) => {
              const isActive = item.id === active.id;
              const completed = progress.flashcards[item.id]?.completed;
              return (
                <li data-ev-id="ev_df528475a4" key={item.id}>
									<button data-ev-id="ev_33f88defb4"
                  type="button"
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => navigate({ search: { topic: item.id } })}
                  className={`flex h-11 items-center gap-2 rounded-xl border-2 px-4 font-display text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 ${
                  isActive ? 'border-navy bg-navy text-white' : 'border-border bg-white text-navy hover:border-primary/50'}`
                  }>
                    
										<TopicIcon topicId={item.id} className="h-4 w-4" />
										<span data-ev-id="ev_d58b4a6bda" lang="en">{item.title}</span>
										{completed &&
                    <span data-ev-id="ev_2e96499c1a" className={`text-xs ${isActive ? 'text-xp' : 'text-success'}`} aria-label="deck concluído">
												✓
											</span>
                    }
									</button>
								</li>);

            })}
					</ul>
				</nav>

				<FlashcardDeck key={active.id} topicId={active.id} />
			</div>
		</AppShell>);

}