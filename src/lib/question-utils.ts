import type { Question } from '../data/questions';

export function shuffle<T>(items: readonly T[]): T[] {
	const result = [...items];
	for (let i = result.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[result[i], result[j]] = [result[j], result[i]];
	}
	return result;
}

/** Normaliza respostas: ignora maiúsculas, espaços extras e pontuação final. */
export function normalizeAnswer(value: string): string {
	return value
		.trim()
		.toLowerCase()
		.replace(/[’‘]/g, "'")
		.replace(/[.!?]+$/, '')
		.replace(/\s+/g, ' ');
}

export interface WordToken {
	id: number;
	text: string;
}

export interface PreparedQuestion {
	question: Question;
	options: string[];
	words: WordToken[];
	right: string[];
}

/** Embaralha alternativas, palavras e colunas para cada sessão. */
export function prepareQuestion(question: Question): PreparedQuestion {
	const prepared: PreparedQuestion = { question, options: [], words: [], right: [] };

	if (question.type === 'mc' || question.type === 'image') {
		prepared.options = shuffle(question.options);
	}

	if (question.type === 'order') {
		const tokens = question.words.map((text, id) => ({ id, text }));
		let shuffled = shuffle(tokens);
		for (let tries = 0; tries < 5; tries++) {
			const joined = shuffled.map((token) => token.text).join(' ');
			if (normalizeAnswer(joined) !== normalizeAnswer(question.answer)) break;
			shuffled = shuffle(tokens);
		}
		prepared.words = shuffled;
	}

	if (question.type === 'match') {
		prepared.right = shuffle(question.pairs.map((pair) => pair[1]));
	}

	return prepared;
}

/** Texto da resposta correta, usado quando a resposta é revelada. */
export function getAnswerText(question: Question): string {
	switch (question.type) {
		case 'mc':
		case 'image':
			return question.answer;
		case 'fill':
			return question.answers[0];
		case 'order':
			return `${question.answer}.`;
		case 'match':
			return question.pairs.map(([left, right]) => `${left} → ${right}`).join(' · ');
	}
}

export const QUESTION_TYPE_LABELS: Record<Question['type'], string> = {
	mc: 'Múltipla escolha',
	image: 'Imagem',
	fill: 'Complete a frase',
	order: 'Ordem das palavras',
	match: 'Relacionar',
};
