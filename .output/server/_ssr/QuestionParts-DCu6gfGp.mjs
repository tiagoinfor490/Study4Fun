import { __toESM } from "../_runtime.mjs";
import { CharacterImage, SpeechBubble } from "./button-Cm9tHGzI.mjs";
import { require_jsx_runtime, require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { require_lucide_react } from "../_libs/lucide-react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/QuestionParts-DCu6gfGp.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var import_lucide_react = require_lucide_react();
function shuffle(items) {
	const result = [...items];
	for (let i = result.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[result[i], result[j]] = [result[j], result[i]];
	}
	return result;
}
/** Normaliza respostas: ignora maiúsculas, espaços extras e pontuação final. */
function normalizeAnswer(value) {
	return value.trim().toLowerCase().replace(/[’‘]/g, "'").replace(/[.!?]+$/, "").replace(/\s+/g, " ");
}
/** Embaralha alternativas, palavras e colunas para cada sessão. */
function prepareQuestion(question) {
	const prepared = {
		question,
		options: [],
		words: [],
		right: []
	};
	if (question.type === "mc" || question.type === "image") prepared.options = shuffle(question.options);
	if (question.type === "order") {
		const tokens = question.words.map((text, id) => ({
			id,
			text
		}));
		let shuffled = shuffle(tokens);
		for (let tries = 0; tries < 5; tries++) {
			if (normalizeAnswer(shuffled.map((token) => token.text).join(" ")) !== normalizeAnswer(question.answer)) break;
			shuffled = shuffle(tokens);
		}
		prepared.words = shuffled;
	}
	if (question.type === "match") prepared.right = shuffle(question.pairs.map((pair) => pair[1]));
	return prepared;
}
/** Texto da resposta correta, usado quando a resposta é revelada. */
function getAnswerText(question) {
	switch (question.type) {
		case "mc":
		case "image": return question.answer;
		case "fill": return question.answers[0];
		case "order": return `${question.answer}.`;
		case "match": return question.pairs.map(([left, right]) => `${left} → ${right}`).join(" · ");
	}
}
var QUESTION_TYPE_LABELS = {
	mc: "Múltipla escolha",
	image: "Imagem",
	fill: "Complete a frase",
	order: "Ordem das palavras",
	match: "Relacionar"
};
function ResultCard({ title, score, total, xp, rating, character, phrase, actions }) {
	const percent = total > 0 ? Math.round(score / total * 100) : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		"data-ev-id": "ev_8671ebb227",
		className: "feedback-in overflow-hidden rounded-3xl border border-border bg-white",
		"aria-live": "polite",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-ev-id": "ev_9bee81f069",
			className: "grid items-center gap-6 p-6 sm:p-10 md:grid-cols-[1fr_auto]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-ev-id": "ev_f4298f244a",
				className: "flex flex-col gap-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-ev-id": "ev_aeddcfda03",
						className: "flex flex-col gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								"data-ev-id": "ev_f227b72a8d",
								className: "flex items-center gap-2 text-sm font-semibold text-primary",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Trophy, {
									className: "h-4 w-4",
									"aria-hidden": "true"
								}), "Resultado"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								"data-ev-id": "ev_15ea4ea855",
								className: "font-display text-3xl font-bold text-navy sm:text-4xl",
								children: title
							}),
							rating && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								"data-ev-id": "ev_9c7ee677bf",
								className: "font-display text-xl font-semibold text-primary",
								children: rating
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						"data-ev-id": "ev_e18cae4e36",
						className: "grid grid-cols-3 gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-ev-id": "ev_76f23400db",
								className: "rounded-2xl bg-muted p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									"data-ev-id": "ev_24a014c1fc",
									className: "text-xs font-medium text-slate-500",
									children: "Acertos"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
									"data-ev-id": "ev_4d38a02db9",
									className: "font-display text-2xl font-bold text-navy sm:text-3xl",
									children: [
										score,
										" / ",
										total
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-ev-id": "ev_2f1c419a7e",
								className: "rounded-2xl bg-muted p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dt", {
									"data-ev-id": "ev_aefc5c84fa",
									className: "flex items-center gap-1 text-xs font-medium text-slate-500",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Target, {
										className: "h-3.5 w-3.5",
										"aria-hidden": "true"
									}), "Aproveitamento"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
									"data-ev-id": "ev_8a7141e0a8",
									className: "font-display text-2xl font-bold text-navy sm:text-3xl",
									children: [percent, "%"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-ev-id": "ev_07eaa805c2",
								className: "rounded-2xl bg-xp/25 p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dt", {
									"data-ev-id": "ev_3988ca79d4",
									className: "flex items-center gap-1 text-xs font-medium text-navy/70",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Star, {
										className: "h-3.5 w-3.5",
										"aria-hidden": "true"
									}), "XP ganho"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
									"data-ev-id": "ev_706f86cf81",
									className: "font-display text-2xl font-bold text-navy sm:text-3xl",
									children: ["+", xp]
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						"data-ev-id": "ev_7cfbcbddae",
						className: "text-slate-600",
						children: [percent, "% de acerto"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"data-ev-id": "ev_081717364c",
						className: "flex flex-wrap gap-3",
						children: actions
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-ev-id": "ev_3e5277b4d9",
				className: "flex flex-col items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeechBubble, {
					tail: "bottom",
					children: phrase
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CharacterImage, {
					id: character,
					className: "cheer h-48 sm:h-56"
				})]
			})]
		})
	});
}
var IMAGE_ICONS = {
	keyboard: import_lucide_react.Keyboard,
	mouse: import_lucide_react.Mouse,
	monitor: import_lucide_react.Monitor,
	printer: import_lucide_react.Printer,
	laptop: import_lucide_react.Laptop,
	wifi: import_lucide_react.Wifi,
	book: import_lucide_react.BookOpen,
	pencil: import_lucide_react.Pencil,
	backpack: import_lucide_react.Backpack,
	apple: import_lucide_react.Apple,
	egg: import_lucide_react.Egg,
	milk: import_lucide_react.Milk,
	bus: import_lucide_react.Bus,
	coffee: import_lucide_react.Coffee,
	bed: import_lucide_react.Bed
};
var LETTERS = [
	"A",
	"B",
	"C",
	"D"
];
function QuestionVisual({ image }) {
	const Icon = IMAGE_ICONS[image];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-ev-id": "ev_aa6fe334bd",
		role: "img",
		"aria-label": "Ilustração do objeto da questão",
		className: "mx-auto flex h-36 w-36 items-center justify-center rounded-3xl border-2 border-navy bg-[#eff6ff] sm:h-44 sm:w-44",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
			className: "h-20 w-20 text-navy sm:h-24 sm:w-24",
			strokeWidth: 1.6,
			"aria-hidden": "true"
		})
	});
}
/** Renderiza frases com lacuna (___) de forma visual e acessível. */
function Sentence({ text }) {
	const parts = text.split("___");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: parts.map((part, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [part, index < parts.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		"data-ev-id": "ev_e3f3db96ad",
		"aria-hidden": "true",
		className: "mx-1 inline-block w-16 translate-y-1 border-b-4 border-primary"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		"data-ev-id": "ev_d7a2cba9ed",
		className: "sr-only",
		children: "lacuna"
	})] })] }, index)) });
}
function QuestionHeading({ instruction, prompt }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-ev-id": "ev_ca3846977b",
		className: "flex flex-col gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			"data-ev-id": "ev_12cb6fd178",
			className: "text-sm font-semibold text-slate-500",
			children: instruction
		}), prompt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			"data-ev-id": "ev_f3ade312e0",
			lang: "en",
			className: "font-display text-2xl font-bold leading-snug text-navy text-balance sm:text-3xl",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sentence, { text: prompt })
		})]
	});
}
var OPTION_STYLES = {
	idle: "border-border bg-white hover:border-primary/50 hover:bg-[#eff6ff]",
	selected: "border-primary bg-[#eff6ff] ring-2 ring-primary/20",
	correct: "border-success bg-green-50",
	wrong: "option-shake border-destructive bg-red-50",
	dim: "border-border bg-white opacity-55"
};
function OptionButton({ label, letter, state, disabled, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		"data-ev-id": "ev_b6b3b76d7b",
		type: "button",
		onClick,
		disabled,
		"aria-pressed": state === "selected",
		className: `flex min-h-14 w-full items-center gap-3 rounded-xl border-2 px-4 py-3 text-left text-base font-medium text-navy transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 disabled:cursor-default ${OPTION_STYLES[state]}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				"data-ev-id": "ev_306eb87c7b",
				"aria-hidden": "true",
				className: `flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-display text-sm font-bold ${state === "selected" ? "bg-primary text-white" : "bg-muted text-navy"}`,
				children: letter
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				"data-ev-id": "ev_1e30cd9cfc",
				lang: "en",
				className: "flex-1",
				children: label
			}),
			state === "correct" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				"data-ev-id": "ev_4936b55b1b",
				className: "flex items-center gap-1 text-xs font-semibold text-success",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.CircleCheck, {
					className: "h-5 w-5",
					"aria-hidden": "true"
				}), "Correta"]
			}),
			state === "wrong" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				"data-ev-id": "ev_e49c4cfa38",
				className: "flex items-center gap-1 text-xs font-semibold text-destructive",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.CircleX, {
					className: "h-5 w-5",
					"aria-hidden": "true"
				}), "Incorreta"]
			})
		]
	});
}
export { LETTERS, OptionButton, QUESTION_TYPE_LABELS, QuestionHeading, QuestionVisual, ResultCard, getAnswerText, normalizeAnswer, prepareQuestion, shuffle };
