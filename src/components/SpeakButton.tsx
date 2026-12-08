import { Volume2 } from 'lucide-react';

/** Pronúncia em inglês usando a síntese de voz do navegador (quando disponível). */
export function SpeakButton({ text, className = '' }: {text: string;className?: string;}) {
  function speak() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.9;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  }

  return (
    <button data-ev-id="ev_889375a82a"
    type="button"
    onClick={(event) => {
      event.stopPropagation();
      speak();
    }}
    aria-label={`Ouvir pronúncia: ${text}`}
    title="Ouvir pronúncia"
    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-primary transition-colors hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${className}`}>
      
			<Volume2 className="h-5 w-5" aria-hidden="true" />
		</button>);

}