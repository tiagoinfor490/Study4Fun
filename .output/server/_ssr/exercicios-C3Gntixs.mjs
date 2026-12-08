import { __toESM } from "../_runtime.mjs";
import { Link } from "../_libs/@tanstack/react-router+[3...].mjs";
import { require_lucide_react } from "../_libs/lucide-react.mjs";
import { AppShell, Button, CharacterImage, ProgressBar, SpeechBubble, buttonClasses, recordExerciseSession, registerAnswer, useProgress } from "./button-Cm9tHGzI.mjs";
import { require_jsx_runtime, require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { getQuestionsByTopic } from "./questions-bDwtR6eQ.mjs";
import { LETTERS, OptionButton, QUESTION_TYPE_LABELS, QuestionHeading, QuestionVisual, ResultCard, getAnswerText, normalizeAnswer, prepareQuestion, shuffle } from "./QuestionParts-DCu6gfGp.mjs";
import { PageHeader } from "./PageHeader-DhydvFcY.mjs";
import { TopicIcon } from "./TopicIcon-vTqdWVfC.mjs";
import { GRAMMAR_TOPICS, Route$5, VOCAB_TOPICS, getTopic } from "./router-D1LYHUD3.mjs";
// node_modules/.nitro/vite/services/ssr/assets/exercicios-C3Gntixs.js
var import_lucide_react = require_lucide_react();
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Feedback({ status, answerText, explanation, matchFinished, isLast, onNext }) {
	const positive = status === "correct" || status === "retryCorrect";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-ev-id": "ev_123c2b1a4d",
		role: "status",
		"aria-live": "polite",
		className: `feedback-in mt-6 flex flex-col gap-4 rounded-2xl border-2 p-5 sm:flex-row sm:items-center ${positive ? "border-success/40 bg-green-50" : "border-destructive/30 bg-red-50"}`,
		children: [
			status === "correct" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CharacterImage, {
				id: "bunny",
				className: "cheer hidden h-24 sm:block",
				decorative: true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-ev-id": "ev_518b22d87b",
				className: "flex flex-1 items-start gap-3",
				children: [positive ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.CircleCheck, {
					className: "mt-0.5 h-7 w-7 shrink-0 text-success",
					"aria-hidden": "true"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.CircleX, {
					className: "mt-0.5 h-7 w-7 shrink-0 text-destructive",
					"aria-hidden": "true"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-ev-id": "ev_e5a96d1a9b",
					className: "flex flex-col gap-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							"data-ev-id": "ev_a368f81b8f",
							className: `font-display text-xl font-bold ${positive ? "text-success" : "text-destructive"}`,
							children: positive ? "Resposta correta!" : "Não foi dessa vez!"
						}),
						status === "correct" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							"data-ev-id": "ev_ae1fa2170f",
							className: "flex items-center gap-1.5 font-display font-bold text-navy",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Star, {
								className: "h-4 w-4 fill-xp text-[#ca8a04]",
								"aria-hidden": "true"
							}), "+10 XP"]
						}),
						status === "retryCorrect" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							"data-ev-id": "ev_93277e4fba",
							className: "text-sm text-slate-600",
							children: "Você acertou na segunda tentativa. O XP vale só na primeira, mas continue assim!"
						}),
						status === "wrong" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							"data-ev-id": "ev_47bf42d1e8",
							className: "text-slate-700",
							children: "Tente novamente."
						}),
						status === "revealed" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							"data-ev-id": "ev_a14dc9a923",
							className: "text-slate-700",
							children: [
								matchFinished ? "Você completou com alguns erros. " : "",
								"Resposta correta:",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									"data-ev-id": "ev_5b8c401b77",
									lang: "en",
									className: "font-semibold text-navy",
									children: answerText
								})
							]
						}),
						explanation && status !== "wrong" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							"data-ev-id": "ev_526482475e",
							className: "mt-1 flex items-start gap-1.5 text-sm text-slate-600",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Lightbulb, {
								className: "mt-0.5 h-4 w-4 shrink-0 text-[#ca8a04]",
								"aria-hidden": "true"
							}), explanation]
						})
					]
				})]
			}),
			status !== "wrong" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				onClick: onNext,
				variant: positive ? "primary" : "dark",
				className: "shrink-0",
				autoFocus: true,
				children: [isLast ? "Ver resultado" : "Próxima questão", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ArrowRight, {
					className: "h-4 w-4",
					"aria-hidden": "true"
				})]
			})
		]
	});
}
function FillBlank({ question, locked, onSubmit }) {
	const [value, setValue] = (0, import_react.useState)("");
	const inputId = (0, import_react.useId)();
	function handleSubmit(event) {
		event.preventDefault();
		if (locked || !value.trim()) return;
		onSubmit(question.answers.some((answer) => normalizeAnswer(answer) === normalizeAnswer(value)));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		"data-ev-id": "ev_eb555dcd62",
		onSubmit: handleSubmit,
		className: "flex flex-col gap-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuestionHeading, {
				instruction: "Complete a frase:",
				prompt: question.prompt
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-ev-id": "ev_a0c2529e6b",
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					"data-ev-id": "ev_87485c36ef",
					htmlFor: inputId,
					className: "text-sm font-medium text-slate-600",
					children: "Sua resposta (em inglês)"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					"data-ev-id": "ev_48875316be",
					id: inputId,
					type: "text",
					lang: "en",
					autoComplete: "off",
					autoCapitalize: "none",
					spellCheck: false,
					value,
					disabled: locked,
					onChange: (event) => setValue(event.target.value),
					placeholder: "Digite a palavra que falta",
					className: "h-14 w-full max-w-md rounded-xl border-2 border-border bg-white px-4 font-display text-lg font-semibold text-navy outline-none transition-colors placeholder:font-sans placeholder:text-base placeholder:font-normal placeholder:text-slate-400 focus:border-primary focus:ring-4 focus:ring-primary/20 disabled:bg-muted"
				})]
			}),
			!locked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "submit",
				disabled: !value.trim(),
				className: "self-start",
				children: "Verificar"
			})
		]
	});
}
var ITEM = "flex min-h-14 w-full items-center justify-between gap-2 rounded-xl border-2 px-4 py-3 text-left font-display text-base font-semibold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 disabled:cursor-default";
function MatchPairs({ question, right, locked, onSubmit }) {
	const [selectedLeft, setSelectedLeft] = (0, import_react.useState)(null);
	const [matched, setMatched] = (0, import_react.useState)([]);
	const [mistakes, setMistakes] = (0, import_react.useState)(0);
	const [wrongRight, setWrongRight] = (0, import_react.useState)(null);
	const timer = (0, import_react.useRef)(void 0);
	const pairMap = new Map(question.pairs);
	const matchedRight = matched.map((left) => pairMap.get(left));
	function chooseRight(value) {
		if (!selectedLeft || locked) return;
		if (pairMap.get(selectedLeft) === value) {
			const next = [...matched, selectedLeft];
			setMatched(next);
			setSelectedLeft(null);
			if (next.length === question.pairs.length) onSubmit(mistakes === 0, true);
		} else {
			setMistakes((count) => count + 1);
			setWrongRight(value);
			window.clearTimeout(timer.current);
			timer.current = window.setTimeout(() => setWrongRight(null), 700);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-ev-id": "ev_ff456a9779",
		className: "flex flex-col gap-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuestionHeading, { instruction: "Relacione as colunas: escolha um item à esquerda e depois o seu par à direita." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-ev-id": "ev_9d73d95e25",
				className: "grid grid-cols-2 gap-3 sm:gap-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					"data-ev-id": "ev_cb44b19745",
					className: "flex flex-col gap-3",
					"aria-label": "Coluna A",
					children: question.pairs.map(([left]) => {
						const isMatched = matched.includes(left);
						const isSelected = selectedLeft === left;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							"data-ev-id": "ev_c0d8d8c4be",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								"data-ev-id": "ev_69fb90793c",
								type: "button",
								lang: "en",
								disabled: isMatched || locked,
								"aria-pressed": isSelected,
								onClick: () => setSelectedLeft(left),
								className: `${ITEM} ${isMatched ? "border-success bg-green-50 text-success" : isSelected ? "border-primary bg-[#eff6ff] text-navy ring-2 ring-primary/20" : "border-border bg-white text-navy hover:border-primary/50"}`,
								children: [left, isMatched && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Check, {
									className: "h-5 w-5",
									"aria-label": "Par encontrado"
								})]
							})
						}, left);
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					"data-ev-id": "ev_ae5e061b88",
					className: "flex flex-col gap-3",
					"aria-label": "Coluna B",
					children: right.map((value) => {
						const isMatched = matchedRight.includes(value);
						const isWrong = wrongRight === value;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							"data-ev-id": "ev_5ab9ec2b37",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								"data-ev-id": "ev_985f2eae9e",
								type: "button",
								disabled: isMatched || locked || !selectedLeft,
								onClick: () => chooseRight(value),
								className: `${ITEM} ${isMatched ? "border-success bg-green-50 text-success" : isWrong ? "option-shake border-destructive bg-red-50 text-destructive" : "border-border bg-white text-navy enabled:hover:border-primary/50 disabled:opacity-70"}`,
								children: [
									value,
									isMatched && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Check, {
										className: "h-5 w-5",
										"aria-label": "Par encontrado"
									}),
									isWrong && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"data-ev-id": "ev_29704e3864",
										className: "text-xs",
										children: "Não combina"
									})
								]
							})
						}, value);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				"data-ev-id": "ev_20a2be605a",
				className: "text-sm text-slate-500",
				"aria-live": "polite",
				children: [
					matched.length,
					" de ",
					question.pairs.length,
					" pares · ",
					mistakes,
					" ",
					mistakes === 1 ? "erro" : "erros"
				]
			})
		]
	});
}
function MultipleChoice({ question, options, locked, onSubmit }) {
	const [selected, setSelected] = (0, import_react.useState)(null);
	const [wrongPicks, setWrongPicks] = (0, import_react.useState)([]);
	function check() {
		if (!selected || locked) return;
		const correct = selected === question.answer;
		if (!correct) {
			setWrongPicks((prev) => [...prev, selected]);
			setSelected(null);
		}
		onSubmit(correct);
	}
	function stateFor(option) {
		if (locked && option === question.answer) return "correct";
		if (wrongPicks.includes(option)) return "wrong";
		if (selected === option) return "selected";
		if (locked) return "dim";
		return "idle";
	}
	const instruction = question.type === "image" ? "Observe a imagem e escolha a alternativa correta:" : question.instruction ?? "Escolha a alternativa correta:";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-ev-id": "ev_71aaafd844",
		className: "flex flex-col gap-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuestionHeading, {
				instruction,
				prompt: question.prompt
			}),
			question.type === "image" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuestionVisual, { image: question.image }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-ev-id": "ev_22bf6ec6e2",
				className: "grid gap-3 sm:grid-cols-2",
				role: "group",
				"aria-label": "Alternativas",
				children: options.map((option, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OptionButton, {
					label: option,
					letter: LETTERS[index],
					state: stateFor(option),
					disabled: locked || wrongPicks.includes(option),
					onClick: () => setSelected(option)
				}, option))
			}),
			!locked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: check,
				disabled: !selected,
				className: "self-start",
				children: "Verificar"
			})
		]
	});
}
var CHIP = "rounded-xl border-2 border-navy bg-white px-4 py-2.5 font-display text-base font-semibold text-navy shadow-[0_3px_0_#172554] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 active:translate-y-[2px] active:shadow-none disabled:pointer-events-none";
function WordOrder({ question, words, locked, onSubmit }) {
	const [picked, setPicked] = (0, import_react.useState)([]);
	const byId = new Map(words.map((token) => [token.id, token.text]));
	const bank = words.filter((token) => !picked.includes(token.id));
	function check() {
		if (locked || picked.length === 0) return;
		const built = picked.map((id) => byId.get(id) ?? "").join(" ");
		onSubmit(normalizeAnswer(built) === normalizeAnswer(question.answer));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-ev-id": "ev_0494d4bacd",
		className: "flex flex-col gap-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuestionHeading, { instruction: "Organize as palavras para formar a frase:" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-ev-id": "ev_4923710792",
				lang: "en",
				"aria-label": "Sua frase",
				className: "flex min-h-20 flex-wrap items-center gap-2 rounded-2xl border-2 border-dashed border-primary/40 bg-[#eff6ff] p-3",
				children: [picked.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"data-ev-id": "ev_f9c6ac36b7",
					className: "px-2 text-sm text-slate-500",
					children: "Toque nas palavras abaixo para montar a frase"
				}), picked.map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					"data-ev-id": "ev_6fc4f98ab3",
					type: "button",
					disabled: locked,
					onClick: () => setPicked((prev) => prev.filter((item) => item !== id)),
					className: CHIP,
					"aria-label": `Remover "${byId.get(id)}"`,
					children: byId.get(id)
				}, id))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-ev-id": "ev_9c6466fc26",
				lang: "en",
				className: "flex min-h-14 flex-wrap gap-2",
				"aria-label": "Palavras disponíveis",
				children: bank.map((token) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					"data-ev-id": "ev_7fc8a12061",
					type: "button",
					disabled: locked,
					onClick: () => setPicked((prev) => [...prev, token.id]),
					className: CHIP,
					children: token.text
				}, token.id))
			}),
			!locked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-ev-id": "ev_c5b5b5bfee",
				className: "flex flex-wrap gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: check,
					disabled: picked.length !== words.length,
					children: "Verificar"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "ghost",
					onClick: () => setPicked([]),
					disabled: picked.length === 0,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.RotateCcw, {
						className: "h-4 w-4",
						"aria-hidden": "true"
					}), "Limpar"]
				})]
			})
		]
	});
}
var MAX_QUESTIONS = 10;
var MAX_ATTEMPTS = 2;
function ExerciseRunner({ topic }) {
	const progress = useProgress();
	const pool = getQuestionsByTopic(topic.id);
	const total = Math.min(MAX_QUESTIONS, pool.length);
	const types = Array.from(new Set(pool.map((question) => question.type)));
	const record = progress.exercises[topic.id];
	const [questions, setQuestions] = (0, import_react.useState)(null);
	const [index, setIndex] = (0, import_react.useState)(0);
	const [status, setStatus] = (0, import_react.useState)("answering");
	const [attempts, setAttempts] = (0, import_react.useState)(0);
	const [score, setScore] = (0, import_react.useState)(0);
	const [matchFinished, setMatchFinished] = (0, import_react.useState)(false);
	const [finished, setFinished] = (0, import_react.useState)(false);
	const [round, setRound] = (0, import_react.useState)(0);
	function start() {
		setQuestions(shuffle(pool).slice(0, MAX_QUESTIONS).map(prepareQuestion));
		setIndex(0);
		setStatus("answering");
		setAttempts(0);
		setScore(0);
		setMatchFinished(false);
		setFinished(false);
		setRound((value) => value + 1);
	}
	function handleSubmit(correct, final = false) {
		if (correct) {
			if (attempts === 0) {
				setScore((value) => value + 1);
				registerAnswer(true);
				setStatus("correct");
			} else {
				registerAnswer(false);
				setStatus("retryCorrect");
			}
			return;
		}
		if (final || attempts + 1 >= MAX_ATTEMPTS) {
			registerAnswer(false);
			setMatchFinished(final);
			setStatus("revealed");
			return;
		}
		setAttempts((value) => value + 1);
		setStatus("wrong");
	}
	function next() {
		if (!questions) return;
		if (index >= questions.length - 1) {
			recordExerciseSession(topic.id, score, questions.length);
			setFinished(true);
			return;
		}
		setIndex((value) => value + 1);
		setStatus("answering");
		setAttempts(0);
		setMatchFinished(false);
	}
	if (!questions) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		"data-ev-id": "ev_36cfe246e1",
		className: "overflow-hidden rounded-3xl border border-border bg-white",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-ev-id": "ev_73a098c13f",
			className: "grid items-center gap-6 p-6 sm:p-10 md:grid-cols-[1fr_auto]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-ev-id": "ev_b38595ce0e",
				className: "flex flex-col gap-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						"data-ev-id": "ev_55369dca73",
						to: "/exercicios",
						className: "inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ArrowLeft, {
							className: "h-4 w-4",
							"aria-hidden": "true"
						}), "Todos os exercícios"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-ev-id": "ev_5db008679d",
						className: "flex flex-col gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								"data-ev-id": "ev_34fefcba05",
								className: "text-sm font-semibold text-slate-500",
								children: ["Exercícios · ", topic.kind === "grammar" ? "Gramática" : "Vocabulário"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								"data-ev-id": "ev_64962187fa",
								className: "font-display text-3xl font-bold text-navy sm:text-4xl",
								children: topic.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								"data-ev-id": "ev_e668af2d49",
								className: "text-slate-600",
								children: topic.description
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						"data-ev-id": "ev_d5c2e60a22",
						className: "flex flex-wrap gap-2",
						"aria-label": "Formatos de exercício",
						children: types.map((type) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							"data-ev-id": "ev_d7357f0dbf",
							className: "rounded-lg bg-muted px-3 py-1.5 text-sm font-medium text-navy",
							children: QUESTION_TYPE_LABELS[type]
						}, type))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						"data-ev-id": "ev_642d07a821",
						className: "flex flex-wrap gap-6 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-ev-id": "ev_22fdbb3bb0",
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ListChecks, {
										className: "h-5 w-5 text-primary",
										"aria-hidden": "true"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										"data-ev-id": "ev_b5afb9ad03",
										className: "sr-only",
										children: "Questões"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
										"data-ev-id": "ev_c151761214",
										className: "font-semibold text-navy",
										children: [total, " questões"]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-ev-id": "ev_d5105c8027",
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Star, {
										className: "h-5 w-5 fill-xp text-[#ca8a04]",
										"aria-hidden": "true"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										"data-ev-id": "ev_fef953ae82",
										className: "sr-only",
										children: "Recompensa"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										"data-ev-id": "ev_2b7dbcef99",
										className: "font-semibold text-navy",
										children: "+10 XP por acerto"
									})
								]
							}),
							record && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-ev-id": "ev_f4f163db15",
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									"data-ev-id": "ev_78ce2b2571",
									className: "text-slate-500",
									children: "Melhor resultado:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
									"data-ev-id": "ev_f51c431826",
									className: "font-semibold text-navy",
									children: [
										record.best,
										" / ",
										record.total
									]
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "lg",
						onClick: start,
						className: "self-start",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Play, {
							className: "h-5 w-5",
							"aria-hidden": "true"
						}), "Começar exercícios"]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-ev-id": "ev_419cb43e29",
				className: "hidden flex-col items-center gap-3 md:flex",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeechBubble, {
					tail: "bottom",
					children: "Let's practice!"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CharacterImage, {
					id: "bunny",
					className: "h-56",
					animated: true,
					eager: true
				})]
			})]
		})
	});
	if (finished) {
		const percent = Math.round(score / questions.length * 100);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResultCard, {
			title: "Exercício concluído!",
			score,
			total: questions.length,
			xp: score * 10,
			character: "bunny",
			phrase: percent >= 70 ? "Can you beat me?" : "One more challenge!",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					onClick: start,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.RotateCcw, {
						className: "h-4 w-4",
						"aria-hidden": "true"
					}), "Tentar novamente"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					"data-ev-id": "ev_cf7b191bf9",
					to: "/aprender",
					className: buttonClasses("secondary"),
					children: "Continuar estudando"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					"data-ev-id": "ev_b7a65c9ae0",
					to: "/quiz",
					className: buttonClasses("ghost"),
					children: "Fazer o quiz"
				})
			] })
		});
	}
	const current = questions[index];
	const question = current.question;
	const locked = status === "correct" || status === "retryCorrect" || status === "revealed";
	const key = `${round}-${index}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"data-ev-id": "ev_67508af648",
		className: "flex flex-col gap-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-ev-id": "ev_1a36e3fc8a",
			className: "flex flex-col gap-3 rounded-2xl border border-border bg-white p-4 sm:p-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-ev-id": "ev_6224ed941b",
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					"data-ev-id": "ev_a33782b28f",
					className: "font-display text-sm font-semibold text-navy",
					children: [
						topic.title,
						" · Questão ",
						index + 1,
						" de ",
						questions.length
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					"data-ev-id": "ev_be28a46ecf",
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
				value: (index + (locked ? 1 : 0)) / questions.length * 100,
				label: "Progresso do exercício"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			"data-ev-id": "ev_9d7b496dbb",
			className: "rounded-3xl border border-border bg-white p-5 sm:p-8",
			"aria-label": `Questão ${index + 1}`,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					"data-ev-id": "ev_d0f2c0c81c",
					className: "mb-4 inline-block rounded-lg bg-muted px-2.5 py-1 text-xs font-semibold text-slate-600",
					children: [QUESTION_TYPE_LABELS[question.type], status === "wrong" && ` · última tentativa`]
				}),
				(question.type === "mc" || question.type === "image") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MultipleChoice, {
					question,
					options: current.options,
					locked,
					onSubmit: handleSubmit
				}, key),
				question.type === "fill" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FillBlank, {
					question,
					locked,
					onSubmit: handleSubmit
				}, key),
				question.type === "order" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WordOrder, {
					question,
					words: current.words,
					locked,
					onSubmit: handleSubmit
				}, key),
				question.type === "match" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MatchPairs, {
					question,
					right: current.right,
					locked,
					onSubmit: handleSubmit
				}, key),
				status !== "answering" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Feedback, {
					status,
					answerText: getAnswerText(question),
					explanation: question.explanation,
					matchFinished,
					isLast: index === questions.length - 1,
					onNext: next
				}, `${key}-${status}-${attempts}`)
			]
		})]
	});
}
function ExercisesPage() {
	const { topic: topicId } = Route$5.useSearch();
	const topic = getTopic(topicId);
	if (topic && getQuestionsByTopic(topic.id).length > 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExerciseRunner, { topic }, topic.id) });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Exercícios",
			title: "Hora de praticar com o Bunny",
			description: "Escolha um conteúdo. Você tem duas tentativas por questão e ganha +10 XP a cada acerto de primeira.",
			character: "bunny",
			phrase: "One more challenge!",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				"data-ev-id": "ev_56a48f8409",
				to: "/flashcards",
				className: buttonClasses("secondary", "sm", "mt-1 self-start"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Layers, {
					className: "h-4 w-4",
					"aria-hidden": "true"
				}), "Prefere revisar? Abrir flashcards"]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopicGroup, {
			title: "Gramática",
			topics: GRAMMAR_TOPICS
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopicGroup, {
			title: "Vocabulário",
			topics: VOCAB_TOPICS
		})
	] });
}
function TopicGroup({ title, topics }) {
	const progress = useProgress();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"data-ev-id": "ev_204dadd062",
		className: "mb-10 flex flex-col gap-4",
		"aria-label": title,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			"data-ev-id": "ev_4bc70c5ae6",
			className: "font-display text-2xl font-bold text-navy",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			"data-ev-id": "ev_1fbd5bd985",
			className: "grid gap-3 sm:grid-cols-2 xl:grid-cols-3",
			children: topics.map((topic) => {
				const count = Math.min(10, getQuestionsByTopic(topic.id).length);
				const record = progress.exercises[topic.id];
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					"data-ev-id": "ev_d55893bbea",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						"data-ev-id": "ev_4307cc507d",
						to: "/exercicios",
						search: { topic: topic.id },
						className: "group flex items-center gap-4 rounded-2xl border-2 border-border bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-navy focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"data-ev-id": "ev_2ee0a0b0c1",
								className: "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#eff6ff] font-display text-lg font-bold text-primary",
								children: topic.kind === "grammar" ? topic.title.slice(0, 2) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopicIcon, {
									topicId: topic.id,
									className: "h-5 w-5"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-ev-id": "ev_fef4a48f7d",
								className: "flex flex-1 flex-col",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"data-ev-id": "ev_840dc1ed47",
									lang: "en",
									className: "font-display text-lg font-bold text-navy",
									children: topic.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									"data-ev-id": "ev_b22ce59d80",
									className: "text-sm text-slate-500",
									children: [
										count,
										" questões",
										record ? ` · melhor: ${record.best}/${record.total}` : " · ainda não feito"
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ArrowRight, {
								className: "h-5 w-5 text-primary transition-transform group-hover:translate-x-1",
								"aria-hidden": "true"
							})
						]
					})
				}, topic.id);
			})
		})]
	});
}
export { ExercisesPage as component };
