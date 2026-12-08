import type { ReactNode } from 'react';

import type { CharacterId } from '@/data/characters';

import { CharacterImage, SpeechBubble } from './Character';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  character: CharacterId;
  phrase: string;
  children?: ReactNode;
}

export function PageHeader({ eyebrow, title, description, character, phrase, children }: PageHeaderProps) {
  return (
    <header data-ev-id="ev_eb9375533b" className="relative mb-8 overflow-hidden rounded-3xl border border-border bg-white">
			<div data-ev-id="ev_0e20148394" className="flex items-end gap-4 px-6 pt-6 sm:px-8 sm:pt-8">
				<div data-ev-id="ev_707beaf596" className="flex flex-1 flex-col gap-3 pb-6 sm:pb-8">
					<p data-ev-id="ev_52d7b70801" className="text-sm font-semibold text-primary">{eyebrow}</p>
					<h1 data-ev-id="ev_aec20e9a66" className="font-display text-3xl font-bold tracking-tight text-navy text-balance sm:text-4xl">{title}</h1>
					<p data-ev-id="ev_00ce8740ec" className="max-w-xl text-base text-slate-600 text-pretty">{description}</p>
					{children}
				</div>
				<div data-ev-id="ev_d9f719b533" className="hidden shrink-0 items-end gap-3 sm:flex">
					<SpeechBubble className="mb-24 max-w-[170px]">{phrase}</SpeechBubble>
					<CharacterImage id={character} className="h-44 lg:h-52" animated eager />
				</div>
			</div>
		</header>);

}