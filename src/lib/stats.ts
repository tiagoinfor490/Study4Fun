import { VOCAB_LESSONS } from '../data/lessons';
import { getQuestionsByTopic } from '../data/questions';
import { GRAMMAR_TOPICS, TOPICS, VOCAB_TOPICS, type Topic } from '../data/topics';
import type { Progress } from './progress-store';

function average(values: number[]): number {
	if (values.length === 0) return 0;
	return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function exerciseRatio(progress: Progress, topicId: string): number {
	const record = progress.exercises[topicId];
	return record && record.total > 0 ? record.best / record.total : 0;
}

function flashcardRatio(progress: Progress, topicId: string): number {
	const words = VOCAB_LESSONS[topicId]?.words.length ?? 0;
	const record = progress.flashcards[topicId];
	return words > 0 && record ? record.known.length / words : 0;
}

/** Progresso de 0 a 100 de um conteúdo (lição + exercícios + flashcards). */
export function getTopicProgress(progress: Progress, topic: Topic): number {
	const parts: number[] = [progress.lessonsCompleted.includes(topic.id) ? 1 : 0];
	if (getQuestionsByTopic(topic.id).length > 0) parts.push(exerciseRatio(progress, topic.id));
	if (topic.kind === 'vocabulary') parts.push(flashcardRatio(progress, topic.id));
	return Math.round(average(parts) * 100);
}

export function getAreaStats(progress: Progress) {
	const grammar = Math.round(average(GRAMMAR_TOPICS.map((topic) => getTopicProgress(progress, topic))));
	const vocabulary = Math.round(average(VOCAB_TOPICS.map((topic) => getTopicProgress(progress, topic))));
	const practiced = TOPICS.filter((topic) => getQuestionsByTopic(topic.id).length > 0);
	const exercises = Math.round(average(practiced.map((topic) => exerciseRatio(progress, topic.id))) * 100);
	const recentQuizzes = progress.quizzes.slice(-5);
	const quizzes = Math.round(average(recentQuizzes.map((quiz) => quiz.score / quiz.total)) * 100);
	const accuracy = progress.answered > 0 ? Math.round((progress.correct / progress.answered) * 100) : 0;

	return {
		grammar,
		vocabulary,
		exercises,
		quizzes,
		accuracy,
		lessonsCompleted: progress.lessonsCompleted.length,
		totalLessons: TOPICS.length,
		exerciseSessions: progress.exerciseSessions,
		quizzesDone: progress.quizzes.length,
	};
}
