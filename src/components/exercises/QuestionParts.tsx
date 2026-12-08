import {
  Apple,
  Backpack,
  Bed,
  BookOpen,
  Bus,
  CircleCheck,
  CircleX,
  Coffee,
  Egg,
  Keyboard,
  Laptop,
  Milk,
  Monitor,
  Mouse,
  Pencil,
  Printer,
  Wifi,
  type LucideIcon } from
'lucide-react';
import { Fragment } from 'react';

import type { ImageKey } from '@/data/questions';

const IMAGE_ICONS: Record<ImageKey, LucideIcon> = {
  keyboard: Keyboard,
  mouse: Mouse,
  monitor: Monitor,
  printer: Printer,
  laptop: Laptop,
  wifi: Wifi,
  book: BookOpen,
  pencil: Pencil,
  backpack: Backpack,
  apple: Apple,
  egg: Egg,
  milk: Milk,
  bus: Bus,
  coffee: Coffee,
  bed: Bed
};

export const LETTERS = ['A', 'B', 'C', 'D'];

export function QuestionVisual({ image }: {image: ImageKey;}) {
  const Icon = IMAGE_ICONS[image];
  return (
    <div data-ev-id="ev_aa6fe334bd"
    role="img"
    aria-label="Ilustração do objeto da questão"
    className="mx-auto flex h-36 w-36 items-center justify-center rounded-3xl border-2 border-navy bg-[#eff6ff] sm:h-44 sm:w-44">
      
			<Icon className="h-20 w-20 text-navy sm:h-24 sm:w-24" strokeWidth={1.6} aria-hidden="true" />
		</div>);

}

/** Renderiza frases com lacuna (___) de forma visual e acessível. */
export function Sentence({ text }: {text: string;}) {
  const parts = text.split('___');
  return (
    <>
			{parts.map((part, index) =>
      <Fragment key={index}>
					{part}
					{index < parts.length - 1 &&
        <>
							<span data-ev-id="ev_e3f3db96ad" aria-hidden="true" className="mx-1 inline-block w-16 translate-y-1 border-b-4 border-primary" />
							<span data-ev-id="ev_d7a2cba9ed" className="sr-only">lacuna</span>
						</>
        }
				</Fragment>
      )}
		</>);

}

export function QuestionHeading({ instruction, prompt }: {instruction: string;prompt?: string;}) {
  return (
    <div data-ev-id="ev_ca3846977b" className="flex flex-col gap-2">
			<p data-ev-id="ev_12cb6fd178" className="text-sm font-semibold text-slate-500">{instruction}</p>
			{prompt &&
      <p data-ev-id="ev_f3ade312e0" lang="en" className="font-display text-2xl font-bold leading-snug text-navy text-balance sm:text-3xl">
					<Sentence text={prompt} />
				</p>
      }
		</div>);

}

export type OptionState = 'idle' | 'selected' | 'correct' | 'wrong' | 'dim';

const OPTION_STYLES: Record<OptionState, string> = {
  idle: 'border-border bg-white hover:border-primary/50 hover:bg-[#eff6ff]',
  selected: 'border-primary bg-[#eff6ff] ring-2 ring-primary/20',
  correct: 'border-success bg-green-50',
  wrong: 'option-shake border-destructive bg-red-50',
  dim: 'border-border bg-white opacity-55'
};

interface OptionButtonProps {
  label: string;
  letter: string;
  state: OptionState;
  disabled?: boolean;
  onClick: () => void;
}

export function OptionButton({ label, letter, state, disabled, onClick }: OptionButtonProps) {
  return (
    <button data-ev-id="ev_b6b3b76d7b"
    type="button"
    onClick={onClick}
    disabled={disabled}
    aria-pressed={state === 'selected'}
    className={`flex min-h-14 w-full items-center gap-3 rounded-xl border-2 px-4 py-3 text-left text-base font-medium text-navy transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 disabled:cursor-default ${OPTION_STYLES[state]}`}>
      
			<span data-ev-id="ev_306eb87c7b"
      aria-hidden="true"
      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-display text-sm font-bold ${
      state === 'selected' ? 'bg-primary text-white' : 'bg-muted text-navy'}`
      }>
        
				{letter}
			</span>
			<span data-ev-id="ev_1e30cd9cfc" lang="en" className="flex-1">
				{label}
			</span>
			{state === 'correct' &&
      <span data-ev-id="ev_4936b55b1b" className="flex items-center gap-1 text-xs font-semibold text-success">
					<CircleCheck className="h-5 w-5" aria-hidden="true" />
					Correta
				</span>
      }
			{state === 'wrong' &&
      <span data-ev-id="ev_e49c4cfa38" className="flex items-center gap-1 text-xs font-semibold text-destructive">
					<CircleX className="h-5 w-5" aria-hidden="true" />
					Incorreta
				</span>
      }
		</button>);

}