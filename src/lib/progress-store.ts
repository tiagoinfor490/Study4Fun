import { useSyncExternalStore } from 'react';

/* =========================================================
 * Study4Fun — armazenamento de progresso (localStorage)
 * ========================================================= */

export const STORAGE_KEY = 'study4fun:progress:v1';
export const XP_PER_LEVEL = 100;

export const XP_REWARDS = {
	lesson: 20,
	correctAnswer: 10,
	flashcards: 15,
	quiz: 30,
} as const;

export interface ExerciseRecord {
	best: number;
	total: number;
	attempts: number;
}

export interface FlashcardRecord {
	known: string[];
	review: string[];
	completed: boolean;
}

export interface QuizRecord {
	score: number;
	total: number;
	date: string;
}

export interface Progress {
	xp: number;
	lessonsStarted: string[];
	lessonsCompleted: string[];
	exercises: Record<string, ExerciseRecord>;
	exerciseSessions: number;
	answered: number;
	correct: number;
	quizzes: QuizRecord[];
	recentQuizIds: string[];
	flashcards: Record<string, FlashcardRecord>;
	lastTopic: string | null;
}

export function createEmptyProgress(): Progress {
	return {
		xp: 0,
		lessonsStarted: [],
		lessonsCompleted: [],
		exercises: {},
		exerciseSessions: 0,
		answered: 0,
		correct: 0,
		quizzes: [],
		recentQuizIds: [],
		flashcards: {},
		lastTopic: null,
	};
}

/** Recupera o progresso salvo. */
export function loadProgress(): Progress {
	if (typeof window === 'undefined') return createEmptyProgress();
	try {
		const raw = window.localStorage.getItem(STORAGE_KEY);
		if (!raw) return createEmptyProgress();
		const parsed = JSON.parse(raw) as Partial<Progress>;
		return { ...createEmptyProgress(), ...parsed };
	} catch {
		return createEmptyProgress();
	}
}

/** Salva o progresso. */
export function saveProgress(progress: Progress) {
	try {
		window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
	} catch {
		// Armazenamento indisponível (modo privado, cota cheia...)
	}
}

/** Calcula nível a partir do XP total. */
export function calculateLevel(xp: number) {
	const level = Math.floor(xp / XP_PER_LEVEL) + 1;
	const current = xp % XP_PER_LEVEL;
	return {
		level,
		current,
		needed: XP_PER_LEVEL,
		remaining: XP_PER_LEVEL - current,
		percent: Math.round((current / XP_PER_LEVEL) * 100),
	};
}

/* ---------- store reativo ---------- */

const serverSnapshot = createEmptyProgress();
let cache: Progress | null = null;
const listeners = new Set<() => void>();

function getSnapshot(): Progress {
	if (cache === null) cache = loadProgress();
	return cache;
}

function getServerSnapshot(): Progress {
	return serverSnapshot;
}

function subscribe(listener: () => void) {
	listeners.add(listener);
	const onStorage = (event: StorageEvent) => {
		if (event.key === STORAGE_KEY) {
			cache = loadProgress();
			listener();
		}
	};
	window.addEventListener('storage', onStorage);
	return () => {
		listeners.delete(listener);
		window.removeEventListener('storage', onStorage);
	};
}

function update(fn: (progress: Progress) => Progress) {
	const current = getSnapshot();
	const next = fn(current);
	if (next === current) return;
	cache = next;
	saveProgress(next);
	listeners.forEach((listener) => listener());
}

export function useProgress(): Progress {
	return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/* ---------- notificações de XP ---------- */

export interface XpGain {
	id: number;
	amount: number;
}

let gains: XpGain[] = [];
let nextGainId = 1;
const noGains: XpGain[] = [];
const gainListeners = new Set<() => void>();

function emitGains() {
	gainListeners.forEach((listener) => listener());
}

function subscribeGains(listener: () => void) {
	gainListeners.add(listener);
	return () => {
		gainListeners.delete(listener);
	};
}

function pushGain(amount: number) {
	const id = nextGainId++;
	gains = [...gains, { id, amount }];
	emitGains();
	window.setTimeout(() => {
		gains = gains.filter((gain) => gain.id !== id);
		emitGains();
	}, 1800);
}

export function useXpGains(): XpGain[] {
	return useSyncExternalStore(
		subscribeGains,
		() => gains,
		() => noGains,
	);
}

/* ---------- ações ---------- */

/** Atualiza o XP e mostra a notificação. */
export function awardXp(amount: number) {
	if (amount <= 0) return;
	update((p) => ({ ...p, xp: p.xp + amount }));
	pushGain(amount);
}

export function markLessonStarted(topicId: string) {
	update((p) => {
		if (p.lastTopic === topicId && p.lessonsStarted.includes(topicId)) return p;
		return {
			...p,
			lastTopic: topicId,
			lessonsStarted: p.lessonsStarted.includes(topicId) ? p.lessonsStarted : [...p.lessonsStarted, topicId],
		};
	});
}

/** Conclui uma lição (+20 XP uma única vez). */
export function completeLesson(topicId: string): boolean {
	if (getSnapshot().lessonsCompleted.includes(topicId)) return false;
	update((p) => ({
		...p,
		lastTopic: topicId,
		lessonsCompleted: [...p.lessonsCompleted, topicId],
		lessonsStarted: p.lessonsStarted.includes(topicId) ? p.lessonsStarted : [...p.lessonsStarted, topicId],
	}));
	awardXp(XP_REWARDS.lesson);
	return true;
}

/** Registra uma resposta (+10 XP se correta). */
export function registerAnswer(correct: boolean) {
	update((p) => ({ ...p, answered: p.answered + 1, correct: p.correct + (correct ? 1 : 0) }));
	if (correct) awardXp(XP_REWARDS.correctAnswer);
}

export function recordExerciseSession(topicId: string, score: number, total: number) {
	update((p) => {
		const prev = p.exercises[topicId];
		const isBetter = !prev || score / total > prev.best / prev.total;
		const record: ExerciseRecord = {
			best: isBetter || !prev ? score : prev.best,
			total: isBetter || !prev ? total : prev.total,
			attempts: (prev?.attempts ?? 0) + 1,
		};
		return {
			...p,
			lastTopic: topicId,
			exerciseSessions: p.exerciseSessions + 1,
			exercises: { ...p.exercises, [topicId]: record },
		};
	});
}

/** Marca um flashcard como "sabia" ou "revisar". Retorna true quando o deck é concluído pela primeira vez. */
export function recordFlashcard(topicId: string, cardId: string, known: boolean, deckSize: number): boolean {
	let completedNow = false;
	update((p) => {
		const prev = p.flashcards[topicId] ?? { known: [], review: [], completed: false };
		const knownList = prev.known.filter((id) => id !== cardId);
		const reviewList = prev.review.filter((id) => id !== cardId);
		if (known) knownList.push(cardId);
		else reviewList.push(cardId);
		const completed = prev.completed || knownList.length + reviewList.length >= deckSize;
		completedNow = !prev.completed && completed;
		return {
			...p,
			lastTopic: topicId,
			flashcards: { ...p.flashcards, [topicId]: { known: knownList, review: reviewList, completed } },
		};
	});
	if (completedNow) awardXp(XP_REWARDS.flashcards);
	return completedNow;
}

export function recordQuiz(score: number, total: number, questionIds: string[]) {
	update((p) => ({
		...p,
		quizzes: [...p.quizzes, { score, total, date: new Date().toISOString() }].slice(-20),
		recentQuizIds: questionIds,
	}));
	awardXp(XP_REWARDS.quiz);
}

/** Apaga todo o progresso. */
export function resetProgress() {
	update(() => createEmptyProgress());
}
