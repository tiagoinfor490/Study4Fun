import { __toESM } from "../_runtime.mjs";
import { Link } from "../_libs/@tanstack/react-router+[3...].mjs";
import { require_lucide_react } from "../_libs/lucide-react.mjs";
import { require_jsx_runtime, require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { AppShell, Button, CharacterImage, ProgressBar, SpeechBubble, XP_REWARDS, buttonClasses, recordQuiz, registerAnswer, useProgress } from "./button-Cm9tHGzI.mjs";
import { LETTERS, OptionButton, QuestionHeading, QuestionVisual, ResultCard, shuffle } from "./QuestionParts-DCu6gfGp.mjs";
import { getQuizPool } from "./questions-bDwtR6eQ.mjs";
import { getTopic } from "./router-D1LYHUD3.mjs";
// node_modules/.nitro/vite/services/ssr/assets/quiz-CSix_c78.js
var import_lucide_react = require_lucide_react();
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var QUIZ_SIZE = 10;
/** Sorteia perguntas evitando repetir as do último quiz. */
function buildQuiz(recentIds) {
	const pool = getQuizPool();
	const fresh = shuffle(pool.filter((question) => !recentIds.includes(question.id)));
	const recent = shuffle(pool.filter((question) => recentIds.includes(question.id)));
	return [...fresh, ...recent].slice(0, QUIZ_SIZE).map((question) => ({
		question,
		options: shuffle(question.options)
	}));
}
function getRating(percent) {
	if (percent >= 90) return "Excelente!";
	if (percent >= 70) return "Muito bem!";
	if (percent >= 50) return "Continue praticando!";
	return "Continue estudando!";
}
function QuizPage() {
	const progress = useProgress();
	const [items, setItems] = (0, import_react.useState)(null);
	const [index, setIndex] = (0, import_react.useState)(0);
	const [selected, setSelected] = (0, import_react.useState)(null);
	const [score, setScore] = (0, import_react.useState)(0);
	const [finished, setFinished] = (0, import_react.useState)(false);
	function start() {
		setItems(buildQuiz(progress.recentQuizIds));
		setIndex(0);
		setSelected(null);
		setScore(0);
		setFinished(false);
	}
	function choose(option) {
		if (!items || selected) return;
		const correct = option === items[index].question.answer;
		setSelected(option);
		if (correct) setScore((value) => value + 1);
		registerAnswer(correct);
	}
	function next() {
		if (!items) return;
		if (index >= items.length - 1) {
			recordQuiz(score, items.length, items.map((item) => item.question.id));
			setFinished(true);
			return;
		}
		setIndex((value) => value + 1);
		setSelected(null);
	}
	if (!items) {
		const lastQuiz = progress.quizzes[progress.quizzes.length - 1];
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			"data-ev-id": "ev_39695ab8c8",
			className: "overflow-hidden rounded-3xl bg-navy text-white",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-ev-id": "ev_245a8b20e2",
				className: "grid items-center gap-6 p-6 sm:p-10 md:grid-cols-[1fr_auto] lg:p-14",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-ev-id": "ev_ed035bd5f6",
					className: "flex flex-col gap-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							"data-ev-id": "ev_cbafdb2229",
							className: "font-display text-sm font-semibold text-xp",
							children: "Quiz · com a Nina"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							"data-ev-id": "ev_8bcc397e54",
							className: "font-display text-4xl font-extrabold tracking-tight sm:text-5xl",
							children: "Quiz de Inglês"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							"data-ev-id": "ev_8aca1b876f",
							className: "max-w-lg text-lg text-blue-100/85",
							children: "Um desafio com perguntas sorteadas de todos os conteúdos. Uma tentativa por pergunta — mostre o que você sabe!"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							"data-ev-id": "ev_7ec5cf70b3",
							className: "flex flex-wrap gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-ev-id": "ev_d466597ef3",
									className: "flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ListChecks, {
											className: "h-5 w-5 text-xp",
											"aria-hidden": "true"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
											"data-ev-id": "ev_0c95d139c3",
											className: "sr-only",
											children: "Quantidade"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
											"data-ev-id": "ev_e4cf21f1c2",
											className: "font-display font-semibold",
											children: [QUIZ_SIZE, " perguntas"]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-ev-id": "ev_c351820769",
									className: "flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Signal, {
											className: "h-5 w-5 text-xp",
											"aria-hidden": "true"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
											"data-ev-id": "ev_3c52b51c3e",
											className: "sr-only",
											children: "Nível"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
											"data-ev-id": "ev_60c94c5a90",
											className: "font-display font-semibold",
											children: "Nível: Iniciante"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-ev-id": "ev_e1e330ea22",
									className: "flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Star, {
											className: "h-5 w-5 fill-xp text-xp",
											"aria-hidden": "true"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
											"data-ev-id": "ev_01f50dd46e",
											className: "sr-only",
											children: "Recompensa"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
											"data-ev-id": "ev_f85345e5c0",
											className: "font-display font-semibold",
											children: [
												"+10 XP por acerto +",
												XP_REWARDS.quiz,
												" ao concluir"
											]
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-ev-id": "ev_6062bd7cbd",
							className: "flex flex-wrap items-center gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "xp",
								size: "lg",
								onClick: start,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Play, {
									className: "h-5 w-5 fill-navy",
									"aria-hidden": "true"
								}), "Começar Quiz"]
							}), lastQuiz && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								"data-ev-id": "ev_caf9b1a281",
								className: "text-sm text-blue-100/75",
								children: [
									"Último resultado: ",
									lastQuiz.score,
									"/",
									lastQuiz.total
								]
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-ev-id": "ev_e78daa0952",
					className: "flex flex-col items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeechBubble, {
						tail: "bottom",
						children: "Ready for the quiz?"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CharacterImage, {
						id: "nina",
						className: "h-56 sm:h-64",
						animated: true,
						eager: true
					})]
				})]
			})
		}) });
	}
	if (finished) {
		const percent = Math.round(score / items.length * 100);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResultCard, {
			title: "Quiz concluído!",
			score,
			total: items.length,
			xp: score * 10 + XP_REWARDS.quiz,
			rating: getRating(percent),
			character: "nina",
			phrase: percent >= 70 ? "Great score!" : "Let's see what you know.",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					onClick: start,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.RotateCcw, {
						className: "h-4 w-4",
						"aria-hidden": "true"
					}), "Tentar novamente"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					"data-ev-id": "ev_7e4b138d69",
					to: "/progresso",
					className: buttonClasses("secondary"),
					children: "Ver progresso"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					"data-ev-id": "ev_2b4a95ef15",
					to: "/aprender",
					className: buttonClasses("ghost"),
					children: "Continuar estudando"
				})
			] })
		}) });
	}
	const { question, options } = items[index];
	const answered = selected !== null;
	const correct = selected === question.answer;
	const topic = getTopic(question.topic);
	function stateFor(option) {
		if (!answered) return "idle";
		if (option === question.answer) return "correct";
		if (option === selected) return "wrong";
		return "dim";
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"data-ev-id": "ev_2f205ad02b",
		className: "flex flex-col gap-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-ev-id": "ev_7842923a03",
			className: "flex items-center gap-4 rounded-2xl border border-border bg-white p-4 sm:p-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CharacterImage, {
				id: "nina",
				className: "hidden h-14 sm:block",
				decorative: true
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-ev-id": "ev_4d9c0a7fe4",
				className: "flex flex-1 flex-col gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-ev-id": "ev_6a5112ef19",
					className: "flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						"data-ev-id": "ev_ca73ed5c85",
						className: "font-display text-sm font-semibold text-navy",
						children: [
							"Questão ",
							index + 1,
							" de ",
							items.length
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						"data-ev-id": "ev_0646960894",
						className: "flex items-center gap-1.5 text-sm font-semibold text-slate-600",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Star, {
								className: "h-4 w-4 fill-xp text-[#ca8a04]",
								"aria-hidden": "true"
							}),
							score,
							" ",
							score === 1 ? "acerto" : "acertos"
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressBar, {
					value: (index + (answered ? 1 : 0)) / items.length * 100,
					label: "Progresso do quiz"
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			"data-ev-id": "ev_f4bf90a3c0",
			className: "feedback-in rounded-3xl border border-border bg-white p-5 sm:p-8",
			children: [
				topic && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					"data-ev-id": "ev_cde25cec4d",
					className: "mb-4 inline-block rounded-lg bg-muted px-2.5 py-1 text-xs font-semibold text-slate-600",
					children: topic.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-ev-id": "ev_9a2fd88ae0",
					className: "flex flex-col gap-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuestionHeading, {
							instruction: question.type === "image" ? "Observe a imagem e escolha a alternativa correta:" : question.instruction ?? "Escolha a alternativa correta:",
							prompt: question.prompt
						}),
						question.type === "image" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuestionVisual, { image: question.image }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							"data-ev-id": "ev_b11c4ef3f6",
							className: "grid gap-3 sm:grid-cols-2",
							role: "group",
							"aria-label": "Alternativas",
							children: options.map((option, optionIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OptionButton, {
								label: option,
								letter: LETTERS[optionIndex],
								state: stateFor(option),
								disabled: answered,
								onClick: () => choose(option)
							}, option))
						})
					]
				}),
				answered && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-ev-id": "ev_6d72df5fe1",
					role: "status",
					"aria-live": "polite",
					className: `feedback-in mt-6 flex flex-col gap-4 rounded-2xl border-2 p-5 sm:flex-row sm:items-center ${correct ? "border-success/40 bg-green-50" : "border-destructive/30 bg-red-50"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-ev-id": "ev_9722ce37c5",
						className: "flex flex-1 items-start gap-3",
						children: [correct ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.CircleCheck, {
							className: "mt-0.5 h-7 w-7 shrink-0 text-success",
							"aria-hidden": "true"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.CircleX, {
							className: "mt-0.5 h-7 w-7 shrink-0 text-destructive",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-ev-id": "ev_9bc181be00",
							className: "flex flex-col gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									"data-ev-id": "ev_6353b34835",
									className: `font-display text-xl font-bold ${correct ? "text-success" : "text-destructive"}`,
									children: correct ? "Resposta correta!" : "Não foi dessa vez!"
								}),
								correct ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									"data-ev-id": "ev_6783990eb6",
									className: "font-display font-bold text-navy",
									children: "+10 XP"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									"data-ev-id": "ev_2b79b8f816",
									className: "text-slate-700",
									children: [
										"Resposta correta:",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											"data-ev-id": "ev_0e459f6c50",
											lang: "en",
											className: "text-navy",
											children: question.answer
										})
									]
								}),
								question.explanation && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									"data-ev-id": "ev_bf9ca914a5",
									className: "mt-1 flex items-start gap-1.5 text-sm text-slate-600",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Lightbulb, {
										className: "mt-0.5 h-4 w-4 shrink-0 text-[#ca8a04]",
										"aria-hidden": "true"
									}), question.explanation]
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: next,
						variant: correct ? "primary" : "dark",
						className: "shrink-0",
						autoFocus: true,
						children: [index >= items.length - 1 ? "Ver resultado" : "Próxima questão", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ArrowRight, {
							className: "h-4 w-4",
							"aria-hidden": "true"
						})]
					})]
				})
			]
		}, question.id)]
	}) });
}
export { QuizPage as component };
