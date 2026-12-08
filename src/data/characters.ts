import bunnyImage from '../assets/uploads/bunny.png';
import dukeImage from '../assets/uploads/duke.png';
import flickImage from '../assets/uploads/flick.png';
import ninaImage from '../assets/uploads/nina.png';

export type CharacterId = 'duke' | 'flick' | 'bunny' | 'nina';

export interface Character {
	id: CharacterId;
	name: string;
	species: string;
	role: string;
	personality: string;
	image: string;
	phrases: string[];
}

export const CHARACTERS: Record<CharacterId, Character> = {
	duke: {
		id: 'duke',
		name: 'Duke',
		species: 'Pato',
		role: 'Gramática',
		personality: 'Inteligente, organizado e didático.',
		image: dukeImage,
		phrases: ['Vamos aprender!', 'Remember the rule!', "You've got this!"],
	},
	flick: {
		id: 'flick',
		name: 'Flick',
		species: 'Sapo',
		role: 'Vocabulário',
		personality: 'Curioso, divertido e explorador.',
		image: flickImage,
		phrases: ["Let's discover!", "What's this word?", 'I learned something new!'],
	},
	bunny: {
		id: 'bunny',
		name: 'Bunny',
		species: 'Coelho',
		role: 'Exercícios',
		personality: 'Energético, competitivo e motivador.',
		image: bunnyImage,
		phrases: ["Let's practice!", 'One more challenge!', 'Can you beat me?'],
	},
	nina: {
		id: 'nina',
		name: 'Nina',
		species: 'Gata',
		role: 'Quiz e Progresso',
		personality: 'Confiante, estratégica e desafiadora.',
		image: ninaImage,
		phrases: ['Ready for the quiz?', "Let's see what you know.", 'Great score!', 'Level up!'],
	},
};
