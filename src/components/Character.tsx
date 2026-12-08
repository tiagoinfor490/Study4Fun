import { useState, type ReactNode } from 'react';

import { CHARACTERS, type CharacterId } from '@/data/characters';

interface CharacterImageProps {
  id: CharacterId;
  className?: string;
  decorative?: boolean;
  animated?: boolean;
  eager?: boolean;
}

/** Imagem do personagem com fallback caso o arquivo não carregue. */
export function CharacterImage({ id, className = '', decorative = false, animated = false, eager = false }: CharacterImageProps) {
  const character = CHARACTERS[id];
  const [failed, setFailed] = useState(false);
  const alt = decorative ? '' : `${character.name}, ${character.species.toLowerCase()} da Study4Fun Crew`;

  if (failed) {
    return (
      <div data-ev-id="ev_2a5b89dab1"
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : alt}
      aria-hidden={decorative || undefined}
      className={`flex aspect-[3/5] items-center justify-center rounded-2xl bg-muted font-display text-3xl font-bold text-navy ${className}`}>
        
				{character.name[0]}
			</div>);

  }

  return (
    <img data-ev-id="ev_78818fdfe4"
    src={character.image}
    alt={alt}
    loading={eager ? 'eager' : 'lazy'}
    draggable={false}
    onError={() => setFailed(true)}
    className={`w-auto select-none object-contain ${animated ? 'char-float' : ''} ${className}`} />);


}

interface SpeechBubbleProps {
  children: ReactNode;
  className?: string;
  tail?: 'left' | 'bottom';
}

export function SpeechBubble({ children, className = '', tail = 'left' }: SpeechBubbleProps) {
  return (
    <div data-ev-id="ev_997b578377"
    className={`relative rounded-2xl border-2 border-navy bg-white px-4 py-2.5 font-display text-sm font-semibold text-navy ${className}`}>
      
			<span data-ev-id="ev_2dd9745fd4" lang="en">{children}</span>
			<span data-ev-id="ev_a1037babc3"
      aria-hidden="true"
      className={
      tail === 'left' ?
      'absolute -left-[9px] top-1/2 h-4 w-4 -translate-y-1/2 rotate-45 border-b-2 border-l-2 border-navy bg-white' :
      'absolute -bottom-[9px] left-8 h-4 w-4 rotate-45 border-b-2 border-r-2 border-navy bg-white'
      } />
      
		</div>);

}