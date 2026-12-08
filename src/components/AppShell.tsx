import { Link } from '@tanstack/react-router';
import { BookOpen, House, Layers, PenLine, Star, TrendingUp, Trophy } from 'lucide-react';
import type { ReactNode } from 'react';

import logo from '@/assets/uploads/logo.png';
import { calculateLevel, useProgress, useXpGains } from '@/lib/progress-store';

import { ProgressBar } from './ui/ProgressBar';

const DESKTOP_NAV = [
{ to: '/', label: 'Início', icon: House, exact: true },
{ to: '/aprender', label: 'Aprender', icon: BookOpen, exact: false },
{ to: '/flashcards', label: 'Flashcards', icon: Layers, exact: false },
{ to: '/exercicios', label: 'Exercícios', icon: PenLine, exact: false },
{ to: '/quiz', label: 'Quiz', icon: Trophy, exact: false },
{ to: '/progresso', label: 'Progresso', icon: TrendingUp, exact: false }] as
const;

const MOBILE_NAV = [
{ to: '/', label: 'Início', icon: House, exact: true },
{ to: '/aprender', label: 'Aprender', icon: BookOpen, exact: false },
{ to: '/exercicios', label: 'Praticar', icon: PenLine, exact: false },
{ to: '/quiz', label: 'Quiz', icon: Trophy, exact: false },
{ to: '/progresso', label: 'Progresso', icon: TrendingUp, exact: false }] as
const;

function LevelWidget() {
  const progress = useProgress();
  const level = calculateLevel(progress.xp);
  return (
    <div data-ev-id="ev_00044fd7c7" className="rounded-2xl bg-white/[0.06] p-4">
			<div data-ev-id="ev_4b12d42007" className="flex items-center justify-between">
				<div data-ev-id="ev_a8564dd4d4" className="flex items-center gap-2">
					<span data-ev-id="ev_4cc5da0144" className="flex h-9 w-9 items-center justify-center rounded-lg bg-xp">
						<Star className="h-5 w-5 fill-navy text-navy" aria-hidden="true" />
					</span>
					<div data-ev-id="ev_136ff8e17c" className="leading-tight">
						<p data-ev-id="ev_8da99bf0a5" className="text-xs text-blue-100/70">Nível</p>
						<p data-ev-id="ev_75480c3131" className="font-display text-lg font-bold text-white">{level.level}</p>
					</div>
				</div>
				<p data-ev-id="ev_c572707292" className="font-display text-sm font-semibold text-xp">{progress.xp} XP</p>
			</div>
			<div data-ev-id="ev_8942f9bdfd" className="mt-3">
				<ProgressBar value={level.percent} tone="yellow" track="dark" size="sm" label="Progresso para o próximo nível" />
			</div>
			<p data-ev-id="ev_bad8c0fdf0" className="mt-2 text-xs text-blue-100/70">
				Faltam {level.remaining} XP para o nível {level.level + 1}
			</p>
		</div>);

}

function MobileLevelChip() {
  const progress = useProgress();
  const level = calculateLevel(progress.xp);
  return (
    <Link data-ev-id="ev_6a211d9344"
    to="/progresso"
    className="flex items-center gap-2 rounded-xl border border-border bg-white px-3 py-1.5"
    aria-label={`Nível ${level.level}, ${progress.xp} XP. Ver progresso`}>
      
			<Star className="h-4 w-4 fill-xp text-[#ca8a04]" aria-hidden="true" />
			<span data-ev-id="ev_75024e3b40" className="font-display text-sm font-bold text-navy">Nv {level.level}</span>
			<span data-ev-id="ev_8962be8860" className="h-4 w-px bg-border" aria-hidden="true" />
			<span data-ev-id="ev_a13f4bc932" className="font-display text-sm font-semibold text-slate-600">{progress.xp} XP</span>
		</Link>);

}

function XpToasts() {
  const gains = useXpGains();
  return (
    <div data-ev-id="ev_2cfb41b735" aria-live="polite" className="pointer-events-none fixed right-4 top-20 z-50 flex flex-col items-end gap-2 lg:top-6">
			{gains.map((gain) =>
      <div data-ev-id="ev_bc2929c045"
      key={gain.id}
      className="xp-pop flex items-center gap-2 rounded-xl border-2 border-navy bg-xp px-4 py-2 font-display font-bold text-navy">
        
					<Star className="h-4 w-4 fill-navy" aria-hidden="true" />+{gain.amount} XP
				</div>
      )}
		</div>);

}

export function AppShell({ children }: {children: ReactNode;}) {
  return (
    <div data-ev-id="ev_02872c9e03" className="min-h-screen bg-muted font-sans text-slate-800 antialiased">
			<a data-ev-id="ev_f564545684"
      href="#conteudo"
      className="sr-only z-[60] rounded-lg bg-white px-4 py-2 font-semibold text-navy focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        
				Pular para o conteúdo
			</a>

			{/* Sidebar — desktop */}
			<aside data-ev-id="ev_fa38f8a76a" className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col bg-navy px-4 py-6 lg:flex">
				<Link data-ev-id="ev_95acc1b59d" to="/" className="mb-8 block rounded-2xl px-2 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-xp" aria-label="Study4Fun — Início">
					<img data-ev-id="ev_b9ceb12b2c" src={logo} alt="Study4Fun" className="mx-auto h-auto w-full max-w-[180px] invert hue-rotate-180 saturate-150 mix-blend-screen" />
				</Link>
				<nav data-ev-id="ev_5d3d4c3923" aria-label="Navegação principal">
					<ul data-ev-id="ev_de239b79a4" className="flex flex-col gap-1">
						{DESKTOP_NAV.map((item) =>
            <li data-ev-id="ev_6d7625e6a6" key={item.to}>
								<Link data-ev-id="ev_914c0dcd61"
              to={item.to}
              activeOptions={{ exact: item.exact, includeSearch: false }}
              className="group relative flex items-center gap-3 rounded-xl px-4 py-3 text-[15px] font-medium text-blue-100/75 transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-xp data-[status=active]:bg-white/10 data-[status=active]:text-white">
                
									<span data-ev-id="ev_7837a83e9d"
                aria-hidden="true"
                className="absolute bottom-2.5 left-0 top-2.5 w-1 rounded-r bg-xp opacity-0 transition-opacity group-data-[status=active]:opacity-100" />
                
									<item.icon className="h-5 w-5" aria-hidden="true" />
									{item.label}
								</Link>
							</li>
            )}
					</ul>
				</nav>
				<div data-ev-id="ev_57371cee15" className="mt-auto">
					<LevelWidget />
				</div>
			</aside>

			{/* Topo — mobile */}
			<header data-ev-id="ev_79bde0260c" className="sticky top-0 z-30 flex items-center justify-between border-b border-border bg-white/95 px-4 py-2.5 backdrop-blur lg:hidden">
				<Link data-ev-id="ev_de088f77c2" to="/" aria-label="Study4Fun — Início">
					<img data-ev-id="ev_5accb7e750" src={logo} alt="Study4Fun" className="h-9 w-auto" />
				</Link>
				<MobileLevelChip />
			</header>

			<main data-ev-id="ev_10a5a09215" id="conteudo" className="lg:pl-64">
				<div data-ev-id="ev_c04d63e6b2" className="page-enter mx-auto w-full max-w-6xl px-4 pb-28 pt-5 sm:px-6 lg:px-10 lg:pb-14 lg:pt-10">{children}</div>
			</main>

			{/* Navegação inferior — mobile */}
			<nav data-ev-id="ev_76b2fffcde"
      aria-label="Navegação principal"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-white pb-[env(safe-area-inset-bottom)] lg:hidden">
        
				<ul data-ev-id="ev_a16cea97c9" className="grid grid-cols-5">
					{MOBILE_NAV.map((item) =>
          <li data-ev-id="ev_c23b92e15a" key={item.to}>
							<Link data-ev-id="ev_690d2cdc7c"
            to={item.to}
            activeOptions={{ exact: item.exact, includeSearch: false }}
            className="group flex min-h-16 flex-col items-center justify-center gap-1 px-1 text-[11px] font-semibold text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary data-[status=active]:text-primary">
              
								<span data-ev-id="ev_c7b82f1148" className="flex h-8 w-12 items-center justify-center rounded-lg transition-colors group-data-[status=active]:bg-blue-50">
									<item.icon className="h-5 w-5" aria-hidden="true" />
								</span>
								{item.label}
							</Link>
						</li>
          )}
				</ul>
			</nav>

			<XpToasts />
		</div>);

}