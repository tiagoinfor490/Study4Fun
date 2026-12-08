import { __toESM } from "../_runtime.mjs";
import { require_jsx_runtime, require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { Link } from "../_libs/@tanstack/react-router+[3...].mjs";
import { require_lucide_react } from "../_libs/lucide-react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/button-Cm9tHGzI.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var import_lucide_react = require_lucide_react();
var logo_default = "/assets/logo-DAnimI9R.png";
var STORAGE_KEY = "study4fun:progress:v1";
var XP_REWARDS = {
	lesson: 20,
	correctAnswer: 10,
	flashcards: 15,
	quiz: 30
};
function createEmptyProgress() {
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
		lastTopic: null
	};
}
/** Recupera o progresso salvo. */
function loadProgress() {
	if (typeof window === "undefined") return createEmptyProgress();
	try {
		const raw = window.localStorage.getItem(STORAGE_KEY);
		if (!raw) return createEmptyProgress();
		const parsed = JSON.parse(raw);
		return {
			...createEmptyProgress(),
			...parsed
		};
	} catch {
		return createEmptyProgress();
	}
}
/** Salva o progresso. */
function saveProgress(progress) {
	try {
		window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
	} catch {}
}
/** Calcula nível a partir do XP total. */
function calculateLevel(xp) {
	const level = Math.floor(xp / 100) + 1;
	const current = xp % 100;
	return {
		level,
		current,
		needed: 100,
		remaining: 100 - current,
		percent: Math.round(current / 100 * 100)
	};
}
var serverSnapshot = createEmptyProgress();
var cache = null;
var listeners = /* @__PURE__ */ new Set();
function getSnapshot() {
	if (cache === null) cache = loadProgress();
	return cache;
}
function getServerSnapshot() {
	return serverSnapshot;
}
function subscribe(listener) {
	listeners.add(listener);
	const onStorage = (event) => {
		if (event.key === "study4fun:progress:v1") {
			cache = loadProgress();
			listener();
		}
	};
	window.addEventListener("storage", onStorage);
	return () => {
		listeners.delete(listener);
		window.removeEventListener("storage", onStorage);
	};
}
function update(fn) {
	const current = getSnapshot();
	const next = fn(current);
	if (next === current) return;
	cache = next;
	saveProgress(next);
	listeners.forEach((listener) => listener());
}
function useProgress() {
	return (0, import_react.useSyncExternalStore)(subscribe, getSnapshot, getServerSnapshot);
}
var gains = [];
var nextGainId = 1;
var noGains = [];
var gainListeners = /* @__PURE__ */ new Set();
function emitGains() {
	gainListeners.forEach((listener) => listener());
}
function subscribeGains(listener) {
	gainListeners.add(listener);
	return () => {
		gainListeners.delete(listener);
	};
}
function pushGain(amount) {
	const id = nextGainId++;
	gains = [...gains, {
		id,
		amount
	}];
	emitGains();
	window.setTimeout(() => {
		gains = gains.filter((gain) => gain.id !== id);
		emitGains();
	}, 1800);
}
function useXpGains() {
	return (0, import_react.useSyncExternalStore)(subscribeGains, () => gains, () => noGains);
}
/** Atualiza o XP e mostra a notificação. */
function awardXp(amount) {
	if (amount <= 0) return;
	update((p) => ({
		...p,
		xp: p.xp + amount
	}));
	pushGain(amount);
}
function markLessonStarted(topicId) {
	update((p) => {
		if (p.lastTopic === topicId && p.lessonsStarted.includes(topicId)) return p;
		return {
			...p,
			lastTopic: topicId,
			lessonsStarted: p.lessonsStarted.includes(topicId) ? p.lessonsStarted : [...p.lessonsStarted, topicId]
		};
	});
}
/** Conclui uma lição (+20 XP uma única vez). */
function completeLesson(topicId) {
	if (getSnapshot().lessonsCompleted.includes(topicId)) return false;
	update((p) => ({
		...p,
		lastTopic: topicId,
		lessonsCompleted: [...p.lessonsCompleted, topicId],
		lessonsStarted: p.lessonsStarted.includes(topicId) ? p.lessonsStarted : [...p.lessonsStarted, topicId]
	}));
	awardXp(XP_REWARDS.lesson);
	return true;
}
/** Registra uma resposta (+10 XP se correta). */
function registerAnswer(correct) {
	update((p) => ({
		...p,
		answered: p.answered + 1,
		correct: p.correct + (correct ? 1 : 0)
	}));
	if (correct) awardXp(XP_REWARDS.correctAnswer);
}
function recordExerciseSession(topicId, score, total) {
	update((p) => {
		const prev = p.exercises[topicId];
		const isBetter = !prev || score / total > prev.best / prev.total;
		const record = {
			best: isBetter || !prev ? score : prev.best,
			total: isBetter || !prev ? total : prev.total,
			attempts: (prev?.attempts ?? 0) + 1
		};
		return {
			...p,
			lastTopic: topicId,
			exerciseSessions: p.exerciseSessions + 1,
			exercises: {
				...p.exercises,
				[topicId]: record
			}
		};
	});
}
/** Marca um flashcard como "sabia" ou "revisar". Retorna true quando o deck é concluído pela primeira vez. */
function recordFlashcard(topicId, cardId, known, deckSize) {
	let completedNow = false;
	update((p) => {
		const prev = p.flashcards[topicId] ?? {
			known: [],
			review: [],
			completed: false
		};
		const knownList = prev.known.filter((id) => id !== cardId);
		const reviewList = prev.review.filter((id) => id !== cardId);
		if (known) knownList.push(cardId);
		else reviewList.push(cardId);
		const completed = prev.completed || knownList.length + reviewList.length >= deckSize;
		completedNow = !prev.completed && completed;
		return {
			...p,
			lastTopic: topicId,
			flashcards: {
				...p.flashcards,
				[topicId]: {
					known: knownList,
					review: reviewList,
					completed
				}
			}
		};
	});
	if (completedNow) awardXp(XP_REWARDS.flashcards);
	return completedNow;
}
function recordQuiz(score, total, questionIds) {
	update((p) => ({
		...p,
		quizzes: [...p.quizzes, {
			score,
			total,
			date: (/* @__PURE__ */ new Date()).toISOString()
		}].slice(-20),
		recentQuizIds: questionIds
	}));
	awardXp(XP_REWARDS.quiz);
}
/** Apaga todo o progresso. */
function resetProgress() {
	update(() => createEmptyProgress());
}
var FILLS = {
	blue: "bg-primary",
	yellow: "bg-xp",
	green: "bg-success"
};
var TRACKS = {
	light: "bg-muted",
	dark: "bg-white/15"
};
var HEIGHTS = {
	sm: "h-1.5",
	md: "h-2.5",
	lg: "h-4"
};
function ProgressBar({ value, label, tone = "blue", track = "light", size = "md" }) {
	const clamped = Math.max(0, Math.min(100, Math.round(value)));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-ev-id": "ev_69157ea540",
		role: "progressbar",
		"aria-label": label,
		"aria-valuenow": clamped,
		"aria-valuemin": 0,
		"aria-valuemax": 100,
		className: `w-full overflow-hidden rounded-full ${TRACKS[track]} ${HEIGHTS[size]}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"data-ev-id": "ev_6d40a0a5be",
			className: `h-full rounded-full ${FILLS[tone]} transition-[width] duration-700 ease-out`,
			style: { width: `${clamped}%` }
		})
	});
}
var DESKTOP_NAV = [
	{
		to: "/",
		label: "Início",
		icon: import_lucide_react.House,
		exact: true
	},
	{
		to: "/aprender",
		label: "Aprender",
		icon: import_lucide_react.BookOpen,
		exact: false
	},
	{
		to: "/flashcards",
		label: "Flashcards",
		icon: import_lucide_react.Layers,
		exact: false
	},
	{
		to: "/exercicios",
		label: "Exercícios",
		icon: import_lucide_react.PenLine,
		exact: false
	},
	{
		to: "/quiz",
		label: "Quiz",
		icon: import_lucide_react.Trophy,
		exact: false
	},
	{
		to: "/progresso",
		label: "Progresso",
		icon: import_lucide_react.TrendingUp,
		exact: false
	}
];
var MOBILE_NAV = [
	{
		to: "/",
		label: "Início",
		icon: import_lucide_react.House,
		exact: true
	},
	{
		to: "/aprender",
		label: "Aprender",
		icon: import_lucide_react.BookOpen,
		exact: false
	},
	{
		to: "/exercicios",
		label: "Praticar",
		icon: import_lucide_react.PenLine,
		exact: false
	},
	{
		to: "/quiz",
		label: "Quiz",
		icon: import_lucide_react.Trophy,
		exact: false
	},
	{
		to: "/progresso",
		label: "Progresso",
		icon: import_lucide_react.TrendingUp,
		exact: false
	}
];
function LevelWidget() {
	const progress = useProgress();
	const level = calculateLevel(progress.xp);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-ev-id": "ev_00044fd7c7",
		className: "rounded-2xl bg-white/[0.06] p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-ev-id": "ev_4b12d42007",
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-ev-id": "ev_a8564dd4d4",
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"data-ev-id": "ev_4cc5da0144",
						className: "flex h-9 w-9 items-center justify-center rounded-lg bg-xp",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Star, {
							className: "h-5 w-5 fill-navy text-navy",
							"aria-hidden": "true"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-ev-id": "ev_136ff8e17c",
						className: "leading-tight",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							"data-ev-id": "ev_8da99bf0a5",
							className: "text-xs text-blue-100/70",
							children: "Nível"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							"data-ev-id": "ev_75480c3131",
							className: "font-display text-lg font-bold text-white",
							children: level.level
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					"data-ev-id": "ev_c572707292",
					className: "font-display text-sm font-semibold text-xp",
					children: [progress.xp, " XP"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-ev-id": "ev_8942f9bdfd",
				className: "mt-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressBar, {
					value: level.percent,
					tone: "yellow",
					track: "dark",
					size: "sm",
					label: "Progresso para o próximo nível"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				"data-ev-id": "ev_bad8c0fdf0",
				className: "mt-2 text-xs text-blue-100/70",
				children: [
					"Faltam ",
					level.remaining,
					" XP para o nível ",
					level.level + 1
				]
			})
		]
	});
}
function MobileLevelChip() {
	const progress = useProgress();
	const level = calculateLevel(progress.xp);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		"data-ev-id": "ev_6a211d9344",
		to: "/progresso",
		className: "flex items-center gap-2 rounded-xl border border-border bg-white px-3 py-1.5",
		"aria-label": `Nível ${level.level}, ${progress.xp} XP. Ver progresso`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Star, {
				className: "h-4 w-4 fill-xp text-[#ca8a04]",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				"data-ev-id": "ev_75024e3b40",
				className: "font-display text-sm font-bold text-navy",
				children: ["Nv ", level.level]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				"data-ev-id": "ev_8962be8860",
				className: "h-4 w-px bg-border",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				"data-ev-id": "ev_a13f4bc932",
				className: "font-display text-sm font-semibold text-slate-600",
				children: [progress.xp, " XP"]
			})
		]
	});
}
function XpToasts() {
	const gains = useXpGains();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-ev-id": "ev_2cfb41b735",
		"aria-live": "polite",
		className: "pointer-events-none fixed right-4 top-20 z-50 flex flex-col items-end gap-2 lg:top-6",
		children: gains.map((gain) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-ev-id": "ev_bc2929c045",
			className: "xp-pop flex items-center gap-2 rounded-xl border-2 border-navy bg-xp px-4 py-2 font-display font-bold text-navy",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Star, {
					className: "h-4 w-4 fill-navy",
					"aria-hidden": "true"
				}),
				"+",
				gain.amount,
				" XP"
			]
		}, gain.id))
	});
}
function AppShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-ev-id": "ev_02872c9e03",
		className: "min-h-screen bg-muted font-sans text-slate-800 antialiased",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				"data-ev-id": "ev_f564545684",
				href: "#conteudo",
				className: "sr-only z-[60] rounded-lg bg-white px-4 py-2 font-semibold text-navy focus:not-sr-only focus:fixed focus:left-4 focus:top-4",
				children: "Pular para o conteúdo"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				"data-ev-id": "ev_fa38f8a76a",
				className: "fixed inset-y-0 left-0 z-30 hidden w-64 flex-col bg-navy px-4 py-6 lg:flex",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						"data-ev-id": "ev_95acc1b59d",
						to: "/",
						className: "mb-8 block rounded-2xl px-2 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-xp",
						"aria-label": "Study4Fun — Início",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							"data-ev-id": "ev_b9ceb12b2c",
							src: logo_default,
							alt: "Study4Fun",
							className: "mx-auto h-auto w-full max-w-[180px] invert hue-rotate-180 saturate-150 mix-blend-screen"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						"data-ev-id": "ev_5d3d4c3923",
						"aria-label": "Navegação principal",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							"data-ev-id": "ev_de239b79a4",
							className: "flex flex-col gap-1",
							children: DESKTOP_NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								"data-ev-id": "ev_6d7625e6a6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									"data-ev-id": "ev_914c0dcd61",
									to: item.to,
									activeOptions: {
										exact: item.exact,
										includeSearch: false
									},
									className: "group relative flex items-center gap-3 rounded-xl px-4 py-3 text-[15px] font-medium text-blue-100/75 transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-xp data-[status=active]:bg-white/10 data-[status=active]:text-white",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"data-ev-id": "ev_7837a83e9d",
											"aria-hidden": "true",
											className: "absolute bottom-2.5 left-0 top-2.5 w-1 rounded-r bg-xp opacity-0 transition-opacity group-data-[status=active]:opacity-100"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, {
											className: "h-5 w-5",
											"aria-hidden": "true"
										}),
										item.label
									]
								})
							}, item.to))
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"data-ev-id": "ev_57371cee15",
						className: "mt-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelWidget, {})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				"data-ev-id": "ev_79bde0260c",
				className: "sticky top-0 z-30 flex items-center justify-between border-b border-border bg-white/95 px-4 py-2.5 backdrop-blur lg:hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					"data-ev-id": "ev_de088f77c2",
					to: "/",
					"aria-label": "Study4Fun — Início",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						"data-ev-id": "ev_5accb7e750",
						src: logo_default,
						alt: "Study4Fun",
						className: "h-9 w-auto"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MobileLevelChip, {})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				"data-ev-id": "ev_10a5a09215",
				id: "conteudo",
				className: "lg:pl-64",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"data-ev-id": "ev_c04d63e6b2",
					className: "page-enter mx-auto w-full max-w-6xl px-4 pb-28 pt-5 sm:px-6 lg:px-10 lg:pb-14 lg:pt-10",
					children
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				"data-ev-id": "ev_76b2fffcde",
				"aria-label": "Navegação principal",
				className: "fixed inset-x-0 bottom-0 z-30 border-t border-border bg-white pb-[env(safe-area-inset-bottom)] lg:hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					"data-ev-id": "ev_a16cea97c9",
					className: "grid grid-cols-5",
					children: MOBILE_NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						"data-ev-id": "ev_c23b92e15a",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							"data-ev-id": "ev_690d2cdc7c",
							to: item.to,
							activeOptions: {
								exact: item.exact,
								includeSearch: false
							},
							className: "group flex min-h-16 flex-col items-center justify-center gap-1 px-1 text-[11px] font-semibold text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary data-[status=active]:text-primary",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"data-ev-id": "ev_c7b82f1148",
								className: "flex h-8 w-12 items-center justify-center rounded-lg transition-colors group-data-[status=active]:bg-blue-50",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, {
									className: "h-5 w-5",
									"aria-hidden": "true"
								})
							}), item.label]
						})
					}, item.to))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XpToasts, {})
		]
	});
}
var CHARACTERS = {
	duke: {
		id: "duke",
		name: "Duke",
		species: "Pato",
		role: "Gramática",
		personality: "Inteligente, organizado e didático.",
		image: "/assets/duke-B-p-RP-x.png",
		phrases: [
			"Vamos aprender!",
			"Remember the rule!",
			"You've got this!"
		]
	},
	flick: {
		id: "flick",
		name: "Flick",
		species: "Sapo",
		role: "Vocabulário",
		personality: "Curioso, divertido e explorador.",
		image: "/assets/flick-Bjepv3Zt.png",
		phrases: [
			"Let's discover!",
			"What's this word?",
			"I learned something new!"
		]
	},
	bunny: {
		id: "bunny",
		name: "Bunny",
		species: "Coelho",
		role: "Exercícios",
		personality: "Energético, competitivo e motivador.",
		image: "/assets/bunny-B_RrpfSo.png",
		phrases: [
			"Let's practice!",
			"One more challenge!",
			"Can you beat me?"
		]
	},
	nina: {
		id: "nina",
		name: "Nina",
		species: "Gata",
		role: "Quiz e Progresso",
		personality: "Confiante, estratégica e desafiadora.",
		image: "/assets/nina-DxRrIpet.png",
		phrases: [
			"Ready for the quiz?",
			"Let's see what you know.",
			"Great score!",
			"Level up!"
		]
	}
};
/** Imagem do personagem com fallback caso o arquivo não carregue. */
function CharacterImage({ id, className = "", decorative = false, animated = false, eager = false }) {
	const character = CHARACTERS[id];
	const [failed, setFailed] = (0, import_react.useState)(false);
	const alt = decorative ? "" : `${character.name}, ${character.species.toLowerCase()} da Study4Fun Crew`;
	if (failed) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-ev-id": "ev_2a5b89dab1",
		role: decorative ? void 0 : "img",
		"aria-label": decorative ? void 0 : alt,
		"aria-hidden": decorative || void 0,
		className: `flex aspect-[3/5] items-center justify-center rounded-2xl bg-muted font-display text-3xl font-bold text-navy ${className}`,
		children: character.name[0]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		"data-ev-id": "ev_78818fdfe4",
		src: character.image,
		alt,
		loading: eager ? "eager" : "lazy",
		draggable: false,
		onError: () => setFailed(true),
		className: `w-auto select-none object-contain ${animated ? "char-float" : ""} ${className}`
	});
}
function SpeechBubble({ children, className = "", tail = "left" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-ev-id": "ev_997b578377",
		className: `relative rounded-2xl border-2 border-navy bg-white px-4 py-2.5 font-display text-sm font-semibold text-navy ${className}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			"data-ev-id": "ev_2dd9745fd4",
			lang: "en",
			children
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			"data-ev-id": "ev_a1037babc3",
			"aria-hidden": "true",
			className: tail === "left" ? "absolute -left-[9px] top-1/2 h-4 w-4 -translate-y-1/2 rotate-45 border-b-2 border-l-2 border-navy bg-white" : "absolute -bottom-[9px] left-8 h-4 w-4 rotate-45 border-b-2 border-r-2 border-navy bg-white"
		})]
	});
}
var BASE = "inline-flex select-none items-center justify-center gap-2 rounded-xl font-display font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/35 disabled:pointer-events-none disabled:opacity-50 active:translate-y-[2px]";
var VARIANTS = {
	primary: "bg-primary text-white shadow-[0_4px_0_#1e40af] hover:bg-[#1d4ed8] active:shadow-[0_2px_0_#1e40af]",
	secondary: "border-2 border-border bg-white text-navy shadow-[0_4px_0_#e5e7eb] hover:border-primary/40 hover:text-primary active:shadow-[0_2px_0_#e5e7eb]",
	xp: "bg-xp text-navy shadow-[0_4px_0_#ca8a04] hover:bg-[#fde047] active:shadow-[0_2px_0_#ca8a04]",
	dark: "bg-navy text-white shadow-[0_4px_0_#0b1235] hover:bg-[#1e2f6b] active:shadow-[0_2px_0_#0b1235]",
	ghost: "text-navy hover:bg-muted active:translate-y-0"
};
var SIZES = {
	sm: "h-10 px-4 text-sm",
	md: "h-12 px-5 text-[15px]",
	lg: "h-14 px-7 text-base"
};
function buttonClasses(variant = "primary", size = "md", extra = "") {
	return `${BASE} ${VARIANTS[variant]} ${SIZES[size]} ${extra}`.trim();
}
function Button({ variant = "primary", size = "md", className = "", type = "button", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		"data-ev-id": "ev_2873659be4",
		type,
		className: buttonClasses(variant, size, className),
		...props
	});
}
export { AppShell, Button, CHARACTERS, CharacterImage, ProgressBar, SpeechBubble, XP_REWARDS, buttonClasses, calculateLevel, completeLesson, markLessonStarted, recordExerciseSession, recordFlashcard, recordQuiz, registerAnswer, resetProgress, useProgress };
