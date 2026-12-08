import { __toESM } from "./_runtime.mjs";
import { Link } from "./_libs/@tanstack/react-router+[3...].mjs";
import { require_lucide_react } from "./_libs/lucide-react.mjs";
import { require_jsx_runtime, require_react } from "./_libs/@tanstack/react-router+[...].mjs";
import { AppShell, Button, CHARACTERS, CharacterImage, ProgressBar, SpeechBubble, buttonClasses, completeLesson, markLessonStarted, useProgress } from "./_ssr/button-Cm9tHGzI.mjs";
import { SpeakButton } from "./_ssr/SpeakButton-DdC-_6Oh.mjs";
import { GRAMMAR_LESSONS, VOCAB_LESSONS } from "./_ssr/lessons-CsN-n4jP.mjs";
import { getQuestionsByTopic } from "./_ssr/questions-bDwtR6eQ.mjs";
import { Route, getTopic } from "./_ssr/router-D1LYHUD3.mjs";
import { getTopicProgress } from "./_ssr/stats-21MT4_aE.mjs";
// node_modules/.nitro/vite/services/ssr/assets/_slug-C2hEu5YR.js
var import_lucide_react = require_lucide_react();
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function LessonPage() {
	const { topicId } = Route.useLoaderData();
	const topic = getTopic(topicId);
	const progress = useProgress();
	const character = CHARACTERS[topic.character];
	const done = progress.lessonsCompleted.includes(topic.id);
	const pct = getTopicProgress(progress, topic);
	const questionCount = getQuestionsByTopic(topic.id).length;
	(0, import_react.useEffect)(() => {
		markLessonStarted(topicId);
	}, [topicId]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			"data-ev-id": "ev_387a407baa",
			to: "/aprender",
			className: "mb-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ArrowLeft, {
				className: "h-4 w-4",
				"aria-hidden": "true"
			}), "Voltar para Aprender"]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			"data-ev-id": "ev_2f92b9619d",
			className: "relative mb-8 overflow-hidden rounded-3xl bg-navy p-6 text-white sm:p-10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-ev-id": "ev_5cbed3a116",
				className: "relative z-10 flex flex-col gap-3 sm:pr-48",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-ev-id": "ev_199fe03a15",
						className: "flex flex-wrap items-center gap-2 text-xs font-semibold",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"data-ev-id": "ev_7abc574bd6",
								className: "rounded-md bg-white/10 px-2 py-1",
								children: topic.kind === "grammar" ? "Gramática" : `Vocabulário · ${topic.subtitle}`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"data-ev-id": "ev_2958d0ec12",
								className: "rounded-md bg-white/10 px-2 py-1",
								children: topic.level
							}),
							done && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								"data-ev-id": "ev_b4aa0e6aba",
								className: "flex items-center gap-1 rounded-md bg-xp px-2 py-1 text-navy",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.CircleCheck, {
									className: "h-3.5 w-3.5",
									"aria-hidden": "true"
								}), "Concluída"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						"data-ev-id": "ev_0fc216b8f8",
						lang: "en",
						className: "font-display text-4xl font-extrabold tracking-tight sm:text-5xl",
						children: topic.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						"data-ev-id": "ev_32b0e96e5d",
						className: "max-w-xl text-lg text-blue-100/85",
						children: topic.description
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-ev-id": "ev_60669ddb41",
						className: "mt-2 flex max-w-sm flex-col gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-ev-id": "ev_6fb0ea32a8",
							className: "flex justify-between text-sm text-blue-100/80",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"data-ev-id": "ev_97b7f959ce",
								children: "Seu progresso"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								"data-ev-id": "ev_fa779c1303",
								className: "font-display font-bold text-white",
								children: [pct, "%"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressBar, {
							value: pct,
							tone: "yellow",
							track: "dark",
							label: `Progresso em ${topic.title}`
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-ev-id": "ev_489f884224",
				className: "absolute bottom-0 right-6 hidden items-end gap-2 sm:flex",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CharacterImage, {
					id: topic.character,
					className: "-mb-3 h-56",
					animated: true,
					eager: true
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-ev-id": "ev_95181d72f0",
			className: "grid gap-6 lg:grid-cols-[1fr_300px]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-ev-id": "ev_6e79165743",
				className: "flex min-w-0 flex-col gap-6",
				children: topic.kind === "grammar" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GrammarContent, { topicId: topic.id }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabContent, { topicId: topic.id })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
				"data-ev-id": "ev_21196d7aa8",
				className: "flex flex-col gap-4 lg:sticky lg:top-8 lg:self-start",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-ev-id": "ev_60f35b9acb",
					className: "flex flex-col gap-4 rounded-3xl border border-border bg-white p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-ev-id": "ev_257c84b4d3",
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CharacterImage, {
								id: topic.character,
								className: "h-16",
								decorative: true
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeechBubble, { children: character.phrases[2] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							"data-ev-id": "ev_eca874b026",
							className: "font-display text-lg font-bold text-navy",
							children: "Próximos passos"
						}),
						done ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							"data-ev-id": "ev_9ad2ed3e2b",
							className: "flex items-center gap-2 rounded-xl bg-green-50 px-3 py-2.5 text-sm font-semibold text-success",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.CircleCheck, {
								className: "h-5 w-5",
								"aria-hidden": "true"
							}), "Lição concluída"]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "xp",
							onClick: () => completeLesson(topic.id),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Star, {
								className: "h-4 w-4 fill-navy",
								"aria-hidden": "true"
							}), "Concluir lição (+20 XP)"]
						}),
						topic.kind === "vocabulary" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							"data-ev-id": "ev_3a7cdf3ac2",
							to: "/flashcards",
							search: { topic: topic.id },
							className: buttonClasses("secondary"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Layers, {
								className: "h-4 w-4",
								"aria-hidden": "true"
							}), "Revisar com flashcards"]
						}),
						questionCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							"data-ev-id": "ev_f72a51f3dd",
							to: "/exercicios",
							search: { topic: topic.id },
							className: buttonClasses("primary"),
							children: ["Praticar agora", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ArrowRight, {
								className: "h-4 w-4",
								"aria-hidden": "true"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							"data-ev-id": "ev_983c867d1f",
							className: "flex items-center gap-1.5 text-xs text-slate-500",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Clock, {
									className: "h-3.5 w-3.5",
									"aria-hidden": "true"
								}),
								questionCount,
								" questões disponíveis para este conteúdo"
							]
						})
					]
				})
			})]
		})
	] });
}
function Block({ icon, title, children, en = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"data-ev-id": "ev_8f7d86325c",
		className: "rounded-3xl border border-border bg-white p-6 sm:p-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
			"data-ev-id": "ev_b1f3d01dd7",
			lang: en ? "en" : void 0,
			className: "mb-4 flex items-center gap-2.5 font-display text-xl font-bold text-navy sm:text-2xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				"data-ev-id": "ev_7899836e45",
				className: "flex h-9 w-9 items-center justify-center rounded-lg bg-[#eff6ff] text-primary",
				"aria-hidden": "true",
				children: icon
			}), title]
		}), children]
	});
}
function GrammarContent({ topicId }) {
	const lesson = GRAMMAR_LESSONS[topicId];
	if (!lesson) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Block, {
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.BookOpen, { className: "h-5 w-5" }),
			title: "O que é",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				"data-ev-id": "ev_b831407606",
				className: "text-base leading-relaxed text-slate-700 text-pretty",
				children: lesson.intro
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Block, {
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ListChecks, { className: "h-5 w-5" }),
			title: "Quando utilizar",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				"data-ev-id": "ev_6ee34ac293",
				className: "flex flex-col gap-3",
				children: lesson.whenToUse.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					"data-ev-id": "ev_5ff365bad9",
					className: "flex items-start gap-3 text-slate-700",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.CircleCheck, {
						className: "mt-0.5 h-5 w-5 shrink-0 text-primary",
						"aria-hidden": "true"
					}), item]
				}, item))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Block, {
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Table, { className: "h-5 w-5" }),
			title: "Tabela",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-ev-id": "ev_6012582d74",
				className: "-mx-2 overflow-x-auto px-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					"data-ev-id": "ev_d47b208e37",
					className: "w-full min-w-[480px] border-separate border-spacing-0 overflow-hidden rounded-2xl border border-border text-left",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("caption", {
							"data-ev-id": "ev_e2fd562a13",
							className: "sr-only",
							children: lesson.table.caption
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
							"data-ev-id": "ev_380eb9bed0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
								"data-ev-id": "ev_9f6ce34d56",
								className: "bg-navy text-white",
								children: lesson.table.headers.map((header) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									"data-ev-id": "ev_7da9ae48d7",
									scope: "col",
									className: "px-4 py-3 font-display text-sm font-semibold",
									children: header
								}, header))
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
							"data-ev-id": "ev_69d0bc5d6a",
							children: lesson.table.rows.map((row, rowIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
								"data-ev-id": "ev_bb05a17cb6",
								className: rowIndex % 2 === 0 ? "bg-white" : "bg-muted",
								children: row.map((cell, cellIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									"data-ev-id": "ev_7d92fd9047",
									className: `border-t border-border px-4 py-3 text-[15px] ${cellIndex === 0 ? "font-semibold text-navy" : "font-medium text-slate-700"}`,
									children: cell
								}, cellIndex))
							}, row.join("-")))
						})
					]
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Block, {
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.MessageSquareQuote, { className: "h-5 w-5" }),
			title: "Examples",
			en: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				"data-ev-id": "ev_570a3917aa",
				className: "grid gap-3 sm:grid-cols-2",
				children: lesson.examples.map((example) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					"data-ev-id": "ev_44dfb690cb",
					className: "flex items-start justify-between gap-2 rounded-2xl border-2 border-border p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-ev-id": "ev_d3fff0debc",
						className: "flex flex-col gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							"data-ev-id": "ev_95022860a9",
							lang: "en",
							className: "font-display text-lg font-semibold text-navy",
							children: [
								"“",
								example.en,
								"”"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							"data-ev-id": "ev_77d011d14a",
							className: "text-sm text-slate-500",
							children: example.pt
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakButton, { text: example.en })]
				}, example.en))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Notes, { notes: lesson.notes })
	] });
}
function VocabContent({ topicId }) {
	const lesson = VOCAB_LESSONS[topicId];
	if (!lesson) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Block, {
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.BookOpen, { className: "h-5 w-5" }),
			title: "Sobre este vocabulário",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				"data-ev-id": "ev_bd7fa7accd",
				className: "text-base leading-relaxed text-slate-700 text-pretty",
				children: lesson.intro
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Block, {
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.MessageSquareQuote, { className: "h-5 w-5" }),
			title: "Words & Examples",
			en: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				"data-ev-id": "ev_a4696de60a",
				className: "grid gap-3 sm:grid-cols-2",
				children: lesson.words.map((word) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					"data-ev-id": "ev_336fc19b68",
					className: "flex items-start justify-between gap-2 rounded-2xl border-2 border-border p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-ev-id": "ev_83410f8a0d",
						className: "flex flex-col gap-0.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							"data-ev-id": "ev_dc4f572607",
							className: "flex flex-wrap items-baseline gap-x-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"data-ev-id": "ev_a8c91922e1",
								lang: "en",
								className: "font-display text-lg font-bold text-navy",
								children: word.en
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"data-ev-id": "ev_8b5e4c5721",
								className: "text-sm font-medium text-primary",
								children: word.pt
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							"data-ev-id": "ev_2111e06e8b",
							lang: "en",
							className: "text-sm text-slate-600",
							children: [
								"“",
								word.example,
								"”"
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakButton, { text: word.en })]
				}, word.en))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Notes, { notes: lesson.notes })
	] });
}
function Notes({ notes }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"data-ev-id": "ev_75268d83d5",
		className: "rounded-3xl border-2 border-xp bg-[#fefce8] p-6 sm:p-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
			"data-ev-id": "ev_6ea7f9a0dc",
			className: "mb-4 flex items-center gap-2.5 font-display text-xl font-bold text-navy sm:text-2xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				"data-ev-id": "ev_7c61ebe08d",
				className: "flex h-9 w-9 items-center justify-center rounded-lg bg-xp text-navy",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Lightbulb, { className: "h-5 w-5" })
			}), "Observações"]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			"data-ev-id": "ev_fb91a3f107",
			className: "flex flex-col gap-2.5",
			children: notes.map((note) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				"data-ev-id": "ev_d3e5b53ed6",
				className: "flex items-start gap-2.5 text-slate-700",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"data-ev-id": "ev_ccf34a9fee",
					className: "mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-navy",
					"aria-hidden": "true"
				}), note]
			}, note))
		})]
	});
}
export { LessonPage as component };
