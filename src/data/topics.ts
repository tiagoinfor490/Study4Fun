import type { CharacterId } from './characters';

export type TopicKind = 'grammar' | 'vocabulary';

export interface Topic {
	id: string;
	kind: TopicKind;
	title: string;
	subtitle: string;
	description: string;
	level: 'Iniciante' | 'Básico';
	character: CharacterId;
	featured?: boolean;
}

export const TOPICS: Topic[] = [
	{
		id: 'verb-to-be',
		kind: 'grammar',
		title: 'Verb to Be',
		subtitle: 'Gramática',
		description: 'Aprenda como utilizar am, is e are.',
		level: 'Iniciante',
		character: 'duke',
	},
	{
		id: 'comparatives',
		kind: 'grammar',
		title: 'Comparatives',
		subtitle: 'Gramática',
		description: 'Compare pessoas, coisas e lugares com -er e more.',
		level: 'Iniciante',
		character: 'duke',
	},
	{
		id: 'superlatives',
		kind: 'grammar',
		title: 'Superlatives',
		subtitle: 'Gramática',
		description: 'Diga quem é o maior, o melhor e o mais interessante.',
		level: 'Básico',
		character: 'duke',
	},
	{
		id: 'basic-grammar',
		kind: 'grammar',
		title: 'Basic Grammar',
		subtitle: 'Gramática',
		description: 'Artigos, plural, there is/are e simple present.',
		level: 'Iniciante',
		character: 'duke',
	},
	{
		id: 'technology',
		kind: 'vocabulary',
		title: 'Technology',
		subtitle: 'Tecnologia',
		description: 'Termos essenciais para quem estuda Informática: hardware, arquivos, redes e mais.',
		level: 'Iniciante',
		character: 'flick',
		featured: true,
	},
	{
		id: 'school',
		kind: 'vocabulary',
		title: 'School',
		subtitle: 'Escola',
		description: 'Objetos e pessoas da sala de aula.',
		level: 'Iniciante',
		character: 'flick',
	},
	{
		id: 'family',
		kind: 'vocabulary',
		title: 'Family',
		subtitle: 'Família',
		description: 'Os membros da sua família.',
		level: 'Iniciante',
		character: 'flick',
	},
	{
		id: 'food',
		kind: 'vocabulary',
		title: 'Food',
		subtitle: 'Comida',
		description: 'Alimentos e bebidas do dia a dia.',
		level: 'Iniciante',
		character: 'flick',
	},
	{
		id: 'colors',
		kind: 'vocabulary',
		title: 'Colors',
		subtitle: 'Cores',
		description: 'As cores mais usadas em inglês.',
		level: 'Iniciante',
		character: 'flick',
	},
	{
		id: 'numbers',
		kind: 'vocabulary',
		title: 'Numbers',
		subtitle: 'Números',
		description: 'Os números de one a ten.',
		level: 'Iniciante',
		character: 'flick',
	},
	{
		id: 'daily-life',
		kind: 'vocabulary',
		title: 'Daily Life',
		subtitle: 'Dia a dia',
		description: 'Rotina, refeições e atividades diárias.',
		level: 'Iniciante',
		character: 'flick',
	},
];

export const GRAMMAR_TOPICS = TOPICS.filter((topic) => topic.kind === 'grammar');
export const VOCAB_TOPICS = TOPICS.filter((topic) => topic.kind === 'vocabulary');

export function getTopic(id: string | null | undefined): Topic | undefined {
	if (!id) return undefined;
	return TOPICS.find((topic) => topic.id === id);
}
