import { __toESM } from "../_runtime.mjs";
import { useNavigate } from "../_libs/@tanstack/react-router+[3...].mjs";
import { AppShell, Button, ProgressBar, recordFlashcard, useProgress } from "./button-Cm9tHGzI.mjs";
import { require_lucide_react } from "../_libs/lucide-react.mjs";
import { require_jsx_runtime, require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { VOCAB_LESSONS } from "./lessons-CsN-n4jP.mjs";
import { SpeakButton } from "./SpeakButton-DdC-_6Oh.mjs";
import { PageHeader } from "./PageHeader-DhydvFcY.mjs";
import { TopicIcon } from "./TopicIcon-vTqdWVfC.mjs";
import { Route$4, VOCAB_TOPICS } from "./router-D1LYHUD3.mjs";
// node_modules/.nitro/vite/services/ssr/assets/flashcards-DaXoLB-b.js
var import_lucide_react = require_lucide_react();
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function FlashcardDeck({ topicId }) {
	const progress = useProgress();
	const words = VOCAB_LESSONS[topicId]?.words ?? [];
	const record = progress.flashcards[topicId];
	const knownIds = record?.known ?? [];
	const reviewIds = record?.review ?? [];
	const [mode, setMode] = (0, import_react.useState)("all");
	const [reviewList, setReviewList] = (0, import_react.useState)([]);
	const [index, setIndex] = (0, import_react.useState)(0);
	const [flipped, setFlipped] = (0, import_react.useState)(false);
	const [roundDone, setRoundDone] = (0, import_react.useState)(false);
	const [justCompleted, setJustCompleted] = (0, import_react.useState)(false);
	const cardId = (en) => `${topicId}:${en}`;
	const cards = mode === "review" ? words.filter((word) => reviewList.includes(cardId(word.en))) : words;
	const safeIndex = Math.min(index, Math.max(cards.length - 1, 0));
	const card = cards[safeIndex];
	function go(delta) {
		setFlipped(false);
		setIndex((value) => Math.max(0, Math.min(cards.length - 1, value + delta)));
	}
	function mark(known) {
		if (!card) return;
		if (recordFlashcard(topicId, cardId(card.en), known, words.length)) setJustCompleted(true);
		if (safeIndex >= cards.length - 1) {
			setRoundDone(true);
			setFlipped(false);
		} else go(1);
	}
	function restart(nextMode) {
		setMode(nextMode);
		if (nextMode === "review") setReviewList(reviewIds);
		setIndex(0);
		setFlipped(false);
		setRoundDone(false);
		setJustCompleted(false);
	}
	if (words.length === 0) return null;
	const answeredCount = knownIds.length + reviewIds.length;
	if (roundDone || !card) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-ev-id": "ev_4d0dc6b4ee",
		className: "feedback-in flex flex-col items-center gap-5 rounded-3xl border border-border bg-white p-8 text-center sm:p-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				"data-ev-id": "ev_ed37119128",
				className: "flex h-14 w-14 items-center justify-center rounded-2xl bg-green-50",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Check, {
					className: "h-8 w-8 text-success",
					"aria-hidden": "true"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				"data-ev-id": "ev_50b9243c8c",
				className: "font-display text-2xl font-bold text-navy sm:text-3xl",
				children: "Rodada concluída!"
			}),
			justCompleted && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				"data-ev-id": "ev_87d56907b6",
				className: "flex items-center gap-2 rounded-xl bg-xp/25 px-4 py-2 font-display font-bold text-navy",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Star, {
					className: "h-4 w-4 fill-navy",
					"aria-hidden": "true"
				}), "Deck completo: +15 XP"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				"data-ev-id": "ev_7d27f56222",
				className: "max-w-md text-slate-600",
				children: [
					"Você sabia ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
						"data-ev-id": "ev_9c8ba14e57",
						className: "text-success",
						children: knownIds.length
					}),
					" e precisa revisar",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
						"data-ev-id": "ev_d1061d8d45",
						className: "text-destructive",
						children: reviewIds.length
					}),
					" de ",
					words.length,
					" cards."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-ev-id": "ev_9474577079",
				className: "flex flex-wrap justify-center gap-3",
				children: [reviewIds.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					onClick: () => restart("review"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.RefreshCw, {
							className: "h-4 w-4",
							"aria-hidden": "true"
						}),
						"Revisar marcados (",
						reviewIds.length,
						")"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "secondary",
					onClick: () => restart("all"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.RotateCcw, {
						className: "h-4 w-4",
						"aria-hidden": "true"
					}), "Recomeçar deck"]
				})]
			})
		]
	});
	const id = cardId(card.en);
	const cardStatus = knownIds.includes(id) ? "known" : reviewIds.includes(id) ? "review" : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-ev-id": "ev_71f42f7b85",
		className: "flex flex-col gap-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-ev-id": "ev_3346da39e2",
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-ev-id": "ev_077b8865b9",
					className: "flex flex-wrap items-center justify-between gap-2 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						"data-ev-id": "ev_859ad63f00",
						className: "font-display font-semibold text-navy",
						children: [
							"Card ",
							safeIndex + 1,
							" de ",
							cards.length,
							mode === "review" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"data-ev-id": "ev_1c2b1de159",
								className: "ml-2 font-sans font-medium text-slate-500",
								children: "· modo revisão"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						"data-ev-id": "ev_f442194d82",
						className: "text-slate-500",
						children: [
							answeredCount,
							" de ",
							words.length,
							" respondidos"
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressBar, {
					value: (safeIndex + 1) / cards.length * 100,
					label: "Posição no deck",
					size: "sm"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-ev-id": "ev_64ce85ca87",
				className: "flip-scene mx-auto w-full max-w-xl",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					"data-ev-id": "ev_be6667e37d",
					type: "button",
					onClick: () => setFlipped((value) => !value),
					"aria-label": flipped ? `Verso: ${card.pt}. Toque para ver a frente` : `Frente: What does ${card.en} mean? Toque para virar`,
					className: `flip-card block h-72 w-full rounded-3xl text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/40 sm:h-80 ${flipped ? "is-flipped" : ""}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						"data-ev-id": "ev_682d49e792",
						className: "flip-face flex flex-col justify-between rounded-3xl border-2 border-navy bg-white p-6 shadow-[0_6px_0_#172554] sm:p-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								"data-ev-id": "ev_45bd2b8f74",
								className: "flex items-center justify-between text-xs font-semibold text-slate-500",
								children: ["Frente", cardStatus && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"data-ev-id": "ev_78f3357bf4",
									className: `rounded-md px-2 py-1 ${cardStatus === "known" ? "bg-green-50 text-success" : "bg-red-50 text-destructive"}`,
									children: cardStatus === "known" ? "Você sabia" : "Revisar"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								"data-ev-id": "ev_6e254d2d39",
								lang: "en",
								className: "text-center font-display text-3xl font-bold text-navy text-balance sm:text-4xl",
								children: [
									"What does “",
									card.en,
									"” mean?"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"data-ev-id": "ev_416860efd8",
								className: "text-center text-sm text-slate-500",
								children: "Toque no card para virar"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						"data-ev-id": "ev_2dd99649ac",
						className: "flip-face flip-back flex flex-col justify-between rounded-3xl border-2 border-navy bg-navy p-6 text-white shadow-[0_6px_0_#0b1235] sm:p-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"data-ev-id": "ev_28fce7d8f8",
								className: "text-xs font-semibold text-blue-100/70",
								children: "Verso"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								"data-ev-id": "ev_df62cbfab9",
								className: "flex flex-col items-center gap-3 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"data-ev-id": "ev_4757641635",
									className: "font-display text-4xl font-bold text-xp sm:text-5xl",
									children: card.pt
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									"data-ev-id": "ev_4537806b0e",
									lang: "en",
									className: "text-base text-blue-50",
									children: [
										"“",
										card.example,
										"”"
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"data-ev-id": "ev_c75bb04730",
								className: "text-center text-sm text-blue-100/70",
								children: card.en
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-ev-id": "ev_3bf78f0b30",
				className: "mx-auto flex w-full max-w-xl flex-col gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-ev-id": "ev_bb5353790b",
					className: "grid grid-cols-2 gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "secondary",
						onClick: () => mark(false),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.RefreshCw, {
							className: "h-4 w-4",
							"aria-hidden": "true"
						}), "Preciso revisar"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: () => mark(true),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Check, {
							className: "h-4 w-4",
							"aria-hidden": "true"
						}), "Eu sabia"]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-ev-id": "ev_dfea937f4d",
					className: "flex items-center justify-between gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "ghost",
							size: "sm",
							onClick: () => go(-1),
							disabled: safeIndex === 0,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ArrowLeft, {
								className: "h-4 w-4",
								"aria-hidden": "true"
							}), "Anterior"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-ev-id": "ev_6290fa797b",
							className: "flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakButton, { text: card.en }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "ghost",
								size: "sm",
								onClick: () => setFlipped((value) => !value),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.RotateCcw, {
									className: "h-4 w-4",
									"aria-hidden": "true"
								}), "Virar"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "ghost",
							size: "sm",
							onClick: () => go(1),
							disabled: safeIndex >= cards.length - 1,
							children: ["Próxima", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ArrowRight, {
								className: "h-4 w-4",
								"aria-hidden": "true"
							})]
						})
					]
				})]
			})
		]
	});
}
function FlashcardsPage() {
	const { topic } = Route$4.useSearch();
	const navigate = useNavigate({ from: "/flashcards" });
	const progress = useProgress();
	const active = VOCAB_TOPICS.find((item) => item.id === topic) ?? VOCAB_TOPICS[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		eyebrow: "Flashcards",
		title: "Revise palavras com o Flick",
		description: "Toque no card para ver a tradução. Marque “Eu sabia” ou “Preciso revisar” e complete o deck para ganhar +15 XP.",
		character: "flick",
		phrase: "What's this word?"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-ev-id": "ev_1f286a8c6c",
		className: "flex flex-col gap-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
			"data-ev-id": "ev_188953cbec",
			"aria-label": "Escolha o vocabulário",
			className: "-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				"data-ev-id": "ev_e81a8e6a72",
				className: "flex w-max gap-2 sm:w-auto sm:flex-wrap",
				children: VOCAB_TOPICS.map((item) => {
					const isActive = item.id === active.id;
					const completed = progress.flashcards[item.id]?.completed;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						"data-ev-id": "ev_df528475a4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							"data-ev-id": "ev_33f88defb4",
							type: "button",
							"aria-current": isActive ? "true" : void 0,
							onClick: () => navigate({ search: { topic: item.id } }),
							className: `flex h-11 items-center gap-2 rounded-xl border-2 px-4 font-display text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 ${isActive ? "border-navy bg-navy text-white" : "border-border bg-white text-navy hover:border-primary/50"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopicIcon, {
									topicId: item.id,
									className: "h-4 w-4"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"data-ev-id": "ev_d58b4a6bda",
									lang: "en",
									children: item.title
								}),
								completed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"data-ev-id": "ev_2e96499c1a",
									className: `text-xs ${isActive ? "text-xp" : "text-success"}`,
									"aria-label": "deck concluído",
									children: "✓"
								})
							]
						})
					}, item.id);
				})
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlashcardDeck, { topicId: active.id }, active.id)]
	})] });
}
export { FlashcardsPage as component };
