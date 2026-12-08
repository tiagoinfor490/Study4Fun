import { createFileRoute, Link } from '@tanstack/react-router';
import {
  ArrowRight,
  BookOpen,
  Layers,
  PenLine,
  Trophy,
  TrendingUp,
  Star,
} from 'lucide-react';

import { AppShell } from '@/components/AppShell';
import { CharacterImage, SpeechBubble } from '@/components/Character';
import { Button } from '@/components/ui/button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { VOCAB_LESSONS } from '@/data/lessons';
import { TOPICS } from '@/data/topics';
import { calculateLevel, useProgress } from '@/lib/progress-store';
import { pageHead } from '@/lib/seo';

export const Route = createFileRoute('/')({
  head: () =>
    pageHead(
      'Study4Fun — Learn English. Have Fun.',
      'Aprenda inglês de forma divertida com exercícios, flashcards, quizzes e atividades interativas.',
      '/'
    ),
  component: HomePage,
});

function HomePage() {
  const progress = useProgress();
  const level = calculateLevel(progress.xp);

  const completedLessons = progress.lessonsCompleted.length;
  const totalLessons = VOCAB_LESSONS
    ? Object.keys(VOCAB_LESSONS).length
    : TOPICS.length;

  const quizCount = progress.quizzes.length;

  const firstTopic = TOPICS[0];
  const firstLessonProgress = firstTopic
    ? progress.lessonsCompleted.includes(firstTopic.id)
      ? 100
      : 0
    : 0;

  return (
    <AppShell>
      <div className="flex flex-col gap-8">

        {/* HERO */}
        <section className="overflow-hidden rounded-3xl bg-navy text-white">
          <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[1.15fr_0.85fr] lg:p-14">

            <div className="flex flex-col gap-5">
              <p className="font-display text-sm font-bold uppercase tracking-wide text-xp">
                Study4Fun
              </p>

              <h1 className="max-w-2xl font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                Learn English.
                <br />
                <span className="text-xp">Have Fun.</span>
              </h1>

              <p className="max-w-xl text-lg leading-relaxed text-blue-100/85">
                Learn new words, practice grammar and test your English skills.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link to="/aprender">
                  <Button variant="xp" size="lg">
                    <BookOpen className="h-5 w-5" aria-hidden="true" />
                    Start Learning
                  </Button>
                </Link>

                <Link
                  to="/progresso"
                  className="inline-flex h-14 items-center justify-center gap-2 rounded-xl border-2 border-white/20 px-6 font-display font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <TrendingUp className="h-5 w-5" aria-hidden="true" />
                  Meu progresso
                </Link>
              </div>
            </div>

            <div className="relative hidden min-h-[300px] items-end justify-center sm:flex">
              <div className="absolute left-1/2 top-4 -translate-x-1/2">
                <SpeechBubble tail="bottom">
                  Let's learn English!
                </SpeechBubble>
              </div>

              <div className="flex items-end justify-center gap-1">
                <CharacterImage
                  id="duke"
                  className="h-36 lg:h-44"
                  animated
                  eager
                  decorative
                />

                <CharacterImage
                  id="flick"
                  className="h-40 lg:h-48"
                  animated
                  eager
                  decorative
                />

                <CharacterImage
                  id="bunny"
                  className="h-44 lg:h-52"
                  animated
                  eager
                  decorative
                />

                <CharacterImage
                  id="nina"
                  className="h-40 lg:h-48"
                  animated
                  eager
                  decorative
                />
              </div>
            </div>
          </div>
        </section>

        {/* CONTINUE LEARNING */}
        <section className="flex flex-col gap-4">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-primary">
                Continue Learning
              </p>

              <h2 className="font-display text-2xl font-bold text-navy">
                Continue de onde parou
              </h2>
            </div>

            <Link
              to="/aprender"
              className="hidden items-center gap-1.5 font-display text-sm font-semibold text-primary hover:underline sm:flex"
            >
              Ver tudo
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <Link
            to="/aprender"
            className="group grid gap-5 rounded-3xl border-2 border-border bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:p-6"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50">
              <BookOpen className="h-8 w-8 text-primary" aria-hidden="true" />
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-slate-500">
                    Próximo conteúdo
                  </p>

                  <h3 className="font-display text-xl font-bold text-navy">
                    Verb to Be
                  </h3>
                </div>

                <span className="font-display text-sm font-bold text-primary">
                  {firstLessonProgress}%
                </span>
              </div>

              <ProgressBar
                value={firstLessonProgress}
                label="Progresso em Verb to Be"
              />
            </div>

            <span className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-4 font-display text-sm font-semibold text-white transition-colors group-hover:bg-[#1d4ed8]">
              Continuar
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        </section>

        {/* ACTIVITIES */}
        <section className="flex flex-col gap-4">
          <div>
            <p className="text-sm font-semibold text-primary">
              Choose Your Activity
            </p>

            <h2 className="font-display text-2xl font-bold text-navy">
              Escolha uma atividade
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <ActivityCard
              to="/aprender"
              icon={<BookOpen className="h-6 w-6" />}
              title="Learn"
              description="Aprenda gramática e vocabulário."
            />

            <ActivityCard
              to="/flashcards"
              icon={<Layers className="h-6 w-6" />}
              title="Flashcards"
              description="Revise palavras de forma rápida."
            />

            <ActivityCard
              to="/exercicios"
              icon={<PenLine className="h-6 w-6" />}
              title="Exercises"
              description="Pratique com diferentes desafios."
            />

            <ActivityCard
              to="/quiz"
              icon={<Trophy className="h-6 w-6" />}
              title="Quiz"
              description="Teste seus conhecimentos."
            />
          </div>
        </section>

        {/* PROGRESS */}
        <section className="flex flex-col gap-4">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-primary">
                Your Progress
              </p>

              <h2 className="font-display text-2xl font-bold text-navy">
                Seu progresso
              </h2>
            </div>

            <Link
              to="/progresso"
              className="flex items-center gap-1.5 font-display text-sm font-semibold text-primary hover:underline"
            >
              Ver detalhes
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <ProgressStat
              icon={<Star className="h-5 w-5 fill-xp text-[#ca8a04]" />}
              label="XP"
              value={`${progress.xp}`}
            />

            <ProgressStat
              icon={<BookOpen className="h-5 w-5 text-primary" />}
              label="Conteúdos"
              value={`${completedLessons}/${totalLessons}`}
            />

            <ProgressStat
              icon={<Trophy className="h-5 w-5 text-primary" />}
              label="Quizzes"
              value={`${quizCount}`}
            />
          </div>

          <div className="rounded-3xl border border-border bg-white p-5 sm:p-6">
            <div className="mb-3 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-slate-500">
                  Seu nível atual
                </p>

                <p className="font-display text-xl font-bold text-navy">
                  Level {level.level}
                </p>
              </div>

              <span className="font-display font-bold text-primary">
                {level.percent}%
              </span>
            </div>

            <ProgressBar
              value={level.percent}
              label="Progresso para o próximo nível"
            />
          </div>
        </section>

      </div>
    </AppShell>
  );
}

function ActivityCard({
  to,
  icon,
  title,
  description,
}: {
  to: '/aprender' | '/flashcards' | '/exercicios' | '/quiz';
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <Link
      to={to}
      className="group flex min-h-40 flex-col justify-between rounded-3xl border-2 border-border bg-white p-5 transition-all hover:-translate-y-1 hover:border-primary/40"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-primary">
        {icon}
      </span>

      <div className="mt-5">
        <h3 className="font-display text-lg font-bold text-navy">
          {title}
        </h3>

        <p className="mt-1 text-sm leading-relaxed text-slate-500">
          {description}
        </p>
      </div>

      <ArrowRight className="mt-4 h-5 w-5 text-primary transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

function ProgressStat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-border bg-white p-5">
      <span
        className="flex h-11 w-11 items-center justify-center rounded-xl bg-muted"
        aria-hidden="true"
      >
        {icon}
      </span>

      <div>
        <p className="text-sm text-slate-500">{label}</p>
        <p className="font-display text-2xl font-bold text-navy">
          {value}
        </p>
      </div>
    </div>
  );
}